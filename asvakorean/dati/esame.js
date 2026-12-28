/* asvakorean., esami: informazioni sul TOPIK ed esempi originali. © 2026 Aldo Dadone, CC BY-NC-SA 4.0 */
window.ESAME = {
  intro: 'Come funziona il TOPIK, le prove di livello del corso e alcuni esempi originali di esercizi in stile TOPIK. Gli esempi sono scritti per questo corso: non sono prove ufficiali.',
  topik: [
    {
      titolo: 'TOPIK I · livelli 1 e 2',
      righe: [
        ['A chi serve', 'Primi passi nella lingua: comprendere frasi semplici della vita quotidiana (presentazioni, oggetti, luoghi, vita di ogni giorno).'],
        ['Prove', 'Ascolto: 30 domande in 40 minuti, 100 punti. Lettura: 40 domande in 60 minuti, 100 punti.'],
        ['Punteggio', 'Totale 200 punti. Livello 1 da 80 punti; livello 2 da 140 punti.'],
        ['Nel corso', 'Si prepara con l’alfabeto Hangul e con i livelli A1 e A2.']
      ]
    },
    {
      titolo: 'TOPIK II · livelli 3–6',
      righe: [
        ['A chi serve', 'Usare la lingua in contesti sociali e professionali: testi articolati, opinioni, registro formale.'],
        ['Prove', 'Ascolto: 50 domande in 60 minuti, 100 punti. Scrittura: 4 domande in 50 minuti, 100 punti. Lettura: 50 domande in 70 minuti, 100 punti.'],
        ['Punteggio', 'Totale 300 punti. Livello 3 da 120; livello 4 da 150; livello 5 da 190; livello 6 da 230.'],
        ['Nel corso', 'Si prepara con i livelli B1, B2 e C1, in particolare con grammatica, scrittura guidata e stile formale.']
      ]
    },
    {
      titolo: 'Iscrizione e informazioni pratiche',
      righe: [
        ['Dove si sostiene', 'In sedi autorizzate in Corea e in molti paesi del mondo. Le sedi disponibili cambiano nel tempo.'],
        ['Date e quote', 'Cambiano da paese a paese e di anno in anno. Informati con anticipo presso la sede più vicina.'],
        ['Sito ufficiale', 'topik.go.kr (National Institute for International Education). Questo corso non è affiliato al TOPIK e non rilascia certificati.'],
        ['Cosa portare', 'Documento di identità valido, come indicato nel bando della propria sede; per la scrittura si usa una penna e si compila un foglio apposito.']
      ]
    }
  ],
  esempiIntro: 'Otto esercizi originali: due di ascolto e sei di lettura e grammatica, con la spiegazione di ogni risposta. Sono esempi del tipo di domande che si incontrano in prove come il TOPIK, non domande d’esame ufficiali.',
  esempi: [
    { tipo: 'ascolto', audio: '안녕하세요? 만나서 반갑습니다.', audioRom: 'annyeonghaseyo? mannaseo bangapseumnida.', d: 'Esempio TOPIK · Ascolto. Cosa vuol dire la frase?', opzioni: ['Piacere di conoscerla.', 'Grazie mille.', 'Mi scusi.', 'Arrivederci.'], giusta: 0, spiegazione: '<b>만나서 반갑습니다</b> è la formula standard per «piacere di conoscerla» (letteralmente «sono felice di incontrarla»).' },
    { tipo: 'ascolto', audio: '저는 아침에 커피를 마셔요.', audioRom: 'jeoneun achime keopireul masyeoyo.', d: 'Esempio TOPIK · Ascolto. Cosa fa la persona?', opzioni: ['Beve caffè la mattina.', 'Beve tè la sera.', 'Mangia riso a pranzo.', 'Va a scuola la mattina.'], giusta: 0, spiegazione: '<b>아침에</b> = la mattina; <b>커피를 마셔요</b> = bevo caffè.' },
    { tipo: 'scelta', d: 'Esempio TOPIK · Lettura. Scegli la forma giusta: <b>저는 학생___</b>', opzioni: ['예요', '이에요', '은', '를'], giusta: 1, spiegazione: 'Dopo una consonante finale (학생 ha batchim ㅇ) si usa <b>이에요</b>: 저는 학생이에요.' },
    { tipo: 'scelta', d: 'Esempio TOPIK · Lettura. Scegli la particella giusta: <b>저는 한국어___ 공부해요.</b>', opzioni: ['를', '을', '에', '가'], giusta: 0, spiegazione: '한국어 finisce in vocale e nel ruolo di oggetto prende <b>를</b>: 한국어를 공부해요 («studio coreano»).' },
    { tipo: 'scelta', d: 'Esempio TOPIK · Lettura. Scegli la forma corretta: <b>비가 와서 우산___ 가져갔어요.</b>', opzioni: ['을', '이', '에', '에서'], giusta: 0, spiegazione: '우산 è l’oggetto di 가져갔어요 («ho portato con me»): si usa <b>을</b>, perché 우산 finisce in consonante.' },
    { tipo: 'scelta', d: 'Esempio TOPIK · Lettura. Scegli la forma onorifica giusta: <b>선생님___ 오세요.</b>', opzioni: ['께서', '이', '가', '은'], giusta: 0, spiegazione: 'Con un soggetto rispettato si usa la particella onorifica <b>께서</b> insieme al verbo onorifico 오세요.' },
    { tipo: 'scelta', d: 'Esempio TOPIK · Lettura. Completa: <b>주말에 책을 읽___ 해요.</b>', opzioni: ['으려고', '려고', '을 거예요', '기로'], giusta: 0, spiegazione: '읽다 ha la consonante finale ㄱ, quindi si usa <b>-(으)려고 하다</b> con 으: 읽으려고 해요 («ho intenzione di leggere»).' },
    { tipo: 'scelta', d: 'Esempio TOPIK · Lettura. Completa: <b>한국어를 ___ 수 있어요.</b>', opzioni: ['할', '하', '해', '한'], giusta: 0, spiegazione: 'Con -(으)ㄹ 수 있다, 하다 diventa <b>할</b> (radice 하 + ㄹ): 한국어를 할 수 있어요.' }
  ]
};
