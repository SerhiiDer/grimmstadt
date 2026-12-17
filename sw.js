// Спершу мережа, без інтернету – збережена копія. Тому нові уроки з'являються самі.
const CACHE = 'grimmstadt';
const FILES = ['./', 'index.html', 'style.css', 'app.js', 'lessons/index.js', 'lessons/lesson01.js', 'lessons/lesson02.js', 'lessons/lesson03.js', 'lessons/lesson04.js', 'lessons/lesson05.js', 'lessons/lesson06.js', 'story/case01.txt', 'story/case02.txt', 'story/case03.txt', 'story/case04.txt', 'story/case05.txt', 'story/case06.txt', 'manifest.webmanifest', 'icon-192.png',
  'fonts/golos-text-latin-400-normal.woff2', 'fonts/golos-text-cyrillic-400-normal.woff2', 'fonts/golos-text-latin-500-normal.woff2', 'fonts/golos-text-cyrillic-500-normal.woff2', 'fonts/golos-text-latin-600-normal.woff2', 'fonts/golos-text-cyrillic-600-normal.woff2', 'fonts/literata-latin-400-normal.woff2', 'fonts/literata-cyrillic-400-normal.woff2', 'fonts/literata-latin-600-normal.woff2', 'fonts/literata-cyrillic-600-normal.woff2', 'fonts/grenze-gotisch-latin-600-normal.woff2'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); });
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;   // запити до GitHub не кешуємо
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok) { const copy = r.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(e.request, copy))); }
    return r;
  }).catch(() => caches.match(e.request).then(r => r || Response.error())));
});
