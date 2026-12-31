// Funzioni condivise dalla sezione studenti.
// Il progresso resta solo su questo dispositivo: nessun invio, nessun account.

const CHIAVE = 'aldodadone.studenti.v1';

export function leggiProgresso() {
  try {
    const grezzo = localStorage.getItem(CHIAVE);
    const dati = grezzo ? JSON.parse(grezzo) : {};
    return dati && typeof dati === 'object' ? dati : {};
  } catch (e) {
    return {};
  }
}

// Gli esiti già salvati per gli esercizi di una coda: id → giusto o sbagliato.
export function esitiSalvati(materia, coda) {
  const p = leggiProgresso();
  const trovati = new Map();
  for (const e of coda) {
    const esiti = p?.[materia]?.[e._arg]?.esiti;
    if (esiti && Object.prototype.hasOwnProperty.call(esiti, e.id)) trovati.set(e.id, !!esiti[e.id]);
  }
  return trovati;
}

function salvaProgresso(dati) {
  try {
    localStorage.setItem(CHIAVE, JSON.stringify(dati));
  } catch (e) {
    /* navigazione privata: il progresso vale solo per la sessione */
  }
}

// Quanti esercizi risultano fatti e corretti per un argomento.
export function statoArgomento(progresso, materia, arg, esercizi) {
  const s = progresso?.[materia]?.[arg];
  const esiti = s?.esiti ?? {};
  let fatti = 0;
  let corretti = 0;
  for (const e of esercizi) {
    if (Object.prototype.hasOwnProperty.call(esiti, e.id)) {
      fatti++;
      if (esiti[e.id]) corretti++;
    }
  }
  return {
    fatti,
    corretti,
    totale: esercizi.length,
    ultimo: s?.ultimo ?? null,
    aggiornato: s?.aggiornato ?? 0
  };
}

// Come statoArgomento, ma conosce solo il numero di esercizi (indice).
export function statoIndice(progresso, materia, arg, totale) {
  const s = progresso?.[materia]?.[arg];
  const esiti = s?.esiti ?? {};
  let fatti = 0;
  let corretti = 0;
  for (const k of Object.keys(esiti)) {
    if (Object.prototype.hasOwnProperty.call(esiti, k)) {
      fatti++;
      if (esiti[k]) corretti++;
    }
  }
  return {
    fatti,
    corretti,
    totale,
    ultimo: s?.ultimo ?? null,
    aggiornato: s?.aggiornato ?? 0
  };
}

export function registraEsito(materia, arg, id, corretto) {
  const p = leggiProgresso();
  if (!p[materia]) p[materia] = {};
  if (!p[materia][arg]) p[materia][arg] = { esiti: {} };
  const s = p[materia][arg];
  s.esiti = s.esiti || {};
  s.esiti[id] = !!corretto;
  s.ultimo = id;
  s.aggiornato = Date.now();
  salvaProgresso(p);
}

