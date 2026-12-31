// Prova finale del semestre filtro: come all'esame 31 domande in 50 minuti, o
// quante se ne vogliono con il tempo in proporzione. +1 / 0 / −0,1.
// Tutto resta sul dispositivo: nessun invio, nessun account.
import { esc, genere, posti, verificaTesto } from '../../js/comune.js?v=202612311700';
import { cifra, confronto, disegna, leggiStoria, ricordaProva, deboli } from '../../js/andamento.js?v=202612311700';
import { segnaRipasso } from '../../js/ripasso.js?v=202612311700';
import { DOMANDE_ESAME, PROVE, leggiQuante, minutiPer } from '../../js/prove.js?v=202612311700';
import { LETTERE, UN_GIORNO, mescola, orologio, plurale } from './aiuti.js?v=202612311700';

const SOGLIA = 18;
const PENALITA = 0.1;
// i cambi di vista passano da js/passaggi.js, caricato nell'<head>
const { passaggio } = window;

const palco = document.getElementById('palco');
const barra = document.getElementById('barra');
const contatore = document.getElementById('contatore');
const timerBox = document.getElementById('timer');
const consegna = document.getElementById('consegna');
const sessioneBox = document.getElementById('sessione');
const briciolaMateria = document.getElementById('briciola-materia');

let prova = null;
let gruppo = []; // tutte le domande della materia, fra cui pescare
let pesi = new Map(); // quante domande per unità e tipo ci sono all'esame
let quante = DOMANDE_ESAME;
let durataMs = 0;
let indice = 0;
let risposte = new Map();
let segnate = new Set();
let avvio = 0;
let scadenza = 0;
let intervallo = 0;
let finita = false;
let confermaAperta = false;
let filtroErrori = false;
let ripresa = false;

// La prova in corso resta sul dispositivo: se la pagina si ricarica si riparte
// da dove si era, con il timer che intanto non si è fermato.
const CHIAVE = 'aldodadone.prova.v1';
const CHIAVE_VISTE = 'aldodadone.prova.viste.v1';

function salvaProva() {
  if (!prova || finita) return;
  try {
    localStorage.setItem(
      `${CHIAVE}.${prova.id}`,
      JSON.stringify({ ordine: prova.domande.map((d) => d.id), indice, avvio, scadenza, risposte: [...risposte], segnate: [...segnate] }),
    );
  } catch (e) {
    /* navigazione privata: la prova vale solo finché la pagina resta aperta */
  }
}

// Il risultato resta in questa scheda: chi apre il ripasso e torna, o ricarica,
// ritrova voto e correzione. Chi ci arriva da un collegamento comincia una prova nuova.
const tornato = performance.getEntriesByType('navigation')[0]?.type !== 'navigate';
const chiaveEsito = () => `aldodadone.prova.esito.${prova.id}.${quante}`;

function ricordaEsito(durata, automatica) {
  try {
    sessionStorage.setItem(
      chiaveEsito(),
      JSON.stringify({ ordine: prova.domande.map((d) => d.id), risposte: [...risposte], durata, automatica })
    );
  } catch (e) {
    /* il risultato vale finché la pagina resta aperta */
  }
}

function riprendiEsito() {
  try {
    const s = JSON.parse(sessionStorage.getItem(chiaveEsito()) || 'null');
    const perId = new Map(gruppo.map((d) => [d.id, d]));
    if (!tornato || !s?.ordine.length || !s.ordine.every((id) => perId.has(id))) return false;
    prova.domande = s.ordine.map((id) => perId.get(id));
    risposte = new Map(s.risposte);
    finita = true;
    barra.hidden = true;
    disegnaEsito(calcola(), s.durata, s.automatica, leggiStoria()[prova.id] ?? []);
    return true;
  } catch (e) {
    return false;
  }
}

function dimenticaProva() {
  try {
    localStorage.removeItem(`${CHIAVE}.${prova.id}`);
  } catch (e) {
    /* niente da togliere */
  }
}

function casella(d) {
  return `${d.unita}.${d.tipo}`;
}

function leggiViste() {
  try {
    return new Set(JSON.parse(localStorage.getItem(`${CHIAVE_VISTE}.${prova.id}`)) || []);
  } catch (e) {
    return new Set();
  }
}

