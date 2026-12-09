"""Cut a green-screen (#00FF00) render to a transparent WebP.

Usage:  python tools/chroma_key.py <input> <output.webp> [--soft 60 --hard 160] [--no-crop]

- Alpha comes from the colour distance to the sampled key green, so dark leaves stay opaque.
- Green spill is removed only on edge pixels, so foliage keeps its own green.
- Output is trimmed to the visible bounding box unless --no-crop is given.
"""
import argparse
import numpy as np
from PIL import Image, ImageFilter


def sample_key(rgb):
    """Median of the most key-like (strongly green) pixels, so corners covered by art don't matter."""
    flat = rgb.reshape(-1, 3)
    greenness = flat[:, 1] - np.maximum(flat[:, 0], flat[:, 2])
    pure = flat[greenness > 150]
    if len(pure) > 500:
        return np.median(pure, axis=0)
    h, w, _ = rgb.shape
    corners = np.concatenate([rgb[:8, :8].reshape(-1, 3), rgb[:8, -8:].reshape(-1, 3)])
    return np.median(corners, axis=0)


def cut(path, soft, hard, crop, kill_green=None, edge=7, despill_all=False, choke=0):
    rgb = np.asarray(Image.open(path).convert("RGB")).astype(np.float32)
    key = sample_key(rgb)
    dist = np.linalg.norm(rgb - key, axis=2)
    alpha = np.clip((dist - soft) / (hard - soft), 0, 1)
    if kill_green is not None:
        # also drop green shadows / steam-over-green that sit far from the key colour
        gness = rgb[..., 1] - np.maximum(rgb[..., 0], rgb[..., 2])
        alpha *= np.clip((kill_green - gness) / 25, 0, 1)

    # edge band = partly transparent pixels plus a 3px ring inside the subject
    a_img = Image.fromarray((alpha * 255).astype(np.uint8))
    eroded = np.asarray(a_img.filter(ImageFilter.MinFilter(edge))).astype(np.float32) / 255
    edge = (alpha < 0.999) | (eroded < 0.999)

    # un-mix the key colour out of semi-transparent edge pixels: F = (C - (1 - a) K) / a
    a3 = np.clip(alpha, 0.08, 1)[..., None]
    part = ((alpha > 0.02) & (alpha < 0.98))[..., None]
    rgb = np.where(part, np.clip((rgb - (1 - a3) * key) / a3, 0, 255), rgb)
    alpha = np.where(alpha < 0.08, 0, alpha)
    r, g, b = rgb[..., 0], rgb[..., 1], rgb[..., 2]
    limit = np.maximum(r, b)
    g = np.where(edge & (g > limit), limit + (g - limit) * 0.15, g)
    if despill_all:
        # subject has no real green: turn any green/yellow-green cast (green-lit rims) warm
        g = np.minimum(g, np.maximum(r * 0.92, b))
    if choke:
        # pull the matte in by `choke` px to drop a baked-in coloured outline, then soften it
        a_img = Image.fromarray((alpha * 255).astype(np.uint8)).filter(ImageFilter.MinFilter(2 * choke + 1))
        alpha = np.asarray(a_img.filter(ImageFilter.GaussianBlur(0.8))).astype(np.float32) / 255
    out = np.dstack([r, g, b, alpha * 255]).clip(0, 255).astype(np.uint8)
    im = Image.fromarray(out, "RGBA")
    if crop:
        bbox = im.getchannel("A").point(lambda v: 255 if v > 8 else 0).getbbox()
        if bbox:
            im = im.crop(bbox)
    return im, key


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("src")
    ap.add_argument("dst")
    ap.add_argument("--soft", type=float, default=60)
    ap.add_argument("--hard", type=float, default=160)
    ap.add_argument("--no-crop", action="store_true")
    ap.add_argument("--choke", type=int, default=0, help="shrink the matte by N px to remove an outline")
    ap.add_argument("--despill-all", action="store_true", help="subject has no green at all: remove green cast everywhere")
    ap.add_argument("--edge", type=int, default=7, help="odd px width of the despill ring inside the edge (try 15 for green-lit hair)")
    ap.add_argument("--kill-green", type=float, default=None,
                    help="also make pixels transparent whose green exceeds max(R,B) by this much (try 70)")
    a = ap.parse_args()
    im, key = cut(a.src, a.soft, a.hard, not a.no_crop, a.kill_green, a.edge, a.despill_all, a.choke)
    im.save(a.dst, "WEBP", quality=92, method=6)
    print(f"{a.dst}: {im.size}, key={key.astype(int).tolist()}")
