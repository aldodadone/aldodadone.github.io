// Player degli esercizi: si sceglie quante domande fare, poi una alla volta in
// ordine casuale, con correzione automatica e resoconto finale. Il
// progresso resta solo su questo dispositivo.
import {
  esitiSalvati,
  registraEsito,
  verificaNumero,
  verificaTesto,
  numeroIt,
  esc
} from './comune.js?v=202612270130';
import { daRipassare, domandeDa, domandeDiUnita, NOMI, quandoTorna, registraRipasso, segnaRipasso, togliDalRipasso } from './ripasso.js?v=202612270130';

const MATERIA = document.body.dataset.materia || 'matematica';
// la pagina del ripasso mette insieme domande di materie e prove diverse
const RIPASSO = MATERIA === 'ripasso';
const CODICE = MATERIA.slice(0, 3).toUpperCase();
const LETTERE = ['A', 'B', 'C', 'D', 'E'];

const palco = document.getElementById('palco');
const barra = document.getElementById('barra');
const puntiBox = document.getElementById('punti');
const contatore = document.getElementById('contatore');
const sessioneBox = document.getElementById('sessione');

let dati = null;
let banca = [];
let coda = [];
let indice = 0;
let fase = 'rispondi';
let corrente = null;
let tutto = false;
let materiaNome = 'Esercizi';
const esiti = new Map();
const scelte = new Map();
const saltate = new Set();
// tempo passato sulla sessione, anche se è stata interrotta e ripresa
let trascorso = 0;
let ripartita = 0;

// i cambi di vista passano da js/passaggi.js, caricato nell'<head>
const { passaggio } = window;

const CHIAVE_SESSIONE = 'aldodadone.sessione.v1';

function mescola(elenco) {
  const copia = [...elenco];
  for (let k = copia.length - 1; k > 0; k--) {
    const j = Math.floor(Math.random() * (k + 1));
    [copia[k], copia[j]] = [copia[j], copia[k]];
  }
  return copia;
}

function plurale(n, uno, molti) {
  return `${n} ${n === 1 ? uno : molti}`;
}

// ---------------------------------------------------------- sessione in corso
// Resta sul dispositivo: se la pagina si chiude, si riprende da dove si era.

let bozza = null; // la risposta scritta e non ancora verificata: [id, testo]

// il ripasso si ricorda in questa scheda: domani le domande saranno altre
const memoria = () => (RIPASSO ? sessionStorage : localStorage);

function chiaveSessione() {
  if (RIPASSO) return `${CHIAVE_SESSIONE}.ripasso.${materiaRipasso}.${unitaRipasso}`;
  return `${CHIAVE_SESSIONE}.${MATERIA}.${tutto ? 'tutti' : banca[0]._arg}`;
}

function tempo() {
  return trascorso + (ripartita ? Date.now() - ripartita : 0);
}

function salvaSessione() {
  try {
    memoria().setItem(
      chiaveSessione(),
      JSON.stringify({
        ids: coda.map((e) => e.id),
        indice,
        esiti: [...esiti],
        scelte: [...scelte],
        saltate: [...saltate],
        trascorso: tempo(),
        bozza
      })
    );
  } catch (e) {
    /* navigazione privata: la sessione vale finché la pagina resta aperta */
  }
}

function dimenticaSessione() {
  try {
    memoria().removeItem(chiaveSessione());
  } catch (e) {
    /* niente da togliere */
  }
}

function sessioneInterrotta() {
  try {
    const s = JSON.parse(memoria().getItem(chiaveSessione()) || 'null');
    if (!s || !Array.isArray(s.ids) || !s.ids.length) return null;
    const perId = new Map(banca.map((e) => [e.id, e]));
    if (!s.ids.every((id) => perId.has(id))) return null;
    const dentro = new Set(s.ids);
    const validi = (coppie) => new Map(coppie.filter(([id]) => dentro.has(id)));
    const ripresa = {
      coda: s.ids.map((id) => perId.get(id)),
      esiti: validi(s.esiti),
      scelte: validi(s.scelte),
      saltate: s.saltate.filter((id) => dentro.has(id)),
      trascorso: Number(s.trascorso) || 0,
      bozza: Array.isArray(s.bozza) && dentro.has(s.bozza[0]) ? s.bozza : null
    };
    const libera = (e) => !ripresa.esiti.has(e.id) && !ripresa.saltate.includes(e.id);
    ripresa.indice = ripresa.coda.findIndex(libera);
    return ripresa.esiti.size || ripresa.saltate.length || ripresa.bozza ? ripresa : null;
  } catch (e) {
    return null;
  }
}

function avvia(domande) {
  coda = domande;
  indice = 0;
  esiti.clear();
  scelte.clear();
  saltate.clear();
  trascorso = 0;
  bozza = null;
  ripartita = Date.now();
  passaggio('dentro', () => {
    mostra();
    scorriAlPlayer();
  });
}

function riprendi(s) {
  coda = s.coda;
  esiti.clear();
  scelte.clear();
  saltate.clear();
  s.esiti.forEach((v, id) => esiti.set(id, v));
  s.scelte.forEach((v, id) => scelte.set(id, v));
  s.saltate.forEach((id) => saltate.add(id));
  trascorso = s.trascorso;
  bozza = s.bozza;
  ripartita = Date.now();
  if (s.indice === -1) {
    resoconto();
    return;
  }
  indice = s.indice;
  passaggio('dentro', () => {
    mostra();
    scorriAlPlayer();
  });
}

