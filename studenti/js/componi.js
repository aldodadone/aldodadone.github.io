// Scelta rapida: che cosa fare, di quale materia, su quale argomento e con
// quante domande. Ricorda l'ultima scelta su questo dispositivo.
import { esc } from './comune.js?v=202612252200';
import { DOMANDE_ESAME, PROVE, leggiQuante, minutiPer } from './prove.js?v=202612252200';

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
  let ricordo = {};
  try {
    ricordo = JSON.parse(localStorage.getItem(CHIAVE)) || {};
  } catch (e) {
    /* nessun ricordo: si parte dai valori iniziali */
  }
  // allenamento e prova hanno ciascuno il proprio numero
  const numeri = { allenamento: '10', prova: String(DOMANDE_ESAME), ...ricordo.numeri };

  const massimo = () => {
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
    nota.textContent = `Puoi scegliere da 1 a ${tetto} domande.${
      cosa.value === 'prova' ? ` ${n ? `Avrai ${minutiPer(n)} ${minutiPer(n) === 1 ? 'minuto' : 'minuti'}: a` : 'A'}ll’esame sono ${DOMANDE_ESAME} in ${minutiPer(DOMANDE_ESAME)}.` : ''
    }`;
  };

  const aggiornaArgomenti = (valore) => {
    parteArgomento.hidden = cosa.value === 'prova';
    const m = materie.find((x) => x.id === materia.value);
    riempi(argomento, [['tutti', 'tutti gli argomenti'], ['deboli', 'ciò che so meno'], ...m.argomenti.map((a) => [a.id, a.nome])], valore);
    scriviNota();
  };
  const aggiornaMaterie = (valore) => {
    riempi(materia, materie.filter((m) => cosa.value !== 'prova' || PROVE[m.id]).map((m) => [m.id, m.nome]), valore);
  };

  riempi(cosa, COSA, ricordo.cosa);
  quante.value = numeri[cosa.value];
  aggiornaMaterie(ricordo.materia);
  aggiornaArgomenti(ricordo.argomento);

  // le parole che restano scivolano al loro nuovo posto invece di saltare
  const riordina = (cambia) => window.passaggio('riordina', cambia, [
    ...form.querySelectorAll('.campo,.insieme'), nota, form.querySelector('.btn'),
    ...document.querySelectorAll('main>section:not(:first-of-type)')
  ].filter((el) => el.getClientRects().length));

  cosa.addEventListener('change', () => riordina(() => {
    quante.value = numeri[cosa.value];
    aggiornaMaterie(materia.value);
    aggiornaArgomenti(argomento.value);
  }));
  // le voci che valgono per ogni materia restano scelte
  materia.addEventListener('change', () => riordina(() => aggiornaArgomenti(argomento.value)));
  argomento.addEventListener('change', () => riordina(scriviNota));
  quante.addEventListener('focus', () => quante.select());
  quante.addEventListener('input', () => {
    numeri[cosa.value] = quante.value;
    scriviNota();
  });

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
    try {
      localStorage.setItem(CHIAVE, JSON.stringify({ cosa: cosa.value, materia: materia.value, argomento: argomento.value, numeri }));
    } catch (e) {
      /* navigazione privata: la scelta vale solo adesso */
    }
    // le parole scelte diventano i chip in alto della pagina che si apre
    window.passaggio.porta(cosa.value === 'prova' ? { 3: materia } : { 2: materia, 3: argomento });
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