function segnaViste() {
  const viste = leggiViste();
  prova.domande.forEach((d) => viste.add(d.id));
  // finito il giro si ricomincia da capo
  const tutte = gruppo.every((d) => viste.has(d.id));
  try {
    localStorage.setItem(`${CHIAVE_VISTE}.${prova.id}`, JSON.stringify(tutte ? [] : [...viste]));
  } catch (e) {
    /* navigazione privata: la scelta resta casuale */
  }
}

// Pesca le domande rispettando il peso che unità e tipo hanno all'esame. I posti
// di un campione regolare cadono nelle caselle in proporzione: con 31 domande si
// ottiene la divisione esatta, con meno il resto va a caso. Le domande con lo
// stesso `tema`, o con la stessa parola come risposta, chiedono la stessa cosa in
// forme diverse: ne entra una sola.
function argomenti(d) {
  const giusta = (d.tipo === 'scelta' ? d.opzioni[d.risposta] : d.risposte[0]).toLowerCase();
  const parola = giusta.replace(/^(il|lo|la|i|gli|le|un|una) |^l’/, '');
  return [d.tema ?? d.id, ...(/^[a-zà-ù]{3,}$/.test(parola) ? [parola] : [])];
}

// Le domande scritte una per una sono molte meno di quelle nate dalle schede (che
// hanno un `tema`): alternandole escono spesso. Prima quelle mai viste.
function alterna(domande, viste) {
  const fila = [];
  for (const vista of [false, true]) {
    const gruppi = [[], []];
    for (const d of domande) if (viste.has(d.id) === vista) gruppi[d.tema ? 1 : 0].push(d);
    let turno = Math.random() < 0.5 ? 0 : 1;
    while (gruppi[0].length || gruppi[1].length) {
      if (!gruppi[turno].length) turno = 1 - turno;
      fila.push(gruppi[turno].shift());
      turno = 1 - turno;
    }
  }
  return fila;
}

function pescaDomande() {
  const viste = leggiViste();
  const caselle = new Map([...pesi.keys()].map((chiave) => [chiave, []]));
  for (const d of mescola(gruppo)) caselle.get(casella(d)).push(d);
  const prese = [];
  const temi = new Set();
  const uscito = (d) => argomenti(d).some((t) => temi.has(t));
  const prendi = (d) => {
    argomenti(d).forEach((t) => temi.add(t));
    prese.push(d);
  };
  const passo = [...pesi.values()].reduce((n, p) => n + p, 0) / quante;
  let segno = Math.random() * passo;
  let fine = 0;
  const caselleScelte = [];
  for (const [chiave, domande] of mescola([...caselle])) {
    caselle.set(chiave, alterna(domande, viste));
    fine += pesi.get(chiave);
    for (; segno < fine; segno += passo) caselleScelte.push(chiave);
  }
  // ragionamento, calcoli e memoria nella stessa misura delle prove vere. Il
  // ragionamento va prima di tutto nelle domande a scelta: a completamento ce n'è poco
  const mancano = posti(quante, PROVE[prova.id].parti);
  mancano.m = quante - mancano.r - mancano.c;
  let libere = mescola(caselleScelte).slice(0, quante).sort((x, y) => y.endsWith('.scelta') - x.endsWith('.scelta'));
  for (const g of ['r', 'c', 'm']) {
    const avanzano = [];
    for (const chiave of libere) {
      const d = mancano[g] > 0 && caselle.get(chiave).find((x) => genere(x) === g && !uscito(x));
      if (!d) {
        avanzano.push(chiave);
        continue;
      }
      mancano[g] -= 1;
      prendi(d);
    }
    libere = mescola(avanzano);
  }
  // un genere può mancare in una casella: conta di più il tipo di domanda
  for (const chiave of libere) {
    const d = caselle.get(chiave).find((x) => !uscito(x));
    if (d) prendi(d);
  }
  // se una casella non basta si completa con le altre, prima i temi non ancora usciti
  const resto = mescola([...caselle.values()].flat());
  for (const nuovi of [true, false]) {
    for (const d of resto) {
      if (prese.length >= quante) break;
      if (prese.includes(d) || (nuovi && uscito(d))) continue;
      prendi(d);
    }
  }
  prova.domande = mescola(prese);
  segnaViste();
}