// I tre argomenti che vanno peggio, o ancora poco provati. Prima le domande
// sbagliate, che non superano la metà, poi quelle mai viste, poi le altre.
function piuUtili(quante) {
  const salvati = esitiSalvati(MATERIA, banca);
  const conti = new Map();
  for (const e of banca) {
    if (!conti.has(e._arg)) conti.set(e._arg, { giuste: 0, fatte: 0 });
    if (!salvati.has(e.id)) continue;
    const c = conti.get(e._arg);
    c.fatte += 1;
    if (salvati.get(e.id)) c.giuste += 1;
  }
  // con poche risposte la quota resta vicina a metà: un errore solo non basta
  const quota = ([, c]) => (c.giuste + 1) / (c.fatte + 2);
  const scelti = new Set(
    mescola([...conti]).sort((a, b) => quota(a) - quota(b)).slice(0, 3).map(([id]) => id)
  );
  const gruppo = mescola(banca.filter((e) => scelti.has(e._arg)));
  const n = Math.min(quante, gruppo.length);
  const errori = gruppo.filter((e) => salvati.get(e.id) === false).slice(0, Math.ceil(n / 2));
  const presi = new Set(errori);
  const nuove = gruppo.filter((e) => !salvati.has(e.id));
  const altre = gruppo.filter((e) => salvati.has(e.id) && !presi.has(e));
  return mescola([...errori, ...nuove, ...altre].slice(0, n));
}

// ---------------------------------------------------------- scelta iniziale

function scegli() {
  fase = 'scelta';
  barra.hidden = true;
  const nome = tutto ? 'Tutti gli argomenti' : banca[0]._argNome;

  const salvati = esitiSalvati(MATERIA, banca);
  const gruppi = {
    tutte: banca,
    nuove: banca.filter((e) => !salvati.has(e.id)),
    errori: banca.filter((e) => salvati.get(e.id) === false)
  };
  const interrotta = sessioneInterrotta();
  const quali = [
    ['tutte', 'Tutte, mescolate'],
    ['nuove', 'Solo quelle mai fatte'],
    ['errori', 'Solo quelle che ho sbagliato']
  ].filter(([g]) => g === 'tutte' || (gruppi[g].length && gruppi[g].length < banca.length));

  const voce = (gruppo, valore, testo, scelta) => `<label class="scelta-voce">
      <input type="radio" name="${gruppo}" value="${valore}"${scelta ? ' checked' : ''}><span>${testo}</span></label>`;

  palco.innerHTML = `${
    interrotta
      ? `<div class="avviso ripresa"><p>Hai una sessione a metà: ${interrotta.esiti.size + interrotta.saltate.length} di ${interrotta.coda.length}.</p>
        <button type="button" class="btn btn-pieno" id="riprendi">Riprendi</button></div>`
      : ''
  }<form class="esercizio prepara" novalidate>
    <h2 tabindex="-1">${esc(nome)}</h2>
    ${salvati.size ? `<p class="prepara-stato">Finora hai fatto ${salvati.size} domande su ${banca.length}, ${Array.from(salvati.values()).filter(Boolean).length} giuste.</p>` : ''}
    <fieldset><legend>Quante domande vuoi fare?</legend>
      <div class="scelta-fila" id="quante"></div>
      <div class="quante-altre" id="quante-altre" hidden>
        <label for="numero">Numero di domande</label>
        <input id="numero" type="text" inputmode="numeric" autocomplete="off" aria-describedby="numero-nota">
        <p class="risposta-aiuto" id="numero-nota"></p>
      </div>
    </fieldset>
    ${quali.length > 1 ? `<fieldset><legend>Quali?</legend><div class="scelta-fila">${quali
      .map(([g, t]) => voce('quali', g, `${t} (${gruppi[g].length})`, g === 'tutte'))
      .join('')}</div></fieldset>` : ''}
    <p class="risposta-aiuto">L’ordine cambia ogni volta. Se una domanda non la sai puoi saltarla.</p>
    <div class="azioni-esercizio"><button type="submit" class="btn btn-pieno">Inizia</button></div>
  </form>`;

  const form = palco.querySelector('form');
  const gruppo = () => gruppi[form.querySelector('input[name="quali"]:checked')?.value ?? 'tutte'];
  const altre = form.querySelector('#quante-altre');
  const numero = form.querySelector('#numero');

  const disegnaQuante = () => {
    const n = gruppo().length;
    const prima = form.querySelector('input[name="quante"]:checked')?.value ?? '10';
    const valori = [10, 20, 30].filter((v) => v < n).map((v) => [String(v), String(v)]);
    valori.push(['tutte', `Tutte (${n})`]);
    if (n > 1) valori.push(['altro', 'Scegli tu']);
    const attiva = valori.some(([v]) => v === prima) ? prima : valori[0][0];
    form.querySelector('#quante').innerHTML = valori.map(([v, t]) => voce('quante', v, t, v === attiva)).join('');
    form.querySelector('#numero-nota').textContent = `Da 1 a ${n}.`;
    altre.hidden = attiva !== 'altro';
  };
  disegnaQuante();

  form.addEventListener('change', (ev) => {
    if (ev.target.name === 'quali') disegnaQuante();
    if (ev.target.name === 'quante') {
      altre.hidden = ev.target.value !== 'altro';
      if (!altre.hidden) numero.focus();
    }
  });
  form.addEventListener('submit', (ev) => {
    ev.preventDefault();
    const fra = gruppo();
    const quante = form.querySelector('input[name="quante"]:checked').value;
    let n = quante === 'tutte' ? fra.length : Number(quante);
    if (quante === 'altro') {
      n = /^\d+$/.test(numero.value.trim()) ? Number(numero.value) : 0;
      if (n < 1 || n > fra.length) {
        numero.setAttribute('aria-invalid', 'true');
        form.querySelector('#numero-nota').textContent = `Scrivi un numero da 1 a ${fra.length}.`;
        numero.focus();
        return;
      }
    }
    avvia(mescola(fra).slice(0, n));
  });
  palco.querySelector('#riprendi')?.addEventListener('click', () => riprendi(interrotta));

  if (sessioneBox) {
    sessioneBox.innerHTML = `<h2>Sessione</h2>
      <p class="nota">Il progresso resta su questo dispositivo. Niente account, niente tracciamenti.</p>
      <a href="${RIPASSO ? '' : '../'}index.html">Torna alle materie</a>`;
  }
}

