/* O.G Design Studio: client account (email one-time code login + project tracking) and app install */
(() => {
  const C = window.OG_CONFIG || {};
  const EN = window.LANG === "en";
  const T = (ar, en) => (EN ? en : ar);
  const $ = (s, r = document) => r.querySelector(s);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const KEY = "og-account";
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } };
  const save = (o) => { try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) {} };
  let st = load(), view = st.token ? "dash" : "email", data = null, loading = false;

  const api = async (body) => {
    const ctl = new AbortController(), tm = setTimeout(() => ctl.abort(), 30000);
    try {
      const r = await fetch(C.endpoint, { method: "POST", redirect: "follow", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(body), signal: ctl.signal });
      return await r.json();
    } catch (e) { return { ok: false, error: "network" }; } finally { clearTimeout(tm); }
  };
  const ERR = {
    "bad-email": T("اكتب بريدًا إلكترونيًا صحيحًا.", "Enter a valid email address."),
    unknown: T("هذا البريد غير مرتبط بمشروع لدينا بعد. استخدم نفس البريد الذي سجّلت به مشروعك، أو راسلنا على واتساب.", "This email isn't linked to a project yet. Use the email you registered your project with, or message us on WhatsApp."),
    rate: T("طلبت رموزًا كثيرة. حاول بعد ربع ساعة.", "Too many codes requested. Try again in 15 minutes."),
    busy: T("الخدمة مشغولة الآن. حاول بعد قليل.", "The service is busy. Please try again shortly."),
    wrong: T("الرمز غير صحيح. تأكد منه وحاول مجددًا.", "That code is incorrect. Check it and try again."),
    expired: T("انتهت صلاحية الرمز. اطلب رمزًا جديدًا.", "The code has expired. Request a new one."),
    network: T("تعذّر الاتصال. تأكد من الإنترنت وحاول مجددًا.", "Couldn't connect. Check your connection and try again.")
  };
  const waLink = () => (C.whatsapp ? "https://wa.me/" + String(C.whatsapp).replace(/\D/g, "") : "#");

  function render() {
    const root = $("#acc-root");
    if (!root) return;
    if (view === "email") {
      root.innerHTML = `
        <h2>${T("تسجيل الدخول", "Sign in")}</h2>
        <p class="acc-lead">${T("اكتب البريد الذي سجّلت به مشروعك، وسنرسل لك رمز دخول من 6 أرقام. لا كلمة سر.", "Enter the email you registered your project with and we'll send a 6-digit sign-in code. No password needed.")}</p>
        <form id="acc-email-form" novalidate>
          <div class="field"><label for="acc-email">${T("البريد الإلكتروني", "Email")}</label>
            <input id="acc-email" type="email" autocomplete="email" inputmode="email" spellcheck="false" dir="ltr" required placeholder="name@example.com" value="${esc(st.email || "")}"></div>
          <button class="btn btn-solid btn-block" type="submit">${T("أرسل رمز الدخول", "Send sign-in code")}</button>
          <p class="form-status" role="status" aria-live="polite"></p>
        </form>`;
      $("#acc-email-form").addEventListener("submit", async (e) => {
        e.preventDefault();
        const email = $("#acc-email").value.trim().toLowerCase(), btn = e.target.querySelector("button"), out = e.target.querySelector(".form-status");
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { out.textContent = ERR["bad-email"]; $("#acc-email").focus(); return; }
        btn.disabled = true; out.textContent = T("جارٍ الإرسال…", "Sending…");
        const r = await api({ type: "auth-start", email, lang: EN ? "en" : "ar" });
        btn.disabled = false;
        if (!r.ok) { out.innerHTML = esc(ERR[r.error] || ERR.network) + (r.error === "unknown" ? ` <a class="link" href="${waLink()}" target="_blank" rel="noopener">${T("واتساب", "WhatsApp")}</a>` : ""); return; }
        st = { email }; save(st); view = "code"; render();
      });
    } else if (view === "code") {
      root.innerHTML = `
        <h2>${T("أدخل الرمز", "Enter the code")}</h2>
        <p class="acc-lead">${T("أرسلنا رمزًا إلى", "We sent a code to")} <b dir="ltr">${esc(st.email)}</b>. ${T("صالح لمدة 10 دقائق. إن لم تجده، راجع مجلد الرسائل غير المرغوب فيها.", "It works for 10 minutes. If you can't find it, check your spam folder.")}</p>
        <form id="acc-code-form" novalidate>
          <div class="field"><label for="acc-code">${T("رمز الدخول", "Sign-in code")}</label>
            <input id="acc-code" class="acc-code" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" dir="ltr" required placeholder="••••••"></div>
          <button class="btn btn-solid btn-block" type="submit">${T("دخول", "Sign in")}</button>
          <p class="form-status" role="status" aria-live="polite"></p>
          <p class="acc-alt"><button type="button" class="link acc-back">${T("تغيير البريد أو إرسال رمز جديد", "Change email or send a new code")}</button></p>
        </form>`;
      const code = $("#acc-code");
      code.focus();
      code.addEventListener("input", () => { code.value = code.value.replace(/\D/g, "").slice(0, 6); if (code.value.length === 6) $("#acc-code-form").requestSubmit(); });
      $(".acc-back").addEventListener("click", () => { view = "email"; render(); });
      $("#acc-code-form").addEventListener("submit", async (e) => {
        e.preventDefault();
        const btn = e.target.querySelector("button[type=submit]"), out = e.target.querySelector(".form-status");
        if (code.value.length !== 6) { out.textContent = T("الرمز 6 أرقام.", "The code is 6 digits."); return; }
        if (btn.disabled) return;
        btn.disabled = true; out.textContent = T("جارٍ التحقق…", "Checking…");
        const r = await api({ type: "auth-verify", email: st.email, code: code.value });
        btn.disabled = false;
        if (!r.ok) { out.textContent = ERR[r.error] || ERR.network; if (r.error === "expired") { view = "email"; setTimeout(render, 1800); } return; }
        st.token = r.token; save(st); view = "dash"; data = null; render();
      });
    } else {
      if (!data) {
        root.innerHTML = `<div class="acc-loading" role="status"><span class="acc-spin" aria-hidden="true"></span>${T("جارٍ تحميل مشاريعك…", "Loading your projects…")}</div>`;
        if (!loading) fetchData();
        return;
      }
      const projects = data.projects || [], stages = data.stages || [];
      root.innerHTML = `
        <div class="acc-top">
          <div><p class="acc-hello">${T("أهلًا", "Hello")}${data.name ? " " + esc(data.name) : ""}</p><p class="hint" dir="ltr">${esc(data.email)}</p></div>
          <div class="acc-actions"><button type="button" class="tool-btn acc-refresh" aria-label="${T("تحديث", "Refresh")}" title="${T("تحديث", "Refresh")}"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" d="M20 11a8 8 0 1 0-2.3 5.7M20 5v6h-6"/></svg></button>
          <button type="button" class="btn btn-line acc-out">${T("خروج", "Sign out")}</button></div>
        </div>
        ${projects.length ? projects.map((p) => card(p, stages)).join("") : `<p class="acc-lead">${T("لا توجد مشاريع مسجلة على هذا البريد حاليًا.", "No projects are registered to this email yet.")}</p>`}
        <a class="btn btn-solid btn-block acc-wa" href="${waLink()}" target="_blank" rel="noopener">${T("سؤال عن مشروعك؟ راسلنا على واتساب", "A question about your project? WhatsApp us")}</a>`;
      $(".acc-out").addEventListener("click", () => { st = { email: st.email }; save(st); data = null; view = "email"; render(); });
      $(".acc-refresh").addEventListener("click", () => { data = null; render(); });
    }
  }

  function card(p, stages) {
    const idx = stages.indexOf(p.stage);
    const steps = stages.map((s, i) => `<li class="${i < idx ? "done" : i === idx ? "now" : ""}"${i === idx ? ' aria-current="step"' : ""}><span>${esc(s)}</span></li>`).join("");
    const ups = (p.updates || []).map((u) => `<li><time>${esc(u.date)}</time><p>${esc(u.text)}</p>${u.image ? `<a class="link" href="${esc(u.image)}" target="_blank" rel="noopener">${T("عرض الصورة", "View image")}</a>` : ""}</li>`).join("");
    return `<article class="acc-card">
      <header><h3>${esc(p.name || T("مشروعك", "Your project"))}</h3>${p.updated ? `<span class="hint">${T("آخر تحديث", "Updated")} ${esc(p.updated)}</span>` : ""}</header>
      <div class="acc-progress" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${p.progress}" aria-label="${T("نسبة الإنجاز", "Progress")}">
        <div class="acc-bar"><span style="width:${p.progress}%"></span></div><b>${p.progress}%</b></div>
      <dl class="acc-facts">
        <div><dt>${T("المرحلة الحالية", "Current stage")}</dt><dd>${esc(p.stage || "—")}</dd></div>
        ${p.next ? `<div><dt>${T("الخطوة القادمة", "Next step")}</dt><dd>${esc(p.next)}</dd></div>` : ""}
      </dl>
      ${stages.length ? `<ol class="acc-steps">${steps}</ol>` : ""}
      ${p.files ? `<a class="btn btn-line btn-block" href="${esc(p.files)}" target="_blank" rel="noopener">${T("ملفات المشروع والصور", "Project files & images")}</a>` : ""}
      ${ups ? `<h4>${T("سجل التحديثات", "Updates")}</h4><ol class="acc-timeline">${ups}</ol>` : ""}
    </article>`;
  }

  async function fetchData() {
    loading = true;
    const r = await api({ type: "portal", token: st.token });
    loading = false;
    if (!r.ok) {
      if (r.error === "auth") { st = { email: st.email }; save(st); view = "email"; render(); return; }
      const root = $("#acc-root");
      if (root) root.innerHTML = `<p class="acc-lead">${esc(ERR.network)}</p><button type="button" class="btn btn-solid acc-retry">${T("أعد المحاولة", "Try again")}</button>`;
      $(".acc-retry")?.addEventListener("click", () => render());
      return;
    }
    data = r; render();
  }

  /* ---------- install as an app ---------- */
  let deferred = null;
  const standalone = () => window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
  const isIOS = () => /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  window.addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); deferred = e; paintInstall(); });
  window.addEventListener("appinstalled", () => { deferred = null; paintInstall(); });
  function paintInstall() {
    document.querySelectorAll("[data-installed]").forEach((el) => (el.hidden = !standalone()));
    const touch = window.matchMedia("(pointer: coarse)").matches || /android/i.test(navigator.userAgent);
    document.querySelectorAll("[data-install]").forEach((box) => {
      if (standalone()) { box.hidden = true; return; }
      box.hidden = false;
      const btn = box.querySelector(".install-btn"), how = box.querySelector(".install-how");
      if (deferred) { btn.hidden = false; how.hidden = true; }
      else if (isIOS()) { btn.hidden = true; how.hidden = false; how.innerHTML = T("على الآيفون: افتح الموقع في Safari، اضغط زر المشاركة <b>⬆︎</b> ثم «إضافة إلى الشاشة الرئيسية».", "On iPhone: open the site in Safari, tap Share <b>⬆︎</b>, then “Add to Home Screen”."); }
      else if (!touch) { btn.hidden = true; how.hidden = false; how.innerHTML = T("التطبيق للهاتف: امسح رمز QR بكاميرا هاتفك، أو افتح هذا الرابط على الهاتف.", "The app is for your phone: scan the QR code with your phone camera, or open this link on your phone."); }
      else { btn.hidden = true; how.hidden = false; how.innerHTML = T("على أندرويد: افتح الموقع في Chrome، ثم من القائمة ⋮ اختر «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية».", "On Android: open the site in Chrome, then from the ⋮ menu choose “Install app” or “Add to Home screen”."); }
    });
  }
  document.addEventListener("click", async (e) => {
    if (!e.target.closest(".install-btn") || !deferred) return;
    deferred.prompt();
    try { await deferred.userChoice; } catch (err) {}
    deferred = null; paintInstall();
  });

  if ("serviceWorker" in navigator && location.protocol !== "file:") {
    window.addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
  }

  window.Account = { mount() { st = load(); if (st.token) { view = "dash"; data = null; } else if (view === "dash") view = "email"; render(); paintInstall(); } };
  const boot = () => { paintInstall(); if (/^#\/?account/.test(location.hash)) window.Account.mount(); };
  document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", boot) : boot();
})();
