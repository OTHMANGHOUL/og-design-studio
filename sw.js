/* O.G Design Studio service worker: makes the site installable and fast offline for the app shell.
   Pages and assets: network first, cached copy when offline. The backend (script.google.com) is never cached. */
const CACHE = "og-v27";
const SHELL = ["./", "index.html", "assets/css/style.css?v=27", "assets/js/app.js?v=27", "assets/js/account.js?v=27", "assets/config.js?v=27", "assets/og_mono_black.png", "assets/app/icon-192.png"];
self.addEventListener("install", (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).catch(() => {})); self.skipWaiting(); });
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== "GET" || url.origin !== location.origin) return;
  e.respondWith(
    fetch(req).then((res) => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
      return res;
    }).catch(() => caches.match(req, { ignoreSearch: req.mode === "navigate" }).then((r) => r || caches.match("index.html")))
  );
});
