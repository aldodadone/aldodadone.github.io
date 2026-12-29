/* asvakorean., unità 3 (A1). © 2026 Aldo Dadone, CC BY-NC-SA 4.0 */
UNITA['a1-3'] = {
  id: 'a1-3', livello: 'A1', n: 3,
  titolo: 'La vita quotidiana', titoloKo: '하루', rom: 'haru',
  sottotitolo: 'Presente cortese, oggetto, luogo e tempo',
  obiettivi: [
    'Coniugare i verbi al presente cortese (해요체).',
    'Costruire frasi nell’ordine soggetto – tempo/luogo – oggetto – verbo.',
    'Usare 을/를 per l’oggetto, 에 per la direzione e il tempo, 에서 per il luogo dell’azione.',
    'Raccontare semplicemente la propria giornata.'
  ],
  lezione: {
    formato: {"f":"dagbok","m":{"date":"3월 2일 월요일","sig":"에밀리아","paras":[[0],[1],[2],[3]]}},
    titolo: 'La giornata di Emilia',
    sottotitolo: 'Emilia racconta come trascorre una giornata qualunque.',
    intro: 'Leggi e ascolta una frase alla volta. Prova poi a raccontare la tua giornata con gli stessi verbi.',
    battute: [
      { chi: '에밀리아', ko: '아침에 일어나요. 커피를 마셔요.', rom: 'achime ireonayo. keopireul masyeoyo.', it: 'La mattina mi alzo. Bevo un caffè.' },
      { chi: '에밀리아', ko: '그리고 학교에 가요. 학교에서 한국어를 공부해요.', rom: 'geurigo hakgyoe gayo. hakgyo-eseo hangugeoreul gongbuhaeyo.', it: 'Poi vado a scuola. A scuola studio coreano.' },
      { chi: '에밀리아', ko: '오후에 도서관에서 책을 읽어요.', rom: 'ohue doseogwan-eseo chaegeul ilgeoyo.', it: 'Nel pomeriggio leggo un libro in biblioteca.' },
      { chi: '에밀리아', ko: '저녁에 집에서 밥을 먹어요. 그리고 음악을 들어요.', rom: 'jeonyeoge jibeseo babeul meogeoyo. geurigo eumageul deureoyo.', it: 'La sera mangio a casa. E ascolto musica.' }
    ],
    note: [
      { titolo: 'Ascolta i luoghi', testo: '<b>학교에 가요</b>: 에 indica il movimento verso un luogo («a scuola»). <b>학교에서 공부해요</b>: 에서 indica il luogo in cui si fa qualcosa («a scuola studio»). In italiano spesso si traduce allo stesso modo, ma la particella è diversa.' },
      { titolo: 'Un verbo irregolare utile', testo: '<b>듣다</b> (ascoltare) al presente fa <b>들어요</b>: la ㄷ diventa ㄹ davanti alla vocale. Lo incontrerai spesso.' }
    ]
  },
  grammatica: [
    {
      titolo: 'Il presente cortese: 해요체',
      corpo: [
        'I verbi coreani si trovano sul dizionario con la desinenza <b>-다</b>: 가다 (andare), 먹다 (mangiare), 공부하다 (studiare). Per il presente cortese si toglie -다 e si aggiunge la desinenza giusta secondo l’ultima vocale della radice.',
        'Radice con <b>ㅏ</b> o <b>ㅗ</b> → <b>-아요</b>: 가다 → 가요; 오다 → 와요 (ㅗ + ㅏ = ㅘ); 보다 → 봐요 (ㅗ + ㅏ = ㅘ); 일어나다 → 일어나요.',
        'Altre vocali → <b>-어요</b>: 먹다 → 먹어요; 읽다 → 읽어요; 마시다 → 마셔요 (ㅣ + ㅓ = ㅕ).',
        'I verbi che finiscono in <b>하다</b> diventano <b>해요</b>: 공부하다 → 공부해요, 일하다 → 일해요.',
        'Il presente 해요체 vale per il presente e per un’azione in corso o abituale: <span class="f">학교에 가요</span> può essere «vado a scuola», «vado a scuola adesso» o «vado a scuola ogni giorno».'
      ],
      tabella: { cap: ['Dizionario', 'Regola', 'Presente cortese'], righe: [['가다', 'ㅏ → 아요', '가요'], ['오다', 'ㅗ + 아 = ㅘ', '와요'], ['보다', 'ㅗ + 아 = ㅘ', '봐요'], ['먹다', '→ 어요', '먹어요'], ['읽다', '→ 어요', '읽어요'], ['마시다', 'ㅣ + 어 = ㅕ', '마셔요'], ['공부하다', '하다 → 해요', '공부해요'], ['일하다', '하다 → 해요', '일해요']] },
      esempi: [
        { ko: '저는 아침에 커피를 마셔요.', rom: 'jeoneun achime keopireul masyeoyo.', it: 'La mattina bevo il caffè.' },
        { ko: '학교에 가요.', rom: 'hakgyoe gayo.', it: 'Vado a scuola.' },
        { ko: '도서관에서 공부해요.', rom: 'doseogwan-eseo gongbuhaeyo.', it: 'Studio in biblioteca.' }
      ]
    },
    {
      titolo: 'La frase: soggetto – oggetto – verbo',
      corpo: [
        'In coreano il verbo sta alla fine e l’ordine abituale è <b>soggetto + luogo/tempo + oggetto + verbo</b>: <span class="f">저는 / 아침에 / 커피를 / 마셔요</span> (io / la mattina / il caffè / bevo).',
        'L’oggetto diretto prende <b>을</b> dopo consonante e <b>를</b> dopo vocale: 책을 읽어요, 커피를 마셔요, 한국어를 공부해요.',
        'Per il luogo si usa <b>에</b> con i verbi di movimento (학교에 가요, 집에 와요) e <b>에서</b> con le azioni che si svolgono lì (도서관에서 공부해요, 식당에서 먹어요).',
        '<b>에</b> segna anche il tempo: 아침에, 점심에, 저녁에, 오후에. Con 오늘, 어제, 내일 di solito non si mette: <span class="f">오늘 학교에 가요</span>.'
      ],
      tabella: { cap: ['Funzione', 'Particella', 'Esempio'], righe: [['Oggetto', '을 / 를', '책을 읽어요; 커피를 마셔요'], ['Luogo, movimento verso', '에', '학교에 가요; 집에 와요'], ['Luogo dell’azione', '에서', '도서관에서 공부해요'], ['Tempo', '에', '아침에 일어나요']] },
      esempi: [
        { ko: '저는 학교에 가요.', rom: 'jeoneun hakgyoe gayo.', it: 'Vado a scuola.' },
        { ko: '도서관에서 한국어를 공부해요.', rom: 'doseogwan-eseo hangugeoreul gongbuhaeyo.', it: 'Studio coreano in biblioteca.' },
        { ko: '아침에 커피를 마셔요.', rom: 'achime keopireul masyeoyo.', it: 'La mattina bevo il caffè.' }
      ]
    }
  ],
  vocabolario: [
    { ko: '아침', rom: 'achim', it: 'mattina', exKo: '아침에 일어나요.', exRom: 'achime ireonayo.', exIt: 'La mattina mi alzo.' },
    { ko: '점심', rom: 'jeomsim', it: 'pranzo', exKo: '점심에 밥을 먹어요.', exRom: 'jeomsime babeul meogeoyo.', exIt: 'A pranzo mangio.' },
    { ko: '오후', rom: 'ohu', it: 'pomeriggio', exKo: '오후에 도서관에 가요.', exRom: 'ohue doseogwane gayo.', exIt: 'Nel pomeriggio vado in biblioteca.' },
    { ko: '저녁', rom: 'jeonyeok', it: 'sera, cena', exKo: '저녁에 집에서 밥을 먹어요.', exRom: 'jeonyeoge jibeseo babeul meogeoyo.', exIt: 'La sera mangio a casa.' },
    { ko: '일어나요', rom: 'ireonayo', it: 'mi alzo, si alza (일어나다)', exKo: '아침에 일어나요.', exRom: 'achime ireonayo.', exIt: 'La mattina mi alzo.', notaLessico: 'Il verbo all’infinito è 일어나다. Le ore si studiano nel livello A2.' },
    { ko: '가요', rom: 'gayo', it: 'vado, va (가다)', exKo: '학교에 가요.', exRom: 'hakgyoe gayo.', exIt: 'Vado a scuola.' },
    { ko: '와요', rom: 'wayo', it: 'vengo, viene (오다)', exKo: '친구가 집에 와요.', exRom: 'chinguga jibe wayo.', exIt: 'Un amico viene a casa.' },
    { ko: '먹어요', rom: 'meogeoyo', it: 'mangio, mangia (먹다)', exKo: '아침에 빵을 먹어요.', exRom: 'achime ppangeul meogeoyo.', exIt: 'La mattina mangio il pane.' },
    { ko: '마셔요', rom: 'masyeoyo', it: 'bevo, beve (마시다)', exKo: '물을 마셔요.', exRom: 'mureul masyeoyo.', exIt: 'Bevo acqua.' },
    { ko: '봐요', rom: 'bwayo', it: 'guardo, vedo (보다)', exKo: '저녁에 영화를 봐요.', exRom: 'jeonyeoge yeonghwareul bwayo.', exIt: 'La sera guardo un film.' },
    { ko: '읽어요', rom: 'ilgeoyo', it: 'leggo, legge (읽다)', exKo: '도서관에서 책을 읽어요.', exRom: 'doseogwan-eseo chaegeul ilgeoyo.', exIt: 'In biblioteca leggo un libro.' },
    { ko: '공부해요', rom: 'gongbuhaeyo', it: 'studio, studia (공부하다)', exKo: '학교에서 한국어를 공부해요.', exRom: 'hakgyo-eseo hangugeoreul gongbuhaeyo.', exIt: 'A scuola studio coreano.' },
    { ko: '일해요', rom: 'ilhaeyo', it: 'lavoro, lavora (일하다)', exKo: '회사에서 일해요.', exRom: 'hoesa-eseo ilhaeyo.', exIt: 'Lavoro in azienda.' },
    { ko: '학교', rom: 'hakgyo', it: 'scuola', exKo: '학교에 가요.', exRom: 'hakgyoe gayo.', exIt: 'Vado a scuola.' },
    { ko: '회사', rom: 'hoesa', it: 'azienda, ufficio', exKo: '회사에 가요.', exRom: 'hoesae gayo.', exIt: 'Vado in ufficio.' },
    { ko: '도서관', rom: 'doseogwan', it: 'biblioteca', exKo: '도서관에서 공부해요.', exRom: 'doseogwan-eseo gongbuhaeyo.', exIt: 'Studio in biblioteca.' },
    { ko: '카페', rom: 'kape', it: 'bar, caffetteria', exKo: '카페에서 커피를 마셔요.', exRom: 'kape-eseo keopireul masyeoyo.', exIt: 'Al bar bevo un caffè.' },
    { ko: '버스', rom: 'beoseu', it: 'autobus', exKo: '버스를 타요?', exRom: 'beoseureul tayo?', exIt: 'Prendi l’autobus?', notaLessico: '타요 «prendo, salgo (su un mezzo)» si studia nel livello A2.' },
    { ko: '지하철', rom: 'jihacheol', it: 'metropolitana', exKo: '지하철로 가요?', exRom: 'jihacheollo gayo?', exIt: 'Vai in metropolitana?', notaLessico: '로/으로 «con, per mezzo di» si studia nel livello A2.' }
  ],
  lettura: {
    formato: {"f":"agenda","m":{"week":"하루","month":"토니의 시간표","days":[["아침","8:00",""],["점심","12:00",""],["저녁","7:00",""]]}},
    titolo: '토니의 하루', sottotitolo: 'La giornata di Tony (A1)',
    intro: 'Leggi il testo e osserva le particelle: 에 per il luogo dove si va, 에서 per il luogo dove si fa qualcosa, 을/를 dopo l’oggetto.',
    paragrafi: [
      { ko: '토니 씨는 학생이에요. 아침에 카페에서 커피를 마셔요.', it: 'Tony è studente. La mattina beve un caffè al bar.' },
      { ko: '그리고 학교에 가요. 학교에서 한국어를 공부해요. 점심에 식당에서 밥을 먹어요.', it: 'Poi va a scuola. A scuola studia coreano. A pranzo mangia al ristorante.' },
      { ko: '오후에 도서관에서 책을 읽어요. 저녁에 집에서 일해요. 정말 바빠요.', it: 'Nel pomeriggio legge un libro in biblioteca. La sera lavora a casa. È davvero impegnato.' }
    ],
    glossario: [
      { ko: '카페', rom: 'kape', it: 'bar, caffetteria' },
      { ko: '그리고', rom: 'geurigo', it: 'e, poi' },
      { ko: '점심', rom: 'jeomsim', it: 'pranzo' },
      { ko: '식당', rom: 'sikdang', it: 'ristorante' },
      { ko: '오후', rom: 'ohu', it: 'pomeriggio' },
      { ko: '저녁', rom: 'jeonyeok', it: 'sera' },
      { ko: '먹어요', rom: 'meogeoyo', it: 'mangio, mangia' },
      { ko: '일해요', rom: 'ilhaeyo', it: 'lavoro, lavora' },
      { ko: '정말', rom: 'jeongmal', it: 'davvero, proprio' },
      { ko: '바빠요', rom: 'bappayo', it: 'sono impegnato, è impegnata (바쁘다)' }
    ]
  },
  scrittura: {
    consegna: 'Racconta la tua giornata in quattro o cinque frasi: cosa fai la mattina, dove vai, dove studi o lavori, cosa fai la sera.',
    passi: ['Usa 아침에, 점심에, 오후에, 저녁에 per mettere in ordine la giornata.', 'Scegli due o tre verbi tra 가요, 와요, 먹어요, 마셔요, 읽어요, 공부해요, 일해요.', 'Ricorda: 에 per il luogo dove vai, 에서 per il luogo dove fai qualcosa.', 'Metti l’oggetto con 을/를 prima del verbo.'],
    frasi: [
      { ko: '아침에 일어나요.', rom: 'achime ireonayo.', it: 'La mattina mi alzo.' },
      { ko: '아침에 커피를 마셔요.', rom: 'achime keopireul masyeoyo.', it: 'La mattina bevo un caffè.' },
      { ko: '학교에 가요.', rom: 'hakgyoe gayo.', it: 'Vado a scuola.' },
      { ko: '도서관에서 한국어를 공부해요.', rom: 'doseogwan-eseo hangugeoreul gongbuhaeyo.', it: 'In biblioteca studio coreano.' },
      { ko: '저녁에 집에서 책을 읽어요.', rom: 'jeonyeoge jibeseo chaegeul ilgeoyo.', it: 'La sera leggo un libro a casa.' }
    ],
    esempio: { ko: '아침에 일어나요. 커피를 마셔요. 그리고 학교에 가요. 학교에서 한국어를 공부해요. 저녁에 집에서 책을 읽어요.', it: 'La mattina mi alzo. Bevo un caffè. Poi vado a scuola. A scuola studio coreano. La sera leggo un libro a casa.' }
  },
  esercizi: [
    { tipo: 'scelta', d: 'Qual è la forma cortese presente di <b>먹다</b>?', opzioni: ['먹어요', '먹아요', '먹해요', '먹예요'], giusta: 0, spiegazione: 'Radice 먹- (vocale ㅓ) + 어요 → <b>먹어요</b>.' },
    { tipo: 'scelta', d: 'Qual è la forma cortese presente di <b>공부하다</b>?', opzioni: ['공부해요', '공부아요', '공부어요', '공부하요'], giusta: 0, spiegazione: 'I verbi in 하다 diventano <b>해요</b>: 공부해요.' },
    { tipo: 'scelta', d: 'Scegli la particella giusta: <b>책___ 읽어요.</b>', opzioni: ['을', '를', '에', '에서'], giusta: 0, spiegazione: '책 finisce in consonante ed è l’oggetto di 읽어요: si usa <b>을</b>.' },
    { tipo: 'scelta', d: 'Scegli la particella giusta: <b>도서관___ 공부해요.</b> (studio in biblioteca)', opzioni: ['에서', '에', '를', '을'], giusta: 0, spiegazione: '<b>에서</b> indica il luogo in cui si svolge l’azione. <b>에</b> indica invece il movimento verso il luogo: 도서관에 가요.' },
    { tipo: 'completa', d: 'Completa: <b>커피___ 마셔요.</b> (bevo il caffè)', risposte: ['를'], parole: ['를', '을', '에', '에서'], spiegazione: '커피 finisce in vocale ed è l’oggetto: si usa <b>를</b>.' },
    { tipo: 'completa', d: 'Completa: <b>학교___ 가요.</b> (vado a scuola)', risposte: ['에'], parole: ['에', '에서', '를', '을'], spiegazione: 'Con un verbo di movimento si usa <b>에</b>: 학교에 가요.' },
    { tipo: 'completa', d: '<b>마시다</b> → ___ (presente cortese)', risposte: ['마셔요'], parole: ['마셔요', '마시어요', '마사요', '마세요'], spiegazione: 'Radice 마시- (vocale ㅣ) + 어요: 마시어요 si contrae in <b>마셔요</b>.' },
    { tipo: 'abbina', d: 'Abbina ogni verbo al suo significato.', coppie: [['가요', 'vado'], ['와요', 'vengo'], ['먹어요', 'mangio'], ['마셔요', 'bevo'], ['읽어요', 'leggo'], ['공부해요', 'studio']], spiegazione: 'Tutti sono al presente cortese (해요체); tra parentesi hai i verbi al dizionario: 가다, 오다, 먹다, 마시다, 읽다, 공부하다.' },
    { tipo: 'riordina', d: 'Riordina le parole per formare una frase.', parole: ['커피를', '아침에', '마셔요.', '저는'], frase: '저는 아침에 커피를 마셔요.', it: 'La mattina bevo caffè.', spiegazione: 'Ordine: soggetto + tempo + oggetto + verbo.' },
    { tipo: 'ascolto', audio: '도서관에서 책을 읽어요.', audioRom: 'doseogwan-eseo chaegeul ilgeoyo.', d: 'Dove si svolge l’azione?', opzioni: ['In biblioteca', 'A scuola', 'A casa', 'Al bar'], giusta: 0, spiegazione: '<b>도서관에서</b> = in biblioteca (luogo dell’azione); <b>책을 읽어요</b> = leggo un libro.' },
    { tipo: 'pronuncia', frase: '도서관에서 공부해요', rom: 'doseogwan-eseo gongbuhaeyo', it: 'Studio in biblioteca.', nota: 'Attenzione a <b>ㅓ</b> in 서 e in 공: è una «o» aperta. Nel finale <b>해요</b> la h si sente leggera: «he-yo».' }
  ]
};

UNITA['a1-3'].esercizi.push(
  { tipo: 'correggi', d: 'Trova la parola sbagliata nella frase.', frase: ['저는', '아침에', '학교에서', '가요'], giusta: 2, correzione: '저는 아침에 학교에 가요.', spiegazione: 'Con <b>가요</b> (movimento verso un luogo) si usa <b>에</b>: 학교에 가요. <b>에서</b> indica il luogo dove si fa un’azione: 학교에서 공부해요.' },
  { tipo: 'dettato', d: 'Ascolta e scrivi la frase.', audio: '도서관에서 책을 읽어요.', rom: 'doseogwan-eseo chaegeul ilgeoyo.', risposte: ['도서관에서 책을 읽어요.'], spiegazione: '<b>에서</b> segna il luogo dell’azione: «in biblioteca leggo un libro».' }
);
