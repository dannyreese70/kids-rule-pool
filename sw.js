const CACHE_NAME = "kids-rule-pool-v6";
const ASSETS = [
  "./",
  "./index.html",
  "./style.css",
  "./app.min.js",
  "./manifest.json",
  "./shop-config.json",
  "./icon-192.png",
  "./icon-512.png",
  "./chunk-HT5WUD3K.js",
  "./chunk-JMSAIV3S.js",
  "./chunk-LETWQRHK.js",
  "./chunk-OA556FTG.js",
  "./chunk-RA22GHVQ.js",
  "./chunk-V7LCG5T3.js",
  "./chunk-XG6VQJ6R.js",
  "./sounds/brk.m4a",
  "./sounds/brk.ogg",
  "./sounds/chalk.m4a",
  "./sounds/chalk.ogg",
  "./sounds/clack1.m4a",
  "./sounds/clack1.ogg",
  "./sounds/clack2.m4a",
  "./sounds/clack2.ogg",
  "./sounds/clack3.m4a",
  "./sounds/clack3.ogg",
  "./sounds/clack4.m4a",
  "./sounds/clack4.ogg",
  "./sounds/cue1.m4a",
  "./sounds/cue1.ogg",
  "./sounds/cue2.m4a",
  "./sounds/cue2.ogg",
  "./sounds/cue3.m4a",
  "./sounds/cue3.ogg",
  "./sounds/cush1.m4a",
  "./sounds/cush1.ogg",
  "./sounds/cush2.m4a",
  "./sounds/cush2.ogg",
  "./sounds/cush3.m4a",
  "./sounds/cush3.ogg",
  "./sounds/jaw.m4a",
  "./sounds/jaw.ogg",
  "./sounds/pocket.m4a",
  "./sounds/pocket.ogg",
  "./sounds/rack.m4a",
  "./sounds/rack.ogg",
  "./sounds/roll.m4a",
  "./sounds/roll.ogg",
  "./sounds/rumble.m4a",
  "./sounds/rumble.ogg",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

function isNetworkFirst(url) {
  const path = url.pathname;
  return path.endsWith("/") || path.endsWith("/index.html") || path.endsWith(".html") || path.endsWith(".js") || path.endsWith("sw.js");
}

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;
  if (isNetworkFirst(url) || event.request.mode === "navigate") {
    event.respondWith(
      fetch(event.request).then((resp) => {
        if (resp && resp.status === 200) {
          const clone = resp.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        }
        return resp;
      }).catch(() => caches.match(event.request).then((cached) => cached || caches.match("./index.html")))
    );
    return;
  }
  event.respondWith(
    caches.match(event.request).then((cached) => {
      const fetched = fetch(event.request).then((resp) => {
        if (resp && resp.status === 200 && resp.type === "basic") {
          const clone = resp.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        }
        return resp;
      }).catch(() => cached);
      return cached || fetched;
    })
  );
});
