// Service worker van DX Field Station: bewaart de app op het toestel, zodat hij ook zonder internet start.
// De bouwstap vult 2.0.0-beta.15.1-424fdbda in. Een nieuwe versie wacht tot de gebruiker op "Nu bijwerken" tikt.
const CACHE = 'dxfs-2.0.0-beta.15.1-424fdbda';
const FONTS = 'dxfs-fonts';
const REFS = 'dxfs-refs';
const SPEECH = 'dxfs-speech';
const VOSK = 'dxfs-vosk';
// Let op: Cloudflare stuurt /index.html door naar /, dus de pagina wordt als './' bewaard.
const CORE = ['./', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png',
  './icons/icon-maskable-512.png', './icons/apple-touch-icon.png'];

// Een doorgestuurd antwoord mag een browser niet als pagina gebruiken: maak er een gewoon antwoord van.
async function clean(r) {
  if (!r || !r.redirected) return r;
  const body = await r.blob();
  return new Response(body, { status: r.status, statusText: r.statusText, headers: r.headers });
}

self.addEventListener('install', (e) => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    for (const u of CORE) {
      const r = await fetch(new Request(u, { cache: 'reload' }));
      if (!r.ok) throw new Error('kon niet bewaren: ' + u);
      await c.put(u, await clean(r));
    }
  })());
});

self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k.startsWith('dxfs-') && k !== CACHE && k !== FONTS && k !== REFS && k !== SPEECH && k !== VOSK) await caches.delete(k);
    await self.clients.claim();
  })());
});

self.addEventListener('message', (e) => {
  if (e.data && e.data.type === 'dxfs-skip-waiting') self.skipWaiting();
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // referentielijsten (In de buurt): eerst uit de opslag, op de achtergrond verversen
  // gesproken woorden (Luistertraining): vaste namen, dus eenmaal opgehaald blijven ze bewaard (ook onderweg zonder internet)
  // spraakherkenning (Letters leren): groot en vast, dus eenmaal opgehaald bewaren
  if (url.origin === self.location.origin && url.pathname.includes('/vosk/')) {
    e.respondWith((async () => {
      const c = await caches.open(VOSK);
      const hit = await c.match(req);
      if (hit) return hit;
      const r = await fetch(req);
      if (r.ok && r.status === 200) c.put(req, r.clone());
      return r;
    })());
    return;
  }
  if (url.origin === self.location.origin && url.pathname.includes('/speech/')) {
    e.respondWith((async () => {
      const c = await caches.open(SPEECH);
      const hit = await c.match(req);
      if (hit) return hit;
      const r = await fetch(req);
      if (r.ok) c.put(req, r.clone());
      return r;
    })());
    return;
  }
  if (url.origin === self.location.origin && url.pathname.includes('/refs/')) {
    e.respondWith((async () => {
      const c = await caches.open(REFS);
      const hit = await c.match(req);
      const net = fetch(req).then((r) => { if (r.ok) c.put(req, r.clone()); return r; }).catch(() => hit || new Response('[]', { headers: { 'Content-Type': 'application/json' } }));
      return hit || net;
    })());
    return;
  }
  if (url.origin === self.location.origin) {
    if (req.mode === 'navigate') {
      e.respondWith((async () => {
        const hit = await caches.match('./', { cacheName: CACHE });
        return (await clean(hit)) || fetch(req);
      })());
    } else {
      e.respondWith(caches.match(req, { cacheName: CACHE, ignoreSearch: true }).then((r) => clean(r)).then((r) => r || fetch(req)));
    }
    return;
  }
  // Lettertypen van Google: bewaren voor offline gebruik
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    e.respondWith((async () => {
      const c = await caches.open(FONTS);
      const hit = await c.match(req);
      const net = fetch(req).then((r) => { if (r.ok || r.type === 'opaque') c.put(req, r.clone()); return r; }).catch(() => hit);
      return hit || net;
    })());
  }
  // Al het andere (spots, online oefenen) gaat gewoon via internet.
});
