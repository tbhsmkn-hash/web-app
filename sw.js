// Halaman selalu diambil dari server (pembaruan langsung terpakai). Cache hanya untuk halaman offline.
const CACHE = 'mitraberkah-v1';
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(['offline.html', 'icon-192.png'])));
  self.skipWaiting();
});
self.addEventListener('activate', e => e.waitUntil(clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.mode !== 'navigate') return;
  e.respondWith(fetch(e.request, { cache: 'no-cache' }).catch(() => caches.match('offline.html')));
});
