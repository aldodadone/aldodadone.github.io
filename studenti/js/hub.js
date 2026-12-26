// Pagina iniziale della sezione: scelta rapida, conteggi e «riprendi».
// Legge solo l'indice, pochi KB: i dati completi servono solo nel player.
import { componi } from './componi.js?v=202612260100';
import { daRipassare } from './ripasso.js?v=202612260100';
import { leggiProgresso, statoIndice } from './comune.js?v=202612260100';

const INDICE = 'dati/indice.json';

// il riquadro del ripasso c'è solo quando serve
const { oggi } = daRipassare();
const ripassa = document.getElementById('ripassa');
if (ripassa && oggi) {
  document.getElementById('ripassa-quanti').textContent = oggi === 1 ? 'Un errore' : `${oggi} errori`;
  ripassa.href = `ripasso.html?m=tutte&n=${Math.min(oggi, 10)}`;
  ripassa.hidden = false;
}

(async () => {
  let materie = [];
  try {
    const risposta = await fetch(INDICE);
    if (!risposta.ok) throw new Error('indice non disponibile');
    materie = (await risposta.json()).materie;
  } catch (e) {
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
})();
