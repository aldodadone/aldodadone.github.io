// Pagina iniziale della sezione: conteggi, "riprendi" e ricerca fra gli argomenti.
import { leggiProgresso, statoArgomento } from './comune.js';

// Le materie già pubblicate. Per aggiungerne una basta una voce qui.
const MATERIE = [
  { id: 'matematica', cartella: 'matematica', dati: 'dati/matematica.json' },
  { id: 'fisica', cartella: 'fisica', dati: 'dati/fisica.json' },
  { id: 'chimica', cartella: 'chimica', dati: 'dati/chimica.json' },
  { id: 'biologia', cartella: 'biologia', dati: 'dati/biologia.json' }
];

async function caricaMateria(voce) {
  const risposta = await fetch(voce.dati);
  if (!risposta.ok) throw new Error(voce.id);
  return { ...voce, dati: await risposta.json() };
}

function vociRicerca(materie) {
  const voci = [];
  for (const m of materie) {
    for (const a of m.dati.argomenti) {
      const testi = a.esercizi.map((e) => e.domanda).join(' ');
      voci.push({
        id: a.id,
        nome: a.nome,
        livello: a.livello,
        materia: m.dati.materia.nome,
        cartella: m.cartella,
        cerca: `${m.dati.materia.nome} ${a.nome} ${a.descr} ${testi}`.toLowerCase()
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
  const riprendiBlocco = document.getElementById('blocco-riprendi');

  const esiti = await Promise.allSettled(MATERIE.map(caricaMateria));
  const materie = esiti.filter((r) => r.status === 'fulfilled').map((r) => r.value);

  if (!materie.length) {
    if (box) {
      box.innerHTML = '<li><p class="vuoto">Gli esercizi non si caricano. Ricarica la pagina o apri il file da un server locale.</p></li>';
      box.hidden = false;
    }
    return;
  }

  // conteggi sulle schede delle materie
  for (const m of materie) {
    const totale = m.dati.argomenti.reduce((n, a) => n + a.esercizi.length, 0);
    document.querySelectorAll(`[data-conta="${m.id}"]`).forEach((el) => {
      el.textContent = `${totale} esercizi · ${m.dati.argomenti.length} argomenti`;
    });
  }

  // riprendi: l'argomento aggiornato di recente e non ancora finito
  const progresso = leggiProgresso();
  let ultimo = null;
  for (const m of materie) {
    for (const a of m.dati.argomenti) {
      const s = statoArgomento(progresso, m.dati.materia.id, a.id, a.esercizi);
      if (s.fatti > 0 && s.fatti < s.totale) {
        if (!ultimo || s.aggiornato > ultimo.stato.aggiornato) {
          ultimo = { arg: a, stato: s, materia: m };
        }
      }
    }
  }
  if (ultimo && riprendiBlocco) {
    document.getElementById('riprendi').href =
      `${ultimo.materia.cartella}/allenamento.html?a=${encodeURIComponent(ultimo.arg.id)}`;
    document.getElementById('riprendi-titolo').textContent =
      `${ultimo.materia.dati.materia.nome} · ${ultimo.arg.nome}`;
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
