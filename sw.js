const CACHE = 'or-booking-v102';
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(['./', './index.html', './style.css', './app.js', './ocrparse.js', './shared.js', './artrans.js', './firebase/firebase-app-compat.js', './firebase/firebase-auth-compat.js', './firebase/firebase-firestore-compat.js'])).catch(() => {}).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((x) => x !== CACHE).map((x) => caches.delete(x)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then((r) => { const c = r.clone(); caches.open(CACHE).then((x) => x.put(e.request, c)).catch(() => {}); return r; }).catch(() => caches.match(e.request).then((r) => r || caches.match('./index.html'))));
});
