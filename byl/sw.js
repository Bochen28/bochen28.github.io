// Better Your Life – praca bez internetu. Plik zbudowany przez narzedzia/zbuduj-online.ps1.
// Zapytania do GitHuba (synchronizacja danych) zawsze idą do sieci.
const CACHE = "byl-20261211-162936";
const ASSETS = [
  "./",
  "css/style.css",
  "img/apple-touch-icon.png",
  "img/icon-192.png",
  "img/icon-512.png",
  "img/ikona.png",
  "index.html",
  "js/app.js",
  "js/ceny.js",
  "js/cwiczenia.js",
  "js/drzewo.js",
  "js/excel.js",
  "js/gotowanie.js",
  "js/kroki-pelne-1.js",
  "js/kroki-pelne-2.js",
  "js/kroki-pelne-3.js",
  "js/kroki-pelne-4.js",
  "js/lista-telefon.js",
  "js/logika.js",
  "js/przepisy.js",
  "js/przepisy-kolacje.js",
  "js/przepisy-kolacje-2.js",
  "js/przepisy-obiady.js",
  "js/przepisy-obiady-2.js",
  "js/przepisy-przekaski.js",
  "js/przepisy-przekaski-2.js",
  "js/przepisy-sniadania.js",
  "js/przepisy-sniadania-2.js",
  "js/qr.js",
  "js/skladniki.js",
  "js/stan.js",
  "js/synchronizacja.js",
  "js/ui.js",
  "js/widok-dieta.js",
  "js/widok-drzewo.js",
  "js/widok-dzis.js",
  "js/widok-kalendarz.js",
  "js/widok-postepy.js",
  "js/widok-trening.js",
  "js/widok-umysl.js",
  "js/widok-ustawienia.js",
  "js/wykresy.js",
  "manifest.webmanifest"
];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith("byl-") && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET" || new URL(request.url).origin !== self.location.origin) return;
  const network = fetch(request)
    .then((response) => {
      if (response.ok) { const copy = response.clone(); caches.open(CACHE).then((cache) => cache.put(request, copy)); }
      return response;
    })
    .catch(() => null);
  event.waitUntil(network);
  event.respondWith((async () => {
    const cached = await caches.match(request, { ignoreSearch: true });
    if (cached) return cached;
    const response = await network;
    if (response) return response;
    if (request.mode === "navigate") { const shell = await caches.match("index.html"); if (shell) return shell; }
    return Response.error();
  })());
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  event.waitUntil(self.clients.matchAll({ type: "window" }).then((ws) => (ws.length ? ws[0].focus() : self.clients.openWindow("./"))));
});