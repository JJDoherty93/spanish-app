// ============================================================================
//  SERVICE WORKER — offline caching (cache-first for static assets).
//  Classic worker (not a module) so it stays as simple as possible.
//
//  Bump CACHE_VERSION any time you change an app file, so old caches get
//  cleaned up and the phone picks up the new content.
// ============================================================================

const CACHE_VERSION = 'aprende-v1';

const APP_SHELL = [
  './',
  'index.html',
  'manifest.json',
  'css/styles.css',
  'js/app.js',
  'js/ui.js',
  'js/data.js',
  'js/audio.js',
  'js/srs.js',
  'js/storage.js',
  'assets/icons/icon-192.png',
  'assets/icons/icon-512.png',
  'assets/icons/apple-touch-icon.png',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_VERSION).then((cache) =>
      // Add individually and tolerate misses (addAll is atomic and would fail
      // the whole install if one file 404s).
      Promise.all(APP_SHELL.map((url) =>
        cache.add(url).catch((err) => console.warn('precache miss:', url, err.message))
      ))
    ).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_VERSION).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  event.respondWith(
    caches.match(request).then((cached) => {
      if (cached) return cached;
      return fetch(request).then((res) => {
        if (res.ok && new URL(request.url).origin === self.location.origin) {
          const copy = res.clone();
          caches.open(CACHE_VERSION).then((cache) => cache.put(request, copy));
        }
        return res;
      }).catch(() => cached); // offline & not cached -> undefined (browser shows error)
    })
  );
});
