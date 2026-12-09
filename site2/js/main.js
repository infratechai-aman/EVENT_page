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
  // TEMP stock photos (Unsplash, free licence) for the client preview
  const pic = (id, w = 900) => `https://images.unsplash.com/photo-${id}?w=${w}&q=80&auto=format&fit=crop`;

  /* ================= content (samples until the client confirms) ================= */
  const OCCASIONS = [
    { t: "Weddings", img: "1587271407850-8d438ca9fdf2", m: "80–500 guests · from ₹1,200 pp", d: "Receptions, sangeet, mehendi and roka. Floral mandap, a stage for the couple and a live dum biryani counter.", f: [["Seated", "up to 300"], ["Stage", "included"], ["Décor", "floral, by theme"]] },
    { t: "Birthdays", img: "1741969494307-55394e3e4071", m: "20–200 guests · from ₹1,200 pp", d: "First birthdays to milestone sixtieths. The cake moment, a playlist that's yours and a menu the kids will eat too.", f: [["Seated", "up to 200"], ["Cake", "custom, in-house"], ["Kids' menu", "on request"]] },
    { t: "Corporate", img: "1768508950719-4d76978fdf44", m: "30–400 guests · GST invoice", d: "Award nights, offsites, launches and team dinners. AV, stage and a run of show your HR team can sign off in one read.", f: [["Theatre", "up to 360"], ["AV", "screen, mics, sound"], ["Billing", "GST invoice"]] },
    { t: "Live shows", img: "1728674115193-6febdf9fe365", m: "Book an act or a seat", d: "Stand-up, ghazal and open mic. Book a performer for your party, or bring the group to a public night.", f: [["Format", "public or private"], ["Acts", "comedy, ghazal, poetry"], ["Seats", "from ₹299"]] },
    { t: "Festive feasts", img: "1577083753695-e010191bacb5", m: "Diwali · Eid · New Year", d: "Set menus for families and offices across Diwali, Eid, iftar, Holi and New Year's Eve, with the hall dressed for the day.", f: [["Menus", "set, per guest"], ["Iftar", "daily in Ramzan"], ["Hampers", "on request"]] },
    { t: "Private dining", img: "1536392706976-e486e2ba97af", m: "8–40 guests · chef's table", d: "Proposals, kitty parties and family get-togethers in a private room, with the chef cooking for your table.", f: [["Guests", "8 to 40"], ["Room", "private, by booking"], ["Menu", "chef's choice"]] }
  ];
  const TIERS = [
    { t: "Classic", p: 1200, c: [["Starters", "Two, from the tandoor"], ["Mains", "Three, with dal makhani"], ["Breads & rice", "Butter naan, jeera rice"], ["Dessert", "Gulab jamun"]] },
    { t: "Royal", p: 1800, flag: "Most chosen", c: [["Starters", "Four, including seekh kebab"], ["Mains", "Five, with butter chicken"], ["Breads & rice", "Live tandoor, dum biryani"], ["Dessert", "Two, with phirni"]] },
    { t: "Shahi", p: 2600, c: [["Starters", "Six, with a live kebab counter"], ["Mains", "Six, with nalli nihari"], ["Breads & rice", "Live tandoor, two biryanis"], ["Dessert", "Three, with shahi tukda"], ["Welcome", "Sherbet and chaat counter"]] }
  ];
  const SHOWS = [
    { d: "2027-01-08T21:00", kind: "Stand-up comedy", img: "1527224857830-43a7acc85260", t: "Laugh Darbar: Friday Night Stand-up", city: "Mumbai", price: 599, left: 18 },
    { d: "2027-01-16T20:30", kind: "Ghazal night", img: "1580188928585-0ef5c1a5c4dd", t: "Shaam-e-Ghazal with live harmonium", city: "Pune", price: 899 },
    { d: "2027-01-22T20:00", kind: "Open mic", img: "1641903806973-17eaf2d2634f", t: "Open Mic: Poetry & Shayari", city: "Mumbai", price: 299 },
    { d: "2027-02-05T19:00", kind: "Screening", img: "1764255510960-deee566a91f0", t: "Match night on the big screen", city: "Pune", price: 0 }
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
      const cs = getComputedStyle(document.documentElement);
      this.air = cs.getPropertyValue("--j-air").trim() || "rgba(201,164,106,.16)";
      this.dim = this.pattern(cs.getPropertyValue("--j-dim").trim() || "rgba(236,229,216,.075)", 1);
      this.lit = this.pattern(cs.getPropertyValue("--j-lit").trim() || "rgba(232,201,146,1)", 1.25);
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
      air.addColorStop(0, this.air); air.addColorStop(1, "rgba(201,164,106,0)");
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
          <figure class="row-fig"><img src="${pic(o.img, 700)}" alt="" loading="lazy" decoding="async"></figure>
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
      <figure class="thumb"><img src="${pic(s.img, 500)}" alt="" loading="lazy" decoding="async"></figure>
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
    const text = [`Hi Taste of Hindustan, I'm ${f.get("name").trim()}.`, `Occasion: ${f.get("type")}`, `City: ${city}`, date && `Date: ${new Date(date).toDateString()}`, guests && `Guests: ${guests}`, `Phone: ${f.get("phone").trim()}`, form.dataset.est && `\n${form.dataset.est.replace(/^Hi Taste of Hindustan, /, "")}`].filter(Boolean).join("\n");
    window.open(wa(text), "_blank", "noopener");
    msg.textContent = "Opening WhatsApp with your details.";
  });
  $("[name=date]").min = new Date().toISOString().slice(0, 10);
  $("[name=date]").addEventListener("change", e => e.target.nextElementSibling.classList.add("up"));


  /* ================= day / night pull cord ================= */
  const root = document.documentElement, cord = $("[data-cord]"), pull = $("[data-cord-pull]");
  const metaTheme = $('meta[name="theme-color"]');
  const syncCord = () => {
    const day = root.dataset.theme === "day";
    pull.setAttribute("aria-label", day ? "Switch to night mode" : "Switch to day mode");
    metaTheme.content = day ? "#f2ece1" : "#0a0908";
  };
  const applyTheme = (t, x, y) => {
    const go = () => { root.dataset.theme = t; try { localStorage.setItem("toh2-theme", t); } catch (e) {} syncCord(); jaalis.forEach(j => j.resize()); };
    if (document.startViewTransition && !RM) {
      root.style.setProperty("--cx", x + "px"); root.style.setProperty("--cy", y + "px");
      root.style.setProperty("--cr", Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)) + 40 + "px");
      document.startViewTransition(go);
    } else go();
  };
  const toggle = () => {
    const r = pull.getBoundingClientRect();
    cord.classList.remove("swing"); void cord.offsetWidth; cord.classList.add("swing");
    if (navigator.vibrate && navigator.userActivation && navigator.userActivation.hasBeenActive) navigator.vibrate(12);
    applyTheme(root.dataset.theme === "day" ? "night" : "day", r.left + r.width / 2, r.top + r.height / 2);
  };
  let y0 = null, moved = 0;
  pull.addEventListener("pointerdown", e => { y0 = e.clientY; moved = 0; cord.classList.add("drag"); pull.setPointerCapture(e.pointerId); });
  pull.addEventListener("pointermove", e => { if (y0 == null) return; moved = clamp(e.clientY - y0, 0, 70); cord.style.setProperty("--pull", moved + "px"); });
  const release = () => { if (y0 == null) return; y0 = null; cord.classList.remove("drag"); cord.style.setProperty("--pull", "0px"); if (moved > 24) toggle(); };
  pull.addEventListener("pointerup", release); pull.addEventListener("pointercancel", release);
  pull.addEventListener("click", e => { if (moved > 24) return; toggle(); });
  pull.addEventListener("keydown", e => { if (e.key === "ArrowDown") { e.preventDefault(); toggle(); } });
  syncCord();

  /* ================= lazy videos: load near the screen, play only when visible ================= */
  const vidIO = new IntersectionObserver(es => es.forEach(e => {
    const v = e.target;
    if (e.isIntersecting) {
      if (!v.src) v.src = (v.dataset.srcHd && innerWidth > 1200 && devicePixelRatio > 1) ? v.dataset.srcHd : v.dataset.src;
      if (!RM) v.play().catch(() => {});
    } else if (v.src) v.pause();
  }), { rootMargin: "200px 0px" });
  $$("video[data-src]").forEach(v => vidIO.observe(v));

  /* ================= cinematic arch: opens to full screen as you scroll ================= */
  const cine = $("[data-cine]"), cFrame = $("[data-cine-frame]"), cT = $("[data-cine-t]"), cK = $("[data-cine-k]"), cV = $("video", cFrame);
  let cp = 0;
  function cineTick() {
    const r = cine.getBoundingClientRect(), vh = innerHeight, vw = innerWidth;
    if (r.bottom > 0 && r.top < vh) {
      const tgt = RM ? 1 : clamp(-r.top / (r.height - vh) * 1.35, 0, 1);
      cp = lerp(cp, tgt, .12);
      const e = cp < .5 ? 4 * cp * cp * cp : 1 - Math.pow(-2 * cp + 2, 3) / 2;
      const aw = vw < 760 ? vw * .62 : Math.min(vw * .3, 440), ah = Math.min(vh * .62, aw * 1.5);
      const sx = (vw - aw) / 2 * (1 - e), top = ((vh - ah) / 2 + vh * .04) * (1 - e), bot = ((vh - ah) / 2 - vh * .04) * (1 - e), rad = aw / 2 * (1 - e);
      cFrame.style.clipPath = `inset(${top.toFixed(1)}px ${sx.toFixed(1)}px ${Math.max(0, bot).toFixed(1)}px ${sx.toFixed(1)}px round ${rad.toFixed(1)}px ${rad.toFixed(1)}px 0 0)`;
      cFrame.style.setProperty("--vs", (1.18 - e * .18).toFixed(4));
      cFrame.style.setProperty("--sh", clamp((e - .55) / .35, 0, 1).toFixed(3));
      const tp = clamp((e - .7) / .3, 0, 1);
      cT.style.opacity = tp.toFixed(3); cT.style.transform = `translateY(${((1 - tp) * 30).toFixed(1)}px)`;
      cK.style.opacity = (1 - clamp(e / .3, 0, 1)).toFixed(3);
    }
    requestAnimationFrame(cineTick);
  }
  requestAnimationFrame(cineTick);

  /* ================= occasions: photo follows the cursor ================= */
  const peek = $("[data-peek]"), peekImg = $("img", peek);
  if (FINE) {
    let px = 0, py = 0, tx = 0, ty = 0, on = false;
    $$(".row", idx).forEach((row, i) => {
      row.addEventListener("pointerenter", () => { peekImg.src = pic(OCCASIONS[i].img, 600); peek.classList.add("on"); on = true; });
      row.addEventListener("pointerleave", () => { peek.classList.remove("on"); on = false; });
    });
    addEventListener("pointermove", e => { tx = e.clientX + 40; ty = e.clientY - 180; }, { passive: true });
    const pk = () => { px = lerp(px, tx, .14); py = lerp(py, ty, .14); if (on || peek.classList.contains("on")) peek.style.transform = `translate(${px.toFixed(1)}px,${py.toFixed(1)}px) rotate(${clamp((tx - px) * .04, -6, 6).toFixed(2)}deg)`; requestAnimationFrame(pk); };
    requestAnimationFrame(pk);
  }

  /* ================= the bill: a thermal printer ================= */
  const BASE = 25000, RANGE = .1, ROUND = 1000;
  const ADDS = [
    { id: "decor", t: "Floral décor & stage", p: 45000 },
    { id: "dj", t: "DJ & sound", p: 18000 },
    { id: "photo", t: "Photo + video", p: 30000 },
    { id: "live", t: "Live kebab counter", pp: 250 },
    { id: "act", t: "Ghazal or comedy act", p: 50000 },
    { id: "cake", t: "Custom cake", p: 8000 }
  ];
  const tierSeg = $("[data-tier]"), bG = $("[data-b-guests]"), bOut = $("[data-b-out]"), addsEl = $("[data-adds]");
  const paper = $("[data-paper]"), clip = $("[data-clip]"), led = $("[data-led]"), share = $("[data-share]");
  tierSeg.innerHTML = TIERS.map((t, i) => `<button type="button" role="radio" aria-checked="${i === 1}" data-v="${i}">${t.t}</button>`).join("");
  addsEl.insertAdjacentHTML("beforeend", ADDS.map(a => `<label class="add"><input type="checkbox" value="${a.id}"${a.id === "decor" ? " checked" : ""}><span class="bx"></span><b>${a.t}</b><small>${a.pp ? inr(a.pp) + " pp" : inr(a.p)}</small></label>`).join(""));
  const bs = { tier: 1, g: 180 };
  const roundK = n => Math.round(n / ROUND) * ROUND;
  const calc = () => {
    const t = TIERS[bs.tier], lines = [["Hall & service", BASE], [`${t.t} menu × ${bs.g}`, t.p * bs.g]];
    $$("input:checked", addsEl).forEach(i => { const a = ADDS.find(x => x.id === i.value); lines.push([a.t + (a.pp ? ` × ${bs.g}` : ""), a.pp ? a.pp * bs.g : a.p]); });
    const sub = lines.reduce((s, l) => s + l[1], 0);
    return { t, lines, sub, lo: roundK(sub * (1 - RANGE)), hi: roundK(sub * (1 + RANGE)) };
  };
  let printed = false, busy = false;
  const today = new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
  const fill = () => {
    const e = calc();
    paper.innerHTML = `
      <p class="c b">TASTE OF HINDUSTAN</p><p class="c s">Private events · estimate<br>${today}</p><hr>
      ${e.lines.map(([k, v]) => `<p class="r"><span>${k}</span><span>${inr(v)}</span></p>`).join("")}
      <p class="r s"><span>${inr(e.t.p)} per guest</span><span></span></p><hr>
      <p class="r"><span>Subtotal</span><span>${inr(e.sub)}</span></p>
      <p class="r tot"><span>Approx.</span><span>${inr(e.lo)} – ${inr(e.hi)}</span></p><hr>
      <p class="c s">Taxes as applicable. Final quote<br>after your tasting.</p>
      <p class="c"><span class="stamp">SAMPLE PRICES</span></p>
      <p class="c b">✦ Shukriya ✦</p>`;
    const msg = `Hi Taste of Hindustan, my estimate: ${e.t.t} menu for ${bs.g} guests${e.lines.length > 2 ? ", with " + e.lines.slice(2).map(l => l[0].replace(/ × \d+/, "")).join(", ") : ""}. Approx. ${inr(e.lo)} – ${inr(e.hi)}. Can we plan a tasting?`;
    share.href = wa(msg); share.dataset.msg = msg;
  };
  const print = () => {
    if (busy) return; busy = true; fill();
    clip.classList.remove("torn"); paper.classList.remove("out", "drag"); paper.style.transform = "";
    led.classList.add("on");
    const steps = Math.max(12, Math.round(paper.offsetHeight / 18));
    paper.style.setProperty("--ps", steps); paper.style.setProperty("--pd", (RM ? .01 : steps * .085) + "s");
    requestAnimationFrame(() => requestAnimationFrame(() => paper.classList.add("out")));
    setTimeout(() => { led.classList.remove("on"); busy = false; printed = true; }, RM ? 50 : steps * 85 + 120);
  };
  $("[data-print]").addEventListener("click", print);
  const refresh = () => { if (printed && !busy) { fill(); } };
  tierSeg.addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; $$("button", tierSeg).forEach(x => x.setAttribute("aria-checked", x === b)); bs.tier = +b.dataset.v; refresh(); });
  const onBG = v => { bs.g = v; bG.value = v; bOut.textContent = v; bG.style.setProperty("--p", ((v - bG.min) / (bG.max - bG.min) * 100) + "%"); refresh(); };
  bG.addEventListener("input", () => { onBG(+bG.value); gIn.value = bG.value; onG(); });
  gIn.addEventListener("input", () => onBG(+gIn.value));
  addsEl.addEventListener("change", refresh);
  onBG(st.g);
  // clicking a menu tier on the card picks it for the bill
  $$(".tier").forEach((el, i) => { el.style.cursor = "pointer"; el.addEventListener("click", () => { $$("button", tierSeg)[i].click(); }); });
  // auto-print the first time the printer comes into view
  new IntersectionObserver((es, o) => { if (es[0].isIntersecting) { o.disconnect(); setTimeout(print, 500); } }, { threshold: .5 }).observe($("[data-printer]"));
  // drag the bill down to tear it off
  let ty0 = null;
  paper.addEventListener("pointerdown", e => { if (!printed || busy) return; ty0 = e.clientY; paper.classList.add("drag"); paper.setPointerCapture(e.pointerId); });
  paper.addEventListener("pointermove", e => { if (ty0 == null) return; paper.style.transform = `translateY(${clamp(e.clientY - ty0, 0, 140)}px)`; });
  const tear = e => {
    if (ty0 == null) return; const d = e.clientY - ty0; ty0 = null; paper.classList.remove("drag");
    if (d > 70) { clip.classList.add("torn"); $("[data-pr-hint]").textContent = "Torn off. Print again any time."; printed = false; if (navigator.vibrate && navigator.userActivation && navigator.userActivation.hasBeenActive) navigator.vibrate([10, 30, 10]); }
    else paper.style.transform = "";
  };
  paper.addEventListener("pointerup", tear); paper.addEventListener("pointercancel", tear);
  $("[data-to-enq]").addEventListener("click", () => {
    fill(); const sel = $("[name=type]"); if (!sel.value) sel.value = "Wedding or reception";
    $("[name=guests]").value = bs.g; document.getElementById("enquire").scrollIntoView({ behavior: RM ? "auto" : "smooth" });
    msg.textContent = "Your estimate will be added to the WhatsApp message.";
    form.dataset.est = share.dataset.msg;
  });


  /* ================= hero arch slideshow ================= */
  const slideBox = $("[data-slides]");
  if (slideBox) {
    const sl = $$(".hs", slideBox), caps = ["Reception · Mumbai", "Wedding · Pune", "Darbar hall · Mumbai", "Diwali dinner · Pune"];
    let si = 0;
    const next = () => {
      sl[si].classList.remove("on"); si = (si + 1) % sl.length; sl[si].classList.add("on");
      $("[data-slide-cap]").textContent = caps[si]; $("[data-slide-n]").textContent = `${String(si + 1).padStart(2, "0")} / ${String(sl.length).padStart(2, "0")}`;
    };
    if (!RM) setInterval(() => { if (document.visibilityState === "visible" && scrollY < innerHeight) next(); }, 4200);
  }

  /* ================= hall: city photo follows the city switch ================= */
  const hallImgs = $$("[data-city-img]"), hallPhoto = $("[data-hall-photo]");
  $$("[data-city] button").forEach(b => b.addEventListener("click", () => {
    hallImgs.forEach(i => i.classList.toggle("on", i.dataset.cityImg === b.dataset.v));
    $("[data-hall-name]").textContent = HALLS[b.dataset.v].name.replace(", ", " · ");
  }));
  $("[data-hall-name]").textContent = HALLS.mumbai.name.replace(", ", " · ");
  const featRes = $("[data-feature-res]");
  if (featRes) featRes.addEventListener("click", e => { const a = $(".show .act a"); if (a) { e.preventDefault(); window.open(a.href, "_blank", "noopener"); } });

  /* ================= horizontal gallery driven by vertical scroll ================= */
  const gal = $("[data-gallery]"), gTrack = $("[data-g-track]"), gIts = $$(".g-it", gTrack);
  let gMax = 0, gCur = 0;
  const gSize = () => {
    gMax = Math.max(0, gTrack.scrollWidth - innerWidth);
    if (!RM) gal.style.setProperty("--gh", (gMax + innerHeight * 1.15) + "px");
  };
  addEventListener("resize", gSize); addEventListener("load", gSize); gSize();
  $$("img", gTrack).forEach(i => i.addEventListener("load", gSize));
  function galTick() {
    if (!RM) {
      const r = gal.getBoundingClientRect(), vh = innerHeight;
      if (r.bottom > 0 && r.top < vh) {
        const p = clamp(-r.top / Math.max(1, r.height - vh), 0, 1);
        gCur = lerp(gCur, p, .12);
        gTrack.style.transform = `translate3d(${(-gCur * gMax).toFixed(1)}px,0,0)`;
        gal.style.setProperty("--gp", gCur.toFixed(4));
        const n = Math.min(gIts.length, Math.floor(gCur * gIts.length) + 1);
        $("[data-g-n]").textContent = String(n).padStart(2, "0");
        // each photo drifts a little inside its frame
        gIts.forEach(f => { const fr = f.getBoundingClientRect(); const d = (fr.left + fr.width / 2 - innerWidth / 2) / innerWidth; f.style.setProperty("--gx", (d * -6).toFixed(2) + "%"); });
      }
      // hall photo parallax
      const hr = hallPhoto.getBoundingClientRect();
      if (hr.bottom > 0 && hr.top < vh) hallPhoto.style.setProperty("--hy", (-((hr.top + hr.height / 2) / vh) * 8).toFixed(2) + "%");
    }
    requestAnimationFrame(galTick);
  }
  requestAnimationFrame(galTick);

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
