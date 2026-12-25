const C = 'ntb-284648f1fa', FILES = ['./', "fonts/grandstander-latin-600-normal.woff2","fonts/grandstander-latin-800-normal.woff2","fonts/grandstander-vietnamese-600-normal.woff2","fonts/grandstander-vietnamese-800-normal.woff2","icon-180.png","icon-192.png","icon-512.png","index.html","js/am.js","js/be.js","js/hinh.js","js/nen.js","js/nha.js","js/tro.js","js/tro2.js","js/tro3.js","js/tro4.js","js/tro5.js","js/voice-1.js","js/voice-2.js","js/voice-3.js","manifest.webmanifest","style.css"];
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('ntb-') && x !== C).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname.endsWith('.apk')) return;
  e.respondWith(caches.open(C).then(c => c.match(e.request.mode === 'navigate' ? './' : e.request, { ignoreSearch: true })).then(r => r || fetch(e.request)));
});
