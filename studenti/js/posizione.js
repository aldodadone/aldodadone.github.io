// I chip in testata dicono dove sei, uno sopra l'altro dal generale al
// particolare. Quelli con la freccia aprono una tendina per cambiare materia o
// argomento senza tornare indietro.
import './app.js?v=202612311600';
import { leggiProgresso, statoIndice, esc } from './comune.js?v=202612311600';

const riga = document.querySelector('.posizione');
const radice = riga?.dataset.radice ?? '';
const materiaQui = document.body.dataset.materia || '';
const parametri = new URLSearchParams(window.location.search);
const tuttiQui = parametri.get('tutti') === '1';
const argomentiQui = (parametri.get('a') || '').split(',');

function voce(href, testo, nota, qui) {
  return `<li><a href="${href}"${qui ? ' aria-current="true"' : ''}><span>${esc(testo)}</span>${nota ? `<small>${esc(nota)}</small>` : ''}</a></li>`;
}

function tendina(li, titolo, voci) {
  const testo = li.textContent.trim();
  li.innerHTML = `<details class="tendina"><summary>
      <span class="solo-lettori">${titolo}: </span><span class="nome">${esc(testo)}</span></summary>
    <div class="tendina-voci"><ul>${voci.join('')}</ul></div></details>`;
}

function chiudi(tranne) {
  riga.querySelectorAll('.tendina[open]').forEach((d) => {
    if (d !== tranne) d.open = false;
  });
}

(async () => {
  if (!riga) return;
  let materie;
  try {
    const risposta = await fetch(`${radice}dati/indice.json`);
    if (!risposta.ok) return;
    materie = (await risposta.json()).materie;
  } catch (e) {
    return; // restano i collegamenti semplici già scritti nella pagina
  }

  const perMateria = riga.querySelector('[data-tendina="materia"]');
  if (perMateria) {
    tendina(perMateria, 'Materia', [
      ...materie.map((m) => voce(`${radice}${m.cartella}/index.html`, m.nome, `${m.argomenti.length} argomenti`, m.id === materiaQui)),
      voce(`${radice}simulazione/index.html`, 'Prova finale', '50 minuti', perMateria.dataset.qui === 'prova'),
      voce(`${radice}simulazione/private.html`, 'Università private', '9 atenei', perMateria.dataset.qui === 'private')
    ]);
  }

  const perArgomento = riga.querySelector('[data-tendina="argomento"]');
  const materia = materie.find((m) => m.id === materiaQui);
  if (perArgomento && materia) {
    const progresso = leggiProgresso();
    const pagina = `${radice}${materia.cartella}/allenamento.html`;
    const attuale = tuttiQui ? 'Tutti gli argomenti' : argomentiQui.length > 1 ? `${argomentiQui.length} argomenti` : materia.argomenti.find((a) => a.id === argomentiQui[0])?.nome;
    if (attuale) perArgomento.textContent = attuale;
    tendina(perArgomento, 'Argomento', [
      voce(`${pagina}?tutti=1`, 'Tutti gli argomenti', '', tuttiQui),
      ...materia.argomenti.map((a) => {
        const s = statoIndice(progresso, materia.id, a.id, a.n);
        return voce(`${pagina}?a=${encodeURIComponent(a.id)}`, a.nome, s.fatti ? `${s.fatti} di ${s.totale}` : `${a.n} esercizi`, argomentiQui.includes(a.id));
      })
    ]);
  }

  riga.querySelectorAll('.tendina').forEach((d) => d.addEventListener('toggle', () => d.open && chiudi(d)));
  document.addEventListener('click', (ev) => {
    if (!ev.target.closest('.tendina')) chiudi();
  });
  document.addEventListener('keydown', (ev) => {
    if (ev.key !== 'Escape') return;
    const aperta = riga.querySelector('.tendina[open]');
    if (!aperta) return;
    aperta.open = false;
    aperta.querySelector('summary').focus();
  });
})();
