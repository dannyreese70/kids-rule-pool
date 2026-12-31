const CACHE_NAME = "kids-rule-pool-v11";
const ASSETS = [
  "./",
  "./index.html",
  "./style.css?v=2.0.5",
  "./app.min.js?v=2.0.5",
  "./manifest.json",
  "./shop-config.json",
  "./icon-192.png",
  "./icon-512.png",
  "./chunk-6PNRUACT.js?v=2.0.5",
  "./chunk-HT5WUD3K.js?v=2.0.5",
  "./chunk-LETWQRHK.js?v=2.0.5",
  "./chunk-OA556FTG.js?v=2.0.5",
  "./chunk-RA22GHVQ.js?v=2.0.5",
  "./chunk-V7LCG5T3.js?v=2.0.5",
  "./chunk-XG6VQJ6R.js?v=2.0.5",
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
  "./sounds/rumble.ogg"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS.map((u) => new Request(u, { cache: "reload" })))).then(() => self.skipWaiting())
  );
});

const readyClients = new Set();
self.addEventListener("message", (event) => {
  if (event.data === "krp-ready" && event.source) readyClients.add(event.source.id);
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    const upgraded = keys.some((k) => k !== CACHE_NAME);
    await Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)));
    await self.clients.claim();
    if (upgraded) {
      // Older pages may have used up their session-only reload. Refresh those
      // windows after activation, preserving their invite query strings.
      setTimeout(async () => {
        const windows = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
        for (const w of windows) {
          if (!readyClients.has(w.id)) {
            try { await w.navigate(w.url); } catch (_) {}
          }
        }
      }, 1500);
    }
  })());
});

function isNetworkFirst(url) {
  const path = url.pathname;
  return path.endsWith("/") || path.endsWith("/index.html") || path.endsWith(".html") || path.endsWith(".js") || path.endsWith(".css") || path.endsWith("sw.js");
}

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;
  if (isNetworkFirst(url) || event.request.mode === "navigate") {
    event.respondWith(
      fetch(event.request, { cache: "no-cache" }).then((resp) => {
        if (resp && resp.status === 200) {
          const clone = resp.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        }
        return resp;
      }).catch(async () => {
        const cache = await caches.open(CACHE_NAME);
        const cached = await cache.match(event.request);
        if (cached) return cached;
        if (event.request.mode === "navigate") return (await cache.match("./index.html")) || Response.error();
        return Response.error();
      })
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