function riprendiProva() {
  try {
    const s = JSON.parse(localStorage.getItem(`${CHIAVE}.${prova.id}`) || 'null');
    if (!s || !(s.scadenza > 0) || Date.now() - s.scadenza > UN_GIORNO) return false;
    if (s.scadenza - Date.now() > durataMs) return false;
    const perId = new Map(gruppo.map((d) => [d.id, d]));
    if (s.ordine?.length !== quante || !s.ordine.every((id) => perId.has(id))) return false;
    prova.domande = s.ordine.map((id) => perId.get(id));
    const note = new Set(s.ordine);
    risposte = new Map(s.risposte.filter(([id]) => note.has(id)));
    segnate = new Set(s.segnate.filter((id) => note.has(id)));
    indice = Math.min(Math.max(Number(s.indice) || 0, 0), prova.domande.length - 1);
    avvio = s.avvio;
    scadenza = s.scadenza;
    return true;
  } catch (e) {
    risposte = new Map();
    segnate = new Set();
    indice = 0;
    return false;
  }
}

function decimale(valore, cifre = 1) {
  return Number(valore).toLocaleString('it-IT', { minimumFractionDigits: cifre, maximumFractionDigits: cifre });
}

function rispostaData(domanda) {
  return (risposte.get(domanda.id) ?? '').trim();
}

function corretta(domanda, data) {
  if (!data) return false;
  if (domanda.tipo === 'scelta') return Number(data) === domanda.risposta;
  // qui «unita» è l'unità didattica, non quella di misura: non va tolta dalla risposta
  return verificaTesto(data, { ...domanda, unita: undefined });
}

function etichetta(domanda, data) {
  if (!data) return 'nessuna';
  if (domanda.tipo === 'scelta') {
    const k = Number(data);
    return `${LETTERE[k]}. ${esc(domanda.opzioni[k])}`;
  }
  return esc(data);
}

function rispostaGiusta(domanda) {
  if (domanda.tipo === 'scelta') return `${LETTERE[domanda.risposta]}. ${esc(domanda.opzioni[domanda.risposta])}`;
  return esc(domanda.risposte[0]);
}

function calcola() {
  const unita = prova.unita.map((u) => ({ ...u, totale: 0, corrette: 0, errate: 0, omesse: 0 }));
  let corrette = 0;
  let errate = 0;
  let omesse = 0;

  for (const domanda of prova.domande) {
    const u = unita.find((x) => x.id === domanda.unita);
    if (u) u.totale += 1;
    const data = rispostaData(domanda);
    if (!data) {
      omesse += 1;
      if (u) u.omesse += 1;
      continue;
    }
    if (corretta(domanda, data)) {
      corrette += 1;
      if (u) u.corrette += 1;
    } else {
      errate += 1;
      if (u) u.errate += 1;
    }
  }

  const grezzo = Math.round((corrette - errate * PENALITA) * 100) / 100;
  const voto = Math.max(0, Math.round((grezzo / prova.domande.length) * 30 * 100) / 100);
  return { corrette, errate, omesse, grezzo, voto, unita, superata: voto >= SOGLIA };
}

function areaRisposta(domanda) {
  const data = risposte.get(domanda.id) ?? '';
  if (domanda.tipo === 'scelta') {
    return `<fieldset class="opzioni-gruppo">
      <legend class="solo-lettori">Scegli una risposta</legend>
      ${domanda.opzioni
        .map(
          (opzione, k) => `<label class="opzione">
            <input type="radio" name="risposta" value="${k}"${data === String(k) ? ' checked' : ''}>
            <span class="tasto" aria-hidden="true">${LETTERE[k]}</span>
            <span>${esc(opzione)}</span>
          </label>`,
        )
        .join('')}
    </fieldset>`;
  }
  return `<div class="risposta-testo">
    <input name="risposta" type="text" autocomplete="off" autocapitalize="off" spellcheck="false"
      value="${esc(data)}" placeholder="Scrivi la risposta" aria-labelledby="domanda">
  </div>
  <p class="risposta-aiuto">Scrivi una sola parola, oppure solo il numero, in cifre o in lettere, senza unità di misura. Maiuscole e minuscole non contano; per i decimali puoi usare la virgola o il punto.</p>`;
}

