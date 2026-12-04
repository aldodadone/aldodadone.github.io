// Player degli esercizi: una domanda alla volta, correzione automatica,
// progresso salvato solo su questo dispositivo.
import {
  leggiProgresso,
  statoArgomento,
  registraEsito,
  normalizza,
  verificaNumero,
  numeroIt,
  esc
} from './comune.js';

const MATERIA = document.body.dataset.materia || 'matematica';
const CODICE = MATERIA.slice(0, 3).toUpperCase();
const LETTERE = ['A', 'B', 'C', 'D', 'E'];

const palco = document.getElementById('palco');
const briciolaArg = document.getElementById('briciola-arg');
const barra = document.getElementById('barra');
const puntiBox = document.getElementById('punti');
const contatore = document.getElementById('contatore');
const sessioneBox = document.getElementById('sessione');
const ridotto = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

let dati = null;
let coda = [];
let indice = 0;
let fase = 'rispondi';
let corrente = null;
let tutto = false;
let materiaNome = 'Esercizi';
const esiti = new Map();
const scelte = new Map();

function scorriAlPlayer() {
  const player = document.querySelector('.player');
  if (!player) return;
  const y = player.getBoundingClientRect().top + window.scrollY - 96;
  window.scrollTo({ top: Math.max(y, 0), behavior: ridotto ? 'auto' : 'smooth' });
}

function disegnaBarra() {
  const totale = coda.length;
  const corretti = Array.from(esiti.values()).filter(Boolean).length;
  const sbagliati = Array.from(esiti.values()).filter((v) => v === false).length;

  if (puntiBox) {
    puntiBox.innerHTML = coda
      .map((e, k) => {
        let classe = 'punto';
        if (esiti.has(e.id)) classe += esiti.get(e.id) ? ' ok' : ' no';
        else if (k === indice) classe += ' ora';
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
        <div><dt>Rimanenti</dt><dd>${Math.max(totale - esiti.size, 0)}</dd></div>
      </dl>
      <p class="nota">Il progresso resta su questo dispositivo. Niente account, niente tracciamenti.</p>
      <a href="../index.html">Torna alle materie</a>
    `;
  }
}

function areaRisposta(esercizio) {
  if (esercizio.tipo === 'scelta') {
    return `<fieldset class="opzioni-gruppo">
      <legend class="solo-lettori">Scegli una risposta</legend>
      ${esercizio.opzioni
        .map(
          (opzione, k) => `<label class="opzione">
            <input type="radio" name="risposta" value="${k}">
            <span class="tasto" aria-hidden="true">${LETTERE[k]}</span>
            <span>${esc(opzione)}</span>
          </label>`
        )
        .join('')}
    </fieldset>`;
  }
  if (esercizio.tipo === 'numero') {
    const negativo = Number(esercizio.risposta) < 0;
    return `<div class="risposta-num">
      <input name="risposta" type="text" inputmode="${negativo ? 'text' : 'decimal'}" autocomplete="off" spellcheck="false"
        placeholder="Scrivi il risultato" aria-labelledby="domanda">
      ${esercizio.unita ? `<span class="unita">${esc(esercizio.unita)}</span>` : ''}
    </div>
    <p class="risposta-aiuto">${negativo
      ? 'Scrivi anche il segno meno: qui il risultato è negativo. Per i decimali puoi usare la virgola o il punto.'
      : 'Se il risultato è un decimale puoi usare la virgola o il punto.'}</p>`;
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

  const meta = tutto
    ? `Tutti gli argomenti · ${esc(esercizio._argNome)}`
    : `${esc(materiaNome)} · ${esc(esercizio._argNome)} · ${esc(esercizio._livello)}`;
  if (briciolaArg) briciolaArg.textContent = tutto ? 'Tutti gli argomenti' : esercizio._argNome;

  palco.innerHTML = `<article class="esercizio">
    <p class="et-meta">${meta}</p>
    <p class="domanda" id="domanda" tabindex="-1">${esercizio.domanda}</p>
    <form class="rispondi" novalidate>
      <div class="area-risposta">${areaRisposta(esercizio)}</div>
      <div class="area-feedback"></div>
      <div class="azioni-esercizio">
        <button type="submit" class="btn btn-pieno" id="primario" disabled>Verifica</button>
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
  });
  form.addEventListener('submit', (ev) => {
    ev.preventDefault();
    if (fase === 'letto') avanti();
    else if (fase === 'rispondi') verifica();
  });

  disegnaBarra();

  if (!ridotto && window.matchMedia('(min-width: 900px)').matches) {
    const primo = form.querySelector('input[name="risposta"]');
    if (primo) primo.focus({ preventScroll: true });
  }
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
    const normalizzato = normalizza(dato);
    corretto =
      normalizzato !== '' &&
      (esercizio.risposte || []).some((r) => normalizza(r) === normalizzato);
    input.disabled = true;
  }

  esiti.set(esercizio.id, corretto);
  scelte.set(esercizio.id, dato);
  registraEsito(MATERIA, esercizio._arg, esercizio.id, corretto);

  const giusta = esercizio.tipo === 'scelta' ? esercizio.opzioni[esercizio.risposta] : esercizio.risposte?.[0];

  let html = `<div class="feedback${corretto ? '' : ' errore'}" tabindex="-1" role="status">`;
  html += `<b>${corretto ? '✓ Corretto' : '✗ Non ancora'}</b>`;
  if (!corretto) {
    const valoreGiusto =
      esercizio.tipo === 'numero'
        ? `${numeroIt(esercizio.risposta)}${esercizio.unita ? ` ${esercizio.unita}` : ''}`
        : giusta;
    html += `<p class="giusta-risposta">La risposta giusta è: <strong>${esc(valoreGiusto)}</strong>${
      dato ? ` — tu avevi scritto: ${esc(dato)}` : ''
    }</p>`;
  }
  if (esercizio.spiegazione) html += `<p>${esercizio.spiegazione}</p>`;
  if (esercizio.passaggi && esercizio.passaggi.length) {
    html += `<details><summary>I passaggi</summary><ol>${esercizio.passaggi
      .map((p) => `<li>${p}</li>`)
      .join('')}</ol></details>`;
  }
  html += '</div>';

  form.querySelector('.area-feedback').innerHTML = html;
  fase = 'letto';
  primario.textContent = indice === coda.length - 1 ? 'Vedi il riepilogo →' : 'Avanti →';
  primario.disabled = false;
  disegnaBarra();

  const feedback = form.querySelector('.feedback');
  if (feedback) feedback.focus({ preventScroll: false });
}

