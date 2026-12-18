/* O.G Design Studio: website chat assistant widget (talks to the Apps Script endpoint, type "chat"). */
(() => {
  "use strict";
  const C = window.OG_CONFIG || {};
  if (!C.endpoint) return;
  const EN = window.LANG === "en";
  const T = (ar, en) => (EN ? en : ar);
  const KEY = "og-chat-v1";
  const WA = C.whatsapp || "970598214213";

  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const fmt = (s) => esc(s.replace(/\*\*(.+?)\*\*/g, "$1")).replace(/\n/g, "<br>");

  let state;
  try { state = JSON.parse(sessionStorage.getItem(KEY)) || null; } catch (e) { state = null; }
  if (!state) state = { sid: Math.random().toString(36).slice(2) + Date.now().toString(36), messages: [] };
  const save = () => { try { sessionStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} };

  const GREETING = T(
    "أهلًا وسهلًا 👋 معك فريق O.G Design.\nاحكيلي عن مساحتك: شقة، فيلا، محل، عيادة… أو اسألني عن الأسعار والاستشارات ودورات الأكاديمية.",
    "Hi there 👋 You're chatting with the O.G Design team.\nTell me about your space (apartment, villa, shop, clinic…) or ask about prices, consultations and our academy courses."
  );
  const CHIPS = EN
    ? ["How much does interior design cost?", "Finishing prices", "Book a Zoom consultation", "Academy courses"]
    : ["كم سعر التصميم الداخلي؟", "أسعار التشطيب", "استشارة عبر Zoom", "دورات الأكاديمية"];
  const GEN = !!C.imageGen; // concept images (Cloudflare Workers AI via the backend)
  const GEN_CHIP = T("✨ ولّد تصوّرًا لمساحتي", "✨ Generate a concept of my space");
  if (GEN) CHIPS.push(GEN_CHIP);

  /* ---------- DOM ---------- */
  const btn = document.createElement("button");
  btn.className = "chat-fab";
  btn.type = "button";
  btn.setAttribute("aria-label", T("تحدث مع فريق المكتب", "Chat with our team"));
  btn.setAttribute("aria-expanded", "false");
  btn.setAttribute("aria-controls", "og-chat");
  btn.innerHTML = '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" d="M4 5.5h16v10H9l-5 4z"/><circle cx="9" cy="10.5" r="1" fill="currentColor"/><circle cx="12" cy="10.5" r="1" fill="currentColor"/><circle cx="15" cy="10.5" r="1" fill="currentColor"/></svg><span class="chat-fab-label">' + T("اسألنا", "Ask us") + "</span>";

  const panel = document.createElement("section");
  panel.className = "chat-panel";
  panel.id = "og-chat";
  panel.hidden = true;
  panel.setAttribute("role", "dialog");
  panel.setAttribute("aria-label", T("الدردشة مع O.G Design", "Chat with O.G Design"));
  panel.innerHTML = `
    <header class="chat-head">
      <img src="assets/og_mono_white.png" alt="" class="chat-logo">
      <div class="chat-title"><strong>O.G Design</strong><span><i class="chat-dot"></i>${T("فريق المكتب — نرد خلال ثوانٍ", "Studio team — replies in seconds")}</span></div>
      <button type="button" class="chat-x" aria-label="${T("إغلاق الدردشة", "Close chat")}">
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
      </button>
    </header>
    <div class="chat-log" aria-live="polite"></div>
    <div class="chat-chips"></div>
    <div class="chat-preview" hidden><img alt=""><button type="button" aria-label="${T("إزالة الصورة", "Remove photo")}">×</button></div>
    <form class="chat-form">
      <input type="file" accept="image/*" class="chat-file" hidden>
      <button type="button" class="chat-attach" aria-label="${T("إرفاق صورة لمساحتك", "Attach a photo of your space")}" title="${T("إرفاق صورة", "Attach a photo")}">
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M20.5 11.5l-8.2 8.2a5 5 0 0 1-7.1-7.1l8.6-8.6a3.4 3.4 0 0 1 4.8 4.8l-8.5 8.5a1.7 1.7 0 0 1-2.4-2.4l7.8-7.8" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
      </button>
      ${GEN ? `<button type="button" class="chat-gen" aria-label="${T("ولّد تصوّرًا بالذكاء الاصطناعي من وصفك", "Generate an AI concept from your description")}" title="${T("ولّد تصوّرًا", "Generate a concept")}">
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8zM18.5 15l.9 2.1 2.1.9-2.1.9-.9 2.1-.9-2.1-2.1-.9 2.1-.9z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>
      </button>` : ""}
      <label class="sr-only" for="chat-in">${T("اكتب رسالتك", "Type your message")}</label>
      <textarea id="chat-in" rows="1" maxlength="1200" placeholder="${T("اكتب رسالتك…", "Type your message…")}" dir="auto"></textarea>
      <button type="submit" class="chat-send" aria-label="${T("إرسال", "Send")}">
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M4 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
      </button>
    </form>
    <a class="chat-wa" target="_blank" rel="noopener">${T("أكمل مع الفريق على واتساب", "Continue with the team on WhatsApp")}</a>`;

  document.body.append(btn, panel);
  const log = panel.querySelector(".chat-log");
  const chips = panel.querySelector(".chat-chips");
  const form = panel.querySelector(".chat-form");
  const input = panel.querySelector("textarea");
  const send = panel.querySelector(".chat-send");
  const waLink = panel.querySelector(".chat-wa");
  const fileIn = panel.querySelector(".chat-file");
  const preview = panel.querySelector(".chat-preview");
  let pending = null; // { mime, data, url } of the photo waiting to be sent

  // shrink a photo in the browser (max 1280px JPEG) before it is sent
  const shrink = (file) => new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file), im = new Image();
    im.onload = () => {
      const k = Math.min(1, 1280 / Math.max(im.naturalWidth, im.naturalHeight));
      const c = document.createElement("canvas");
      c.width = Math.round(im.naturalWidth * k); c.height = Math.round(im.naturalHeight * k);
      const g = c.getContext("2d"); g.fillStyle = "#fff"; g.fillRect(0, 0, c.width, c.height); g.drawImage(im, 0, 0, c.width, c.height);
      URL.revokeObjectURL(url);
      const durl = c.toDataURL("image/jpeg", 0.82);
      resolve({ mime: "image/jpeg", data: durl.split(",")[1], url: durl });
    };
    im.onerror = () => { URL.revokeObjectURL(url); reject(new Error("bad image")); };
    im.src = url;
  });
  const setPending = (p) => {
    pending = p;
    preview.hidden = !p;
    if (p) preview.querySelector("img").src = p.url;
  };

  const updateWa = () => {
    const lastUser = [...state.messages].reverse().find((m) => m.role === "user");
    const text = T("مرحبًا، تواصلت معكم من الموقع", "Hi, I'm reaching out from your website") + (lastUser ? (EN ? " about: " : " بخصوص: ") + lastUser.content.slice(0, 300) : ".");
    waLink.href = "https://wa.me/" + WA + "?text=" + encodeURIComponent(text);
  };

  const bubble = (role, text, img) => {
    const d = document.createElement("div");
    d.className = "chat-msg " + (role === "user" ? "is-user" : "is-bot");
    d.dir = "auto";
    d.innerHTML = (img ? (img.url ? '<img class="chat-img" alt="" src="' + img.url + '">' : '<span class="chat-img-tag">' + (img.gen ? "✨ " + T("تصوّر مولّد", "Generated concept") : "📷 " + T("صورة", "Photo")) + "</span>") : "") + fmt(text);
    log.append(d);
    log.scrollTop = log.scrollHeight;
    return d;
  };
  const render = () => {
    log.innerHTML = "";
    bubble("assistant", GREETING);
    state.messages.forEach((m) => bubble(m.role, m.content, m.img || m.gen ? { gen: m.gen } : null));
    chips.innerHTML = state.messages.length ? "" : CHIPS.map((c) => `<button type="button">${esc(c)}</button>`).join("");
    updateWa();
  };

  let busy = false;
  const ask = async (text) => {
    text = text.trim();
    const img = pending;
    if (busy || (!text && !img)) return;
    if (!text) text = T("أرسلت لكم صورة.", "I've sent you a photo.");
    setPending(null);
    busy = true; send.disabled = true;
    chips.innerHTML = "";
    state.messages.push(img ? { role: "user", content: text, img: 1 } : { role: "user", content: text });
    save();
    bubble("user", text, img);
    updateWa();
    const typing = document.createElement("div");
    typing.className = "chat-msg is-bot chat-typing";
    typing.setAttribute("aria-label", T("يكتب…", "Typing…"));
    typing.innerHTML = "<i></i><i></i><i></i>";
    log.append(typing);
    log.scrollTop = log.scrollHeight;

    let reply = "";
    try {
      const ctl = new AbortController();
      const timer = setTimeout(() => ctl.abort(), 45000);
      const res = await fetch(C.endpoint, {
        method: "POST",
        redirect: "follow",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({ type: "chat", sid: state.sid, lang: EN ? "en" : "ar", page: location.hash || "#/", messages: state.messages.slice(-16).map((m) => ({ role: m.role, content: m.content })), image: img ? { mime: img.mime, data: img.data } : undefined }),
        signal: ctl.signal
      });
      clearTimeout(timer);
      const data = await res.json();
      if (data && data.ok && data.reply) reply = data.reply;
    } catch (e) { /* falls through to the WhatsApp hand-off below */ }
    typing.remove();
    if (reply) {
      state.messages.push({ role: "assistant", content: reply });
      save();
      bubble("assistant", reply);
    } else {
      const d = bubble("assistant", T(
        "يبدو أن الاتصال تأخر قليلًا. تقدر تكمل معنا مباشرة على واتساب وسيرد عليك الفريق بنفسه.",
        "The connection seems slow right now. You can continue with us directly on WhatsApp and the team will reply."
      ));
      d.classList.add("is-note");
    }
    updateWa();
    busy = false; send.disabled = false;
    input.focus();
  };

  /* ---------- concept image from the visitor's description ---------- */
  const note = (text) => { const d = bubble("assistant", text); d.classList.add("is-note"); return d; };
  const generate = async (desc) => {
    desc = desc.trim();
    if (busy) return;
    if (desc.length < 8) {
      note(T("اكتب وصفًا قصيرًا للمساحة التي تتخيلها، مثل: «صالة 30 م² بألوان دافئة وخشب طبيعي وكنبة كبيرة»، ثم اضغط ✨.",
        "Write a short description of the space you imagine, e.g. “a 30 m² living room in warm tones with natural wood and a large sofa”, then press ✨."));
      input.focus();
      return;
    }
    busy = true; send.disabled = true; chips.innerHTML = "";
    state.messages.push({ role: "user", content: "✨ " + desc });
    save();
    bubble("user", "✨ " + desc);
    const typing = note(T("نجهّز لك التصوّر… قد يأخذ ذلك بضع ثوانٍ.", "Preparing your concept… this can take a few seconds."));
    let res = null;
    try {
      const ctl = new AbortController();
      const timer = setTimeout(() => ctl.abort(), 60000);
      const r = await fetch(C.endpoint, {
        method: "POST", redirect: "follow", headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({ type: "image", sid: state.sid, lang: EN ? "en" : "ar", page: location.hash || "#/", prompt: desc }),
        signal: ctl.signal
      });
      clearTimeout(timer);
      res = await r.json();
    } catch (e) { res = null; }
    typing.remove();
    if (res && res.ok && res.image) {
      const cap = T("تصوّر مبدئي مولّد بالذكاء الاصطناعي للإلهام فقط. التصميم الحقيقي لمساحتك يبدأ مع فريقنا بالمقاسات والتفاصيل. تحب نكمل؟",
        "An early AI-generated concept, for inspiration only. The real design of your space starts with our team, measurements and details. Shall we continue?");
      state.messages.push({ role: "assistant", content: cap, gen: 1 });
      save();
      bubble("assistant", cap, { url: res.image });
    } else {
      const err = res && res.error;
      note(err === "limit"
        ? T("وصلت للحد المتاح من التصوّرات في هذه الجلسة. نكمل معك بالتفاصيل على واتساب؟", "You've reached the concept limit for this session. Shall we continue on WhatsApp?")
        : err === "busy"
          ? T("خدمة التصوّرات مشغولة الآن. جرّب بعد قليل، أو أرسل لنا وصفك على واتساب.", "The concept service is busy right now. Try again shortly, or send us your description on WhatsApp.")
          : T("ما قدرنا نجهّز التصوّر الآن. أرسل لنا وصفك على واتساب ويساعدك الفريق.", "We couldn't prepare the concept right now. Send us your description on WhatsApp and the team will help."));
    }
    updateWa();
    busy = false; send.disabled = false;
    input.focus();
  };

  /* ---------- open / close ---------- */
  const open = () => {
    if (!log.childElementCount) render();
    panel.hidden = false;
    requestAnimationFrame(() => panel.classList.add("is-open"));
    btn.setAttribute("aria-expanded", "true");
    document.documentElement.classList.add("chat-open");
    setTimeout(() => input.focus(), 120);
    log.scrollTop = log.scrollHeight;
  };
  const close = () => {
    panel.classList.remove("is-open");
    btn.setAttribute("aria-expanded", "false");
    document.documentElement.classList.remove("chat-open");
    setTimeout(() => { if (!panel.classList.contains("is-open")) panel.hidden = true; }, 220);
    btn.focus();
  };
  btn.addEventListener("click", () => (panel.hidden ? open() : close()));
  panel.querySelector(".chat-x").addEventListener("click", close);
  panel.addEventListener("keydown", (e) => { if (e.key === "Escape") close(); });
  panel.querySelector(".chat-attach").addEventListener("click", () => fileIn.click());
  fileIn.addEventListener("change", async () => {
    const f = fileIn.files && fileIn.files[0];
    fileIn.value = "";
    if (!f || !/^image\//.test(f.type)) return;
    try { setPending(await shrink(f)); input.focus(); } catch (e) { /* unreadable file: ignore */ }
  });
  preview.querySelector("button").addEventListener("click", () => setPending(null));
  chips.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    if (b.textContent === GEN_CHIP) { chips.innerHTML = ""; generate(""); } else ask(b.textContent);
  });
  const genBtn = panel.querySelector(".chat-gen");
  if (genBtn) genBtn.addEventListener("click", () => { const v = input.value; if (v.trim().length >= 8) { input.value = ""; input.style.height = ""; } generate(v); });
  form.addEventListener("submit", (e) => { e.preventDefault(); const v = input.value; input.value = ""; input.style.height = ""; ask(v); });
  input.addEventListener("keydown", (e) => { if (e.key === "Enter" && !e.shiftKey && !e.isComposing) { e.preventDefault(); form.requestSubmit(); } });
  input.addEventListener("input", () => { input.style.height = "auto"; input.style.height = Math.min(input.scrollHeight, 120) + "px"; });
  // any element with data-chat opens the assistant
  document.addEventListener("click", (e) => { const t = e.target.closest("[data-chat]"); if (t) { e.preventDefault(); open(); } });
})();