function disegnaSessione() {
  if (!sessioneBox || !prova) return;
  const date = prova.domande.filter((d) => rispostaData(d)).length;
  sessioneBox.innerHTML = `
    <h2>Sessione</h2>
    <dl>
      <div><dt>Risposte date</dt><dd>${date}</dd></div>
      <div><dt>Segnate</dt><dd>${segnate.size}</dd></div>
      <div><dt>Rimanenti</dt><dd>${prova.domande.length - date}</dd></div>
    </dl>
    <div class="prova-griglia" id="griglia" role="group" aria-label="Vai a una domanda"></div>
    <p class="prova-legenda">
      <span><i class="datta"></i> Risposta data</span>
      <span><i class="segnata"></i> Segnata</span>
    </p>
    <p class="nota">Il timer non si ferma. Se la pagina si ricarica, la prova riprende da dove eri. Le domande senza risposta valgono 0; quelle errate −0,1.</p>
    <a href="index.html">Cambia materia</a>`;

  const griglia = sessioneBox.querySelector('#griglia');
  griglia.innerHTML = prova.domande
    .map((domanda, k) => {
      const data = rispostaData(domanda);
      const classi = [data ? 'datta' : '', segnate.has(domanda.id) ? 'segnata' : ''].filter(Boolean).join(' ');
      const etichetta = `Domanda ${k + 1}${data ? ', risposta data' : ''}${segnate.has(domanda.id) ? ', segnata' : ''}`;
      return `<button type="button" data-vai="${k}" aria-current="${k === indice}" aria-label="${etichetta}"${classi ? ` class="${classi}"` : ''}>${k + 1}</button>`;
    })
    .join('');
  griglia.querySelectorAll('button').forEach((bottone) => {
    bottone.addEventListener('click', () => vai(Number(bottone.dataset.vai)));
  });
}

function mostraDomanda() {
  const domanda = prova.domande[indice];
  const segnata = segnate.has(domanda.id);
  confermaAperta = false;

  palco.innerHTML = `${ripresa ? '<p class="avviso" role="status">Hai ripreso la prova da dove eri. Il timer intanto è andato avanti.</p>' : ''}<article class="esercizio">
    <p class="et-meta">${esc(prova.nome)} · Unità ${domanda.unita} · ${domanda.tipo === 'scelta' ? 'Risposta multipla' : 'Completamento'}</p>
    <p class="domanda" id="domanda" tabindex="-1">${esc(domanda.domanda)}</p>
    <form class="rispondi" novalidate>
      <div class="area-risposta">${areaRisposta(domanda)}</div>
      <div class="azioni-esercizio">
        <button type="button" class="btn btn-vuoto" id="indietro"${indice === 0 ? ' disabled' : ''}>Indietro</button>
        <button type="button" class="btn btn-vuoto" id="segna" aria-pressed="${segnata}">${segnata ? 'Segnata' : 'Segna'}</button>
        ${
          indice === prova.domande.length - 1
            ? '<button type="button" class="btn btn-pieno" id="ultima">Consegna</button>'
            : '<button type="button" class="btn btn-pieno" id="avanti">Avanti</button>'
        }
      </div>
    </form>
  </article>`;

  const form = palco.querySelector('form');
  form.addEventListener('input', (ev) => {
    const campo = ev.target;
    if (!campo.name) return;
    if (domanda.tipo === 'scelta' && campo.checked) risposte.set(domanda.id, campo.value);
    if (domanda.tipo === 'testo') risposte.set(domanda.id, campo.value);
    salvaProva();
    disegnaSessione();
  });
  form.querySelector('#indietro').addEventListener('click', () => vai(indice - 1));
  form.querySelector('#avanti')?.addEventListener('click', () => vai(indice + 1));
  form.querySelector('#ultima')?.addEventListener('click', conferma);
  form.querySelector('#segna').addEventListener('click', () => {
    if (segnate.has(domanda.id)) segnate.delete(domanda.id);
    else segnate.add(domanda.id);
    mostraDomanda();
    palco.querySelector('#segna').focus({ preventScroll: true });
  });

  if (briciolaMateria) briciolaMateria.textContent = prova.nome;
  contatore.textContent = `${indice + 1} di ${prova.domande.length}`;
  salvaProva();
  disegnaSessione();
}

