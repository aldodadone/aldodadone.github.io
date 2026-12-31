// Simulazione dei test di Medicina delle università private: sezioni, parti con
// un tempo proprio, brani da leggere e punteggi diversi per ogni ateneo.
// Tutto resta sul dispositivo: nessun invio, nessun account.
import { esc, genere, posti } from '../../js/comune.js?v=202612311800';
import { NOMI, PRIVATE, massimoDi, numero, quanteDi, valori } from '../../js/private.js?v=202612311800';
import { confronto, disegna, leggiStoria, ricordaProva } from '../../js/andamento.js?v=202612311800';
import { segnaRipasso } from '../../js/ripasso.js?v=202612311800';
import { LETTERE, UN_GIORNO, mescola, orologio, plurale } from './aiuti.js?v=202612311800';

// i cambi di vista passano da js/passaggi.js, caricato nell'<head>
const { passaggio } = window;
const ELENCO = 'private.html';
const CHIAVE_VISTE = 'aldodadone.private.viste.v1';

const palco = document.getElementById('palco');
const barra = document.getElementById('barra');
const contatore = document.getElementById('contatore');
const timerBox = document.getElementById('timer');
const consegna = document.getElementById('consegna');
const sessioneBox = document.getElementById('sessione');

const test = PRIVATE.find((t) => t.id === new URLSearchParams(window.location.search).get('t'));
const CHIAVE = `aldodadone.privata.v1.${test?.id}`;

let fondi = {}; // domande per file, per esempio «logica» e «logica-en»
let brani = [];
let domande = []; // tutte le domande della prova, ognuna con la sua parte e sezione
let stato = null; // parte, indice, fase, scadenza, usati, risposte, segnate
let intervallo = 0;
let confermaAperta = false;
let soloErrori = false;
let avviso = '';

// --- scelta delle domande ---

function leggiViste() {
  try {
    return new Set(JSON.parse(localStorage.getItem(CHIAVE_VISTE)) || []);
  } catch (e) {
    return new Set();
  }
}

function scriviViste(viste) {
  try {
    localStorage.setItem(CHIAVE_VISTE, JSON.stringify([...viste]));
  } catch (e) {
    /* navigazione privata: la scelta resta casuale */
  }
}

// Prima la quota di ragionamento (`r`), poi le mai viste, e fra queste circa metà di
// quelle scritte una a una: `serie` segna le domande nate da una scheda o da un
// calcolo. Due con la stessa chiave non escono insieme. Se le nuove non bastano il
// giro ricomincia, a parte per quelle di ragionamento e per le altre.
function pesca(gruppo, n, viste, uscite, parti) {
  const libere = mescola(gruppo).filter((d) => !uscite.has(d.chiave));
  const prese = [];
  const prendi = (fila, quante) => {
    const fino = Math.min(n, prese.length + quante);
    const nuove = fila.filter((d) => !viste.has(d.id));
    const aMano = nuove.filter((d) => !d.serie).slice(0, Math.ceil(quante / 2));
    for (const d of [...aMano, ...nuove, ...fila]) {
      if (prese.length >= fino) return;
      if (uscite.has(d.chiave)) continue;
      prese.push(d);
      uscite.add(d.chiave);
    }
  };
  if (parti) {
    const { r, c } = posti(n, parti);
    [['r', r], ['c', c], ['m', n - r - c]].forEach(([g, quante]) => prendi(libere.filter((d) => genere(d) === g), quante));
  }
  prendi(libere, n - prese.length);
  // finite quelle mai viste di un genere, il giro ricomincia
  for (const g of ['r', 'c', 'm']) {
    if (prese.some((d) => genere(d) === g && viste.has(d.id))) gruppo.forEach((d) => genere(d) === g && viste.delete(d.id));
  }
  prese.forEach((d) => viste.add(d.id));
  return prese;
}

function pescaBrani(sezione, lingua, viste, uscite) {
  const adatti = brani
    .filter((b) => b.lingua === lingua && b.tipo === sezione.brano)
    .map((b) => ({ ...b, chiave: b.id }));
  // un brano con dieci domande o due con cinque: decide il primo che esce
  const [primo] = pesca(adatti, 1, viste, uscite);
  const uguali = adatti.filter((b) => b.domande.length === primo.domande.length);
  const presi = [primo, ...pesca(uguali, sezione.n / primo.domande.length - 1, viste, uscite)];
  return presi.flatMap((b) => b.domande.map((d) => ({ ...d, brano: b })));
}