function avanti() {
  if (indice >= coda.length - 1) {
    riepilogo();
    return;
  }
  indice++;
  mostra();
  if (ridotto === false) scorriAlPlayer();
}

function riepilogo() {
  const totale = coda.length;
  const corretti = Array.from(esiti.values()).filter(Boolean).length;
  const sbagliati = coda.filter((e) => esiti.has(e.id) && esiti.get(e.id) === false);

  let html = `<div class="riepilogo">
    <h2>Sessione conclusa</h2>
    <p class="punteggio">${corretti} su ${totale}</p>
    <p class="sommario">${tutto ? 'Tutti gli argomenti' : esc(coda[0]?._argNome ?? '')} · progresso salvato su questo dispositivo.</p>`;

  if (sbagliati.length) {
    html += '<ul class="errori">';
    for (const e of sbagliati) {
      const dato = scelte.get(e.id) ?? '';
      const giusta = e.tipo === 'scelta' ? e.opzioni[e.risposta] : e.tipo === 'numero'
        ? `${numeroIt(e.risposta)}${e.unita ? ` ${e.unita}` : ''}`
        : e.risposte?.[0];
      html += `<li>
        <b>${esc(e.domanda)}</b>
        <p>La tua risposta: ${esc(dato || 'nessuna')}</p>
        <p class="tua">Risposta giusta: ${esc(giusta)}</p>
      </li>`;
    }
    html += '</ul>';
  } else {
    html += '<p class="avviso">Nessun errore: questa sessione è pulita. Puoi rifarla o passare a un altro argomento.</p>';
  }

  html += `<div class="azioni-esercizio">
    ${sbagliati.length ? '<button type="button" class="btn btn-pieno" id="rifai">Rifai solo gli errori</button>' : ''}
    <button type="button" class="btn btn-vuoto" id="ricomincia">Ricomincia</button>
    <button type="button" class="btn btn-vuoto" id="codice">Copia il codice dei risultati</button>
  </div>
  <p class="risposta-aiuto" id="nota-copia" hidden>Codice copiato: incollalo nella chat o mandalo ad Aldo.</p>
  <div class="azioni-esercizio">
    <a class="btn btn-vuoto" href="index.html">Torna alla materia</a>
    <a class="btn btn-vuoto" href="../index.html">Tutte le materie</a>
  </div>
</div>`;

  palco.innerHTML = html;
  document.querySelector('.player').scrollIntoView({ block: 'start' });
  barra.hidden = true;
  if (sessioneBox) {
    sessioneBox.innerHTML = `<h2>Risultato</h2><p class="nota">Il codice dei risultati si può copiare e incollare dove vuoi: non viene inviato da nessuna parte.</p>`;
  }
  collegaRiepilogo();
}