function vai(n) {
  if (n < 0 || n >= prova.domande.length) return;
  const tipo = n < indice ? 'indietro' : 'avanti';
  indice = n;
  ripresa = false;
  passaggio(tipo, tornaAllaDomanda);
}

function inCima() {
  window.scrollTo({ top: 0, behavior: 'instant' });
}

function tornaAllaDomanda() {
  if (finita) return; // il tempo è scaduto durante il passaggio
  mostraDomanda();
  inCima();
  palco.querySelector('#domanda').focus({ preventScroll: true });
}

function conferma() {
  if (finita || confermaAperta) return;
  confermaAperta = true;
  passaggio('dentro', chiediConferma);
}

function chiediConferma() {
  if (finita) return; // il tempo è scaduto proprio adesso
  const date = prova.domande.filter((d) => rispostaData(d)).length;
  palco.innerHTML = `<div class="riepilogo">
    <h2>Consegnare la prova?</h2>
    <p class="sommario">Hai risposto a ${plurale(date, 'domanda', 'domande')} su ${prova.domande.length}. Le omesse valgono 0, le errate −0,1. Dopo la consegna non puoi più modificare le risposte.</p>
    <div class="azioni-esercizio">
      <button type="button" class="btn btn-pieno" id="si">Consegna</button>
      <button type="button" class="btn btn-vuoto" id="no">Annulla</button>
    </div>
  </div>`;
  palco.querySelector('#si').addEventListener('click', () => concludi(false));
  palco.querySelector('#no').addEventListener('click', annulla);
  inCima();
  palco.querySelector('#no').focus({ preventScroll: true });
}

function annulla() {
  passaggio('fuori', tornaAllaDomanda);
}

function metriche(esito, tempo) {
  const voci = [
    ['Voto stimato', `${decimale(esito.voto)}/30`],
    ['Punteggio grezzo', `${decimale(esito.grezzo, esito.grezzo % 1 === 0 ? 0 : 1)}/${prova.domande.length}`],
    ['Corrette', esito.corrette],
    ['Errate', esito.errate],
    ['Omesse', esito.omesse],
    ['Tempo', tempo],
  ];
  return voci.map(([voce, valore]) => `<div class="prova-metrica"><span>${voce}</span><b>${valore}</b></div>`).join('');
}

function unita(esito) {
  return esito.unita
    .map((u) => {
      const quota = u.totale ? Math.round((u.corrette / u.totale) * 100) : 0;
      return `<li>
        <div class="riga"><span>U${u.id} · ${esc(u.titolo)}</span><span>${u.corrette}/${u.totale}</span></div>
        <div class="barra"><span style="width:${quota}%"></span></div>
      </li>`;
    })
    .join('');
}

function disegnaCorrezione() {
  const box = document.getElementById('correzione');
  if (!box) return;
  const righe = prova.domande
    .map((domanda, k) => {
      const data = rispostaData(domanda);
      return { domanda, k, data, giusta: corretta(domanda, data) };
    })
    .filter((riga) => !filtroErrori || !riga.giusta);

  box.innerHTML = righe
    .map(
      ({ domanda, k, data, giusta }) => `<article class="prova-riga${giusta ? '' : ' errata'}">
        <div class="testata"><span>${k + 1}</span><span>${giusta ? 'Corretta' : data ? 'Errata' : 'Omessa'}</span><span>U${domanda.unita}</span></div>
        <p class="domanda-riga">${esc(domanda.domanda)}</p>
        <p class="tua">La tua risposta: <b>${etichetta(domanda, data)}</b></p>
        ${giusta ? '' : `<p>Risposta giusta: <b>${rispostaGiusta(domanda)}</b></p>`}
        <p class="spiega">${esc(domanda.spiegazione)}</p>
      </article>`,
    )
    .join('');
}

// Quello che resta della prova: il voto nella storia, gli errori nel ripasso.
function conserva(esito) {
  const date = prova.domande.filter((d) => rispostaData(d));
  segnaRipasso(date.map((d) => [`e|${prova.id}|${d.unita}|${d.id}`, corretta(d, rispostaData(d))]));
  if (!date.length) return []; // consegnata in bianco: non dice niente
  return ricordaProva(prova.id, {
    voto: esito.voto,
    su: 30,
    n: prova.domande.length,
    unita: Object.fromEntries(esito.unita.filter((u) => u.totale).map((u) => [u.id, [u.corrette, u.totale]]))
  });
}

