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

export function verificaNumero(valore, esercizio) {
  // Lo studente può scrivere l'unità accanto al numero ("9,8 m/s"): la togliamo
  // prima di convertire, perché l'unità è già indicata accanto al campo.
  let testo = String(valore).replace(/\s+/g, '').replace(',', '.').replace(/[−–—]/g, '-');
  const unita = String(esercizio.unita || '').replace(/\s+/g, '');
  if (unita && testo.toLowerCase().endsWith(unita.toLowerCase())) {
    testo = testo.slice(0, -unita.length);
  }
  if (testo === '') return false;
  const v = Number(testo);
  if (!Number.isFinite(v)) return false;
  const tolleranza = typeof esercizio.tolleranza === 'number' ? esercizio.tolleranza : 0.001;
  return Math.abs(v - esercizio.risposta) <= tolleranza;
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
