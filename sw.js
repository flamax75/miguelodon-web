const CACHE_VERSION = "miguelodon-v1.2.10";
const STATIC_CACHE = `${CACHE_VERSION}-static`;
const RUNTIME_CACHE = `${CACHE_VERSION}-runtime`;
const BASE = new URL("./", self.location.href);
const INDEX_URL = new URL("index.html", BASE).href;

const PRECACHE = [
  "./",
  "index.html",
  "css/styles.css",
  "js/app.js",
  "manifest.webmanifest",
  "favicon.ico",
  "assets/icons/favicon-64.png",
  "assets/icons/icon-192.png",
  "assets/icons/icon-512.png",
  "assets/icons/icon-maskable-512.png",
  "assets/icons/apple-touch-icon.png",
  "assets/logos/logo-horizontal.webp",
  "assets/logos/logo-header-transparent.webp",
  "assets/servicios/corte-laser.webp"
].map((path) => new URL(path, BASE).href);

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(STATIC_CACHE).then((cache) => cache.addAll(PRECACHE)));
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((key) => key.startsWith("miguelodon-") && ![STATIC_CACHE, RUNTIME_CACHE].includes(key)).map((key) => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== self.location.origin) return;
  if (url.pathname.includes("/assets/videos/")) return;

  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then(async (response) => {
          if (response.ok) {
            const copy = response.clone();
            const cache = await caches.open(RUNTIME_CACHE);
            await cache.put(request, copy);
          }
          return response;
        })
        .catch(async () => (await caches.match(request)) || caches.match(INDEX_URL))
    );
    return;
  }

  const isAsset = ["style", "script", "image", "font"].includes(request.destination);
  if (isAsset) {
    const network = fetch(request).then(async (response) => {
      if (response.ok) {
        const copy = response.clone();
        const cache = await caches.open(RUNTIME_CACHE);
        await cache.put(request, copy);
      }
      return response;
    });
    event.waitUntil(network.then(() => undefined).catch(() => undefined));
    event.respondWith(
      caches.match(request).then((cached) => cached || network).catch(() => network)
    );
  }
});
