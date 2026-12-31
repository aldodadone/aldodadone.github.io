// L'esercitatore come app e senza rete (vedi ../sw.js).
import { PROVE } from './prove.js?v=202612311900';

const qui = (u) => new URL(`../${u}`, import.meta.url).href;
const COPIA = 'esercizi-dati';
const avvisa = new Set();
let proposta = null;

const installata = window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
// l'iPad si presenta come un Mac, ma si tocca
const apple = /iPhone|iPad|iPod/.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
export const senzaRete = 'serviceWorker' in navigator && window.isSecureContext;

if (senzaRete) {
  // dopo il caricamento: prima viene la pagina
  const registra = () => navigator.serviceWorker.register(qui('sw.js')).catch(() => { /* si usa lo stesso, ma solo con la rete */ });
  if (document.readyState === 'complete') registra();
  else window.addEventListener('load', registra, { once: true });
}
window.addEventListener('beforeinstallprompt', (ev) => {
  ev.preventDefault();
  proposta = ev;
  avvisa.forEach((f) => f());
});
window.addEventListener('appinstalled', () => {
  proposta = null;
  avvisa.forEach((f) => f());
});

export const siPuoInstallare = () => !installata && (!!proposta || apple);
export const quandoCambia = (f) => avvisa.add(f);

// Chrome apre la sua finestra; su iPhone si fa a mano e si spiega come.
export async function installa() {
  if (!proposta) return 'Tocca Condividi, poi «Aggiungi alla schermata Home». L’app parte senza progressi: portali con «Salva i progressi».';
  const p = proposta;
  proposta = null;
  p.prompt();
  const { outcome } = await p.userChoice;
  avvisa.forEach((f) => f());
  return outcome === 'accepted' ? 'Fatto: trovi Esercizi fra le app del dispositivo.' : '';
}

const PRIVATE = ['logica', 'biologia', 'chimica', 'fisica', 'matematica', 'botanica', 'religione', 'umanitaria'];
const TUTTE = [
  'indice', 'parole', 'matematica', 'fisica', 'chimica', 'biologia',
  ...Object.values(PROVE).flatMap((p) => p.file.map((f) => `simulazione/${f}`)),
  ...PRIVATE.flatMap((m) => [`private/${m}`, `private/${m}-en`]), 'private/cultura-en', 'private/scientifico-en', 'private/letture',
  ...Array.from({ length: 10 }, (_, k) => `private/letture-humanitas-${k}`)
].map((f) => qui(`dati/${f}.json`));

export async function tutteScaricate() {
  if (!window.caches) return false;
  const cache = await caches.open(COPIA);
  const ci = new Set((await cache.keys()).map((r) => r.url));
  return TUTTE.every((u) => ci.has(u));
}

export async function scaricaTutte(avanza) {
  const cache = await caches.open(COPIA);
  let fatte = 0;
  for (const u of TUTTE) {
    if (!(await cache.match(u))) await cache.add(u);
    fatte += 1;
    avanza(Math.round((fatte / TUTTE.length) * 100));
  }
}
