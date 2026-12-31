// I test di Medicina delle università private: com'è fatto ogni esame.
// `sezioni` segue l'ordine del test. `inglese`: quante domande sono in inglese.
// `botanica`: quante domande di biologia riguardano le piante.
// `stile`: che tipo di domande fa quell'ateneo.
// `brano`: le domande arrivano tutte da brani di lettura (tipo breve o lungo).
export const NOMI = {
  logica: 'Logica',
  biologia: 'Biologia',
  chimica: 'Chimica',
  fisica: 'Fisica',
  matematica: 'Matematica',
  religione: 'Cultura etico-religiosa',
  umanitaria: 'Temi umanitari',
  cultura: 'Cultura generale',
  scientifico: 'Ragionamento scientifico',
  lettura: 'Comprensione del testo'
};

// Prove che gli atenei hanno pubblicato sui loro siti: noi mettiamo solo il collegamento.
const lum = 'https://www.lum.it/wp-content/uploads/';
const humanitas = 'https://www.hunimed.eu/wp-content/uploads/';
const PROVE_LUM = {
  nota: 'Nei file la risposta giusta è sempre la A: copri le lettere o fatti mescolare le opzioni. Le prove del 2021 e del 2022 avevano meno logica e anche cultura generale.',
  file: [
    ['Marzo 2025', `${lum}2026/01/LUM-Medicina-2025_26Prova-marzo-QUESTIONARIO-CON-TUTTE-LE-RISPOSTE-ESATTE-IN-A.pdf`],
    ['Febbraio 2025', `${lum}2026/01/LUM-Medicina-2025_26Prova-01-Febbraio-PDF-IN-A.pdf`],
    ['Marzo 2024', `${lum}2026/01/LUM-Medicina-202425_Prova-02-QUESTIONARIO-CON-TUTTE-LE-RISPOSTE-ESATTE-IN-A.pdf`],
    ['Febbraio 2024', `${lum}2026/01/LUM-Medicina-2024_25Prova-01-QUESTIONARIO-CON-TUTTE-LE-RISPOSTE-ESATTE-IN-A.pdf`],
    ['Marzo 2023', `${lum}2026/01/Lum-Medicina-2023_Prova-01-QUESTIONARIO-CON-TUTTE-LE-RISPOSTE-ESATTE-IN-A.pdf`],
    ['2022', `${lum}2022/04/MP_2022-LUM-Degennaro_CompitoBase-1.pdf`],
    ['Settembre 2021', `${lum}2021/09/Prova-di-ammissione.pdf`]
  ]
};
const PROVE_CATTOLICA = {
  nota: 'Sono quesiti di logica in inglese del 2015 e 2016. La raccolta è senza risposte, la guida spiega le soluzioni.',
  file: [
    ['Raccolta di 3000 quesiti', 'https://international.unicatt.it/ucscinternational-MED_UniCATT_Database_3000_items.pdf'],
    ['Guida con soluzioni', 'https://international.unicatt.it/ucscinternational-MED_UniCATT_Quesiti_commentati.pdf']
  ]
};
const PROVE_HUMANITAS = {
  nota: 'Sono esempi del 2019, in inglese: la struttura di oggi è diversa.',
  file: [
    ['Ragionamento, versione A', `${humanitas}2019/09/Trial_Test-Paper_1_Version_A.pdf`],
    ['Ragionamento, versione B', `${humanitas}2019/09/Trial-Test-Paper-1_Version_B.pdf`],
    ['Lettura', `${humanitas}2020/01/Trial-Test-2NEW.pdf`],
    ['MEDTEC School', `${humanitas}2020/01/sample-MEDTEC-School-1.pdf`]
  ]
};

