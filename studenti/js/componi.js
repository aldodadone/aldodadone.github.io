// Scelta rapida: che cosa fare, di quale materia e su quale argomento, con tre
// tendine e un pulsante. Ricorda l'ultima scelta su questo dispositivo.
import { esc } from './comune.js?v=202612251200';

const CHIAVE = 'aldodadone.scelta.v1';
const QUANTE = [
  ['10', '10 domande'],
  ['20', '20 domande'],
  ['30', '30 domande'],
  ['tutte', 'tutte le domande'],
  ['prova', 'una prova d’esame']
];
// materie della prova d'esame: due prove ciascuna
const PROVE = ['biologia', 'chimica', 'fisica'];

function riempi(campo, voci, valore) {
  campo.innerHTML = voci.map(([v, t]) => `<option value="${esc(v)}">${esc(t)}</option>`).join('');
  campo.value = voci.some(([v]) => v === valore) ? valore : voci[0][0];
}

export function componi(form, materie) {
  const { quante, materia, argomento } = form.elements;
  const legame = form.querySelector('[data-legame]');
  let ricordo = {};
  try {
    ricordo = JSON.parse(localStorage.getItem(CHIAVE)) || {};
  } catch (e) {
    /* nessun ricordo: si parte dai valori iniziali */
  }

  const aggiornaArgomenti = (valore) => {
    const prova = quante.value === 'prova';
    if (legame) legame.textContent = prova ? legame.dataset.prova : legame.dataset.legame;
    if (prova) {
      riempi(argomento, [['1', 'prima'], ['2', 'seconda']], valore);
      return;
    }
    const m = materie.find((x) => x.id === materia.value);
    riempi(argomento, [['tutti', 'tutti gli argomenti'], ['deboli', 'ciò che so meno'], ...m.argomenti.map((a) => [a.id, a.nome])], valore);
  };
  const aggiornaMaterie = (valore) => {
    const voci = materie.filter((m) => quante.value !== 'prova' || PROVE.includes(m.id)).map((m) => [m.id, m.nome]);
    riempi(materia, voci, valore);
  };

  riempi(quante, QUANTE, ricordo.quante);
  aggiornaMaterie(ricordo.materia);
  aggiornaArgomenti(ricordo.argomento);
  quante.addEventListener('change', () => {
    const prima = argomento.value;
    aggiornaMaterie(materia.value);
    aggiornaArgomenti(prima);
  });
  materia.addEventListener('change', () => {
    // le voci che valgono per ogni materia restano scelte
    aggiornaArgomenti(argomento.value);
  });

  form.addEventListener('submit', (ev) => {
    ev.preventDefault();
    try {
      localStorage.setItem(CHIAVE, JSON.stringify({ quante: quante.value, materia: materia.value, argomento: argomento.value }));
    } catch (e) {
      /* navigazione privata: la scelta vale solo adesso */
    }
    if (quante.value === 'prova') {
      window.location.href = `simulazione/prova.html?m=${materia.value}${argomento.value === '2' ? '-2' : ''}`;
      return;
    }
    const cartella = materie.find((m) => m.id === materia.value).cartella;
    const interi = { tutti: 'tutti=1', deboli: 'tutti=1&deboli=1' };
    const dove = interi[argomento.value] ?? `a=${encodeURIComponent(argomento.value)}`;
    window.location.href = `${cartella}/allenamento.html?${dove}&n=${quante.value}`;
  });
  form.hidden = false;
}
