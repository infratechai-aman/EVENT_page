# Taste of Hindustan: assets needed

Four kinds of assets: **(A) 3D art** (AI-made, 3D-animated-movie look), **(B) real photos and video**, **(C) brand and content**, **(D) optional audio**.
Anything not listed here (the pull-cord, the receipt, the arch frame, the diya flame, petals, sparks, fireflies, charts and the floor plan) **is drawn in code**, so you don't need to make it.

Until an asset arrives, the site shows a labelled navy or ivory placeholder in its slot.

---

## A. 3D art (the "bold premium 3D" look)

### Rules for every image
- **Style line (put this in every prompt):**
  `stylized 3D animated movie style, Pixar-like proportions, soft cinematic lighting, rich detail, Mughal / North-Indian décor, brass and marigold accents, deep navy and warm gold palette`
- **No text in the image.** AI spells signboards wrong. Leave signboards **blank** and the site writes "Taste of Hindustan" on them in code.
- **Cut-outs** (characters, props, foreground) go on a flat **#00FF00 green** background with no shadow on the floor. I'll key them out to transparent WebP.
- **Backgrounds** are full frame: 3840×2160 for desktop, plus a **portrait 1440×2560** version for phones (recomposed, not cropped).
- **Day + night:** every scene layer marked ☀/☾ needs **both versions with the same camera, same framing and same objects**; only the lighting changes. This powers the pull-cord light switch.
- **People:** customers and guests are **fictional**. If the real owners or hosts become characters, get 3 reference photos each (front, 3/4, full body) and **their written consent**.
- **File names:** `<scene>_<layer>_<name>_<day|night>.png`, for example `h_bg_sky_day.png`, `h_fg_lanterns_night.png`.

### Scene H: Hero (restaurant exterior), most important
| Slot | ☀/☾ | Size | Prompt (add the style line) |
|---|---|---|---|
| `h_bg_sky` | ☀ ☾ | 3840×2160 + portrait | Day: a warm golden-hour sky over a city skyline with soft clouds. Night: a deep indigo starry sky over the same skyline, with city lights |
| `h_mid_facade` | ☀ ☾ | about 2600px wide, green bg | Grand Mughal-style restaurant front with a carved sandstone jharokha arch entrance, brass doors, a **blank** wide signboard above, warm interior glimpsed. Night: the windows glow amber and the signboard edge is lit |
| `h_fg_lanterns` | ☀ ☾ | green bg | 3 brass Moroccan/Mughal hanging lanterns on chains, different lengths. Day: unlit. Night: glowing warm |
| `h_fg_planters` | ☀ ☾ | green bg | Brass urns with marigolds and palms, plus a low stone step. Night: tiny diyas lit on the step |
| `h_char_hosts` | — | about 2000px tall, green bg | Two welcoming hosts at the door (owner + head chef, or fictional), in smart Indian attire / chef whites. **3 poses**: idle smile, waving, gesturing "come in" |

### Scene B: Banquet hall ("A night at Taste of Hindustan")
| Slot | ☀/☾ | Size | Prompt |
|---|---|---|---|
| `b_bg_hall` | ☀ ☾ | 3840×2160 + portrait | Grand banquet hall with carved arches, crystal chandeliers and an ivory-and-gold palette. Day: sunlight through jali screens. Night: chandeliers lit, warm uplights |
| `b_mid_stage` | ☀ ☾ | green bg | A wedding/reception stage with a floral marigold-and-rose backdrop, two ornate chairs and drapes |
| `b_mid_tables` | ☀ ☾ | green bg | 3 round banquet tables with gold chargers, flowers and brass candle holders. Night: candles lit |
| `b_char_chef` | — | green bg | A jolly chef carrying a big brass biryani handi with the lid slightly open (steam is added in code). Poses: idle, lifting the lid |
| `b_char_guests_wedding` | — | green bg | A fictional bride and groom in rich Indian wedding outfits, smiling and walking |
| `b_char_guests_corporate` | — | green bg | A fictional group of 3 colleagues in smart business attire, toasting with mocktails |
| `b_char_guests_birthday` | — | green bg | A fictional family with a child holding balloons beside a cake |
| `b_fg_garlands` | ☀ ☾ | green bg | Hanging marigold strings and rose torans across the top of the frame. Night: tiny fairy lights woven in |

### Scene F: Finale (enquiry)
| Slot | ☀/☾ | Size | Prompt |
|---|---|---|---|
| `f_bg_courtyard` | ☀ ☾ | 3840×2160 + portrait | A Mughal courtyard with a fountain, arches and lanterns, softly out of focus. Day: dusk. Night: lantern-lit |
| `f_char_hosts_finale` | — | green bg | The same hosts as the hero, larger, arms open in welcome (the halo and god rays are added in code) |

