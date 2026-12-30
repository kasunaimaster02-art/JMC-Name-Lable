/* Offline support. Own files: network first (updates show at once), cache when offline. */
const CACHE = 'jmc-labels-v40';
const CORE = ['./', 'style.css?v=40', 'assets-bundle.js?v=40', 'templates.js?v=40', 'legacy-font.js?v=40', '4u-amantha.ttf?v=40', 'priyangani.ttf?v=40', 'amarabandu.ttf?v=40', 'parasathu.ttf?v=40', 'apura.ttf?v=40', 'upeksha.ttf?v=40', 'themes-kids.js?v=40', 'themes-classic.js?v=40', 'themes-packs.js?v=40', 'themes-name-tags.js?v=40',
  'app.js?v=40', 'pwa.js?v=40', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];
const PDF_LIB = 'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js';
const CDN = ['cdnjs.cloudflare.com', 'fonts.googleapis.com', 'fonts.gstatic.com'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then(async (c) => {
    await c.addAll(CORE);
    try { await c.put(PDF_LIB, await fetch(PDF_LIB, { mode: 'no-cors' })); } catch (err) {}
  }).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys()
    .then((keys) => Promise.all(keys.filter((k) => k.startsWith('jmc-labels-') && k !== CACHE).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const save = (res) => {
    if (res.ok || res.type === 'opaque') {
      const copy = res.clone();
      e.waitUntil(caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {}));
    }
    return res;
  };
  if (url.origin === self.location.origin) {
    e.respondWith(fetch(req, { cache: 'no-cache' }).then(save).catch(async () =>
      (await caches.match(req)) ||
      (await caches.match(req, { ignoreSearch: true })) ||
      (req.mode === 'navigate' ? await caches.match('./') : Response.error())));
  } else if (CDN.includes(url.hostname)) {
    e.respondWith(caches.match(req).then((hit) => hit || fetch(req).then(save)));
  }
});