// Com'è ogni test: quante domande di ragionamento e quante con un calcolo per
// materia; il resto è a memoria. Per la LUM le abbiamo contate nelle prove del 2025;
// per gli altri viene da quello che si sa del test, o è una stima.
const STILI = {
  cattolica: {
    testo: 'Domande dirette e nozionistiche, con i calcoli classici di scuola in chimica e fisica. Proporzioni nostre, dalle descrizioni di chi prepara a questo test.',
    parti: { biologia: [0.15], chimica: [0.15, 0.35], fisica: [0.2, 0.35], matematica: [0.3] }
  },
  campus: {
    testo: 'C’è più tempo per domanda, quindi più ragionamento in fisica e qualche calcolo in più passaggi. È una nostra stima: l’ateneo non pubblica prove.',
    parti: { biologia: [0.25, 0.05], chimica: [0.25, 0.3], fisica: [0.4, 0.35] }
  },
  sanraffaele: {
    testo: 'Conta capire i meccanismi più che ricordare: concetti applicati, genetica, calcoli rapidi. Proporzioni nostre, dalle descrizioni di chi prepara a questo test.',
    parti: { biologia: [0.5, 0.05], chimica: [0.35, 0.3], fisica: [0.4, 0.35], matematica: [0.4] }
  },
  humanitas: {
    testo: 'È il test con più ragionamento: casi, dati e problemi da applicare, poca memoria. Proporzioni nostre, dalle descrizioni di chi prepara a questo test.',
    parti: { biologia: [0.5, 0.05], chimica: [0.5, 0.3], fisica: [0.5, 0.4], matematica: [0.6] }
  },
  link: {
    testo: 'Somiglia al vecchio test nazionale: nozioni in biologia, problemi in fisica e matematica. Le proporzioni sono una nostra stima.',
    parti: { biologia: [0.2, 0.05], chimica: [0.25, 0.35], fisica: [0.35, 0.4], matematica: [0.5] }
  },
  lum: {
    testo: 'Biologia a memoria, chimica con qualche calcolo, fisica quasi tutta di formule. La logica è soprattutto con i numeri. Contate nelle prove del 2025.',
    parti: { logica: [0, 0.55], biologia: [0.1], chimica: [0.1, 0.3], fisica: [0, 0.75] }
  },
  kore: {
    testo: 'Livello di scuola: collegamenti in biologia, teoria e calcoli rapidi in chimica, esercizi in fisica. Le proporzioni sono una nostra stima.',
    parti: { biologia: [0.25, 0.05], chimica: [0.15, 0.35], fisica: [0.2, 0.5] }
  },
  stima: {
    testo: 'L’ateneo non dice che tipo di domande fa. Con un minuto a domanda le abbiamo messe quasi tutte dirette: è una nostra stima.',
    parti: { biologia: [0.15, 0.05], chimica: [0.15, 0.3], fisica: [0.2, 0.4] }
  }
};

const s = (materia, n, altro) => ({ materia, n, ...altro });
const breve = { brano: 'breve' };
const lungo = { brano: 'lungo' };

