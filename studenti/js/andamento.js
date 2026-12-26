// La storia delle prove: voto dopo voto e argomenti più deboli. Resta su questo
// dispositivo, le ultime trenta per ogni prova.
import { dataBreve, esc } from './comune.js?v=202612260100';

const CHIAVE = 'aldodadone.storia.v1';
const QUANTE = 30;

export function leggiStoria() {
  try {
    const s = JSON.parse(localStorage.getItem(CHIAVE) || '{}');
    return s && typeof s === 'object' ? s : {};
  } catch (e) {
    return {};
  }
}

// prova: { voto, su, n, unita: { 3: [giuste, fatte] } }
export function ricordaProva(id, prova) {
  const storia = leggiStoria();
  storia[id] = [...(storia[id] || []), { il: Date.now(), ...prova }].slice(-QUANTE);
  try {
    localStorage.setItem(CHIAVE, JSON.stringify(storia));
  } catch (e) {
    /* navigazione privata: la prova non si ricorda */
  }
  return storia[id];
}

// Le unità sotto sei risposte giuste su dieci nelle ultime cinque prove, con
// almeno tre domande viste.
export function deboli(prove, unita) {
  const conti = new Map();
  prove.slice(-5).forEach((p) =>
    Object.entries(p.unita || {}).forEach(([u, [giuste, viste]]) => {
      const c = conti.get(u) || [0, 0];
      conti.set(u, [c[0] + giuste, c[1] + viste]);
    })
  );
  return unita
    .map((u) => ({ ...u, giuste: conti.get(String(u.id))?.[0] ?? 0, viste: conti.get(String(u.id))?.[1] ?? 0 }))
    .filter((u) => u.viste >= 3 && u.giuste / u.viste < 0.6)
    .sort((a, b) => a.giuste / a.viste - b.giuste / b.viste)
    .slice(0, 3);
}

export const cifra = (n) => Number(n).toLocaleString('it-IT', { maximumFractionDigits: 1 }).replace('-', '−');

// Il disegno delle ultime dieci prove. La soglia, se c'è, è la riga tratteggiata.
export function disegna(prove, soglia = null) {
  const ultime = prove.slice(-10);
  const su = ultime.at(-1).su;
  const L = 320;
  const A = 96;
  const y = (v) => A - 10 - (Math.max(0, v) / su) * (A - 26);
  const passo = (L - 24) / Math.max(ultime.length - 1, 1);
  const punti = ultime.map((p, k) => [12 + k * passo, y((p.voto / p.su) * su), p]);
  const riga = soglia === null ? '' : `<line class="and-soglia" x1="0" x2="${L}" y1="${y(soglia)}" y2="${y(soglia)}"/><text class="and-testo" x="0" y="${y(soglia) - 5}">soglia ${cifra(soglia)}</text>`;
  const parole = `Ultime ${ultime.length} prove, dalla meno recente: ${ultime.map((p) => cifra(p.voto)).join('; ')}, su ${cifra(su)}.`;
  return `<svg class="andamento" viewBox="0 0 ${L} ${A}" role="img" aria-label="${esc(parole)}">${riga}<polyline class="and-linea" points="${punti.map(([a, b]) => `${a.toFixed(1)},${b.toFixed(1)}`).join(' ')}"/>${punti
    .map(([a, b, p], k) => `<circle class="and-punto${k === punti.length - 1 ? ' ultimo' : ''}" cx="${a.toFixed(1)}" cy="${b.toFixed(1)}" r="${k === punti.length - 1 ? 7 : 4.5}"><title>${dataBreve(p.il)}: ${cifra(p.voto)}</title></circle>`)
    .join('')}</svg>`;
}

// Una riga di parole sul confronto con la volta prima, senza giudizi.
export function confronto(prove) {
  if (prove.length < 2) return '';
  const [prima, ora] = prove.slice(-2).map((p) => (p.voto / p.su) * prove.at(-1).su);
  const scarto = Math.round((ora - prima) * 10) / 10;
  if (!scarto) return 'Come la volta prima.';
  return scarto > 0 ? `${cifra(scarto)} in più della volta prima.` : `${cifra(-scarto)} in meno della volta prima.`;
}
