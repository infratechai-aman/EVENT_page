# Media still needed — Taste of Hindustan site

Everything below shows as a labelled placeholder or a code-made fallback today.
Swap paths in `js/config.js` (`media`, `outlets`, `shows`, `pricing`, `testimonials`) — no other file needs editing.

## 3D assets (AI renders, green screen)
| File | Where it shows | Status |
|---|---|---|
| `assets/3d/cut/p_printer.webp` | Estimate → brass bill printer | Sent in chat, not saved to disk. Save the image into `assets/3d/drafts/` and I'll cut it. CSS printer shows until then |
| `assets/3d/cut/p_curtain_l.webp`, `p_curtain_r.webp` | Planned: velvet-curtain opening for show pages | Same as above |
| `b_char_guests_wedding` | Banquet → "Wedding" occasion card | Missing (placeholder card) |
| `s_char_singer` (fictional face) | What's On, ghazal night | Re-make with an original face |
| Portrait 9:16 versions of sky, facade, hall, club, courtyard | Phones (now cropped from 16:9) | Optional, improves mobile |
| 2× upscales of all scenes and characters | Sharper on 4K / retina | Recommended |
| 26 `x_*` event badges | What we host tiles (line icons used now) | Optional |

## Real photos & video (client)
- Portfolio: 6+ real event photos (wedding reception, corporate night, 1st birthday, stand-up crowd, sangeet, festive table), landscape and portrait mix, 1600px WebP.
- Venues: 1 exterior + 1 hall photo per outlet (16:8).
- OG image `assets/og/og-home.jpg` (1200×630).
- Optional: 10–20s muted loop of a real night for the hero wall.

## Content & facts (client to confirm)
- Logo file (SVG/PNG). The header uses a CSS arch + wordmark until then.
- Outlet names, addresses, map links, hours, capacities (seated / standing / theatre) and space names.
- Phone, WhatsApp number (digits only), email, Instagram.
- Real show line-up: title, date, time, outlet, price, seats, booking method. Set `sample:false` to publish Event JSON-LD.
- Real menu tiers, per-guest prices, venue fees, add-on prices.
- Real numbers (events hosted, years, largest event) and 3+ real reviews with permission.
- Consent from anyone shown as a character (hosts, chef, finale hosts).

## Tech follow-ups
- Self-host fonts (Outfit, Cormorant Garamond, Playfair Display) as woff2 for offline use.
- Enquiry form sends via WhatsApp only; add a backend or form service if email leads are needed.

## TEMP stock media (client preview only, replace before launch)
Free-licence stock hot-linked from Unsplash (images.unsplash.com) and Pexels (videos.pexels.com).
Swap these for the client's own photos and footage once they share them.
- Site 1: portfolio cards and venue photos (`index.html`, `js/config.js` outlet `photo`), wedding video reel (`.reel`).
- Site 2: arch video (`.cine`), kitchen strip (`.kitchen`), occasion and show photos (`img:` keys in `site2/js/main.js`).
Search for `TEMP` and `unsplash`/`pexels` to find every one.
