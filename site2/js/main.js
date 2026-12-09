/* Taste of Hindustan · Private Events (site 2). Vanilla, no dependencies. */
(() => {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const FINE = matchMedia("(pointer: fine)").matches;
  const WHATSAPP = ""; // client number, digits only with country code, e.g. 9198XXXXXXXX
  const wa = text => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;
  const inr = n => "₹" + n.toLocaleString("en-IN");

  /* ================= content (samples until the client confirms) ================= */
  const OCCASIONS = [
    { t: "Weddings", m: "80–500 guests · from ₹1,200 pp", d: "Receptions, sangeet, mehendi and roka. Floral mandap, a stage for the couple and a live dum biryani counter.", f: [["Seated", "up to 300"], ["Stage", "included"], ["Décor", "floral, by theme"]] },
    { t: "Birthdays", m: "20–200 guests · from ₹1,200 pp", d: "First birthdays to milestone sixtieths. The cake moment, a playlist that's yours and a menu the kids will eat too.", f: [["Seated", "up to 200"], ["Cake", "custom, in-house"], ["Kids' menu", "on request"]] },
    { t: "Corporate", m: "30–400 guests · GST invoice", d: "Award nights, offsites, launches and team dinners. AV, stage and a run of show your HR team can sign off in one read.", f: [["Theatre", "up to 360"], ["AV", "screen, mics, sound"], ["Billing", "GST invoice"]] },
    { t: "Live shows", m: "Book an act or a seat", d: "Stand-up, ghazal and open mic. Book a performer for your party, or bring the group to a public night.", f: [["Format", "public or private"], ["Acts", "comedy, ghazal, poetry"], ["Seats", "from ₹299"]] },
    { t: "Festive feasts", m: "Diwali · Eid · New Year", d: "Set menus for families and offices across Diwali, Eid, iftar, Holi and New Year's Eve, with the hall dressed for the day.", f: [["Menus", "set, per guest"], ["Iftar", "daily in Ramzan"], ["Hampers", "on request"]] },
    { t: "Private dining", m: "8–40 guests · chef's table", d: "Proposals, kitty parties and family get-togethers in a private room, with the chef cooking for your table.", f: [["Guests", "8 to 40"], ["Room", "private, by booking"], ["Menu", "chef's choice"]] }
  ];
  const TIERS = [
    { t: "Classic", p: 1200, c: [["Starters", "Two, from the tandoor"], ["Mains", "Three, with dal makhani"], ["Breads & rice", "Butter naan, jeera rice"], ["Dessert", "Gulab jamun"]] },
    { t: "Royal", p: 1800, flag: "Most chosen", c: [["Starters", "Four, including seekh kebab"], ["Mains", "Five, with butter chicken"], ["Breads & rice", "Live tandoor, dum biryani"], ["Dessert", "Two, with phirni"]] },
    { t: "Shahi", p: 2600, c: [["Starters", "Six, with a live kebab counter"], ["Mains", "Six, with nalli nihari"], ["Breads & rice", "Live tandoor, two biryanis"], ["Dessert", "Three, with shahi tukda"], ["Welcome", "Sherbet and chaat counter"]] }
  ];
  const SHOWS = [
    { d: "2027-01-08T21:00", kind: "Stand-up comedy", t: "Laugh Darbar: Friday Night Stand-up", city: "Mumbai", price: 599, left: 18 },
    { d: "2027-01-16T20:30", kind: "Ghazal night", t: "Shaam-e-Ghazal with live harmonium", city: "Pune", price: 899 },
    { d: "2027-01-22T20:00", kind: "Open mic", t: "Open Mic: Poetry & Shayari", city: "Mumbai", price: 299 },
    { d: "2027-02-05T19:00", kind: "Screening", t: "Match night on the big screen", city: "Pune", price: 0 }
  ];
  const HALLS = {
    mumbai: { name: "Mumbai, Sheesh Mahal hall", cap: { rounds: 240, theatre: 360, cocktail: 500 } },
    pune: { name: "Pune, Diwan-e-Khas hall", cap: { rounds: 160, theatre: 220, cocktail: 300 } }
  };

  /* ================= intro ================= */
  const start = () => requestAnimationFrame(() => document.body.classList.add("ready"));
  (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(() => setTimeout(start, 120));
  setTimeout(start, 1600);

  /* ================= header ================= */
  const top = $("[data-top]"), sheet = $("[data-sheet]"), menuBtn = $("[data-menu]");
  let lastY = scrollY;
  const onScrollHeader = () => {
    const y = scrollY;
    top.classList.toggle("solid", y > 40);
    const open = menuBtn.getAttribute("aria-expanded") === "true";
    top.classList.toggle("hide", !open && y > innerHeight * .9 && y > lastY + 2);
    if (y < lastY - 2) top.classList.remove("hide");
    lastY = y;
  };
  addEventListener("scroll", onScrollHeader, { passive: true }); onScrollHeader();

  const setSheet = open => {
    menuBtn.setAttribute("aria-expanded", open);
    if (open) { sheet.hidden = false; requestAnimationFrame(() => sheet.classList.add("open")); document.body.style.overflow = "hidden"; }
    else { sheet.classList.remove("open"); document.body.style.overflow = ""; setTimeout(() => { if (!sheet.classList.contains("open")) sheet.hidden = true; }, 800); }
  };
  menuBtn.addEventListener("click", () => setSheet(menuBtn.getAttribute("aria-expanded") !== "true"));
  $$("a", sheet).forEach(a => a.addEventListener("click", () => setSheet(false)));
  addEventListener("keydown", e => { if (e.key === "Escape") setSheet(false); });

  const navLinks = $$(".nav a");
  const navIO = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    navLinks.forEach(a => a.classList.toggle("on", a.hash === "#" + e.target.id));
  }), { rootMargin: "-45% 0px -50% 0px" });
  ["occasions", "hall", "menu", "evenings"].forEach(id => navIO.observe(document.getElementById(id)));

  /* ================= jaali: a Mughal lattice lit by a lantern ================= */
  class Jaali {
    constructor(cv) {
      this.cv = cv; this.g = cv.getContext("2d"); this.quiet = cv.hasAttribute("data-quiet");
      this.host = cv.parentElement; this.vis = false; this.t0 = performance.now();
      this.lx = .68; this.ly = .42; this.tx = .68; this.ty = .42; this.lastMove = -1e9;
      this.tmp = document.createElement("canvas"); this.tg = this.tmp.getContext("2d");
      this.resize();
      new ResizeObserver(() => this.resize()).observe(this.host);
      new IntersectionObserver(es => { this.vis = es[0].isIntersecting; }).observe(this.host);
      const move = (x, y) => { const r = this.host.getBoundingClientRect(); this.tx = (x - r.left) / r.width; this.ty = (y - r.top) / r.height; this.lastMove = performance.now(); };
      if (!this.quiet) {
        this.host.addEventListener("pointermove", e => move(e.clientX, e.clientY));
        this.host.addEventListener("touchmove", e => { const t = e.touches[0]; t && move(t.clientX, t.clientY); }, { passive: true });
        this.host.addEventListener("touchstart", e => { const t = e.touches[0]; t && move(t.clientX, t.clientY); }, { passive: true });
      }
    }
    resize() {
      const d = Math.min(devicePixelRatio || 1, 1.5), w = this.host.clientWidth, h = this.host.clientHeight;
      if (!w || !h) return;
      this.w = w; this.h = h; this.d = d;
      for (const c of [this.cv, this.tmp]) { c.width = Math.round(w * d); c.height = Math.round(h * d); }
      this.s = clamp(Math.round(w / (w < 700 ? 4.2 : 9)), 70, 150);
      this.dim = this.pattern("rgba(236,229,216,.075)", 1);
      this.lit = this.pattern("rgba(232,201,146,1)", 1.25);
    }
    pattern(col, lw) {
      const { w, h, s, d } = this, c = document.createElement("canvas");
      c.width = Math.round(w * d); c.height = Math.round((h + s * 2) * d);
      const g = c.getContext("2d"); g.scale(d, d); g.strokeStyle = col; g.lineWidth = lw; g.lineJoin = "round";
      const R = s / 2, r = R * .7654, ox = (w / 2) % s - s;
      g.beginPath();
      for (let cy = -s; cy < h + s * 3; cy += s) for (let cx = ox; cx < w + s; cx += s) {
        // eight-point star (two interlaced squares)
        for (let k = 0; k <= 16; k++) {
          const a = k * Math.PI / 8, rr = k % 2 ? r : R, x = cx + Math.cos(a) * rr, y = cy + Math.sin(a) * rr;
          k ? g.lineTo(x, y) : g.moveTo(x, y);
        }
        // inner octagon
        for (let k = 0; k <= 8; k++) {
          const a = k * Math.PI / 4 + Math.PI / 8, x = cx + Math.cos(a) * R * .42, y = cy + Math.sin(a) * R * .42;
          k ? g.lineTo(x, y) : g.moveTo(x, y);
        }
        // the square that links four stars at each corner
        const qx = cx + s / 2, qy = cy + s / 2, q = s / 4;
        g.moveTo(qx - q, qy - q); g.lineTo(qx + q, qy - q); g.lineTo(qx + q, qy + q); g.lineTo(qx - q, qy + q); g.closePath();
      }
      g.stroke();
      return c;
    }
    draw(now, scroll) {
      if (!this.vis || !this.w) return;
      const { g, tg, w, h, d, s } = this, t = (now - this.t0) / 1000;
      const intro = RM ? 1 : clamp(t / 2.2, 0, 1), ease = 1 - Math.pow(1 - intro, 3);
      // lantern: follows the pointer, wanders when left alone
      const idle = now - this.lastMove > 2600;
      if (idle) { this.tx = .62 + Math.sin(t * .23) * .22; this.ty = .45 + Math.sin(t * .31 + 1) * .16; }
      const k = idle ? .02 : .08;
      this.lx = lerp(this.lx, this.tx, k); this.ly = lerp(this.ly, this.ty, k);
      const x = this.lx * w, y = this.ly * h;
      const flick = 1 + Math.sin(t * 9.3) * .012 + Math.sin(t * 5.1) * .018;
      const L = Math.max(w, h) * (this.quiet ? .3 : (w < 700 ? .62 : .36)) * ease * flick;
      const off = -((scroll * .18) % s) - s;

      g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, w * d, h * d);
      g.globalAlpha = ease; g.drawImage(this.dim, 0, off * d); g.globalAlpha = 1;
      g.setTransform(d, 0, 0, d, 0, 0);
      // warm air around the flame
      const air = g.createRadialGradient(x, y, 0, x, y, L * 1.1);
      air.addColorStop(0, "rgba(201,164,106,.16)"); air.addColorStop(1, "rgba(201,164,106,0)");
      g.fillStyle = air; g.fillRect(0, 0, w, h);
      // brass lines inside the light
      tg.setTransform(1, 0, 0, 1, 0, 0); tg.globalCompositeOperation = "source-over"; tg.clearRect(0, 0, w * d, h * d);
      const m = tg.createRadialGradient(x * d, y * d, 0, x * d, y * d, L * d);
      m.addColorStop(0, "rgba(0,0,0,.95)"); m.addColorStop(.45, "rgba(0,0,0,.45)"); m.addColorStop(1, "rgba(0,0,0,0)");
      tg.fillStyle = m; tg.fillRect(0, 0, w * d, h * d);
      tg.globalCompositeOperation = "source-in"; tg.drawImage(this.lit, 0, off * d);
      g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(this.tmp, 0, 0);
    }
  }
  const jaalis = $$("[data-jaali]").map(c => new Jaali(c));
  const hint = $("[data-hint]");
  if (hint) {
    if (!FINE) hint.textContent = "Touch to light the jaali";
    const hide = () => hint.parentElement.classList.add("gone");
    $("[data-hero]").addEventListener("pointermove", hide, { once: true });
    setTimeout(hide, 7000);
  }

  /* ================= manifesto: words light up as you read ================= */
  const scrub = $("[data-scrub]");
  const words = [];
  if (scrub) {
    const txt = scrub.textContent.trim(), emFrom = txt.indexOf("the minutes");
    scrub.setAttribute("aria-label", txt); scrub.textContent = "";
    let pos = 0;
    txt.split(/(\s+)/).forEach(part => {
      if (/^\s+$/.test(part)) { scrub.append(" "); pos += part.length; return; }
      const sp = document.createElement("span"); sp.className = "wd" + (emFrom > -1 && pos >= emFrom ? " em" : "");
      sp.textContent = part; sp.setAttribute("aria-hidden", "true"); scrub.append(sp); words.push(sp); pos += part.length;
    });
  }

  /* ================= occasions index ================= */
  const idx = $("[data-index]");
  idx.innerHTML = OCCASIONS.map((o, i) => `
    <li class="row reveal" style="--d:${i * .06}">
      <button class="row-btn" aria-expanded="false" aria-controls="occ-${i}">
        <span class="row-n">${String(i + 1).padStart(2, "0")}</span>
        <span class="row-t">${o.t}</span>
        <span class="row-m">${o.m}</span>
        <span class="row-x" aria-hidden="true"></span>
      </button>
      <div class="row-body" id="occ-${i}" role="region"><div>
        <div class="row-in">
          <span></span>
          <div><p>${o.d}</p><a class="btn btn-line" href="#enquire" data-occ="${o.t}">Enquire for ${o.t.toLowerCase()}</a></div>
          <ul>${o.f.map(([k, v]) => `<li><span>${k}</span><span>${v}</span></li>`).join("")}</ul>
        </div>
      </div></div>
    </li>`).join("");
  $$(".row-btn", idx).forEach(b => b.addEventListener("click", () => {
    const row = b.closest(".row"), open = !row.classList.contains("open");
    $$(".row", idx).forEach(r => { r.classList.remove("open"); $(".row-btn", r).setAttribute("aria-expanded", "false"); });
    if (open) { row.classList.add("open"); b.setAttribute("aria-expanded", "true"); }
  }));
  const typeMap = { Weddings: "Wedding or reception", Birthdays: "Birthday or anniversary", Corporate: "Corporate evening", "Live shows": "Show tickets", "Festive feasts": "Festive feast", "Private dining": "Private dining" };
  $$("[data-occ]", idx).forEach(a => a.addEventListener("click", () => { const s = $("[name=type]"); s.value = typeMap[a.dataset.occ] || ""; }));

  /* ================= hall planner ================= */
  const plan = $("[data-plan]"), NS = "http://www.w3.org/2000/svg";
  const dotsG = $("[data-dots]", plan), tblG = $("[data-tbl]", plan);
  const AREA = { x: 46, y: 96, w: 494, h: 290 };
  const MAXD = 520, MAXT = 64;
  const dots = Array.from({ length: MAXD }, () => { const c = document.createElementNS(NS, "circle"); c.setAttribute("r", 2.6); c.classList.add("dot", "off"); dotsG.append(c); return c; });
  const tbls = Array.from({ length: MAXT }, () => { const c = document.createElementNS(NS, "circle"); c.classList.add("tbl"); c.style.opacity = 0; tblG.append(c); return c; });
  const halton = (i, b) => { let f = 1, r = 0; while (i > 0) { f /= b; r += f * (i % b); i = Math.floor(i / b); } return r; };
  const grid = (n, aw, ah) => { const cols = Math.max(1, Math.round(Math.sqrt(n * aw / ah))); return { cols, rows: Math.ceil(n / cols) }; };

  function layout(kind, cap) {
    const A = AREA, seats = [], tables = [];
    if (kind === "rounds") {
      const nT = Math.ceil(cap / 10), { cols, rows } = grid(nT, A.w, A.h);
      const sx = A.w / cols, sy = A.h / rows, tr = Math.min(sx, sy) * .2, sr = Math.min(sx, sy) * .34;
      for (let i = 0; i < nT; i++) {
        const cx = A.x + sx * (i % cols + .5), cy = A.y + sy * (Math.floor(i / cols) + .5);
        tables.push({ x: cx, y: cy, r: tr });
        for (let k = 0; k < 10 && seats.length < cap; k++) { const a = k / 10 * Math.PI * 2 - Math.PI / 2; seats.push({ x: cx + Math.cos(a) * sr, y: cy + Math.sin(a) * sr }); }
      }
    } else if (kind === "theatre") {
      let { cols, rows } = grid(cap, A.w - 30, A.h); cols += cols % 2; rows = Math.ceil(cap / cols);
      const sx = (A.w - 30) / cols, sy = A.h / rows;
      for (let i = 0; i < cap; i++) {
        const c = i % cols, r = Math.floor(i / cols), aisle = c >= cols / 2 ? 30 : 0;
        seats.push({ x: A.x + sx * (c + .5) + aisle, y: A.y + sy * (r + .5) });
      }
    } else {
      const nT = Math.round(cap / 14);
      for (let i = 0; i < nT; i++) tables.push({ x: A.x + 14 + halton(i + 3, 5) * (A.w - 28), y: A.y + 14 + halton(i + 3, 7) * (A.h - 28), r: 6 });
      for (let i = 0; seats.length < cap; i++) {
        const x = A.x + 4 + halton(i + 11, 2) * (A.w - 8), y = A.y + 4 + halton(i + 11, 3) * (A.h - 8);
        if (tables.some(t => Math.hypot(t.x - x, t.y - y) < 9)) continue;
        seats.push({ x, y });
      }
      // guests gather near the tables first
      seats.sort((a, b) => Math.min(...tables.map(t => Math.hypot(t.x - a.x, t.y - a.y))) - Math.min(...tables.map(t => Math.hypot(t.x - b.x, t.y - b.y))));
    }
    return { seats, tables };
  }

  const st = { city: "mumbai", kind: "rounds", g: 180 };
  const gIn = $("[data-guests]"), gOut = $("[data-g-out]");
  const rd = { cap: $("[data-cap]"), tables: $("[data-tables]"), fit: $("[data-fit]") };
  let cache = {};
  function drawPlan() {
    const hall = HALLS[st.city], cap = hall.cap[st.kind], key = st.city + st.kind;
    const L = cache[key] || (cache[key] = layout(st.kind, cap));
    const over = st.g > cap;
    dots.forEach((c, i) => {
      const p = L.seats[i];
      if (!p) { c.classList.add("off"); return; }
      c.classList.remove("off");
      c.style.transform = `translate(${p.x.toFixed(1)}px,${p.y.toFixed(1)}px)`;
      c.style.opacity = i < st.g ? 1 : .16;
      c.classList.toggle("over", over);
      c.style.transitionDelay = RM ? "0s" : `${(i % 60) * 4}ms`;
    });
    tbls.forEach((c, i) => {
      const t = L.tables[i];
      if (!t) { c.style.opacity = 0; return; }
      c.setAttribute("r", t.r); c.style.transform = `translate(${t.x.toFixed(1)}px,${t.y.toFixed(1)}px)`;
      c.style.opacity = st.kind === "rounds" ? (i < Math.ceil(st.g / 10) ? 1 : .35) : .8;
    });
    const unit = { rounds: "seated", theatre: "theatre", cocktail: "standing" }[st.kind];
    rd.cap.textContent = `${cap} ${unit}`;
    rd.tables.previousElementSibling.textContent = { rounds: "Tables", theatre: "Rows", cocktail: "High tables" }[st.kind];
    rd.tables.textContent = st.kind === "rounds" ? `${Math.min(Math.ceil(st.g / 10), L.tables.length)} of ${L.tables.length}`
      : st.kind === "theatre" ? `${new Set(L.seats.slice(0, Math.min(st.g, cap)).map(p => Math.round(p.y))).size}` : `${L.tables.length}`;
    rd.fit.textContent = over ? `Over by ${st.g - cap}` : st.g > cap * .85 ? "Full house" : "Comfortable";
    rd.fit.classList.toggle("warn", over);
    $("[data-plan-cap]").textContent = hall.name;
  }
  const segs = (sel, keyName) => $$(`${sel} button`).forEach(b => b.addEventListener("click", () => {
    $$(`${sel} button`).forEach(x => x.setAttribute("aria-checked", x === b)); st[keyName] = b.dataset.v; drawPlan();
  }));
  segs("[data-city]", "city"); segs("[data-layout]", "kind");
  const onG = () => { st.g = +gIn.value; gOut.textContent = st.g; gIn.style.setProperty("--p", ((st.g - gIn.min) / (gIn.max - gIn.min) * 100) + "%"); drawPlan(); };
  gIn.addEventListener("input", onG); onG();

  /* ================= menu ================= */
  $("[data-menu-cols]").innerHTML = TIERS.map(t => `
    <article class="tier">
      ${t.flag ? `<span class="flag">${t.flag}</span>` : ""}
      <h3>${t.t}</h3>
      <p class="price">${inr(t.p)} <small>per guest</small></p>
      <dl>${t.c.map(([k, v]) => `<div class="course"><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>
    </article>`).join("");

  /* ================= evenings ================= */
  const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"], DAY = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  $("[data-shows]").innerHTML = SHOWS.map((s, i) => {
    const d = new Date(s.d), hh = d.getHours() % 12 || 12, mm = String(d.getMinutes()).padStart(2, "0");
    const msg = `Hi Taste of Hindustan, I'd like seats for "${s.t}" on ${d.getDate()} ${MON[d.getMonth()]} in ${s.city}.`;
    return `<li class="show reveal" style="--d:${i * .08}">
      <p class="date">${d.getDate()}<small>${MON[d.getMonth()]} · ${DAY[d.getDay()]}</small></p>
      <div><p class="cap kind">${s.kind}</p><h3>${s.t}</h3></div>
      <div class="meta"><span class="cap">${s.city} · ${hh}:${mm} ${d.getHours() >= 12 ? "PM" : "AM"}</span><span class="cap">${s.price ? inr(s.price) : "Free entry"}</span>${s.left ? `<span class="cap left">${s.left} seats left · sample</span>` : ""}</div>
      <div class="act"><a class="btn btn-line" href="${wa(msg)}" target="_blank" rel="noopener">Reserve</a></div>
    </li>`;
  }).join("");

  /* ================= reveals + counters ================= */
  const count = el => {
    const to = +el.dataset.n, t0 = performance.now(), dur = RM ? 1 : 1800;
    const step = now => { const p = clamp((now - t0) / dur, 0, 1), e = 1 - Math.pow(1 - p, 4); el.textContent = Math.round(to * e).toLocaleString("en-IN"); if (p < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  };
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add("in"); io.unobserve(e.target);
    const n = e.target.querySelector("[data-n]"); n && count(n);
  }), { threshold: .12, rootMargin: "0px 0px -6% 0px" });
  $$(".reveal").forEach(el => io.observe(el));

  /* ================= enquiry → WhatsApp ================= */
  const form = $("[data-form]"), msg = $("[data-msg]");
  $$("[data-fcity] button").forEach(b => b.addEventListener("click", () => $$("[data-fcity] button").forEach(x => x.setAttribute("aria-checked", x === b))));
  form.addEventListener("submit", e => {
    e.preventDefault();
    const f = new FormData(form), bad = [];
    const need = { name: v => v.trim().length > 1, phone: v => /^[0-9+\s-]{8,}$/.test(v.trim()), type: v => !!v };
    Object.entries(need).forEach(([k, ok]) => { const el = form.elements[k], good = ok(f.get(k) || ""); el.closest(".f").classList.toggle("bad", !good); if (!good) bad.push(el); });
    if (bad.length) { msg.textContent = "Please add your name, phone and occasion."; bad[0].focus(); return; }
    const city = $("[data-fcity] [aria-checked=true]").dataset.v, date = f.get("date"), guests = f.get("guests");
    const text = [`Hi Taste of Hindustan, I'm ${f.get("name").trim()}.`, `Occasion: ${f.get("type")}`, `City: ${city}`, date && `Date: ${new Date(date).toDateString()}`, guests && `Guests: ${guests}`, `Phone: ${f.get("phone").trim()}`].filter(Boolean).join("\n");
    window.open(wa(text), "_blank", "noopener");
    msg.textContent = "Opening WhatsApp with your details.";
  });
  $("[name=date]").min = new Date().toISOString().slice(0, 10);
  $("[name=date]").addEventListener("change", e => e.target.nextElementSibling.classList.add("up"));

  /* ================= one loop: jaali, scrub, process line, soft parallax ================= */
  const heroIn = $(".hero-in"), steps = $("[data-steps]"), stepLis = $$("li", steps), mark = $(".wordmark");
  let sy = scrollY, sCur = scrollY;
  addEventListener("scroll", () => { sy = scrollY; }, { passive: true });
  function loop(now) {
    sCur = RM ? sy : lerp(sCur, sy, .14);
    const vh = innerHeight;
    jaalis.forEach(j => j.draw(now, j.quiet ? 0 : sCur));
    // hero copy drifts up and fades as you leave
    if (sCur < vh * 1.2) { const p = clamp(sCur / vh, 0, 1); heroIn.style.translate = `0 ${(-p * 90).toFixed(1)}px`; heroIn.style.opacity = (1 - p * 1.1).toFixed(3); }
    // manifesto: light the words as the paragraph crosses the screen
    if (words.length) {
      const r = scrub.getBoundingClientRect(), p = clamp((vh * .82 - r.top) / (r.height + vh * .3), 0, 1), lit = Math.round(p * words.length);
      for (let i = 0; i < words.length; i++) words[i].classList.toggle("lit", i < lit);
    }
    // process rail fills with the scroll
    const sr = steps.getBoundingClientRect(), sp = clamp((vh * .75 - sr.top) / (sr.height + vh * .1), 0, 1);
    steps.style.setProperty("--sp", sp.toFixed(4));
    stepLis.forEach((li, i) => li.classList.toggle("lit", sp >= i / stepLis.length + .02));
    // the footer wordmark slides in from the right
    const mr = mark.getBoundingClientRect();
    { const left = document.documentElement.scrollHeight - vh - sCur; mark.style.translate = `${(clamp(left / (vh * .6), 0, 1) * 14).toFixed(2)}% 0`; }
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
})();