function scorriAlPlayer() {
  const player = document.querySelector('.player');
  if (!player) return;
  const y = player.getBoundingClientRect().top + window.scrollY - 124;
  window.scrollTo({ top: Math.max(y, 0), behavior: 'instant' });
}

function disegnaBarra() {
  const totale = coda.length;
  const corretti = Array.from(esiti.values()).filter(Boolean).length;
  const sbagliati = Array.from(esiti.values()).filter((v) => v === false).length;

  if (puntiBox) {
    puntiBox.innerHTML = coda
      .map((e, k) => {
        let classe = 'punto';
        if (k === indice) classe += ' ora';
        if (esiti.has(e.id)) classe += esiti.get(e.id) ? ' ok' : ' no';
        else if (saltate.has(e.id)) classe += ' salto';
        return `<span class="${classe}"></span>`;
      })
      .join('');
    // la fila può essere più larga della barra: si tiene al centro il punto attuale
    const ora = puntiBox.querySelector('.punto.ora');
    if (ora) {
      const centra = () => {
        const dentro = ora.offsetLeft - puntiBox.offsetLeft;
        puntiBox.scrollLeft = Math.max(0, dentro - (puntiBox.clientWidth - ora.offsetWidth) / 2);
      };
      centra();
      requestAnimationFrame(centra);
    }
  }
  if (contatore) contatore.textContent = `${Math.min(indice + 1, totale)} di ${totale}`;
  if (barra) barra.hidden = false;

  if (sessioneBox) {
    sessioneBox.innerHTML = `
      <h2>Sessione</h2>
      <dl>
        <div><dt>Corrette</dt><dd>${corretti}</dd></div>
        <div><dt>Da rivedere</dt><dd>${sbagliati}</dd></div>
        <div><dt>Saltate</dt><dd>${saltate.size}</dd></div>
        <div><dt>Rimanenti</dt><dd>${Math.max(totale - esiti.size - saltate.size, 0)}</dd></div>
      </dl>
      <p class="nota">Il progresso resta su questo dispositivo. Niente account, niente tracciamenti.</p>
      <a href="${RIPASSO ? '' : '../'}index.html">Torna alle materie</a>
    `;
  }
}

// Il campo e l'aiuto per una risposta numerica scritta a mano.
function campoNumero(esercizio, atteso, contato) {
  const negativo = atteso < 0;
  const piccolo = atteso !== 0 && Math.abs(atteso) < 0.001;
  const aiuti = [];
  if (negativo) aiuti.push('Scrivi anche il segno meno: qui il risultato è negativo.');
  if (piccolo) aiuti.push('Le potenze di dieci si scrivono così: 3*10^-4.');
  if (!contato) aiuti.push('Se il risultato ha molte cifre puoi arrotondare: va bene un valore vicino a quello esatto.');
  aiuti.push('Per i decimali usa la virgola o il punto.');
  return `<div class="risposta-num">
      <input name="risposta" type="text" inputmode="${negativo || piccolo ? 'text' : 'decimal'}" autocomplete="off" spellcheck="false"
        placeholder="Scrivi il risultato" aria-labelledby="domanda" aria-describedby="aiuto-risposta">
      ${esercizio.unita ? `<span class="unita">${esc(esercizio.unita)}</span>` : ''}
    </div>
    <p class="risposta-aiuto" id="aiuto-risposta">${aiuti.join(' ')}</p>`;
}

// La risposta giusta come si mostra a chi studia, con l'unità di misura.
function testoGiusto(esercizio) {
  if (esercizio.tipo === 'scelta') return esercizio.opzioni[esercizio.risposta];
  const unita = esercizio.unita ? ` ${esercizio.unita}` : '';
  if (esercizio.tipo === 'numero') return `${numeroIt(esercizio.risposta)}${unita}`;
  return `${String(esercizio.risposte?.[0] ?? '').replace(/^-(?=\d)/, '−')}${unita}`;
}

