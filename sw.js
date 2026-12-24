const NAME = 'iron-flight-v1';
const FILES = ["./", "index.html", "manifest.json", "icon-192.png", "icon-512.png", "https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"];
self.addEventListener('install', e => e.waitUntil(caches.open(NAME).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
// newest version when online, saved copy when offline
self.addEventListener('fetch', e => e.respondWith(fetch(e.request).then(r => {
  const copy = r.clone();
  if (r.ok) caches.open(NAME).then(c => c.put(e.request, copy));
  return r;
}).catch(() => caches.match(e.request))));
