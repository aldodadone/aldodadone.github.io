// Scelta rapida: che cosa fare, di quale materia, a che livello, su quali argomenti e con
// quante domande. Ricorda l'ultima scelta su questo dispositivo.
import { esc } from './comune.js?v=202612311800';
import {
  filaDiChip, fraQuesti, leggiDifficolta, leggiLivelli, livelliDi, nomeArgomenti, nomeLivelli, quanteIn, ricordaDifficolta, ricordaLivelli, spiegaDifficolta
} from './scelte.js?v=202612311800';
import { daRipassare, materieDaRipassare, quandoTorna } from './ripasso.js?v=202612311800';
import { DOMANDE_ESAME, PROVE, leggiQuante, minutiPer } from './prove.js?v=202612311800';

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
  const { cosa, difficolta, materia, quante } = form.elements;
  const parteAllenamento = form.querySelectorAll('[data-allenamento]');
  const bottoni = [...form.querySelectorAll('.apri')];
  const riquadro = (b) => form.querySelector(`#${b.getAttribute('aria-controls')}`);
  const bottone = (nome) => bottoni.find((b) => b.dataset.apre === nome);
  const nota = form.querySelector('#quante-nota');
  const errori = materieDaRipassare();
  let ricordo = {};
  try {
    ricordo = JSON.parse(localStorage.getItem(CHIAVE)) || {};
  } catch (e) {
    /* nessun ricordo: si parte dai valori iniziali */
  }
  let livelli = leggiLivelli();
  // «tutti», «deboli» o gli argomenti, anche più di uno: una scelta per materia
  const scelte = ricordo.argomenti ?? (ricordo.argomento ? { [ricordo.materia]: [ricordo.argomento] } : {});
  const argomentiDi = () => materie.find((m) => m.id === materia.value).argomenti;
  const scelti = () => {
    const ci = argomentiDi();
    const buoni = (scelte[materia.value] ?? []).filter((x) => x === 'deboli' || ci.some((a) => a.id === x));
    return buoni.length ? buoni : ['tutti'];
  };
  // allenamento e prova hanno ciascuno il proprio numero
  const numeri = { allenamento: '10', prova: String(DOMANDE_ESAME), ...ricordo.numeri };
  // nel ripasso il numero segue gli errori che ci sono
  const proponi = () => (cosa.value === 'ripasso' ? String(Math.min(massimo(), 10)) : numeri[cosa.value]);

  const massimo = () => {
    if (cosa.value === 'ripasso') return daRipassare(materia.value).chiavi.length;
    if (cosa.value === 'prova') return PROVE[materia.value].totale;
    const argomenti = argomentiDi();
    const attivi = fraQuesti(livelli, argomenti);
    const conti = argomenti.map((a) => [a.id, quanteIn(a, attivi)]);
    const somma = (voci) => voci.reduce((n, [, k]) => n + k, 0);
    if (scelti()[0] === 'tutti') return somma(conti);
    // «ciò che so meno» pesca da tre argomenti
    if (scelti()[0] === 'deboli') return somma(conti.filter(([, k]) => k).sort((a, b) => a[1] - b[1]).slice(0, 3));
    return somma(conti.filter(([id]) => scelti().includes(id)));
  };

  const scriviNota = () => {
    const tetto = massimo();
    const n = leggiQuante(quante.value, tetto);
    quante.removeAttribute('aria-invalid');
    nota.classList.remove('errore');
    if (cosa.value === 'ripasso') {
      const { chiavi, oggi, prossima } = daRipassare(materia.value);
      nota.textContent = oggi
        ? `${oggi === 1 ? 'Ce n’è una' : `Ce ne sono ${oggi}`} da ripassare oggi${chiavi.length > oggi ? ` e ${chiavi.length - oggi} nei prossimi giorni` : ''}.`
        : `Per oggi hai finito: ${chiavi.length === 1 ? 'la prossima torna' : 'le prossime tornano'} da ${quandoTorna(prossima)}. Puoi comunque anticiparle.`;
      return;
    }
    const spiega = cosa.value === 'allenamento' ? `${spiegaDifficolta(difficolta.value)} ` : '';
    nota.textContent = !tetto ? 'Qui non ci sono domande di questo livello: aggiungi un livello o un argomento.' : `${spiega}Puoi scegliere da 1 a ${tetto} domande.${
      cosa.value === 'prova' ? ` ${n ? `Avrai ${minutiPer(n)} ${minutiPer(n) === 1 ? 'minuto' : 'minuti'}: a` : 'A'}ll’esame sono ${DOMANDE_ESAME} in ${minutiPer(DOMANDE_ESAME)}.` : ''
    }`;
  };

  const apri = (quale) => bottoni.forEach((b) => {
    b.setAttribute('aria-expanded', String(b === quale));
    riquadro(b).hidden = b !== quale;
  });
  const scriviScelte = () => {
    const argomenti = argomentiDi();
    bottone('livelli').textContent = nomeLivelli(fraQuesti(livelli, argomenti), argomenti);
    const [primo] = scelti();
    bottone('argomenti').textContent = primo === 'deboli' ? 'ciò che so meno' : nomeArgomenti(primo === 'tutti' ? [] : scelti(), argomenti);
    scriviNota();
  };
  const disegnaArgomenti = () => {
    const attivi = fraQuesti(livelli, argomentiDi());
    filaDiChip(riquadro(bottone('argomenti')).querySelector('div'), 'argomento',
      [['tutti', 'Tutti'], ['deboli', 'Ciò che so meno'], ...argomentiDi().map((a) => [a.id, a.nome, quanteIn(a, attivi)])],
      scelti(), (nuovi) => riordina(() => {
        scelte[materia.value] = nuovi;
        scriviScelte();
      }), { sole: ['tutti', 'deboli'], ritorno: 'tutti' });
  };
  const aggiornaScelte = () => {
    const allenamento = cosa.value === 'allenamento';
    parteAllenamento.forEach((x) => { x.hidden = !allenamento; });
    if (!allenamento) {
      apri(null);
      scriviNota();
      return;
    }
    const argomenti = argomentiDi();
    filaDiChip(riquadro(bottone('livelli')).querySelector('div'), 'livello', livelliDi(argomenti), fraQuesti(livelli, argomenti), (nuovi) => riordina(() => {
      livelli = nuovi;
      ricordaLivelli(livelli);
      disegnaArgomenti();
      scriviScelte();
    }));
    disegnaArgomenti();
    scriviScelte();
  };
  const aggiornaMaterie = (valore) => {
    if (cosa.value === 'ripasso') {
      riempi(materia, [...(errori.length > 1 ? [['tutte', 'tutte le materie']] : []), ...errori.map((m) => [m.id, m.nome])], valore);
      return;
    }
    riempi(materia, materie.filter((m) => cosa.value !== 'prova' || PROVE[m.id]).map((m) => [m.id, m.nome]), valore);
  };

  riempi(cosa, errori.length ? [...COSA, ['ripasso', 'un ripasso degli errori']] : COSA, ricordo.cosa);
  // accanto a «un allenamento»
  riempi(difficolta, [['facile', 'facile'], ['media', 'medio'], ['difficile', 'difficile']], leggiDifficolta());
  aggiornaMaterie(ricordo.materia);
  quante.value = proponi();
  aggiornaScelte();

  // le parole che restano scivolano al loro nuovo posto invece di saltare
  const riordina = (cambia) => window.passaggio('riordina', cambia, [
    ...form.querySelectorAll('.campo,.insieme,.apri,.scelta-aperta'), nota, form.querySelector('.btn'),
    ...document.querySelectorAll('main>section:not(:first-of-type)')
  ].filter((el) => el.getClientRects().length));

  cosa.addEventListener('change', () => riordina(() => {
    aggiornaMaterie(cosa.value === 'ripasso' ? 'tutte' : materia.value);
    quante.value = proponi();
    aggiornaScelte();
  }));
  difficolta.addEventListener('change', () => riordina(() => {
    ricordaDifficolta(difficolta.value);
    scriviNota();
  }));
  materia.addEventListener('change', () => riordina(() => {
    if (cosa.value === 'ripasso') quante.value = proponi();
    aggiornaScelte();
  }));
  bottoni.forEach((b) => b.addEventListener('click', () => riordina(() => apri(b.getAttribute('aria-expanded') === 'true' ? null : b))));
  quante.addEventListener('focus', () => quante.select());
  quante.addEventListener('input', () => {
    if (cosa.value !== 'ripasso') numeri[cosa.value] = quante.value;
    scriviNota();
  });

  const ricorda = () => {
    try {
      localStorage.setItem(CHIAVE, JSON.stringify({ cosa: cosa.value, materia: materia.value, argomenti: scelte, numeri }));
    } catch (e) {
      /* navigazione privata: la scelta vale solo adesso */
    }
  };
  // la scelta resta anche se si va altrove prima di cominciare
  window.addEventListener('pagehide', ricorda);
  document.addEventListener('visibilitychange', () => document.hidden && ricorda());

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
    ricorda();
    // le parole scelte diventano i chip in alto della pagina che si apre
    window.passaggio.porta(cosa.value !== 'allenamento' ? { 3: materia } : { 2: materia, 3: bottone('argomenti') });
    if (cosa.value === 'ripasso') {
      window.location.href = `ripasso.html?m=${materia.value}&n=${n}`;
      return;
    }
    if (cosa.value === 'prova') {
      window.location.href = `simulazione/prova.html?m=${materia.value}&n=${n}`;
      return;
    }
    const cartella = materie.find((m) => m.id === materia.value).cartella;
    const interi = { tutti: 'tutti=1', deboli: 'tutti=1&deboli=1' };
    const dove = interi[scelti()[0]] ?? `a=${scelti().map(encodeURIComponent).join(',')}`;
    window.location.href = `${cartella}/allenamento.html?${dove}&l=${fraQuesti(livelli, argomentiDi()).join(',')}&d=${difficolta.value}&n=${n}`;
  });
  form.hidden = false;
}