export const PRIVATE = [
  {
    id: 'cattolica', stile: STILI.cattolica, ateneo: 'Cattolica', corso: 'Medicina, in italiano', lingua: 'it', bando: '2027/28', giusta: 1, errata: 0.25, soglia: 20, prove: PROVE_CATTOLICA,
    parti: [{ minuti: 65, sezioni: [s('logica', 15), s('biologia', 15), s('chimica', 15), s('fisica', 10), s('matematica', 5), s('religione', 5)] }]
  },
  {
    id: 'cattolica-en', stile: STILI.cattolica, ateneo: 'Cattolica', corso: 'Medicine and Surgery, in inglese', lingua: 'en', bando: '2027/28', giusta: 1, errata: 0.25, soglia: 20, prove: PROVE_CATTOLICA,
    parti: [{ minuti: 65, sezioni: [s('logica', 20), s('biologia', 18), s('chimica', 12), s('fisica', 4), s('matematica', 4), s('cultura', 2), s('religione', 5)] }]
  },
  {
    id: 'campus', stile: STILI.campus, ateneo: 'Campus Bio-Medico', corso: 'Medicina, in italiano', lingua: 'it', bando: '2027/28', giusta: 1, errata: 0.2, soglia: 12,
    parti: [{ minuti: 100, sezioni: [s('biologia', 20), s('chimica', 20), s('fisica', 20)] }]
  },
  {
    id: 'campus-en', stile: STILI.campus, ateneo: 'Campus Bio-Medico', corso: 'Medicine and Surgery, in inglese', lingua: 'en', bando: '2027/28', giusta: 1, errata: 0.2, soglia: 12,
    parti: [{ minuti: 100, sezioni: [s('biologia', 20), s('chimica', 20), s('fisica', 20)] }]
  },
  {
    id: 'sanraffaele', stile: STILI.sanraffaele, ateneo: 'San Raffaele', corso: 'Medicina, in italiano', lingua: 'it', bando: '2027/28', giusta: 1, errata: 0.25, soglia: null,
    nota: 'Circa sei domande sono in inglese, come all’esame.',
    parti: [{ minuti: 60, sezioni: [s('biologia', 20, { inglese: 2 }), s('chimica', 20, { inglese: 2 }), s('fisica', 20, { inglese: 2 })] }]
  },
  {
    id: 'sanraffaele-en', stile: STILI.sanraffaele, ateneo: 'San Raffaele', corso: 'International MD, in inglese', lingua: 'en', bando: '2027/28', giusta: 1, errata: 0.25, soglia: null,
    nota: 'Il bando dice 36 domande di logica e comprensione e 24 di scienze. Come si dividono al loro interno l’abbiamo stimato noi.',
    parti: [{ minuti: 80, sezioni: [s('logica', 26), s('lettura', 10, breve), s('biologia', 8), s('chimica', 8), s('matematica', 4), s('fisica', 4)] }]
  },
  {
    id: 'humanitas', stile: STILI.humanitas, ateneo: 'Humanitas', corso: 'Medicine, in inglese (HUMAT)', lingua: 'en', bando: '2026/27, confermato per il 2027/28', soglia: null, prove: PROVE_HUMANITAS,
    nota: 'Per entrare in graduatoria serve la soglia in ognuna delle tre parti.',
    parti: [
      { nome: 'Scientific Thinking e Academic Literacy', minuti: 45, giusta: 22, errata: 5.5, soglia: 88, sezioni: [s('scientifico', 10), s('lettura', 10, lungo)] },
      { nome: 'Biologia e chimica', minuti: 35, giusta: 16, errata: 4, soglia: 64, sezioni: [s('biologia', 10), s('chimica', 10)] },
      { nome: 'Matematica e fisica', minuti: 40, giusta: 10, errata: 2.5, soglia: 40, sezioni: [s('matematica', 10), s('fisica', 10)] }
    ]
  },
  {
    id: 'humanitas-medtec', stile: STILI.humanitas, ateneo: 'Humanitas', corso: 'MEDTEC School, in inglese (HUMAT)', lingua: 'en', bando: '2026/27, confermato per il 2027/28', soglia: null, prove: PROVE_HUMANITAS,
    nota: 'Per entrare in graduatoria serve la soglia in ognuna delle tre parti.',
    parti: [
      { nome: 'Scientific Thinking e Academic Literacy', minuti: 45, giusta: 10, errata: 2.5, soglia: 40, sezioni: [s('scientifico', 10), s('lettura', 10, lungo)] },
      { nome: 'Biologia e chimica', minuti: 35, giusta: 16, errata: 4, soglia: 64, sezioni: [s('biologia', 10), s('chimica', 10)] },
      { nome: 'Matematica e fisica', minuti: 40, giusta: 22, errata: 5.5, soglia: 88, sezioni: [s('matematica', 10), s('fisica', 10)] }
    ]
  },
  {
    id: 'unicamillus', stile: STILI.stima, ateneo: 'UniCamillus', corso: 'Medicina, in italiano', lingua: 'it', bando: '2027/28', giusta: 1.5, errata: 0.25, soglia: 9,
    nota: 'Logica e comprensione del testo valgono dieci domande in tutto: la divisione tra le due è una nostra stima.',
    parti: [{ minuti: 60, sezioni: [s('logica', 6), s('lettura', 4, breve), s('biologia', 15), s('chimica', 15), s('fisica', 15), s('umanitaria', 5)] }]
  },
  {
    id: 'unicamillus-en', stile: STILI.stima, ateneo: 'UniCamillus', corso: 'Medicine and Surgery, in inglese', lingua: 'en', bando: '2027/28', giusta: 1.5, errata: 0.25, soglia: 9,
    nota: 'Logica e comprensione del testo valgono dieci domande in tutto: la divisione tra le due è una nostra stima.',
    parti: [{ minuti: 60, sezioni: [s('logica', 5), s('lettura', 5, breve), s('biologia', 15), s('chimica', 15), s('fisica', 15), s('umanitaria', 5)] }]
  },
  {
    id: 'link', stile: STILI.link, ateneo: 'Link Campus', corso: 'Medicina, in italiano', lingua: 'it', bando: '2026/27', giusta: 1.5, errata: 0.4, soglia: null,
    nota: 'Entra in graduatoria chi supera lo zero. Fisica e matematica valgono tredici domande in tutto: la divisione tra le due è una nostra stima.',
    parti: [{ minuti: 100, sezioni: [s('lettura', 4, breve), s('logica', 5), s('biologia', 23), s('chimica', 15), s('fisica', 8), s('matematica', 5)] }]
  },
  {
    id: 'lum', stile: STILI.lum, ateneo: 'LUM di Bari', corso: 'Medicina, in italiano', lingua: 'it', bando: '2027/28', giusta: 1.5, errata: 0.2, soglia: 20, prove: PROVE_LUM,
    parti: [
      { nome: 'Logica', minuti: 70, sezioni: [s('logica', 36)] },
      { nome: 'Scienze', minuti: 30, sezioni: [s('biologia', 8), s('chimica', 8), s('fisica', 8)] }
    ]
  },
  {
    id: 'europea', stile: STILI.stima, ateneo: 'Europea di Roma', corso: 'Medicina, in italiano', lingua: 'it', bando: '2027/28', giusta: 1, errata: 0.25, soglia: null,
    nota: 'La comprensione del testo è in inglese.',
    parti: [{ minuti: 60, sezioni: [s('logica', 19), s('lettura', 5, { ...breve, inglese: 5 }), s('biologia', 12), s('chimica', 12), s('fisica', 12)] }]
  },
  {
    id: 'kore', stile: STILI.kore, ateneo: 'Kore di Enna', corso: 'Medicina, in italiano', lingua: 'it', bando: '2026/27', giusta: 1, errata: 0.25, soglia: 12,
    nota: 'Sei domande sono in inglese, come all’esame. In biologia c’è anche la botanica: quante domande le spettano è una nostra stima.',
    parti: [{ minuti: 60, sezioni: [s('biologia', 20, { inglese: 2, botanica: 3 }), s('chimica', 20, { inglese: 2 }), s('fisica', 20, { inglese: 2 })] }]
  }
];

const somma = (voci, f) => voci.reduce((n, v) => n + f(v), 0);

export const quanteIn = (parte) => somma(parte.sezioni, (x) => x.n);
export const quanteDi = (test) => somma(test.parti, quanteIn);
export const minutiDi = (test) => somma(test.parti, (p) => p.minuti);

// quanto valgono una risposta giusta e una sbagliata in una parte del test
export function valori(test, parte) {
  return { giusta: parte.giusta ?? test.giusta, errata: parte.errata ?? test.errata };
}

export const massimoDi = (test) => somma(test.parti, (p) => quanteIn(p) * valori(test, p).giusta);

export function numero(n) {
  return Number(n).toLocaleString('it-IT', { maximumFractionDigits: 2 }).replace('-', '−');
}
