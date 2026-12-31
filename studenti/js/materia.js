// Pagina della materia: livello, progresso e stati.
// Legge solo l'indice: i dati completi si caricano nel player.
import { leggiProgresso } from './comune.js?v=202612311200';
import { filaDiChip, fraQuesti, leggiLivelli, livelliDi, livelloDi, quanteIn, ricordaLivelli } from './scelte.js?v=202612311200';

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

  let livelli = fraQuesti(leggiLivelli(), materia.argomenti);
  const progresso = leggiProgresso()[MATERIA] ?? {};

  // i conteggi riguardano solo i livelli scelti
  function disegna() {
    const totale = materia.argomenti.reduce((n, a) => n + quanteIn(a, livelli), 0);
    document.querySelector('.dati-materia').textContent = `${totale} esercizi · ${materia.argomenti.length} argomenti`;
    document.querySelectorAll('.argomento').forEach((riga) => {
      const arg = materia.argomenti.find((a) => a.id === riga.dataset.arg);
      if (!arg) return;
      const quante = quanteIn(arg, livelli);
      riga.parentElement.hidden = !quante;
      if (!quante) return;
      const fatti = Object.entries(progresso[arg.id]?.esiti ?? {}).filter(([id]) => livelli.includes(livelloDi(id)));
      const corretti = fatti.filter(([, giusto]) => giusto).length;
      const stato = riga.querySelector('.stato');
      stato.textContent = !fatti.length ? `${quante} esercizi` : fatti.length >= quante ? `${corretti} su ${quante} · fatto` : `${fatti.length} di ${quante}`;
      stato.classList.toggle('fatto', fatti.length >= quante);
      riga.querySelector('.barra span').style.width = `${Math.min(100, Math.round((fatti.length / quante) * 100))}%`;
    });
  }

  filaDiChip(document.getElementById('livelli'), 'livello', livelliDi(materia.argomenti), livelli, (scelti) => {
    livelli = scelti;
    ricordaLivelli(livelli);
    window.passaggio('riordina', disegna, [...document.querySelectorAll('#argomenti li')]);
  });
  disegna();
})();
