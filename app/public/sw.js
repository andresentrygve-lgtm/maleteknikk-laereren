// Enkel service worker: appskallet virker selv uten nett. API-kall går alltid til serveren.
const CACHE = "mt-v2";
const SHELL = ["/", "/index.html", "/css/app.css", "/js/main.js", "/vendor/katex/katex.min.css", "/vendor/katex/katex.min.js", "/vendor/marked.js", "/vendor/purify.js"];
self.addEventListener("install", (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener("activate", (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.pathname.startsWith("/api/")) return;
  // Nettverk først (så du alltid får nyeste versjon), cache som reserve
  e.respondWith(fetch(e.request).then((r) => { const copy = r.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)); return r; }).catch(() => caches.match(e.request)));
});
