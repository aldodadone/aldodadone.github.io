// Domande in stile esame: per ogni materia un gruppo unico, diviso in più file.
// Quando si aggiunge un file, aggiornare anche il totale.
// `parti`: ragionamento e calcoli, contati nelle 31 domande delle prove vere del
// 20 novembre e 10 dicembre 2025 e del 10 dicembre 2026. Il resto è a memoria.
export const PROVE = {
  biologia: { file: ['biologia', 'biologia-2', 'biologia-3', 'biologia-4', 'biologia-schede', 'biologia-ragionamento', 'biologia-teoria'], totale: 1283, parti: [5 / 31, 1 / 31] },
  chimica: { file: ['chimica', 'chimica-2', 'chimica-3', 'chimica-4', 'chimica-schede', 'chimica-ragionamento', 'chimica-teoria'], totale: 1228, parti: [4 / 31, 6 / 31] },
  fisica: { file: ['fisica', 'fisica-2', 'fisica-3', 'fisica-4', 'fisica-schede', 'fisica-ragionamento', 'fisica-teoria'], totale: 1176, parti: [8 / 31, 12 / 31] }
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
