// Domande in stile esame: per ogni materia un gruppo unico, diviso in più file.
// Quando si aggiunge un file, aggiornare anche il totale.
export const PROVE = {
  biologia: { file: ['biologia', 'biologia-2'], totale: 62 },
  chimica: { file: ['chimica', 'chimica-2'], totale: 62 },
  fisica: { file: ['fisica', 'fisica-2'], totale: 62 }
};
// la prova ufficiale: 31 domande in 50 minuti
export const DOMANDE_ESAME = 31;
export const MINUTI_ESAME = 50;

export function minutiPer(quante) {
  return Math.ceil((quante * MINUTI_ESAME) / DOMANDE_ESAME);
}

// un intero da 1 a massimo, altrimenti 0
export function leggiQuante(testo, massimo) {
  const t = String(testo ?? '').trim();
  const n = /^\d{1,5}$/.test(t) ? Number(t) : 0;
  return n >= 1 && n <= massimo ? n : 0;
}
