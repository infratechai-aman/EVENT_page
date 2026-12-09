# Events site: research, "How we beat them" and section list

Status: **waiting for client OK.** Nothing is built yet.

**Brand (temporary): Taste of Hindustan.** The client owns the domain. It's a different client from Persian Darbar, so **no Persian Darbar name, logo, characters or deck assets are reused.** Only the style language (Mode A + Mode B) carries over. All 3D art is new; see `ASSETS_NEEDED.md`.

---

## 00. Signature interactions (v3, client requests + extras)

### A. Pull-cord light switch: day ↔ night (client request)
- A brass pull-cord with a small tassel hangs from the top bar on the right, about 120px long, and sways gently (a pendulum spring).
- **Drag it down.** The cord stretches with rubber-band resistance. Pull it past the threshold, let go, and it snaps back with a spring bounce; on tap it does a quick pull animation. Keyboard: it's a real `<button aria-pressed>` with the label "Switch to night mode".
- **The flip.** The new theme spreads out from the cord's position as a circle (View Transitions API with `clip-path: circle()`, and a crossfade fallback). A soft click sound plays only if sound is on.
- **The world changes too, not just colours.** In day mode the 3D scenes use their **day versions** (ivory and warm sun). In night mode the **night versions** come in: lanterns, diyas and the neon sign light up with a glow, and fireflies or sparks start. Each scene needs a day and a night set of layers.
- The choice is remembered (`localStorage`); the first visit follows `prefers-color-scheme`.
- On mobile the cord sits in the top bar too, with a 44px or larger hit area, and you can pull it with a thumb.

### B. Receipt-print budget (client request)
- A small brass "bill printer" sits next to the estimator. As you change the guest count, package, add-ons (décor, DJ, photo, live counters) and date type (weekday or weekend/festive), it **prints a thermal receipt line by line**: the paper feeds up, there's a tick per line, and an optional printer sound.
- Totals give a **range** (for example ₹4.2L – ₹4.9L), with "APPROX. ESTIMATE · NOT A QUOTE" printed at the bottom, a dotted rule, and a barcode with a reference number.
- **Tear it off.** Drag the receipt down (or tap "Tear") and it rips along the zig-zag, then falls into the enquiry form, which comes pre-filled with those choices.
- "Send on WhatsApp" opens a pre-filled message with the summary; "Save" downloads the receipt as a PNG.
- Package prices live in one config block (`site.js` → `PRICING`). Until the client gives real numbers, they're marked **Sample**.

### C. More moves for the 100× feel
1. **Diya preloader (1.2s or less).** A diya lights, the flame flickers, and the Taste of Hindustan wordmark rises out of the glow. Repeat visits skip it.
2. **Build-your-thali.** On the menu step, drag dishes (on mobile, tap them) onto a 3D brass thali. Each dish lands with a small bounce, and the price per plate updates on the receipt.
3. **The arch door between scenes.** You walk through a jharokha arch into the next scene, which is the brand's signature transition.
4. **Velvet-curtain case studies.** A portfolio card opens with curtains parting (clip-path) into the full case-study page.
5. **Diya rail timeline.** In "How it works", each step **lights a diya** as you scroll to it, and the gold rail joins them up.
6. **Marigold tap bloom.** Tap anywhere (or click a CTA on desktop) and a tiny burst of marigold petals blooms from that spot. It's capped and light, and off with reduced motion.
7. **Gold cursor (desktop).** A small gold ring that grows and reads "View" over portfolio cards and "Drag" over carousels. Buttons pull slightly toward the cursor (magnetic).
8. **Digital invite card.** When the enquiry is sent, it becomes a shareable invitation card (canvas → PNG) with the event type, date and guest count, which can go straight to WhatsApp.
9. **Ambient sound, off by default.** One toggle turns on a soft shehnai/santoor loop plus the UI clicks (cord, printer, tear). Muted until the user chooses.
10. **Availability heat-calendar.** Dates glow by demand (festive and wedding season). It's labelled **Illustrative** until real booking data is connected.

---

## 0. Direction (v2): the two Darbar decks are the style bar, not the sites below

The reference sites in section 1 are fine for features but plain to look at. The real visual bar is the style of the two decks we made earlier (for another client):

- `pitch-deck/deck/index.html` (Mode A, 3D cinematic): layered 3D-movie scenes, host characters, lanterns, petals, neon sign, mouse parallax.
- `pitch-deck/corporate/index.html` (Mode B, corporate): photo wall, Outfit + Cormorant italic gold, counters, code-made charts.

**What the decks do well:** every slide is a finished movie frame, the gold-on-navy type is bold, the characters give warmth, and nothing is ever static.

**What they can't do (as slides):** you click to move on; motion doesn't respond to scrolling or touch; on a phone it's a letterboxed 16:9 box; there's no portfolio, booking or price flow.

