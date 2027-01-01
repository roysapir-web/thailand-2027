const V = 'mycj9nh9';
const CACHE = 'tt-' + V;
const CORE = ['./', 'index.html', 'app.css?v=' + V, 'app.js?v=' + V, 'data.bin', 'manifest.webmanifest', 'fonts/heebo-hebrew-wght-normal.woff2', 'fonts/heebo-latin-wght-normal.woff2', 'icons/icon-192.png', 'icons/apple-touch-icon.png'];
const IMGS = ["img/kohlarn.jpg","img/kohlarn2.jpg","img/jomtien.jpg","img/sanctuary.jpg","img/choengmon.jpg","img/choengmon2.jpg","img/bigbuddha.jpg","img/plailaem.jpg","img/silver.jpg","img/angthong.jpg","img/sunset.jpg","img/hinta.jpg","img/elephant.jpg","img/lamai.jpg","img/watarun.jpg","img/palace.jpg","img/watpho.jpg","img/skyline.jpg","img/river.jpg","img/paragon.jpg","img/kempinski.jpg","img/market.jpg","photos/p01.jpg","photos/p02.jpg","photos/p03.jpg","photos/p04.jpg","photos/p05.jpg","photos/p06.jpg","photos/p07.jpg","photos/p08.jpg","photos/p09.jpg","photos/p10.jpg","photos/p11.jpg","photos/p12.jpg","photos/p13.jpg","photos/p14.jpg","photos/p15.jpg","photos/p16.jpg","photos/p17.jpg","photos/p18.jpg","photos/p19.jpg","photos/p20.jpg","photos/p21.jpg","photos/p22.jpg","photos/p23.jpg","photos/p24.jpg","photos/p25.jpg","photos/p26.jpg","photos/p27.jpg","photos/p28.jpg","photos/p29.jpg","photos/p30.jpg","photos/p31.jpg","photos/p32.jpg","photos/p33.jpg","photos/p34.jpg","photos/p35.jpg","photos/p36.jpg","photos/p37.jpg","photos/p38.jpg","photos/p39.jpg","photos/p40.jpg","photos/p41.jpg","photos/p42.jpg","photos/p43.jpg","photos/p44.jpg","photos/p45.jpg","photos/p46.jpg","photos/p47.jpg","photos/p48.jpg","photos/p49.jpg","photos/p50.jpg","photos/p51.jpg","photos/p52.jpg","photos/p53.jpg","photos/p54.jpg","photos/p55.jpg","photos/p56.jpg","photos/p57.jpg","photos/p58.jpg","photos/p59.jpg","photos/p60.jpg","photos/p61.jpg","photos/p62.jpg","photos/p63.jpg","photos/p64.jpg","photos/p65.jpg","photos/p66.jpg","photos/p67.jpg","photos/p68.jpg","photos/p69.jpg","photos/p70.jpg"];
self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    await c.addAll(CORE.map(u => new Request(u, { cache: 'reload' })));
    await Promise.all(IMGS.map(n => c.add(new Request(n, { cache: 'reload' })).catch(() => {})));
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
    if (res.ok && (u.pathname.includes('/img/') || u.pathname.includes('/photos/'))) { const cl = res.clone(); caches.open(CACHE).then(c => c.put(e.request, cl)); }
    return res;
  })));
});
