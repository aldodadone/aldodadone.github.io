// Piccole funzioni comuni alla prova finale e ai test delle università private.
export const LETTERE = ['A', 'B', 'C', 'D', 'E'];
export const UN_GIORNO = 24 * 60 * 60 * 1000;

export function mescola(voci) {
  const d = [...voci];
  for (let k = d.length - 1; k > 0; k--) {
    const j = Math.floor(Math.random() * (k + 1));
    [d[k], d[j]] = [d[j], d[k]];
  }
  return d;
}

export function orologio(ms) {
  const totale = Math.max(0, Math.ceil(ms / 1000));
  return `${Math.floor(totale / 60)}:${String(totale % 60).padStart(2, '0')}`;
}

export function plurale(n, singolare, plurale) {
  return `${n} ${n === 1 ? singolare : plurale}`;
}