function areaRisposta(esercizio) {
  if (esercizio.tipo === 'scelta') {
    return `<fieldset class="opzioni-gruppo${esercizio.figure ? ' disegnate' : ''}">
      <legend class="solo-lettori">Scegli una risposta</legend>
      ${esercizio.opzioni
        .map(
          (opzione, k) => `<label class="opzione">
            <input type="radio" name="risposta" value="${k}">
            <span class="tasto" aria-hidden="true">${LETTERE[k]}</span>
            <span>${esercizio.figure ? quadro(esercizio.figure[k], opzione) : esc(opzione)}</span>
          </label>`
        )
        .join('')}
    </fieldset>`;
  }
  if (esercizio.tipo === 'numero') return campoNumero(esercizio, Number(esercizio.risposta), false);
  if (typeof esercizio.valore === 'number') {
    // tolleranza zero: è una quantità che si conta, e un numero vicino non basta
    return campoNumero(esercizio, esercizio.valore, !esercizio.tolleranza);
  }
  return `<div class="risposta-testo">
    <input name="risposta" type="text" autocomplete="off" autocapitalize="off" spellcheck="false"
      placeholder="Scrivi la risposta" aria-labelledby="domanda">
  </div>`;
}

function mostra() {
  const esercizio = coda[indice];
  corrente = esercizio;
  fase = 'rispondi';

  const meta = RIPASSO
    ? `${esc(esercizio._materia)} · ${esc(esercizio._argNome)}`
    : tutto
    ? `Tutti gli argomenti · ${esc(esercizio._argNome)}`
    : `${esc(materiaNome)} · ${esc(esercizio._argNome)} · ${esc(esercizio._livello)}`;

  palco.innerHTML = `<article class="esercizio"${esercizio.lingua === 'en' ? ' lang="en"' : ''}>
    <p class="et-meta" lang="it">${meta}</p>
    <p class="domanda" id="domanda" tabindex="-1">${esercizio.domanda}</p>
    ${esercizio.figura ? `<div class="figura figura-domanda${esercizio.figura.larga ? ' larga' : ''}" role="img" aria-label="${esc(esercizio.figura.testo)}">${esercizio.figura.svg}</div>` : ''}
    <form class="rispondi" novalidate>
      <div class="area-risposta">${areaRisposta(esercizio)}</div>
      <div class="area-feedback"></div>
      <div class="azioni-esercizio">
        <button type="submit" class="btn btn-pieno" id="primario" disabled>Verifica</button>
        <button type="button" class="btn btn-vuoto" id="salta">Salta</button>
      </div>
    </form>
  </article>`;

  const form = palco.querySelector('form');
  form.addEventListener('input', () => {
    const primario = form.querySelector('#primario');
    if (fase !== 'rispondi') return;
    if (esercizio.tipo === 'scelta') {
      primario.disabled = !form.querySelector('input[name="risposta"]:checked');
    } else {
      primario.disabled = form.querySelector('input[name="risposta"]').value.trim() === '';
    }
    const campo = form.querySelector('input[name="risposta"]' + (esercizio.tipo === 'scelta' ? ':checked' : ''));
    bozza = campo && campo.value.trim() ? [esercizio.id, campo.value] : null;
    salvaSessione();
  });
  form.addEventListener('submit', (ev) => {
    ev.preventDefault();
    if (fase === 'letto') avanti();
    else if (fase === 'rispondi') verifica();
  });
  form.querySelector('#salta').addEventListener('click', () => {
    if (fase !== 'rispondi') return;
    bozza = null;
    saltate.add(esercizio.id);
    avanti();
  });

  if (bozza && bozza[0] === esercizio.id) {
    const campi = [...form.querySelectorAll('input[name="risposta"]')];
    const suo = esercizio.tipo === 'scelta' ? campi.find((c) => c.value === bozza[1]) : campi[0];
    if (suo) {
      if (esercizio.tipo === 'scelta') suo.checked = true;
      else suo.value = bozza[1];
      form.querySelector('#primario').disabled = false;
    }
  } else bozza = null;

  salvaSessione();
  disegnaBarra();

  // si riparte dalla domanda; al computer si può scegliere subito da tastiera
  const primo = window.matchMedia('(min-width: 900px)').matches && form.querySelector('input[name="risposta"]');
  (primo || palco.querySelector('#domanda')).focus({ preventScroll: true });
}

