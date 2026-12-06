/* Rafaqah app: saves every file on the phone so it opens without a signal.
   When you change any file, raise the number in CACHE (v1 -> v2) so phones pick up the new version. */
const CACHE = 'rafaqah-app-v14';
const FILES = [
  './', 'index.html', 'app.css', 'app.js', 'content.js', 'manifest.webmanifest',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/maskable-512.png', 'icons/apple-touch-icon.png', 'icons/favicon-32.png',
  'fonts/rf-amiri-normal-400-arabic.woff2', 'fonts/rf-amiri-normal-700-arabic.woff2',
  'fonts/rf-cormorant-normal-300-700-latin.woff2', 'fonts/rf-cormorant-normal-300-700-latin-ext.woff2',
  'fonts/rf-cormorant-italic-300-700-latin.woff2', 'fonts/rf-cormorant-italic-300-700-latin-ext.woff2',
  'fonts/rf-manrope-normal-300-800-latin.woff2', 'fonts/rf-manrope-normal-300-800-latin-ext.woff2',
  ...['welcome', 'prepare', 'ihram', 'arrive', 'tawaf', 'sai', 'hair', 'complete', 'duas', 'packing', 'mistakes', 'journey', 'more', 'phrases'].map(n => `art/${n}.webp`),
  ...['help', 'lost', 'group', 'hotel', 'number', 'gate', 'toilet', 'wudu', 'sisters', 'masa', 'doctor', 'ambulance', 'diabetes', 'pharmacy', 'bag', 'property', 'noarabic', 'english', 'taxi', 'thanks'].map(n => `audio/ph-${n}.mp3`)
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()));  // 'reload' skips the browser's own cache so a new version is never saved stale
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('rafaqah-app-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

/* Saved copy first (instant, works offline), then quietly refresh it from the internet for next time. */
self.addEventListener('fetch', e => {
  const req = e.request;
  const u = new URL(req.url);
  if (req.method !== 'GET' || u.origin !== self.location.origin || u.pathname.endsWith('.mp4')) return;   // videos stream straight from the internet (Safari needs that)
  e.respondWith(caches.open(CACHE).then(async cache => {
    const hit = await cache.match(req, { ignoreSearch: true });
    const fresh = fetch(req).then(res => { if (res && res.ok && res.type === 'basic' && hit) cache.put(req, res.clone()); return res; }).catch(() => undefined);
    if (hit) { e.waitUntil(fresh); return hit; }
    const res = await fresh;               // not saved: use the internet (only the app's own files are kept)
    if (res) return res;
    if (req.mode === 'navigate') { const shell = await cache.match('index.html'); if (shell) return shell; }
    return new Response('You are offline and this page was not saved yet.', { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
  }));
});