export function normalizza(testo) {
  return String(testo)
    .toLowerCase()
    .replace(/[’']/g, "'")
    .replace(/[–—−]/g, '-')
    .replace(/\s+/g, '')
    .replace(/,/g, '.')
    .replace(/^[a-z]=/, '')
    .replace(/=.*$/, '')
    .replace(/\.$/, '');
}

const APICI = '⁰¹²³⁴⁵⁶⁷⁸⁹';

// «10⁻⁵» e «10^-5» diventano la stessa cosa, e così «m/s²» e «m/s^2».
function appiana(testo) {
  return String(testo ?? '')
    .replace(/[⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+/g, (g) => `^${g.replace(/⁻/g, '-').replace(/[^-]/g, (c) => APICI.indexOf(c))}`)
    .replace(/[−–—]/g, '-')
    .replace(/\s+/g, '')
    .toLowerCase();
}

// Tutti i modi ragionevoli di leggere un numero scritto a mano: «9,8 m/s»,
// «x = 3», «2·10^-5», «-5/9», «25.920». Più letture solo quando il punto può
// separare le migliaia o i decimali.
export function leggiNumeri(valore, unita = '') {
  let testo = appiana(valore);
  const u = appiana(unita);
  if (u && testo.endsWith(u) && testo.length > u.length) testo = testo.slice(0, -u.length);
  testo = testo.replace(/^[a-z]?=/, '').replace(/^≈/, '').replace(/^\+/, '');

  const potenza = testo.match(/^(?:(-?[\d.,]+)[·*x×.])?10(?:\^\(?([+-]?\d+)\)?|(-\d+))$/);
  const eNotazione = testo.match(/^(-?[\d.,]+)e([+-]?\d+)$/);
  let esponente = 0;
  if (potenza) {
    esponente = Number(potenza[2] ?? potenza[3]);
    testo = potenza[1] ?? '1';
  } else if (eNotazione) {
    esponente = Number(eNotazione[2]);
    testo = eNotazione[1];
  }

  const frazione = testo.match(/^(-?\d+(?:[.,]\d+)?)\/(\d+(?:[.,]\d+)?)$/);
  if (frazione) {
    const sotto = Number(frazione[2].replace(',', '.'));
    return sotto ? [Number(frazione[1].replace(',', '.')) / sotto] : [];
  }

  const letture = [];
  if (/^-?\d*[.,]?\d+$|^-?\d+[.,]$/.test(testo)) letture.push(Number(testo.replace(',', '.')));
  if (/^-?[1-9]\d{0,2}(\.\d{3})+(,\d+)?$/.test(testo)) {
    letture.push(Number(testo.replace(/\./g, '').replace(',', '.')));
  }
  return letture
    .filter(Number.isFinite)
    .map((n) => (esponente ? Number(`${n}e${esponente}`) : n));
}

export function vicino(numeri, atteso, tolleranza) {
  // il minimo assorbe solo gli errori di calcolo del computer
  const margine = Math.max(tolleranza, Math.abs(atteso) * 1e-9);
  return numeri.some((n) => Math.abs(n - atteso) <= margine);
}

export function verificaNumero(valore, esercizio) {
  const tolleranza = typeof esercizio.tolleranza === 'number' ? esercizio.tolleranza : 0.001;
  return vicino(leggiNumeri(valore, esercizio.unita), esercizio.risposta, tolleranza);
}

// Completamento: vale una delle forme scritte oppure, se la risposta è un
// numero, un valore vicino a quello giusto.
export function verificaTesto(valore, esercizio) {
  const scritto = normalizza(valore);
  if (scritto === '') return false;
  if ((esercizio.risposte || []).some((r) => normalizza(r) === scritto)) return true;
  if (typeof esercizio.valore !== 'number') return false;
  return vicino(leggiNumeri(valore, esercizio.unita), esercizio.valore, esercizio.tolleranza || 0);
}

// I numeri si leggono all'italiana: 58,8 e non 58.8.
export function numeroIt(valore) {
  const n = Number(valore);
  if (!Number.isFinite(n)) return String(valore);
  return n.toLocaleString('it-IT', { maximumFractionDigits: 4, useGrouping: false });
}

export function esc(testo) {
  return String(testo).replace(/[&<>"']/g, (c) => {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
  });
}

export function dataBreve(ts) {
  try {
    return new Intl.DateTimeFormat('it-IT', { day: 'numeric', month: 'long' }).format(new Date(ts));
  } catch (e) {
    return '';
  }
}

// Di che genere è una domanda: di ragionamento, con un calcolo o a memoria.
export const genere = (d) => (d.r ? 'r' : d.c ? 'c' : 'm');

// Quante domande di ragionamento e quante con un calcolo su n, date le due parti.
export function posti(n, [ragionamento, calcolo = 0]) {
  const r = Math.round(n * ragionamento);
  return { r, c: Math.min(n - r, Math.round(n * calcolo)) };
}

// Le prime n della fila, con la parte di ragionamento voluta. Il ragionamento più
// semplice (r: 2) viene prima negli allenamenti facili, dopo negli altri. Se un
// genere non basta si completa con l'altro.
export function conRagionamento(fila, n, parte) {
  const verso = parte < 0.25 ? -1 : 1;
  const ragionate = fila.filter((d) => d.r).sort((a, b) => verso * (a.r - b.r));
  const { r } = posti(n, [parte]);
  return [...ragionate.slice(0, r), ...fila.filter((d) => !d.r).slice(0, n - Math.min(r, ragionate.length)), ...ragionate.slice(r)].slice(0, n);
}