function verifica() {
  const esercizio = corrente;
  const form = palco.querySelector('form');
  let corretto = false;
  let dato = '';
  const primario = form.querySelector('#primario');

  if (esercizio.tipo === 'scelta') {
    const scelto = form.querySelector('input[name="risposta"]:checked');
    if (!scelto) return;
    const k = Number(scelto.value);
    corretto = k === esercizio.risposta;
    dato = esercizio.opzioni[k];
    form.querySelectorAll('.opzione').forEach((lab, j) => {
      const input = lab.querySelector('input');
      input.disabled = true;
      if (j === esercizio.risposta) lab.classList.add('giusta');
      else if (j === k) lab.classList.add('sbagliata');
      else lab.classList.add('dopo');
    });
  } else if (esercizio.tipo === 'numero') {
    const input = form.querySelector('input[name="risposta"]');
    dato = input.value.trim();
    corretto = verificaNumero(dato, esercizio);
    input.disabled = true;
  } else {
    const input = form.querySelector('input[name="risposta"]');
    dato = input.value.trim();
    corretto = verificaTesto(dato, esercizio);
    input.disabled = true;
  }

  bozza = null;
  esiti.set(esercizio.id, corretto);
  scelte.set(esercizio.id, dato);
  if (RIPASSO) registraRipasso(esercizio, corretto);
  else {
    registraEsito(MATERIA, esercizio._arg, esercizio.id, corretto);
    segnaRipasso([[`a|${MATERIA}|${esercizio._arg}|${esercizio.id}`, corretto]]);
  }
  salvaSessione();
  form.querySelector('#salta').remove();

  let html = `<div class="feedback${corretto ? '' : ' errore'}" tabindex="-1" role="status">`;
  html += `<b>${corretto ? '✓ Corretto' : '✗ Non ancora'}</b>`;
  if (!corretto) {
    html += `<p class="giusta-risposta">La risposta giusta è: <strong>${esercizio.figure ? `la ${'ABCDEF'[esercizio.opzioni.indexOf(testoGiusto(esercizio))]}` : esc(testoGiusto(esercizio))}</strong>${
      dato && !esercizio.figure ? ` — tu avevi scritto: ${esc(dato)}` : ''
    }</p>`;
  }
  // quando la risposta non è fra le opzioni, si dice sempre qual era
  if (esercizio.vera) html += `<p class="risposta-vera">La risposta che mancava fra le opzioni è: <strong>${esc(esercizio.vera)}</strong></p>`;
  if (esercizio.spiegazione) html += `<p>${esercizio.spiegazione}</p>`;
  if (esercizio.passaggi && esercizio.passaggi.length) {
    html += `<details><summary>I passaggi</summary><ol>${esercizio.passaggi
      .map((p) => `<li>${p}</li>`)
      .join('')}</ol></details>`;
  }
  html += '</div>';

  form.querySelector('.area-feedback').innerHTML = html;
  fase = 'letto';
  primario.textContent = successivo() === -1 ? 'Vedi il resoconto' : 'Avanti';
  primario.disabled = false;
  disegnaBarra();

  const feedback = form.querySelector('.feedback');
  if (feedback) {
    feedback.focus({ preventScroll: true });
    // la correzione arriva sotto gli occhi, senza spostare più del necessario
    feedback.scrollIntoView({ block: 'nearest' });
  }
}

// Il prossimo esercizio ancora da fare, senza quelli già svolti o saltati.
function successivo() {
  return coda.findIndex((e, k) => k > indice && !esiti.has(e.id) && !saltate.has(e.id));
}

function avanti() {
  const prossimo = successivo();
  if (prossimo === -1) {
    resoconto();
    return;
  }
  fase = 'cambio'; // un secondo tocco durante il passaggio non conta
  indice = prossimo;
  passaggio('avanti', () => {
    mostra();
    scorriAlPlayer();
  });
}

// ---------------------------------------------------------- resoconto finale

function durata(ms) {
  const secondi = Math.max(1, Math.round(ms / 1000));
  const minuti = Math.floor(secondi / 60);
  if (minuti >= 60) return `${Math.floor(minuti / 60)} h ${minuti % 60} min`;
  return minuti ? `${minuti} min ${secondi % 60} s` : `${secondi} s`;
}

// L'anello: un arco per esito, con un piccolo stacco fra l'uno e l'altro.
function anello(parti, totale) {
  const raggio = 52;
  const giro = 2 * Math.PI * raggio;
  const pieni = parti.filter((p) => p.n > 0);
  const stacco = pieni.length > 1 ? 3 : 0;
  let inizio = 0;
  const archi = pieni
    .map((p) => {
      const lungo = (p.n / totale) * giro;
      const arco = `<circle class="arco ${p.classe}" cx="64" cy="64" r="${raggio}" stroke-dasharray="${Math.max(lungo - stacco, 1).toFixed(2)} ${giro.toFixed(2)}" stroke-dashoffset="${(-inizio).toFixed(2)}"><title>${p.nome}: ${p.n}</title></circle>`;
      inizio += lungo;
      return arco;
    })
    .join('');
  return `<svg viewBox="0 0 128 128" aria-hidden="true"><g transform="rotate(-90 64 64)">${archi}</g></svg>`;
}

function commento(corretti, totale, risposte) {
  if (!risposte) return 'Le hai saltate tutte: riprovale con calma.';
  const quota = corretti / totale;
  if (quota === 1) return 'Tutte giuste.';
  if (quota >= 0.8) return 'Ci sei quasi: restano pochi punti da sistemare.';
  if (quota >= 0.6) return 'La base c’è. Ora conviene ripassare quelle sotto.';
  if (quota >= 0.4) return 'Sei a metà strada: riparti dalle spiegazioni qui sotto.';
  return 'Argomento da riprendere: leggi le spiegazioni e riprova con poche domande.';
}

