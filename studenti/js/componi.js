// Scelta rapida: che cosa fare, di quale materia, su quale argomento e con
// quante domande. Ricorda l'ultima scelta su questo dispositivo.
import { esc } from './comune.js?v=202612270130';
import { daRipassare, materieDaRipassare, quandoTorna } from './ripasso.js?v=202612270130';
import { DOMANDE_ESAME, PROVE, leggiQuante, minutiPer } from './prove.js?v=202612270130';

const CHIAVE = 'aldodadone.scelta.v2';
const COSA = [
  ['allenamento', 'un allenamento'],
  ['prova', 'una prova d’esame']
];

function riempi(campo, voci, valore) {
  campo.innerHTML = voci.map(([v, t]) => `<option value="${esc(v)}">${esc(t)}</option>`).join('');
  campo.value = voci.some(([v]) => v === valore) ? valore : voci[0][0];
}

export function componi(form, materie) {
  const { cosa, materia, argomento, quante } = form.elements;
  const parteArgomento = form.querySelector('[data-argomento]');
  const nota = form.querySelector('#quante-nota');
  const errori = materieDaRipassare();
  let ricordo = {};
  try {
    ricordo = JSON.parse(localStorage.getItem(CHIAVE)) || {};
  } catch (e) {
    /* nessun ricordo: si parte dai valori iniziali */
  }
  // allenamento e prova hanno ciascuno il proprio numero
  const numeri = { allenamento: '10', prova: String(DOMANDE_ESAME), ...ricordo.numeri };
  // nel ripasso il numero segue gli errori che ci sono
  const proponi = () => (cosa.value === 'ripasso' ? String(Math.min(massimo(), 10)) : numeri[cosa.value]);

  const massimo = () => {
    if (cosa.value === 'ripasso') return daRipassare(materia.value).chiavi.length;
    if (cosa.value === 'prova') return PROVE[materia.value].totale;
    const { argomenti } = materie.find((m) => m.id === materia.value);
    const somma = (voci) => voci.reduce((n, a) => n + a.n, 0);
    if (argomento.value === 'tutti') return somma(argomenti);
    // «ciò che so meno» pesca da tre argomenti
    if (argomento.value === 'deboli') return somma([...argomenti].sort((a, b) => a.n - b.n).slice(0, 3));
    return argomenti.find((a) => a.id === argomento.value).n;
  };

  const scriviNota = () => {
    const tetto = massimo();
    const n = leggiQuante(quante.value, tetto);
    quante.removeAttribute('aria-invalid');
    nota.classList.remove('errore');
    if (cosa.value === 'ripasso') {
      const { chiavi, oggi, prossima } = daRipassare(materia.value);
      nota.textContent = oggi
        ? `${oggi === 1 ? 'Ce n’è una' : `Ce ne sono ${oggi}`} da ripassare oggi${chiavi.length > oggi ? ` e ${chiavi.length - oggi} nei prossimi giorni` : ''}.`
        : `Per oggi hai finito: ${chiavi.length === 1 ? 'la prossima torna' : 'le prossime tornano'} da ${quandoTorna(prossima)}. Puoi comunque anticiparle.`;
      return;
    }
    nota.textContent = `Puoi scegliere da 1 a ${tetto} domande.${
      cosa.value === 'prova' ? ` ${n ? `Avrai ${minutiPer(n)} ${minutiPer(n) === 1 ? 'minuto' : 'minuti'}: a` : 'A'}ll’esame sono ${DOMANDE_ESAME} in ${minutiPer(DOMANDE_ESAME)}.` : ''
    }`;
  };

  const aggiornaArgomenti = (valore) => {
    parteArgomento.hidden = cosa.value !== 'allenamento';
    if (parteArgomento.hidden) {
      scriviNota();
      return;
    }
    const m = materie.find((x) => x.id === materia.value);
    riempi(argomento, [['tutti', 'tutti gli argomenti'], ['deboli', 'ciò che so meno'], ...m.argomenti.map((a) => [a.id, a.nome])], valore);
    scriviNota();
  };
  const aggiornaMaterie = (valore) => {
    if (cosa.value === 'ripasso') {
      riempi(materia, [...(errori.length > 1 ? [['tutte', 'tutte le materie']] : []), ...errori.map((m) => [m.id, m.nome])], valore);
      return;
    }
    riempi(materia, materie.filter((m) => cosa.value !== 'prova' || PROVE[m.id]).map((m) => [m.id, m.nome]), valore);
  };

  riempi(cosa, errori.length ? [...COSA, ['ripasso', 'un ripasso degli errori']] : COSA, ricordo.cosa);
  aggiornaMaterie(ricordo.materia);
  quante.value = proponi();
  aggiornaArgomenti(ricordo.argomento);

  // le parole che restano scivolano al loro nuovo posto invece di saltare
  const riordina = (cambia) => window.passaggio('riordina', cambia, [
    ...form.querySelectorAll('.campo,.insieme'), nota, form.querySelector('.btn'),
    ...document.querySelectorAll('main>section:not(:first-of-type)')
  ].filter((el) => el.getClientRects().length));

  cosa.addEventListener('change', () => riordina(() => {
    aggiornaMaterie(cosa.value === 'ripasso' ? 'tutte' : materia.value);
    quante.value = proponi();
    aggiornaArgomenti(argomento.value || ricordo.argomento);
  }));
  // le voci che valgono per ogni materia restano scelte
  materia.addEventListener('change', () => riordina(() => {
    if (cosa.value === 'ripasso') quante.value = proponi();
    aggiornaArgomenti(argomento.value);
  }));
  argomento.addEventListener('change', () => riordina(scriviNota));
  quante.addEventListener('focus', () => quante.select());
  quante.addEventListener('input', () => {
    if (cosa.value !== 'ripasso') numeri[cosa.value] = quante.value;
    scriviNota();
  });

  const ricorda = () => {
    try {
      localStorage.setItem(CHIAVE, JSON.stringify({ cosa: cosa.value, materia: materia.value, argomento: argomento.value || ricordo.argomento, numeri }));
    } catch (e) {
      /* navigazione privata: la scelta vale solo adesso */
    }
  };
  // la scelta resta anche se si va altrove prima di cominciare
  window.addEventListener('pagehide', ricorda);
  document.addEventListener('visibilitychange', () => document.hidden && ricorda());

  form.addEventListener('submit', (ev) => {
    ev.preventDefault();
    const n = leggiQuante(quante.value, massimo());
    if (!n) {
      quante.setAttribute('aria-invalid', 'true');
      nota.classList.add('errore');
      nota.textContent = `Scrivi un numero da 1 a ${massimo()}.`;
      quante.focus();
      return;
    }
    ricorda();
    // le parole scelte diventano i chip in alto della pagina che si apre
    window.passaggio.porta(cosa.value !== 'allenamento' ? { 3: materia } : { 2: materia, 3: argomento });
    if (cosa.value === 'ripasso') {
      window.location.href = `ripasso.html?m=${materia.value}&n=${n}`;
      return;
    }
    if (cosa.value === 'prova') {
      window.location.href = `simulazione/prova.html?m=${materia.value}&n=${n}`;
      return;
    }
    const cartella = materie.find((m) => m.id === materia.value).cartella;
    const interi = { tutti: 'tutti=1', deboli: 'tutti=1&deboli=1' };
    const dove = interi[argomento.value] ?? `a=${encodeURIComponent(argomento.value)}`;
    window.location.href = `${cartella}/allenamento.html?${dove}&n=${n}`;
  });
  form.hidden = false;
}
