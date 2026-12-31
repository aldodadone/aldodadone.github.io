// Gli errori da ripassare, di allenamenti e prove insieme. Una domanda sbagliata
// torna subito, poi dopo due giorni, poi dopo altri cinque: tre risposte giuste
// di fila ed esce dall'elenco. Tutto resta su questo dispositivo.
//
// Ogni domanda ha una chiave che dice anche dove trovarla:
//   a|materia|argomento|id   allenamento
//   e|materia|unità|id       prova del semestre filtro
//   p|file|materia|id        test delle università private
import { esc, leggiProgresso, registraEsito } from './comune.js?v=202612311500';
import { PROVE } from './prove.js?v=202612311500';

const CHIAVE = 'aldodadone.ripasso.v1';
const GIORNO = 24 * 60 * 60 * 1000;
const PAUSE = [0, 2, 5]; // giorni di attesa dopo 0, 1 e 2 risposte giuste
const IMPARATA = PAUSE.length;

export const NOMI = {
  matematica: 'Matematica', fisica: 'Fisica', chimica: 'Chimica', biologia: 'Biologia', botanica: 'Botanica', logica: 'Logica',
  religione: 'Cultura etico-religiosa', umanitaria: 'Temi umanitari', cultura: 'Cultura generale', scientifico: 'Ragionamento scientifico'
};

export function materiaDi(chiave) {
  const [fonte, uno, due] = chiave.split('|');
  return fonte === 'p' ? due : uno;
}

function scrivi(voci) {
  try {
    localStorage.setItem(CHIAVE, JSON.stringify(voci));
  } catch (e) {
    /* navigazione privata: l'elenco vale solo adesso */
  }
}

// La prima volta si parte dagli errori già fatti negli allenamenti.
export function leggiRipasso() {
  try {
    const lette = JSON.parse(localStorage.getItem(CHIAVE) || 'null');
    if (lette && typeof lette === 'object') return lette;
  } catch (e) {
    /* elenco illeggibile: si ricomincia */
  }
  const voci = {};
  for (const [materia, argomenti] of Object.entries(leggiProgresso())) {
    for (const [arg, s] of Object.entries(argomenti || {})) {
      for (const [id, giusto] of Object.entries(s?.esiti || {})) {
        if (giusto === false) voci[id.includes('|') ? id : `a|${materia}|${arg}|${id}`] = { passo: 0, quando: 0, il: s.aggiornato || 0 };
      }
    }
  }
  scrivi(voci);
  return voci;
}

function mezzanotte(giorni) {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() + giorni);
  return d.getTime();
}

// risposte: [[chiave, giusta], …]
export function segnaRipasso(risposte) {
  const voci = leggiRipasso();
  const ora = Date.now();
  for (const [chiave, giusta] of risposte) {
    const v = voci[chiave];
    const attiva = v && v.passo < IMPARATA;
    if (!giusta) voci[chiave] = { passo: 0, quando: 0, il: ora };
    // prima del giorno giusto una risposta esatta non conta: sarebbe solo memoria fresca
    else if (attiva && v.quando <= ora) {
      const passo = v.passo + 1;
      voci[chiave] = { passo, quando: passo < IMPARATA ? mezzanotte(PAUSE[passo]) : 0, il: ora };
    }
  }
  // quelle imparate restano un mese, perché un altro dispositivo non le riporti
  for (const [c, v] of Object.entries(voci)) if (v.passo >= IMPARATA && ora - v.il > 30 * GIORNO) delete voci[c];
  scrivi(voci);
}

// Le domande da ripassare: prima quelle di oggi, dalla più recente.
export function daRipassare(materia = 'tutte') {
  const ora = Date.now();
  const voci = Object.entries(leggiRipasso())
    .filter(([c, v]) => v.passo < IMPARATA && (materia === 'tutte' || materiaDi(c) === materia))
    .sort(([, a], [, b]) => (a.quando <= ora ? 0 : a.quando) - (b.quando <= ora ? 0 : b.quando) || b.il - a.il);
  return {
    chiavi: voci.map(([c]) => c),
    oggi: voci.filter(([, v]) => v.quando <= ora).length,
    prossima: voci.find(([, v]) => v.quando > ora)?.[1].quando ?? 0
  };
}

export function materieDaRipassare() {
  const conta = new Map();
  daRipassare().chiavi.forEach((c) => conta.set(materiaDi(c), (conta.get(materiaDi(c)) || 0) + 1));
  return Object.keys(NOMI).filter((m) => conta.has(m)).map((m) => ({ id: m, nome: NOMI[m], n: conta.get(m) }));
}

// ---------------------------------------------------------- le domande
// Tutte diventano della stessa forma, quella degli allenamenti.

async function carica(file) {
  const risposta = await fetch(new URL(`../dati/${file}.json`, import.meta.url));
  if (!risposta.ok) throw new Error('dati non disponibili');
  return risposta.json();
}

function daProva(d, materia, unita) {
  return {
    ...d,
    id: `e|${materia}|${d.unita}|${d.id}`,
    domanda: esc(d.domanda),
    spiegazione: esc(d.spiegazione ?? ''),
    // qui «unita» è l'unità didattica, non quella di misura
    unita: undefined,
    _arg: `${materia}-${d.unita}`,
    _argNome: unita.find((u) => u.id === d.unita)?.titolo ?? '',
    _materia: NOMI[materia],
    _livello: 'Semestre filtro',
    _chiave: `e|${materia}|${d.unita}|${d.id}`
  };
}