function perArgomento() {
  const righe = new Map();
  for (const e of coda) {
    if (!righe.has(e._arg)) righe.set(e._arg, { nome: e._argNome, ok: 0, totale: 0 });
    const riga = righe.get(e._arg);
    riga.totale += 1;
    if (esiti.get(e.id)) riga.ok += 1;
  }
  if (righe.size < 2) return '';
  const ordinate = [...righe.values()].sort((a, b) => a.ok / a.totale - b.ok / b.totale || b.totale - a.totale);
  return `<h3>Argomento per argomento</h3><ul class="res-argomenti">${ordinate
    .map(
      (g) => `<li><span>${esc(g.nome)}</span><b>${g.ok} su ${g.totale}</b>
        <span class="res-barra" aria-hidden="true"><i style="width:${((g.ok / g.totale) * 100).toFixed(1)}%"></i></span></li>`
    )
    .join('')}</ul>`;
}

function spiegazione(e) {
  const passaggi = e.passaggi?.length ? `<ol>${e.passaggi.map((p) => `<li>${p}</li>`).join('')}</ol>` : '';
  return `${e.spiegazione ? `<p>${e.spiegazione}</p>` : ''}${passaggi}`;
}

function giustaPerEsteso(e) {
  return esc(e.vera ? `${testoGiusto(e)} (era ${e.vera})` : testoGiusto(e));
}

// Le domande con le figure le mostrano anche qui: a parole non si riconoscono.
const quadro = (svg, testo) => `<span class="figura">${svg}<span class="solo-lettori">${esc(testo)}</span></span>`;

function vista(e, risposta, parole) {
  const k = e.figure ? e.opzioni.indexOf(risposta) : -1;
  return k < 0 ? parole : quadro(e.figure[k], risposta);
}

function domandaVista(e) {
  return `<p class="res-domanda">${e.domanda}</p>${e.figura ? `<div class="figura figura-domanda">${e.figura.svg}<span class="solo-lettori">${esc(e.figura.testo)}</span></div>` : ''}`;
}

function resoconto() {
  fase = 'fine';
  passaggio('dentro', disegnaResoconto);
}

function disegnaResoconto() {
  trascorso = tempo();
  ripartita = 0;
  // con delle saltate la sessione resta da parte: si può ancora completare
  if (saltate.size) salvaSessione();
  else dimenticaSessione();

  const totale = coda.length;
  const sbagliati = coda.filter((e) => esiti.get(e.id) === false);
  const daFare = coda.filter((e) => !esiti.has(e.id));
  const corretti = totale - sbagliati.length - daFare.length;
  const parti = [
    { classe: 'ok', segno: '✓', nome: 'Corrette', n: corretti },
    { classe: 'no', segno: '✗', nome: 'Da rivedere', n: sbagliati.length },
    { classe: 'salto', segno: '→', nome: 'Saltate', n: daFare.length }
  ];
  const nome = RIPASSO ? titoloRipasso : tutto ? 'Tutti gli argomenti' : coda[0]._argNome;
  const salvati = esitiSalvati(MATERIA, banca);
  const continua = RIPASSO ? continuaRipasso() : 'Nuova sessione';

  palco.innerHTML = `<div class="resoconto">
    <section class="res-testa" aria-labelledby="t-resoconto">
      <p class="res-luogo">${RIPASSO ? '' : `${esc(materiaNome)} · `}${esc(nome)}</p>
      <h2 id="t-resoconto" tabindex="-1">Il tuo resoconto</h2>
      <div class="res-corpo">
        <div class="res-anello">${anello(parti, totale)}
          <p><b>${corretti}</b><span>su ${totale}</span></p>
        </div>
        <ul class="res-voci">${parti
          .map((p) => `<li><i class="${p.classe}" aria-hidden="true">${p.segno}</i><span>${p.nome}</span><b>${p.n}</b></li>`)
          .join('')}</ul>
      </div>
      <p class="res-commento">${commento(corretti, totale, esiti.size)}</p>
      <p class="res-tempo">Tempo: ${durata(trascorso)}, in media ${durata(trascorso / totale)} a domanda.</p>
    </section>

    <div class="azioni-esercizio">
      ${daFare.length ? `<button type="button" class="btn btn-pieno" id="saltate">${daFare.length === 1 ? 'Rispondi a quella saltata' : `Rispondi alle ${daFare.length} saltate`}</button>` : ''}
      ${sbagliati.length ? `<button type="button" class="btn ${daFare.length ? 'btn-vuoto' : 'btn-pieno'}" id="rifai">Rifai gli errori</button>` : ''}
      ${continua ? `<button type="button" class="btn ${daFare.length || sbagliati.length ? 'btn-vuoto' : 'btn-pieno'}" id="nuova">${continua}</button>` : ''}
    </div>

    ${perArgomento()}

    ${sbagliati.length ? `<h3>Da rivedere</h3><ul class="res-domande">${sbagliati
      .map(
        (e) => `<li class="no"${e.lingua === 'en' ? ' lang="en"' : ''}>${domandaVista(e)}
          <dl><div><dt>La tua risposta</dt><dd>${vista(e, scelte.get(e.id), esc(scelte.get(e.id) || 'nessuna'))}</dd></div>
          <div class="giusta"><dt>Risposta giusta</dt><dd>${vista(e, testoGiusto(e), giustaPerEsteso(e))}</dd></div></dl>
          <details><summary>Perché</summary>${spiegazione(e)}</details></li>`
      )
      .join('')}</ul>` : ''}

    ${daFare.length ? `<h3>Saltate</h3><ul class="res-domande">${daFare
      .map(
        (e) => `<li${e.lingua === 'en' ? ' lang="en"' : ''}>${domandaVista(e)}
          <details><summary>Mostra la risposta</summary>${vista(e, testoGiusto(e), `<p><b>${giustaPerEsteso(e)}</b></p>`)}${spiegazione(e)}</details></li>`
      )
      .join('')}</ul>` : ''}

    <p class="res-progresso">${RIPASSO ? notaRipasso() : `${tutto ? 'In tutta la materia' : 'In questo argomento'} finora hai fatto ${plurale(salvati.size, 'domanda', 'domande')} su ${banca.length}, ${Array.from(salvati.values()).filter(Boolean).length} giuste.`}</p>
    <div class="azioni-esercizio">
      <button type="button" class="btn btn-vuoto" id="codice">Copia il risultato</button>
      <a class="btn btn-vuoto" href="index.html">${RIPASSO ? 'Tutti gli esercizi' : 'Torna alla materia'}</a>
    </div>
    <p class="risposta-aiuto" id="nota-copia" role="status"></p>
  </div>`;

  barra.hidden = true;
  if (sessioneBox) {
    sessioneBox.innerHTML = `<h2>Risultato</h2><p class="nota">Il risultato si può copiare e incollare dove vuoi: non viene inviato da nessuna parte.</p>`;
  }
  collegaResoconto(corretti, sbagliati, daFare);
  scorriAlPlayer();
  document.getElementById('t-resoconto').focus({ preventScroll: true });
}

