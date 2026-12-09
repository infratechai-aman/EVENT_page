/* =====================================================================
   Taste of Hindustan — site behaviour (vanilla, no build step)
   ===================================================================== */
(() => {
  "use strict";
  const C = window.TOH;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const root = document.documentElement;
  const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const FINE = matchMedia("(pointer: fine)").matches;
  const inr = n => "₹" + Math.round(n).toLocaleString("en-IN");
  const vibrate = ms => { try { if (navigator.vibrate && (!navigator.userActivation || navigator.userActivation.hasBeenActive)) navigator.vibrate(ms); } catch (e) {} };
  const waLink = text => `https://wa.me/${C.brand.whatsapp || ""}?text=${encodeURIComponent(text)}`;
  const outletOf = id => C.outlets.find(o => o.id === id) || {};

  /* ---------------- Theme + pull cord ---------------- */
  const cord = $(".cord"), pull = $(".cord-pull");
  const themeMeta = $('meta[name="theme-color"]');
  function labelCord() {
    const t = root.dataset.theme;
    pull.setAttribute("aria-label", t === "night" ? "Switch to day mode" : "Switch to night mode");
    themeMeta.content = t === "night" ? "#0b131b" : "#f7f2e8";
  }
  function setTheme(next) {
    const apply = () => { root.dataset.theme = next; try { localStorage.setItem("toh-theme", next); } catch (e) {} labelCord(); };
    const b = pull.getBoundingClientRect();
    const cx = b.left + b.width / 2, cy = b.top + b.height / 2;
    root.style.setProperty("--cx", cx + "px");
    root.style.setProperty("--cy", cy + "px");
    root.style.setProperty("--cr", Math.hypot(Math.max(cx, innerWidth - cx), Math.max(cy, innerHeight - cy)) + "px");
    if (document.startViewTransition && !RM) {
      root.classList.add("vt");
      const vt = document.startViewTransition(apply);
      vt.finished.finally(() => root.classList.remove("vt"));
    } else apply();
  }
  const toggleTheme = () => { setTheme(root.dataset.theme === "night" ? "day" : "night"); vibrate(14); cord.classList.remove("pulled"); void cord.offsetWidth; cord.classList.add("pulled"); };
  labelCord();
  (() => {
    let y0 = null, dy = 0, skipClick = false;
    const len = () => cord.offsetHeight;
    pull.addEventListener("pointerdown", e => { y0 = e.clientY; dy = 0; pull.setPointerCapture(e.pointerId); cord.style.animation = "none"; });
    pull.addEventListener("pointermove", e => {
      if (y0 === null) return;
      dy = clamp(e.clientY - y0, 0, 90);
      cord.style.setProperty("--stretch", 1 + dy / len());
    });
    const end = () => {
      if (y0 === null) return;
      y0 = null; cord.style.setProperty("--stretch", 1); cord.style.animation = "";
      if (dy > 28) { skipClick = true; toggleTheme(); }
    };
    pull.addEventListener("pointerup", end);
    pull.addEventListener("pointercancel", end);
    pull.addEventListener("click", () => { if (skipClick) { skipClick = false; return; } toggleTheme(); });
  })();

  /* ---------------- Header, blade, nav, burger ---------------- */
  const hdr = $(".hdr"), blade = $(".blade"), hero = $("#hero");
  const sticky = $(".sticky-cta"), finale = $("#enquire");
  let finaleVisible = false;
  function onScroll() {
    const y = scrollY, max = document.documentElement.scrollHeight - innerHeight;
    blade.style.setProperty("--p", max > 0 ? y / max : 0);
    hdr.classList.toggle("scrolled", y > hero.offsetHeight - 90);
    sticky.classList.toggle("show", y > hero.offsetHeight * 0.7 && !finaleVisible);
  }
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  new IntersectionObserver(es => es.forEach(e => { finaleVisible = e.isIntersecting; onScroll(); }), { threshold: 0.25 }).observe(finale);

  const navLinks = $$(".nav a");
  const navObs = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    navLinks.forEach(a => a.classList.toggle("is-cur", a.getAttribute("href") === "#" + e.target.id));
  }), { rootMargin: "-45% 0px -50% 0px" });
  $$("main > section[id]").forEach(s => navObs.observe(s));

  const burger = $(".burger"), mnav = $("#mnav");
  const setMenu = open => {
    mnav.hidden = !open; burger.setAttribute("aria-expanded", open);
    burger.innerHTML = `<svg><use href="#i-${open ? "x" : "menu"}"/></svg>`;
    document.body.style.overflow = open ? "hidden" : "";
  };
  burger.addEventListener("click", () => setMenu(mnav.hidden));
  mnav.addEventListener("click", e => { if (e.target.closest("a")) setMenu(false); });
  addEventListener("keydown", e => { if (e.key === "Escape" && !mnav.hidden) setMenu(false); });

  /* ---------------- Split words, decode, reveal, counters ---------------- */
  $$("[data-split]").forEach(h => {
    let i = 0;
    const walk = node => {
      [...node.childNodes].forEach(n => {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(part => {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.append(" "); return; }
            const w = document.createElement("span"); w.className = "w";
            const s = document.createElement("span"); s.textContent = part; s.style.setProperty("--i", i++);
            w.append(s); frag.append(w);
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1) walk(n);
      });
    };
    h.setAttribute("aria-label", h.textContent.replace(/\s+/g, " ").trim());
    walk(h);
    $$(".w", h).forEach(w => w.setAttribute("aria-hidden", "true"));
  });

  const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ✦·&";
  const decode = el => {
    if (RM || el.dataset.done) return; el.dataset.done = 1;
    const txt = el.textContent, t0 = performance.now(), dur = 750;
    const step = now => {
      const p = clamp((now - t0) / dur, 0, 1), n = Math.floor(p * txt.length);
      el.textContent = txt.slice(0, n) + [...txt.slice(n)].map(c => c === " " ? " " : GLYPHS[(Math.random() * GLYPHS.length) | 0]).join("");
      if (p < 1) requestAnimationFrame(step); else el.textContent = txt;
    };
    requestAnimationFrame(step);
  };

  const countUp = el => {
    const to = +el.dataset.count, suf = el.dataset.suffix || "", t0 = performance.now(), dur = RM ? 1 : 1500;
    const step = now => {
      const p = clamp((now - t0) / dur, 0, 1), e = 1 - Math.pow(1 - p, 4);
      el.innerHTML = Math.round(to * e).toLocaleString("en-IN") + (suf ? `<small>${suf}</small>` : "");
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  const revealIO = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target; el.classList.add("in-view"); revealIO.unobserve(el);
    if (el.matches("[data-decode]")) decode(el);
    if (el.matches("[data-count]")) countUp(el);
    if (el.classList.contains("rv")) el.addEventListener("animationend", () => el.classList.add("done"), { once: true });
  }), { threshold: 0.15, rootMargin: "0px 0px -5% 0px" });
  const observeReveals = (scope = document) => $$(".rv,[data-split],[data-decode],[data-count],.venue", scope).forEach(el => revealIO.observe(el));

  /* ---------------- Pointer state (mouse, touch drag, gyro) ---------------- */
  const ptr = { x: 0, y: 0, tx: 0, ty: 0 };
  addEventListener("pointermove", e => {
    if (e.pointerType !== "mouse") return;
    ptr.tx = (e.clientX / innerWidth) * 2 - 1; ptr.ty = (e.clientY / innerHeight) * 2 - 1;
  }, { passive: true });
  addEventListener("touchmove", e => {
    const t = e.touches[0]; if (!t) return;
    ptr.tx = clamp((t.clientX / innerWidth) * 2 - 1, -1, 1) * 0.8; ptr.ty = clamp((t.clientY / innerHeight) * 2 - 1, -1, 1) * 0.5;
  }, { passive: true });
  let gyroOn = false;
  const onGyro = e => {
    if (e.gamma == null) return; gyroOn = true;
    ptr.tx = clamp(e.gamma / 25, -1, 1); ptr.ty = clamp((e.beta - 45) / 30, -1, 1);
  };
  if (!FINE && "DeviceOrientationEvent" in window) {
    if (typeof DeviceOrientationEvent.requestPermission === "function") {
      addEventListener("touchend", function ask() {
        removeEventListener("touchend", ask);
        DeviceOrientationEvent.requestPermission().then(s => { if (s === "granted") addEventListener("deviceorientation", onGyro); }).catch(() => {});
      });
    } else addEventListener("deviceorientation", onGyro);
  }

  /* ---------------- Particles ---------------- */
  class FX {
    constructor(canvas, type) {
      this.c = canvas; this.x = canvas.getContext("2d"); this.type = type; this.p = []; this.on = false; this.emit = null; this.rate = 0;
      this.resize(); addEventListener("resize", () => this.resize());
    }
    resize() {
      const d = Math.min(devicePixelRatio || 1, 1.5), r = this.c.getBoundingClientRect();
      this.w = r.width; this.h = r.height; this.c.width = r.width * d; this.c.height = r.height * d; this.x.setTransform(d, 0, 0, d, 0, 0);
      if (this.type !== "steam") { this.p = []; const n = this.type === "sparks" ? 70 : Math.round(this.w / 26); for (let i = 0; i < n; i++) this.p.push(this.spawn(true)); }
    }
    spawn(anywhere) {
      const { w, h } = this, R = Math.random;
      if (this.type === "steam") return { x: this.emit.x + (R() - .5) * this.emit.w, y: this.emit.y, vx: (R() - .5) * .25, vy: -.6 - R() * .7, r: 10 + R() * 14, life: 0, max: 90 + R() * 70 };
      if (this.type === "sparks") return { x: R() * w, y: anywhere ? R() * h : h + 10, vx: (R() - .5) * .2, vy: -.15 - R() * .45, r: .6 + R() * 1.8, tw: R() * 6.28, life: 0, max: 1e9 };
      return { x: R() * w, y: anywhere ? R() * h : h + 10, vx: (R() - .5) * .15, vy: -.08 - R() * .25, r: .5 + R() * 1.6, tw: R() * 6.28, life: 0, max: 1e9 };
    }
    tick() {
      const { x: g, w, h } = this; g.clearRect(0, 0, w, h);
      if (this.type === "steam" && this.emit && Math.random() < this.rate) this.p.push(this.spawn());
      const night = root.dataset.theme === "night";
      for (let i = this.p.length - 1; i >= 0; i--) {
        const q = this.p[i]; q.x += q.vx; q.y += q.vy; q.life++;
        if (this.type === "steam") {
          const t = q.life / q.max; if (t >= 1) { this.p.splice(i, 1); continue; }
          q.vx += Math.sin(q.life / 14 + i) * .01; q.r += .25;
          const gr = g.createRadialGradient(q.x, q.y, 0, q.x, q.y, q.r);
          gr.addColorStop(0, `rgba(255,248,235,${.22 * Math.sin(t * Math.PI)})`); gr.addColorStop(1, "rgba(255,248,235,0)");
          g.fillStyle = gr; g.beginPath(); g.arc(q.x, q.y, q.r, 0, 6.283); g.fill(); continue;
        }
        if (q.y < -10) Object.assign(q, this.spawn(false));
        q.tw += .05; const a = (night ? .55 : .4) + Math.sin(q.tw) * .35;
        g.fillStyle = this.type === "sparks" ? `rgba(255,${210 + (i % 40)},140,${a})` : `rgba(243,207,122,${a * .8})`;
        g.beginPath(); g.arc(q.x, q.y, q.r, 0, 6.283); g.fill();
        if (this.type === "sparks" && q.r > 1.8) { g.fillStyle = `rgba(255,220,150,${a * .25})`; g.beginPath(); g.arc(q.x, q.y, q.r * 4, 0, 6.283); g.fill(); }
      }
    }
  }

  /* ---------------- Scenes: parallax + fx, paused off-screen ---------------- */
  const scenes = $$("[data-scene]").map(el => {
    const cv = $("canvas.fx", el);
    return {
      el, stage: $(".stage", el), layers: $$("[data-depth]", el).map(l => ({ l, d: +l.dataset.depth })),
      fx: cv && el.dataset.fx && !RM ? new FX(cv, el.dataset.fx) : null, vis: false
    };
  });
  const sceneIO = new IntersectionObserver(es => es.forEach(e => { const s = scenes.find(s => s.el === e.target); if (s) s.vis = e.isIntersecting; }), { rootMargin: "80px" });
  scenes.forEach(s => sceneIO.observe(s.el));
  const heroCopy = $(".hero-copy");

  /* ---------------- Soft scroll parallax (lerped) ----------------
     [data-sp="k"]: drifts k * distance-from-viewport-centre, eased so it glides.
     .scene.wipe: opens from a slightly inset window as it scrolls in. */
  const spEls = RM ? [] : $$("[data-sp]").map(el => ({ el, k: +el.dataset.sp, cur: 0, top: 0, h: 0 }));
  const wipes = RM ? [] : $$(".scene.wipe").map(el => ({ el, cur: 1 }));
  const measureSp = () => spEls.forEach(o => {
    let y = 0, n = o.el; while (n) { y += n.offsetTop; n = n.offsetParent; }
    o.top = y; o.h = o.el.offsetHeight;
  });
  addEventListener("load", measureSp); addEventListener("resize", measureSp); measureSp();
  new ResizeObserver(measureSp).observe(document.body);
  const spK = innerWidth < 900 ? .6 : 1;
  function spTick() {
    const sy = scrollY, vh = innerHeight;
    for (const o of spEls) {
      if (o.top + o.h < sy - 200 || o.top > sy + vh + 200) continue;
      const d = (o.top + o.h / 2) - (sy + vh / 2);
      const tgt = clamp(-d * o.k * spK, -90, 90);
      if (Math.abs(tgt - o.cur) < .05) continue;
      o.cur = lerp(o.cur, tgt, .09);
      o.el.style.translate = `0 ${o.cur.toFixed(2)}px`;
    }
    for (const w of wipes) {
      const r = w.el.getBoundingClientRect();
      if (r.bottom < 0 || r.top > vh) continue;
      const tgt = clamp((r.top - vh * .3) / (vh * .7), 0, 1);
      if (Math.abs(tgt - w.cur) < .001) continue;
      w.cur = lerp(w.cur, tgt, .1);
      w.el.style.setProperty("--wp", w.cur.toFixed(4));
    }
  }

  /* ---------------- Club spotlight ---------------- */
  const club = $("[data-spot]"), spot = { x: 52, y: 48, tx: 52, ty: 48, r: 22, tr: 22 };
  if (club) {
    const home = () => { spot.tx = 52.6; spot.ty = 46; spot.tr = 20; };
    const move = (cx, cy) => { const r = club.getBoundingClientRect(); spot.tx = ((cx - r.left) / r.width) * 100; spot.ty = ((cy - r.top) / r.height) * 100; spot.tr = 24; };
    club.addEventListener("pointermove", e => move(e.clientX, e.clientY));
    club.addEventListener("touchmove", e => { const t = e.touches[0]; t && move(t.clientX, t.clientY); }, { passive: true });
    club.addEventListener("pointerleave", home);
    club.addEventListener("touchend", () => setTimeout(home, 1200));
    home();
  }

  /* ---------------- Main loop ---------------- */
  function frame() {
    ptr.x = lerp(ptr.x, ptr.tx, .06); ptr.y = lerp(ptr.y, ptr.ty, .06);
    const vh = innerHeight, t = performance.now() / 1000;
    const idleX = Math.sin(t * .25) * .12, idleY = Math.cos(t * .2) * .08;
    for (const s of scenes) {
      if (!s.vis) continue;
      const r = s.el.getBoundingClientRect();
      const isHero = s.el.id === "hero";
      const p = isHero ? clamp(-r.top / r.height, 0, 1) : clamp((r.top + r.height / 2 - vh / 2) / vh, -1, 1);
      for (const { l, d } of s.layers) {
        const x = (ptr.x + idleX) * d * 26, y = (ptr.y + idleY) * d * 14 + (isHero ? p * d * 160 : p * d * -50);
        l.style.translate = `${x.toFixed(2)}px ${y.toFixed(2)}px`;
      }
      if (isHero) {
        s.stage.style.scale = (1 + p * .08).toFixed(4);
        heroCopy.style.translate = `0 ${(p * 120).toFixed(1)}px`;
        heroCopy.style.opacity = (1 - p * 1.4).toFixed(3);
      }
      s.fx && s.fx.tick();
    }
    if (club) {
      spot.x = lerp(spot.x, spot.tx, .12); spot.y = lerp(spot.y, spot.ty, .12); spot.r = lerp(spot.r, spot.tr, .08);
      club.style.setProperty("--sx", spot.x.toFixed(2) + "%"); club.style.setProperty("--sy", spot.y.toFixed(2) + "%"); club.style.setProperty("--sr", spot.r.toFixed(2));
    }
    spTick();
    railTick();
    requestAnimationFrame(frame);
  }

  /* ---------------- Hero hosts: pose change ---------------- */
  const hostsBtn = $(".hero .hosts"), hostsImg = hostsBtn && $("img", hostsBtn);
  if (hostsImg) {
    const poses = hostsImg.dataset.poses.split("|"); poses.forEach(src => { const i = new Image(); i.src = src; });
    let k = 0, timer;
    const pose = n => { k = n; hostsImg.src = poses[n]; hostsImg.animate([{ transform: "translateY(6px) scale(.98)" }, { transform: "none" }], { duration: 420, easing: "cubic-bezier(.34,1.56,.64,1)" }); };
    const greet = () => { clearTimeout(timer); pose(k === 1 ? 2 : 1); timer = setTimeout(() => pose(0), 2600); };
    hostsBtn.addEventListener("click", e => { greet(); petals(e.clientX, e.clientY, 26); });
    if (FINE) hostsBtn.addEventListener("pointerenter", () => { if (k === 0) greet(); });
    setTimeout(() => { if (!RM) greet(); }, 1800);
  }

  /* ---------------- What we host: filter + tilt ---------------- */
  $$("#host .chip").forEach(ch => ch.addEventListener("click", () => {
    $$("#host .chip").forEach(c => { c.classList.toggle("is-on", c === ch); c.setAttribute("aria-selected", c === ch); });
    const f = ch.dataset.filter;
    $$("#host .tile").forEach(t => t.classList.toggle("is-dim", f !== "all" && !t.dataset.cat.split(" ").includes(f)));
  }));
  if (FINE && !RM) $$(".tilt").forEach(t => {
    t.addEventListener("pointermove", e => {
      if (!t.classList.contains("done")) return;
      const r = t.getBoundingClientRect(), px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
      t.style.setProperty("--tf", `perspective(1000px) rotateX(${((.5 - py) * 6).toFixed(2)}deg) rotateY(${((px - .5) * 8).toFixed(2)}deg)`);
      t.style.setProperty("--cx", px * 100 + "%"); t.style.setProperty("--cy", py * 100 + "%");
    });
    t.addEventListener("pointerleave", () => t.style.setProperty("--tf", "translate(0,0)"));
    t.style.transition = "transform .5s cubic-bezier(.2,.75,.1,1),opacity .4s,filter .4s";
  });

  /* ---------------- Shows ---------------- */
  const showsEl = $("[data-shows]");
  const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  showsEl.innerHTML = C.shows.map((s, i) => {
    const d = new Date(s.date + "T12:00:00"), o = outletOf(s.outlet);
    const txt = `Hi Taste of Hindustan, I'd like tickets for "${s.title}" on ${d.getDate()} ${MONTHS[d.getMonth()]} (${o.city}). How many seats are available?`;
    return `<article class="ticket rv" style="--d:${i * .08}">
      <div class="tk-main">
        <span class="tk-kind">${s.kind}</span>
        <h3 class="tk-title">${s.title}</h3>
        <div class="tk-meta"><span><svg><use href="#i-cal"/></svg>${DAYS[d.getDay()]} · ${s.time}</span><span><svg><use href="#i-pin"/></svg>${o.city}</span><span>${s.price ? inr(s.price) : "Free entry"}</span></div>
        <span class="tk-left ${s.seatsLeft <= 20 ? "hot" : ""}">${s.seatsLeft <= 20 ? `Only ${s.seatsLeft} seats left` : `${s.seatsLeft} seats open`}${s.sample ? " · sample" : ""}</span>
      </div>
      <div class="tk-stub">
        <div class="tk-date"><b>${d.getDate()}</b><small>${MONTHS[d.getMonth()]}</small></div>
        <a class="tk-btn" href="${waLink(txt)}" target="_blank" rel="noopener" data-tear>Get tickets</a>
      </div>
    </article>`;
  }).join("");
  showsEl.addEventListener("click", e => {
    const b = e.target.closest("[data-tear]"); if (!b) return;
    const tk = b.closest(".ticket"); tk.classList.add("torn"); vibrate(20);
    setTimeout(() => tk.classList.remove("torn"), 2400);
  });
  const next = C.shows[0]; if (next) { const d = new Date(next.date + "T12:00:00"); $("[data-next-show]").textContent = `${DAYS[d.getDay()]} ${d.getDate()} ${MONTHS[d.getMonth()]} · ${next.time}`; }
  // Event JSON-LD only for confirmed (non-sample) shows
  const realShows = C.shows.filter(s => !s.sample);
  if (realShows.length) {
    const ld = document.createElement("script"); ld.type = "application/ld+json";
    ld.textContent = JSON.stringify(realShows.map(s => ({ "@context": "https://schema.org", "@type": "Event", name: s.title, startDate: s.date, eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode", location: { "@type": "Place", name: outletOf(s.outlet).name, address: outletOf(s.outlet).area }, offers: { "@type": "Offer", price: s.price, priceCurrency: "INR" } })));
    document.head.append(ld);
  }

  /* ---------------- Banquet: occasions + chef ---------------- */
  const OCC = {
    wedding: { title: "Wedding reception", desc: "Up to 300 seated, floral stage and mandap, live dum biryani counter.", type: "wedding" },
    birthday: { title: "Birthday party", desc: "A cake moment, balloon or floral décor, a DJ and a kids' menu if you need one.", type: "birthday" },
    corporate: { title: "Corporate night", desc: "Awards, launches and team dinners with AV, a stage and GST invoicing.", type: "corporate" }
  };
  let curOcc = "wedding";
  $$("[data-occ]").forEach(b => b.addEventListener("click", () => {
    curOcc = b.dataset.occ;
    $$("[data-occ]").forEach(c => { c.classList.toggle("is-on", c === b); c.setAttribute("aria-selected", c === b); });
    $$("[data-occ-fig]").forEach(f => f.classList.toggle("is-on", f.dataset.occFig === curOcc));
    $("[data-occ-title]").textContent = OCC[curOcc].title; $("[data-occ-desc]").textContent = OCC[curOcc].desc;
  }));
  $("[data-occ-link]").addEventListener("click", () => { setType(OCC[curOcc].type); });

  const chef = $(".banquet .chef"), banq = scenes.find(s => s.el.classList.contains("banquet"));
  if (chef && banq) {
    const setEmit = () => {
      if (!banq.fx) return;
      const r = chef.getBoundingClientRect(), s = banq.el.getBoundingClientRect();
      banq.fx.emit = { x: r.left - s.left + r.width * .72, y: r.top - s.top + r.height * .42, w: r.width * .35 };
    };
    chef.addEventListener("click", () => {
      const on = chef.getAttribute("aria-pressed") !== "true";
      chef.setAttribute("aria-pressed", on); setEmit(); if (banq.fx) banq.fx.rate = on ? .55 : .0; vibrate(10);
    });
    addEventListener("resize", setEmit);
  }

  /* ---------------- Lazy clips: load near view, play only while visible ---------------- */
  const clipIO = new IntersectionObserver(es => es.forEach(e => {
    const v = e.target;
    if (e.isIntersecting) { if (!v.src) v.src = v.dataset.src; if (!RM) v.play().catch(() => {}); }
    else if (v.src) v.pause();
  }), { rootMargin: "150px 0px" });
  $$("video[data-lazy-v]").forEach(v => clipIO.observe(v));

  /* ---------------- Reel: video loads and plays only while on screen ---------------- */
  $$("[data-reel]").forEach(fig => {
    const v = $("video", fig), snd = $(".reel-sound", fig);
    let loaded = false;
    new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        if (!loaded) { v.src = innerWidth > 1200 && devicePixelRatio > 1 ? v.dataset.srcHd : v.dataset.src; loaded = true; }
        if (!RM) v.play().catch(() => {});
      } else v.pause();
    }, { threshold: .25 }).observe(fig);
    snd.addEventListener("click", () => {
      v.muted = !v.muted; snd.setAttribute("aria-pressed", !v.muted);
      snd.setAttribute("aria-label", v.muted ? "Turn sound on" : "Turn sound off"); if (!v.muted) v.play();
    });
  });

  /* ---------------- Venues ---------------- */
  const MAXCAP = 600;
  $("[data-venues]").innerHTML = C.outlets.map((o, i) => `
    <article class="venue rv" style="--d:${i * .1}">
      ${o.photo ? `<div class="ph ph-img"><img src="https://images.unsplash.com/photo-${o.photo}?w=1000&q=80&auto=format&fit=crop" srcset="https://images.unsplash.com/photo-${o.photo}?w=600&q=80&auto=format&fit=crop 600w, https://images.unsplash.com/photo-${o.photo}?w=1200&q=80&auto=format&fit=crop 1200w" sizes="(max-width:900px) 100vw, 50vw" alt="${o.name}" loading="lazy" decoding="async"></div>` : `<div class="ph"><span>PHOTO · ${o.name} (exterior / hall)</span></div>`}
      <div class="venue-in">
        <h3>${o.city}</h3>
        <p class="area"><svg><use href="#i-pin"/></svg>${o.area}</p>
        <div class="cap-bars">
          ${[["Seated", o.seated], ["Standing", o.standing], ["Theatre", o.theatre]].map(([k, v]) => `<div class="cap-row"><span>${k}</span><span class="cap-track"><i style="--v:${v / MAXCAP}"></i></span><b>${v}</b></div>`).join("")}
        </div>
        <ul class="spaces">${o.spaces.map(s => `<li>${s}</li>`).join("")}</ul>
      </div>
    </article>`).join("");

  /* ---------------- Thali builder ---------------- */
  let printed = false, last; // shared with the estimator below
  const slots = $$(".thali .slot"), dishWrap = $("[data-dishes]"), thaliN = $("[data-thali-n]");
  const picks = []; // dish ids in slot order (null for empty)
  dishWrap.innerHTML = C.dishes.map(d => `<button class="dish" type="button" data-dish="${d.id}" aria-pressed="false"><img src="${d.img}" alt="" loading="lazy">${d.label}</button>`).join("");
  const dishById = id => C.dishes.find(d => d.id === id);
  function syncThali() { thaliN.textContent = picks.filter(Boolean).length; renderReceiptIfShown(); }
  function plate(id, fromImg) {
    const idx = slots.findIndex((s, i) => !picks[i]); if (idx < 0) { slots.forEach(s => s.animate([{ transform: "translate(-50%,-50%) scale(1)" }, { transform: "translate(-50%,-50%) scale(1.08)" }, { transform: "translate(-50%,-50%) scale(1)" }], 300)); return false; }
    picks[idx] = id;
    const place = () => { slots[idx].innerHTML = `<img src="${dishById(id).img}" alt="${dishById(id).label}">`; };
    if (fromImg && !RM) {
      const a = fromImg.getBoundingClientRect(), b = slots[idx].getBoundingClientRect();
      const f = fromImg.cloneNode(); f.className = "fly"; Object.assign(f.style, { left: a.left + "px", top: a.top + "px", width: a.width + "px", height: a.height + "px" });
      document.body.append(f);
      requestAnimationFrame(() => requestAnimationFrame(() => { f.style.transform = `translate(${b.left - a.left}px,${b.top - a.top}px) scale(${b.width / a.width})`; f.style.transformOrigin = "0 0"; }));
      f.addEventListener("transitionend", () => { f.remove(); place(); }, { once: true });
    } else place();
    syncThali(); return true;
  }
  function unplate(id) {
    const idx = picks.indexOf(id); if (idx < 0) return;
    picks[idx] = null; slots[idx].classList.add("pop");
    setTimeout(() => { slots[idx].classList.remove("pop"); if (!picks[idx]) slots[idx].innerHTML = ""; }, 280);
    syncThali();
  }
  dishWrap.addEventListener("click", e => {
    const b = e.target.closest(".dish"); if (!b) return;
    const id = b.dataset.dish;
    if (b.getAttribute("aria-pressed") === "true") { unplate(id); b.setAttribute("aria-pressed", "false"); }
    else if (plate(id, $("img", b))) { b.setAttribute("aria-pressed", "true"); vibrate(8); }
  });
  $("[data-thali-clear]").addEventListener("click", () => { picks.slice().forEach(id => id && unplate(id)); $$(".dish").forEach(b => b.setAttribute("aria-pressed", "false")); });
  ["biryani", "butter_chicken", "dal_makhani", "naan"].forEach(id => { plate(id); $(`[data-dish="${id}"]`).setAttribute("aria-pressed", "true"); });

  /* ---------------- Estimator + receipt ---------------- */
  const P = C.pricing, form = $("[data-est]");
  const typeSel = $("#e-type"), guests = $("#e-guests"), gOut = $("[data-guests-out]");
  typeSel.innerHTML = P.eventTypes.map(t => `<option value="${t.id}">${t.label}</option>`).join("");
  $("[data-tiers]").innerHTML = P.tiers.map(t => `<label class="tier">${t.featured ? '<span class="badge">Most booked</span>' : ""}<input type="radio" name="tier" value="${t.id}" ${t.featured ? "checked" : ""}><b>${t.label}</b><span class="pp">${inr(t.perGuest)}<small> / guest</small></span><span class="nt">${t.note}</span></label>`).join("");
  $("[data-addons]").innerHTML = P.addons.map(a => `<label class="addon"><input type="checkbox" name="addon" value="${a.id}"><span class="box"><svg><use href="#i-check"/></svg></span><span>${a.label}<small>${a.perGuest ? inr(a.perGuest) + " / guest" : inr(a.price)}</small></span></label>`).join("");
  const setRange = () => { gOut.textContent = guests.value; guests.style.setProperty("--rp", ((guests.value - guests.min) / (guests.max - guests.min)) * 100 + "%"); };
  guests.addEventListener("input", setRange); setRange();
  function setType(id) { typeSel.value = id; renderReceiptIfShown(); }

  function estimate() {
    const g = +guests.value, type = P.eventTypes.find(t => t.id === typeSel.value), tier = P.tiers.find(t => t.id === form.tier.value);
    const adds = $$('input[name="addon"]:checked', form).map(i => P.addons.find(a => a.id === i.value));
    const lines = [];
    lines.push({ k: `${type.label}: venue & service`, v: type.base });
    lines.push({ k: `${tier.label} menu × ${g} guests`, v: tier.perGuest * g });
    lines.push({ k: `${inr(tier.perGuest)} per guest`, sub: true });
    adds.forEach(a => lines.push({ k: a.label, v: a.perGuest ? a.perGuest * g : a.price }));
    const chosen = picks.filter(Boolean).map(id => dishById(id).label);
    if (chosen.length) { lines.push({ k: "Your thali", rule: true }); chosen.forEach(n => lines.push({ k: "· " + n, sub: true })); }
    const sub = lines.reduce((s, l) => s + (l.v || 0), 0);
    lines.push({ k: "Subtotal", v: sub, rule: true });
    const lo = Math.round(sub * (1 - P.rangePct) / P.roundTo) * P.roundTo, hi = Math.round(sub * (1 + P.rangePct) / P.roundTo) * P.roundTo;
    return { lines, lo, hi, g, type, tier, adds, chosen };
  }
  const receipt = $("[data-receipt]"), printer = $("[data-printer]"), clip = $(".receipt-clip");
  const printBtn = $("[data-print]"), after = $("[data-after]"), tearHint = $("[data-tear-hint]");
  $("[data-rc-date]").textContent = new Date().toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
  function fillReceipt() {
    last = estimate();
    $("[data-rc-lines]").innerHTML = last.lines.map(l => `<li class="${l.sub ? "sub" : ""} ${l.rule ? "rule" : ""}"><span>${l.k}</span><span>${l.v != null ? inr(l.v) : ""}</span></li>`).join("");
    $("[data-rc-total]").textContent = `${inr(last.lo)} – ${inr(last.hi)}`;
    $("[data-wa-share]").href = waLink(shareText());
  }
  function shareText() {
    const e = last;
    return [`Hi Taste of Hindustan! My event estimate from your website:`, `• Occasion: ${e.type.label}`, `• Guests: ${e.g}`, `• Menu: ${e.tier.label}`,
      e.adds.length ? `• Add-ons: ${e.adds.map(a => a.label).join(", ")}` : "", e.chosen.length ? `• Thali picks: ${e.chosen.join(", ")}` : "",
      `• Approx: ${inr(e.lo)} – ${inr(e.hi)} (sample estimate)`, `Can we plan this?`].filter(Boolean).join("\n");
  }
  function print() {
    fillReceipt();
    clip.classList.remove("off");
    receipt.classList.remove("printing", "out"); receipt.style.translate = "";
    void receipt.offsetWidth;
    const n = last.lines.length + 6;
    receipt.style.setProperty("--ps", RM ? 1 : n); receipt.style.setProperty("--pt", RM ? ".01s" : clamp(n * .16, 1.4, 3.2) + "s");
    receipt.classList.add("printing", "out"); printer.classList.add("busy"); vibrate([8, 30, 8, 30, 8]);
    const done = () => { printer.classList.remove("busy"); after.hidden = false; tearHint.hidden = false; printed = true; printBtn.lastChild.textContent = " Reprint estimate"; };
    receipt.addEventListener("transitionend", done, { once: true });
    if (RM) done();
  }
  function renderReceiptIfShown() { if (printed && !clip.classList.contains("off")) fillReceipt(); else if (printed) printBtn.lastChild.textContent = " Reprint estimate"; }
  form.addEventListener("input", renderReceiptIfShown);
  printBtn.addEventListener("click", print);
  // auto-print once when the estimator first comes into view
  new IntersectionObserver((es, o) => es.forEach(e => { if (e.isIntersecting) { o.disconnect(); setTimeout(print, 400); } }), { threshold: .45 }).observe(printer);
  // tear off by dragging down
  (() => {
    let y0 = null, dy = 0;
    receipt.addEventListener("pointerdown", e => { if (!printed) return; y0 = e.clientY; dy = 0; receipt.setPointerCapture(e.pointerId); receipt.classList.remove("printing"); });
    receipt.addEventListener("pointermove", e => { if (y0 === null) return; dy = clamp(e.clientY - y0, 0, 140); receipt.style.translate = `0 ${dy}px`; });
    const end = () => {
      if (y0 === null) return; y0 = null;
      if (dy > 70) { clip.classList.add("off"); receipt.style.translate = ""; tearHint.hidden = true; vibrate(30); petalsAt(receipt, 18); }
      else receipt.style.translate = "";
    };
    receipt.addEventListener("pointerup", end); receipt.addEventListener("pointercancel", end);
    receipt.addEventListener("keydown", e => { if (e.key === "ArrowDown" && printed) { clip.classList.add("off"); tearHint.hidden = true; } });
  })();
  $("[data-png]").addEventListener("click", () => {
    const e = last, W = 640, lh = 30, H = 230 + e.lines.length * lh + 150;
    const cv = document.createElement("canvas"); cv.width = W * 2; cv.height = H * 2; const g = cv.getContext("2d"); g.scale(2, 2);
    g.fillStyle = "#0b131b"; g.fillRect(0, 0, W, H);
    g.fillStyle = "#fbf6ea"; g.beginPath(); g.moveTo(40, 30); g.lineTo(W - 40, 30); g.lineTo(W - 40, H - 40);
    for (let x = W - 40; x > 40; x -= 20) { g.lineTo(x - 10, H - 28); g.lineTo(x - 20, H - 40); } g.closePath(); g.fill();
    g.fillStyle = "#2a2116"; g.textAlign = "center"; g.font = "bold 22px 'Courier New', monospace"; g.fillText("TASTE OF HINDUSTAN", W / 2, 80);
    g.font = "15px 'Courier New', monospace"; g.fillStyle = "#6d5f4a"; g.fillText("Event estimate · " + $("[data-rc-date]").textContent, W / 2, 106);
    g.fillStyle = "#b4232f"; g.fillText("SAMPLE PRICES", W / 2, 128);
    let y = 172; g.textAlign = "left";
    e.lines.forEach(l => {
      g.font = (l.sub ? "15px" : "17px") + " 'Courier New', monospace"; g.fillStyle = l.sub ? "#6d5f4a" : "#2a2116";
      g.fillText(l.k, 70, y); if (l.v != null) { g.textAlign = "right"; g.fillText(inr(l.v), W - 70, y); g.textAlign = "left"; } y += lh;
    });
    g.fillStyle = "#2a2116"; g.fillRect(70, y - 8, W - 140, 2); y += 26;
    g.font = "bold 19px 'Courier New', monospace"; g.fillText("Approx.", 70, y); g.textAlign = "right"; g.fillText(`${inr(e.lo)} – ${inr(e.hi)}`, W - 70, y);
    g.textAlign = "center"; g.font = "14px 'Courier New', monospace"; g.fillStyle = "#6d5f4a"; g.fillText("GST as applicable. Final quote after a quick call.", W / 2, y + 40);
    const a = document.createElement("a"); a.download = "taste-of-hindustan-estimate.png"; a.href = cv.toDataURL("image/png"); a.click();
  });
  $("[data-to-enquire]").addEventListener("click", () => {
    const e = last; if (!e) return;
    $("#q-type").value = e.type.id; $("#q-guests").value = e.g;
    $("#q-msg").value = `${e.tier.label} menu${e.adds.length ? ", " + e.adds.map(a => a.label).join(", ") : ""}. Estimate ${inr(e.lo)}–${inr(e.hi)}.`;
  });

  /* ---------------- How it works rail ---------------- */
  const rail = $("[data-rail]"), steps = rail ? $$(".step", rail) : [];
  let railP = -1;
  function railTick() {
    if (!rail) return;
    const r = rail.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return;
    const p = clamp((innerHeight * .72 - r.top) / r.height, 0, 1); if (Math.abs(p - railP) < .002) return; railP = p;
    rail.style.setProperty("--rp", p.toFixed(3));
    steps.forEach((s, i) => s.classList.toggle("lit", p >= (i + .35) / steps.length));
  }

  /* ---------------- Testimonials ---------------- */
  const qWrap = $("[data-quotes]");
  qWrap.innerHTML = C.testimonials.map((q, i) => `<blockquote class="quote ${i ? "" : "is-on"}"><p>${q.quote}</p><footer><b>${q.who}</b> · ${q.what}</footer></blockquote>`).join("") +
    `<div class="q-dots">${C.testimonials.map((_, i) => `<button type="button" aria-label="Show review ${i + 1}" aria-current="${!i}"></button>`).join("")}</div>`;
  let qi = 0, qTimer;
  const showQ = n => { qi = n; $$(".quote", qWrap).forEach((q, i) => q.classList.toggle("is-on", i === n)); $$(".q-dots button", qWrap).forEach((b, i) => b.setAttribute("aria-current", i === n)); clearInterval(qTimer); if (!RM) qTimer = setInterval(() => showQ((qi + 1) % C.testimonials.length), 6500); };
  $$(".q-dots button", qWrap).forEach((b, i) => b.addEventListener("click", () => showQ(i)));
  showQ(0);

  /* ---------------- Enquiry → WhatsApp ---------------- */
  const qType = $("#q-type");
  qType.innerHTML = P.eventTypes.map(t => `<option value="${t.id}">${t.label}</option>`).join("") + `<option value="tickets">Show tickets / group booking</option><option value="other">Something else</option>`;
  $("#q-date").min = new Date().toISOString().slice(0, 10);
  $("[data-enquiry]").addEventListener("submit", e => {
    e.preventDefault();
    const f = e.target, note = $("[data-form-note]");
    let ok = true;
    ["name", "phone"].forEach(n => { const v = f[n].checkValidity() && f[n].value.trim(); f[n].setAttribute("aria-invalid", !v); if (!v) ok = false; });
    if (!ok) { note.textContent = "Please add your name and a valid phone number."; (f.name.value.trim() ? f.phone : f.name).focus(); return; }
    const typeLabel = qType.options[qType.selectedIndex].text;
    const txt = [`Hi Taste of Hindustan, I'd like to plan an event.`, `• Name: ${f.name.value.trim()}`, `• Phone: ${f.phone.value.trim()}`, `• Occasion: ${typeLabel}`,
      f.date.value ? `• Date: ${f.date.value}` : "", f.guests.value ? `• Guests: ${f.guests.value}` : "", `• City: ${f.city.value}`, f.msg.value.trim() ? `• Notes: ${f.msg.value.trim()}` : ""].filter(Boolean).join("\n");
    window.open(waLink(txt), "_blank", "noopener");
    note.textContent = "Opening WhatsApp with your details. Send the message and we'll take it from there.";
    petalsAt(f.querySelector("button[type=submit]"), 40);
  });

  /* ---------------- Cursor, magnetic buttons ---------------- */
  if (FINE && !RM) {
    const cur = $(".cursor"); let cx = -100, cy = -100, x = -100, y = -100;
    addEventListener("pointermove", e => { cx = e.clientX; cy = e.clientY; cur.classList.add("on"); }, { passive: true });
    document.addEventListener("pointerleave", () => cur.classList.remove("on"));
    document.addEventListener("pointerover", e => cur.classList.toggle("big", !!e.target.closest("a,button,label,select,input,.tilt")));
    (function loop() { x = lerp(x, cx, .22); y = lerp(y, cy, .22); cur.style.transform = `translate(${x}px,${y}px)`; requestAnimationFrame(loop); })();
    $$(".magnetic").forEach(b => {
      b.addEventListener("pointermove", e => { const r = b.getBoundingClientRect(); b.style.translate = `${((e.clientX - r.left) / r.width - .5) * 10}px ${((e.clientY - r.top) / r.height - .5) * 8}px`; });
      b.addEventListener("pointerleave", () => { b.style.translate = ""; });
    });
  }

  /* ---------------- Marigold petals on tap ---------------- */
  const tap = $(".tapfx"), tg = tap.getContext("2d"); let tp = [], tapRun = false;
  const sizeTap = () => { const d = Math.min(devicePixelRatio || 1, 2); tap.width = innerWidth * d; tap.height = innerHeight * d; tg.setTransform(d, 0, 0, d, 0, 0); };
  sizeTap(); addEventListener("resize", sizeTap);
  const COLS = ["#f59e0b", "#f97316", "#fbbf24", "#ea580c", "#d43a45", "#f3cf7a"];
  function petals(x, y, n = 14) {
    if (RM) return;
    for (let i = 0; i < n; i++) { const a = Math.random() * 6.283, s = 2 + Math.random() * 5; tp.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 3, r: 4 + Math.random() * 5, rot: Math.random() * 6, vr: (Math.random() - .5) * .3, c: COLS[(Math.random() * COLS.length) | 0], life: 0 }); }
    if (!tapRun) { tapRun = true; requestAnimationFrame(tapLoop); }
  }
  function petalsAt(el, n) { const r = el.getBoundingClientRect(); petals(r.left + r.width / 2, r.top + r.height / 2, n); }
  function tapLoop() {
    tg.clearRect(0, 0, innerWidth, innerHeight);
    tp = tp.filter(p => p.life < 90);
    tp.forEach(p => {
      p.life++; p.vy += .16; p.vx *= .985; p.x += p.vx + Math.sin(p.life / 9) * .4; p.y += p.vy; p.rot += p.vr;
      tg.save(); tg.globalAlpha = 1 - p.life / 90; tg.translate(p.x, p.y); tg.rotate(p.rot); tg.fillStyle = p.c;
      tg.beginPath(); tg.ellipse(0, 0, p.r, p.r * .55, 0, 0, 6.283); tg.fill(); tg.restore();
    });
    if (tp.length) requestAnimationFrame(tapLoop); else { tapRun = false; tg.clearRect(0, 0, innerWidth, innerHeight); }
  }
  addEventListener("pointerdown", e => {
    if (e.pointerType === "mouse") return;
    if (e.target.closest("input,select,textarea,.receipt,.cord")) return;
    petals(e.clientX, e.clientY, 10);
  }, { passive: true });
  $$(".scene").forEach(s => s.addEventListener("pointerdown", e => { if (e.pointerType === "mouse" && !e.target.closest("button,a,form,.glass")) petals(e.clientX, e.clientY, 12); }));

  /* ---------------- Misc ---------------- */
  $("[data-year]").textContent = new Date().getFullYear();
  if (C.brand.phone) $("[data-ftr-phone]").innerHTML = `<a href="tel:${C.brand.phone.replace(/\s/g, "")}">${C.brand.phone}</a>`;

  observeReveals();
  requestAnimationFrame(frame);
})();
