// Service worker van DX Field Station: bewaart de app op het toestel, zodat hij ook zonder internet start.
// De bouwstap vult 2.0.0-beta.20.2-b55f2ec2 in. Een nieuwe versie wacht tot de gebruiker op "Nu bijwerken" tikt.
const CACHE = 'dxfs-2.0.0-beta.20.2-b55f2ec2';
const FONTS = 'dxfs-fonts';
const REFS = 'dxfs-refs';
const TILES = 'dxfs-tiles';
// CW-decoder Engine 3 (cw-model/: model en onnxruntime, ongeveer 17 MB): pas opgehaald bij de eerste start van de decoder,
// daarna bewaard voor gebruik zonder internet. De naam bevat het model, zodat een nieuw model het oude vervangt.
const CW3 = 'dxfs-cw3-nieuw-27dec2026';
const CW3_VAST = ['eigen/eigen-worker.mjs', 'eigen/eigen-core.mjs', 'eigen/toon-decoder.mjs', 'eigen/frontend.mjs',
  'ort/ort.wasm.min.mjs', 'ort/ort-wasm-simd-threaded.mjs', 'ort/ort-wasm-simd-threaded.wasm'];
const TILES_MAX = 300; // bekeken kaarttegels: de oudst gebruikte vallen eruit (LRU)
const TILE_HOSTS = /^(tile\.openstreetmap\.org|[a-c]\.tile\.opentopomap\.org|server\.arcgisonline\.com)$/;
// Let op: Cloudflare stuurt /index.html door naar /, dus de pagina wordt als './' bewaard.
const CORE = ['./', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png',
  './icons/icon-maskable-512.png', './icons/apple-touch-icon.png'];

// Een doorgestuurd antwoord mag een browser niet als pagina gebruiken: maak er een gewoon antwoord van.
async function clean(r) {
  if (!r || !r.redirected) return r;
  const body = await r.blob();
  return new Response(body, { status: r.status, statusText: r.statusText, headers: r.headers });
}

// Welke bestanden van de decoder ontbreken nog op dit toestel? Met kijk = true alleen kijken, niets ophalen.
async function cw3Mis(kijk) {
  const adres = (f) => new URL('cw-model/' + f, self.location.href).href, actief = adres('eigen/modellen/actief.json');
  if (kijk && !(await caches.has(CW3))) return [actief];
  const c = await caches.open(CW3);
  let r = await c.match(actief);
  if (!r) {
    if (kijk) return [actief];
    r = await fetch(actief, { cache: 'reload' });
    if (!r.ok) throw new Error('HTTP ' + r.status);
    await c.put(actief, r.clone());
  }
  const naam = (await r.json()).naam, mis = [];
  for (const f of [...CW3_VAST, `eigen/modellen/${naam}/model.onnx.json`, `eigen/modellen/${naam}/model.onnx`]) if (!(await c.match(adres(f)))) mis.push(adres(f));
  return mis;
}
// Stond de decoder al op dit toestel en brengt deze versie een nieuw model? Dan dat model meteen meenemen: het oude verdwijnt zo,
// en in het park is er geen bereik om het op te halen. Lukt het niet, dan gaat de update gewoon door.
async function cw3Mee() {
  try {
    let had = false;
    for (const k of await caches.keys()) if (k.startsWith('dxfs-cw3-') && k !== CW3 && (await (await caches.open(k)).keys()).some((q) => /\.onnx$/.test(q.url))) had = true;
    if (!had) return;
    const mis = await cw3Mis(false), c = await caches.open(CW3);
    for (const u of mis) { const r = await fetch(u, { cache: 'reload' }); if (!r.ok) return; await c.put(u, r); }
  } catch (_) { /* later via Klaarzetten of bij de start van de decoder */ }
}

self.addEventListener('install', (e) => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    for (const u of CORE) {
      const r = await fetch(new Request(u, { cache: 'reload' }));
      if (!r.ok) throw new Error('kon niet bewaren: ' + u);
      await c.put(u, await clean(r));
    }
    await cw3Mee();
  })());
});

self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k.startsWith('dxfs-') && k !== CACHE && k !== FONTS && k !== REFS && k !== TILES && k !== CW3) await caches.delete(k);
    await self.clients.claim();
  })());
});

self.addEventListener('message', (e) => {
  if (e.data && e.data.type === 'dxfs-skip-waiting') self.skipWaiting();
  // Klaarzetten (src/v2/activatie/offline.js) vraagt wat er van de decoder nog ontbreekt en haalt dat zelf op
  if (e.data && e.data.type === 'dxfs-cw3') e.waitUntil(cw3Mis(!!e.data.kijk).then((mis) => ({ cache: CW3, mis }), (x) => ({ fout: x.message })).then((m) => e.ports[0].postMessage(m)));
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // referentielijsten (In de buurt): eerst uit de opslag, op de achtergrond verversen
  if (url.origin === self.location.origin && url.pathname.includes('/cw-model/')) {
    if (req.cache === 'reload') return; // Klaarzetten haalt en bewaart zelf
    e.respondWith((async () => {
      const c = await caches.open(CW3);
      const hit = await c.match(req);
      if (hit) return hit;
      const r = await fetch(req);
      if (r.ok && r.status === 200) c.put(req, r.clone());
      return r;
    })());
    return;
  }
  if (url.origin === self.location.origin && url.pathname.includes('/refs/')) {
    e.respondWith((async () => {
      const c = await caches.open(REFS);
      const hit = req.cache === 'reload' ? null : await c.match(req); // 'Klaarzetten' wil de nieuwste lijst
      const net = fetch(req).then((r) => { if (r.ok) c.put(req, r.clone()); return r; }).catch(() => hit || new Response('', { status: 504, statusText: 'offline' })); // geen lege lijst: de app moet weten dat hij ontbreekt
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
  // Kaarttegels die je bekeken hebt: beperkt bewaren (TILES_MAX), zodat de kaart ook zonder bereik iets toont
  if (TILE_HOSTS.test(url.hostname) && (url.hostname !== 'server.arcgisonline.com' || url.pathname.includes('/tile/'))) {
    e.respondWith((async () => {
      const c = await caches.open(TILES);
      const hit = await c.match(req.url);
      if (hit) {
        // LRU: opnieuw achteraan zetten (de volgorde van keys() is de volgorde van plaatsen)
        e.waitUntil((async () => { try { await c.delete(req.url); await c.put(req.url, hit.clone()); } catch (_) { /* niet erg */ } })());
        return hit;
      }
      try {
        // met CORS ophalen: een ondoorzichtig antwoord telt in sommige browsers als enorm groot in de opslag
        const r = await fetch(req.url, { mode: 'cors', credentials: 'omit' });
        if (r.ok) {
          const kopie = r.clone();
          e.waitUntil((async () => {
            try {
              await c.put(req.url, kopie);
              const keys = await c.keys();
              for (let i = 0; i < keys.length - TILES_MAX; i++) await c.delete(keys[i]);
            } catch (_) { /* opslag vol: de kaart werkt gewoon online door */ }
          })());
        }
        return r;
      } catch (_) {
        try { return await fetch(req); } catch (__) { return new Response('', { status: 504, statusText: 'offline' }); }
      }
    })());
    return;
  }
  // Al het andere (spots) gaat gewoon via internet.
});
