// Pagina iniziale della sezione: conteggi, «riprendi» e ricerca fra gli argomenti.
// Legge solo l'indice, pochi KB: i dati completi servono solo nel player.
import { componi } from './componi.js?v=202612250300';
import { leggiProgresso, statoIndice } from './comune.js?v=202612250300';

const INDICE = 'dati/indice.json';

function vociRicerca(materie) {
  const voci = [];
  for (const m of materie) {
    for (const a of m.argomenti) {
      voci.push({
        id: a.id,
        nome: a.nome,
        livello: a.livello,
        materia: m.nome,
        cartella: m.cartella,
        cerca: `${m.nome} ${a.nome} ${a.descr}`.toLowerCase()
      });
    }
  }
  return voci;
}

function mostraSuggerimenti(box, voci, query) {
  const q = query.trim().toLowerCase();
  if (q.length < 2) {
    box.hidden = true;
    box.innerHTML = '';
    return;
  }
  const trovate = voci
    .map((v) => ({ v, pos: v.nome.toLowerCase().indexOf(q) }))
    .filter((x) => x.pos !== -1 || x.v.cerca.includes(q))
    .sort((a, b) => {
      const pa = a.pos === -1 ? 99 : a.pos;
      const pb = b.pos === -1 ? 99 : b.pos;
      return pa - pb;
    })
    .slice(0, 6);

  if (!trovate.length) {
    box.innerHTML = '<li><p class="vuoto">Nessun argomento trovato. Prova con «derivate», «forze» o «onde».</p></li>';
    box.hidden = false;
    return;
  }

  box.innerHTML = trovate
    .map(({ v }) => {
      const link = `${v.cartella}/allenamento.html?a=${encodeURIComponent(v.id)}`;
      return `<li><a href="${link}"><span>${v.materia} · ${v.nome}</span><small>${v.livello}</small></a></li>`;
    })
    .join('');
  box.hidden = false;
}

(async () => {
  const cerca = document.getElementById('cerca');
  const box = document.getElementById('suggerimenti');

  let materie = [];
  try {
    const risposta = await fetch(INDICE);
    if (!risposta.ok) throw new Error('indice non disponibile');
    materie = (await risposta.json()).materie;
  } catch (e) {
    if (box) {
      box.innerHTML = '<li><p class="vuoto">Gli esercizi non si caricano. Ricarica la pagina o apri il sito da un server.</p></li>';
      box.hidden = false;
    }
    return;
  }

  const scelta = document.getElementById('componi');
  if (scelta) componi(scelta, materie);

  // conteggi sulle schede delle materie
  for (const m of materie) {
    const totale = m.argomenti.reduce((n, a) => n + a.n, 0);
    document.querySelectorAll(`[data-conta="${m.id}"]`).forEach((el) => {
      el.textContent = `${totale} esercizi · ${m.argomenti.length} argomenti`;
    });
  }

  // riprendi: l'argomento aggiornato di recente e non ancora finito
  const progresso = leggiProgresso();
  let ultimo = null;
  for (const m of materie) {
    for (const a of m.argomenti) {
      const s = statoIndice(progresso, m.id, a.id, a.n);
      if (s.fatti > 0 && s.fatti < s.totale) {
        if (!ultimo || s.aggiornato > ultimo.stato.aggiornato) {
          ultimo = { arg: a, stato: s, materia: m };
        }
      }
    }
  }
  const riprendiBlocco = document.getElementById('blocco-riprendi');
  if (ultimo && riprendiBlocco) {
    document.getElementById('riprendi').href =
      `${ultimo.materia.cartella}/allenamento.html?a=${encodeURIComponent(ultimo.arg.id)}`;
    document.getElementById('riprendi-titolo').textContent =
      `${ultimo.materia.nome} · ${ultimo.arg.nome}`;
    document.getElementById('riprendi-stato').textContent =
      `${ultimo.stato.fatti} di ${ultimo.stato.totale} esercizi fatti · ${ultimo.stato.corretti} corretti`;
    riprendiBlocco.hidden = false;
  }

  // ricerca
  if (cerca && box) {
    const voci = vociRicerca(materie);
    cerca.addEventListener('input', () => mostraSuggerimenti(box, voci, cerca.value));
    cerca.addEventListener('keydown', (ev) => {
      if (ev.key === 'Enter') {
        ev.preventDefault();
        const primo = box.querySelector('a');
        if (primo && !box.hidden) location.href = primo.getAttribute('href');
      }
      if (ev.key === 'Escape') {
        box.hidden = true;
        cerca.value = '';
      }
    });
  }
})();
