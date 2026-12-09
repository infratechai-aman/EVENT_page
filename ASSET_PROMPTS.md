# Taste of Hindustan: full AI prompts for every 3D asset

Every prompt below is **complete**, so you can paste it into any image tool (Midjourney, DALL·E / GPT image, Ideogram, Firefly, Leonardo) without adding anything.

## How to use these prompts
1. **Make one scene at a time, and make the DAY version first.** Then make the NIGHT version **from the day image** (image-to-image or "edit"), so the camera and objects stay the same and only the lighting changes. If your tool can't edit, attach the day image as a reference and paste the night prompt.
2. **Cut-outs** (anything with "on a flat pure green background") must have **no floor shadow and no green on the subject**. If the tool adds a shadow or floor, regenerate it.
3. **Keep characters consistent:** generate the character's **idle** pose first, then use it as the reference image for its other poses.
4. **Sizes:** "16:9" = 3840×2160 (or the largest your tool gives). "9:16" = 1440×2560. "1:1" = 2048×2048. "2:3" = 1600×2400.
5. **Negative prompt** (use it where your tool has one; otherwise ignore):
   `text, letters, words, logo, watermark, signature, blurry, low detail, deformed hands, extra fingers, cropped head, photorealistic photo, flat 2D cartoon, anime`
6. **Save with the file name** given in each heading. Put everything in `assets/3d/` and I'll do the cutting and WebP conversion.

---

## Which images cover which screens

| Kind of image | Desktop (16:9) | Laptop / landscape tablet (16:10, 4:3) | Portrait tablet (3:4) | Phone (9:19.5) |
|---|---|---|---|---|
| **Backgrounds** (sky, hall, courtyard, club) | 16:9 file | Same 16:9 file, sides trimmed | **9:16 portrait file**, top/bottom trimmed | 9:16 portrait file |
| **Wide hero cut-outs** (`h_mid_facade`, `b_mid_stage`, `s_bg_club` mid area) | 16:9 file | 16:9 file | **Portrait version** (below) | **Portrait version** (below) |
| **Other wide strips** (planters, garlands, tables, audience) | As made | As made | Cropped and placed in code | Cropped and placed in code (the centre part is used) |
| **Characters, badges, props** (transparent) | One file works everywhere: re-sized and re-placed in code per screen | ← | ← | ← |

**Safe zone rule** (already in the prompts below): keep every important thing (arch, door, mic, stage chairs, fountain) inside the **centre 60% width** of a 16:9 image and the **centre 70% height** of a 9:16 image. Then any screen can trim the edges without cutting anything that matters.

**Make backgrounds bigger than the screen:** 3840×2160 and 1440×2560 leave room for the parallax camera to move without showing an edge.

### Extra portrait versions of the wide hero cut-outs (9:16, green background)

#### h_mid_facade_day_portrait.png / h_mid_facade_night_portrait.png
> Paste the matching `h_mid_facade` prompt (day or night) but change "Front view of a grand Mughal-style Indian restaurant façade" to "**Tall vertical** front view of a grand Mughal-style Indian restaurant façade, a narrow, tall composition", and add: "the arch entrance and the blank signboard centred and filling the middle of the frame, one jali window on each side, a single chhatri dome on top". Use the 16:9 version as the reference image so the design matches.

#### b_mid_stage_day_portrait.png / b_mid_stage_night_portrait.png
> Paste the matching `b_mid_stage` prompt but change "A lavish Indian wedding reception stage" to "**Tall vertical** view of a lavish Indian wedding reception stage, a narrow, tall composition", and add: "the flower arch rising tall above the two chairs, the drapes falling straight down at both edges". Use the 16:9 version as the reference image.

#### s_mid_stage_portrait (no extra file needed)
The club background already has a portrait version, and the mic and stool sit in its lower half.

---

## SCENE H: Hero (restaurant exterior)

### h_bg_sky_day.png (16:9)
> Wide cinematic background plate of a warm golden-hour sky above a distant Indian city skyline: soft peach, amber and rose clouds, gentle sun glow low on the right, faint silhouettes of domes and modern towers on the horizon, lots of empty sky in the upper two-thirds, no foreground objects. Stylized 3D animated movie style, Pixar-like, soft cinematic lighting, rich painterly detail, warm gold and deep navy palette. No text.

