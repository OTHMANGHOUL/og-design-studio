// O.G Design: language (Arabic / English) and theme (light / dark).
// Arabic is the source text in the HTML; English lives in data-en* attributes.
(() => {
  "use strict";
  const d = document.documentElement;
  const LANG = d.lang === "en" ? "en" : "ar";
  window.LANG = LANG;
  window.T = (ar, en) => (LANG === "en" && en != null ? en : ar);

  if (LANG === "en") {
    document.querySelectorAll("[data-en]").forEach((el) => (el.textContent = el.dataset.en));
    document.querySelectorAll("[data-en-html]").forEach((el) => (el.innerHTML = el.dataset.enHtml));
    document.querySelectorAll("[data-en-aria]").forEach((el) => el.setAttribute("aria-label", el.dataset.enAria));
    document.querySelectorAll("[data-en-ph]").forEach((el) => el.setAttribute("placeholder", el.dataset.enPh));
    document.querySelectorAll("[data-en-alt]").forEach((el) => el.setAttribute("alt", el.dataset.enAlt));
    document.querySelectorAll("[data-en-content]").forEach((el) => el.setAttribute("content", el.dataset.enContent));
    const lb = document.getElementById("lang-btn");
    lb.textContent = "ع"; lb.lang = "ar";
  }
  d.classList.remove("i18n-pending");

  document.getElementById("lang-btn").addEventListener("click", () => {
    localStorage.setItem("og-lang", LANG === "en" ? "ar" : "en");
    const u = new URL(location.href);
    if (u.searchParams.has("lang")) { u.searchParams.delete("lang"); location.replace(u.toString()); }
    else location.reload();
  });

  /* theme */
  const meta = document.querySelector('meta[name="theme-color"]');
  const syncMeta = () => meta && meta.setAttribute("content", d.dataset.theme === "dark" ? "#0b0b0b" : "#ffffff");
  syncMeta();
  document.getElementById("theme-btn").addEventListener("click", () => {
    const next = d.dataset.theme === "dark" ? "light" : "dark";
    d.classList.add("theme-anim");
    d.dataset.theme = next;
    localStorage.setItem("og-theme", next);
    syncMeta();
    setTimeout(() => d.classList.remove("theme-anim"), 600);
  });
  // follow the system theme until the visitor picks one
  matchMedia("(prefers-color-scheme: dark)").addEventListener?.("change", (e) => {
    if (!localStorage.getItem("og-theme")) { d.dataset.theme = e.matches ? "dark" : "light"; syncMeta(); }
  });
})();