function andamento(storia) {
  const daFare = deboli(storia, prova.unita);
  return `${storia.length > 1 ? `<h3>Prova dopo prova</h3>${disegna(storia, SOGLIA)}<p class="and-nota">${confronto(storia)}</p>` : ''}
    ${daFare.length ? `<h3>Da rinforzare</h3><ul class="rinforza">${daFare
      .map((u) => `<li><a href="../ripasso.html?m=${prova.id}&amp;u=${u.id}&amp;n=10">${esc(u.titolo)} <small>${cifra(u.giuste)} su ${cifra(u.viste)}</small></a></li>`)
      .join('')}</ul>` : ''}`;
}

function disegnaEsito(esito, durata, automatica, storia) {
  const tempo = orologio(durata);
  palco.innerHTML = `<div class="riepilogo">
    ${automatica ? '<p class="avviso errore">Tempo scaduto: la prova è stata consegnata automaticamente.</p>' : ''}
    <p class="occhiello">${esc(prova.nome)}</p>
    <h2 tabindex="-1">${esito.superata ? 'Prova superata' : 'Prova non superata'}</h2>
    <p class="punteggio">${decimale(esito.voto)}/30</p>
    <p class="sommario">Soglia ${SOGLIA}/30 · ${plurale(esito.corrette, 'corretta', 'corrette')}, ${plurale(esito.errate, 'errata', 'errate')}, ${plurale(esito.omesse, 'omessa', 'omesse')} · tempo ${tempo}</p>
    <div class="prova-metriche">${metriche(esito, tempo)}</div>
    <h3>Accuratezza per unità</h3>
    <ul class="prova-unita">${unita(esito)}</ul>
    ${andamento(storia)}
    <div class="azioni-esercizio">
      ${esito.errate ? `<a class="btn btn-pieno" href="../ripasso.html?m=${prova.id}&amp;n=${esito.errate}">${esito.errate === 1 ? 'Ripassa l’errore' : `Ripassa i ${esito.errate} errori`}</a>` : ''}
      <button type="button" class="btn ${esito.errate ? 'btn-vuoto' : 'btn-pieno'}" id="riprova">Un’altra prova</button>
      <a class="btn btn-vuoto" href="index.html">Cambia materia</a>
      <a class="btn btn-vuoto" href="../index.html">Tutte le materie</a>
    </div>
  </div>
  <div class="prova-filtro">
    <h2 class="prova-titolo">Correzione</h2>
    <button type="button" class="filtro" id="filtro" aria-pressed="${filtroErrori}">${filtroErrori ? 'Mostra tutte' : 'Solo errori e omesse'}</button>
  </div>
  <div id="correzione"></div>`;

  disegnaCorrezione();
  document.getElementById('filtro').addEventListener('click', () => {
    filtroErrori = !filtroErrori;
    const bottone = document.getElementById('filtro');
    bottone.setAttribute('aria-pressed', String(filtroErrori));
    bottone.textContent = filtroErrori ? 'Mostra tutte' : 'Solo errori e omesse';
    passaggio('riordina', disegnaCorrezione);
  });
  document.getElementById('riprova').addEventListener('click', ricomincia);

  sessioneBox.innerHTML = `<h2>Risultato</h2>
    <dl>
      <div><dt>Voto</dt><dd>${decimale(esito.voto)}/30</dd></div>
      <div><dt>Grezzo</dt><dd>${decimale(esito.grezzo, esito.grezzo % 1 === 0 ? 0 : 1)}/${prova.domande.length}</dd></div>
      <div><dt>Tempo</dt><dd>${tempo}</dd></div>
    </dl>
    <p class="nota">Il voto e gli errori restano su questo dispositivo: non viene inviato niente.</p>
    <a href="index.html">Cambia materia</a>`;
}

