/* ==========================================================================
   L'esercitatore anche senza rete.
   - Le pagine si chiedono alla rete: la copia serve solo se non risponde.
   - Stili, script e caratteri si prendono dalla copia, che cambia con il ?v=.
   - Le domande si mostrano dalla copia e intanto si aggiornano. Si conservano
     quelle aperte almeno una volta; tutte, solo se chi studia lo chiede.
   Le copie vecchie si buttano quando cambia VERSIONE, uguale al ?v= delle pagine.
   I progressi non passano di qui: stanno nella memoria del browser.
   ========================================================================== */
'use strict';
const VERSIONE = 'esercizi-202612260100';
const DATI = 'esercizi-dati';
const PAGINE = ['index.html', 'ripasso.html', 'progressi.html', 'simulazione/index.html', 'simulazione/prova.html', 'simulazione/private.html', 'simulazione/privata.html',
  ...['matematica', 'fisica', 'chimica', 'biologia'].flatMap((m) => [`${m}/index.html`, `${m}/allenamento.html`])];
const ATTESA = 4000;

const assoluto = (u, base) => new URL(u, base).href;
const nostra = (u) => new URL(u).origin === self.location.origin;
// allenamento.html?a=… è sempre la stessa pagina
const pagina = (u) => { const x = new URL(u); if (x.pathname.endsWith('/')) x.pathname += 'index.html'; return x.origin + x.pathname; };
// una pagina chiama stili e script, uno script altri script, uno stile i caratteri
const CERCA = {
  html: /(?:src|href)="([^"]+\.(?:css|js|svg|webmanifest)(?:\?[^"]*)?)"/g,
  js: /from '(\.[^']+)'/g,
  css: /url\((\.\.\/fonts\/(?:inter|space-grotesk-latin-600)[^)]*)\)/g
};

async function prepara() {
  const cache = await caches.open(VERSIONE);
  const visti = new Set();
  const prendi = async (u, opzioni) => {
    if (visti.has(u) || !nostra(u)) return;
    visti.add(u);
    const r = await fetch(u, opzioni);
    if (!r.ok) throw new Error(u);
    await cache.put(u, r.clone());
    const cerca = CERCA[new URL(u).pathname.split('.').pop()];
    if (cerca) await Promise.all([...(await r.text()).matchAll(cerca)].map((m) => prendi(assoluto(m[1], u))));
  };
  await Promise.all(PAGINE.map((p) => prendi(assoluto(p, self.location), { cache: 'no-cache' })));
  await (await caches.open(DATI)).add(assoluto('dati/indice.json', self.location));
}

self.addEventListener('install', (e) => e.waitUntil(prepara().then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(
  caches.keys()
    .then((nomi) => Promise.all(nomi.filter((n) => n.startsWith('esercizi-') && n !== VERSIONE && n !== DATI).map((n) => caches.delete(n))))
    .then(() => self.clients.claim())
));

async function daRete(req) {
  const cache = await caches.open(VERSIONE);
  const chiave = pagina(req.url);
  const rete = fetch(req).then((r) => { if (r.ok) cache.put(chiave, r.clone()); return r; });
  rete.catch(() => {});
  const copia = await cache.match(chiave);
  if (!copia) return rete;
  const lenta = new Promise((si) => setTimeout(() => si(copia), ATTESA));
  return Promise.race([rete.catch(() => copia), lenta]);
}

async function daCopia(req) {
  const cache = await caches.open(VERSIONE);
  const copia = await cache.match(req);
  if (copia) return copia;
  try {
    const r = await fetch(req);
    if (r.status === 200) cache.put(req, r.clone());
    return r;
  } catch (errore) {
    // senza rete va bene anche la versione di prima
    const vecchia = await cache.match(req, { ignoreSearch: true });
    if (vecchia) return vecchia;
    throw errore;
  }
}

async function domande(e) {
  const cache = await caches.open(DATI);
  const copia = await cache.match(e.request);
  const rete = fetch(e.request, { cache: 'no-cache' }).then((r) => { if (r.ok) cache.put(e.request, r.clone()); return r; });
  if (!copia) return rete;
  e.waitUntil(rete.catch(() => {}));
  return copia;
}

self.addEventListener('fetch', (e) => {
  const r = e.request;
  if (r.method !== 'GET' || !nostra(r.url)) return;
  const dentro = r.url.startsWith(self.registration.scope);
  if (r.mode === 'navigate') { if (dentro) e.respondWith(daRete(r)); return; }
  if (dentro && r.url.endsWith('.json')) { e.respondWith(domande(e)); return; }
  if (/\.(css|js|woff2|svg|webp|png|webmanifest)$/.test(new URL(r.url).pathname)) e.respondWith(daCopia(r));
});