### h_bg_sky_night.png (16:9), made from the day image
> Same exact camera and skyline as the reference image, now at night: deep indigo-to-navy sky full of soft twinkling stars, a thin crescent moon on the upper left, warm amber city lights glowing on the distant domes and towers, a faint purple haze on the horizon. Stylized 3D animated movie style, Pixar-like, soft cinematic lighting, rich detail. No text.

### h_bg_sky_day_portrait.png / h_bg_sky_night_portrait.png (9:16)
> Use the two prompts above, but change "Wide cinematic background plate" to "Tall vertical phone-screen background plate", and keep the skyline in the bottom quarter with sky filling the rest.

### h_mid_facade_day.png (16:9, green background)
> Front view of a grand Mughal-style Indian restaurant façade, isolated on a flat pure green (#00FF00) background: a carved sandstone jharokha arch entrance with tall brass-studded wooden doors half open, warm interior glimpsed inside, intricate jali lattice windows on both sides, small domed chhatris on the roofline, a wide **blank** dark-wood signboard framed in brass above the arch (empty, no letters), stone steps at the entrance. Daylight, warm golden-hour light from the right. Stylized 3D animated movie style, Pixar-like proportions, soft cinematic lighting, rich detail, sandstone, ivory and brass palette. No text, no floor shadow.

### h_mid_facade_night.png, made from the day image
> Same exact façade, camera and framing as the reference image, now at night on a flat pure green (#00FF00) background: the windows and jali glow warm amber from inside, the arch is outlined with warm string lights, the brass signboard frame has a soft gold edge glow (the signboard stays blank, no letters), the doors spill warm light onto the steps. Stylized 3D animated movie style, Pixar-like, cinematic night lighting. No text, no floor shadow.

### h_fg_lanterns_day.png (2:3, green background)
> Three ornate brass Mughal hanging lanterns with pierced star patterns and coloured glass panels (amber, ruby, emerald), hanging on thin brass chains of three different lengths from the top edge, unlit, catching soft daylight, isolated on a flat pure green (#00FF00) background. Stylized 3D animated movie style, Pixar-like, rich metallic detail. No text, no shadow.

### h_fg_lanterns_night.png, made from the day image
> Same three lanterns and chains as the reference, now lit from inside with warm candle glow: light patterns shining through the pierced brass, coloured glass glowing, a soft halo around each lantern, isolated on a flat pure green (#00FF00) background. Stylized 3D animated movie style. No text.

### h_fg_planters_day.png (16:9, green background)
> A low row of foreground props for the bottom of a frame: large brass urns overflowing with orange and yellow marigolds, two small potted areca palms, and a carved stone step edge running along the bottom, with small unlit brass diyas placed on the step, isolated on a flat pure green (#00FF00) background. Stylized 3D animated movie style, Pixar-like, warm daylight. No text, no shadow.

### h_fg_planters_night.png, made from the day image
> Same urns, palms and stone step as the reference, at night: every small diya on the step is lit with a tiny warm flame, warm rim light on the marigolds, deep blue ambient light, isolated on a flat pure green (#00FF00) background. Stylized 3D animated movie style. No text.

### Characters: the hosts
Paste this **character sheet** at the start of every host prompt so the hosts stay the same:
> **HOST 1:** a warm, confident Indian man in his 50s, neatly trimmed salt-and-pepper beard, kind smile, wearing a deep navy bandhgala jacket with subtle gold buttons and a cream pocket square. **HOST 2:** a cheerful Indian head chef in his 40s with a curled moustache, wearing crisp white chef whites, a maroon neck scarf and a tall white chef hat.
> *(If the real owners are the hosts, replace this with their description and attach their photos. Written consent first.)*

#### h_char_hosts_idle.png (2:3, green background)
> [CHARACTER SHEET] Full-body, both hosts standing side by side, facing the viewer at a slight 3/4 angle, relaxed welcoming posture, gentle smiles, hands together at waist level (Host 1) and hands behind back (Host 2), isolated on a flat pure green (#00FF00) background. Stylized 3D animated movie character, Pixar-like proportions, soft cinematic studio lighting, high detail fabric. No text, no floor shadow, full feet visible.

#### h_char_hosts_wave.png (use idle as reference)
> [CHARACTER SHEET] Same two hosts, same outfits, same framing as the reference image. Host 1 raises his right hand in a friendly wave with a big smile; Host 2 gives a small nod with a hand on his heart. Isolated on a flat pure green (#00FF00) background. Stylized 3D animated movie character, Pixar-like. No text, no floor shadow.

#### h_char_hosts_welcome.png (use idle as reference)
> [CHARACTER SHEET] Same two hosts, same outfits, same framing as the reference image. Both open one arm outward toward the viewer's left in a warm "please come in" gesture, leaning slightly forward, inviting expressions. Isolated on a flat pure green (#00FF00) background. Stylized 3D animated movie character, Pixar-like. No text, no floor shadow.

---

## SCENE B: Banquet hall ("A night at Taste of Hindustan")

### b_bg_hall_day.png (16:9)
> Wide interior of a grand Indian banquet hall in Mughal style: tall carved ivory arches along both sides, intricate jali screens letting in beams of warm sunlight, a polished marble floor with a subtle inlay pattern, crystal chandeliers hanging unlit, gold leaf details on the ceiling, an empty central space for a stage and tables, depth receding to a large arched window at the back. Stylized 3D animated movie style, Pixar-like, soft cinematic lighting, ivory, gold and sandstone palette. No people, no text.

### b_bg_hall_night.png, made from the day image
> Same exact hall and camera as the reference, at night: all crystal chandeliers lit and sparkling, warm amber uplights washing the arches, deep navy shadows in the corners, soft reflections on the marble floor, the arched window at the back showing a dark starry sky. Stylized 3D animated movie style, cinematic night lighting. No people, no text.

### b_bg_hall_day_portrait.png / b_bg_hall_night_portrait.png (9:16)
> Use the two prompts above, but write "Tall vertical interior" instead of "Wide interior", and centre the back arch with the chandeliers in the top third.

### b_mid_stage_day.png (16:9, green background)
> A lavish Indian wedding reception stage: a raised platform with gold-trimmed steps, a lush backdrop wall of orange marigolds, red and white roses and green leaves arranged in an arch pattern, two ornate carved gold-and-maroon velvet chairs at centre, cream silk drapes on the sides, brass floor lamps, isolated on a flat pure green (#00FF00) background. Stylized 3D animated movie style, Pixar-like, warm daylight. No people, no text, no shadow.

### b_mid_stage_night.png, made from the day image
> Same stage as the reference at night: warm spotlights on the chairs, fairy lights woven through the flower backdrop, brass lamps glowing, a soft gold rim light, isolated on a flat pure green (#00FF00) background. Stylized 3D animated movie style. No text.

### b_mid_tables_day.png (16:9, green background)
> Three round banquet tables in a staggered row, ivory tablecloths to the floor, gold charger plates, brass cutlery, folded maroon napkins, low centrepieces of marigolds and white roses with brass candle holders (unlit), gold-sashed chairs, isolated on a flat pure green (#00FF00) background. Stylized 3D animated movie style, Pixar-like, warm daylight. No people, no text, no shadow.

### b_mid_tables_night.png, made from the day image
> Same tables as the reference at night: all candles lit with small warm flames, glowing reflections on the gold chargers, soft warm light, isolated on a flat pure green (#00FF00) background. Stylized 3D animated movie style. No text.

### b_fg_garlands_day.png (16:9, green background)
> A foreground frame for the top edge of a scene: swags of orange and yellow marigold strings and a red rose toran hanging in soft curves across the full width, a few strands dangling lower at the sides, isolated on a flat pure green (#00FF00) background. Stylized 3D animated movie style, Pixar-like, daylight. No text, no shadow.

### b_fg_garlands_night.png, made from the day image
> Same garlands as the reference at night, with tiny warm fairy lights woven through every strand, glowing softly, isolated on a flat pure green (#00FF00) background. Stylized 3D animated movie style. No text.

### b_char_chef_idle.png (2:3, green background)
> [CHARACTER SHEET, Host 2 only] Full-body, the head chef walking proudly toward the viewer, holding a large shiny brass biryani handi with both hands, the lid closed, a big happy smile, isolated on a flat pure green (#00FF00) background. Stylized 3D animated movie character, Pixar-like proportions, soft cinematic lighting. No steam, no text, no floor shadow.

### b_char_chef_lid.png (use chef idle as reference)
> Same chef, same framing as the reference. Now he lifts the handi lid with one hand, showing golden saffron biryani inside, eyes closed in delight as if smelling the aroma, isolated on a flat pure green (#00FF00) background. Stylized 3D animated movie character, Pixar-like. No steam (added in code), no text, no floor shadow.

### b_char_guests_wedding.png (2:3, green background)
> Full-body fictional young Indian bride and groom walking hand in hand toward the viewer, laughing: the bride in a rich red-and-gold lehenga with a dupatta and gold jewellery, the groom in an ivory sherwani with a maroon stole and a safa turban, isolated on a flat pure green (#00FF00) background. Stylized 3D animated movie characters, Pixar-like proportions, soft cinematic lighting. No text, no floor shadow.

### b_char_guests_corporate.png (16:9, green background)
> Full-body fictional group of three Indian colleagues (two women, one man, in their 30s) in smart business attire, one woman in a modern saree and blazer, standing together raising glasses of mocktails in a toast, celebrating, isolated on a flat pure green (#00FF00) background. Stylized 3D animated movie characters, Pixar-like proportions. No text, no logos, no floor shadow.

### b_char_guests_birthday.png (16:9, green background)
> Full-body fictional Indian family: a mother, a father, and a 7-year-old girl in a party dress holding three gold and maroon balloons, the parents clapping and laughing, isolated on a flat pure green (#00FF00) background. Stylized 3D animated movie characters, Pixar-like proportions. No cake (separate prop), no text, no floor shadow.

---

## SCENE F: Finale (enquiry)

### f_bg_courtyard_day.png (16:9)
> A serene Mughal courtyard at dusk, slightly soft-focus for use as a background: a central marble fountain with a gentle water jet, symmetrical carved arches all around, a reflecting pool, potted palms, brass lanterns unlit, a sky fading from peach to lavender above the arches. Stylized 3D animated movie style, Pixar-like, soft cinematic lighting, shallow depth of field. No people, no text.

### f_bg_courtyard_night.png, made from the day image
> Same courtyard and camera as the reference at night: every brass lantern lit, warm reflections in the pool, the fountain softly uplit, a deep navy starry sky, soft bokeh highlights. Stylized 3D animated movie style, cinematic night, shallow depth of field. No people, no text.

### f_bg_courtyard portrait versions (9:16)
> Same two prompts, but "tall vertical", with the fountain centred in the lower half.

### f_char_hosts_finale.png (2:3, green background, use hero idle as reference)
> [CHARACTER SHEET] Same two hosts and outfits as the reference image, larger and closer (framed from the knees up), both opening their arms wide in a grand welcoming gesture, warm proud smiles, looking at the viewer, isolated on a flat pure green (#00FF00) background. Stylized 3D animated movie characters, Pixar-like, heroic soft rim lighting. No text, no shadow.

---

## SCENE S: Comedy club / shows stage ("What's On")

### s_bg_club_day.png (16:9)
> Wide interior of an intimate Indian comedy club and live-music room before the show: an exposed warm red-brick back wall, a small low wooden stage with a single vintage chrome microphone on a stand and a bar stool, a dark maroon velvet curtain at the sides, Edison bulbs hanging from the ceiling (dimly lit), a few small round tables with brass lamps in the foreground shadows, a hint of Mughal arch shapes in the brickwork. Warm house lights on. Stylized 3D animated movie style, Pixar-like, soft cinematic lighting, brick red, maroon and brass palette. No people, no text, no signs.

### s_bg_club_night.png, made from the day image
> Same exact club and camera as the reference, now showtime: house lights off, the room in deep navy darkness, the Edison bulbs glowing softly, the brick wall lit only at the centre, the stage edge glowing, haze in the air, the microphone gleaming. **Leave the centre of the stage evenly dark with no spotlight beam** (the spotlight is added in code and follows the cursor). Stylized 3D animated movie style, cinematic night lighting. No people, no text.

### s_bg_club portrait versions (9:16)
> Same two prompts, but "tall vertical", with the mic and stool centred in the lower half and the brick wall filling the top.

### s_char_comedian.png (2:3, green background)
> Full-body fictional Indian stand-up comedian in his late 20s, messy curly hair, round-framed glasses, wearing a mustard kurta over jeans and white sneakers, holding a microphone near his mouth with one hand and gesturing mid-joke with the other, a big expressive grin, isolated on a flat pure green (#00FF00) background. Stylized 3D animated movie character, Pixar-like proportions, soft rim lighting. No text, no floor shadow.

### s_char_singer.png (2:3, green background)
> Full-body fictional Indian ghazal singer, a woman in her 30s in an elegant emerald anarkali with gold embroidery, seated cross-legged on a low gaddi cushion with a harmonium in front of her, eyes half closed, singing with one hand raised gracefully, isolated on a flat pure green (#00FF00) background. Stylized 3D animated movie character, Pixar-like proportions. No text, no floor shadow.

### s_char_audience.png (16:9, green background)
> Back view of a fictional seated audience at small round tables (the backs of heads and shoulders of 6 to 8 people, mixed ages, a couple leaning on each other, one person laughing with their head thrown back), seen from behind as a foreground silhouette band for the bottom of the frame, isolated on a flat pure green (#00FF00) background. Stylized 3D animated movie style, Pixar-like. No faces visible, no text.

---

## EVENT-TYPE 3D BADGES (1:1, green background), the bold 3D hero objects
One big, glossy "hero object" per event type. Use **the same camera** for all of them (3/4 view from slightly above, centred, about 70% of the frame) so they look like one set. Add this ending to **every** badge prompt:
> `…centred, 3/4 view from slightly above, chunky and bold, glossy premium materials (polished brass, gold, lacquer, velvet), dramatic soft rim light, isolated on a flat pure green (#00FF00) background. Stylized 3D animated movie style, Pixar-like, toy-like premium collectible look. No text, no shadow.`

| File | Event type | Object |
|---|---|---|
| `x_wedding.png` | Weddings | A pair of thick rose-and-marigold varmala garlands looped together around a small golden kalash with mango leaves and a coconut |
| `x_engagement.png` | Engagement / Roka | An open maroon velvet ring box with two gold rings, rose petals around it |
| `x_sangeet.png` | Sangeet & Mehendi | A colourful decorated dhol drum with tassels and a henna cone resting against it |
| `x_birthday.png` | Birthdays | A two-tier birthday cake with lit sparkler candles, a gold balloon tied to it |
| `x_anniversary.png` | Anniversaries | Two crystal champagne flutes clinking, with a small heart-shaped gold locket |
| `x_babyshower.png` | Baby showers | A soft cream baby rattle and tiny knitted booties on a small silver cradle |
| `x_kitty.png` | Kitty parties | A fine bone-china teapot with two cups, a stack of playing cards and a macaron |
| `x_reunion.png` | Reunions | A vintage instant camera with three polaroid photos fanned out (blank photos) |
| `x_corporate.png` | Office parties / annual dinners | A sleek brass trophy cup with a navy ribbon beside a gold-capped fountain pen |
| `x_launch.png` | Product launches | A rocket made of polished brass and navy enamel lifting off from a small velvet pedestal, with confetti |
| `x_conference.png` | Offsites & conferences | A vintage brass lectern microphone on a small wooden podium |
| `x_awards.png` | Award nights | A glossy gold star-shaped award statuette on a black marble base |
| `x_standup.png` | **Stand-up comedy** | A vintage chrome microphone on a stand with a little spotlight cone, a bar stool beside it |
| `x_openmic.png` | Open mics | A retro handheld mic with its coiled cable looping in a playful spiral |
| `x_music.png` | Live music & ghazal | A harmonium with a pair of tabla drums beside it |
| `x_mushaira.png` | Mushaira / poetry | An antique brass inkwell with a feather quill and an open old book (blank pages) |
| `x_qawwali.png` | Qawwali nights | A dholak drum with a pair of brass manjira cymbals |
| `x_diwali.png` | Diwali | A cluster of five lit brass diyas on a small rangoli of coloured powder |
| `x_eid.png` | Eid | A crescent-moon brass lantern with a small bowl of sheer khurma |
| `x_holi.png` | Holi | A brass pichkari water gun with bursting clouds of pink, yellow and green gulal powder |
| `x_christmas.png` | Christmas | A small gold-and-maroon decorated tree with a star on top |
| `x_newyear.png` | New Year's Eve | A golden disco ball with streamers and a party popper bursting |
| `x_foodfest.png` | Food festivals | A sizzling seekh-kebab skewer platter on a brass tray with mint chutney |
| `x_screening.png` | Cricket / IPL screenings | A cricket bat and a red leather ball in front of a small retro TV showing a green field |
| `x_privatedining.png` | Private dining / chef's table | A shiny silver cloche half lifted, revealing a plated royal dish |
| `x_proposal.png` | Proposals | A single red rose crossed with a small velvet ring box, a few candles |

**Tip:** make `x_wedding` first. Once you like it, attach it as the **style reference** for all the others so the set matches.

---

## PROPS (1:1, all on a flat pure green #00FF00 background, no shadow, no text)
Add this ending to **every** prop prompt:
> `…isolated on a flat pure green (#00FF00) background. Stylized 3D animated movie style, Pixar-like, soft studio lighting, rich metallic detail. No text, no shadow.`

| File | Prompt (then add the ending above) |
|---|---|
| `p_diya_off.png` | A single traditional brass diya oil lamp with an engraved petal rim, 3/4 view from slightly above, a cotton wick, unlit, a little oil glinting |
| `p_diya_on.png` | *(made from the off version)* The same brass diya, now lit with a small teardrop warm flame and a soft orange glow on the brass |
| `p_thali_empty.png` | A large round polished brass thali seen exactly top-down, with 6 small empty brass katori bowls arranged around the rim and an empty space in the centre for rice |
| `p_dish_biryani.png` | Top-down view of a brass katori filled with saffron chicken biryani, fried onions, mint leaves and a boiled egg half |
| `p_dish_butter_chicken.png` | Top-down view of a brass katori of creamy orange butter chicken with a swirl of cream and coriander |
| `p_dish_dal_makhani.png` | Top-down view of a brass katori of dark creamy dal makhani with a butter cube melting and a cream swirl |
| `p_dish_paneer_tikka.png` | Top-down view of a brass katori with charred paneer tikka cubes, onion and capsicum pieces, and a lemon wedge |
| `p_dish_naan.png` | Top-down view of a small brass basket of golden butter naan triangles brushed with garlic and coriander |
| `p_dish_raita.png` | Top-down view of a brass katori of white cucumber raita with a red chilli powder sprinkle and a mint leaf |
| `p_dish_gulab_jamun.png` | Top-down view of a brass katori with three glossy gulab jamuns in syrup with pistachio slivers |
| `p_dish_kheer.png` | Top-down view of a brass katori of creamy rice kheer with saffron strands, almonds and silver leaf |
| `p_handi.png` | A large shiny brass handi cooking pot with a domed lid and side handles, 3/4 view, the lid closed |
| `p_cake.png` | A three-tier celebration cake in ivory fondant with gold leaf accents, small sugar marigolds cascading down one side, on a gold stand |
| `p_gift_boxes.png` | A stack of four festive gift boxes in gold, maroon and navy with satin ribbons and bows, a few marigolds at the base |
| `p_curtain_l.png` (2:3) | The left half of a heavy rich maroon velvet theatre curtain, deep folds, a gold fringe at the bottom, a gold rope tie-back, filling the frame top to bottom |
| `p_curtain_r.png` (2:3) | A mirror of the left curtain: the right half of the same maroon velvet theatre curtain with gold fringe and tie-back |
| `p_printer.png` | A small vintage brass-and-navy enamel receipt printer, front 3/4 view, a paper slot on top with a short strip of blank white receipt paper sticking out, a little brass crank on the side, a tiny warm indicator light |

---

## Order of priority (if you want to start small)
1. **Hero day + night:** `h_bg_sky_*` (landscape + portrait), `h_mid_facade_*` (landscape + portrait), `h_fg_lanterns_*`, `h_fg_planters_*`, `h_char_hosts_idle`
2. `p_diya_off`, `p_diya_on`, `p_printer`
3. Host poses: `wave`, `welcome`
4. Event badges for the 6 main types: `x_wedding`, `x_birthday`, `x_corporate`, `x_standup`, `x_music`, `x_diwali`
5. Scene S (the comedy club) + `s_char_comedian`
6. Scene B, then Scene F
7. The remaining badges, the thali and dishes, then the rest of the props

That's **87 images** in all: 50 for the scenes and props, 4 portrait versions of the wide hero cut-outs, 7 for the comedy club, and 26 event badges. The minimum start (steps 1 and 2) is **16 images** (including the 2 portrait facades); adding the 6 main badges makes 22.