function collegaResoconto(corretti, sbagliati, daFare) {
  document.getElementById('nuova')?.addEventListener('click', () => {
    if (RIPASSO) {
      avviaRipasso();
      return;
    }
    dimenticaSessione();
    passaggio('fuori', () => {
      scegli();
      scorriAlPlayer();
      palco.querySelector('h2').focus({ preventScroll: true });
    });
  });
  document.getElementById('rifai')?.addEventListener('click', () => avvia(mescola(sbagliati)));
  document.getElementById('saltate')?.addEventListener('click', () => {
    // la sessione continua: quello che è già stato fatto resta nel conto
    saltate.clear();
    indice = coda.indexOf(daFare[0]);
    ripartita = Date.now();
    passaggio('dentro', () => {
      mostra();
      scorriAlPlayer();
    });
  });
  document.getElementById('codice').addEventListener('click', async () => {
    const etichetta = RIPASSO ? 'errori' : tutto ? 'tutti' : coda[0]._arg;
    const testo = `${CODICE}-${etichetta}-${corretti}/${coda.length}`;
    const nota = document.getElementById('nota-copia');
    try {
      await navigator.clipboard.writeText(testo);
      nota.textContent = `Copiato: ${testo}`;
    } catch (e) {
      nota.textContent = `Copialo da qui: ${testo}`;
    }
  });
}

function avviso(messaggio) {
  palco.innerHTML = `<div class="riepilogo"><h2>Un momento</h2><p class="sommario">${messaggio}</p>
    <div class="azioni-esercizio"><a class="btn btn-pieno" href="index.html">${RIPASSO ? 'Tutti gli esercizi' : 'Torna alla materia'}</a></div></div>`;
}

// ---------------------------------------------------------- ripasso
// ripasso.html?m=fisica&n=10      gli errori di una materia, o di tutte
// ripasso.html?m=fisica&u=3&n=10  domande d'esame su un'unità da rinforzare

const chiesto = new URLSearchParams(window.location.search);
const materiaRipasso = Object.hasOwn(NOMI, chiesto.get('m')) ? chiesto.get('m') : 'tutte';
const unitaRipasso = Number(chiesto.get('u')) || 0;
const quanteRipasso = Math.min(Math.max(Number(chiesto.get('n')) || 10, 1), 500);
let titoloRipasso = 'Ripasso degli errori';

// Chi ricarica o torna indietro ritrova il ripasso a metà, o il suo resoconto.
async function ripassoInterrotto() {
  if (performance.getEntriesByType('navigation')[0]?.type === 'navigate') return null;
  try {
    const { ids } = JSON.parse(sessionStorage.getItem(chiaveSessione()));
    banca = unitaRipasso ? await domandeDiUnita(materiaRipasso, unitaRipasso) : await domandeDa(ids);
    if (unitaRipasso) titoloRipasso = banca[0]?._argNome ?? titoloRipasso;
    return sessioneInterrotta();
  } catch (e) {
    return null;
  }
}

function scriviBriciola() {
  const qui = document.getElementById('briciola-ripasso');
  if (qui) qui.textContent = unitaRipasso ? titoloRipasso : NOMI[materiaRipasso] ?? 'Tutte le materie';
}

