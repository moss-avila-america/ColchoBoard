const CACHE_NAME = 'colchoboard-v40';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './ColchoBoard_icon_app_6.png',
  './LOGO_AMERICA.png',
  './LOGO_ATLAS DEL DESCANSO.png',
  './LOGO_CARREIRO.jpeg',
  './LOGO_COLCHON GENERICO.jpg',
  './LOGO_COLCHONES SUECIA.png',
  './LOGO_MILENIUM.png',
  './LOGO_RESTONIC.png',
  './LOGO_SEALY.png',
  './LOGO_SPRING AIR.png',
  './LOGO_THERAPEDIC.png',
  './LOGO_WENDY & SERTA.jpeg'
];

self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).catch(() => {})
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    fetch(event.request)
      .then((response) => {
        if (response && response.status === 200 && event.request.method === 'GET') {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy)).catch(() => {});
        }
        return response;
      })
      .catch(() => caches.match(event.request))
  );
});