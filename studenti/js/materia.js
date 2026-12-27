// Pagina della materia: riempie progresso e stati, filtra per livello.
// Legge solo l'indice: i dati completi si caricano nel player.
import { leggiProgresso, statoIndice } from './comune.js?v=202612270130';

const MATERIA = document.body.dataset.materia || 'matematica';

(async () => {
  let materia;
  try {
    const risposta = await fetch('../dati/indice.json');
    if (!risposta.ok) throw new Error('indice non disponibile');
    materia = (await risposta.json()).materie.find((m) => m.id === MATERIA);
    if (!materia) throw new Error('materia non trovata');
  } catch (e) {
    const avviso = document.getElementById('avviso-dati');
    if (avviso) avviso.hidden = false;
    return;
  }

  // conteggi della materia, così non restano indietro quando la banca cresce
  const conteggi = document.querySelector('.dati-materia');
  if (conteggi) {
    const totale = materia.argomenti.reduce((n, a) => n + a.n, 0);
    conteggi.textContent = `${totale} esercizi · ${materia.argomenti.length} argomenti`;
  }

  const progresso = leggiProgresso();

  document.querySelectorAll('.argomento').forEach((riga) => {
    const id = riga.dataset.arg;
    const arg = materia.argomenti.find((a) => a.id === id);
    if (!arg) return;
    const s = statoIndice(progresso, MATERIA, id, arg.n);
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
  const { Memoria } = window;
  filtri.forEach((filtro) => {
    filtro.addEventListener('click', () => {
      const valore = filtro.dataset.filtro;
      Memoria.ricorda('livello', valore);
      filtri.forEach((f) => f.setAttribute('aria-pressed', String(f === filtro)));
      const righe = Array.from(document.querySelectorAll('#argomenti li'));
      window.passaggio('riordina', () => {
        let visibili = 0;
        righe.forEach((li) => {
          li.hidden = valore !== 'tutti' && li.dataset.livello !== valore;
          if (!li.hidden) visibili++;
        });
        const vuoto = document.getElementById('senza-livello');
        if (vuoto) vuoto.hidden = visibili > 0;
      }, righe);
    });
  });
  const era = Memoria.leggi('livello');
  if (era && era !== 'tutti') filtri.find((f) => f.dataset.filtro === era)?.click();
})();
