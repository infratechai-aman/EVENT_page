/* =====================================================================
   Taste of Hindustan — site content & media manifest
   Everything the client will change lives here. Values marked
   `sample: true` or "TBC" are placeholders until the client confirms.
   ===================================================================== */
window.TOH = {
  brand: {
    name: "Taste of Hindustan",
    tagline: "Mughlai kitchens & event spaces",
    cities: ["Mumbai", "Pune"],
    phone: "",            // TBC e.g. "+91 98xxxxxxxx" — leave empty to hide the call button
    whatsapp: "",         // TBC digits only, e.g. "9198xxxxxxxx". Empty = WhatsApp lets the visitor pick a chat
    email: "",            // TBC
    instagram: ""         // TBC full URL
  },

  /* ---------- Media manifest: one place to swap any picture ----------
     Keys are used by data-media="key" in index.html. "day"/"night" pairs
     swap with the light switch. Missing files show a labelled placeholder. */
  media: {
    hero_sky:      { day: "assets/3d/cut/h_bg_sky_day.webp",      night: "assets/3d/cut/h_bg_sky_night.webp" },
    hero_facade:   { day: "assets/3d/cut/h_mid_facade_day.webp",  night: "assets/3d/cut/h_mid_facade_night.webp" },
    hero_planters: { day: "assets/3d/cut/h_fg_planters_day.webp", night: "assets/3d/cut/h_fg_planters_night.webp" },
    hero_lanterns: { day: "assets/3d/cut/h_fg_lanterns_day.webp", night: "assets/3d/cut/h_fg_lanterns_night.webp" },
    hero_hosts:    { idle: "assets/3d/cut/h_char_hosts_idle.webp", wave: "assets/3d/cut/h_char_hosts_wave.webp", welcome: "assets/3d/cut/h_char_hosts_welcome.webp" },
    club_bg:       { day: "assets/3d/cut/s_bg_club_day.webp",     night: "assets/3d/cut/s_bg_club_night.webp" },
    banquet_hall:  { day: "assets/3d/cut/b_bg_hall_day.webp",     night: "assets/3d/cut/b_bg_hall_night.webp" },
    finale_bg:     { day: "assets/3d/cut/f_bg_courtyard_day.webp", night: "assets/3d/cut/f_bg_courtyard_night.webp" },
    printer:       "assets/3d/cut/p_printer.webp",          // NEEDED — CSS printer is shown until this exists
    curtain_l:     "assets/3d/cut/p_curtain_l.webp",        // NEEDED
    curtain_r:     "assets/3d/cut/p_curtain_r.webp"         // NEEDED
  },

  /* ---------- Outlets (all TBC) ---------- */
  outlets: [
    { id: "mumbai", city: "Mumbai", name: "Taste of Hindustan, Mumbai", area: "Area TBC", seated: 220, standing: 350, theatre: 260, spaces: ["Darbar Hall", "Courtyard", "Private Dining"], sample: true,
      photo: "1712314947761-a8d718bd8c32" /* TEMP Unsplash stock, replace with the real hall */ },
    { id: "pune",   city: "Pune",   name: "Taste of Hindustan, Pune",   area: "Area TBC", seated: 160, standing: 250, theatre: 180, spaces: ["Sheesh Mahal Hall", "Terrace", "Chef's Table"], sample: true,
      photo: "1519167758481-83f550bb49b3" /* TEMP Unsplash stock */ }
  ],

  /* ---------- Public shows (sample until real line-up) ---------- */
  shows: [
    { id: "s1", kind: "Stand-up comedy", title: "Laugh Darbar: Friday Night Stand-up", date: "2027-01-08", time: "9:00 PM", outlet: "mumbai", price: 599, seatsLeft: 18, sample: true },
    { id: "s2", kind: "Ghazal night",    title: "Shaam-e-Ghazal with live harmonium",  date: "2027-01-16", time: "8:30 PM", outlet: "pune",   price: 899, seatsLeft: 42, sample: true },
    { id: "s3", kind: "Open mic",        title: "Open Mic: Poetry & Shayari",          date: "2027-01-22", time: "8:00 PM", outlet: "mumbai", price: 299, seatsLeft: 60, sample: true },
    { id: "s4", kind: "Screening",       title: "Match night on the big screen",       date: "2027-02-05", time: "7:00 PM", outlet: "pune",   price: 0,   seatsLeft: 80, sample: true }
  ],

  /* ---------- Estimator pricing (SAMPLE — replace with client rates) ---------- */
  pricing: {
    sample: true,
    rangePct: 0.1,                 // ± shown on the receipt
    roundTo: 1000,
    eventTypes: [
      { id: "birthday",  label: "Birthday party",        base: 15000 },
      { id: "wedding",   label: "Wedding / reception",   base: 60000 },
      { id: "engagement",label: "Engagement / sangeet",  base: 40000 },
      { id: "corporate", label: "Corporate party",       base: 25000 },
      { id: "anniv",     label: "Anniversary",           base: 15000 },
      { id: "festive",   label: "Festive night",         base: 20000 },
      { id: "private",   label: "Private show / screening", base: 30000 }
    ],
    tiers: [
      { id: "classic", label: "Classic", perGuest: 1200, note: "2 starters · 3 mains · breads · 1 dessert" },
      { id: "royal",   label: "Royal",   perGuest: 1800, note: "4 starters · 5 mains · live tandoor · 2 desserts", featured: true },
      { id: "shahi",   label: "Shahi",   perGuest: 2600, note: "6 starters · dum biryani counter · chef's specials · 3 desserts" }
    ],
    addons: [
      { id: "decor",  label: "Floral décor & stage",   price: 45000 },
      { id: "dj",     label: "DJ & sound",             price: 18000 },
      { id: "photo",  label: "Photo + video",          price: 30000 },
      { id: "cake",   label: "Custom cake",            price: 8000 },
      { id: "live",   label: "Live counter (chaat / kebab)", perGuest: 250 },
      { id: "act",    label: "Comedian / ghazal act",  price: 50000 }
    ]
  },

  /* ---------- Thali builder dishes ---------- */
  dishes: [
    { id: "biryani",        label: "Dum biryani",     img: "assets/3d/cut/p_dish_biryani.webp" },
    { id: "butter_chicken", label: "Butter chicken",  img: "assets/3d/cut/p_dish_butter_chicken.webp" },
    { id: "dal_makhani",    label: "Dal makhani",     img: "assets/3d/cut/p_dish_dal_makhani.webp" },
    { id: "paneer_tikka",   label: "Paneer tikka",    img: "assets/3d/cut/p_dish_paneer_tikka.webp" },
    { id: "naan",           label: "Butter naan",     img: "assets/3d/cut/p_dish_naan.webp" },
    { id: "raita",          label: "Raita",           img: "assets/3d/cut/p_dish_raita.webp" },
    { id: "gulab_jamun",    label: "Gulab jamun",     img: "assets/3d/cut/p_dish_gulab_jamun.webp" },
    { id: "kheer",          label: "Kheer",           img: "assets/3d/cut/p_dish_kheer.webp" }
  ],

  /* ---------- Testimonials (SAMPLE) ---------- */
  testimonials: [
    { quote: "Two hundred guests, zero stress. The biryani counter is still the thing everyone talks about.", who: "Sample review", what: "Wedding reception · Mumbai" },
    { quote: "Our annual awards night felt like a palace dinner. The team ran it like clockwork.", who: "Sample review", what: "Corporate night · Pune" },
    { quote: "We came for the stand-up and stayed for the kebabs. Best Friday plan in the city.", who: "Sample review", what: "Comedy night · Mumbai" }
  ]
};
