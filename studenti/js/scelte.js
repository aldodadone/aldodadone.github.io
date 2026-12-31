// Livello e argomenti si scelgono insieme, anche più di uno. Il livello scelto
// resta su questo dispositivo e vale in tutte le pagine degli allenamenti.
import { esc } from './comune.js?v=202612311900';

const CHIAVE = 'aldodadone.livelli.v1';
// nell'ordine in cui l'indice conta le domande di ogni argomento
export const LIVELLI = [['base', 'Base'], ['private', 'Università private'], ['filtro', 'Semestre filtro'], ['inglese', 'Private in inglese']];
const NOTI = LIVELLI.map(([l]) => l);
// l'inglese serve solo a chi prepara un test in inglese
const PARTENZA = ['base', 'private', 'filtro'];

export function leggiLivelli() {
  try {
    const letti = (JSON.parse(localStorage.getItem(CHIAVE)) || []).filter((l) => NOTI.includes(l));
    if (letti.length) return letti;
  } catch (e) {
    /* nessun ricordo: si parte da quelli in italiano */
  }
  return PARTENZA;
}

export function ricordaLivelli(livelli) {
  try {
    localStorage.setItem(CHIAVE, JSON.stringify(livelli));
  } catch (e) {
    /* navigazione privata: la scelta vale solo adesso */
  }
}

// Quante domande ci sono: quelle che stanno sia nel semestre filtro sia nelle
// private (l'ultimo numero dell'indice) si contano una volta sola.
export function quanteIn(argomento, livelli) {
  const somma = livelli.reduce((n, l) => n + argomento.l[NOTI.indexOf(l)], 0);
  return somma - (livelli.includes('private') && livelli.includes('filtro') ? argomento.l[4] : 0);
}

// I livelli che una materia ha, e fra questi quelli scelti: se non ce n'è
// nessuno, tutti quelli di partenza.
export function livelliDi(argomenti) {
  return LIVELLI.filter((_, k) => argomenti.some((a) => a.l[k]));
}

export function fraQuesti(livelli, argomenti) {
  const ci = livelliDi(argomenti).map(([l]) => l);
  const buoni = livelli.filter((l) => ci.includes(l));
  return buoni.length ? buoni : PARTENZA.filter((l) => ci.includes(l));
}

// Il livello di una domanda si legge dal suo codice (vedi ripasso.js).
export function livelloDi(id) {
  if (id.startsWith('e|')) return 'filtro';
  if (id.startsWith('p|')) return id.split('|')[1].endsWith('-en') ? 'inglese' : 'private';
  return 'base';
}

// La difficoltà di un allenamento è la parte di domande di ragionamento.
const CHIAVE_DIFFICOLTA = 'aldodadone.difficolta.v1';
export const DIFFICOLTA = [
  ['facile', 'Facile', 0.1, 'Definizioni e calcoli diretti: 1 domanda su 10 è di ragionamento.'],
  ['media', 'Media', 0.4, 'Un po’ di tutto: 4 domande su 10 sono di ragionamento.'],
  ['difficile', 'Difficile', 0.8, 'Casi, esperimenti e confronti: 8 domande su 10 sono di ragionamento.']
];
const difficoltaDi = (id) => DIFFICOLTA.find(([d]) => d === id) ?? DIFFICOLTA[1];
export const ragionamentoDi = (id) => difficoltaDi(id)[2];
export const spiegaDifficolta = (id) => difficoltaDi(id)[3];

export function leggiDifficolta(chiesta) {
  if (DIFFICOLTA.some(([d]) => d === chiesta)) return chiesta;
  try {
    return difficoltaDi(localStorage.getItem(CHIAVE_DIFFICOLTA))[0];
  } catch (e) {
    return 'media';
  }
}

export function ricordaDifficolta(id) {
  try {
    localStorage.setItem(CHIAVE_DIFFICOLTA, id);
  } catch (e) {
    /* navigazione privata: la scelta vale solo adesso */
  }
}

export function nomeLivelli(livelli, argomenti) {
  const tutti = PARTENZA.filter((l) => livelliDi(argomenti).some(([x]) => x === l));
  if (livelli.length === tutti.length && tutti.every((l) => livelli.includes(l))) return 'tutti i livelli';
  if (livelli.length > 2) return `${livelli.length} livelli`;
  const brevi = { base: 'base', private: 'private', filtro: 'semestre filtro', inglese: 'private in inglese' };
  return NOTI.filter((l) => livelli.includes(l)).map((l) => brevi[l]).join(' e ');
}

export function nomeArgomenti(scelti, argomenti) {
  if (!scelti.length) return 'tutti gli argomenti';
  const nomi = argomenti.filter((a) => scelti.includes(a.id)).map((a) => a.nome);
  return nomi.length === 1 ? nomi[0] : `${nomi.length} argomenti`;
}

// Una fila di chip in cui se ne può accendere più di uno. Le voci in `sole`
// spengono le altre; se non resta niente si riaccende `ritorno`, o l'ultimo toccato.
export function filaDiChip(box, nome, voci, scelti, cambia, { sole = [], ritorno = '' } = {}) {
  box.innerHTML = voci.map(([valore, testo, quante]) => `<label class="scelta-voce"><input type="checkbox" name="${nome}" value="${esc(valore)}"${
    scelti.includes(valore) ? ' checked' : ''}><span>${esc(testo)}${quante === undefined ? '' : `<small>${quante}</small>`}</span></label>`).join('');
  const campi = [...box.querySelectorAll('input')];
  box.onchange = (ev) => {
    const toccato = ev.target;
    if (toccato.checked) campi.forEach((c) => {
      if (c !== toccato && (sole.includes(toccato.value) || sole.includes(c.value))) c.checked = false;
    });
    if (!campi.some((c) => c.checked)) (campi.find((c) => c.value === ritorno) ?? toccato).checked = true;
    ev.stopPropagation();
    cambia(campi.filter((c) => c.checked).map((c) => c.value));
  };
}
