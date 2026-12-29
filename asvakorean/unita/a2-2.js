/* asvakorean., unità 6 (A2). © 2026 Aldo Dadone, CC BY-NC-SA 4.0 */
UNITA['a2-2'] = {
  id: 'a2-2', livello: 'A2', n: 2,
  titolo: 'Casa e città', titoloKo: '집과 동네', rom: 'jipgwa dongne',
  sottotitolo: 'Posizioni, spostamenti e condizioni',
  obiettivi: [
    'Dire dove si trova qualcosa con 위, 아래, 앞, 뒤, 옆, 안, 밖 + 에.',
    'Esprimere lo scopo di un movimento con -(으)러 가다/오다.',
    'Formulare condizioni con -(으)면 («se, quando»).',
    'Indicare origine e destinazione con 에서 …까지 e il mezzo con 걸어서.'
  ],
  lezione: {
    formato: {"f":"brev","m":{"from":"에밀리아","to":"지수","subj":"제 집과 동네","paras":[[0],[1,2],[3,4]]}},
    titolo: 'Dove abito',
    sottotitolo: 'Emilia descrive la sua casa e il quartiere.',
    intro: 'Ascolta e leggi: ogni frase dice un luogo. Prova poi a dire dove si trovano gli oggetti nella tua stanza.',
    battute: [
      { chi: '에밀리아', ko: '저는 서울에 살아요. 우리 집은 아파트예요.', rom: 'jeoneun Seoure sarayo. uri jibeun apateuyeyo.', it: 'Abito a Seoul. Casa mia è un appartamento.' },
      { chi: '에밀리아', ko: '제 방은 작아요. 침대 옆에 책상이 있어요. 책상 위에 컴퓨터가 있어요.', rom: 'je bang-eun jagayo. chimdae yeope chaeksangi isseoyo. chaeksang wie keompyuteoga isseoyo.', it: 'La mia camera è piccola. Accanto al letto c’è la scrivania. Sulla scrivania c’è il computer.' },
      { chi: '에밀리아', ko: '부엌은 작아요. 화장실 옆에 있어요.', rom: 'bueokeun jagayo. hwajangsil yeope isseoyo.', it: 'La cucina è piccola. È accanto al bagno.' },
      { chi: '에밀리아', ko: '집 앞에 편의점이 있어요. 그리고 은행과 병원도 있어요.', rom: 'jip ape pyeonuijeomi isseoyo. geurigo eunhaenggwa byeongwondo isseoyo.', it: 'Davanti a casa c’è un minimarket. E ci sono anche una banca e un ospedale.' },
      { chi: '에밀리아', ko: '도서관에 공부하러 걸어서 가요.', rom: 'doseogwane gongbuhareo georeoseo gayo.', it: 'Vado in biblioteca a studiare, a piedi.' }
    ],
    note: [
      { titolo: 'Nota di pronuncia', testo: 'In <b>공부하러</b> la radice 공부하- finisce in vocale, quindi si aggiunge <b>-러</b>; in <b>읽으러</b> (per leggere) la consonante ㄱ chiede <b>-으러</b>. In <b>편의점</b> la prima sillaba 편 si legge «pyeon», con la vocale ㅕ.' }
    ]
  },
  grammatica: [
    {
      titolo: 'Dove si trova: 위, 아래, 앞, 뒤, 옆, 안, 밖',
      corpo: [
        'Per dire dove si trova qualcosa si usa: <b>nome + posizione + 에 + 있어요/없어요</b>. Le parole chiave sono <b>위</b> (sopra), <b>아래</b> (sotto), <b>앞</b> (davanti), <b>뒤</b> (dietro), <b>옆</b> (accanto), <b>안</b> (dentro), <b>밖</b> (fuori).',
        'Esempi: 책상 위에 책이 있어요 (sulla scrivania c’è un libro); 고양이가 침대 아래에 있어요 (il gatto è sotto il letto); 집 앞에 편의점이 있어요 (davanti a casa c’è un minimarket).',
        'Con i nomi di luogo comuni 에 basta: <b>방에</b> (in camera), <b>집에</b> (a casa), <b>학교에</b> (a scuola). <b>안에</b> sottolinea «dentro», <b>밖에</b> «fuori».'
      ],
      tabella: { cap: ['Parola', 'Significato', 'Esempio'], righe: [['위에', 'sopra (a)', '책상 위에 책이 있어요.'], ['아래에', 'sotto (a)', '침대 아래에 가방이 있어요.'], ['앞에', 'davanti (a)', '집 앞에 편의점이 있어요.'], ['뒤에', 'dietro (a)', '학교 뒤에 공원이 있어요.'], ['옆에', 'accanto (a)', '침대 옆에 책상이 있어요.'], ['안에', 'dentro (a)', '가방 안에 책이 있어요.'], ['밖에', 'fuori (da)', '집 밖에 고양이가 있어요.']] },
      esempi: [
        { ko: '책상 위에 컴퓨터가 있어요.', rom: 'chaeksang wie keompyuteoga isseoyo.', it: 'Sulla scrivania c’è il computer.' },
        { ko: '고양이가 침대 아래에 있어요.', rom: 'goyangi-ga chimdae arae-e isseoyo.', it: 'Il gatto è sotto il letto.' },
        { ko: '학교 옆에 도서관이 있어요.', rom: 'hakgyo yeope doseogwani isseoyo.', it: 'Accanto alla scuola c’è la biblioteca.' }
      ]
    },
    {
      titolo: 'Andare per fare: -(으)러 가다 / 오다',
      corpo: [
        'Per dire lo scopo di un movimento («vado a…», «vengo a…») si attacca <b>-(으)러</b> alla radice del verbo e poi si mette 가다 o 오다: <b>공부하러 가요</b> (vado a studiare), <b>만나러 와요</b> (vengo a incontrare qualcuno).',
        'Dopo una radice in vocale si usa <b>-러</b>: 공부하다 → 공부하러, 보다 → 보러, 사다 → 사러. Dopo una consonante si usa <b>-으러</b>: 먹다 → 먹으러, 읽다 → 읽으러, 받다 → 받으러.',
        'La destinazione prende 에: <span class="f">도서관에 공부하러 가요</span> «vado in biblioteca a studiare». In italiano l’ordine è invertito: in coreano prima la destinazione, poi lo scopo, poi il verbo di movimento.'
      ],
      tabella: { cap: ['Dizionario', 'Regola', 'Esempio'], righe: [['공부하다', 'vocale + 러', '공부하러 가요 — vado a studiare'], ['만나다', 'vocale + 러', '친구를 만나러 가요 — vado a incontrare un’amica'], ['사다', 'vocale + 러', '과일을 사러 가요 — vado a comprare la frutta'], ['먹다', 'consonante + 으러', '밥을 먹으러 가요 — vado a mangiare'], ['읽다', 'consonante + 으러', '책을 읽으러 도서관에 가요 — vado in biblioteca a leggere']] },
      esempi: [
        { ko: '도서관에 공부하러 가요.', rom: 'doseogwane gongbuhareo gayo.', it: 'Vado in biblioteca a studiare.' },
        { ko: '커피를 마시러 카페에 가요.', rom: 'keopireul masireo kape-e gayo.', it: 'Vado al bar a bere un caffè.' },
        { ko: '친구를 만나러 와요.', rom: 'chingureul mannareo wayo.', it: 'Vengo a incontrare un’amica.' }
      ]
    },
    {
      titolo: 'Se, quando: -(으)면',
      corpo: [
        'La desinenza <b>-(으)면</b> significa «se» o «quando» e introduce una condizione: <b>시간이 있으면 같이 가요</b> «se hai tempo, andiamo insieme»; <b>비가 오면 집에 있어요</b> «se piove, resto a casa».',
        'Dopo una radice in vocale si usa <b>-면</b>: 가다 → 가면, 보다 → 보면, 오다 → 오면. Dopo una consonante si usa <b>-으면</b>: 먹다 → 먹으면, 읽다 → 읽으면, 있다 → 있으면.',
        'I verbi con radice in <b>ㄹ</b> perdono ㄹ: 살다 → <b>살면</b> (se vivo), 만들다 → <b>만들면</b> (se faccio).'
      ],
      tabella: { cap: ['Dizionario', 'Regola', 'Forma'], righe: [['가다', 'vocale + 면', '가면'], ['오다', 'vocale + 면', '오면'], ['있다', 'consonante + 으면', '있으면'], ['먹다', 'consonante + 으면', '먹으면'], ['읽다', 'consonante + 으면', '읽으면'], ['살다', 'ㄹ cade', '살면']] },
      esempi: [
        { ko: '시간이 있으면 같이 가요.', rom: 'sigani isseumyeon gachi gayo.', it: 'Se hai tempo, andiamo insieme.' },
        { ko: '비가 오면 집에 있어요.', rom: 'biga omyeon jibe isseoyo.', it: 'Se piove, resto a casa.' },
        { ko: '돈이 있으면 사요.', rom: 'doni isseumyeon sayo.', it: 'Se ho i soldi, lo compro.' }
      ]
    },
    {
      titolo: 'Da … a …: 에서 …까지 e 걸어서',
      corpo: [
        '<b>에서</b> segna il punto di partenza («da»), <b>까지</b> il punto di arrivo («fino a»): <span class="f">집에서 학교까지</span> «da casa fino a scuola».',
        '<b>걸어서</b> significa «a piedi» (da 걷다, camminare): <span class="f">집에서 학교까지 걸어서 가요</span> «da casa a scuola vado a piedi».',
        'Per i mezzi si usa <b>(으)로</b>: 버스로 가요 (vado in autobus), 지하철로 가요 (vado in metropolitana).'
      ],
      esempi: [
        { ko: '집에서 학교까지 걸어서 가요.', rom: 'jibeseo hakgyokkaji georeoseo gayo.', it: 'Da casa a scuola vado a piedi.' },
        { ko: '서울에서 부산까지 기차로 가요.', rom: 'Seour-eseo Busankkaji gicharo gayo.', it: 'Da Seoul a Busan vado in treno.', nota: '기차 = treno; (으)로 indica il mezzo.' },
        { ko: '아침에 집에서 도서관까지 걸어서 가요.', rom: 'achime jibeseo doseogwankkaji georeoseo gayo.', it: 'La mattina vado a piedi da casa fino alla biblioteca.' }
      ]
    }
  ],
  vocabolario: [
    { ko: '위', rom: 'wi', it: 'sopra, parte superiore', exKo: '책상 위에 책이 있어요.', exRom: 'chaeksang wie chaegi isseoyo.', exIt: 'Sulla scrivania c’è un libro.' },
    { ko: '아래', rom: 'arae', it: 'sotto, parte inferiore', exKo: '침대 아래에 가방이 있어요.', exRom: 'chimdae arae-e gabangi isseoyo.', exIt: 'Sotto il letto c’è una borsa.' },
    { ko: '앞', rom: 'ap', it: 'davanti', exKo: '집 앞에 편의점이 있어요.', exRom: 'jip ape pyeonuijeomi isseoyo.', exIt: 'Davanti a casa c’è un minimarket.' },
    { ko: '뒤', rom: 'dwi', it: 'dietro', exKo: '학교 뒤에 공원이 있어요.', exRom: 'hakgyo dwie gongwoni isseoyo.', exIt: 'Dietro la scuola c’è un parco.' },
    { ko: '옆', rom: 'yeop', it: 'accanto, fianco', exKo: '침대 옆에 책상이 있어요.', exRom: 'chimdae yeope chaeksangi isseoyo.', exIt: 'Accanto al letto c’è una scrivania.' },
    { ko: '안', rom: 'an', it: 'dentro', exKo: '가방 안에 책이 있어요.', exRom: 'gabang ane chaegi isseoyo.', exIt: 'Dentro la borsa c’è un libro.' },
    { ko: '밖', rom: 'bak', it: 'fuori', exKo: '집 밖에 고양이가 있어요.', exRom: 'jip bakke goyangi-ga isseoyo.', exIt: 'Fuori casa c’è un gatto.' },
    { ko: '살아요', rom: 'sarayo', it: 'abito, vivo (살다)', exKo: '저는 서울에 살아요.', exRom: 'jeoneun Seoure sarayo.', exIt: 'Abito a Seoul.' },
    { ko: '아파트', rom: 'apateu', it: 'appartamento', exKo: '우리 집은 아파트예요.', exRom: 'uri jibeun apateuyeyo.', exIt: 'Casa nostra è un appartamento.' },
    { ko: '방', rom: 'bang', it: 'camera, stanza', exKo: '제 방은 작아요.', exRom: 'je bangeun jagayo.', exIt: 'La mia camera è piccola.' },
    { ko: '작아요', rom: 'jagayo', it: 'è piccolo (작다)', exKo: '부엌은 작아요.', exRom: 'bueokeun jagayo.', exIt: 'La cucina è piccola.' },
    { ko: '커요', rom: 'keoyo', it: 'è grande (크다)', exKo: '도서관은 정말 커요.', exRom: 'doseogwaneun jeongmal keoyo.', exIt: 'La biblioteca è davvero grande.' },
    { ko: '부엌', rom: 'bueok', it: 'cucina (ambiente)', exKo: '부엌에 식탁이 있어요.', exRom: 'bueoke siktagi isseoyo.', exIt: 'In cucina c’è il tavolo da pranzo.' },
    { ko: '화장실', rom: 'hwajangsil', it: 'bagno', exKo: '화장실이 어디예요?', exRom: 'hwajangsiri eodiyeyo?', exIt: 'Dov’è il bagno?', notaLessico: '어디예요? «dov’è?» è utilissimo: lo userai spesso.' },
    { ko: '시장', rom: 'sijang', it: 'mercato', exKo: '시장에서 과일을 사요.', exRom: 'sijang-eseo gwailleul sayo.', exIt: 'Al mercato compro la frutta.' },
    { ko: '병원', rom: 'byeongwon', it: 'ospedale, studio medico', exKo: '병원에 가요.', exRom: 'byeongwone gayo.', exIt: 'Vado dal medico.' },
    { ko: '은행', rom: 'eunhaeng', it: 'banca', exKo: '은행 옆에 병원이 있어요.', exRom: 'eunhaeng yeope byeongwoni isseoyo.', exIt: 'Accanto alla banca c’è un ospedale.' },
    { ko: '편의점', rom: 'pyeonuijeom', it: 'minimarket, negozio di vicinato', exKo: '집 앞에 편의점이 있어요.', exRom: 'jip ape pyeonuijeomi isseoyo.', exIt: 'Davanti a casa c’è un minimarket.' },
    { ko: '고양이', rom: 'goyangi', it: 'gatto', exKo: '고양이가 침대 아래에 있어요.', exRom: 'goyangi-ga chimdae arae-e isseoyo.', exIt: 'Il gatto è sotto il letto.' },
    { ko: '걸어서', rom: 'georeoseo', it: 'a piedi', exKo: '학교까지 걸어서 가요.', exRom: 'hakgyokkaji georeoseo gayo.', exIt: 'Vado a scuola a piedi.' }
  ],
  lettura: {
    formato: {"f":"guide","m":{"h":"우리 동네","places":["우리 집","시장과 편의점",null],"tip":2}},
    titolo: '우리 동네', sottotitolo: 'Il mio quartiere (A2)',
    intro: 'Leggi e individua i luoghi: 옆, 앞, 위, 아래, 밖. Poi prova a descrivere il tuo quartiere.',
    paragrafi: [
      { ko: '우리 집은 학교 옆에 있어요. 집 앞에 작은 시장이 있어요.', it: 'Casa mia è accanto alla scuola. Davanti a casa c’è un piccolo mercato.' },
      { ko: '아침에 시장에 가서 과일을 사요. 그리고 병원 옆에 편의점이 있어요.', it: 'La mattina vado al mercato e compro la frutta. E accanto allo studio medico c’è un minimarket.' },
      { ko: '주말에는 도서관에 공부하러 가요. 집에서 도서관까지 걸어서 가요. 도서관은 정말 커요.', it: 'Nel fine settimana vado in biblioteca a studiare. Da casa alla biblioteca vado a piedi. La biblioteca è davvero grande.' }
    ],
    glossario: [
      { ko: '동네', rom: 'dongne', it: 'quartiere' },
      { ko: '우리', rom: 'uri', it: 'nostro; 우리 집 = casa mia/nostra' },
      { ko: '작은', rom: 'jageun', it: 'piccolo, piccola (davanti a un nome)' },
      { ko: '시장', rom: 'sijang', it: 'mercato' },
      { ko: '가서', rom: 'gaseo', it: 'andando (e poi)' },
      { ko: '과일', rom: 'gwail', it: 'frutta' },
      { ko: '옆', rom: 'yeop', it: 'accanto' },
      { ko: '병원', rom: 'byeongwon', it: 'ospedale, studio medico' },
      { ko: '편의점', rom: 'pyeonuijeom', it: 'minimarket' },
      { ko: '공부하러', rom: 'gongbuhareo', it: 'per studiare' },
      { ko: '걸어서', rom: 'georeoseo', it: 'a piedi' },
      { ko: '커요', rom: 'keoyo', it: 'è grande' }
    ]
  },
  scrittura: {
    consegna: 'Descrivi la tua camera e il tuo quartiere in quattro o cinque frasi: cosa c’è intorno a casa, cosa c’è vicino al tuo tavolo, dove vai per studiare o comprare.',
    passi: ['Comincia con 우리 집은 …에 있어요.', 'Usa 위에, 아래에, 옆에, 앞에 con 있어요.', 'Aggiungi un luogo del quartiere: 집 앞에 …이/가 있어요.', 'Chiudi con un movimento: …에 공부하러 가요 / 사러 가요.'],
    frasi: [
      { ko: '침대 옆에 책상이 있어요.', rom: 'chimdae yeope chaeksangi isseoyo.', it: 'Accanto al letto c’è una scrivania.' },
      { ko: '책상 위에 컴퓨터가 있어요.', rom: 'chaeksang wie keompyuteoga isseoyo.', it: 'Sulla scrivania c’è il computer.' },
      { ko: '집 앞에 편의점이 있어요.', rom: 'jip ape pyeonuijeomi isseoyo.', it: 'Davanti a casa c’è un minimarket.' },
      { ko: '도서관에 공부하러 가요.', rom: 'doseogwane gongbuhareo gayo.', it: 'Vado in biblioteca a studiare.' },
      { ko: '시장에 과일을 사러 가요.', rom: 'sijange gwaireul sareo gayo.', it: 'Vado al mercato a comprare la frutta.' }
    ],
    esempio: { ko: '우리 집은 아파트예요. 제 방은 작아요. 침대 옆에 책상이 있어요. 책상 위에 컴퓨터가 있어요. 집 앞에 편의점이 있어요. 주말에는 도서관에 공부하러 걸어서 가요.', it: 'Casa nostra è un appartamento. La mia camera è piccola. Accanto al letto c’è la scrivania. Sulla scrivania c’è il computer. Davanti a casa c’è un minimarket. Nel fine settimana vado in biblioteca a studiare, a piedi.' }
  },
  esercizi: [
    { tipo: 'scelta', d: 'Quale frase vuol dire «il gatto è sotto il letto»?', opzioni: ['고양이가 침대 아래에 있어요.', '고양이가 침대 위에 있어요.', '고양이가 침대 앞에 있어요.', '고양이가 침대 뒤에 있어요.'], giusta: 0, spiegazione: '<b>아래</b> = sotto. <b>위</b> = sopra, <b>앞</b> = davanti, <b>뒤</b> = dietro.' },
    { tipo: 'scelta', d: 'Vuoi dire «vado in biblioteca a studiare». Quale frase è giusta?', opzioni: ['공부하러 도서관에 가요.', '공부해요 도서관에 가요.', '공부하러 도서관에 와요.', '공부하으면 도서관에 가요.'], giusta: 0, spiegazione: '<b>-(으)러 가요</b> esprime lo scopo del movimento: 공부하다 → 공부하러. 와요 sarebbe «vengo a studiare».' },
    { tipo: 'scelta', d: 'Come si dice «se piove»?', opzioni: ['비가 오면', '비가 오으면', '비가 오러', '비가 와면'], giusta: 0, spiegazione: '오다 ha la radice in vocale 오-: si aggiunge <b>-면</b> → 오면.' },
    { tipo: 'completa', d: 'Completa: <b>책상 ___ 책이 있어요.</b> (sopra)', risposte: ['위에', '위'], parole: ['위에', '아래에', '옆에', '앞에'], spiegazione: '위 + 에 = <b>위에</b> «sopra (a)».' },
    { tipo: 'completa', d: 'Completa: <b>시간이 ___ 같이 가요.</b> (있으면: «se c’è tempo»)', risposte: ['있으면'], parole: ['있으면', '있어요', '있으러', '있어서'], spiegazione: '있다 finisce in consonante (ㅆ): si aggiunge <b>-으면</b> → 있으면.' },
    { tipo: 'completa', d: 'Completa: <b>커피를 마시___ 카페에 가요.</b> (per bere un caffè)', risposte: ['러'], parole: ['러', '으러', '면', '서'], spiegazione: 'La radice 마시- finisce in vocale, quindi si usa <b>-러</b>.' },
    { tipo: 'completa', d: 'Completa: <b>집___ 학교까지 걸어서 가요.</b> (da casa)', risposte: ['에서'], parole: ['에서', '에', '까지', '를'], spiegazione: '<b>에서</b> indica il punto di partenza («da»), <b>까지</b> il punto di arrivo («fino a»).' },
    { tipo: 'abbina', d: 'Abbina ogni parola di posizione al suo significato.', coppie: [['위', 'sopra'], ['아래', 'sotto'], ['앞', 'davanti'], ['뒤', 'dietro'], ['옆', 'accanto'], ['안', 'dentro']], spiegazione: 'Tutte si usano con 에: 위에, 아래에, 앞에, 뒤에, 옆에, 안에.' },
    { tipo: 'riordina', d: 'Riordina le parole per formare una frase.', parole: ['컴퓨터가', '위에', '있어요.', '책상'], frase: '책상 위에 컴퓨터가 있어요.', it: 'Sulla scrivania c’è un computer.', spiegazione: 'Luogo + 에 + cosa che c’è + 있어요.' },
    { tipo: 'ascolto', audio: '집 앞에 편의점이 있어요.', audioRom: 'jip ape pyeonuijeomi isseoyo.', d: 'Dove si trova il minimarket?', opzioni: ['Davanti a casa', 'Dietro casa', 'Sopra casa', 'In casa'], giusta: 0, spiegazione: '<b>집 앞에</b> = davanti a casa; <b>편의점</b> = minimarket.' },
    { tipo: 'pronuncia', frase: '집에서 도서관까지 걸어서 가요', rom: 'jibeseo doseogwankkaji georeoseo gayo', it: 'Da casa alla biblioteca vado a piedi.', nota: '도서관까지 si legge «do-seo-gwan-kka-ji»: dopo il batchim ㄴ la ㄲ si sente tesa; 걸어서 è «geo-reo-seo».' }
  ]
};

UNITA['a2-2'].esercizi.push(
  { tipo: 'trasforma', d: 'Unisci le due frasi.', da: '책을 사요. 서점에 가요.', istruzione: 'Usa -(으)러 가다: «Vado in libreria a comprare un libro».', risposte: ['책을 사러 서점에 가요.', '서점에 책을 사러 가요.'], spiegazione: '사다 → 사 + <b>러 가요</b>; la destinazione si mette con 에: 서점에 가요.' },
  { tipo: 'correggi', d: 'Trova la parola sbagliata nella frase.', frase: ['집에', '학교까지', '걸어서', '가요'], giusta: 0, correzione: '집에서 학교까지 걸어서 가요.', spiegazione: 'Il punto di partenza si esprime con <b>에서</b>: 집에서 학교까지 «da casa a scuola».' }
);
