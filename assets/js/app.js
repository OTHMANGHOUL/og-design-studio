(() => {
  "use strict";
  const C = window.OG_CONFIG, P = window.PROJECTS || [], B = window.BRIEF;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hasGsap = () => !!window.gsap && !reduce;
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ---------------- language helpers ---------------- */
  const EN = window.LANG === "en";
  const T = (ar, en) => (EN ? en : ar);
  const LOCALE = EN ? "en" : "ar";
  const RTL = !EN;
  // values sent to the studio stay Arabic; DICT maps them to English for display
  const DICT = {};
  const opt = (ar, en) => { if (en) DICT[ar] = en; return [ar, T(ar, en)]; };
  const lab = (v) => (EN && DICT[v]) || v;
  B.spaceTypes.forEach(([a, , e]) => (DICT[a] = e));
  B.rooms.forEach(([a, , e]) => (DICT[a] = e));
  B.stages.forEach(([a, e]) => (DICT[a] = e));
  B.countries.forEach(([a, e]) => (DICT[a] = e));
  B.services.forEach(([, a, , e]) => (DICT[a] = e));
  B.scopes.forEach(([, a, e]) => (DICT[a] = e));
  B.styles.forEach((s) => (DICT[s.ar] = s.en));
  B.palettes.forEach((p) => (DICT[p.ar] = p.en));

  const CAT = EN
    ? { villa: "Villas", residential: "Apartments & homes", commercial: "Shops", medical: "Clinics" }
    : { villa: "فلل", residential: "شقق ومنازل", commercial: "محلات تجارية", medical: "عيادات" };
  const pname = (p) => T(p.ar, p.en);
  const waLink = (text) => `https://wa.me/${C.whatsapp}${text ? "?text=" + encodeURIComponent(text) : ""}`;

  /* ---------------- static bits ---------------- */
  $("#year").textContent = new Date().getFullYear();
  $$("[data-count]").forEach((e) => (e.textContent = new Intl.NumberFormat(LOCALE).format(P.length)));
  $$("[data-price]").forEach((e) => (e.textContent = C.consultPriceUSD));
  $$("[data-wa]").forEach((a) => (a.href = waLink(a.dataset.waMsg ? T(a.dataset.waMsg, a.dataset.waMsgEn || a.dataset.waMsg) : T("مرحبًا O.G Design، أود الاستفسار عن مشروع.", "Hello O.G Design, I’d like to ask about a project."))));
  $$("[data-wa-num]").forEach((e) => (e.textContent = C.whatsappDisplay));
  $$("[data-mail]").forEach((a) => (a.href = "mailto:" + C.email));
  $$("[data-mail-text]").forEach((el) => (el.textContent = C.email));
  $("#app-share-wa") && ($("#app-share-wa").href = `https://wa.me/?text=${encodeURIComponent(T("حمّل تطبيق O.G Design Studio على هاتفك: ", "Get the O.G Design Studio app on your phone: ") + "https://othmanghoul.github.io/og-design-studio/" + (EN ? "?lang=en" : "") + "#/app")}`);

  const ICONS = {
    instagram: '<rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="17.3" cy="6.7" r="1.2" fill="currentColor"/>',
    facebook: '<path fill="currentColor" d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4a21 21 0 0 0-2.4-.1c-2.3 0-3.9 1.4-3.9 4v2.2H7.7v3h2.6V21h3.2Z"/>',
    tiktok: '<path fill="currentColor" d="M16.6 3c.3 2.2 1.6 3.6 3.9 3.8v2.6a6.9 6.9 0 0 1-3.8-1.2v5.6c0 6.9-7.5 9-10.5 4.1-1.9-3.2-.7-8.7 5.5-8.9v2.8c-.5.1-1 .2-1.4.4-1.4.5-2.2 1.4-2 3 .4 3.1 6.1 4 5.7-2V3h2.6Z"/>',
    behance: '<path fill="currentColor" d="M8.3 11.4c1-.5 1.6-1.2 1.6-2.4C9.9 6.8 8.3 6 6.3 6H2v12h4.5c2.1 0 4-1 4-3.4 0-1.5-.7-2.6-2.2-3.2ZM4.6 8h1.6c.8 0 1.4.3 1.4 1.1 0 .8-.6 1.1-1.3 1.1H4.6V8Zm1.8 8H4.6v-3.3h1.9c1 0 1.6.4 1.6 1.7 0 1.2-.8 1.6-1.7 1.6ZM20 9H15V7.6h5V9Zm1.3 5.6c-.4 1.9-2 3.4-4.4 3.4-2.6 0-4.4-1.8-4.4-4.6 0-2.7 1.7-4.6 4.4-4.6 2.7 0 4.5 1.9 4.4 5.2h-6.3c0 1.6.8 2.4 2 2.4.9 0 1.5-.5 1.7-1.1l2.6-.7Zm-6.3-1.9H19c0-1.1-.7-1.8-1.8-1.8-1.2 0-1.9.7-2.2 1.8Z"/>',
    linkedin: '<path fill="currentColor" d="M6.9 8.8H3.6V20h3.3V8.8ZM5.3 3.5a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0-3.8ZM20.4 13.6c0-3-.7-5.1-4.1-5.1a3.6 3.6 0 0 0-3.2 1.8V8.8H9.9V20h3.3v-5.5c0-1.5.3-2.9 2.1-2.9s1.8 1.7 1.8 3V20h3.3v-6.4Z"/>'
  };
  const SOC_NAMES = { instagram: "Instagram", facebook: "Facebook", tiktok: "TikTok", behance: "Behance", linkedin: "LinkedIn" };
  $("#socials").innerHTML = Object.entries(C.socials).map(([k, url]) =>
    `<li><a href="${url}" target="_blank" rel="noopener" aria-label="${SOC_NAMES[k]}"><svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[k]}</svg></a></li>`).join("");

  /* ---------------- CEO photo fallback ---------------- */
  const ceoImg = $("#ceo-img");
  const markPhoto = () => ceoImg.closest(".ceo-photo").classList.add("has-photo");
  if (ceoImg.complete && ceoImg.naturalWidth) markPhoto();
  ceoImg.addEventListener("load", markPhoto);
  ceoImg.addEventListener("error", () => (ceoImg.hidden = true));

  /* ---------------- portfolio ---------------- */
  const card = (p, lazy = true) => `
    <a class="card" href="#/work/${p.id}" data-cat="${p.cat}">
      <img src="${p.thumb}" alt="${esc(pname(p))}" width="900" height="${Math.round(900 * p.ratio)}" ${lazy ? 'loading="lazy"' : ""} decoding="async">
      <span class="cap"><strong>${esc(pname(p))}</strong><small>${CAT[p.cat]}</small></span>
    </a>`;
  const FEATURED = [16, 14, 20];
  $("#featured").innerHTML = FEATURED.map((id) => P.find((p) => p.id === id)).filter(Boolean).map((p) => card(p)).join("");
  $("#grid").innerHTML = P.map((p) => card(p)).join("");

  const applyFilter = (f) => {
    $$(".chip").forEach((c) => { const on = c.dataset.filter === f; c.classList.toggle("is-on", on); c.setAttribute("aria-pressed", on); });
    const cards = $$("#grid .card");
    cards.forEach((c) => (c.hidden = !(f === "all" || c.dataset.cat === f)));
    if (hasGsap()) gsap.fromTo(cards.filter((c) => !c.hidden), { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: .45, stagger: .035, ease: "power2.out" });
  };
  $$(".chip").forEach((c) => c.addEventListener("click", () => {
    const f = c.dataset.filter;
    history.replaceState(null, "", f === "all" ? "#/work" : `#/work?f=${f}`);
    applyFilter(f);
  }));

  /* ---------------- latest project feature ---------------- */
  (() => {
    const p = P.find((x) => x.id === 30), box = $("#latest");
    if (!p || !box) return;
    const n = new Intl.NumberFormat(LOCALE).format(p.images.length);
    $("#latest-count").textContent = n;
    const thumbs = [4, 11, 13, 23];
    $("#latest-thumbs").innerHTML = thumbs.map((k) => `<a href="#/work/30" tabindex="-1" aria-hidden="true"><img src="${p.images[k]}" alt="" loading="lazy" decoding="async" width="300" height="400"></a>`).join("");
    const frames = $$(".latest-media img");
    let f = 0, timer = null;
    const tick = () => { frames[f].classList.remove("on"); f = (f + 1) % frames.length; frames[f].classList.add("on"); };
    const io = new IntersectionObserver(([e]) => {
      clearInterval(timer);
      if (e.isIntersecting) timer = setInterval(tick, reduce ? 6000 : 4200);
    }, { threshold: .25 });
    io.observe(box);
  })();

  /* ---------------- project page + lightbox ---------------- */
  let lbList = [], lbIdx = 0, lbReturn = null;
  const STATUS = {
    built: T("مشروع منفذ", "Built"), construction: T("قيد التنفيذ", "Under construction"),
    design: T("تصميم معتمد", "Approved design"), concept: T("دراسة تصميمية", "Design study")
  };
  const tx = (v) => (v && typeof v === "object" ? T(v.ar || "", v.en || v.ar || "") : v || "");
  const GALLERY_FIRST = 12;
  const renderProject = (id) => {
    const i = P.findIndex((p) => p.id === id);
    if (i < 0) return false;
    const p = P[i], prev = P[(i - 1 + P.length) % P.length], next = P[(i + 1) % P.length];
    const other = EN ? p.ar : p.en;
    const info = p.info || {};
    const facts = [
      [T("التصنيف", "Category"), CAT[p.cat]],
      [T("الموقع", "Location"), tx(info.location)],
      [T("المساحة", "Area"), info.area ? `${info.area} ${T("م²", "m²")}` : ""],
      [T("السنة", "Year"), info.year || ""],
      [T("الأسلوب", "Style"), tx(info.style)],
      [T("نطاق العمل", "Scope"), tx(info.scope)],
      [T("حالة المشروع", "Status"), STATUS[info.status] || ""],
      [T("الخامات", "Materials"), tx(info.materials)]
    ].filter(([, v]) => v);
    const story = [[T("قصة المشروع", "The story"), tx(info.story)], [T("التحدي التصميمي", "The design challenge"), tx(info.challenge)], [T("الحل", "Our answer"), tx(info.solution)]].filter(([, v]) => v);
    const imgs = p.images.map((src, k) => `<button type="button" data-k="${k}"${k >= GALLERY_FIRST ? " hidden" : ""} aria-label="${T("تكبير الصورة", "Enlarge image")} ${k + 1}"><img src="${src}" alt="${esc(pname(p))} – ${T("لقطة", "view")} ${k + 1}" width="1800" height="${Math.round(1800 * p.ratio)}" ${k ? 'loading="lazy"' : 'fetchpriority="high"'} decoding="async"></button>`).join("");
    const similar = P.filter((x) => x.cat === p.cat && x.id !== p.id).slice(0, 3);
    $("#project").innerHTML = `
      <div class="project-head">
        <div><h1>${esc(pname(p))}</h1><p class="en" lang="${EN ? "ar" : "en"}" translate="no">${esc(other)}</p></div>
        <div class="project-meta">
          <span class="chip is-on" aria-hidden="true">${CAT[p.cat]}</span>
          <a class="btn btn-solid" href="#/start">${T("صمّم مشروعًا مشابهًا", "Design something similar")}</a>
        </div>
      </div>
      ${facts.length > 1 || story.length ? `<div class="case">
        <dl class="case-facts">${facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>
        ${story.length ? `<div class="case-story">${story.map(([k, v]) => `<h2>${k}</h2><p>${esc(v)}</p>`).join("")}</div>` : ""}
      </div>` : ""}
      <div class="gallery">${imgs}</div>
      ${p.images.length > GALLERY_FIRST ? `<p class="gallery-more"><button type="button" class="btn btn-line" id="gallery-all">${T("عرض كل الصور", "Show all images")} (${p.images.length})</button></p>` : ""}
      ${p.behance ? `<p class="gallery-more"><a class="link" href="${p.behance}" target="_blank" rel="noopener">${T("المشروع أيضًا على Behance", "Also on Behance")}</a></p>` : ""}
      ${similar.length ? `<section class="similar"><h2>${T("مشاريع مشابهة", "Similar projects")}</h2><div class="similar-grid">${similar.map((x) => `<a class="card" href="#/work/${x.id}"><img src="${x.thumb}" alt="${esc(pname(x))}" width="900" height="1200" loading="lazy" decoding="async"><span class="cap"><strong>${esc(pname(x))}</strong><small>${CAT[x.cat]}</small></span></a>`).join("")}</div></section>` : ""}
      <nav class="project-nav" aria-label="${T("مشاريع أخرى", "More projects")}">
        <a href="#/work/${prev.id}"><small>${T("المشروع السابق", "Previous project")}</small><strong>${esc(pname(prev))}</strong></a>
        <a href="#/work/${next.id}"><small>${T("المشروع التالي", "Next project")}</small><strong>${esc(pname(next))}</strong></a>
      </nav>`;
    lbList = p.images;
    $$(".gallery button").forEach((b) => b.addEventListener("click", () => openLb(+b.dataset.k, b)));
    $("#gallery-all")?.addEventListener("click", (e) => { $$(".gallery button[hidden]").forEach((b) => (b.hidden = false)); e.currentTarget.parentElement.remove(); });
    document.title = `${pname(p)} — O.G Design Studio`;
    return true;
  };
  const lb = $("#lightbox"), lbImg = $("#lb-img");
  const showLb = () => { lbImg.src = lbList[lbIdx]; lbImg.alt = T(`صورة ${lbIdx + 1} من ${lbList.length}`, `Image ${lbIdx + 1} of ${lbList.length}`); };
  const openLb = (k, from) => { lbIdx = k; lbReturn = from; showLb(); lb.hidden = false; document.body.style.overflow = "hidden"; $(".lb-close").focus(); };
  const closeLb = () => { lb.hidden = true; document.body.style.overflow = ""; lbReturn?.focus(); };
  const stepLb = (d) => { lbIdx = (lbIdx + d + lbList.length) % lbList.length; showLb(); };
  $(".lb-close").addEventListener("click", closeLb);
  // "prev" sits on the start side: right in Arabic, left in English
  $(".lb-prev").addEventListener("click", () => stepLb(RTL ? 1 : -1));
  $(".lb-next").addEventListener("click", () => stepLb(RTL ? -1 : 1));
  lb.addEventListener("click", (e) => { if (e.target === lb) closeLb(); });
  document.addEventListener("keydown", (e) => {
    if (lb.hidden) return;
    if (e.key === "Escape") closeLb();
    if (e.key === "ArrowLeft") stepLb(RTL ? 1 : -1);
    if (e.key === "ArrowRight") stepLb(RTL ? -1 : 1);
  });

  /* ---------------- spaces, chip counts, field gallery ---------------- */
  const SPACES = [
    { cat: "residential", title: T("شقق ومنازل", "Apartments & homes"), note: T("أكثر من 245 شقة سكنية", "245+ apartments"), cover: 3 },
    { cat: "villa", title: T("فلل", "Villas"), note: T("49 فيلا سكنية", "49 villas"), cover: 16 },
    { cat: "commercial", title: T("محلات تجارية", "Shops"), note: T("39 محلًا تجاريًا", "39 shops"), cover: 20 },
    { cat: "medical", title: T("عيادات", "Clinics"), note: T("عيادات ومراكز طبية", "Clinics & medical centres"), cover: 1 }
  ];
  $("#spaces").innerHTML = SPACES.map((s) => {
    const p = P.find((x) => x.id === s.cover) || P.find((x) => x.cat === s.cat);
    return `<a class="space" href="#/work?f=${s.cat}"><img src="${p ? p.thumb : ""}" alt="" width="900" height="1200" loading="lazy" decoding="async"><span class="sp"><strong>${s.title}</strong><small>${s.note}</small></span></a>`;
  }).join("");
  $$(".chip[data-filter]").forEach((c) => {
    const f = c.dataset.filter, n = f === "all" ? P.length : P.filter((p) => p.cat === f).length;
    c.insertAdjacentHTML("beforeend", `<span class="n" aria-hidden="true">${n}</span>`);
  });
  const FIELD = Array.from({ length: 18 }, (_, i) => `assets/field/${String(i + 1).padStart(2, "0")}.webp`);
  $("#field-grid").innerHTML = FIELD.map((src, k) => `<button type="button" data-k="${k}" aria-label="${T("تكبير صورة الموقع", "Enlarge site photo")} ${k + 1}"><img src="${src}" alt="${T("لقطة من الإشراف الميداني", "Site supervision photo")} ${k + 1}" width="900" height="1600" loading="lazy" decoding="async"></button>`).join("");
  $$("#field-grid button").forEach((b) => b.addEventListener("click", () => { lbList = FIELD; openLb(+b.dataset.k, b); }));

  /* ---------------- hero slideshow: our strongest designs ---------------- */
  const Hero = (() => {
    // the latest project (Ali Bani Jaber) alternating with minimalist redesigns of our own spaces
    const proj = (id) => P.find((x) => x.id === id);
    const latest = (k, pos = "50% 58%") => { const p = proj(30); return p && { src: p.images[k], name: pname(p), href: "#/work/30", pos }; };
    const redesign = (id) => { const p = proj(id); return p && { src: `assets/hero/re_${String(id).padStart(2, "0")}.webp`, name: pname(p), href: `#/work/${id}` }; };
    const items = [latest(0), redesign(14), latest(1, "50% 62%"), redesign(3), latest(6, "50% 66%"), redesign(2), latest(2, "50% 55%")].filter(Boolean);
    const box = $("#hero-slides"), bars = $("#hero-bars");
    if (!box || items.length < 2) return { start() {}, stop() {} };
    const HOLD = 5.5; // seconds per design
    const nn = (n) => String(n).padStart(2, "0");
    // the first slide is already in the HTML for a fast first paint; build the rest
    const slides = [box.firstElementChild];
    items.slice(1).forEach((p) => {
      const d = document.createElement("div"); d.className = "hero-slide";
      d.innerHTML = `<img alt="" decoding="async">`;
      d.firstChild.dataset.later = p.src;
      if (p.pos) d.firstChild.style.objectPosition = p.pos;
      box.appendChild(d); slides.push(d);
    });
    bars.innerHTML = items.map((p) => `<button type="button" aria-label="${esc(p.name)}"><b></b></button>`).join("");
    const fills = $$("b", bars);
    const load = (i) => {
      const img = $("img", slides[i]);
      if (img.dataset.later) { img.src = img.dataset.later; img.dataset.later = ""; }
      return img.decode().catch(() => {});
    };
    const setMeta = (i) => {
      const p = items[i];
      $("#hero-count").textContent = `${nn(i + 1)} / ${nn(items.length)}`;
      $("#hero-name").textContent = p.name;
      $("#hero-proj").href = p.href;
    };
    // read how bright the image is behind the headline and behind the header, then pick dark or light text
    const heroEl = box.closest(".hero"), cvs = document.createElement("canvas"), ctx = cvs.getContext("2d", { willReadFrequently: true });
    const tone = (i) => {
      const img = $("img", slides[i]);
      if (!img.complete || !img.naturalWidth) { img.addEventListener("load", () => i === cur && tone(i), { once: true }); return; }
      const hr = heroEl.getBoundingClientRect(); if (!hr.width) return;
      const W = 96, k = W / hr.width, H = Math.max(1, Math.round(hr.height * k));
      cvs.width = W; cvs.height = H;
      const sc = Math.max(hr.width / img.naturalWidth, hr.height / img.naturalHeight), dw = img.naturalWidth * sc, dh = img.naturalHeight * sc;
      const [px, py] = (getComputedStyle(img).objectPosition || "50% 50%").split(" ").map((v) => parseFloat(v) / 100);
      try { ctx.drawImage(img, (hr.width - dw) * (px || .5) * k, (hr.height - dh) * (isNaN(py) ? .5 : py) * k, dw * k, dh * k); } catch { return; }
      const lum = (r) => {
        const x = Math.max(0, Math.floor((r.left - hr.left) * k)), y = Math.max(0, Math.floor((r.top - hr.top) * k));
        const w = Math.max(1, Math.min(W - x, Math.ceil(r.width * k))), h = Math.max(1, Math.min(H - y, Math.ceil(r.height * k)));
        let d; try { d = ctx.getImageData(x, y, w, h).data; } catch { return 0; }
        const v = []; for (let n = 0; n < d.length; n += 4) v.push((0.2126 * d[n] + 0.7152 * d[n + 1] + 0.0722 * d[n + 2]) / 255);
        v.sort((a, b) => a - b);
        return { mean: v.reduce((a, b) => a + b, 0) / v.length, low: v[Math.floor(v.length * .15)] };
      };
      // dark text only when the whole area behind the copy is light; busy or mixed images keep white text
      const c = lum($(".hero-copy", heroEl).getBoundingClientRect());
      heroEl.classList.toggle("is-light", c.mean > .55 && c.low > .42);
      const h = lum({ left: hr.left, top: hr.top, width: hr.width, height: 90 });
      document.documentElement.classList.toggle("hdr-light", h.mean > .58 && h.low > .42);
    };
    addEventListener("resize", () => tone(cur));

    let cur = 0, timer = null, running = false, busy = false, drift = null, fillTw = null, queued = null;
    setMeta(0); tone(0);

    const kenBurns = (i) => {
      drift?.kill();
      const img = $("img", slides[i]);
      const dx = (i % 2 ? 1 : -1) * 2.5;
      drift = gsap.fromTo(img, { scale: 1.16, xPercent: -dx }, { scale: 1.02, xPercent: dx, duration: HOLD + 2, ease: "none" });
    };
    const runFill = (i) => {
      fillTw?.kill();
      fills.forEach((f, k) => gsap.set(f, { scaleX: k < i ? 1 : 0 }));
      fillTw = gsap.to(fills[i], { scaleX: 1, duration: HOLD, ease: "none" });
    };
    async function go(next) {
      if (!hasGsap() || next === cur) return;
      if (busy) { queued = next; return; }
      busy = true; queued = null; clearTimeout(timer);
      await load(next);
      const from = slides[cur], to = slides[next];
      const fwd = (next > cur || (cur === items.length - 1 && next === 0)) ? 1 : -1;
      // the wipe follows the reading direction
      const fromRight = (RTL ? fwd : -fwd) > 0;
      const startClip = fromRight ? "inset(0 0 0 100%)" : "inset(0 100% 0 0)";
      to.classList.add("is-on"); to.style.zIndex = 2; from.style.zIndex = 1;
      setMeta(next); tone(next);
      gsap.fromTo("#hero-proj", { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: .7, ease: "power3.out", delay: .5 });
      cur = next;
      kenBurns(next); runFill(next);
      let finished = false;
      const done = () => {
        if (finished) return; finished = true;
        from.classList.remove("is-on"); from.style.zIndex = ""; to.style.zIndex = ""; gsap.set(to, { clearProps: "clipPath" }); busy = false;
        if (queued !== null && queued !== cur) go(queued);
      };
      setTimeout(done, 2200); // never stay locked if frames are throttled
      gsap.timeline({ onComplete: done })
        .fromTo(to, { clipPath: startClip }, { clipPath: "inset(0 0% 0 0%)", duration: 1.5, ease: "expo.inOut" })
        .to($("img", from), { xPercent: (fromRight ? -1 : 1) * 8, duration: 1.5, ease: "expo.inOut", overwrite: true }, 0);
      load((next + 1) % items.length); // warm up the one after
      if (running) timer = setTimeout(() => go((cur + 1) % items.length), HOLD * 1000);
    }
    $$("button", bars).forEach((b, i) => b.addEventListener("click", () => go(i)));
    if (!hasGsap()) { bars.hidden = true; }
    return {
      start() {
        if (running || !hasGsap()) return;
        running = true;
        load((cur + 1) % items.length);
        kenBurns(cur); runFill(cur);
        timer = setTimeout(() => go((cur + 1) % items.length), HOLD * 1000);
      },
      stop() { running = false; clearTimeout(timer); fillTw?.pause(); drift?.pause(); }
    };
  })();
  // pause while the tab is hidden
  document.addEventListener("visibilitychange", () => { if (document.hidden) Hero.stop(); else if (current === "home") Hero.start(); });

  /* ---------------- header: hide on scroll down, transparent over hero, pill, progress ---------------- */
  const Header = (() => {
    const hdr = $(".site-header"), nav = $(".nav"), pill = $(".nav-pill"), prog = $(".hdr-progress");
    // rolling labels (built after i18n has set the text)
    $$(".nav a:not(.nav-cta):not(.dd)").forEach((a) => {
      const t = a.textContent.trim();
      a.innerHTML = `<span class="roll"><span>${esc(t)}</span><span aria-hidden="true">${esc(t)}</span></span>`;
    });
    const cta = $(".nav a.nav-cta");
    if (cta) cta.insertAdjacentHTML("beforeend", '<svg class="arr" viewBox="0 0 16 16" aria-hidden="true"><path d="M2 8h11M9 4l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>');

    const place = (a) => {
      if (!a || a.classList.contains("nav-cta") || getComputedStyle(nav).display === "none") { pill.classList.remove("on"); return; }
      const nr = nav.getBoundingClientRect(), r = a.getBoundingClientRect();
      pill.style.width = r.width + "px";
      pill.style.transform = `translateX(${r.left - nr.left}px)`;
      pill.classList.add("on");
    };
    const active = () => $('.nav a[aria-current="page"]:not(.nav-cta):not(.dd)');
    $$(".nav a:not(.dd)").forEach((a) => {
      a.addEventListener("mouseenter", () => place(a));
      a.addEventListener("focus", () => place(a));
    });
    nav.addEventListener("mouseleave", () => place(active()));
    addEventListener("resize", () => place(active()));

    // magnetic CTA
    if (cta && matchMedia("(pointer: fine)").matches && !reduce) {
      cta.addEventListener("pointermove", (e) => {
        const r = cta.getBoundingClientRect();
        const x = (e.clientX - r.left - r.width / 2) * 0.25, y = (e.clientY - r.top - r.height / 2) * 0.35;
        cta.style.transform = `translate(${x}px, ${y}px)`;
      });
      cta.addEventListener("pointerleave", () => { cta.style.transform = ""; });
    }

    let lastY = scrollY, ticking = false, home = false;
    const update = () => {
      ticking = false;
      const y = Math.max(0, scrollY), menuOpen = !$("#mobile-nav").hidden;
      const heroH = home ? ($('[data-view="home"] .hero')?.offsetHeight || innerHeight) : 0;
      hdr.classList.toggle("on-hero", home && !menuOpen && y < heroH - hdr.offsetHeight - 10);
      const down = y > lastY + 4, up = y < lastY - 4;
      if (menuOpen || y < 140) hdr.classList.remove("is-hidden");
      else if (down) hdr.classList.add("is-hidden");
      else if (up) hdr.classList.remove("is-hidden");
      lastY = y;
      const max = document.documentElement.scrollHeight - innerHeight;
      prog.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
    };
    addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    return {
      route(view) {
        home = view === "home";
        document.documentElement.classList.toggle("route-home", home);
        hdr.classList.remove("is-hidden"); lastY = scrollY;
        update();
        requestAnimationFrame(() => place(active()));
      },
      update
    };
  })();

  /* ---------------- mobile menu ---------------- */
  const menuBtn = $(".menu-btn"), mnav = $("#mobile-nav");
  const setMenu = (open) => {
    menuBtn.setAttribute("aria-expanded", open); mnav.hidden = !open; document.body.style.overflow = open ? "hidden" : "";
    Header.update();
    menuBtn.setAttribute("aria-label", open ? T("إغلاق القائمة", "Close menu") : T("فتح القائمة", "Open menu"));
  };
  menuBtn.addEventListener("click", () => setMenu(menuBtn.getAttribute("aria-expanded") !== "true"));
  $$("#mobile-nav a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !mnav.hidden) { setMenu(false); menuBtn.focus(); } });
  matchMedia("(min-width: 1061px)").addEventListener?.("change", (e) => { if (e.matches) setMenu(false); });

  /* ---------------- design guide: styles + tips ---------------- */
  const Guide = (() => {
    let built = false;
    const SG = window.STYLE_GUIDE || [], TIPS = window.SPACE_TIPS || [], SPOTS = window.STYLE_SPOTS || {};
    const L = (o, k) => (EN ? o[k + "En"] : o[k + "Ar"]);
    const num = (n) => new Intl.NumberFormat(LOCALE).format(n);
    const pad = (n) => String(n).padStart(2, "0");
    const spotHtml = (s, i) => {
      const [name, desc] = EN ? s.en : s.ar;
      return `<button type="button" class="spot" style="left:${s.x}%;top:${s.y}%" aria-expanded="false" aria-label="${esc(name)}">
        <i aria-hidden="true"></i>
        <span class="spot-card" role="tooltip"><b>${s.c ? `<em style="background:${s.c}"></em>` : ""}${esc(name)}</b><span>${esc(desc)}</span></span>
      </button>`;
    };
    const build = () => {
      if (built) return; built = true;
      $("#style-index").innerHTML = SG.map((s) => `<a class="chip" href="#/styles?s=${s.id}" data-go="st-${s.id}">${esc(EN ? s.en : s.ar)}</a>`).join("");
      $("#styles-list").innerHTML = SG.map((s, i) => {
        const p = s.work && P.find((x) => x.id === s.work);
        const spots = SPOTS[s.id] || [];
        return `<article class="style-item" id="st-${s.id}">
          <figure class="style-fig">
            <div class="style-pic${s.tall ? " tall" : ""}">
              <img src="${s.img}" alt="${esc(T("مثال على ستايل ", "Example of ") + (EN ? s.en : s.ar))}" loading="lazy" decoding="async">
              ${spots.map(spotHtml).join("")}
            </div>
            <figcaption>${[p ? `<a href="#/work/${p.id}">${T("من أعمالنا", "From our work")}: ${esc(pname(p))}</a>` : "", spots.length ? `<span class="spot-hint">${T(`${num(spots.length)} عناصر تفاعلية`, `${spots.length} interactive pieces`)}</span>` : ""].filter(Boolean).join(" · ")}</figcaption>
          </figure>
          <div class="style-copy">
            <p class="style-no" dir="ltr">${pad(i + 1)} / ${pad(SG.length)}</p>
            <h2>${esc(EN ? s.en : s.ar)}</h2>
            <p class="style-tag">${esc(L(s, "tag"))}</p>
            <p class="style-about">${esc(L(s, "about"))}</p>
            <h3>${T("كيف تعرفه؟", "How to spot it")}</h3>
            <ul class="style-signs">${L(s, "signs").map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
            <h3>${T("ألوانه", "Its colours")}</h3>
            <div class="style-palette">${s.palette.map((c) => `<span style="background:${c}" title="${c}"></span>`).join("")}</div>
            <p class="style-suits"><b>${T("يناسب:", "Suits:")}</b> ${esc(L(s, "suits"))}</p>
            <a class="btn btn-line" href="#/start">${T("أريد هذا الستايل", "I want this style")}</a>
          </div>
        </article>`;
      }).join("");
      $("#tips-index").innerHTML = TIPS.map((t) => `<a class="chip" href="#/tips?s=${t.id}" data-go="tp-${t.id}">${esc(EN ? t.en : t.ar)}</a>`).join("");
      let k = 0;
      $("#tips-list").innerHTML = TIPS.map((t) => `<section class="tip-space" id="tp-${t.id}">
          <h2>${esc(EN ? t.en : t.ar)}</h2>
          <div class="tip-grid">${t.tips.map((tip) => {
            const p = P.find((x) => x.id === tip.img[0]); k++;
            const [h, d] = EN ? tip.en : tip.ar;
            return `<article class="tip">
              <a class="tip-pic" href="#/work/${p.id}"><img src="${p.images[tip.img[1]]}" alt="${esc(h)}" loading="lazy" decoding="async"><small>${esc(pname(p))}</small></a>
              <div class="tip-body"><span class="tip-no" dir="ltr">${pad(k)}</span><h3>${esc(h)}</h3><p>${esc(d)}</p></div>
            </article>`;
          }).join("")}</div>
        </section>`).join("");

      bindChips();
      bindSpots();
      observeSections();
    };
    // index chips scroll to the section instead of changing the route
    const bindChips = () => $$(".guide-index .chip[data-go]:not([data-b])").forEach((c) => { c.dataset.b = 1; c.addEventListener("click", (e) => {
        e.preventDefault();
        const el = document.getElementById(c.dataset.go);
        if (!el) return;
        const y = el.getBoundingClientRect().top + scrollY - (parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--header-h")) || 72) - 80;
        scrollTo({ top: y, behavior: reduce ? "auto" : "smooth" });
        history.replaceState(null, "", c.getAttribute("href"));
      }); });

    // hotspots: hover on desktop, tap on touch; one open at a time
    const closeAll = (except) => $$(".spot.is-open").forEach((b) => { if (b !== except) { b.classList.remove("is-open"); b.setAttribute("aria-expanded", "false"); } });
    let docBound = false;
    const bindSpots = () => {
      $$(".spot:not([data-b])").forEach((b) => {
        b.dataset.b = 1;
        const place = () => {
          const pic = b.parentElement.getBoundingClientRect(), r = b.getBoundingClientRect(), card = b.querySelector(".spot-card");
          b.classList.remove("flip-x", "stack"); card.style.left = card.style.right = "";
          b.classList.toggle("flip-y", r.top - pic.top > pic.height * .55);
          // keep the card fully on screen: beside the dot if it fits, else above/below it
          const pad = 10, gap = 6, w = card.offsetWidth;
          const minX = Math.max(pad, pic.left - 40), maxX = Math.min(innerWidth - pad, pic.right + 40);
          const roomR = maxX - r.right - gap, roomL = r.left - gap - minX;
          const preferLeft = r.left - pic.left > pic.width * .55;
          if (preferLeft ? w <= roomL : w > roomR && w <= roomL) b.classList.add("flip-x");
          else if (w > roomR) {
            b.classList.add("stack");
            const x = Math.max(minX, Math.min(r.left + r.width / 2 - w / 2, maxX - w));
            card.style.left = `${Math.round(x - r.left)}px`; card.style.right = "auto";
          }
        };
        b.addEventListener("mouseenter", place);
        b.addEventListener("focus", place);
        b.addEventListener("click", (e) => {
          e.stopPropagation(); place();
          const open = !b.classList.contains("is-open");
          closeAll(b); b.classList.toggle("is-open", open); b.setAttribute("aria-expanded", open);
        });
      });
      if (docBound) return; docBound = true;
      document.addEventListener("click", () => closeAll());
      document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeAll(); });
    };
    // highlight the chip of the section in view
    const observeSections = () => {
      const io2 = new IntersectionObserver((ents) => ents.forEach((en) => {
        if (!en.isIntersecting) return;
        $$(`.guide-index .chip`).forEach((c) => c.classList.toggle("is-on", c.dataset.go === en.target.id));
      }), { rootMargin: "-40% 0px -55% 0px" });
      $$(".style-item:not([data-o]), .tip-space:not([data-o])").forEach((el) => { el.dataset.o = 1; io2.observe(el); });
    };
    const open = (view, q) => {
      build();
      const id = q?.get("s");
      if (id) setTimeout(() => $(`.guide-index .chip[data-go="${view === "styles" ? "st" : "tp"}-${id}"]`)?.click(), 350);
    };
    return { open, spotHtml, bindChips, bindSpots, observeSections, pad };
  })();

  /* ---------------- design guide: commercial, exterior, landscape ---------------- */
  const SpaceGuide = (() => {
    const G = window.SPACE_GUIDES || {}, SP = window.SPACE_SPOTS || {}, SG = window.STYLE_GUIDE || [];
    const HEAD = {
      commercial: [T("التصميم الداخلي التجاري", "Commercial interiors"), T("لكل نشاط تجاري احتياجاته الخاصة. اختر نوع مشروعك لترى الستايل الذي يناسبه وما يحتاجه الفراغ، مع صورة تفاعلية تشرح أهم عناصره.", "Every business has its own needs. Pick your type of project to see the style that suits it and what the space needs, with an interactive picture explaining its key pieces.")],
      exterior: [T("الواجهات الخارجية", "Exteriors & facades"), T("الواجهة أول ما يراه الناس من بيتك أو مشروعك. هنا نشرح أشهر أنواع الواجهات السكنية والتجارية بكلمات بسيطة، مع صور تفاعلية لأهم عناصرها.", "The facade is the first thing people see of your home or business. Here are the main residential and commercial facade types in plain words, with interactive pictures of their key elements.")],
      landscape: [T("اللاندسكيب والحدائق", "Landscape & gardens"), T("الحديقة والتراس امتداد للمكان الداخلي. تعرّف على أفكار للحدائق السكنية واللاندسكيب التجاري والتراسات والأسطح، مع شرح تفاعلي لكل عنصر.", "Gardens and terraces extend the indoors. Explore ideas for residential gardens, commercial landscape, terraces and roofs, with each element explained interactively.")]
    };
    let kind = null, cat = null;
    const itemHtml = (it, i, list) => {
      const p = it.work && P.find((x) => x.id === it.work);
      const st = SG.find((x) => x.id === it.style);
      const spots = SP[it.id] || [];
      const L = (k) => (EN ? it[k + "En"] : it[k + "Ar"]);
      return `<article class="style-item" id="sp-${it.id}">
        <figure class="style-fig">
          <div class="style-pic${it.tall ? " tall" : ""}">
            <img src="${it.img}" alt="${esc(EN ? it.en : it.ar)}" loading="lazy" decoding="async">
            ${spots.map(Guide.spotHtml).join("")}
          </div>
          <figcaption>${[p ? `<a href="#/work/${p.id}">${T("من أعمالنا", "From our work")}: ${esc(pname(p))}</a>` : "", spots.length ? `<span class="spot-hint">${T(`${new Intl.NumberFormat(LOCALE).format(spots.length)} عناصر تفاعلية`, `${spots.length} interactive pieces`)}</span>` : ""].filter(Boolean).join(" · ")}</figcaption>
        </figure>
        <div class="style-copy">
          <p class="style-no" dir="ltr">${Guide.pad(i + 1)} / ${Guide.pad(list.length)}</p>
          <h2>${esc(EN ? it.en : it.ar)}</h2>
          ${st ? `<a class="style-chip" href="#/styles?s=${st.id}">${T("الستايل المقترح:", "Suggested style:")} <b>${esc(EN ? st.en : st.ar)}</b></a>` : ""}
          <p class="style-about">${esc(L("about"))}</p>
          <h3>${T("ما يحتاجه هذا الفراغ", "What this space needs")}</h3>
          <ul class="style-signs">${L("needs").map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
          <a class="btn btn-line" href="#/start">${T("صمّم مشروعًا مشابهًا", "Design something similar")}</a>
        </div>
      </article>`;
    };
    const renderCat = (c) => {
      cat = c;
      const g = G[kind], list = g.items.filter((x) => x.cat === c);
      $$("#sg-cats .chip").forEach((b) => { const on = b.dataset.cat === c; b.classList.toggle("is-on", on); b.setAttribute("aria-pressed", on); });
      $("#sg-index").innerHTML = list.map((it) => `<a class="chip" href="#/${kind}?c=${c}&s=${it.id}" data-go="sp-${it.id}">${esc(EN ? it.en : it.ar)}</a>`).join("");
      $("#sg-list").innerHTML = list.map(itemHtml).join("");
      Guide.bindChips(); Guide.bindSpots(); Guide.observeSections();
    };
    const open = (k, q) => {
      const g = G[k]; if (!g) return;
      if (kind !== k) {
        kind = k;
        $("#sg-title").textContent = HEAD[k][0];
        $("#sg-lead").textContent = HEAD[k][1];
        $("#sg-cats").innerHTML = g.cats.map((c) => `<button type="button" class="chip" data-cat="${c.id}" aria-pressed="false">${esc(EN ? c.en : c.ar)} <span class="n">${new Intl.NumberFormat(LOCALE).format(g.items.filter((x) => x.cat === c.id).length)}</span></button>`).join("");
        $$("#sg-cats .chip").forEach((b) => b.addEventListener("click", () => { history.replaceState(null, "", `#/${kind}?c=${b.dataset.cat}`); renderCat(b.dataset.cat); }));
        cat = null;
      }
      const want = q?.get("c") && g.cats.some((c) => c.id === q.get("c")) ? q.get("c") : (cat || g.cats[0].id);
      renderCat(want);
      document.title = HEAD[k][0] + " — O.G Design Studio";
      const id = q?.get("s");
      if (id) setTimeout(() => $(`#sg-index .chip[data-go="sp-${id}"]`)?.click(), 350);
    };
    return { open };
  })();

  /* ---------------- router + curtain transition ---------------- */
  const S = " — O.G Design Studio";
  const TITLES = {
    home: T("O.G Design Studio — تصميم داخلي وواجهات وحدائق من فلسطين", "O.G Design Studio — Interior, facade & landscape design from Palestine"),
    work: T("أعمالنا", "Our work") + S, site: T("الإشراف الميداني", "Site supervision") + S, about: T("من نحن", "About us") + S,
    start: T("ابدأ مشروعك", "Start your project") + S, consult: T("استشارة مدفوعة", "Paid consultation") + S, styles: T("المدارس التصميمية", "Design styles") + S, tips: T("نصائح تصميمية لكل مساحة", "Design tips by space") + S, thanks: T("شكرًا", "Thank you") + S, account: T("حسابي", "My account") + S, services: T("خدماتنا", "Services") + S, app: T("حمّل التطبيق", "Get the app") + S, contact: T("تواصل معنا", "Contact us") + S, privacy: T("الخصوصية", "Privacy") + S
  };
  let current = null, busy = false, first = true;
  const parse = () => {
    const h = location.hash.replace(/^#\/?/, "");
    const [path, query] = h.split("?");
    const parts = path.split("/").filter(Boolean);
    const q = new URLSearchParams(query || "");
    if (!parts.length) return { view: "home" };
    if (parts[0] === "work" && parts[1]) return { view: "project", id: +parts[1] };
    if (["work", "site", "about", "start", "consult", "thanks", "styles", "tips", "account", "services", "contact", "privacy", "app"].includes(parts[0])) return { view: parts[0], q };
    if (["commercial", "exterior", "landscape"].includes(parts[0])) return { view: "spaces", kind: parts[0], q };
    return { view: "home" };
  };
  const show = (r) => {
    if (r.view === "project" && !renderProject(r.id)) r = { view: "work" };
    $$(".view").forEach((v) => (v.hidden = v.dataset.view !== r.view));
    $$(".nav a, .mobile-nav a").forEach((a) => {
      const target = a.getAttribute("href").replace("#/", "") || "home";
      const on = target === r.view || (r.view === "project" && target === "work") || ((r.view === "tips" || r.view === "spaces") && target === "styles" && !a.closest(".mobile-nav") && !a.classList.contains("dd")) || (r.view === "spaces" && target === r.kind);
      on ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current");
    });
    if (r.view !== "project" && r.view !== "spaces") document.title = TITLES[r.view] || TITLES.home;
    if (r.view === "work") applyFilter(r.q?.get("f") || "all");
    if (r.view === "start") Wizard.mount();
    if (r.view === "account") window.Account?.mount();
    if (r.view === "services") {
      const sid = r.q?.get("s");
      $$(".svc-index a").forEach((a) => a.classList.toggle("is-on", a.getAttribute("href").endsWith("s=" + sid)));
      if (sid) setTimeout(() => $("#svc-" + sid)?.scrollIntoView({ behavior: "smooth", block: "start" }), first ? 300 : 900);
    }
    if (r.view === "styles" || r.view === "tips") Guide.open(r.view, r.q);
    if (r.view === "spaces") SpaceGuide.open(r.kind, r.q);
    $$(".guide-switch a").forEach((a) => { const on = a.dataset.k === (r.kind || r.view); on ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"); });
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    current = r.view;
    if (!first) $("#main").focus({ preventScroll: true });
    revealView(r.view);
    window.Live?.onView(r.view);
    r.view === "home" ? Hero.start() : Hero.stop();
    Header.route(r.view);
  };
  const curtain = $(".curtain"), curtainLogo = $(".curtain img");
  const route = () => {
    const r = parse();
    if (first || !window.gsap) { show(r); if (first) intro(); first = false; return; }
    const main = $("#main");
    gsap.killTweensOf([curtain, curtainLogo, main]);
    if (reduce) {
      // reduced motion: a calm cross-fade instead of the sweeping curtain
      gsap.timeline().to(main, { opacity: 0, duration: .16, ease: "power1.out" }).add(() => show(r)).to(main, { opacity: 1, duration: .3, ease: "power1.out" });
      return;
    }
    // phones get a shorter, lighter sweep so navigation feels instant
    const phone = matchMedia("(max-width: 760px)").matches;
    const dIn = phone ? .3 : .42, dOut = phone ? .38 : .5;
    busy = true;
    gsap.timeline({ onComplete: () => { busy = false; gsap.set(curtain, { visibility: "hidden" }); } })
      .set(curtain, { y: 0, yPercent: 100, visibility: "visible" })
      .to(curtain, { yPercent: 0, duration: dIn, ease: "power3.inOut" })
      .to(curtainLogo, { opacity: 1, duration: .14 }, "-=.1")
      .add(() => show(r))
      .to(curtainLogo, { opacity: 0, duration: .12 }, phone ? "+=.02" : "+=.08")
      .to(curtain, { yPercent: -100, duration: dOut, ease: "power3.inOut" }, "<")
      .fromTo(main, { y: phone ? 18 : 28, opacity: .4 }, { y: 0, opacity: 1, duration: phone ? .45 : .6, ease: "power3.out", clearProps: "transform,opacity" }, "<.12");
  };
  window.addEventListener("hashchange", route);

  /* ---------------- motion ---------------- */
  function intro() {
    if (!window.gsap || current !== "home") return;
    if (reduce) { gsap.from(".hero-title, .hero-sub, .hero-actions", { opacity: 0, duration: .6, stagger: .08, ease: "power1.out" }); return; }
    gsap.timeline()
      .from(".hero-slides", { scale: 1.18, duration: 1.8, ease: "expo.out" })
      .from(".hero-media", { clipPath: "inset(18% 12% 18% 12%)", duration: 1.3, ease: "expo.inOut" }, 0)
      .from(".hero-title", { yPercent: 40, opacity: 0, duration: 1, ease: "expo.out" }, .55)
      .from(".hero-sub, .hero-actions", { y: 20, opacity: 0, duration: .8, stagger: .1, ease: "power3.out" }, .85);
  }
  let io;
  function revealView(view) {
    if (!window.gsap || !("IntersectionObserver" in window)) return;
    io?.disconnect();
    const items = $$(`[data-view="${view}"] .block h2, [data-view="${view}"] .featured .card, [data-view="${view}"] .services li, [data-view="${view}"] .process li, [data-view="${view}"] .cta-band > *, [data-view="${view}"] .ceo-body > *, [data-view="${view}"] .space, [data-view="${view}"] .site-teaser-copy > *, [data-view="${view}"] .reels figure, [data-view="${view}"] .field-grid button, [data-view="${view}"] .style-item, [data-view="${view}"] .tip`);
    gsap.set(items, { opacity: 0, y: reduce ? 0 : 26 });
    io = new IntersectionObserver((entries) => {
      const vis = entries.filter((e) => e.isIntersecting).map((e) => e.target);
      if (!vis.length) return;
      vis.forEach((el) => io.unobserve(el));
      gsap.to(vis, { opacity: 1, y: 0, duration: reduce ? .5 : .8, stagger: .07, ease: "power3.out" });
    }, { rootMargin: "0px 0px -8% 0px" });
    items.forEach((el) => io.observe(el));
  }

  /* ---------------- submission ---------------- */
  async function send(payload) {
    payload.submittedAt = new Date().toISOString();
    payload.page = location.href;
    payload.timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    payload.language = EN ? "English" : "العربية";
    if (!C.endpoint) throw new Error("no-endpoint");
    await fetch(C.endpoint, { method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(payload) });
  }
  const goThanks = (title, text, waText) => {
    $("#thanks-title").textContent = title;
    $("#thanks-text").textContent = text;
    $("#thanks-wa").href = waLink(waText);
    location.hash = "#/thanks";
  };
  const failMsg = (err, what) => (err.message === "no-endpoint"
    ? T(`${what} عبر الموقع غير مفعّل بعد. أرسل طلبك على واتساب.`, "Sending from the website isn’t active yet. Please send your request on WhatsApp.")
    : T("لم يصل الطلب بسبب مشكلة في الاتصال. حاول مرة أخرى أو أرسله على واتساب.", "Your request didn’t go through because of a connection problem. Try again or send it on WhatsApp."));
  const waBtn = (wa) => ` <a class="link" href="${waLink(wa)}" target="_blank" rel="noopener">${T("أرسل على واتساب", "Send on WhatsApp")}</a>`;

  /* ---------------- consultation form ---------------- */
  const cf = $("#consult-form");
  const PROJECT_TYPES = [opt("فيلا", "Villa"), opt("شقة", "Apartment"), opt("منزل مستقل", "Detached house"), opt("محل تجاري", "Shop"), opt("مطعم أو كافيه", "Restaurant or café"), opt("عيادة أو مركز طبي", "Clinic or medical centre"), opt("مكتب", "Office"), opt("أخرى", "Other")];
  $("#c-type").innerHTML = `<option value="">${T("اختر…", "Choose…")}</option>` + PROJECT_TYPES.map(([v, l]) => `<option value="${esc(v)}">${esc(l)}</option>`).join("");
  const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
  $("#tz-hint").textContent = T(`المواعيد بتوقيتك المحلي (${tz}). نعمل عادة من 10 صباحًا حتى 9 مساءً بتوقيت فلسطين.`, `Times are in your local time zone (${tz}). We usually work 10 am to 9 pm Palestine time.`);
  const minDate = new Date(Date.now() + 24 * 3600e3); minDate.setMinutes(0);
  const toLocalInput = (d) => new Date(d.getTime() - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 16);
  $$('#consult-form input[type=datetime-local]').forEach((i) => (i.min = toLocalInput(minDate)));
  // the studio reads the sheet in Arabic, so slots are always written in Arabic there
  const fmtSlot = (v, loc = "ar") => v ? new Intl.DateTimeFormat(loc, { dateStyle: "full", timeStyle: "short" }).format(new Date(v)) : "";

  const setErr = (field, msg) => {
    const box = field.closest(".field") || field.closest("fieldset");
    if (!box) return;
    box.classList.toggle("invalid", !!msg);
    const p = box.querySelector(".err");
    if (p) { p.textContent = msg || ""; p.hidden = !msg; }
    if (field.setAttribute) field.setAttribute("aria-invalid", !!msg);
  };
  const validators = {
    name: (v) => v.trim().split(/\s+/).length >= 3 ? "" : T("اكتب الاسم الثلاثي، مثال: محمد أحمد علي.", "Write your full name (three parts), e.g. Mohammad Ahmad Ali."),
    whatsapp: (v) => /^\+?[\d\s-]{9,16}$/.test(v.trim()) ? "" : T("اكتب رقم واتساب صحيح مع مقدمة الدولة، مثال: ⁦+970 59 000 0000⁩.", "Enter a valid WhatsApp number with country code, e.g. +970 59 000 0000."),
    email: (v, req) => !v.trim() ? (req ? T("اكتب بريدك الإلكتروني لنرسل لك رابط Zoom.", "Enter your email so we can send you the Zoom link.") : "") : (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? "" : T("صيغة البريد غير صحيحة، مثال: name@example.com.", "That email doesn’t look right, e.g. name@example.com.")),
    required: (v) => v.trim() ? "" : T("هذا الحقل مطلوب.", "This field is required.")
  };
  const consultBtnText = T("احجز الاستشارة", "Book the consultation");
  cf.addEventListener("submit", async (e) => {
    e.preventDefault();
    const f = cf.elements; let firstBad = null;
    const check = (el, msg) => { setErr(el, msg); if (msg && !firstBad) firstBad = el; };
    check(f.name, validators.name(f.name.value));
    check(f.whatsapp, validators.whatsapp(f.whatsapp.value));
    check(f.email, validators.email(f.email.value, true));
    check(f.projectType, validators.required(f.projectType.value));
    check(f.details, validators.required(f.details.value));
    check(f.slot1, f.slot1.value ? "" : T("اختر الموعد المفضل.", "Choose your preferred time."));
    if (firstBad) { firstBad.focus(); return; }
    const btn = cf.querySelector("button[type=submit]"), status = cf.querySelector(".form-status");
    btn.disabled = true; btn.textContent = T("جارٍ الحجز…", "Booking…"); status.textContent = "";
    const data = {
      type: "consultation", name: f.name.value.trim(), whatsapp: f.whatsapp.value.trim(), email: f.email.value.trim(),
      projectType: f.projectType.value, details: f.details.value.trim(), problem: f.problem.value.trim(),
      slot1: fmtSlot(f.slot1.value), slot2: fmtSlot(f.slot2.value), priceUSD: C.consultPriceUSD
    };
    const s1 = fmtSlot(f.slot1.value, LOCALE), s2 = fmtSlot(f.slot2.value, LOCALE);
    const wa = T(
      `مرحبًا O.G Design، حجزت استشارة مدفوعة (${C.consultPriceUSD}$ / ساعة عبر Zoom).\nالاسم: ${data.name}\nالمشروع: ${data.projectType}\nالموعد المفضل: ${s1}${s2 ? "\nموعد بديل: " + s2 : ""}`,
      `Hello O.G Design, I booked a paid consultation ($${C.consultPriceUSD} / hour on Zoom).\nName: ${data.name}\nProject: ${lab(data.projectType)}\nPreferred time: ${s1}${s2 ? "\nAlternative: " + s2 : ""}`);
    try {
      await send(data);
      cf.reset();
      goThanks(T("وصلنا طلب الاستشارة.", "We’ve received your consultation request."),
        T("سنؤكد موعدك على واتساب ونرسل لك طريقة الدفع، ثم رابط Zoom بعد الدفع.", "We’ll confirm your time on WhatsApp and send the payment method, then the Zoom link once paid."), wa);
    } catch (err) {
      status.textContent = failMsg(err, T("الحجز", "Booking"));
      status.insertAdjacentHTML("beforeend", waBtn(wa));
    } finally { btn.disabled = false; btn.textContent = consultBtnText; }
  });

  /* ---------------- project questionnaire (wizard) ---------------- */
  const Wizard = (() => {
    const KEY = "og-brief-v1";
    let state = JSON.parse(localStorage.getItem(KEY) || "{}");
    let step = state._step || 0, mounted = false;
    const save = () => { state._step = step; localStorage.setItem(KEY, JSON.stringify(state)); };
    const form = $("#brief");
    const OPTIONAL = `<span class="opt">${T("(اختياري)", "(optional)")}</span>`;
    const CHOOSE = `<option value="">${T("اختر…", "Choose…")}</option>`;

    // items: [value, label] pairs; values stay Arabic
    const pills = (name, items, type = "radio") => `<div class="options">${items.map(([val, label]) =>
      `<label class="opt-pill"><input type="${type}" name="${name}" value="${esc(val)}"><span>${esc(label)}</span></label>`).join("")}</div>`;
    const options = (items) => items.map(([v, l]) => `<option value="${esc(v)}">${esc(l)}</option>`).join("");

    const FLOORS = [opt("طابق واحد", "One floor"), opt("طابقان", "Two floors"), opt("ثلاثة طوابق", "Three floors"), opt("أربعة طوابق أو أكثر", "Four floors or more"), opt("جزء من طابق (شقة أو محل)", "Part of a floor (apartment or shop)")];
    const EXTRA = [opt("قبو", "Basement"), opt("روف", "Roof"), opt("قبو وروف", "Basement & roof")];
    const GARDEN = [opt("نعم، حديقة", "Yes, a garden"), opt("ساحة أو تراس فقط", "Only a yard or terrace"), opt("لا يوجد", "None")];
    const NEIGH = [opt("لا، المبنى مستقل", "No, it’s detached"), opt("من جهة واحدة", "On one side"), opt("من جهتين", "On two sides"), opt("من ثلاث جهات", "On three sides"), opt("داخل عمارة", "Inside a building")];
    const FACING = [opt("الشمال", "North"), opt("الجنوب", "South"), opt("الشرق", "East"), opt("الغرب", "West"), opt("لا أعرف", "Not sure")];
    const NATURE = [opt("داخل المدينة", "City centre"), opt("ضاحية هادئة", "Quiet suburb"), opt("قرية أو ريف", "Village or countryside"), opt("إطلالة جبلية", "Mountain view"), opt("قريب من البحر", "Near the sea")];
    const TIMELINE = [opt("فورًا", "Right away"), opt("خلال شهر", "Within a month"), opt("خلال 1–3 أشهر", "In 1–3 months"), opt("بعد 3 أشهر", "After 3 months"), opt("ما زلت أستكشف", "Still exploring")];
    const BUDGET = [opt("أقل من 10,000$", "Under $10,000"), opt("10,000–30,000$", "$10,000–30,000"), opt("30,000–70,000$", "$30,000–70,000"), opt("70,000–150,000$", "$70,000–150,000"), opt("أكثر من 150,000$", "Over $150,000"), opt("أفضّل مناقشتها", "I’d rather discuss it")];
    const PLANS = [opt("نعم، أوتوكاد", "Yes, AutoCAD"), opt("نعم، PDF أو صور", "Yes, PDF or photos"), opt("لا يوجد", "None")];

    const STEPS = [
      { title: T("عرّفنا بك", "Tell us about you"), intro: T("نستخدم هذه البيانات فقط للتواصل معك بخصوص مشروعك.", "We only use these details to contact you about your project."), html: () => `
        <div class="field"><label for="b-name">${T("الاسم الثلاثي", "Full name (first, middle, last)")}</label><input id="b-name" name="name" autocomplete="name" placeholder="${T("مثال: محمد أحمد علي…", "e.g. Mohammad Ahmad Ali…")}"><p class="err" hidden></p></div>
        <div class="row2">
          <div class="field"><label for="b-wa">${T("رقم واتساب مع المقدمة", "WhatsApp number with country code")}</label><input id="b-wa" name="whatsapp" type="tel" inputmode="tel" autocomplete="tel" dir="ltr" placeholder="+970 59…"><p class="err" hidden></p></div>
          <div class="field"><label for="b-email">${T("البريد الإلكتروني", "Email")} ${OPTIONAL}</label><input id="b-email" name="email" type="email" autocomplete="email" spellcheck="false" dir="ltr" placeholder="name@example.com"><p class="err" hidden></p></div>
        </div>`,
        validate: (f) => ({ name: validators.name(f.name.value), whatsapp: validators.whatsapp(f.whatsapp.value), email: validators.email(f.email.value, false) }) },

      { title: T("ماذا تريد أن نصمّم؟", "What should we design?"), intro: T("اختر نطاق العمل والخدمة الأقرب لما تحتاجه.", "Pick the scope and the service closest to what you need."), html: () => `
        <fieldset data-for="scope"><legend>${T("نطاق التصميم (يمكنك اختيار أكثر من واحد)", "Design scope (you can pick more than one)")}</legend>${pills("scope", B.scopes.map(([v, a, e]) => [v, T(a, e)]), "checkbox")}<p class="err" hidden></p></fieldset>
        <fieldset data-for="service"><legend>${T("الخدمة المطلوبة", "Service")}</legend><div class="opt-cards">${B.services.map(([v, t, d, te, de]) =>
          `<label class="opt-card"><input type="radio" name="service" value="${v}"><strong>${T(t, te)}</strong><small>${T(d, de)}</small></label>`).join("")}</div><p class="err" hidden></p></fieldset>`,
        validate: (f) => ({ scope: $$("input[name=scope]:checked", f).length ? "" : T("اختر نطاقًا واحدًا على الأقل.", "Pick at least one scope."), service: f.service.value ? "" : T("اختر الخدمة المطلوبة.", "Pick a service.") }) },

      { title: T("حدّثنا عن المساحة", "Tell us about the space"), intro: T("كلما كانت المعلومات أدق، كان عرضنا وتصوّرنا أقرب لمشروعك.", "The more precise the details, the closer our proposal and concepts will be to your project."), html: () => `
        <fieldset data-for="spaceType"><legend>${T("نوع المساحة", "Type of space")}</legend>${pills("spaceType", B.spaceTypes.map(([a, , e]) => [a, T(a, e)]))}<p class="err" hidden></p></fieldset>
        <fieldset data-for="rooms"><legend>${T("الفراغات المطلوب تصميمها", "Spaces to design")}</legend>${pills("rooms", B.rooms.map(([a, , e]) => [a, T(a, e)]), "checkbox")}<p class="err" hidden></p></fieldset>
        <div class="row3">
          <div class="field"><label for="b-area">${T("المساحة التقريبية (م²)", "Approximate area (m²)")}</label><input id="b-area" name="area" type="number" inputmode="numeric" min="5" max="20000" placeholder="${T("مثال: 220", "e.g. 220")}"><p class="err" hidden></p></div>
          <div class="field"><label for="b-floors">${T("عدد الطوابق", "Number of floors")}</label><select id="b-floors" name="floors">${CHOOSE}${options(FLOORS)}</select><p class="err" hidden></p></div>
          <div class="field"><label for="b-basement">${T("قبو أو روف", "Basement or roof")}</label><select id="b-basement" name="extraLevels"><option value="">${T("لا يوجد", "None")}</option>${options(EXTRA)}</select></div>
        </div>
        <fieldset data-for="garden"><legend>${T("هل توجد حديقة أو ساحة خارجية؟", "Is there a garden or outdoor area?")}</legend>${pills("garden", GARDEN)}<p class="err" hidden></p></fieldset>
        <fieldset data-for="neighbors"><legend>${T("هل يوجد جيران ملاصقون للمبنى؟", "Are there buildings attached to yours?")}</legend>${pills("neighbors", NEIGH)}<p class="err" hidden></p></fieldset>
        <fieldset><legend>${T("الواجهة الرئيسية تطل على", "The main facade faces")} ${OPTIONAL}</legend>${pills("facing", FACING)}</fieldset>
        <div class="field"><label for="b-occ">${T("من سيستخدم المكان؟", "Who will use the space?")} ${OPTIONAL}</label><input id="b-occ" name="occupants" placeholder="${T("مثال: عائلة من 5 أفراد، طفلان صغيران…", "e.g. a family of 5 with two young children…")}"></div>`,
        validate: (f) => ({
          spaceType: f.spaceType.value ? "" : T("اختر نوع المساحة.", "Pick the type of space."),
          rooms: $$("input[name=rooms]:checked", f).length ? "" : T("اختر فراغًا واحدًا على الأقل.", "Pick at least one space."),
          area: +f.area.value >= 5 ? "" : T("اكتب المساحة بالأمتار المربعة، مثال: 220.", "Enter the area in square metres, e.g. 220."),
          floors: f.floors.value ? "" : T("اختر عدد الطوابق.", "Pick the number of floors."),
          garden: f.garden.value ? "" : T("اختر إجابة.", "Pick an answer."),
          neighbors: f.neighbors.value ? "" : T("اختر إجابة.", "Pick an answer.")
        }) },

      { title: T("أين يقع المشروع؟", "Where is the project?"), intro: T("الموقع يساعدنا على فهم المناخ والإطلالات واتجاه الشمس.", "The location helps us understand the climate, views and sun path."), html: () => `
        <div class="row2">
          <div class="field"><label for="b-country">${T("الدولة أو المنطقة", "Country or region")}</label><select id="b-country" name="country">${CHOOSE}${options(B.countries.map(([a, e]) => [a, T(a, e)]))}</select><p class="err" hidden></p></div>
          <div class="field"><label for="b-city">${T("المدينة أو البلدة", "City or town")}</label><input id="b-city" name="city" autocomplete="address-level2" placeholder="${T("مثال: رام الله…", "e.g. Ramallah…")}"><p class="err" hidden></p></div>
        </div>
        <div class="field"><label for="b-addr">${T("الحي والعنوان بالتفصيل", "Neighbourhood and full address")}</label><input id="b-addr" name="address" autocomplete="street-address" placeholder="${T("مثال: ضاحية ذنابة، قرب مسجد…", "e.g. Thinnaba suburb, near the mosque…")}"><p class="err" hidden></p></div>
        <div class="field"><label for="b-map">${T("رابط الموقع على خرائط Google", "Google Maps link")} ${OPTIONAL}</label><input id="b-map" name="mapLink" type="url" inputmode="url" dir="ltr" spellcheck="false" placeholder="https://maps.app.goo.gl/…"></div>
        <fieldset><legend>${T("طبيعة الموقع", "Setting")} ${OPTIONAL}</legend>${pills("siteNature", NATURE, "checkbox")}</fieldset>`,
        validate: (f) => ({ country: f.country.value ? "" : T("اختر الدولة أو المنطقة.", "Pick the country or region."), city: validators.required(f.city.value), address: validators.required(f.address.value) }) },

      { title: T("أين وصل المشروع؟", "What stage is the project at?"), intro: T("مرحلة التشطيب تحدد ما يمكن تعديله وكيف نخطط لك.", "The finishing stage decides what can still change and how we plan for you."), html: () => `
        <fieldset data-for="stage"><legend>${T("المرحلة الحالية", "Current stage")}</legend>${pills("stage", B.stages.map(([a, e]) => [a, T(a, e)]))}<p class="err" hidden></p></fieldset>
        <fieldset data-for="timeline"><legend>${T("متى تريد البدء؟", "When do you want to start?")}</legend>${pills("timeline", TIMELINE)}<p class="err" hidden></p></fieldset>
        <fieldset><legend>${T("الميزانية التقريبية للتنفيذ", "Approximate construction budget")} ${OPTIONAL}</legend>${pills("budget", BUDGET)}</fieldset>
        <fieldset><legend>${T("هل لديك مخططات للمبنى؟", "Do you have drawings of the building?")} ${OPTIONAL}</legend>${pills("plans", PLANS)}</fieldset>`,
        validate: (f) => ({ stage: f.stage.value ? "" : T("اختر مرحلة المشروع.", "Pick the project stage."), timeline: f.timeline.value ? "" : T("اختر موعد البدء.", "Pick when you want to start.") }) },

      { title: T("ما الذي يشبه ذوقك؟", "What matches your taste?"), intro: T("اختر ستايلًا أو اثنين، ثم لوحة الألوان الأقرب لك. الصور من مشاريع صمّمناها.", "Pick one or two styles, then the colour palette closest to you. The photos are from projects we designed."), html: () => `
        <fieldset data-for="styles"><legend>${T("الستايل (حتى اختيارين)", "Style (up to two)")}</legend><div class="styles">${B.styles.map((s) => `
          <label class="style-card"><input type="checkbox" name="styles" value="${s.id}" aria-label="${T(s.ar, s.en)}"><img src="${s.img}" alt="" width="700" height="875" loading="lazy"><span class="tick" aria-hidden="true">✓</span><span class="lbl"><strong>${T(s.ar, s.en)}</strong><small>${T(s.note, s.noteEn)}</small></span></label>`).join("")}</div><p class="err" hidden></p></fieldset>
        <fieldset data-for="palette"><legend>${T("لوحة الألوان", "Colour palette")}</legend><div class="palettes">${B.palettes.map((p) => `
          <label class="palette"><input type="radio" name="palette" value="${p.id}"><span class="sw" aria-hidden="true">${p.sw.map((c) => `<i style="background:${c}"></i>`).join("")}</span><strong>${T(p.ar, p.en)}</strong></label>`).join("")}</div><p class="err" hidden></p></fieldset>`,
        after: (f) => $$("input[name=styles]", f).forEach((i) => i.addEventListener("change", () => {
          const on = $$("input[name=styles]:checked", f);
          if (on.length > 2) { i.checked = false; setErr(i, T("يمكنك اختيار ستايلين كحد أقصى.", "You can pick two styles at most.")); } else setErr(i, "");
        })),
        validate: (f) => ({ styles: $$("input[name=styles]:checked", f).length ? "" : T("اختر ستايلًا واحدًا على الأقل.", "Pick at least one style."), palette: f.palette.value ? "" : T("اختر لوحة ألوان.", "Pick a colour palette.") }) },

      { title: T("نماذج أولية بالذكاء الاصطناعي", "AI concept previews"), intro: T("نولّد لك 4 تصورات أولية من اختياراتك، واحدًا تلو الآخر. اختر الأقرب لذوقك بمجرد ظهوره، أو تابع دون انتظار. هذه تصورات إلهام، والتصميم النهائي يعدّه فريقنا.", "We generate 4 quick concepts from your choices, one after another. Pick the one closest to your taste as soon as it appears, or carry on without waiting. These are inspiration previews; our team prepares the final design."), html: () => `
        <div class="concepts" id="concepts"></div>
        <p class="err" id="concept-err" hidden></p>
        <button type="button" class="btn btn-line" id="regen">${T("ولّد تصورات أخرى", "Generate new concepts")}</button>
        <p class="ai-note">${T("هذه الخطوة اختيارية. قد تستغرق التصورات الأربعة بضع دقائق، ويمكنك المتابعة وإرسال طلبك دون انتظارها. التصورات للإلهام فقط، والتصميم المهني يعدّه فريقنا لمساحتك الفعلية.", "This step is optional. The four previews can take a few minutes, and you can carry on and send your request without waiting. They are inspiration only; our team makes the professional design for your actual space.")}</p>`,
        after: () => { renderConcepts(false); $("#regen").addEventListener("click", () => renderConcepts(true)); },
        validate: () => ({}) },

      { title: T("ملاحظات أخيرة", "Final notes"), intro: T("راجع ملخص طلبك، وأضف أي تفصيل يهمك.", "Review your summary and add anything that matters to you."), html: () => `
        <div class="field"><label for="b-notes">${T("ملاحظات إضافية", "Additional notes")} ${OPTIONAL}</label><textarea id="b-notes" name="notes" rows="5" placeholder="${T("مثال: نحب الإضاءة الدافئة، ونحتاج مساحة تخزين كبيرة في المطبخ…", "e.g. We love warm lighting and need lots of kitchen storage…")}"></textarea></div>
        <div class="summary" id="summary"></div>
        <p style="margin-top:20px"><label class="check"><input type="checkbox" name="consent" value="yes"><span>${T("أوافق على أن يتواصل معي فريق O.G Design على واتساب بخصوص طلبي.", "I agree that the O.G Design team may contact me on WhatsApp about my request.")}</span></label></p>
        <p class="err" id="consent-err" hidden></p>`,
        after: () => renderSummary(),
        validate: (f) => ({ consent: f.consent.checked ? "" : T("وافق على التواصل لنتمكن من الرد عليك.", "Please agree to be contacted so we can reply.") }) }
    ];

    const fill = () => {
      Object.entries(state).forEach(([k, v]) => {
        if (k.startsWith("_")) return;
        const els = $$(`[name="${k}"]`, form);
        els.forEach((el) => {
          if (el.type === "checkbox" || el.type === "radio") el.checked = Array.isArray(v) ? v.includes(el.value) : el.value === v || (el.type === "checkbox" && el.name === "consent" && v === true);
          else el.value = v;
        });
      });
    };
    const collect = () => {
      const names = new Set($$("[name]", form).map((e) => e.name));
      names.forEach((n) => {
        const els = $$(`[name="${n}"]`, form);
        if (els[0].type === "checkbox") state[n] = n === "consent" ? els[0].checked : els.filter((e) => e.checked).map((e) => e.value);
        else if (els[0].type === "radio") state[n] = (els.find((e) => e.checked) || {}).value || "";
        else state[n] = els[0].value.trim();
      });
      save();
    };
    const SUBMIT = T("أرسل الطلب", "Send request");
    const render = (dir = 0) => {
      const s = STEPS[step];
      form.innerHTML = `<div class="step"><h2 tabindex="-1">${s.title}</h2><p class="step-intro">${s.intro}</p>${s.html()}
        <div class="step-actions">
          ${step ? `<button type="button" class="btn btn-line" data-back>${T("السابق", "Back")}</button>` : "<span></span>"}
          <button type="submit" class="btn btn-solid">${step === STEPS.length - 1 ? SUBMIT : T("التالي", "Next")}</button>
        </div><p class="form-status" role="status" aria-live="polite"></p></div>`;
      fill();
      s.after?.(form);
      $("#progress-bar").style.width = `${((step + 1) / STEPS.length) * 100}%`;
      $("#step-count").textContent = T(`الخطوة ${step + 1} من ${STEPS.length}`, `Step ${step + 1} of ${STEPS.length}`);
      $("[data-back]", form)?.addEventListener("click", () => { collect(); step--; render(-1); });
      if (dir) { $(".step h2", form).focus({ preventScroll: true }); $("#wizard").scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" }); }
      if (dir && hasGsap()) gsap.from(".step", { x: dir * (RTL ? -40 : 40), opacity: 0, duration: .45, ease: "power3.out" });
    };
    const showErrors = (errs) => {
      let firstBad = null;
      Object.entries(errs).forEach(([name, msg]) => {
        let el = form.elements[name];
        if (name === "concept") { const p = $("#concept-err"); p.textContent = msg; p.hidden = !msg; if (msg && !firstBad) firstBad = $("#concepts"); return; }
        if (name === "consent") { const p = $("#consent-err"); p.textContent = msg; p.hidden = !msg; if (msg && !firstBad) firstBad = form.consent; return; }
        if (el instanceof RadioNodeList) el = el[0];
        if (!el) return;
        setErr(el, msg);
        if (msg && !firstBad) firstBad = el;
      });
      if (firstBad) { firstBad.focus?.(); firstBad.scrollIntoView?.({ block: "center", behavior: reduce ? "auto" : "smooth" }); }
      return !firstBad;
    };

    /* --- AI concepts --- */
    const en = (list, ar) => (list.find(([a]) => a === ar) || [, ""])[1];
    const ANGLES = ["wide angle view from the entrance", "eye-level corner view", "symmetrical frontal view toward the main wall", "three-quarter view from the seating area"];
    const buildPrompts = () => {
      const styles = B.styles.filter((s) => (state.styles || []).includes(s.id));
      const pal = B.palettes.find((p) => p.id === state.palette);
      const space = en(B.spaceTypes, state.spaceType) || "home";
      const rooms = (state.rooms || []).map((r) => en(B.rooms, r)).filter(Boolean);
      const views = [];
      const scope = state.scope || [];
      if (scope.includes("interior") || !scope.length) (rooms.length ? rooms : ["main space"]).forEach((r) => views.push(`${space} ${r} interior`));
      if (scope.includes("exterior")) views.push(`${space} exterior facade, ${DICT[state.floors] || ""} building, Mediterranean light`);
      if (scope.includes("landscape")) views.push(`${space} landscaped garden, outdoor seating, pergola`);
      const out = [];
      for (let i = 0; i < 4; i++) {
        const st = styles[i % styles.length] || B.styles[0];
        out.push(`${views[i % views.length]}, ${st.prompt}, ${pal ? pal.prompt : ""}, about ${state.area || 150} square meters, photorealistic architectural visualization, corona render, natural daylight, ${ANGLES[i]}, high detail`);
      }
      return out;
    };
    let genRun = 0;
    const conceptImgs = {}; // prompt -> data URL, kept in memory only (the picked one is saved in state)
    // one concept through the backend (Cloudflare Workers AI); errors: limit | busy | upstream | network
    const genConcept = async (prompt) => {
      const ctl = new AbortController(), timer = setTimeout(() => ctl.abort(), 60000);
      try {
        const r = await fetch(C.endpoint, { method: "POST", redirect: "follow", headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify({ type: "concept", sid: state.sid, prompt }), signal: ctl.signal });
        const d = await r.json();
        return d && d.ok && d.image ? { image: d.image } : { error: (d && d.error) || "upstream" };
      } catch (_) { return { error: "network" }; } finally { clearTimeout(timer); }
    };
    function renderConcepts(fresh) {
      const box = $("#concepts"); if (!box) return;
      if (!state.sid) state.sid = Math.random().toString(36).slice(2) + Date.now().toString(36);
      // older saved sets held image URLs from the previous engine: start a fresh set
      if (fresh || !state.conceptSet || state.conceptSet.some((p) => /^https?:/.test(p))) {
        state.conceptSet = buildPrompts();
        state.concept = ""; state.conceptIdx = -1;
        save();
      }
      if (state.concept && state.conceptIdx >= 0 && !conceptImgs[state.conceptSet[state.conceptIdx]]) conceptImgs[state.conceptSet[state.conceptIdx]] = state.concept;
      box.innerHTML = state.conceptSet.map((p, i) => `
        <button type="button" class="concept" aria-pressed="${state.conceptIdx === i && !!state.concept}" aria-label="${T("التصور", "Concept")} ${i + 1}" data-i="${i}">
          <span class="loading">${T("في الدور…", "In the queue…")}</span><img alt="${T(`تصور أولي ${i + 1} مولّد بالذكاء الاصطناعي`, `AI-generated concept ${i + 1}`)}" width="1024" height="768"><span class="pick">${T("اخترته", "Selected")}</span>
        </button>`).join("");
      const run = ++genRun; // cancels an older queue when the client regenerates
      const btns = $$(".concept", box);
      const show = async (b, url) => {
        const img = $("img", b);
        img.src = url;
        await Promise.race([img.decode().catch(() => {}), new Promise((ok) => setTimeout(ok, 1500))]); // decode can stall in background tabs
        img.classList.add("loaded");
        const m = $(".loading", b);
        if (m) m.hidden = true;
      };
      (async () => {
        for (const b of btns) {
          const prompt = state.conceptSet[+b.dataset.i], msg = $(".loading", b);
          if (conceptImgs[prompt]) { await show(b, conceptImgs[prompt]); continue; }
          let res = null;
          for (let tries = 0; tries < 3 && run === genRun; tries++) {
            msg.textContent = T("جارٍ التوليد…", "Generating…");
            res = await genConcept(prompt);
            if (run !== genRun) return;
            if (res.image || res.error === "limit") break;
            for (let s = 6; s > 0 && run === genRun; s--) { msg.textContent = T(`نعيد المحاولة خلال ${s} ث`, `Retrying in ${s}s`); await new Promise((ok) => setTimeout(ok, 1000)); }
          }
          if (run !== genRun) return;
          if (res && res.image) { conceptImgs[prompt] = res.image; await show(b, res.image); continue; }
          msg.textContent = res && res.error === "limit"
            ? T("وصلت للحد المتاح من التصورات. اختر من الموجود أو أكمل بدون تصور.", "You've reached the concept limit. Pick one of these or continue without a concept.")
            : T("تعذّر التوليد الآن. اضغط «ولّد تصورات أخرى» بعد قليل.", "Couldn’t generate right now. Press “Generate new concepts” in a moment.");
          if (res && res.error === "limit") return;
        }
      })();
      btns.forEach((b) => {
        const img = $("img", b);
        b.addEventListener("click", () => {
          if (!img.classList.contains("loaded")) return;
          state.conceptIdx = +b.dataset.i;
          state.concept = conceptImgs[state.conceptSet[state.conceptIdx]] || img.src;
          save();
          $$(".concept", box).forEach((x) => x.setAttribute("aria-pressed", x === b));
          $("#concept-err").hidden = true;
        });
      });
    }

    /* --- summary + submit --- */
    const svc = () => (B.services.find(([v]) => v === state.service) || [, ""])[1];
    const list = (a, sep = "، ") => (Array.isArray(a) ? a.join(sep) : a) || "—";
    function payload() {
      const styles = B.styles.filter((s) => (state.styles || []).includes(s.id)).map((s) => s.ar);
      const pal = B.palettes.find((p) => p.id === state.palette);
      return {
        type: "brief", name: state.name, whatsapp: state.whatsapp, email: state.email || "",
        scope: list((state.scope || []).map((s) => (B.scopes.find(([v]) => v === s) || [, s])[1])), service: svc(),
        spaceType: state.spaceType, rooms: list(state.rooms), area: state.area, floors: state.floors, extraLevels: state.extraLevels || "",
        garden: state.garden, neighbors: state.neighbors, facing: state.facing || "", occupants: state.occupants || "",
        country: state.country, city: state.city, address: state.address, mapLink: state.mapLink || "", siteNature: list(state.siteNature),
        stage: state.stage, timeline: state.timeline, budget: state.budget || "", plans: state.plans || "",
        styles: list(styles), palette: pal ? pal.ar : "", concept: /^https?:/.test(state.concept || "") ? state.concept : "", notes: state.notes || "",
        conceptImage: /^data:image\//.test(state.concept || "") ? state.concept : "" // saved to Drive by the backend
      };
    }
    // what the visitor sees, in their language
    function view() {
      const sep = T("، ", ", ");
      const L = (a) => (Array.isArray(a) ? a.map(lab).join(sep) : lab(a || "")) || "—";
      const styles = B.styles.filter((s) => (state.styles || []).includes(s.id)).map((s) => T(s.ar, s.en));
      const pal = B.palettes.find((p) => p.id === state.palette);
      const sc = (state.scope || []).map((s) => { const r = B.scopes.find(([v]) => v === s); return r ? T(r[1], r[2]) : s; });
      const sv = B.services.find(([v]) => v === state.service);
      return {
        service: sv ? T(sv[1], sv[3]) : "", scope: sc.join(sep), spaceType: L(state.spaceType), rooms: L(state.rooms), floors: L(state.floors),
        garden: L(state.garden), neighbors: L(state.neighbors), country: L(state.country), stage: L(state.stage), timeline: L(state.timeline),
        styles: styles.join(sep), palette: pal ? T(pal.ar, pal.en) : ""
      };
    }
    function renderSummary() {
      const v = view(), m2 = T("م²", "m²"), sep = T("، ", ", ");
      const rows = [[T("الاسم", "Name"), state.name], [T("واتساب", "WhatsApp"), state.whatsapp], [T("البريد", "Email"), state.email || "—"], [T("الخدمة", "Service"), v.service], [T("النطاق", "Scope"), v.scope],
        [T("المساحة", "Space"), `${v.spaceType}${sep}${state.area} ${m2}${sep}${v.floors}`], [T("الفراغات", "Spaces"), v.rooms], [T("الحديقة", "Garden"), v.garden], [T("الجيران", "Neighbours"), v.neighbors],
        [T("الموقع", "Location"), `${state.city}${sep}${v.country} — ${state.address}`], [T("المرحلة", "Stage"), v.stage], [T("البدء", "Start"), v.timeline], [T("الستايل", "Style"), v.styles], [T("الألوان", "Palette"), v.palette]];
      $("#summary").innerHTML = `<dl>${rows.map(([k, val]) => `<dt>${k}</dt><dd dir="auto">${esc(val || "—")}</dd>`).join("")}</dl>` +
        (state.concept ? `<img src="${esc(state.concept)}" alt="${T("التصور الذي اخترته", "The concept you picked")}" width="1024" height="768" style="margin-top:16px;border-radius:10px">` : "");
    }
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      collect();
      const ok = showErrors(STEPS[step].validate(form));
      if (!ok) return;
      if (step < STEPS.length - 1) { step++; save(); render(1); return; }
      const btn = $("button[type=submit]", form), status = $(".form-status", form);
      btn.disabled = true; btn.textContent = T("جارٍ الإرسال…", "Sending…");
      const d = payload(), v = view();
      const wa = T(
        `مرحبًا O.G Design، أرسلت طلب تصميم من الموقع.\nالاسم: ${d.name}\nالخدمة: ${d.service}\nالمساحة: ${d.spaceType}، ${d.area} م²\nالموقع: ${d.city}، ${d.country}\nالمرحلة: ${d.stage}\nالستايل: ${d.styles} — ${d.palette}`,
        `Hello O.G Design, I sent a design request from the website.\nName: ${d.name}\nService: ${v.service}\nSpace: ${v.spaceType}, ${d.area} m²\nLocation: ${d.city}, ${v.country}\nStage: ${v.stage}\nStyle: ${v.styles} — ${v.palette}`);
      try {
        await send(d);
        localStorage.removeItem(KEY); state = {}; step = 0; mounted = false;
        goThanks(T("وصلنا طلبك.", "We’ve received your request."), T("سنراجع تفاصيل مشروعك ونتواصل معك على واتساب خلال يوم عمل لنحدد الخطوة التالية.", "We’ll review your project details and contact you on WhatsApp within one working day to plan the next step."), wa);
      } catch (err) {
        status.innerHTML = failMsg(err, T("الإرسال", "Sending")) + waBtn(wa);
      } finally { btn.disabled = false; btn.textContent = SUBMIT; }
    });
    form.addEventListener("input", (e) => { if (e.target.name) setErr(e.target, ""); });
    form.addEventListener("change", () => collect());
    return { mount() { if (!mounted) { mounted = true; render(0); } } };
  })();

  /* ---------------- quick request (short path, under a minute) ---------------- */
  (() => {
    const box = $("#quick");
    if (!box) return;
    const sel = (name, list, label) => `<div class="field"><label for="q-${name}">${label}</label><select id="q-${name}" name="${name}" required><option value="">${T("اختر…", "Choose…")}</option>${list.map(([v, t]) => `<option value="${esc(v)}">${esc(t)}</option>`).join("")}</select><p class="err" hidden></p></div>`;
    box.innerHTML = `<details class="quick-box">
      <summary><strong>${T("مستعجل؟ أرسل طلبًا سريعًا", "In a hurry? Send a quick request")}</strong><span>${T("أسئلة قليلة تأخذ أقل من دقيقة، ونكمل التفاصيل معك على واتساب.", "A few questions, under a minute. We’ll go through the details on WhatsApp.")}</span></summary>
      <form id="quick-form" novalidate>
        <div class="row2">
          ${sel("spaceType", B.spaceTypes.map(([a, , e]) => [a, T(a, e)]), T("نوع المشروع", "Project type"))}
          ${sel("service", B.services.map(([, a, , e]) => [a, T(a, e)]), T("الخدمة المطلوبة", "Service"))}
        </div>
        <div class="row2">
          ${sel("country", B.countries.map(([a, e]) => [a, T(a, e)]), T("الدولة أو المنطقة", "Country or region"))}
          <div class="field"><label for="q-area">${T("المساحة التقريبية (م²)", "Approximate area (m²)")}</label><input id="q-area" name="area" type="number" inputmode="numeric" min="5" max="20000" placeholder="${T("مثال: 180", "e.g. 180")}"><p class="err" hidden></p></div>
        </div>
        <div class="row2">
          <div class="field"><label for="q-name">${T("الاسم", "Name")}</label><input id="q-name" name="name" autocomplete="name" required><p class="err" hidden></p></div>
          <div class="field"><label for="q-wa">${T("رقم واتساب مع المقدمة", "WhatsApp number with country code")}</label><input id="q-wa" name="whatsapp" type="tel" inputmode="tel" autocomplete="tel" dir="ltr" required placeholder="+970 59…"><p class="err" hidden></p></div>
        </div>
        <button class="btn btn-solid" type="submit">${T("أرسل الطلب السريع", "Send quick request")}</button>
        <p class="form-status" role="status" aria-live="polite"></p>
      </form>
    </details>`;
    const f = $("#quick-form");
    const err = (el, m) => { const e = el.closest(".field").querySelector(".err"); e.textContent = m; e.hidden = !m; el.setAttribute("aria-invalid", m ? "true" : "false"); };
    f.addEventListener("submit", async (e) => {
      e.preventDefault();
      const checks = [[f.spaceType, f.spaceType.value ? "" : T("اختر نوع المشروع.", "Pick the project type.")], [f.service, f.service.value ? "" : T("اختر الخدمة.", "Pick a service.")],
        [f.country, f.country.value ? "" : T("اختر الدولة.", "Pick the country.")], [f.area, +f.area.value >= 5 ? "" : T("اكتب المساحة بالأمتار المربعة.", "Enter the area in square metres.")],
        [f.name, f.name.value.trim().length >= 2 ? "" : T("اكتب اسمك.", "Enter your name.")], [f.whatsapp, /^\+?[\d\s-]{9,16}$/.test(f.whatsapp.value.trim()) ? "" : T("اكتب رقم واتساب صحيح مع مقدمة الدولة.", "Enter a valid WhatsApp number with country code.")]];
      checks.forEach(([el, m]) => err(el, m));
      const bad = checks.find(([, m]) => m);
      if (bad) { bad[0].focus(); return; }
      const d = { type: "brief", name: f.name.value.trim(), whatsapp: f.whatsapp.value.trim(), spaceType: f.spaceType.value, service: f.service.value, country: f.country.value, area: f.area.value, notes: T("طلب سريع من الموقع", "Quick request from the website") };
      const btn = $("button[type=submit]", f), st = $(".form-status", f);
      btn.disabled = true;
      const wa = T(`مرحبًا O.G Design، أرسلت طلبًا سريعًا.\nالاسم: ${d.name}\nالمشروع: ${d.spaceType}، ${d.area} م²\nالخدمة: ${d.service}\nالدولة: ${d.country}`, `Hello O.G Design, I sent a quick request.\nName: ${d.name}\nProject: ${DICT[d.spaceType] || d.spaceType}, ${d.area} m²\nService: ${DICT[d.service] || d.service}\nCountry: ${DICT[d.country] || d.country}`);
      try {
        await send(d);
        f.reset();
        goThanks(T("وصلنا طلبك.", "We’ve received your request."), T("نتواصل معك على واتساب خلال يوم عمل لنكمل التفاصيل.", "We’ll contact you on WhatsApp within one working day to go through the details."), wa);
      } catch (er) { st.innerHTML = failMsg(er, T("الإرسال", "Sending")) + waBtn(wa); }
      finally { btn.disabled = false; }
    });
  })();

  route();
})();
