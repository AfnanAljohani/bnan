// Bnan service worker — caches the app shell + Firebase SDK so Bnan opens with no internet.
// Together with Gemini Nano (which Chrome stores locally), the whole tutor works offline.
const CACHE = "bnan-v3";
const SDK = "https://www.gstatic.com/firebasejs/13.4.0/";
const SHELL = [
  "./", "./index.html", "./styles.css", "./icon.svg", "./manifest.webmanifest",
  "./js/app.js", "./js/ai.js", "./js/config.js", "./js/curriculum.js", "./js/robots.js", "./js/policies.js", "./js/library.js",
  SDK + "firebase-app.js", SDK + "firebase-app-check.js", SDK + "firebase-remote-config.js", SDK + "firebase-ai.js",
];
self.addEventListener("install", e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET") return;
  // Never cache API traffic (AI, App Check, Remote Config); only static assets.
  const isStatic = url.origin === location.origin || url.href.startsWith(SDK) || url.host.includes("fonts.g");
  if (!isStatic) return;
  e.respondWith(
    fetch(e.request).then(r => { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return r; })
      .catch(() => caches.match(e.request, { ignoreSearch: true }))
  );
});