### How the website becomes "100× the deck"

1. **Scroll is the camera.** Each section is a 3D set: bg / mid / characters / props / fg. As you scroll, the camera dollies forward. Near layers move faster and grow, far layers barely move. Sections pin (sticky), so one scroll stroke plays a short shot. This is scrubbed, not just a reveal that plays once.
2. **The arch transition (signature move).** Between scenes you "walk through" a Persian arch: an arch-shaped `clip-path` opens from the centre into the next scene, with a gold edge glow. This replaces the generic slide wipe, and it's ownable for the brand.
3. **Dusk → night as you scroll.** The hero venue starts at golden hour. As you scroll, a night layer crossfades in, the neon sign and lanterns light up, and the windows glow. The opening shot alone tells a story.
4. **Living characters.** The hosts breathe and blink, turn toward the cursor or tilt direction, and wave when tapped (a pose swap with a quick cross-dissolve). The chef's handi steams.
5. **Touch = parallax on phones and tablets.** Gyroscope tilt moves the layers (with an iOS permission tap: "Tilt to explore"), dragging moves them too, every card sinks on press with a gold glint, carousels have momentum and rubber-band edges, and there's light haptics on Android. Mobile gets **portrait-composed scenes** (layers re-placed for 9:16), not a shrunken 16:9 box.
6. **Real proof sits right under the movie.** Mode B sections (photo wall, portfolio grid, venues, floor plan, price estimator, enquiry card) give the facts the decks never had.
7. **Finale = deck finale ×2.** The hosts sit under a gold arch halo with god rays and sparks, and the live enquiry card builds in front of them, with WhatsApp in one tap.

### Hero sequence (first 3 scroll strokes)
1. **Shot 1:** the venue exterior at golden hour, hosts at the door, headline "Every celebration, *remembered.*", two CTAs, meta row.
2. **Shot 2:** scroll in and the camera pushes toward the door; night falls, the neon lights up, petals start.
3. **Shot 3:** through the arch into the banquet hall, and the tilted photo/video wall of real past events rises behind the "Event types" panels.

### v4: The full event range, with two audiences
The client runs **far more than dinners**: weddings, birthdays, corporate parties, **stand-up comedy shows**, and many more. So the site serves **two kinds of visitor**, and the hero sends each one down their own path:

| Path | Who | What they do | CTA |
|---|---|---|---|
| **Host with us** (private) | Someone planning their own event | Pick an event type → venue → package → receipt budget → enquiry | "Plan your event" |
| **What's On** (public, ticketed) | Someone looking for a night out | Browse shows → pick a date → choose seats → book tickets | "See what's on" |

**Event catalogue.** Each type is one entry in a single `EVENTS` config, so adding a new type is a few lines:

| Group | Types |
|---|---|
| Celebrations | Weddings · Engagement / Roka · Sangeet & Mehendi · Birthdays · Anniversaries · Baby showers · Kitty parties · Reunions |
| Corporate | Office parties · Annual dinners · Product launches · Offsites & conferences · Award nights |
| Shows (ticketed) | **Stand-up comedy** · Open mics · Live music & ghazal nights · Mushaira / poetry · Qawwali nights |
| Seasonal | Diwali · Eid · Holi · Christmas · New Year's Eve · Food festivals (Biryani fest, Kebab week) |
| Screenings | Cricket / IPL screenings · Big-match nights |
| Intimate | Private dining · Chef's table · Proposals |

**New interactions this needs:**
1. **3D event-type badges.** Each type gets a bold 3D hero prop (cake, vintage mic, dhol, varmala, trophy, cricket bat, ghazal harmonium…) floating over its panel. It turns toward the cursor or tilt, bobs gently, and **pops forward when you tap**. This is the "bold premium 3D" look for the whole catalogue. (These are props, not orbiting icons, so they don't break the skill's "rejected" list.)
2. **Category switcher with a morphing layout.** Chips for Celebrations / Corporate / Shows / Seasonal / Screenings / Intimate. The panels reshuffle with a FLIP animation, and the 3D badges fly to their new spots.
3. **What's On: ticket rail + calendar.** Show cards look like **real paper tickets** (a stub with a perforation and a serial number). Swipe the rail, or switch to a month calendar with dots per show. Filters: Comedy · Music · Poetry · Festive · Screening.
4. **Stand-up show page = a mini comedy club.** A dark stage scene (brick wall, a single mic, a spotlight that **follows your cursor or finger**), the comedian lineup, timings, an age rating, and a **seat picker** (code-made SVG club layout: front tables, bar seats, balcony) with live price.
5. **Tear-the-ticket booking.** After choosing seats, drag to tear the stub off (the same tear mechanic as the receipt). The stub becomes the booking summary, then WhatsApp / pay. Seat counts appear only when real data is connected; until then they're labelled **Sample**.
6. **Light switch on the comedy stage:** in night mode, the club lights go down and only the spotlight remains. It's the best moment to show the cord.
7. **Receipt budget per type.** The estimator's line items change with the event type (a wedding adds décor + mandap, corporate adds AV + branding, a birthday adds cake + balloon décor).