### Scene S: Comedy club / shows stage ("What's On")
| Slot | ☀/☾ | Size | What |
|---|---|---|---|
| `s_bg_club` | ☀ ☾ | 3840×2160 + portrait | Brick-wall club with a small stage, a single mic and a stool. Night = house lights off (the spotlight is added in code) |
| `s_char_comedian` | — | green bg | Fictional stand-up comic, mid-joke |
| `s_char_singer` | — | green bg | Fictional ghazal singer at a harmonium |
| `s_char_audience` | — | green bg | Back-view audience silhouettes for the bottom of the frame |

### Event-type 3D badges (26, green bg, 2048×2048)
One bold glossy 3D object per event type, all from the same camera, for example: varmala + kalash (wedding), cake with sparklers (birthday), trophy (corporate), **vintage mic (stand-up)**, harmonium + tabla (music), diyas on rangoli (Diwali), bat + ball + retro TV (IPL screening). The full list and prompts are in `ASSET_PROMPTS.md`.

### Props (transparent, green bg, about 1200px)
| Slot | Used in | Prompt |
|---|---|---|
| `p_diya_off` / `p_diya_on` | Preloader, "How it works" rail | A brass diya oil lamp, 3/4 view. Off: unlit wick. On: a small warm flame |
| `p_thali_empty` | Build-your-thali | A large round brass thali with 6 empty katoris, top-down |
| `p_dish_*` (8) | Build-your-thali | Each one **top-down in a brass katori**: biryani, butter chicken, dal makhani, paneer tikka, naan basket, raita, gulab jamun, kheer |
| `p_handi` | Menu section, steam emitter | A brass handi pot with a lid, 3/4 view |
| `p_cake` | Birthday panel | A tiered celebration cake with gold leaf and marigold |
| `p_gift_boxes` | Festive panel | A stack of gift boxes in gold and maroon with ribbons |
| `p_curtain_l` / `p_curtain_r` | Case-study open | A heavy maroon velvet theatre curtain with a gold fringe (left and right halves) |
| `p_printer` | Receipt budget | A small vintage brass bill printer with a paper slot at the top, front 3/4 view |

**Total 3D:** 87 images (including portrait versions for phones and tablets: 4 scenes in day/night, 10 characters, 26 event badges, 17 props). If you only want a start, the **minimum set** is all of Scene H + `p_diya_on/off` + `p_printer`.

---

## B. Real photos and video (no stock, no AI)
| Slot | Qty | Spec | What to shoot |
|---|---|---|---|
| Hero wall photos | 16–24 | ≥1600px long side; mix of 3:4 and 4:5 | Stage wide shots, table close-ups, food plating, décor details, candid crowd (with permission) |
| Hero wall clips | 4–6 | 6–8s, 1080p, no audio | Slow pans across décor, food being served, sparklers, the dance floor |
| Event-type loops | 5 | 6–10s, 1920×1080, seamless | One each: wedding, corporate, birthday, festive night, private dining |
| Case studies | 4–6 events | 1 hero video 8–12s + 8–12 photos each | Plus facts: date, guests, venue, menu, décor, and a host quote (with consent) |
| Past shows | 4–8 shows | 6–10 photos each + a 10s clip | Comedian on stage, audience laughing (with permission), stage lighting, queues and full house |
| Performers | per show | Square headshot ≥800px + a short bio | Comedian / artist photos **supplied by them, with consent** |
| Venues | per outlet | 6–10 photos, 16:9 wide + details | Empty hall wide, each layout (round / theatre / cocktail), entrance, washrooms, parking |
| 360° (optional) | per outlet | Equirectangular JPG | One spot in the middle of each hall |
| Video testimonial (optional) | 1–2 | 20–40s, 1080p | Host talking to camera, good audio |
| Instagram grid | 6 | Square, ≥1080px | Recent posts |
| OG share image | 1 | 1200×630 | Best hero shot (I'll add the title in code) |

---

## C. Brand and content
- **Logo:** SVG (best) or 2000px transparent PNG, plus a wordmark-only version. Until then the site uses a typeset "Taste of Hindustan" wordmark in the brand fonts.
- **Domain:** the exact domain (for SEO, OG and schema).
- **Outlets:** names, addresses, Google Maps links, hours, capacity per hall per layout.
- **Contact:** phone, WhatsApp number, email, Instagram, Facebook and YouTube handles.
- **Prices:** package tiers with per-guest prices, add-on prices, and the weekend/festive surcharge (for the receipt).
- **Numbers:** events hosted, guests served, years running, Google rating. Only real numbers.
- **Testimonials:** 3–6 real quotes with name (or initials), event type and guest count, used with consent.
- **Upcoming events / shows:** title, type, date and time, venue, lineup, age rating, ticket price per seat zone, seats (only if real), and the booking/payment method (WhatsApp, a ticket partner link, or an on-site payment gateway).
- **Event catalogue:** confirm which types you actually offer (the full list is in PLAN.md, v4). I'll hide any you don't.
- **City for "Made in …":** Mumbai or Pune?

## D. Optional audio (off by default)
- An ambient loop: soft santoor or shehnai, 60–90s, seamless, **licensed** (royalty-free with a licence you keep).
- UI sounds (cord click, printer tick, paper tear) are synthesized in code unless you want custom ones.
