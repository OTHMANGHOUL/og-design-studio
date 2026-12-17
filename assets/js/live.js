// O.G Design: the live layer (interactive background, cursor, counters, parallax, reveals).
(() => {
  "use strict";
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(pointer: fine)").matches;
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* ---------- interactive blueprint background ---------- */
  const cv = document.getElementById("bg");
  const ctx = cv.getContext("2d");
  let W = 0, H = 0, dpr = 1, dots = [], t0 = performance.now();
  const mouse = { x: -9999, y: -9999, tx: -9999, ty: -9999, active: false };
  const GAP = 34;
  function size() {
    dpr = Math.min(2, window.devicePixelRatio || 1);
    W = innerWidth; H = innerHeight;
    cv.width = W * dpr; cv.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    dots = [];
    for (let y = GAP / 2; y < H + GAP; y += GAP)
      for (let x = GAP / 2; x < W + GAP; x += GAP) dots.push({ x, y, ox: x, oy: y });
  }
  function frame(now) {
    const t = (now - t0) / 1000;
    // ease the pointer; drift on its own when idle or on touch screens
    if (!mouse.active) { mouse.tx = W * (0.5 + 0.32 * Math.sin(t * 0.23)); mouse.ty = H * (0.5 + 0.28 * Math.cos(t * 0.31)); }
    mouse.x += (mouse.tx - mouse.x) * 0.08; mouse.y += (mouse.ty - mouse.y) * 0.08;
    ctx.clearRect(0, 0, W, H);
    const R = 190, scrollShift = (scrollY * 0.15) % GAP;
    ctx.fillStyle = "#000";
    const near = [];
    for (const d of dots) {
      const oy = d.oy - scrollShift;
      const dx = d.ox - mouse.x, dy = oy - mouse.y, dist = Math.hypot(dx, dy);
      const f = Math.max(0, 1 - dist / R);
      const wave = Math.sin(d.ox * 0.012 + t * 1.2) * Math.cos(oy * 0.012 - t) * 1.6;
      const x = d.ox + (dx / (dist || 1)) * f * 22, y = oy + (dy / (dist || 1)) * f * 22 + wave;
      const r = 0.7 + f * 2.2;
      ctx.globalAlpha = 0.10 + f * 0.55;
      ctx.beginPath(); ctx.arc(x, y, r, 0, 6.283); ctx.fill();
      if (f > 0.35) near.push([x, y, f]);
    }
    // connect nearby points into thin "plan" lines around the pointer
    ctx.strokeStyle = "#000"; ctx.lineWidth = 0.6;
    for (let i = 0; i < near.length; i++) for (let j = i + 1; j < near.length; j++) {
      const a = near[i], b = near[j];
      if (Math.abs(a[0] - b[0]) < GAP * 1.2 && Math.abs(a[1] - b[1]) < GAP * 1.2 && (Math.abs(a[0] - b[0]) < 4 || Math.abs(a[1] - b[1]) < 4 || (i + j) % 7 === 0)) {
        ctx.globalAlpha = Math.min(a[2], b[2]) * 0.45;
        ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
      }
    }
    ctx.globalAlpha = 1;
    if (!document.hidden) raf = requestAnimationFrame(frame);
  }
  let raf;
  if (!reduce) {
    size(); addEventListener("resize", size);
    raf = requestAnimationFrame(frame);
    document.addEventListener("visibilitychange", () => { if (!document.hidden) { cancelAnimationFrame(raf); raf = requestAnimationFrame(frame); } });
  }
  addEventListener("pointermove", (e) => { if (e.pointerType === "mouse") { mouse.active = true; mouse.tx = e.clientX; mouse.ty = e.clientY; } }, { passive: true });
  document.addEventListener("pointerleave", () => (mouse.active = false));

  /* ---------- cursor + magnetic buttons ---------- */
  const cur = document.querySelector(".cursor");
  if (fine && !reduce && window.gsap) {
    const xTo = gsap.quickTo(cur, "x", { duration: .35, ease: "power3" }), yTo = gsap.quickTo(cur, "y", { duration: .35, ease: "power3" });
    addEventListener("pointermove", (e) => { cur.classList.add("on"); xTo(e.clientX); yTo(e.clientY); }, { passive: true });
    document.addEventListener("pointerover", (e) => { cur.classList.toggle("big", !!e.target.closest(".card, .space, .gallery button, .field-grid button, .concept, .style-card")); });
    const magnet = () => $$(".btn, .nav-cta, .wa-float, .socials a").forEach((el) => {
      if (el.dataset.mag) return; el.dataset.mag = 1;
      el.addEventListener("pointermove", (e) => { const r = el.getBoundingClientRect(); gsap.to(el, { x: (e.clientX - r.left - r.width / 2) * .25, y: (e.clientY - r.top - r.height / 2) * .35, duration: .4, ease: "power3.out" }); });
      el.addEventListener("pointerleave", () => gsap.to(el, { x: 0, y: 0, duration: .6, ease: "elastic.out(1,.4)" }));
    });
    magnet(); new MutationObserver(magnet).observe(document.getElementById("main"), { childList: true, subtree: true });
  }

  /* ---------- counters ---------- */
  const nf = new Intl.NumberFormat("en");
  const countIO = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return; countIO.unobserve(e.target);
    const el = e.target, to = +el.dataset.countTo;
    if (reduce || !window.gsap) { el.textContent = nf.format(to); return; }
    const o = { v: 0 }; gsap.to(o, { v: to, duration: 2.2, ease: "power3.out", onUpdate: () => (el.textContent = nf.format(Math.round(o.v))) });
  }), { threshold: .4 });
  $$("[data-count-to]").forEach((el) => countIO.observe(el));

  /* ---------- videos: play only when visible ---------- */
  const vidIO = new IntersectionObserver((es) => es.forEach((e) => {
    const v = e.target;
    if (reduce) { v.pause(); return; }
    e.isIntersecting ? v.play().catch(() => {}) : v.pause();
  }), { threshold: .15 });
  $$("video").forEach((v) => { v.removeAttribute("autoplay"); v.pause(); vidIO.observe(v); });

  /* ---------- scroll parallax (hero, spaces, teaser videos) ---------- */
  if (!reduce && window.gsap) {
    let ticking = false;
    const run = () => {
      ticking = false;
      const y = scrollY;
      const hero = document.querySelector('[data-view="home"]:not([hidden]) .hero-media img');
      if (hero && y < innerHeight * 1.2) hero.style.transform = `translate3d(0, ${y * 0.25}px, 0) scale(1.08)`;
      $$('.view:not([hidden]) .site-teaser-media video, .view:not([hidden]) .space img').forEach((el) => {
        const r = el.parentElement.getBoundingClientRect();
        if (r.bottom < 0 || r.top > innerHeight) return;
        const p = (r.top + r.height / 2 - innerHeight / 2) / innerHeight;
        el.style.translate = `0 ${p * -40}px`;
      });
    };
    addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(run); } }, { passive: true });
  }

  /* ---------- per-view hook from the router ---------- */
  window.Live = {
    onView(view) {
      if (reduce || !window.gsap) return;
      // page headline rises in
      const h = document.querySelector(`[data-view="${view}"] .page-head h1, [data-view="${view}"] .project-head h1, [data-view="${view}"] .consult-intro h1, [data-view="${view}"] .thanks h1`);
      if (h) gsap.fromTo(h, { yPercent: 60, opacity: 0, clipPath: "inset(0 0 100% 0)" }, { yPercent: 0, opacity: 1, clipPath: "inset(0 0 0% 0)", duration: 1, ease: "expo.out", delay: .25 });
      $$(`[data-view="${view}"] [data-count-to]`).forEach((el) => countIO.observe(el));
    }
  };
})();
