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
  const coarse = matchMedia("(pointer: coarse)").matches;
  const GAP = coarse ? 42 : 34; // fewer points on phones
  function size() {
    dpr = Math.min(2, window.devicePixelRatio || 1);
    W = innerWidth; H = innerHeight;
    cv.width = W * dpr; cv.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    dots = [];
    for (let y = GAP / 2; y < H + GAP; y += GAP)
      for (let x = GAP / 2; x < W + GAP; x += GAP) dots.push({ x, y, ox: x, oy: y });
  }
  let last = 0;
  function frame(now) {
    // phones: ~30fps is plenty for a background and saves battery and scroll smoothness
    if (coarse && now - last < 32) { raf = requestAnimationFrame(frame); return; }
    last = now;
    const t = (now - t0) / 1000;
    // ease the pointer; drift on its own when idle or on touch screens
    if (!mouse.active) { mouse.tx = W * (0.5 + 0.32 * Math.sin(t * 0.23)); mouse.ty = H * (0.5 + 0.28 * Math.cos(t * 0.31)); }
    mouse.x += (mouse.tx - mouse.x) * 0.08; mouse.y += (mouse.ty - mouse.y) * 0.08;
    ctx.clearRect(0, 0, W, H);
    const R = 190, scrollShift = (scrollY * 0.15) % GAP;
    ctx.fillStyle = dotColor;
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
    ctx.strokeStyle = dotColor; ctx.lineWidth = 0.6;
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
  let raf, dotColor = "#000";
  const readColor = () => { dotColor = getComputedStyle(document.documentElement).getPropertyValue("--ink").trim() || "#000"; };
  readColor();
  new MutationObserver(readColor).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  if (!reduce) {
    size(); addEventListener("resize", size);
    raf = requestAnimationFrame(frame);
    document.addEventListener("visibilitychange", () => { if (!document.hidden) { cancelAnimationFrame(raf); raf = requestAnimationFrame(frame); } });
  }
  addEventListener("pointermove", (e) => { if (e.pointerType === "mouse") { mouse.active = true; mouse.tx = e.clientX; mouse.ty = e.clientY; } }, { passive: true });
  document.addEventListener("pointerleave", () => (mouse.active = false));

  /* ---------- cursor + magnifying lens + magnetic buttons ---------- */
  const cur = document.querySelector(".cursor");
  if (fine && !reduce && window.gsap) {
    const xTo = gsap.quickTo(cur, "x", { duration: .35, ease: "power3" }), yTo = gsap.quickTo(cur, "y", { duration: .35, ease: "power3" });
    // round magnifier that follows the pointer over photos, designs and videos
    const lens = document.createElement("div"); lens.className = "lens"; lens.setAttribute("aria-hidden", "true");
    const lin = document.createElement("div"); lin.className = "lens-in"; lens.appendChild(lin);
    const lc = document.createElement("canvas"); lin.appendChild(lc); document.body.appendChild(lens);
    const lx = lc.getContext("2d");
    const SIZE = 210, ZOOM = 2.4;
    const ldpr = Math.min(2, window.devicePixelRatio || 1);
    lc.width = lc.height = SIZE * ldpr;
    const MEDIA = ".card, .space, .gallery button, .field-grid button, .concept, .style-card, .reels figure, .site-teaser-media video, .lightbox img, .summary img";
    let target = null, px = 0, py = 0, lensRaf = 0;
    const lxTo = gsap.quickTo(lens, "x", { duration: .18, ease: "power3" }), lyTo = gsap.quickTo(lens, "y", { duration: .18, ease: "power3" });
    const mediaOf = (el) => (el.matches("img, video") ? el : el.querySelector("video, img.loaded, img"));
    function drawLens() {
      lensRaf = 0;
      if (!target) return;
      const m = target, r = m.getBoundingClientRect();
      const nw = m.videoWidth || m.naturalWidth, nh = m.videoHeight || m.naturalHeight;
      if (!nw || !nh || !r.width) { lensRaf = requestAnimationFrame(drawLens); return; }
      // map the pointer from the displayed box to the source pixels (object-fit: cover or contain)
      const fit = getComputedStyle(m).objectFit;
      const s = fit === "contain" ? Math.min(r.width / nw, r.height / nh) : Math.max(r.width / nw, r.height / nh);
      const dw = nw * s, dh = nh * s, ox = (r.width - dw) / 2, oy = (r.height - dh) / 2;
      const sx = (px - r.left - ox) / s, sy = (py - r.top - oy) / s;
      const span = SIZE / (s * ZOOM);
      lx.setTransform(ldpr, 0, 0, ldpr, 0, 0);
      lx.fillStyle = "#111"; lx.fillRect(0, 0, SIZE, SIZE);
      try { lx.drawImage(m, sx - span / 2, sy - span / 2, span, span, 0, 0, SIZE, SIZE); } catch (_) {}
      if (m.tagName === "VIDEO" && !m.paused) lensRaf = requestAnimationFrame(drawLens);
    }
    const queue = () => { if (!lensRaf) lensRaf = requestAnimationFrame(drawLens); };
    const hideLens = () => { target = null; lens.classList.remove("on"); cur.classList.remove("lensing"); };
    const update = (el) => {
      const host = el && el.closest?.(MEDIA);
      const m = host && mediaOf(host);
      if (m) {
        if (target !== m) { target = m; gsap.set(lens, { x: px, y: py }); }
        lxTo(px); lyTo(py);
        lens.classList.add("on"); cur.classList.add("lensing");
        queue();
      } else if (target) hideLens();
    };
    addEventListener("pointermove", (e) => {
      cur.classList.add("on"); xTo(e.clientX); yTo(e.clientY);
      px = e.clientX; py = e.clientY;
      update(e.target);
    }, { passive: true });
    // content moves under a still pointer while scrolling: look again
    addEventListener("scroll", () => { if (cur.classList.contains("on")) update(document.elementFromPoint(px, py)); }, { passive: true });
    window.__hideLens = hideLens;
    document.addEventListener("pointerleave", () => { target = null; lens.classList.remove("on"); cur.classList.remove("lensing", "on"); });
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
    if (!window.gsap) { el.textContent = nf.format(to); return; }
    // counting numbers are not a motion trigger, so they run with reduced motion too (just shorter)
    const o = { v: 0 }; gsap.to(o, { v: to, duration: reduce ? 1.2 : 2.2, ease: "power3.out", onUpdate: () => (el.textContent = nf.format(Math.round(o.v))) });
  }), { threshold: .25 });
  $$("[data-count-to]").forEach((el) => countIO.observe(el));

  /* ---------- videos: play only when visible ---------- */
  // muted footage plays when visible; if the phone blocks autoplay (low power mode), show a play button
  const box = (v) => v.closest(".vplay");
  const sync = (v) => { const b = box(v); if (b) b.classList.toggle("is-paused", v.paused); };
  const vidIO = new IntersectionObserver((es) => es.forEach((e) => {
    const v = e.target;
    if (!e.isIntersecting) { v.pause(); return; }
    if (v.dataset.userPaused) return;
    v.muted = true;
    v.play().catch(() => sync(v));
  }), { threshold: .2 });
  $$("video").forEach((v) => {
    v.removeAttribute("autoplay"); v.muted = true; v.pause(); vidIO.observe(v);
    ["play", "pause", "playing"].forEach((ev) => v.addEventListener(ev, () => sync(v)));
    const b = box(v);
    b?.querySelector(".vbtn")?.addEventListener("click", () => {
      if (v.paused) { delete v.dataset.userPaused; v.play().catch(() => {}); }
      else { v.dataset.userPaused = "1"; v.pause(); }
    });
  });

  /* ---------- scroll parallax (hero, spaces, teaser videos) ---------- */
  if (!reduce && window.gsap) {
    let ticking = false;
    const run = () => {
      ticking = false;
      const y = scrollY;
      const hero = document.querySelector('[data-view="home"]:not([hidden]) .hero-slides');
      if (hero && y < innerHeight * 1.2) hero.style.transform = `translate3d(0, ${y * 0.25}px, 0)`;
      $$('.view:not([hidden]) .space img').forEach((el) => {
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
      window.__hideLens?.();
      if (!window.gsap) return;
      $$(`[data-view="${view}"] [data-count-to]`).forEach((el) => countIO.observe(el));
      const h = document.querySelector(`[data-view="${view}"] .page-head h1, [data-view="${view}"] .project-head h1, [data-view="${view}"] .consult-intro h1, [data-view="${view}"] .thanks h1`);
      if (h && reduce) { gsap.fromTo(h, { opacity: 0 }, { opacity: 1, duration: .5, delay: .1 }); return; }
      // page headline rises in
      if (h) gsap.fromTo(h, { yPercent: 60, opacity: 0, clipPath: "inset(0 0 100% 0)" }, { yPercent: 0, opacity: 1, clipPath: "inset(0 0 0% 0)", duration: 1, ease: "expo.out", delay: .25 });
    }
  };
})();