async function avviaRipasso() {
  let domande = [];
  try {
    if (unitaRipasso) {
      banca = banca.length ? banca : await domandeDiUnita(materiaRipasso, unitaRipasso);
      titoloRipasso = banca[0]?._argNome ?? titoloRipasso;
      const fatte = new Set(coda.map((e) => e.id));
      domande = mescola(banca).sort((a, b) => fatte.has(a.id) - fatte.has(b.id)).slice(0, quanteRipasso);
    } else {
      const scelte = daRipassare(materiaRipasso).chiavi.slice(0, quanteRipasso);
      domande = mescola(await domandeDa(scelte));
      // una domanda tolta dalla banca non si può più ripassare
      const trovate = new Set(domande.map((e) => e._chiave));
      const perse = scelte.filter((c) => !trovate.has(c));
      if (perse.length) togliDalRipasso(perse);
      banca = domande;
    }
  } catch (e) {
    avviso('Le domande non si caricano. Controlla la connessione e riprova.');
    return;
  }
  scriviBriciola();
  if (domande.length) avvia(domande);
  else avviso('Qui non c’è niente da ripassare. Gli errori che farai negli allenamenti e nelle prove arriveranno da soli.');
}

function continuaRipasso() {
  if (unitaRipasso) return 'Altre domande';
  return daRipassare(materiaRipasso).oggi ? 'Continua il ripasso' : '';
}

function notaRipasso() {
  if (unitaRipasso) return 'Le domande sbagliate finiscono nel ripasso degli errori.';
  const { chiavi, oggi, prossima } = daRipassare(materiaRipasso);
  if (!chiavi.length) return 'Non resta niente da ripassare: le hai sapute tutte tre volte.';
  if (oggi) return `Per oggi ne ${oggi === 1 ? 'resta una' : `restano ${oggi}`}. Una domanda esce dal ripasso dopo tre risposte giuste, in giorni diversi.`;
  return `Per oggi hai finito. ${chiavi.length === 1 ? 'La domanda che resta torna' : `Le ${chiavi.length} che restano tornano`} da ${quandoTorna(prossima)}: una domanda esce dopo tre risposte giuste, in giorni diversi.`;
}

function finisci() {
  // il resoconto riguarda solo le domande già affrontate
  coda = coda.filter((e) => esiti.has(e.id) || saltate.has(e.id));
  if (coda.length) {
    resoconto();
    return;
  }
  if (RIPASSO) {
    window.location.href = 'index.html';
    return;
  }
  dimenticaSessione();
  passaggio('fuori', () => {
    scegli();
    scorriAlPlayer();
    palco.querySelector('h2').focus({ preventScroll: true });
  });
}

(async () => {
  if (RIPASSO) {
    document.getElementById('finisci').addEventListener('click', finisci);
    const interrotto = await ripassoInterrotto();
    if (interrotto) {
      scriviBriciola();
      riprendi(interrotto);
    } else avviaRipasso();
    return;
  }
  try {
    const risposta = await fetch(`../dati/${MATERIA}.json`);
    if (!risposta.ok) throw new Error('dati non disponibili');
    dati = await risposta.json();
    materiaNome = dati.materia?.nome ?? materiaNome;
  } catch (e) {
    avviso('Gli esercizi non si caricano. Se hai aperto il file direttamente, avvia il sito da un server locale (per esempio <code>python3 -m http.server</code>).');
    return;
  }

  const parametri = new URLSearchParams(window.location.search);
  tutto = parametri.get('tutti') === '1';
  const argId = parametri.get('a');

  if (tutto) {
    banca = dati.argomenti.flatMap((a) =>
      a.esercizi.map((e) => ({ ...e, _arg: a.id, _argNome: a.nome, _livello: a.livello }))
    );
  } else if (argId) {
    const arg = dati.argomenti.find((a) => a.id === argId);
    if (!arg) {
      avviso(`L'argomento «${esc(argId)}» non esiste.`);
      return;
    }
    banca = arg.esercizi.map((e) => ({
      ...e,
      _arg: arg.id,
      _argNome: arg.nome,
      _livello: arg.livello
    }));
  } else {
    avviso('Manca l\'argomento. Scegli un argomento dalla pagina della materia.');
    return;
  }

  if (!banca.length) {
    avviso('Questo argomento non ha ancora esercizi.');
    return;
  }

  document.getElementById('finisci').addEventListener('click', finisci);
  // dalla scelta rapida si parte subito, a meno che ci sia una sessione a metà
  const quante = parametri.get('n');
  if (/^(\d+|tutte)$/.test(quante || '') && !sessioneInterrotta()) {
    const n = quante === 'tutte' ? banca.length : Math.max(1, Number(quante));
    avvia(tutto && parametri.get('deboli') === '1' ? piuUtili(n) : mescola(banca).slice(0, n));
    return;
  }
  passaggio('dentro', scegli);
})();

document.addEventListener('keydown', (ev) => {
  const bersaglio = ev.target;
  const inCampo = bersaglio && /^(input|textarea|select)$/i.test(bersaglio.tagName);

  if (!inCampo && fase === 'rispondi' && /^[1-5]$/.test(ev.key)) {
    const radios = palco.querySelectorAll('input[name="risposta"]');
    if (!radios.length) return;
    ev.preventDefault();
    const radio = radios[Number(ev.key) - 1];
    if (radio) radio.click();
    return;
  }

  // Invio dopo la correzione: vai avanti, tranne se il fuoco è già
  // sul pulsante o su un dettaglio da aprire.
  if (fase !== 'letto' || ev.key !== 'Enter') return;
  if (!bersaglio) return;
  if (/^(button|summary|a)$/i.test(bersaglio.tagName)) return;
  if (bersaglio.matches('[tabindex="-1"]')) {
    ev.preventDefault();
    avanti();
  }
});