// I brani lunghi di Humanitas sono in dieci file: se ne scarica uno, quello di una
// prova a metà o quello con più brani mai letti.
async function braniHumanitas() {
  let usato = [];
  try {
    usato = [localStorage.getItem(CHIAVE), sessionStorage.getItem(CHIAVE_ESITO)].map((x) => x?.match(/"al-(\d)-/)?.[1]).filter(Boolean);
  } catch (e) {
    /* navigazione privata: non c'è una prova da riprendere */
  }
  if (usato.length) return (await Promise.all([...new Set(usato)].map((k) => carica(`letture-humanitas-${k}`)))).flatMap((x) => x.brani);
  const viste = [...leggiViste()];
  const letti = (k) => viste.filter((id) => id.startsWith(`al-${k}-`)).length;
  const [k] = mescola([...Array(10).keys()]).sort((a, b) => letti(a) - letti(b));
  // senza rete restano i brani lunghi già scaricati con gli altri
  return carica(`letture-humanitas-${k}`).then((x) => x.brani, () => []);
}

// Autori e licenza dei brani ridotti da un articolo; il link solo a prova finita.
const fonte = ({ fonte: f }, conLink) => (f
  ? `<p class="parte-dati">${esc(f.testo)}. ${conLink ? `<a href="${esc(f.link)}" rel="noopener">Article</a>, licence <a href="${esc(f.url)}" rel="noopener">${esc(f.licenza)}</a>` : `Licence ${esc(f.licenza)}`}.</p>`
  : '');

function componiProva() {
  const viste = leggiViste();
  const uscite = new Set();
  domande = test.parti.flatMap((parte, p) =>
    parte.sezioni.flatMap((sezione) => {
      const inglesi = sezione.inglese ?? 0;
      const piante = sezione.botanica ?? 0;
      const altra = test.lingua === 'en' ? 'en' : 'it';
      const prese = sezione.brano
        ? pescaBrani(sezione, inglesi ? 'en' : altra, viste, uscite)
        : mescola([
            ...pesca(fondi[nomeFile(sezione.materia, altra)], sezione.n - inglesi - piante, viste, uscite, test.stile.parti[sezione.materia]),
            ...(piante ? pesca(fondi[nomeFile('botanica', altra)], piante, viste, uscite) : []),
            ...(inglesi ? pesca(fondi[nomeFile(sezione.materia, 'en')], inglesi, viste, uscite, test.stile.parti[sezione.materia]) : [])
          ]);
      return prese.map((d) => ({ ...d, parte: p, materia: sezione.materia }));
    })
  );
  scriviViste(viste);
}

function nomeFile(materia, lingua) {
  return lingua === 'en' ? `${materia}-en` : materia;
}

// --- salvataggio ---

function salva() {
  if (!stato || stato.fase === 'finita') return;
  try {
    localStorage.setItem(
      CHIAVE,
      JSON.stringify({ ...stato, ordine: domande.map((d) => d.id), risposte: [...stato.risposte], segnate: [...stato.segnate] })
    );
  } catch (e) {
    /* navigazione privata: la prova vale solo finché la pagina resta aperta */
  }
}

function dimentica() {
  try {
    localStorage.removeItem(CHIAVE);
  } catch (e) {
    /* niente da togliere */
  }
}

// Il risultato resta in questa scheda: chi va altrove e torna, o ricarica, lo ritrova.
const tornato = performance.getEntriesByType('navigation')[0]?.type !== 'navigate';
const CHIAVE_ESITO = `${CHIAVE}.esito`;

function ricordaEsito() {
  try {
    sessionStorage.setItem(
      CHIAVE_ESITO,
      JSON.stringify({ ...stato, ordine: domande.map((d) => d.id), risposte: [...stato.risposte], segnate: [...stato.segnate] })
    );
  } catch (e) {
    /* il risultato vale finché la pagina resta aperta */
  }
}

function riprendiEsito() {
  if (!tornato || !riprendi(sessionStorage, CHIAVE_ESITO)) return false;
  storia = leggiStoria()[test.id] ?? [];
  disegnaEsito();
  return true;
}

function riprendi(dove = localStorage, chiave = CHIAVE) {
  try {
    const letto = JSON.parse(dove.getItem(chiave) || 'null');
    if (!letto || Date.now() - letto.toccata > UN_GIORNO || letto.ordine.length !== quanteDi(test)) return false;
    const tutte = new Map();
    Object.values(fondi).flat().forEach((d) => tutte.set(d.id, d));
    brani.forEach((b) => b.domande.forEach((d) => tutte.set(d.id, { ...d, brano: b })));
    if (!letto.ordine.every((id) => tutte.has(id))) return false;
    const posti = test.parti.flatMap((parte, p) => parte.sezioni.flatMap((x) => Array(x.n).fill({ parte: p, materia: x.materia })));
    domande = letto.ordine.map((id, k) => ({ ...tutte.get(id), ...posti[k] }));
    const { ordine, ...resto } = letto;
    stato = { ...resto, risposte: new Map(letto.risposte), segnate: new Set(letto.segnate) };
    return true;
  } catch (e) {
    return false;
  }
}

// --- tempo e parti ---

const durata = (p) => test.parti[p].minuti * 60 * 1000;
const inParte = (p) => domande.filter((d) => d.parte === p);
const primaDi = (p) => domande.findIndex((d) => d.parte === p);
const data = (d) => stato.risposte.get(d.id);
const nomeParte = (p) => `Parte ${p + 1} di ${test.parti.length}`;

function avviaParte(p) {
  Object.assign(stato, { parte: p, indice: primaDi(p), fase: 'prova', scadenza: Date.now() + durata(p) });
  confermaAperta = false;
  avviaTimer();
  passaggio('dentro', () => {
    barra.hidden = false;
    tornaAllaDomanda();
  });
}

function avviaTimer() {
  window.clearInterval(intervallo);
  intervallo = window.setInterval(aggiornaTimer, 500);
  aggiornaTimer();
}

function aggiornaTimer() {
  const resta = stato.scadenza - Date.now();
  timerBox.textContent = orologio(resta);
  timerBox.classList.toggle('urgente', resta <= Math.min(5 * 60 * 1000, durata(stato.parte) / 5));
  if (resta <= 0) chiudiParte(true);
}

function chiudiParte(scaduta) {
  if (stato.fase !== 'prova') return;
  window.clearInterval(intervallo);
  confermaAperta = false;
  stato.usati[stato.parte] = Math.min(durata(stato.parte), Date.now() - (stato.scadenza - durata(stato.parte)));
  avviso = scaduta ? 'Tempo scaduto: le risposte sono state consegnate da sole.' : '';
  if (stato.parte === test.parti.length - 1) {
    concludi();
    return;
  }
  stato.fase = 'pausa';
  salva();
  passaggio('dentro', () => {
    mostraPausa();
    inCima();
  });
}

function mostraPausa() {
  barra.hidden = true;
  const prossima = stato.parte + 1;
  const parte = test.parti[prossima];
  palco.innerHTML = `<div class="riepilogo">
    ${avviso ? `<p class="avviso errore" role="status">${avviso}</p>` : ''}
    <p class="occhiello">${nomeParte(prossima)}</p>
    <h2 tabindex="-1">${esc(parte.nome)}</h2>
    <p class="sommario">${plurale(inParte(prossima).length, 'domanda', 'domande')} in ${parte.minuti} minuti. Alla parte precedente non si torna più. Il tempo è fermo finché non cominci.</p>
    <div class="azioni-esercizio"><button type="button" class="btn btn-pieno" id="comincia">Comincia</button></div>
  </div>`;
  palco.querySelector('#comincia').addEventListener('click', () => {
    if (stato.fase === 'pausa') avviaParte(prossima);
  });
  palco.querySelector('h2').focus({ preventScroll: true });
  sessioneBox.innerHTML = '';
}

function inCima() {
  window.scrollTo({ top: 0, behavior: 'instant' });
}

function tornaAllaDomanda({ ferma = false } = {}) {
  if (stato.fase !== 'prova') return; // il tempo è scaduto durante il passaggio
  mostraDomanda();
  if (!ferma) inCima();
  palco.querySelector('#domanda').focus({ preventScroll: true });
}

// --- domanda ---

const lingua = (d) => (d.brano ? d.brano.lingua : fondi[`${d.materia}-en`]?.some((x) => x.id === d.id) ? 'en' : 'it');

// una risposta è un testo oppure un disegno, con la descrizione per chi ascolta
const risposta = (d, k) => (d.figure ? `<span class="figura">${d.figure[k]}<span class="solo-lettori">${esc(d.opzioni[k])}</span></span>` : esc(d.opzioni[k]));
const figura = (d) =>
  d.figura ? `<div class="figura figura-domanda${d.figura.larga ? ' larga' : ''}" role="img" aria-label="${esc(d.figura.testo)}">${d.figura.svg}</div>` : '';

function mostraDomanda() {
  const d = domande[stato.indice];
  const gruppo = inParte(stato.parte);
  const posto = gruppo.indexOf(d);
  const ultima = posto === gruppo.length - 1;
  const segnata = stato.segnate.has(d.id);
  const scelta = data(d);
  // lo stesso brano resta dov'era passando da una domanda all'altra
  const prima = palco.querySelector('.brano');
  const stesso = prima && prima.dataset.brano === d.brano?.id ? { alto: prima.querySelector('.brano-testo').scrollTop, aperto: prima.open } : null;
  confermaAperta = false;

  palco.innerHTML = `${avviso ? `<p class="avviso" role="status">${avviso}</p>` : ''}<article class="esercizio" lang="${lingua(d)}">
    <p class="et-meta" lang="it">${esc(NOMI[d.materia])}${test.parti.length > 1 ? ` · ${nomeParte(stato.parte)}` : ''}</p>
    ${
      d.brano
        ? `<details class="brano" data-brano="${d.brano.id}" open><summary>${esc(d.brano.titolo)}</summary>
        <div class="brano-testo" tabindex="0" role="region" aria-label="${esc(d.brano.titolo)}">${d.brano.testo.map((t) => `<p>${esc(t)}</p>`).join('')}${fonte(d.brano)}</div></details>`
        : ''
    }
    <p class="domanda" id="domanda" tabindex="-1">${esc(d.domanda)}</p>
    ${figura(d)}
    <form class="rispondi" novalidate>
      <div class="area-risposta"><fieldset class="opzioni-gruppo${d.figure ? ' disegnate' : ''}">
        <legend class="solo-lettori" lang="it">Scegli una risposta</legend>
        ${d.opzioni
          .map(
            (_, k) => `<label class="opzione">
            <input type="radio" name="risposta" value="${k}"${scelta === k ? ' checked' : ''}>
            <span class="tasto" aria-hidden="true">${LETTERE[k]}</span>
            <span>${risposta(d, k)}</span>
          </label>`
          )
          .join('')}
      </fieldset></div>
      <div class="azioni-esercizio" lang="it">
        <button type="button" class="btn btn-vuoto" id="indietro"${posto === 0 ? ' disabled' : ''}>Indietro</button>
        <button type="button" class="btn btn-vuoto" id="segna" aria-pressed="${segnata}">${segnata ? 'Segnata' : 'Segna'}</button>
        <button type="button" class="btn btn-vuoto" id="svuota"${scelta === undefined ? ' hidden' : ''}>Lascia in bianco</button>
        <button type="button" class="btn btn-pieno" id="avanti">${ultima ? 'Consegna' : 'Avanti'}</button>
      </div>
    </form>
  </article>`;
  avviso = '';

  const brano = palco.querySelector('.brano');
  if (brano && stesso) {
    brano.open = stesso.aperto;
    brano.querySelector('.brano-testo').scrollTop = stesso.alto;
  }
  const svuota = palco.querySelector('#svuota');
  palco.querySelector('form').addEventListener('change', (ev) => {
    stato.risposte.set(d.id, Number(ev.target.value));
    svuota.hidden = false;
    salva();
    disegnaSessione();
  });
  svuota.addEventListener('click', () => {
    stato.risposte.delete(d.id);
    mostraDomanda();
    palco.querySelector('#domanda').focus({ preventScroll: true });
  });
  palco.querySelector('#indietro').addEventListener('click', () => vai(stato.indice - 1));
  palco.querySelector('#avanti').addEventListener('click', () => (ultima ? conferma() : vai(stato.indice + 1)));
  palco.querySelector('#segna').addEventListener('click', () => {
    if (segnata) stato.segnate.delete(d.id);
    else stato.segnate.add(d.id);
    mostraDomanda();
    palco.querySelector('#segna').focus({ preventScroll: true });
  });

  contatore.textContent = `${posto + 1} di ${gruppo.length}`;
  stato.toccata = Date.now();
  salva();
  disegnaSessione();
}

function vai(k) {
  if (stato.fase !== 'prova' || (k === stato.indice && !confermaAperta) || domande[k]?.parte !== stato.parte) return;
  const stessoBrano = domande[k].brano && domande[k].brano.id === domande[stato.indice].brano?.id;
  const tipo = k < stato.indice ? 'indietro' : 'avanti';
  stato.indice = k;
  // con un brano già aperto la pagina resta ferma: si continua a leggere da lì
  passaggio(tipo, () => tornaAllaDomanda({ ferma: stessoBrano }));
}

function disegnaSessione() {
  const gruppo = inParte(stato.parte);
  const date = gruppo.filter((d) => data(d) !== undefined).length;
  const { errata } = valori(test, test.parti[stato.parte]);
  sessioneBox.innerHTML = `
    <h2>Sessione</h2>
    <dl>
      <div><dt>Risposte date</dt><dd>${date}</dd></div>
      <div><dt>Segnate</dt><dd>${gruppo.filter((d) => stato.segnate.has(d.id)).length}</dd></div>
      <div><dt>Rimanenti</dt><dd>${gruppo.length - date}</dd></div>
    </dl>
    ${test.parti[stato.parte].sezioni
      .map((sezione) => {
        const voci = gruppo.filter((d) => d.materia === sezione.materia);
        return `<p class="griglia-nome">${esc(NOMI[sezione.materia])}</p>
        <div class="prova-griglia" role="group" aria-label="Vai a una domanda di ${esc(NOMI[sezione.materia].toLowerCase())}">${voci.map(casella).join('')}</div>`;
      })
      .join('')}
    <p class="prova-legenda">
      <span><i class="datta"></i> Risposta data</span>
      <span><i class="segnata"></i> Segnata</span>
    </p>
    <p class="nota">Il timer non si ferma. Se la pagina si ricarica, la prova riprende da dove eri. In bianco vale 0, errata −${numero(errata)}.</p>
    <a href="${ELENCO}">Cambia università</a>`;
  sessioneBox.querySelectorAll('[data-vai]').forEach((b) => b.addEventListener('click', () => vai(Number(b.dataset.vai))));
}

function casella(d) {
  const k = domande.indexOf(d);
  const fatta = data(d) !== undefined;
  const segnata = stato.segnate.has(d.id);
  const numeroDomanda = k - primaDi(d.parte) + 1;
  const classi = [fatta ? 'datta' : '', segnata ? 'segnata' : ''].filter(Boolean).join(' ');
  return `<button type="button" data-vai="${k}" aria-current="${k === stato.indice}" aria-label="Domanda ${numeroDomanda}${fatta ? ', risposta data' : ''}${segnata ? ', segnata' : ''}" class="${classi}">${numeroDomanda}</button>`;
}

function conferma() {
  if (stato.fase !== 'prova' || confermaAperta) return;
  confermaAperta = true;
  passaggio('dentro', chiediConferma);
}

function annulla() {
  passaggio('fuori', tornaAllaDomanda);
}

function chiediConferma() {
  if (stato.fase !== 'prova') return; // il tempo è scaduto proprio adesso
  const gruppo = inParte(stato.parte);
  const date = gruppo.filter((d) => data(d) !== undefined).length;
  const ultima = stato.parte === test.parti.length - 1;
  palco.innerHTML = `<div class="riepilogo">
    <h2>${ultima ? 'Consegnare la prova?' : 'Chiudere questa parte?'}</h2>
    <p class="sommario">Hai risposto a ${plurale(date, 'domanda', 'domande')} su ${gruppo.length}. Le omesse valgono 0, le errate −${numero(valori(test, test.parti[stato.parte]).errata)}. Dopo non puoi più modificare le risposte.</p>
    <div class="azioni-esercizio">
      <button type="button" class="btn btn-pieno" id="si">${ultima ? 'Consegna' : 'Chiudi la parte'}</button>
      <button type="button" class="btn btn-vuoto" id="no">Annulla</button>
    </div>
  </div>`;
  palco.querySelector('#si').addEventListener('click', () => chiudiParte(false));
  palco.querySelector('#no').addEventListener('click', annulla);
  inCima();
  palco.querySelector('#no').focus({ preventScroll: true });
}

// --- risultato ---

function conta(gruppo) {
  const corrette = gruppo.filter((d) => data(d) === d.risposta).length;
  const omesse = gruppo.filter((d) => data(d) === undefined).length;
  return { totale: gruppo.length, corrette, omesse, errate: gruppo.length - corrette - omesse };
}

function calcola() {
  const parti = test.parti.map((parte, p) => {
    const c = conta(inParte(p));
    const v = valori(test, parte);
    return { ...c, nome: parte.nome, soglia: parte.soglia, punti: c.corrette * v.giusta - c.errate * v.errata, massimo: c.totale * v.giusta };
  });
  const punti = Math.round(parti.reduce((n, p) => n + p.punti, 0) * 100) / 100;
  const conSoglia = test.soglia !== null || parti.some((p) => p.soglia);
  const superata = parti.every((p) => !p.soglia || p.punti >= p.soglia) && (test.soglia === null || punti >= test.soglia);
  return { ...conta(domande), parti, punti, conSoglia, superata };
}

function titoloEsito(esito) {
  if (!esito.conSoglia) return 'Ecco il tuo punteggio';
  return esito.superata ? 'Soglia superata' : 'Soglia non raggiunta';
}

function rigaSoglia(esito) {
  if (test.soglia !== null) return `La soglia per la graduatoria è ${numero(test.soglia)}.`;
  if (esito.conSoglia) return 'Serve la soglia in ogni parte.';
  return 'Qui non c’è una soglia fissa: conta la posizione in graduatoria.';
}

function barraEsito(nome, destra, quota, sotto = '') {
  return `<li><div class="riga"><span>${esc(nome)}</span><span>${destra}</span></div><div class="barra"><span style="width:${Math.max(0, Math.min(100, quota))}%"></span></div>${sotto ? `<p class="soglia">${sotto}</p>` : ''}</li>`;
}

// Quello che resta della prova: il punteggio nella storia, gli errori nel
// ripasso. Le domande su un brano no: senza il testo davanti non hanno senso.
let storia = [];
function conserva() {
  const date = domande.filter((d) => data(d) !== undefined);
  storia = [];
  if (!date.length) return;
  segnaRipasso(
    date
      .filter((d) => !d.brano)
      .map((d) => {
        const file = Object.keys(fondi).find((f) => fondi[f].some((x) => x.id === d.id));
        return [`p|${file}|${file.replace('-en', '')}|${d.id}`, data(d) === d.risposta];
      })
  );
  storia = ricordaProva(test.id, { voto: calcola().punti, su: massimoDi(test), n: domande.length, unita: {} });
}

function concludi() {
  stato.fase = 'finita';
  dimentica();
  conserva();
  ricordaEsito();
  passaggio('dentro', () => {
    disegnaEsito();
    inCima();
    palco.querySelector('h2').focus({ preventScroll: true });
  });
}

function disegnaEsito() {
  barra.hidden = true;
  const esito = calcola();
  const tempo = orologio(stato.usati.reduce((n, t) => n + t, 0));
  const massimo = numero(massimoDi(test));
  const materie = [...new Set(domande.map((d) => d.materia))];
  const metriche = [['Punteggio', `${numero(esito.punti)}/${massimo}`], ['Corrette', esito.corrette], ['Errate', esito.errate], ['Omesse', esito.omesse], ['Tempo', tempo]];

  palco.innerHTML = `<div class="riepilogo">
    ${avviso ? `<p class="avviso errore">${avviso}</p>` : ''}
    <p class="occhiello">${esc(test.ateneo)} · ${esc(test.corso)}</p>
    <h2 tabindex="-1">${titoloEsito(esito)}</h2>
    <p class="punteggio">${numero(esito.punti)}/${massimo}</p>
    <p class="sommario">${rigaSoglia(esito)} Superarla non basta per entrare: contano i posti e i punteggi degli altri.</p>
    <div class="prova-metriche">${metriche.map(([v, n]) => `<div class="prova-metrica"><span>${v}</span><b>${n}</b></div>`).join('')}</div>
    ${
      esito.parti.length > 1
        ? `<h3>Punti per parte</h3><ul class="prova-unita">${esito.parti
            .map((p) => barraEsito(p.nome, `${numero(p.punti)}/${numero(p.massimo)}`, (p.punti / p.massimo) * 100, p.soglia ? `Soglia ${numero(p.soglia)}: ${p.punti >= p.soglia ? 'superata' : 'non raggiunta'}` : ''))
            .join('')}</ul>`
        : ''
    }
    <h3>Risposte giuste per materia</h3>
    <ul class="prova-unita">${materie
      .map((m) => {
        const c = conta(domande.filter((d) => d.materia === m));
        return barraEsito(NOMI[m], `${c.corrette}/${c.totale}`, (c.corrette / c.totale) * 100);
      })
      .join('')}</ul>
    ${storia.length > 1 ? `<h3>Prova dopo prova</h3>${disegna(storia, test.soglia)}<p class="and-nota">${confronto(storia)}</p>` : ''}
    <div class="azioni-esercizio">
      <button type="button" class="btn btn-pieno" id="riprova">Un’altra prova</button>
      <a class="btn btn-vuoto" href="${ELENCO}">Cambia università</a>
      <a class="btn btn-vuoto" href="../index.html">Tutti gli esercizi</a>
    </div>
  </div>
  <div class="prova-filtro">
    <h2 class="prova-titolo">Correzione</h2>
    <button type="button" class="filtro" id="filtro" aria-pressed="false">Solo errori e omesse</button>
  </div>
  <div id="correzione"></div>`;
  avviso = '';
  soloErrori = false;
  disegnaCorrezione();
  document.getElementById('filtro').addEventListener('click', (ev) => {
    soloErrori = !soloErrori;
    ev.target.setAttribute('aria-pressed', String(soloErrori));
    ev.target.textContent = soloErrori ? 'Mostra tutte' : 'Solo errori e omesse';
    passaggio('riordina', disegnaCorrezione);
  });
  document.getElementById('riprova').addEventListener('click', nuovaProva);
  sessioneBox.innerHTML = `<h2>Risultato</h2>
    <dl>
      <div><dt>Punti</dt><dd>${numero(esito.punti)}</dd></div>
      <div><dt>Tempo</dt><dd>${tempo}</dd></div>
    </dl>
    <p class="nota">Il punteggio e gli errori restano su questo dispositivo: non viene inviato niente.</p>
    <a href="${ELENCO}">Cambia università</a>`;
}

function disegnaCorrezione() {
  let brano = '';
  document.getElementById('correzione').innerHTML = domande
    .map((d, k) => {
      const scelta = data(d);
      const giusta = scelta === d.risposta;
      if (soloErrori && giusta) return '';
      const nuovoBrano = d.brano && d.brano.id !== brano;
      if (d.brano) brano = d.brano.id;
      return `${nuovoBrano ? `<details class="brano" lang="${d.brano.lingua}"><summary>${esc(d.brano.titolo)}</summary><div class="brano-testo intero">${d.brano.testo.map((t) => `<p>${esc(t)}</p>`).join('')}${fonte(d.brano, true)}</div></details>` : ''}
      <article class="prova-riga${giusta ? '' : ' errata'}">
        <div class="testata"><span>${k + 1}</span><span>${giusta ? 'Corretta' : scelta === undefined ? 'Omessa' : 'Errata'}</span><span>${esc(NOMI[d.materia])}</span></div>
        <div lang="${lingua(d)}">
          <p class="domanda-riga">${esc(d.domanda)}</p>
          ${figura(d)}
          <p class="tua"><span lang="it">La tua risposta:</span> <b>${scelta === undefined ? '<span lang="it">nessuna</span>' : `${LETTERE[scelta]}. ${risposta(d, scelta)}`}</b></p>
          ${giusta ? '' : `<p><span lang="it">Risposta giusta:</span> <b>${LETTERE[d.risposta]}. ${risposta(d, d.risposta)}</b></p>`}
          <p class="spiega">${esc(d.spiegazione)}</p>
        </div>
      </article>`;
    })
    .join('');
}

// --- avvio ---

function nuovaProva() {
  componiProva();
  stato = { parte: 0, indice: 0, fase: 'prova', scadenza: 0, toccata: Date.now(), usati: [], risposte: new Map(), segnate: new Set() };
  avviaParte(0);
}

function errore(titolo, testo) {
  palco.innerHTML = `<div class="riepilogo"><h2>${titolo}</h2><p class="sommario">${testo}</p>
    <div class="azioni-esercizio"><a class="btn btn-pieno" href="${ELENCO}">Scegli l’università</a></div></div>`;
}

async function carica(nome) {
  const risposta = await fetch(`../dati/private/${nome}.json`);
  if (!risposta.ok) throw new Error('dati non disponibili');
  return risposta.json();
}

consegna.addEventListener('click', conferma);

document.addEventListener('keydown', (ev) => {
  if (stato?.fase !== 'prova' || ev.ctrlKey || ev.metaKey || ev.altKey) return;
  if (confermaAperta) {
    if (ev.key === 'Escape') annulla();
    return;
  }
  const radio = ev.target.matches?.('input[type="radio"]');
  if (!radio && ev.target.matches?.('input,textarea,select')) return;
  if (/^[1-5]$/.test(ev.key)) palco.querySelectorAll('input[name="risposta"]')[Number(ev.key) - 1]?.click();
  // sulle opzioni le frecce servono a scegliere
  if (radio) return;
  if (ev.key === 'ArrowLeft') vai(stato.indice - 1);
  if (ev.key === 'ArrowRight') vai(stato.indice + 1);
});

(async () => {
  if (!test) {
    errore('Test non trovato', 'Scegli l’università dalla pagina dei test.');
    return;
  }
  document.title = `${test.ateneo} · Simulazione · Aldo Dadone`;
  document.getElementById('t-player').textContent = `Simulazione: ${test.ateneo}, ${test.corso}`;
  document.getElementById('briciola').textContent = test.ateneo;
  const sezioni = test.parti.flatMap((p) => p.sezioni);
  const nomi = [
    ...new Set(
      sezioni
        .filter((x) => !x.brano)
        .flatMap((x) => [
          nomeFile(x.materia, test.lingua),
          ...(x.botanica ? [nomeFile('botanica', test.lingua)] : []),
          ...(x.inglese ? [nomeFile(x.materia, 'en')] : [])
        ])
    )
  ];
  try {
    const [letture, ...file] = await Promise.all([sezioni.some((x) => x.brano) ? carica('letture') : { brani: [] }, ...nomi.map(carica)]);
    brani = [...letture.brani, ...(sezioni.some((x) => x.brano === 'lungo') ? await braniHumanitas() : [])];
    fondi = Object.fromEntries(nomi.map((n, k) => [n, file[k].domande]));
  } catch (e) {
    errore('La prova non si carica', 'Controlla la connessione e riprova.');
    return;
  }
  if (!riprendi()) {
    if (riprendiEsito()) return;
    nuovaProva();
    return;
  }
  if (stato.fase === 'pausa') {
    mostraPausa();
    return;
  }
  avviso = 'Hai ripreso la prova da dove eri. Il timer intanto è andato avanti.';
  avviaTimer();
  // se il tempo era già scaduto, avviaTimer ha chiuso la parte
  if (stato.fase === 'prova') {
    barra.hidden = false;
    passaggio('dentro', mostraDomanda);
  }
})();
