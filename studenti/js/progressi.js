// La pagina dei progressi: errori da ripassare, prove, allenamenti e gli
// strumenti per tenerli al sicuro. Legge solo quello che sta sul dispositivo.
import { esc, leggiProgresso, statoIndice } from './comune.js?v=202612260100';
import { cifra, confronto, deboli, disegna, leggiStoria } from './andamento.js?v=202612260100';
import { daRipassare, NOMI, quandoTorna } from './ripasso.js?v=202612260100';
import { PRIVATE } from './private.js?v=202612260100';
import { PROVE } from './prove.js?v=202612260100';
import { apriFile, salvaFile } from './trasferisci.js?v=202612260100';
import { installa, quandoCambia, scaricaTutte, senzaRete, siPuoInstallare, tutteScaricate } from './app.js?v=202612260100';

const { passaggio } = window;
const trova = (id) => document.getElementById(id);
const SOGLIA = 18;

function ripasso() {
  const { chiavi, oggi, prossima } = daRipassare();
  if (!chiavi.length) return '';
  const n = Math.min(oggi || chiavi.length, 10);
  return `<a class="riprendi" href="ripasso.html?m=tutte&amp;n=${n}"><span><b>${chiavi.length === 1 ? 'Un errore' : `${chiavi.length} errori`}</b>
    <span>${oggi ? `${oggi === chiavi.length ? 'Da' : `${oggi} da`} ripassare oggi` : `Per oggi hai finito, si riparte ${prossima ? `da ${quandoTorna(prossima)}` : 'presto'}`}. Una domanda esce dopo tre risposte giuste, in giorni diversi.</span></span>
    <span class="vai">Ripassa</span></a>`;
}

async function unitaDi(materia) {
  try {
    const risposta = await fetch(`dati/simulazione/${materia}.json`);
    return (await risposta.json()).unita ?? [];
  } catch (e) {
    return [];
  }
}

async function prove() {
  const storia = Object.entries(leggiStoria()).filter(([, p]) => p.length);
  if (!storia.length) return '';
  const schede = await Promise.all(
    storia
      .sort(([, a], [, b]) => b.at(-1).il - a.at(-1).il)
      .map(async ([id, fatte]) => {
        const filtro = Object.hasOwn(PROVE, id);
        const privata = PRIVATE.find((t) => t.id === id);
        if (!filtro && !privata) return '';
        const ultima = fatte.at(-1);
        const daFare = filtro ? deboli(fatte, await unitaDi(id)) : [];
        return `<li class="and-scheda"><h3>${esc(filtro ? NOMI[id] : `${privata.ateneo} · ${privata.corso}`)}</h3>
          <p class="and-voto"><b>${cifra(ultima.voto)}</b> su ${cifra(ultima.su)}<small>${fatte.length === 1 ? 'una prova' : `${fatte.length} prove`}</small></p>
          ${fatte.length > 1 ? `${disegna(fatte, filtro ? SOGLIA : privata.soglia)}<p class="and-nota">${confronto(fatte)}</p>` : ''}
          ${daFare.length ? `<p class="and-nota"><b>Da rinforzare</b></p><ul class="rinforza">${daFare
            .map((u) => `<li><a href="ripasso.html?m=${id}&amp;u=${u.id}&amp;n=10">${esc(u.titolo)} <small>${u.giuste} su ${u.viste}</small></a></li>`)
            .join('')}</ul>` : ''}</li>`;
      })
  );
  return `<ul class="and-schede">${schede.join('')}</ul>`;
}

async function allenamenti() {
  const progresso = leggiProgresso();
  let materie;
  try {
    materie = (await (await fetch('dati/indice.json')).json()).materie;
  } catch (e) {
    return '';
  }
  const righe = materie
    .map((m) => {
      const stati = m.argomenti.map((a) => statoIndice(progresso, m.id, a.id, a.n));
      return { m, fatti: stati.reduce((n, s) => n + s.fatti, 0), giusti: stati.reduce((n, s) => n + s.corretti, 0) };
    })
    .filter((r) => r.fatti);
  if (!righe.length) return '';
  return `<ul class="res-argomenti">${righe
    .map(
      ({ m, fatti, giusti }) => `<li><a href="${m.cartella}/index.html">${esc(m.nome)}</a><b>${giusti} giuste su ${fatti}</b>
        <span class="res-barra" aria-hidden="true"><i style="width:${((giusti / fatti) * 100).toFixed(1)}%"></i></span></li>`
    )
    .join('')}</ul>`;
}

async function disegnaTutto() {
  const [a, b, c] = await Promise.all([ripasso(), prove(), allenamenti()]);
  return () => {
    [['p-ripasso', a], ['p-prove', b], ['p-allenamenti', c]].forEach(([id, html]) => {
      trova(id).innerHTML = html;
      trova(id).parentElement.hidden = !html;
    });
    trova('p-niente').hidden = !!(a || b || c);
  };
}

function strumenti() {
  const nota = trova('nota-strumenti');
  const metti = trova('metti-app');
  const scarica = trova('scarica');
  const file = trova('file-progressi');
  const dillo = (t) => { nota.textContent = t; };

  const aggiornaInstalla = () => { metti.hidden = !siPuoInstallare(); };
  quandoCambia(aggiornaInstalla);
  aggiornaInstalla();
  metti.addEventListener('click', async () => dillo(await installa()));

  trova('salva').addEventListener('click', async () => dillo(await salvaFile()));
  trova('riapri').addEventListener('click', () => file.click());
  file.addEventListener('change', async () => {
    const [scelto] = file.files;
    file.value = '';
    if (!scelto) return;
    const problema = await apriFile(scelto);
    if (problema) {
      dillo(problema);
      return;
    }
    const cambia = await disegnaTutto();
    passaggio('riordina', cambia);
    dillo('Fatto: i progressi del file si sono uniti a quelli che avevi qui.');
  });

  if (!senzaRete || !window.caches) return;
  tutteScaricate().then((ci) => {
    scarica.hidden = ci;
    if (ci) dillo('Tutte le domande sono già qui, anche senza rete.');
  }).catch(() => { /* il browser non lo permette: niente pulsante */ });
  scarica.addEventListener('click', async () => {
    scarica.disabled = true;
    try {
      await scaricaTutte((p) => { scarica.textContent = `Scarico… ${p}%`; });
      scarica.hidden = true;
      dillo('Fatto: ora le domande si aprono tutte anche senza rete.');
    } catch (e) {
      scarica.disabled = false;
      scarica.textContent = 'Scarica tutte le domande';
      dillo('Il download si è fermato. Controlla la connessione e riprova: riparte da dove era.');
    }
  });
}

strumenti();
disegnaTutto().then((cambia) => {
  cambia();
  document.querySelector('main').removeAttribute('aria-busy');
});
