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
    <form class="chat-form">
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

  const updateWa = () => {
    const lastUser = [...state.messages].reverse().find((m) => m.role === "user");
    const text = T("مرحبًا، تواصلت معكم من الموقع", "Hi, I'm reaching out from your website") + (lastUser ? (EN ? " about: " : " بخصوص: ") + lastUser.content.slice(0, 300) : ".");
    waLink.href = "https://wa.me/" + WA + "?text=" + encodeURIComponent(text);
  };

  const bubble = (role, text) => {
    const d = document.createElement("div");
    d.className = "chat-msg " + (role === "user" ? "is-user" : "is-bot");
    d.dir = "auto";
    d.innerHTML = fmt(text);
    log.append(d);
    log.scrollTop = log.scrollHeight;
    return d;
  };
  const render = () => {
    log.innerHTML = "";
    bubble("assistant", GREETING);
    state.messages.forEach((m) => bubble(m.role, m.content));
    chips.innerHTML = state.messages.length ? "" : CHIPS.map((c) => `<button type="button">${esc(c)}</button>`).join("");
    updateWa();
  };

  let busy = false;
  const ask = async (text) => {
    text = text.trim();
    if (!text || busy) return;
    busy = true; send.disabled = true;
    chips.innerHTML = "";
    state.messages.push({ role: "user", content: text });
    save();
    bubble("user", text);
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
        body: JSON.stringify({ type: "chat", sid: state.sid, lang: EN ? "en" : "ar", page: location.hash || "#/", messages: state.messages.slice(-16) }),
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
  chips.addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) ask(b.textContent); });
  form.addEventListener("submit", (e) => { e.preventDefault(); const v = input.value; input.value = ""; input.style.height = ""; ask(v); });
  input.addEventListener("keydown", (e) => { if (e.key === "Enter" && !e.shiftKey && !e.isComposing) { e.preventDefault(); form.requestSubmit(); } });
  input.addEventListener("input", () => { input.style.height = "auto"; input.style.height = Math.min(input.scrollHeight, 120) + "px"; });
  // any element with data-chat opens the assistant
  document.addEventListener("click", (e) => { const t = e.target.closest("[data-chat]"); if (t) { e.preventDefault(); open(); } });
})();