function daPrivata(d, breve) {
  const materia = breve.replace('-en', '');
  const chiave = `p|${breve}|${materia}|${d.id}`;
  return {
    ...d, id: chiave, tipo: 'scelta', domanda: esc(d.domanda), spiegazione: esc(d.spiegazione ?? ''), lingua: breve.endsWith('-en') ? 'en' : 'it',
    _arg: `p-${materia}`, _argNome: 'Università private', _materia: NOMI[materia], _livello: 'Università private', _chiave: chiave
  };
}

// Le domande d'esame di una materia per gli allenamenti, con l'argomento a cui
// appartengono. Quelle che stanno anche nel semestre filtro hanno la sua chiave.
export async function domandeDiLivello(materia, livello, argomenti) {
  const nomi = new Map(argomenti.map((a) => [a.id, a.nome]));
  const conArgomento = (d, e) => ({ ...e, _arg: d.a, _argNome: nomi.get(d.a) });
  if (livello === 'base') {
    const dati = await carica(materia);
    return dati.argomenti.flatMap((a) => a.esercizi.map((e) => ({ ...e, _arg: a.id, _argNome: nomi.get(a.id), _livello: 'Base' })));
  }
  if (livello === 'filtro') {
    const parti = await Promise.all((PROVE[materia]?.file ?? []).map((f) => carica(`simulazione/${f}`)));
    return parti.flatMap((p) => p.domande.map((d) => conArgomento(d, daProva(d, materia, []))));
  }
  const coda = livello === 'inglese' ? '-en' : '';
  const file = [materia, ...(materia === 'biologia' ? ['botanica'] : [])].map((f) => f + coda);
  const parti = await Promise.all(file.map((f) => carica(`private/${f}`)));
  return parti.flatMap((p, k) => p.domande.map((d) => conArgomento(d, d.u
    ? { ...daProva({ ...d, tipo: 'scelta', unita: d.u }, materia, []), _livello: 'Università private' }
    : daPrivata(d, file[k]))));
}

export async function domandeDiUnita(materia, unita) {
  const parti = await Promise.all(PROVE[materia].file.map((f) => carica(`simulazione/${f}`)));
  return parti.flatMap((p) => p.domande.filter((d) => d.unita === unita).map((d) => daProva(d, materia, parti[0].unita)));
}

export async function domandeDa(chiavi) {
  const file = new Map(); // quali file servono e quali id cercarci
  const chiedi = (nome, chiave) => file.set(nome, [...(file.get(nome) || []), chiave]);
  for (const c of chiavi) {
    const [fonte, uno] = c.split('|');
    if (fonte === 'a' && Object.hasOwn(NOMI, uno)) chiedi(uno, c);
    if (fonte === 'e' && Object.hasOwn(PROVE, uno)) PROVE[uno].file.forEach((f) => chiedi(`simulazione/${f}`, c));
    if (fonte === 'p' && /^[a-z]+(-en)?$/.test(uno)) chiedi(`private/${uno}`, c);
  }
  const trovate = new Map();
  const letti = new Map(await Promise.all([...file.keys()].map(async (nome) => [nome, await carica(nome)])));
  for (const [nome, chieste] of file) {
    const dati = letti.get(nome);
    const cerca = new Set(chieste);
    const metti = (e) => cerca.has(e._chiave) && trovate.set(e._chiave, e);
    if (dati.argomenti) {
      const materia = dati.materia.id;
      dati.argomenti.forEach((a) =>
        a.esercizi.forEach((e) => {
          const chiave = `a|${materia}|${a.id}|${e.id}`;
          metti({ ...e, id: chiave, _id: e.id, _arg: a.id, _argNome: a.nome, _materia: dati.materia.nome, _livello: a.livello, _chiave: chiave });
        })
      );
    } else if (nome.startsWith('simulazione/')) {
      // i titoli delle unità stanno nel primo file della materia
      const materia = nome.slice(12).split('-')[0];
      const { unita } = letti.get(`simulazione/${materia}`);
      dati.domande.forEach((d) => metti(daProva(d, materia, unita)));
    } else {
      const breve = nome.slice(8);
      dati.domande.forEach((d) => metti(daPrivata(d, breve)));
    }
  }
  return chiavi.filter((c) => trovate.has(c)).map((c) => trovate.get(c));
}

// Le domande tolte o cambiate non si trovano più: escono dall'elenco.
export function togliDalRipasso(chiavi) {
  const voci = leggiRipasso();
  chiavi.forEach((c) => delete voci[c]);
  scrivi(voci);
}

// Una risposta data nel ripasso vale anche per il progresso dell'allenamento.
export function registraRipasso(esercizio, giusta) {
  segnaRipasso([[esercizio._chiave, giusta]]);
  const [fonte, materia, arg, id] = esercizio._chiave.split('|');
  if (fonte === 'a') registraEsito(materia, arg, id, giusta);
  // le domande d'esame hanno un argomento solo nelle materie degli allenamenti
  else if (esercizio.a) registraEsito(materiaDi(esercizio._chiave).replace('botanica', 'biologia'), esercizio.a, esercizio._chiave, giusta);
}

export function quandoTorna(ts) {
  const giorni = Math.round((ts - mezzanotte(0)) / GIORNO);
  if (giorni <= 1) return 'domani';
  return new Intl.DateTimeFormat('it-IT', { weekday: 'long' }).format(new Date(ts));
}