function collegaRiepilogo() {
  const rifai = document.getElementById('rifai');
  const ricomincia = document.getElementById('ricomincia');
  const codice = document.getElementById('codice');
  const notaCopia = document.getElementById('nota-copia');

  if (rifai) {
    rifai.addEventListener('click', () => {
      const errori = coda.filter((e) => esiti.has(e.id) && esiti.get(e.id) === false);
      esiti.clear();
      scelte.clear();
      coda = errori;
      indice = 0;
      mostra();
      scorriAlPlayer();
    });
  }

  if (ricomincia) {
    ricomincia.addEventListener('click', () => {
      esiti.clear();
      scelte.clear();
      indice = 0;
      mostra();
      scorriAlPlayer();
    });
  }

  if (codice) {
    codice.addEventListener('click', async () => {
      const corretti = Array.from(esiti.values()).filter(Boolean).length;
      const etichetta = tutto ? 'tutti' : (coda[0]?._arg ?? 'esercizi');
      const testo = `${CODICE}-${etichetta}-${corretti}/${coda.length}`;
      try {
        await navigator.clipboard.writeText(testo);
      } catch (e) {
        window.prompt('Copia il codice dei risultati', testo);
      }
      if (notaCopia) {
        notaCopia.textContent = `Codice copiato: ${testo}`;
        notaCopia.hidden = false;
      }
    });
  }
}

function avviso(messaggio) {
  palco.innerHTML = `<div class="riepilogo"><h2>Un momento</h2><p class="sommario">${messaggio}</p>
    <div class="azioni-esercizio"><a class="btn btn-pieno" href="index.html">Torna alla materia</a></div></div>`;
}

(async () => {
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
    coda = dati.argomenti.flatMap((a) =>
      a.esercizi.map((e) => ({ ...e, _arg: a.id, _argNome: a.nome, _livello: a.livello }))
    );
  } else if (argId) {
    const arg = dati.argomenti.find((a) => a.id === argId);
    if (!arg) {
      avviso(`L'argomento «${esc(argId)}» non esiste.`);
      return;
    }
    coda = arg.esercizi.map((e) => ({
      ...e,
      _arg: arg.id,
      _argNome: arg.nome,
      _livello: arg.livello
    }));
  } else {
    avviso('Manca l\'argomento. Scegli un argomento dalla pagina della materia.');
    return;
  }

  if (!coda.length) {
    avviso('Questo argomento non ha ancora esercizi.');
    return;
  }

  // riprendi dal primo esercizio non ancora fatto
  if (!tutto) {
    const progresso = leggiProgresso();
    const s = statoArgomento(progresso, MATERIA, coda[0]._arg, coda);
    const mappaEsiti = progresso?.[MATERIA]?.[coda[0]._arg]?.esiti ?? {};
    const primoNonFatto = coda.findIndex((e) => !(e.id in mappaEsiti));
    if (primoNonFatto > 0) indice = primoNonFatto;
    if (s.fatti === s.totale) {
      // argomento già completo: si ricomincia da capo, con un avviso
      const nota = document.getElementById('nota-ripresa');
      if (nota) {
        nota.textContent = `Hai già completato questo argomento (${s.corretti} su ${s.totale}). Se ricominci, gli esiti vengono sovrascritti.`;
        nota.hidden = false;
      }
    }
  }

  mostra();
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