### Updated section list (Mode A scenes marked ★)
| # | Section | Visual |
|---|---|---|
| 1 | ★ Hero: venue at dusk, hosts, push-in, arch transition. CTAs **"Plan your event"** + **"See what's on"** | 3D scene, scroll-scrubbed |
| 2 | **What we host:** category chips + panels with 3D badges + video loops, photo wall behind | Mode B + 3D props |
| 3 | ★ **What's On:** comedy-club scene header (spotlight follows the cursor/finger), ticket rail + calendar | 3D scene + tickets |
| 4 | ★ "A night at Taste of Hindustan": banquet hall scene, guests, the chef with steaming handi, menu chips floating | 3D scene |
| 5 | Portfolio bento (filter by every type) + case-study pages | Mode B |
| 6 | Venues + interactive floor plan (layouts include **theatre / comedy-club** seating) | Mode B + SVG |
| 7 | Packages + build-your-thali + receipt budget (line items per event type) | Mode B |
| 8 | How it works: diya rail timeline | Mode B |
| 9 | Numbers + testimonials (from weddings, corporate, show-goers) | Mode B (ivory) |
| 10 | ★ Finale + enquiry: hosts, arch halo, god rays, sparks, live event card | 3D scene + form |
| 11 | Footer | ink |

**Extra pages (shared templates):** `events/<slug>.html` (case study), `shows/<slug>.html` (a ticketed show with a seat picker), `host/<type>.html` (a landing page per event type for SEO, such as "Birthday party venue in Pune").

Three Mode A scenes plus the finale keep the movie feel without slowing the page. Each scene's layers are lazy-loaded WebP with alpha, about 150–400 KB each.
Working brief (until confirmed): Taste of Hindustan, a Mughlai restaurant group in Mumbai & Pune that hosts private events (weddings, birthdays, corporate parties and more) and runs public ticketed shows (stand-up comedy, music, poetry, festive nights, screenings).
Style: darbar-cinematic-web, **Mode B base + Mode A 3D touches** (hero depth layer and enquiry finale).

---

## 1. Research table

How to read the "Source" column: **live** means I opened the page on 9 Dec 2026. **memory** means it comes from my prior knowledge of the site; re-check it before quoting it anywhere, because sites change.

