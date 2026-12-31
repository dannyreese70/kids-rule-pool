
const CACHE_NAME = "kids-rule-pool-v4";
const ASSETS = [
  "./",
  "./index.html",
  "./style.css",
  "./app.min.js",
  "./chunk-V7LCG5T3.js",
  "./chunk-UVHZHAFE.js",
  "./chunk-T7BRYOWO.js",
  "./chunk-OOJM4CTU.js",
  "./chunk-OA556FTG.js",
  "./chunk-LETWQRHK.js",
  "./chunk-BSHT3YXD.js",
  "./manifest.json",
  "./og-image.png",
  "./icon-192.png",
  "./icon-512.png",
  "./icon-maskable-192.png",
  "./icon-maskable-512.png",
  "./shop-config.json",
  "./privacy.html",
  "./terms.html",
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
  "./thanks.html",
  "./CREDITS.md",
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

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request).then((resp) => {
        if (resp && resp.status === 200 && resp.type === "basic") {
          const clone = resp.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        }
        return resp;
      }).catch(() => caches.match("./index.html"));
    })
  );
});
