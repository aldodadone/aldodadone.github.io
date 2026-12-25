/* ==========================================================================
   Fa funzionare l'applicazione anche senza rete.
   - Le pagine si chiedono sempre alla rete: la copia serve solo se non risponde.
   - Stili, script, caratteri e immagini si prendono dalla copia. Quando uno
     cambia, basta aggiornare il suo ?v= nelle pagine, come già si fa.
   Le immagini della Guida si scaricano solo se servono.
   L'elenco dei file si ricava dalle pagine stesse: qui non c'è niente da tenere
   allineato. Cambiando VERSIONE si buttano le copie vecchie.
   I testi di chi scrive non passano di qui: stanno nella memoria del browser.
   ========================================================================== */
'use strict';
const VERSIONE = 'scrittura-6';
/* caratteri che si scaricano solo se servono: altri alfabeti latini, «Più leggibile», spessori usati solo nel resto del sito */
const SU_RICHIESTA = /latin-ext|atkinson|inter-latin-[68]00/;
const TINTA = 'semargine-tinta'; /* il colore della palette scelta, lasciato da js/installa.js */
const PAGINE = ['index.html', 'foglio.html', 'guida.html'];
const ATTESA = 4000;

const assoluto = (u, base) => new URL(u, base).href;
const nostra = u => new URL(u).origin === self.location.origin;
/* foglio.html?spazio=… è sempre la stessa pagina */
const pagina = u => { const x = new URL(u); if (x.pathname.endsWith('/')) x.pathname += 'index.html'; return x.origin + x.pathname; };

async function prepara() {
  const cache = await caches.open(VERSIONE), file = new Set([assoluto('manifest.webmanifest', self.location)]);
  const prendi = async u => {
    const r = await fetch(u, { cache: 'no-cache' });
    if (!r.ok) throw new Error(u);
    await cache.put(u, r.clone());
    return r.text();
  };
  for (const p of PAGINE) {
    const u = assoluto(p, self.location), html = await prendi(u);
    for (const m of html.matchAll(/(?:src|srcset|href)="([^"]+\.(?:css|js|svg|png)(?:\?[^"]*)?)"/g)) file.add(assoluto(m[1], u));
  }
  await Promise.all([...file].filter(nostra).map(async u => {
    const t = await prendi(u);
    if (!/\.css(\?|$)/.test(u)) return;
    const altri = [...t.matchAll(/url\(["']?([^)"']+)["']?\)/g)].map(m => m[1]).filter(x => !x.startsWith('data:') && !x.startsWith('#') && !SU_RICHIESTA.test(x));
    await Promise.all([...new Set(altri)].map(x => prendi(assoluto(x, u))));
  }));
}

self.addEventListener('install', e => e.waitUntil(prepara().then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(
  caches.keys()
    .then(nomi => Promise.all(nomi.filter(n => n.startsWith('scrittura-') && n !== VERSIONE).map(n => caches.delete(n))))
    .then(() => self.clients.claim())
));

async function daRete(req) {
  const cache = await caches.open(VERSIONE), chiave = pagina(req.url);
  const rete = fetch(req).then(r => { if (r.ok) cache.put(chiave, r.clone()); return r; });
  rete.catch(() => {});
  const copia = await cache.match(chiave);
  if (!copia) return rete;
  const lenta = new Promise(si => setTimeout(() => si(copia), ATTESA));
  return Promise.race([rete.catch(() => copia), lenta]);
}
async function daCopia(req) {
  const cache = await caches.open(VERSIONE), copia = await cache.match(req);
  if (copia) return copia;
  const r = await fetch(req);
  if (r.ok && r.status === 200) cache.put(req, r.clone());
  return r;
}

/* il manifesto prende il colore della palette, così la schermata di avvio non stacca */
async function manifesto(req) {
  const r = await daRete(req);
  try {
    const t = await (await caches.open(TINTA)).match('tinta'), tinta = t && await t.text();
    if (!/^#[0-9A-F]{6}$/.test(tinta || '')) return r;
    const m = await r.clone().json();
    m.background_color = m.theme_color = tinta;
    return new Response(JSON.stringify(m), { headers: { 'Content-Type': 'application/manifest+json' } });
  } catch (e) { return r; }
}

self.addEventListener('fetch', e => {
  const r = e.request;
  /* radio e altri siti restano fuori */
  if (r.method !== 'GET' || !nostra(r.url)) return;
  if (r.mode === 'navigate') { if (r.url.startsWith(self.registration.scope)) e.respondWith(daRete(r)); return; }
  if (/\/scrittura\/manifest\.webmanifest$/.test(new URL(r.url).pathname)) { e.respondWith(manifesto(r)); return; }
  if (/\.(css|js|woff2|svg|webp|png|webmanifest)$/.test(new URL(r.url).pathname)) e.respondWith(daCopia(r));
});
