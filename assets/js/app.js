(() => {
  "use strict";
  const C = window.OG_CONFIG, P = window.PROJECTS || [], B = window.BRIEF;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hasGsap = () => !!window.gsap && !reduce;
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const CAT = { villa: "فلل", residential: "شقق ومنازل", commercial: "محلات تجارية", medical: "عيادات" };
  const waLink = (text) => `https://wa.me/${C.whatsapp}${text ? "?text=" + encodeURIComponent(text) : ""}`;

  /* ---------------- static bits ---------------- */
  $("#year").textContent = new Date().getFullYear();
  $$("[data-count]").forEach((e) => (e.textContent = new Intl.NumberFormat("ar").format(P.length)));
  $$("[data-price]").forEach((e) => (e.textContent = C.consultPriceUSD));
  $$("[data-wa]").forEach((a) => (a.href = waLink("مرحبًا O.G Design، أود الاستفسار عن مشروع.")));
  $$("[data-wa-num]").forEach((e) => (e.textContent = C.whatsappDisplay));
  $$("[data-mail]").forEach((a) => (a.href = "mailto:" + C.email));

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
      <img src="${p.thumb}" alt="${esc(p.ar)}" width="900" height="${Math.round(900 * p.ratio)}" ${lazy ? 'loading="lazy"' : ""} decoding="async">
      <span class="cap"><strong>${esc(p.ar)}</strong><small>${CAT[p.cat]}</small></span>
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

  /* ---------------- project page + lightbox ---------------- */
  let lbList = [], lbIdx = 0, lbReturn = null;
  const renderProject = (id) => {
    const i = P.findIndex((p) => p.id === id);
    if (i < 0) return false;
    const p = P[i], prev = P[(i - 1 + P.length) % P.length], next = P[(i + 1) % P.length];
    $("#project").innerHTML = `
      <div class="project-head">
        <div><h1>${esc(p.ar)}</h1><p class="en" lang="en" translate="no">${esc(p.en)}</p></div>
        <div class="project-meta">
          <span class="chip is-on" aria-hidden="true">${CAT[p.cat]}</span>
          ${p.behance ? `<a class="btn btn-line" href="${p.behance}" target="_blank" rel="noopener">المشروع كاملًا على Behance</a>` : ""}
          <a class="btn btn-solid" href="#/start">صمّم مشروعًا مشابهًا</a>
        </div>
      </div>
      <div class="gallery">${p.images.map((src, k) => `<button type="button" data-k="${k}" aria-label="تكبير الصورة ${k + 1}"><img src="${src}" alt="${esc(p.ar)} – لقطة ${k + 1}" width="1800" height="${Math.round(1800 * p.ratio)}" ${k ? 'loading="lazy"' : 'fetchpriority="high"'} decoding="async"></button>`).join("")}</div>
      <nav class="project-nav" aria-label="مشاريع أخرى">
        <a href="#/work/${prev.id}"><small>المشروع السابق</small><strong>${esc(prev.ar)}</strong></a>
        <a href="#/work/${next.id}" style="text-align:left"><small>المشروع التالي</small><strong>${esc(next.ar)}</strong></a>
      </nav>`;
    lbList = p.images;
    $$(".gallery button").forEach((b) => b.addEventListener("click", () => openLb(+b.dataset.k, b)));
    document.title = `${p.ar} — O.G Design Studio`;
    return true;
  };
  const lb = $("#lightbox"), lbImg = $("#lb-img");
  const showLb = () => { lbImg.src = lbList[lbIdx]; lbImg.alt = `صورة ${lbIdx + 1} من ${lbList.length}`; };
  const openLb = (k, from) => { lbIdx = k; lbReturn = from; showLb(); lb.hidden = false; document.body.style.overflow = "hidden"; $(".lb-close").focus(); };
  const closeLb = () => { lb.hidden = true; document.body.style.overflow = ""; lbReturn?.focus(); };
  const stepLb = (d) => { lbIdx = (lbIdx + d + lbList.length) % lbList.length; showLb(); };
  $(".lb-close").addEventListener("click", closeLb);
  $(".lb-prev").addEventListener("click", () => stepLb(1));   // RTL: right arrow = previous visually
  $(".lb-next").addEventListener("click", () => stepLb(-1));
  lb.addEventListener("click", (e) => { if (e.target === lb) closeLb(); });
  document.addEventListener("keydown", (e) => {
    if (lb.hidden) return;
    if (e.key === "Escape") closeLb();
    if (e.key === "ArrowLeft") stepLb(1);
    if (e.key === "ArrowRight") stepLb(-1);
  });

  /* ---------------- spaces, chip counts, field gallery ---------------- */
  const SPACES = [
    { cat: "residential", title: "شقق ومنازل", note: "أكثر من 245 شقة سكنية", cover: 3 },
    { cat: "villa", title: "فلل", note: "49 فيلا سكنية", cover: 16 },
    { cat: "commercial", title: "محلات تجارية", note: "39 محلًا تجاريًا", cover: 20 },
    { cat: "medical", title: "عيادات", note: "عيادات ومراكز طبية", cover: 1 }
  ];
  $("#spaces").innerHTML = SPACES.map((s) => {
    const p = P.find((x) => x.id === s.cover) || P.find((x) => x.cat === s.cat);
    return `<a class="space" href="#/work?f=${s.cat}"><img src="${p ? p.thumb : ""}" alt="" width="900" height="1200" loading="lazy" decoding="async"><span class="sp"><strong>${s.title}</strong><small>${s.note}</small></span></a>`;
  }).join("");
  $$(".chip").forEach((c) => {
    const f = c.dataset.filter, n = f === "all" ? P.length : P.filter((p) => p.cat === f).length;
    c.insertAdjacentHTML("beforeend", `<span class="n" aria-hidden="true">${n}</span>`);
  });
  const FIELD = Array.from({ length: 18 }, (_, i) => `assets/field/${String(i + 1).padStart(2, "0")}.webp`);
  $("#field-grid").innerHTML = FIELD.map((src, k) => `<button type="button" data-k="${k}" aria-label="تكبير صورة الموقع ${k + 1}"><img src="${src}" alt="لقطة من الإشراف الميداني ${k + 1}" width="900" height="1600" loading="lazy" decoding="async"></button>`).join("");
  $$("#field-grid button").forEach((b) => b.addEventListener("click", () => { lbList = FIELD; openLb(+b.dataset.k, b); }));

  /* ---------------- mobile menu ---------------- */
  const menuBtn = $(".menu-btn"), mnav = $("#mobile-nav");
  const setMenu = (open) => { menuBtn.setAttribute("aria-expanded", open); mnav.hidden = !open; document.body.style.overflow = open ? "hidden" : ""; };
  menuBtn.addEventListener("click", () => setMenu(menuBtn.getAttribute("aria-expanded") !== "true"));
  $$("#mobile-nav a").forEach((a) => a.addEventListener("click", () => setMenu(false)));

  /* ---------------- router + curtain transition ---------------- */
  const TITLES = { home: "O.G Design Studio — تصميم داخلي وخارجي وإظهار معماري", work: "أعمالنا — O.G Design Studio", site: "الإشراف الميداني — O.G Design Studio", about: "من نحن — O.G Design Studio", start: "ابدأ مشروعك — O.G Design Studio", consult: "استشارة مدفوعة — O.G Design Studio", thanks: "شكرًا — O.G Design Studio" };
  let current = null, busy = false, first = true;
  const parse = () => {
    const h = location.hash.replace(/^#\/?/, "");
    const [path, query] = h.split("?");
    const parts = path.split("/").filter(Boolean);
    const q = new URLSearchParams(query || "");
    if (!parts.length) return { view: "home" };
    if (parts[0] === "work" && parts[1]) return { view: "project", id: +parts[1] };
    if (["work", "site", "about", "start", "consult", "thanks"].includes(parts[0])) return { view: parts[0], q };
    return { view: "home" };
  };
  const show = (r) => {
    if (r.view === "project" && !renderProject(r.id)) r = { view: "work" };
    $$(".view").forEach((v) => (v.hidden = v.dataset.view !== r.view));
    $$(".nav a, .mobile-nav a").forEach((a) => {
      const target = a.getAttribute("href").replace("#/", "") || "home";
      const on = target === r.view || (r.view === "project" && target === "work");
      on ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current");
    });
    if (r.view !== "project") document.title = TITLES[r.view] || TITLES.home;
    if (r.view === "work") applyFilter(r.q?.get("f") || "all");
    if (r.view === "start") Wizard.mount();
    window.scrollTo(0, 0);
    current = r.view;
    if (!first) $("#main").focus({ preventScroll: true });
    revealView(r.view);
    window.Live?.onView(r.view);
  };
  const curtain = $(".curtain"), curtainLogo = $(".curtain img");
  const route = () => {
    const r = parse();
    if (first || !hasGsap()) { show(r); if (first) intro(); first = false; return; }
    if (busy) { gsap.killTweensOf([curtain, curtainLogo]); }
    busy = true;
    gsap.timeline({ onComplete: () => { busy = false; gsap.set(curtain, { visibility: "hidden" }); } })
      .set(curtain, { y: 0, yPercent: 100, visibility: "visible" })
      .to(curtain, { yPercent: 0, duration: .42, ease: "power3.inOut" })
      .to(curtainLogo, { opacity: 1, duration: .18 }, "-=.12")
      .add(() => show(r))
      .to(curtainLogo, { opacity: 0, duration: .15 }, "+=.08")
      .to(curtain, { yPercent: -100, duration: .5, ease: "power3.inOut" }, "<");
  };
  window.addEventListener("hashchange", route);

  /* ---------------- motion ---------------- */
  function intro() {
    if (!hasGsap() || current !== "home") return;
    gsap.timeline()
      .from(".hero-media img", { scale: 1.18, duration: 1.8, ease: "expo.out" })
      .from(".hero-media", { clipPath: "inset(18% 12% 18% 12%)", duration: 1.3, ease: "expo.inOut" }, 0)
      .from(".hero-title", { yPercent: 40, opacity: 0, duration: 1, ease: "expo.out" }, .55)
      .from(".hero-sub, .hero-actions", { y: 20, opacity: 0, duration: .8, stagger: .1, ease: "power3.out" }, .85);
  }
  let io;
  function revealView(view) {
    if (!hasGsap() || !("IntersectionObserver" in window)) return;
    io?.disconnect();
    const items = $$(`[data-view="${view}"] .block h2, [data-view="${view}"] .featured .card, [data-view="${view}"] .services li, [data-view="${view}"] .process li, [data-view="${view}"] .cta-band > *, [data-view="${view}"] .ceo-body > *, [data-view="${view}"] .space, [data-view="${view}"] .site-teaser-copy > *, [data-view="${view}"] .reels figure, [data-view="${view}"] .field-grid button`);
    gsap.set(items, { opacity: 0, y: 26 });
    io = new IntersectionObserver((entries) => {
      const vis = entries.filter((e) => e.isIntersecting).map((e) => e.target);
      if (!vis.length) return;
      vis.forEach((el) => io.unobserve(el));
      gsap.to(vis, { opacity: 1, y: 0, duration: .8, stagger: .07, ease: "power3.out" });
    }, { rootMargin: "0px 0px -8% 0px" });
    items.forEach((el) => io.observe(el));
  }

  /* ---------------- submission ---------------- */
  async function send(payload) {
    payload.submittedAt = new Date().toISOString();
    payload.page = location.href;
    payload.timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (!C.endpoint) throw new Error("no-endpoint");
    await fetch(C.endpoint, { method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(payload) });
  }
  const goThanks = (title, text, waText) => {
    $("#thanks-title").textContent = title;
    $("#thanks-text").textContent = text;
    $("#thanks-wa").href = waLink(waText);
    location.hash = "#/thanks";
  };

  /* ---------------- consultation form ---------------- */
  const cf = $("#consult-form");
  const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
  $("#tz-hint").textContent = `المواعيد بتوقيتك المحلي (${tz}). نعمل عادة من 10 صباحًا حتى 9 مساءً بتوقيت فلسطين.`;
  const minDate = new Date(Date.now() + 24 * 3600e3); minDate.setMinutes(0);
  const toLocalInput = (d) => new Date(d.getTime() - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 16);
  $$('#consult-form input[type=datetime-local]').forEach((i) => (i.min = toLocalInput(minDate)));
  const fmtSlot = (v) => v ? new Intl.DateTimeFormat("ar", { dateStyle: "full", timeStyle: "short" }).format(new Date(v)) : "";

  const setErr = (field, msg) => {
    const box = field.closest(".field") || field.closest("fieldset");
    if (!box) return;
    box.classList.toggle("invalid", !!msg);
    const p = box.querySelector(".err");
    if (p) { p.textContent = msg || ""; p.hidden = !msg; }
    if (field.setAttribute) field.setAttribute("aria-invalid", !!msg);
  };
  const validators = {
    name: (v) => v.trim().split(/\s+/).length >= 3 ? "" : "اكتب الاسم الثلاثي، مثال: محمد أحمد علي.",
    whatsapp: (v) => /^\+?[\d\s-]{9,16}$/.test(v.trim()) ? "" : "اكتب رقم واتساب صحيح مع مقدمة الدولة، مثال: ‎+970 59 000 0000.",
    email: (v, req) => !v.trim() ? (req ? "اكتب بريدك الإلكتروني لنرسل لك رابط Zoom." : "") : (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? "" : "صيغة البريد غير صحيحة، مثال: name@example.com."),
    required: (v) => v.trim() ? "" : "هذا الحقل مطلوب."
  };
  cf.addEventListener("submit", async (e) => {
    e.preventDefault();
    const f = cf.elements; let firstBad = null;
    const check = (el, msg) => { setErr(el, msg); if (msg && !firstBad) firstBad = el; };
    check(f.name, validators.name(f.name.value));
    check(f.whatsapp, validators.whatsapp(f.whatsapp.value));
    check(f.email, validators.email(f.email.value, true));
    check(f.projectType, validators.required(f.projectType.value));
    check(f.details, validators.required(f.details.value));
    check(f.slot1, f.slot1.value ? "" : "اختر الموعد المفضل.");
    if (firstBad) { firstBad.focus(); return; }
    const btn = cf.querySelector("button[type=submit]"), status = cf.querySelector(".form-status");
    btn.disabled = true; btn.textContent = "جارٍ الحجز…"; status.textContent = "";
    const data = {
      type: "consultation", name: f.name.value.trim(), whatsapp: f.whatsapp.value.trim(), email: f.email.value.trim(),
      projectType: f.projectType.value, details: f.details.value.trim(), problem: f.problem.value.trim(),
      slot1: fmtSlot(f.slot1.value), slot2: fmtSlot(f.slot2.value), priceUSD: C.consultPriceUSD
    };
    const wa = `مرحبًا O.G Design، حجزت استشارة مدفوعة (${C.consultPriceUSD}$ / ساعة عبر Zoom).\nالاسم: ${data.name}\nالمشروع: ${data.projectType}\nالموعد المفضل: ${data.slot1}${data.slot2 ? "\nموعد بديل: " + data.slot2 : ""}`;
    try {
      await send(data);
      cf.reset();
      goThanks("وصلنا طلب الاستشارة.", "سنؤكد موعدك على واتساب ونرسل لك طريقة الدفع، ثم رابط Zoom بعد الدفع.", wa);
    } catch (err) {
      status.textContent = err.message === "no-endpoint" ? "الحجز عبر الموقع غير مفعّل بعد. أرسل طلبك على واتساب وسنؤكد موعدك." : "لم يصل الطلب بسبب مشكلة في الاتصال. حاول مرة أخرى أو أرسله على واتساب.";
      status.insertAdjacentHTML("beforeend", ` <a class="link" href="${waLink(wa)}" target="_blank" rel="noopener">أرسل على واتساب</a>`);
    } finally { btn.disabled = false; btn.textContent = "احجز الاستشارة"; }
  });

  /* ---------------- project questionnaire (wizard) ---------------- */
  const Wizard = (() => {
    const KEY = "og-brief-v1";
    let state = JSON.parse(localStorage.getItem(KEY) || "{}");
    let step = state._step || 0, mounted = false;
    const save = () => { state._step = step; localStorage.setItem(KEY, JSON.stringify(state)); };
    const form = $("#brief");

    const pills = (name, items, type = "radio") => `<div class="options">${items.map((it) => {
      const [val, label] = Array.isArray(it) ? it : [it, it];
      return `<label class="opt-pill"><input type="${type}" name="${name}" value="${esc(val)}"><span>${esc(label)}</span></label>`;
    }).join("")}</div>`;

    const STEPS = [
      { title: "عرّفنا بك", intro: "نستخدم هذه البيانات فقط للتواصل معك بخصوص مشروعك.", html: () => `
        <div class="field"><label for="b-name">الاسم الثلاثي</label><input id="b-name" name="name" autocomplete="name" placeholder="مثال: محمد أحمد علي…"><p class="err" hidden></p></div>
        <div class="row2">
          <div class="field"><label for="b-wa">رقم واتساب مع المقدمة</label><input id="b-wa" name="whatsapp" type="tel" inputmode="tel" autocomplete="tel" dir="ltr" placeholder="+970 59…"><p class="err" hidden></p></div>
          <div class="field"><label for="b-email">البريد الإلكتروني <span class="opt">(اختياري)</span></label><input id="b-email" name="email" type="email" autocomplete="email" spellcheck="false" dir="ltr" placeholder="name@example.com"><p class="err" hidden></p></div>
        </div>`,
        validate: (f) => ({ name: validators.name(f.name.value), whatsapp: validators.whatsapp(f.whatsapp.value), email: validators.email(f.email.value, false) }) },

      { title: "ماذا تريد أن نصمّم؟", intro: "اختر نطاق العمل والخدمة الأقرب لما تحتاجه.", html: () => `
        <fieldset data-for="scope"><legend>نطاق التصميم (يمكنك اختيار أكثر من واحد)</legend>${pills("scope", B.scopes, "checkbox")}<p class="err" hidden></p></fieldset>
        <fieldset data-for="service"><legend>الخدمة المطلوبة</legend><div class="opt-cards">${B.services.map(([v, t, d]) =>
          `<label class="opt-card"><input type="radio" name="service" value="${v}"><strong>${t}</strong><small>${d}</small></label>`).join("")}</div><p class="err" hidden></p></fieldset>`,
        validate: (f) => ({ scope: $$("input[name=scope]:checked", f).length ? "" : "اختر نطاقًا واحدًا على الأقل.", service: f.service.value ? "" : "اختر الخدمة المطلوبة." }) },

      { title: "حدّثنا عن المساحة", intro: "كلما كانت المعلومات أدق، كان عرضنا وتصوّرنا أقرب لمشروعك.", html: () => `
        <fieldset data-for="spaceType"><legend>نوع المساحة</legend>${pills("spaceType", B.spaceTypes.map(([a]) => a))}<p class="err" hidden></p></fieldset>
        <fieldset data-for="rooms"><legend>الفراغات المطلوب تصميمها</legend>${pills("rooms", B.rooms.map(([a]) => a), "checkbox")}<p class="err" hidden></p></fieldset>
        <div class="row3">
          <div class="field"><label for="b-area">المساحة التقريبية (م²)</label><input id="b-area" name="area" type="number" inputmode="numeric" min="5" max="20000" placeholder="مثال: 220"><p class="err" hidden></p></div>
          <div class="field"><label for="b-floors">عدد الطوابق</label><select id="b-floors" name="floors"><option value="">اختر…</option><option>طابق واحد</option><option>طابقان</option><option>ثلاثة طوابق</option><option>أربعة طوابق أو أكثر</option><option>جزء من طابق (شقة أو محل)</option></select><p class="err" hidden></p></div>
          <div class="field"><label for="b-basement">قبو أو روف</label><select id="b-basement" name="extraLevels"><option value="">لا يوجد</option><option>قبو</option><option>روف</option><option>قبو وروف</option></select></div>
        </div>
        <fieldset data-for="garden"><legend>هل توجد حديقة أو ساحة خارجية؟</legend>${pills("garden", ["نعم، حديقة", "ساحة أو تراس فقط", "لا يوجد"])}<p class="err" hidden></p></fieldset>
        <fieldset data-for="neighbors"><legend>هل يوجد جيران ملاصقون للمبنى؟</legend>${pills("neighbors", ["لا، المبنى مستقل", "من جهة واحدة", "من جهتين", "من ثلاث جهات", "داخل عمارة"])}<p class="err" hidden></p></fieldset>
        <fieldset><legend>الواجهة الرئيسية تطل على <span class="opt">(اختياري)</span></legend>${pills("facing", ["الشمال", "الجنوب", "الشرق", "الغرب", "لا أعرف"])}</fieldset>
        <div class="field"><label for="b-occ">من سيستخدم المكان؟ <span class="opt">(اختياري)</span></label><input id="b-occ" name="occupants" placeholder="مثال: عائلة من 5 أفراد، طفلان صغيران…"></div>`,
        validate: (f) => ({
          spaceType: f.spaceType.value ? "" : "اختر نوع المساحة.",
          rooms: $$("input[name=rooms]:checked", f).length ? "" : "اختر فراغًا واحدًا على الأقل.",
          area: +f.area.value >= 5 ? "" : "اكتب المساحة بالأمتار المربعة، مثال: 220.",
          floors: f.floors.value ? "" : "اختر عدد الطوابق.",
          garden: f.garden.value ? "" : "اختر إجابة.",
          neighbors: f.neighbors.value ? "" : "اختر إجابة."
        }) },

      { title: "أين يقع المشروع؟", intro: "الموقع يساعدنا على فهم المناخ والإطلالات واتجاه الشمس.", html: () => `
        <div class="row2">
          <div class="field"><label for="b-country">الدولة أو المنطقة</label><select id="b-country" name="country"><option value="">اختر…</option>${B.countries.map((c) => `<option>${c}</option>`).join("")}</select><p class="err" hidden></p></div>
          <div class="field"><label for="b-city">المدينة أو البلدة</label><input id="b-city" name="city" autocomplete="address-level2" placeholder="مثال: طولكرم…"><p class="err" hidden></p></div>
        </div>
        <div class="field"><label for="b-addr">الحي والعنوان بالتفصيل</label><input id="b-addr" name="address" autocomplete="street-address" placeholder="مثال: ضاحية ذنابة، قرب مسجد…"><p class="err" hidden></p></div>
        <div class="field"><label for="b-map">رابط الموقع على خرائط Google <span class="opt">(اختياري)</span></label><input id="b-map" name="mapLink" type="url" inputmode="url" dir="ltr" spellcheck="false" placeholder="https://maps.app.goo.gl/…"></div>
        <fieldset><legend>طبيعة الموقع <span class="opt">(اختياري)</span></legend>${pills("siteNature", ["داخل المدينة", "ضاحية هادئة", "قرية أو ريف", "إطلالة جبلية", "قريب من البحر"], "checkbox")}</fieldset>`,
        validate: (f) => ({ country: f.country.value ? "" : "اختر الدولة أو المنطقة.", city: validators.required(f.city.value), address: validators.required(f.address.value) }) },

      { title: "أين وصل المشروع؟", intro: "مرحلة التشطيب تحدد ما يمكن تعديله وكيف نخطط لك.", html: () => `
        <fieldset data-for="stage"><legend>المرحلة الحالية</legend>${pills("stage", B.stages)}<p class="err" hidden></p></fieldset>
        <fieldset data-for="timeline"><legend>متى تريد البدء؟</legend>${pills("timeline", ["فورًا", "خلال شهر", "خلال 1–3 أشهر", "بعد 3 أشهر", "ما زلت أستكشف"])}<p class="err" hidden></p></fieldset>
        <fieldset><legend>الميزانية التقريبية للتنفيذ <span class="opt">(اختياري)</span></legend>${pills("budget", ["أقل من 10,000$", "10,000–30,000$", "30,000–70,000$", "70,000–150,000$", "أكثر من 150,000$", "أفضّل مناقشتها"])}</fieldset>
        <fieldset><legend>هل لديك مخططات للمبنى؟ <span class="opt">(اختياري)</span></legend>${pills("plans", ["نعم، أوتوكاد", "نعم، PDF أو صور", "لا يوجد"])}</fieldset>`,
        validate: (f) => ({ stage: f.stage.value ? "" : "اختر مرحلة المشروع.", timeline: f.timeline.value ? "" : "اختر موعد البدء." }) },

      { title: "ما الذي يشبه ذوقك؟", intro: "اختر ستايلًا أو اثنين، ثم لوحة الألوان الأقرب لك. الصور من مشاريع صمّمناها.", html: () => `
        <fieldset data-for="styles"><legend>الستايل (حتى اختيارين)</legend><div class="styles">${B.styles.map((s) => `
          <label class="style-card"><input type="checkbox" name="styles" value="${s.id}" aria-label="${s.ar}"><img src="${s.img}" alt="" width="700" height="875" loading="lazy"><span class="tick" aria-hidden="true">✓</span><span class="lbl"><strong>${s.ar}</strong><small>${s.note}</small></span></label>`).join("")}</div><p class="err" hidden></p></fieldset>
        <fieldset data-for="palette"><legend>لوحة الألوان</legend><div class="palettes">${B.palettes.map((p) => `
          <label class="palette"><input type="radio" name="palette" value="${p.id}"><span class="sw" aria-hidden="true">${p.sw.map((c) => `<i style="background:${c}"></i>`).join("")}</span><strong>${p.ar}</strong></label>`).join("")}</div><p class="err" hidden></p></fieldset>`,
        after: (f) => $$("input[name=styles]", f).forEach((i) => i.addEventListener("change", () => {
          const on = $$("input[name=styles]:checked", f);
          if (on.length > 2) { i.checked = false; setErr(i, "يمكنك اختيار ستايلين كحد أقصى."); } else setErr(i, "");
        })),
        validate: (f) => ({ styles: $$("input[name=styles]:checked", f).length ? "" : "اختر ستايلًا واحدًا على الأقل.", palette: f.palette.value ? "" : "اختر لوحة ألوان." }) },

      { title: "نماذج أولية بالذكاء الاصطناعي", intro: "نولّد لك 4 تصورات أولية من اختياراتك، واحدًا تلو الآخر. اختر الأقرب لذوقك بمجرد ظهوره. هذه تصورات إلهام سريعة، والتصميم النهائي يعدّه فريقنا.", html: () => `
        <div class="concepts" id="concepts"></div>
        <p class="err" id="concept-err" hidden></p>
        <button type="button" class="btn btn-line" id="regen">ولّد تصورات أخرى</button>
        <p class="ai-note">تُولَّد الصور بخدمة ذكاء اصطناعي مجانية تسمح بصورة كل 45 ثانية تقريبًا، فقد تستغرق التصورات الأربعة حتى 3 دقائق.</p>`,
        after: () => { renderConcepts(false); $("#regen").addEventListener("click", () => renderConcepts(true)); },
        validate: () => ({ concept: state.concept ? "" : "اختر التصور الأقرب لك، أو انتظر حتى يكتمل التحميل." }) },

      { title: "ملاحظات أخيرة", intro: "راجع ملخص طلبك، وأضف أي تفصيل يهمك.", html: () => `
        <div class="field"><label for="b-notes">ملاحظات إضافية <span class="opt">(اختياري)</span></label><textarea id="b-notes" name="notes" rows="5" placeholder="مثال: نحب الإضاءة الدافئة، ونحتاج مساحة تخزين كبيرة في المطبخ…"></textarea></div>
        <div class="summary" id="summary"></div>
        <p style="margin-top:20px"><label class="check"><input type="checkbox" name="consent" value="yes"><span>أوافق على أن يتواصل معي فريق O.G Design على واتساب بخصوص طلبي.</span></label></p>
        <p class="err" id="consent-err" hidden></p>`,
        after: () => renderSummary(),
        validate: (f) => ({ consent: f.consent.checked ? "" : "وافق على التواصل لنتمكن من الرد عليك." }) }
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
    const render = (dir = 0) => {
      const s = STEPS[step];
      form.innerHTML = `<div class="step"><h2 tabindex="-1">${s.title}</h2><p class="step-intro">${s.intro}</p>${s.html()}
        <div class="step-actions">
          ${step ? '<button type="button" class="btn btn-line" data-back>السابق</button>' : "<span></span>"}
          <button type="submit" class="btn btn-solid">${step === STEPS.length - 1 ? "أرسل الطلب" : "التالي"}</button>
        </div><p class="form-status" role="status" aria-live="polite"></p></div>`;
      fill();
      s.after?.(form);
      $("#progress-bar").style.width = `${((step + 1) / STEPS.length) * 100}%`;
      $("#step-count").textContent = `الخطوة ${step + 1} من ${STEPS.length}`;
      $("[data-back]", form)?.addEventListener("click", () => { collect(); step--; render(-1); });
      if (dir) { $(".step h2", form).focus({ preventScroll: true }); $("#wizard").scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" }); }
      if (dir && hasGsap()) gsap.from(".step", { x: dir * -40, opacity: 0, duration: .45, ease: "power3.out" });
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
    const buildPrompts = () => {
      const styles = B.styles.filter((s) => (state.styles || []).includes(s.id));
      const pal = B.palettes.find((p) => p.id === state.palette);
      const space = en(B.spaceTypes, state.spaceType) || "home";
      const rooms = (state.rooms || []).map((r) => en(B.rooms, r)).filter(Boolean);
      const views = [];
      const scope = state.scope || [];
      if (scope.includes("interior") || !scope.length) (rooms.length ? rooms : ["main space"]).forEach((r) => views.push(`${space} ${r} interior`));
      if (scope.includes("exterior")) views.push(`${space} exterior facade, ${state.floors || ""} building, Mediterranean light`);
      if (scope.includes("landscape")) views.push(`${space} landscaped garden, outdoor seating, pergola`);
      const out = [];
      for (let i = 0; i < 4; i++) {
        const st = styles[i % styles.length] || B.styles[0];
        out.push(`${views[i % views.length]}, ${st.prompt}, ${pal ? pal.prompt : ""}, about ${state.area || 150} square meters, photorealistic architectural visualization, corona render, natural daylight, wide angle, high detail`);
      }
      return out;
    };
    let genRun = 0;
    function renderConcepts(fresh) {
      const box = $("#concepts"); if (!box) return;
      if (fresh || !state.conceptSet) {
        const seed = Math.floor(Math.random() * 1e6);
        state.conceptSet = buildPrompts().map((p, i) => `${C.aiImageBase}${encodeURIComponent(p)}?width=1024&height=768&nologo=true&model=flux&seed=${seed + i}`);
        state.concept = "";
        save();
      }
      box.innerHTML = state.conceptSet.map((url, i) => `
        <button type="button" class="concept" aria-pressed="${state.concept === url}" aria-label="التصور ${i + 1}" data-url="${esc(url)}">
          <span class="loading">في الدور…</span><img alt="تصور أولي ${i + 1} مولّد بالذكاء الاصطناعي" width="1024" height="768"><span class="pick">اخترته</span>
        </button>`).join("");
      const run = ++genRun; // cancels an older queue when the client regenerates
      const btns = $$(".concept", box);
      (async () => {
        for (const b of btns) {
          const img = $("img", b), msg = $(".loading", b);
          for (let tries = 0; tries < 6 && run === genRun; tries++) {
            try {
              msg.textContent = "جارٍ التوليد…";
              const r = await fetch(b.dataset.url);
              if (r.ok && /^image\//.test(r.headers.get("content-type") || "")) {
                img.src = URL.createObjectURL(await r.blob());
                await img.decode().catch(() => {});
                img.classList.add("loaded"); msg.remove();
                break;
              }
            } catch (_) { /* network hiccup: wait and retry */ }
            // free engine allows about one image every 45 s per visitor
            for (let s = 46; s > 0 && run === genRun; s--) { msg.textContent = `في الانتظار… التصور التالي خلال ${s} ث`; await new Promise((ok) => setTimeout(ok, 1000)); }
          }
          if (run !== genRun) return;
          if (!img.classList.contains("loaded")) msg.textContent = "تعذّر التوليد الآن. اضغط «ولّد تصورات أخرى» بعد قليل.";
        }
      })();
      btns.forEach((b) => {
        const img = $("img", b);
        b.addEventListener("click", () => {
          if (!img.classList.contains("loaded")) return;
          state.concept = b.dataset.url; save();
          $$(".concept", box).forEach((x) => x.setAttribute("aria-pressed", x === b));
          $("#concept-err").hidden = true;
        });
      });
    }

    /* --- summary + submit --- */
    const svc = () => (B.services.find(([v]) => v === state.service) || [, ""])[1];
    const list = (a) => (Array.isArray(a) ? a.join("، ") : a) || "—";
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
        styles: list(styles), palette: pal ? pal.ar : "", concept: state.concept || "", notes: state.notes || ""
      };
    }
    function renderSummary() {
      const d = payload();
      const rows = [["الاسم", d.name], ["واتساب", d.whatsapp], ["البريد", d.email || "—"], ["الخدمة", d.service], ["النطاق", d.scope],
        ["المساحة", `${d.spaceType}، ${d.area} م²، ${d.floors}`], ["الفراغات", d.rooms], ["الحديقة", d.garden], ["الجيران", d.neighbors],
        ["الموقع", `${d.city}، ${d.country} — ${d.address}`], ["المرحلة", d.stage], ["البدء", d.timeline], ["الستايل", d.styles], ["الألوان", d.palette]];
      $("#summary").innerHTML = `<dl>${rows.map(([k, v]) => `<dt>${k}</dt><dd dir="auto">${esc(v || "—")}</dd>`).join("")}</dl>` +
        (d.concept ? `<img src="${esc(d.concept)}" alt="التصور الذي اخترته" width="1024" height="768" style="margin-top:16px;border-radius:10px">` : "");
    }
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      collect();
      const ok = showErrors(STEPS[step].validate(form));
      if (!ok) return;
      if (step < STEPS.length - 1) { step++; save(); render(1); return; }
      const btn = $("button[type=submit]", form), status = $(".form-status", form);
      btn.disabled = true; btn.textContent = "جارٍ الإرسال…";
      const d = payload();
      const wa = `مرحبًا O.G Design، أرسلت طلب تصميم من الموقع.\nالاسم: ${d.name}\nالخدمة: ${d.service}\nالمساحة: ${d.spaceType}، ${d.area} م²\nالموقع: ${d.city}، ${d.country}\nالمرحلة: ${d.stage}\nالستايل: ${d.styles} — ${d.palette}`;
      try {
        await send(d);
        localStorage.removeItem(KEY); state = {}; step = 0; mounted = false;
        goThanks("وصلنا طلبك.", "سنراجع تفاصيل مشروعك ونتواصل معك على واتساب خلال يوم عمل لنحدد الخطوة التالية.", wa);
      } catch (err) {
        status.innerHTML = (err.message === "no-endpoint" ? "الإرسال عبر الموقع غير مفعّل بعد. أرسل طلبك على واتساب." : "لم يصل الطلب بسبب مشكلة في الاتصال. حاول مرة أخرى أو أرسله على واتساب.") +
          ` <a class="link" href="${waLink(wa)}" target="_blank" rel="noopener">أرسل على واتساب</a>`;
      } finally { btn.disabled = false; btn.textContent = "أرسل الطلب"; }
    });
    form.addEventListener("input", (e) => { if (e.target.name) setErr(e.target, ""); });
    form.addEventListener("change", () => collect());
    return { mount() { if (!mounted) { mounted = true; render(0); } } };
  })();

  route();
})();