function concludi(automatica) {
  if (finita) return;
  finita = true;
  dimenticaProva();
  confermaAperta = false;
  window.clearInterval(intervallo);
  const durata = Math.min(Date.now() - avvio, durataMs);
  const esito = calcola();
  const storia = conserva(esito);
  ricordaEsito(durata, automatica);
  passaggio('dentro', () => {
    barra.hidden = true;
    disegnaEsito(esito, durata, automatica, storia);
    inCima();
    palco.querySelector('h2').focus({ preventScroll: true });
  });
}

function aggiornaTimer() {
  const resta = scadenza - Date.now();
  timerBox.textContent = orologio(resta);
  timerBox.classList.toggle('urgente', resta <= Math.min(5 * 60 * 1000, durataMs / 5));
  if (resta <= 0) concludi(true);
}

function avviaTimer(continua = false) {
  if (!continua) {
    avvio = Date.now();
    scadenza = avvio + durataMs;
  }
  window.clearInterval(intervallo);
  intervallo = window.setInterval(aggiornaTimer, 500);
  aggiornaTimer();
}

function ricomincia() {
  pescaDomande();
  risposte = new Map();
  segnate = new Set();
  indice = 0;
  finita = false;
  filtroErrori = false;
  confermaAperta = false;
  avviaTimer();
  passaggio('dentro', () => {
    barra.hidden = false;
    tornaAllaDomanda();
  });
}

consegna.addEventListener('click', conferma);

document.addEventListener('keydown', (ev) => {
  if (finita) return;
  const bersaglio = ev.target;
  if (bersaglio && /^(input|textarea|select)$/i.test(bersaglio.tagName)) return;
  if (confermaAperta) {
    if (ev.key === 'Escape') annulla();
    return;
  }
  if (/^[1-5]$/.test(ev.key)) {
    const radios = palco.querySelectorAll('input[name="risposta"]');
    if (!radios.length) return;
    ev.preventDefault();
    radios[Number(ev.key) - 1]?.click();
    return;
  }
  if (ev.key === 'ArrowLeft') vai(indice - 1);
  if (ev.key === 'ArrowRight') vai(indice + 1);
});

(async () => {
  let dati;
  try {
    const parametri = new URLSearchParams(window.location.search);
    // i vecchi indirizzi avevano un numero in coda: biologia-2
    const id = (parametri.get('m') || '').replace(/-\d$/, '');
    if (!Object.hasOwn(PROVE, id)) throw new Error('materia non indicata');
    const parti = await Promise.all(
      PROVE[id].file.map(async (nome) => {
        const risposta = await fetch(`../dati/simulazione/${nome}.json`);
        if (!risposta.ok) throw new Error('dati non disponibili');
        return risposta.json();
      }),
    );
    gruppo = parti.flatMap((p) => p.domande);
    // il primo gruppo ha la divisione della prova vera
    for (const d of parti[0].domande) pesi.set(casella(d), (pesi.get(casella(d)) || 0) + 1);
    dati = { ...parti[0], domande: [] };
    quante = leggiQuante(parametri.get('n'), gruppo.length) || DOMANDE_ESAME;
    durataMs = minutiPer(quante) * 60 * 1000;
  } catch (e) {
    palco.innerHTML = `<div class="riepilogo">
      <h2>La prova non si carica</h2>
      <p class="sommario">Se hai aperto il file direttamente, avvia il sito da un server locale (per esempio <code>python3 -m http.server</code>).</p>
      <div class="azioni-esercizio"><a class="btn btn-pieno" href="index.html">Torna alla simulazione</a></div>
    </div>`;
    return;
  }

  prova = dati && dati.domande ? dati : null;
  if (!prova) {
    palco.innerHTML = `<div class="riepilogo">
      <h2>Materia non trovata</h2>
      <p class="sommario">Scegli una delle prove dalla pagina della simulazione.</p>
      <div class="azioni-esercizio"><a class="btn btn-pieno" href="index.html">Scegli la prova</a></div>
    </div>`;
    return;
  }

  document.title = `Prova di ${prova.nome} · Aldo Dadone`;
  ripresa = riprendiProva();
  if (!ripresa && riprendiEsito()) return;
  barra.hidden = false;
  if (!ripresa) pescaDomande();
  avviaTimer(ripresa);
  // se nel frattempo il tempo è scaduto, avviaTimer ha già consegnato
  if (!finita) passaggio('dentro', mostraDomanda);
})();
