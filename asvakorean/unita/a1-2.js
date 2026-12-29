/* asvakorean., unità 2 (A1). © 2026 Aldo Dadone, CC BY-NC-SA 4.0 */
UNITA['a1-2'] = {
  id: 'a1-2', livello: 'A1', n: 2,
  titolo: 'Cose e persone', titoloKo: '이것저것', rom: 'igeotjeogeot',
  sottotitolo: 'Dimostrativi, esistenza e possesso',
  obiettivi: [
    'Indicare le cose con 이거, 그거, 저거 e 이/그/저 davanti a un nome.',
    'Chiedere «che cos’è?» e rispondere.',
    'Dire che c’è o non c’è, che si ha o non si ha, con 있어요/없어요.',
    'Aggiungere un elemento con «anche» (도).'
  ],
  lezione: {
    formato: {"f":"dialogo","m":{}},
    titolo: 'In cartoleria',
    sottotitolo: 'Minsu vuole comprare una matita e una penna.',
    intro: 'Minsu entra in una cartoleria. Segui il dialogo: i dimostrativi cambiano a seconda di dove si trova l’oggetto.',
    battute: [
      { chi: '점원', ko: '어서 오세요!', rom: 'eoseo oseyo!', it: 'Benvenuto!' },
      { chi: '민수', ko: '안녕하세요? 이거 뭐예요?', rom: 'annyeonghaseyo? igeo mwoyeyo?', it: 'Buongiorno. Cos’è questo?' },
      { chi: '점원', ko: '그거는 연필이에요.', rom: 'geugeoneun yeonpil-ieyo.', it: 'Quello lì (vicino a te) è una matita.' },
      { chi: '민수', ko: '저거도 연필이에요?', rom: 'jeogeodo yeonpil-ieyo?', it: 'Anche quello laggiù è una matita?' },
      { chi: '점원', ko: '아니요, 저거는 볼펜이에요.', rom: 'aniyo, jeogeoneun bolpen-ieyo.', it: 'No, quello è una penna.' },
      { chi: '민수', ko: '그럼 이 연필 주세요. 볼펜도 주세요.', rom: 'geureom i yeonpil juseyo. bolpendo juseyo.', it: 'Allora mi dia questa matita. Mi dia anche la penna.' },
      { chi: '점원', ko: '네, 여기 있어요.', rom: 'ne, yeogi isseoyo.', it: 'Sì, ecco qua.' }
    ],
    note: [
      { titolo: 'Formule da ricordare', testo: '<b>어서 오세요</b> è il benvenuto dei negozi. <b>주세요</b> significa «per favore, mi dia»: lo ritroverai spiegato nell’unità 4. <b>여기 있어요</b> vuol dire «eccolo/eccola qui».' }
    ]
  },
  grammatica: [
    {
      titolo: 'I dimostrativi 이, 그, 저 e 것',
      corpo: [
        'I dimostrativi si scelgono in base alla distanza da chi parla e da chi ascolta: <b>이</b> = vicino a chi parla («questo»), <b>그</b> = vicino a chi ascolta («codesto»), <b>저</b> = lontano da entrambi («quello»).',
        'Con la parola <b>것</b> («cosa») nascono <b>이거, 그거, 저거</b> (forme contratte di 이것, 그것, 저것), usate da sole come pronomi: <span class="f">이거 뭐예요?</span> «cos’è questo?».',
        'Davanti a un nome, invece, si usano da soli come aggettivi: <span class="f">이 책</span>, <span class="f">그 가방</span>, <span class="f">저 사람</span>. In coreano l’aggettivo dimostrativo viene sempre prima del nome.'
      ],
      tabella: { cap: ['Vicino a chi parla', 'Vicino a chi ascolta', 'Lontano'], righe: [['이거 (이것)', '그거 (그것)', '저거 (저것)'], ['이 책', '그 책', '저 책'], ['이 사람', '그 사람', '저 사람']] },
      esempi: [
        { ko: '이거 뭐예요?', rom: 'igeo mwoyeyo?', it: 'Cos’è questo?' },
        { ko: '저거는 연필이에요.', rom: 'jeogeoneun yeonpil-ieyo.', it: 'Quello laggiù è una matita.' },
        { ko: '그 가방이에요?', rom: 'geu gabang-ieyo?', it: 'È codesta borsa?' }
      ]
    },
    {
      titolo: 'C’è e non c’è: 있어요 / 없어요',
      corpo: [
        'I verbi <b>있다</b> («esserci, avere») e <b>없다</b> («non esserci, non avere») al presente cortese diventano <b>있어요</b> e <b>없어요</b>.',
        'La cosa che c’è o che si possiede prende la particella di soggetto <b>이/가</b>: <span class="f">책이 있어요</span> «c’è un libro / ho un libro»; <span class="f">시간이 없어요</span> «non ho tempo».',
        'Per mettere a confronto o cambiare argomento si usa invece <b>은/는</b>: <span class="f">텔레비전은 없어요</span> «la televisione, invece, non c’è».'
      ],
      esempi: [
        { ko: '커피가 있어요?', rom: 'keopiga isseoyo?', it: 'C’è del caffè?' },
        { ko: '아니요, 커피가 없어요.', rom: 'aniyo, keopiga eopseoyo.', it: 'No, non c’è caffè.' },
        { ko: '저는 시간이 없어요.', rom: 'jeoneun sigani eopseoyo.', it: 'Non ho tempo.' },
        { ko: '책상 위에 연필이 있어요.', rom: 'chaeksang wie yeonpiri isseoyo.', it: 'Sulla scrivania c’è una matita.', nota: '위에 = «sopra (a)»: nome + 위에 + 있어요.' }
      ]
    },
    {
      titolo: 'Anche: la particella 도',
      corpo: [
        'La particella <b>도</b> significa «anche, pure» e si mette al posto di 은/는 o 이/가: <span class="f">저도 학생이에요</span> «anch’io sono studente»; <span class="f">커피도 있어요</span> «c’è anche il caffè».',
        'Attenzione a non usare due particelle insieme: non si dice <span class="f">저는도</span>, ma solo <b>저도</b>.'
      ],
      esempi: [
        { ko: '저도 학생이에요.', rom: 'jeodo haksaeng-ieyo.', it: 'Anch’io sono studente.' },
        { ko: '가방도 있어요.', rom: 'gabangdo isseoyo.', it: 'C’è anche una borsa.' },
        { ko: '물도 주세요.', rom: 'muldo juseyo.', it: 'Mi dia anche dell’acqua.' }
      ]
    }
  ],
  vocabolario: [
    { ko: '이거', rom: 'igeo', it: 'questo, questa (cosa)', exKo: '이거 뭐예요?', exRom: 'igeo mwoyeyo?', exIt: 'Cos’è questo?' },
    { ko: '그거', rom: 'geugeo', it: 'codesto, codesta (cosa)', exKo: '그거는 연필이에요.', exRom: 'geugeoneun yeonpil-ieyo.', exIt: 'Codesto è una matita.' },
    { ko: '저거', rom: 'jeogeo', it: 'quello, quella (cosa)', exKo: '저거는 볼펜이에요.', exRom: 'jeogeoneun bolpen-ieyo.', exIt: 'Quello è una penna.' },
    { ko: '뭐예요?', rom: 'mwoyeyo?', it: 'cos’è? che cosa?', exKo: '이름이 뭐예요?', exRom: 'ireumi mwoyeyo?', exIt: 'Come ti chiami? (lett. «qual è il nome?»)' },
    { ko: '있어요', rom: 'isseoyo', it: 'c’è, ci sono; ho', exKo: '방에 책상이 있어요.', exRom: 'bange chaeksangi isseoyo.', exIt: 'In camera c’è una scrivania.' },
    { ko: '없어요', rom: 'eopseoyo', it: 'non c’è, non ci sono; non ho', exKo: '시간이 없어요.', exRom: 'sigani eopseoyo.', exIt: 'Non ho tempo.' },
    { ko: '책', rom: 'chaek', it: 'libro', exKo: '이 책이에요.', exRom: 'i chaeg-ieyo.', exIt: 'È questo libro.' },
    { ko: '가방', rom: 'gabang', it: 'borsa', exKo: '가방이 없어요.', exRom: 'gabangi eopseoyo.', exIt: 'La borsa non c’è.' },
    { ko: '휴대폰', rom: 'hyudaepon', it: 'cellulare', exKo: '휴대폰이 있어요?', exRom: 'hyudaeponi isseoyo?', exIt: 'Hai il cellulare?' },
    { ko: '연필', rom: 'yeonpil', it: 'matita', exKo: '연필이 책상 위에 있어요.', exRom: 'yeonpiri chaeksang wie isseoyo.', exIt: 'La matita è sulla scrivania.' },
    { ko: '볼펜', rom: 'bolpen', it: 'penna a sfera', exKo: '볼펜도 주세요.', exRom: 'bolpendo juseyo.', exIt: 'Mi dia anche la penna.' },
    { ko: '커피', rom: 'keopi', it: 'caffè', exKo: '커피가 있어요?', exRom: 'keopiga isseoyo?', exIt: 'C’è del caffè?' },
    { ko: '물', rom: 'mul', it: 'acqua', exKo: '물 주세요.', exRom: 'mul juseyo.', exIt: 'Mi dia dell’acqua, per favore.' },
    { ko: '친구', rom: 'chingu', it: 'amico, amica', exKo: '친구가 있어요.', exRom: 'chinguga isseoyo.', exIt: 'Ho un amico / c’è un amico.' },
    { ko: '어서 오세요', rom: 'eoseo oseyo', it: 'benvenuto, benvenuta (al negozio)', exKo: '어서 오세요!', exRom: 'eoseo oseyo!', exIt: 'Benvenuto!' }
  ],
  lettura: {
    formato: {"f":"bolig","m":{"loc":"서울 · 우리 집","price":"작은 방","per":"1인용","h":"제 방","chips":["책상","침대","가방","휴대폰"],"who":"에밀리아","role":"방 주인"}},
    titolo: '제 방', sottotitolo: 'La mia camera (A1)',
    intro: 'Un testo semplice per ripassare 있어요/없어요, 도 e i dimostrativi. Apri la traduzione dopo aver letto il coreano.',
    paragrafi: [
      { ko: '여기는 제 방이에요. 방에 책상과 침대가 있어요.', it: 'Questa è la mia camera. In camera ci sono una scrivania e un letto.' },
      { ko: '책상 위에 책과 연필이 있어요. 가방도 있어요. 공책은 없어요.', it: 'Sulla scrivania ci sono libri e matite. C’è anche la borsa. Quaderni non ce ne sono.' },
      { ko: '텔레비전은 없어요. 그런데 휴대폰은 있어요.', it: 'La televisione non c’è. Però il cellulare c’è.' }
    ],
    glossario: [
      { ko: '여기', rom: 'yeogi', it: 'qui; questo posto' },
      { ko: '제', rom: 'je', it: 'mio, mia (forma umile di 나의)' },
      { ko: '방', rom: 'bang', it: 'camera, stanza' },
      { ko: '책상', rom: 'chaeksang', it: 'scrivania' },
      { ko: '침대', rom: 'chimdae', it: 'letto' },
      { ko: '위에', rom: 'wie', it: 'sopra (a)' },
      { ko: '공책', rom: 'gongchaek', it: 'quaderno' },
      { ko: '텔레비전', rom: 'tellebijyeon', it: 'televisione' },
      { ko: '그런데', rom: 'geureonde', it: 'ma, però, comunque' }
    ]
  },
  scrittura: {
    consegna: 'Descrivi la tua scrivania o la tua borsa in tre o quattro frasi: di’ cosa c’è, cosa non c’è e aggiungi qualcosa con 도.',
    passi: ['Comincia con 여기는 제 …이에요/예요.', 'Usa …이/가 있어요 per le cose che ci sono.', 'Usa …은/는 없어요 per ciò che non c’è.', 'Aggiungi una cosa in più con 도 (…도 있어요).'],
    frasi: [
      { ko: '여기는 제 책상이에요.', rom: 'yeogineun je chaeksang-ieyo.', it: 'Questa è la mia scrivania.' },
      { ko: '책상 위에 책이 있어요.', rom: 'chaeksang wie chaegi isseoyo.', it: 'Sulla scrivania c’è un libro.' },
      { ko: '연필도 있어요.', rom: 'yeonpildo isseoyo.', it: 'C’è anche una matita.' },
      { ko: '커피는 없어요.', rom: 'keopineun eopseoyo.', it: 'Il caffè non c’è.' }
    ],
    esempio: { ko: '여기는 제 가방이에요. 가방에 책과 공책이 있어요. 연필도 있어요. 그런데 커피는 없어요.', it: 'Questa è la mia borsa. Nella borsa ci sono un libro e un quaderno. C’è anche una matita. Però il caffè non c’è.' }
  },
  esercizi: [
    { tipo: 'scelta', d: 'Vuoi chiedere «cos’è questo?» indicando un oggetto vicino a te.', opzioni: ['이거 뭐예요?', '그거 뭐예요?', '저거 뭐예요?', '이거 있어요?'], giusta: 0, spiegazione: '<b>이거</b> indica ciò che è vicino a chi parla: «questo». <b>그거</b> è vicino a chi ascolta, <b>저거</b> è lontano da entrambi.' },
    { tipo: 'scelta', d: 'Scegli la forma giusta: <b>커피___ 있어요.</b>', opzioni: ['가', '를', '는', '에'], giusta: 0, spiegazione: '커피 finisce in vocale ed è il soggetto di 있어요: si usa <b>가</b>, cioè 커피가 있어요.' },
    { tipo: 'scelta', d: '«Non c’è / non ho» si dice…', opzioni: ['없어요', '있어요', '아니에요', '여기요'], giusta: 0, spiegazione: '<b>없어요</b> = non c’è, non ho. <b>있어요</b> = c’è, ho. <b>아니에요</b> = non è. <b>여기요</b> = eccomi / ecco qui.' },
    { tipo: 'completa', d: 'Completa: <b>저___ 학생이에요.</b> («anch’io sono studente»)', risposte: ['도'], parole: ['도', '는', '가', '은'], spiegazione: '<b>도</b> significa «anche» e sostituisce la particella di tema: 저도 학생이에요.' },
    { tipo: 'completa', d: 'Completa: <b>책상 위___ 책이 있어요.</b> (sopra)', risposte: ['에'], parole: ['에', '를', '도', '가'], spiegazione: 'Per dire dove si trova qualcosa si usa <b>에</b>: 위에 = «sopra (a)».' },
    { tipo: 'completa', d: '«Questo libro»: ___ 책. Scrivi il dimostrativo.', risposte: ['이'], parole: ['이', '그', '저', '도'], spiegazione: '<b>이</b> = questo, vicino a chi parla. <b>그</b> = codesto, <b>저</b> = quello lontano.' },
    { tipo: 'abbina', d: 'Abbina ogni parola al suo significato.', coppie: [['이거', 'questo (cosa)'], ['그거', 'codesto (cosa)'], ['저거', 'quello (cosa)'], ['있어요', 'c’è, ho'], ['없어요', 'non c’è, non ho']], spiegazione: 'I dimostrativi con 거 si usano da soli; quelli con 책, 가방, 사람 stanno davanti al nome.' },
    { tipo: 'riordina', d: 'Riordina le parole per formare una domanda.', parole: ['뭐예요?', '이거'], frase: '이거 뭐예요?', it: 'Cos’è questo?', spiegazione: 'Il dimostrativo apre la domanda, il verbo 뭐예요 sta alla fine.' },
    { tipo: 'ascolto', audio: '저거는 볼펜이에요.', audioRom: 'jeogeoneun bolpen-ieyo.', d: 'Di quale oggetto parla la frase?', opzioni: ['Una penna lontana', 'Una matita vicina', 'Una borsa codesta', 'Un libro'], giusta: 0, spiegazione: '<b>저거는</b> = quella cosa lontana; <b>볼펜</b> = penna a sfera.' },
    { tipo: 'pronuncia', frase: '이거 뭐예요?', rom: 'igeo mwoyeyo?', it: 'Cos’è questo?', nota: 'Prova a dire «i-go mwo-ye-yo»: la vocale di 뭐 è una «wo» (u + o), e 예요 si sente come «ye-yo».' }
  ]
};
