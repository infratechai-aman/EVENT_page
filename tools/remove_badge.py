"""Paint out small logos/badges on clothing by filling from same-fabric neighbours.

Usage: python tools/remove_badge.py <in> <out.png> x,y [x,y ...] [--box 26] [--radius 20] [--fabric-red]

--radius     take every gold pixel within this distance of the centre (default: only the blob at the centre)
--fabric-red the garment itself is red/maroon, so red neighbours are valid fill sources

Each x,y is the badge centre. Only a (2*box)^2 crop around it is processed.
Neighbours that are a different material (red check towel, key green, dark buttons)
are ignored, so their colour does not bleed into the patch.
"""
import sys
import numpy as np
from PIL import Image, ImageFilter


def _component(m, cy, cx):
    """Keep only the gold blob nearest the crop centre (4-connected flood fill)."""
    ys, xs = np.nonzero(m)
    if len(ys) == 0:
        return m
    k = np.argmin((ys - cy) ** 2 + (xs - cx) ** 2)
    keep = np.zeros_like(m)
    stack = [(ys[k], xs[k])]
    h, w = m.shape
    while stack:
        y, x = stack.pop()
        if 0 <= y < h and 0 <= x < w and m[y, x] and not keep[y, x]:
            keep[y, x] = True
            stack += [(y + 1, x), (y - 1, x), (y, x + 1), (y, x - 1)]
    return keep


def fill_crop(c, radius=None, red_ok=False):
    r, g, b = c[..., 0], c[..., 1], c[..., 2]
    gold = (r > 110) & (g > 70) & (b < 150) & (r - b > 50) & (g - b > 25) & (g > 0.55 * r)
    if radius:
        yy, xx = np.mgrid[:c.shape[0], :c.shape[1]]
        gold &= (yy - c.shape[0] // 2) ** 2 + (xx - c.shape[1] // 2) ** 2 <= radius ** 2
    else:
        gold = _component(gold, c.shape[0] // 2, c.shape[1] // 2)
    mask = np.asarray(Image.fromarray(gold.astype(np.uint8) * 255).filter(ImageFilter.MaxFilter(7))) > 0
    red = (r - g > 60) & (r > 120)
    bad = ((g - r > 80) & (g - b > 80)) | ((r < 90) & (g < 60) & (b < 70))
    if not red_ok:
        bad |= red
    bad &= ~mask
    wt = ((~mask) & (~bad)).astype(np.float32)
    cur = np.where(mask[..., None], 0, c).astype(np.float32)
    for _ in range(900):
        p = np.pad(cur * wt[..., None], ((1, 1), (1, 1), (0, 0)), mode="edge")
        q = np.pad(wt, 1, mode="edge")
        s = p[:-2, 1:-1] + p[2:, 1:-1] + p[1:-1, :-2] + p[1:-1, 2:]
        n = q[:-2, 1:-1] + q[2:, 1:-1] + q[1:-1, :-2] + q[1:-1, 2:]
        upd = mask & (n > 0)
        cur[upd] = s[upd] / n[upd][:, None]
        wt = np.where(upd, 1.0, wt)
    rng = np.random.default_rng(1)
    cur[mask] += rng.normal(0, 1.6, (int(mask.sum()), 3))
    return cur.clip(0, 255), mask


if __name__ == "__main__":
    args = sys.argv[1:]
    box, radius, red_ok = 26, None, False
    if "--box" in args:
        i = args.index("--box"); box = int(args[i + 1]); del args[i:i + 2]
    if "--radius" in args:
        i = args.index("--radius"); radius = int(args[i + 1]); del args[i:i + 2]
    if "--fabric-red" in args:
        args.remove("--fabric-red"); red_ok = True
    src, dst, pts = args[0], args[1], [tuple(map(int, p.split(","))) for p in args[2:]]
    im = np.asarray(Image.open(src).convert("RGB")).astype(np.float32).copy()
    for x, y in pts:
        y0, y1, x0, x1 = y - box, y + box, x - box, x + box
        filled, m = fill_crop(im[y0:y1, x0:x1], radius, red_ok)
        im[y0:y1, x0:x1][m] = filled[m]
    Image.fromarray(im.astype(np.uint8)).save(dst)
    print(dst, "patched", len(pts))
