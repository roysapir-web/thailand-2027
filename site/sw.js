const V = 'mx9j9vte';
const CACHE = 'tt-' + V;
const CORE = ['./', 'index.html', 'app.css?v=' + V, 'app.js?v=' + V, 'data.bin', 'manifest.webmanifest', 'fonts/heebo-hebrew-wght-normal.woff2', 'fonts/heebo-latin-wght-normal.woff2', 'icons/icon-192.png', 'icons/apple-touch-icon.png'];
const IMGS = ["kohlarn","kohlarn2","jomtien","sanctuary","choengmon","choengmon2","bigbuddha","plailaem","silver","angthong","sunset","hinta","elephant","lamai","watarun","palace","watpho","skyline","river","paragon","kempinski","market"];
self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    await c.addAll(CORE.map(u => new Request(u, { cache: 'reload' })));
    await Promise.all(IMGS.map(n => c.add(new Request('img/' + n + '.jpg', { cache: 'reload' })).catch(() => {})));
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k !== CACHE) await caches.delete(k);
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  if (e.request.mode === 'navigate') {
    e.respondWith(caches.match('index.html').then(r => r || fetch(e.request)));
    return;
  }
  if (u.pathname.endsWith('data.bin')) {
    e.respondWith(fetch(e.request).then(r => { if (r.ok) { const cl = r.clone(); caches.open(CACHE).then(c => c.put('data.bin', cl)); } return r; }).catch(() => caches.match('data.bin')));
    return;
  }
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(res => {
    if (res.ok && u.pathname.includes('/img/')) { const cl = res.clone(); caches.open(CACHE).then(c => c.put(e.request, cl)); }
    return res;
  })));
});
