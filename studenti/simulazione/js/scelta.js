// Pagina della prova finale: il numero di domande vale per tutte le materie.
import { DOMANDE_ESAME, PROVE, leggiQuante, minutiPer } from '../../js/prove.js?v=202612251345';

const form = document.getElementById('quante-prova');
const { quante } = form.elements;
const nota = document.getElementById('quante-nota');
const legami = document.querySelectorAll('a[data-prova]');
const massimo = Math.min(...Object.values(PROVE).map((p) => p.totale));

function aggiorna() {
  const n = leggiQuante(quante.value, massimo);
  if (n) quante.removeAttribute('aria-invalid');
  else quante.setAttribute('aria-invalid', 'true');
  nota.classList.toggle('errore', !n);
  nota.textContent = n
    ? `Avrai ${minutiPer(n)} ${minutiPer(n) === 1 ? 'minuto' : 'minuti'}. Puoi scegliere da 1 a ${massimo} domande: all’esame sono ${DOMANDE_ESAME}.`
    : `Scrivi un numero da 1 a ${massimo}. All’esame sono ${DOMANDE_ESAME}.`;
  legami.forEach((a) => {
    a.href = `prova.html?m=${a.dataset.prova}&n=${n || DOMANDE_ESAME}`;
    a.querySelector('.conta').textContent = `${n || DOMANDE_ESAME} ${n === 1 ? 'domanda' : 'domande'} su ${PROVE[a.dataset.prova].totale}, ogni volta diverse`;
  });
}

quante.addEventListener('focus', () => quante.select());
quante.addEventListener('input', aggiorna);
form.addEventListener('submit', (ev) => {
  ev.preventDefault();
  quante.blur();
});
// tornando indietro il browser rimette il numero di prima
window.addEventListener('pageshow', aggiorna);
form.hidden = false;
