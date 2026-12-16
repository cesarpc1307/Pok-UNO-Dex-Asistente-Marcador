const CACHE_NAME = 'uno-pokemon-companion-v2';

const APP_SHELL_ASSETS = [
  './',
  './index.html',
  './styles.css',
  './app.js',
  './manifest.json',
  './icons/icon.svg',
  './icons/icon-192.png',
  './icons/icon-512.png'
];

const CARD_IMAGE_FILES = [
  'Picachu.png',
  'Grookey.png',
  'Scorbunny.png',
  'Sobble.png',
  'Charizard.png',
  'Blastoise.png',
  'Venusaur.png',
  'Zacian.png',
  'Zamazenta.png',
  'Mewtwo.png',
  'Unown.png',
  'Victini.png',
  'Meltan.png',
  'Ditto.png',
  'Eeveeluciones.png',
  'Snorlax.png',
  'Greninja.png'
];

const PRECACHE_URLS = [
  ...APP_SHELL_ASSETS,
  ...CARD_IMAGE_FILES.map((file) => encodeURI(`./Cartas/${file}`))
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      await Promise.allSettled(
        PRECACHE_URLS.map(async (url) => {
          try {
            const response = await fetch(url, { cache: 'no-cache' });
            if (response && response.ok) {
              await cache.put(url, response);
            }
          } catch (_) {
            // Ignora archivos opcionales o ausentes para no bloquear la instalación offline
          }
        })
      );
    })
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // Cache-first para imágenes de cartas e iconos
  if (url.pathname.includes('/Cartas/') || url.pathname.includes('/icons/')) {
    event.respondWith(
      caches.match(request).then((cached) => {
        if (cached) return cached;
        return fetch(request).then((networkResponse) => {
          if (networkResponse && networkResponse.ok) {
            const clone = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, clone));
          }
          return networkResponse;
        });
      })
    );
    return;
  }

  // Stale-while-revalidate para el shell de la aplicación
  event.respondWith(
    caches.match(request).then((cached) => {
      const networkPromise = fetch(request)
        .then((networkResponse) => {
          if (networkResponse && networkResponse.ok) {
            const clone = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, clone));
          }
          return networkResponse;
        })
        .catch(() => cached || caches.match('./index.html'));

      return cached || networkPromise;
    })
  );
});
