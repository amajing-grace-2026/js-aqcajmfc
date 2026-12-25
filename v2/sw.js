const CACHE = 'jadwal-sound2-v15';
const FILES = ['./', 'index.html', 'style.css?v=20261224b', 'app.js?v=20261224b', 'manifest.webmanifest', 'icon.svg', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener('activate', e => {
  // Cache Storage dipakai bersama semua aplikasi di origin ini: hapus hanya cache lama milik sendiri
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => /^jadwal-sound2-v\d+$/.test(k) && k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});
// network-first agar update cepat masuk, cache sebagai cadangan offline
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).then(r => {
    const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return r;
  }).catch(() => caches.match(e.request, { cacheName: CACHE })));
});