| # | Site | Hero idea | How past events are shown | Booking / enquiry flow | Signature motion | One weakness | Source |
|---|---|---|---|---|---|---|---|
| 1 | The Leela Palace Jaipur, Weddings | Full-bleed ballroom photo, logo centred, "Enquire now" in the header | Not shown. Venue photos only, no real weddings | Short form: name, phone, email, event purpose, notes. Plus "Download factsheet" and a 360° tour | Little motion; static page | The capacity table (11 venues × 7 layouts) is a raw spreadsheet with no visual. There's no proof of past weddings, and the cookie bar covers the hero | live |
| 2 | Taj Hotels, "Timeless Weddings" | Editorial photo + script headline | Destination "collections" grid by palace | "Enquire" form that sends you to a sales team | Soft fades | It reads like a brochure. It sells palaces, not the actual celebrations people threw there | memory (page loaded, didn't render) |
| 3 | Aman, events and weddings | Huge calm landscape, lots of space | Not shown; mood images only | An "Enquire" email form | Slow fades, nothing on hover | Beautiful but cold: no numbers, prices or process | memory |
| 4 | Tomorrowland | Aftermovie video plus a themed world illustration | Aftermovies and themed chapters per year | Ticket waves with a queue system | Big full-screen video and world-building scenes | Heavy. Slow on mobile, and the content is hidden behind spectacle | memory |
| 5 | Coachella | Bold poster-style lineup hero | Photo galleries per year | Passes go to a ticket partner | Lineup poster reveal | Navigation is crowded, and old years are hard to browse | memory + search |
| 6 | Glastonbury | Text and news, a utilitarian feel | News archive and photo galleries | Registration first, then a ticket ballot | Almost none | Pure utility with no premium feel at all | memory |
| 7 | Apple Events pages | One huge product shot, a keynote date and a "Watch" button | A replay archive with thumbnails | One button | Scroll-linked product reveals, text fading in word by word | Built around one moment, with nothing for browsing a portfolio | memory |
| 8 | Figma Config (conference) | Kinetic type, a big date and the city | Talk videos by year | A ticket tier picker | Playful type and shape animations | Tiers and prices are hidden behind extra clicks | memory |
| 9 | Cartier Watches & Wonders 2026 (Awwwards Site of the Day, 25 May 2026) | Luxury product theatre | Not applicable | Not applicable | Award-level transitions | A product launch with no booking flow. Useful only as a polish benchmark | search (award confirmed; not opened) |
| 10 | Indian luxury wedding planners (WDC / Devika Narain style) | Full-screen wedding film | Case studies per couple: photos plus a short story | "Get in touch" form, sometimes Instagram DMs | Video hero, slow galleries | No price guidance, no venue facts, and the enquiry form gives no feedback | memory |

**Patterns:** venues sell **rooms**, planners sell **stories**, festivals sell **energy**, and Apple sells **polish**. None of them sells all four on one page. Almost none offers price guidance, and none has an enquiry flow that shows you what you're building as you fill it in.

---

## 2. How we beat them: 7 moves nobody combines

1. **A living hero wall you can touch.** A tilted wall of photos and video clips that scrolls endlessly, with a 3D depth layer in front (lanterns, a jharokha arch, floating petals) that moves with the mouse on desktop and with the phone's tilt or drag on mobile. Tap any tile and it flies open into that event's case study.
2. **Rooms + stories + energy + polish on one page.** Every venue card links to real past events held there, and every case study links back to its venue. No one we studied joins the two.
3. **Capacity as an interactive floor plan, not a spreadsheet.** Pick a layout (round tables, theatre or cocktail) and a guest count. An SVG plan redraws its tables and shows whether the room fits. This replaces Leela's raw table.
4. **Honest live price estimator.** Guests × package × add-ons gives a live range with animated bars and a receipt that prints line by line. It's clearly marked "Estimate". The luxury sites we studied never show a number.
5. **An enquiry that builds your event card.** A multi-step form where a summary "invitation card" fills in on the right as you answer: event type, date, guests, venue. It ends with a one-tap WhatsApp message that's already filled in.
6. **Touch-first life on phones and tablets.** Every card responds to a press (it sinks and the gold glints), carousels have swipe momentum and rubber-band edges, the hero reacts to tilt, counters re-run on tap, and there's a light vibration on Android where it's supported. The mobile site feels like an app, not a reduced desktop.
7. **A cinematic finale behind the form.** A faint photo wall, a gold arch halo and sparks behind the enquiry, so the last screen hits like the first one.

---

## 3. Section list (refined)

| # | Section | Surface | Key interaction |
|---|---|---|---|
| 0 | Gold progress blade + top bar | — | Scroll progress; nav shrinks after the hero |
| 1 | **Hero**: wall + 3D depth layer, headline, "Plan your event" / "See past events", meta row (venues · capacity · cuisines) | navy | Tilt/drag parallax, tap a tile to open it, word reveal |
| 2 | **Event types**: Weddings · Corporate · Birthdays · Festive nights · Private dining | ivory | Accordion panels that expand on hover or tap, each with a video loop |
| 3 | **Upcoming events** | navy | Date-badge cards, swipe rail, RSVP / Book |
| 4 | **Portfolio**: filterable bento grid → `events/<slug>.html` case studies on one shared template | ivory | Filter chips with layout morph, card tilt, swipe on mobile |
| 5 | **Venues**: Mumbai & Pune outlets | navy | Photo carousel, the interactive floor plan (move 3), map link |
| 6 | **Menus & packages + estimator** | ivory | Tier cards and the live receipt estimator |
| 7 | **How it works**: Enquire → Visit → Tasting → Day-of → After | navy | Gold rail draws as you scroll and each step lights up |
| 8 | **Numbers** | ivory | Counters |
| 9 | **Testimonials** (+ optional video) | navy | Crossfading big italic quotes, swipe to change |
| 10 | **Enquiry** finale | navy | 5-step form, live event card, WhatsApp / call, faint wall + halo + sparks |
| 11 | **Footer** | ink | Addresses, hours, socials, Instagram grid slot, "Made in Mumbai" |
| — | Mobile sticky bar | — | "Plan your event" + WhatsApp, tap targets of 44px or more |

**Stack:** vanilla HTML/CSS/JS with no build step and self-hosted fonts. `assets/media.json` is the single media manifest. Case studies use `events/_template.html` plus a JSON entry each, so a new event means one JSON block and its photos.

**Backups:** before any redesign, the current files are copied to `_backup/<date-time>/`.

---

Sources: [Leela Palace Jaipur weddings](https://www.theleela.com/the-leela-palace-jaipur/weddings) · [Taj weddings](https://www.tajhotels.com/en-in/wedding) · [Awwwards listings](https://www.awwwards.com/websites/%23202021/) · [Ticket Tailor festival sites](https://www.tickettailor.com/blog/6-examples-of-festival-websites-that-work-brilliantly)
