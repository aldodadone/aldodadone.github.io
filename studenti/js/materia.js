// Pagina della materia: riempie progresso e stati, filtra per livello.
import { leggiProgresso, statoArgomento } from './comune.js';

const MATERIA = document.body.dataset.materia || 'matematica';

(async () => {
  let dati;
  try {
    const risposta = await fetch(`../dati/${MATERIA}.json`);
    if (!risposta.ok) throw new Error('dati non disponibili');
    dati = await risposta.json();
  } catch (e) {
    const avviso = document.getElementById('avviso-dati');
    if (avviso) avviso.hidden = false;
    return;
  }

  // conteggi della materia, così non restano indietro quando la banca cresce
  const conteggi = document.querySelector('.dati-materia');
  if (conteggi) {
    const totale = dati.argomenti.reduce((n, a) => n + a.esercizi.length, 0);
    conteggi.textContent = `${totale} esercizi · ${dati.argomenti.length} argomenti`;
  }

  const progresso = leggiProgresso();

  document.querySelectorAll('.argomento').forEach((riga) => {
    const id = riga.dataset.arg;
    const arg = dati.argomenti.find((a) => a.id === id);
    if (!arg) return;
    const s = statoArgomento(progresso, dati.materia.id, id, arg.esercizi);
    const stato = riga.querySelector('.stato');
    const barra = riga.querySelector('.barra span');

    if (stato) {
      stato.textContent = s.fatti === 0
        ? `${s.totale} esercizi`
        : s.fatti === s.totale
          ? `${s.corretti} su ${s.totale} · fatto`
          : `${s.fatti} di ${s.totale}`;
      stato.classList.toggle('fatto', s.fatti === s.totale);
    }
    if (barra) barra.style.width = `${Math.round((s.fatti / s.totale) * 100)}%`;
  });

  // filtri per livello
  const filtri = Array.from(document.querySelectorAll('.filtro'));
  filtri.forEach((filtro) => {
    filtro.addEventListener('click', () => {
      const valore = filtro.dataset.filtro;
      filtri.forEach((f) => f.setAttribute('aria-pressed', String(f === filtro)));
      let visibili = 0;
      document.querySelectorAll('#argomenti li').forEach((li) => {
        li.hidden = valore !== 'tutti' && li.dataset.livello !== valore;
        if (!li.hidden) visibili++;
      });
      const vuoto = document.getElementById('senza-livello');
      if (vuoto) vuoto.hidden = visibili > 0;
    });
  });
})();
