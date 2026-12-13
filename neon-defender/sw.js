/* Neon Defender — service worker na RAIZ do app (sw.js).
   Ficando na raiz, o escopo padrao dele e a propria raiz, entao ele
   controla a pagina inicial (index.html) — condicao do Chrome pra
   oferecer a instalacao do PWA e pra servir o jogo do cache offline.
   Guarda a pagina, o manifesto e os icones em cache pra abertura
   rapida e jogo offline onde o navegador permite. */
var CACHE = 'neon-defender-v43';
var CORE = [
  './',
  './index.html',
  './assets/manifest.webmanifest',
  './assets/icon-192.png',
  './assets/icon-512.png',
  './assets/icon-maskable-512.png',
  './assets/apple-touch-icon.png',
  './assets/menu-bg.webp',
  './assets/abertura-loop.mp4'
];

self.addEventListener('install', function (e) {
  e.waitUntil(
    caches.open(CACHE).then(function (c) {
      return c.addAll(CORE).catch(function () {});
    })
  );
});

self.addEventListener('message', function (e) {
  if (e.data && e.data.type === 'SKIP_WAITING') self.skipWaiting();
});

self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (k) {
        return k === CACHE ? null : caches.delete(k);
      }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request).then(function (r) {
      try {
        var copy = r.clone();
        caches.open(CACHE).then(function (c) { c.put(e.request, copy); });
      } catch (err) {}
      return r;
    }).catch(function () {
      return caches.match(e.request, { ignoreSearch: true }).then(function (hit) {
        if (hit) return hit;
        /* Abertura offline do app instalado (start_url): cai pra pagina
           inicial guardada em cache. */
        if (e.request.mode === 'navigate') {
          return caches.match('./index.html', { ignoreSearch: true });
        }
        return hit;
      });
    })
  );
});
