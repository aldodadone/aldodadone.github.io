/* asvakorean., unità 4 (A1). © 2026 Aldo Dadone, CC BY-NC-SA 4.0 */
UNITA['a1-4'] = {
  id: 'a1-4', livello: 'A1', n: 4,
  titolo: 'A tavola', titoloKo: '식당에서', rom: 'sikdang-eseo',
  sottotitolo: 'Ordinare, desideri, negazione e numeri nativi',
  obiettivi: [
    'Esprimere un desiderio con -고 싶어요.',
    'Negare con 안 e 못.',
    'Ordinare con nome + 주세요 e i numeri nativi con i contatori 개, 잔, 명.',
    'Scegliere e ordinare al ristorante in un dialogo semplice.'
  ],
  lezione: {
    formato: {"f":"dialogo","m":{}},
    titolo: 'Al ristorante',
    sottotitolo: 'Emilia ordina il pranzo in un ristorante coreano.',
    intro: 'Segui l’ordinazione. Nota le parole della cortesia a tavola e i contatori dei numeri nativi.',
    battute: [
      { chi: '직원', ko: '안녕하세요? 뭐 먹고 싶어요?', rom: 'annyeonghaseyo? mwo meokgo sipeoyo?', it: 'Buongiorno. Cosa desidera mangiare?' },
      { chi: '에밀리아', ko: '저는 비빔밥을 먹고 싶어요.', rom: 'jeoneun bibimbabeul meokgo sipeoyo.', it: 'Vorrei mangiare il bibimbap.' },
      { chi: '직원', ko: '비빔밥이 매워요?', rom: 'bibimbabi maewoyo?', it: 'Il bibimbap è piccante?' },
      { chi: '에밀리아', ko: '아니요, 안 매워요. 정말 맛있어요!', rom: 'aniyo, an maewoyo. jeongmal masisseoyo!', it: 'No, non è piccante. È davvero buono!' },
      { chi: '에밀리아', ko: '김치찌개 하나 주세요. 비빔밥도 하나 주세요.', rom: 'gimchijjigae hana juseyo. bibimbapdo hana juseyo.', it: 'Mi dia uno stufato di kimchi. Mi dia anche un bibimbap.' },
      { chi: '직원', ko: '네, 잠시만 기다려 주세요.', rom: 'ne, jamsiman gidaryeo juseyo.', it: 'Sì, attenda un momento, per favore.' },
      { chi: '직원', ko: '여기 김치찌개예요. 맛있게 드세요!', rom: 'yeogi gimchijjigae-yeyo. masitge deuseyo!', it: 'Ecco lo stufato di kimchi. Buon appetito!' },
      { chi: '에밀리아', ko: '감사합니다. 정말 맛있어요!', rom: 'gamsahamnida. jeongmal masisseoyo!', it: 'Grazie. È davvero buono!' }
    ],
    note: [
      { titolo: 'Formule del ristorante', testo: '<b>잠시만 기다려 주세요</b> = «attenda un momento, per favore». <b>맛있게 드세요</b> = «buon appetito» (letteralmente «mangi con gusto», con il verbo onorifico 드시다). <b>여기 …예요</b> = «ecco …», usato quando si porta il piatto.' },
      { titolo: 'Piccante o no?', testo: 'In coreano «piccante» è <b>매워요</b>, dalla radice 매우- (맵다). La negazione si mette davanti: <b>안 매워요</b> «non è piccante».' }
    ]
  },
  grammatica: [
    {
      titolo: 'Volere: -고 싶어요',
      corpo: [
        'Per dire «voglio fare qualcosa» si attacca <b>-고 싶어요</b> alla radice del verbo: 먹다 → <b>먹고 싶어요</b> (voglio mangiare), 가다 → <b>가고 싶어요</b> (voglio andare), 주문하다 → <b>주문하고 싶어요</b> (voglio ordinare).',
        'La cosa che si vuole (o si vuole fare) è l’oggetto della frase e prende 을/를: <span class="f">비빔밥을 먹고 싶어요</span>.',
        'Per negare un desiderio si usa <b>-고 싶지 않아요</b>: <span class="f">집에 가고 싶지 않아요</span> «non voglio andare a casa».'
      ],
      esempi: [
        { ko: '저는 비빔밥을 먹고 싶어요.', rom: 'jeoneun bibimbabeul meokgo sipeoyo.', it: 'Voglio mangiare il bibimbap.' },
        { ko: '커피를 마시고 싶어요?', rom: 'keopireul masigo sipeoyo?', it: 'Vuoi bere un caffè?' },
        { ko: '집에 가고 싶어요.', rom: 'jibe gago sipeoyo.', it: 'Voglio andare a casa.' },
        { ko: '저는 고기를 먹고 싶지 않아요.', rom: 'jeoneun gogireul meokgo sipji anayo.', it: 'Non voglio mangiare carne.' }
      ]
    },
    {
      titolo: 'Negare: 안 e 못',
      corpo: [
        'Per negare un verbo o un aggettivo si mette <b>안</b> davanti: <span class="f">안 가요</span> (non vado), <span class="f">안 매워요</span> (non è piccante), <span class="f">안 먹어요</span> (non mangio).',
        'Per dire «non posso» (impossibilità) si mette <b>못</b> davanti al verbo: <span class="f">못 먹어요</span> «non posso mangiarlo» (per esempio perché è troppo piccante).',
        'Casi particolari: con 있다 si usa 없어요 (non 안 있어요); con 이다 si usa 아니에요 (non 안이에요).'
      ],
      esempi: [
        { ko: '김치찌개는 안 매워요.', rom: 'gimchijjigae-neun an maewoyo.', it: 'Lo stufato di kimchi non è piccante.' },
        { ko: '저는 매운 음식을 못 먹어요.', rom: 'jeoneun maeun eumsigeul mot meogeoyo.', it: 'Non riesco a mangiare cibi piccanti.', nota: '매운 음식 = «cibo piccante»: 매운 è la forma aggettivale di 맵다 davanti a un nome.' },
        { ko: '저는 술을 안 마셔요.', rom: 'jeoneun sureul an masyeoyo.', it: 'Non bevo alcolici.' }
      ]
    },
    {
      titolo: 'Chiedere: nome + 주세요',
      corpo: [
        'Per chiedere qualcosa in modo cortese si mette <b>주세요</b> dopo il nome, con o senza particella 을/를: <span class="f">물 주세요</span> / <span class="f">물을 주세요</span> «mi dia dell’acqua, per favore».',
        'Con il contatore, il numero viene prima del contatore e poi il nome: <span class="f">비빔밥 하나 주세요</span> «un bibimbap, per favore»; <span class="f">물 두 잔 주세요</span> «due bicchieri d’acqua, per favore».',
        'Con 도 («anche») l’ordine è: nome + 도 + numero + contatore + 주세요: <span class="f">볼펜도 하나 주세요</span> «mi dia anche una penna».'
      ],
      esempi: [
        { ko: '메뉴 주세요.', rom: 'menyu juseyo.', it: 'Il menù, per favore.' },
        { ko: '비빔밥 하나 주세요.', rom: 'bibimbap hana juseyo.', it: 'Un bibimbap, per favore.' },
        { ko: '물 두 잔 주세요.', rom: 'mul du jan juseyo.', it: 'Due bicchieri d’acqua, per favore.' }
      ]
    },
    {
      titolo: 'I numeri nativi e i contatori',
      corpo: [
        'Il coreano ha due sistemi di numeri. Per contare oggetti, bevande e persone si usano i <b>numeri nativi</b> (1–10): 하나, 둘, 셋, 넷, 다섯, 여섯, 일곱, 여덟, 아홉, 열. L’altro sistema, quello sino-coreano, serve per date, prezzi, numeri di telefono e si studia più avanti.',
        'Davanti a un contatore, 하나, 둘, 셋, 넷 si accorciano in <b>한, 두, 세, 네</b>: 한 개, 두 잔, 세 명. Da 다섯 in poi il numero non cambia.',
        'I contatori più comuni sono <b>개</b> (oggetti in genere), <b>잔</b> (bicchieri, tazze) e <b>명</b> (persone). Il contatore si mette dopo il numero: <span class="f">커피 두 잔</span>, <span class="f">학생 세 명</span>.'
      ],
      tabella: { cap: ['Numero', 'Davanti al contatore', 'Esempio'], righe: [['하나 (1)', '한', '한 개 — una cosa'], ['둘 (2)', '두', '두 잔 — due bicchieri'], ['셋 (3)', '세', '세 명 — tre persone'], ['넷 (4)', '네', '네 개 — quattro cose'], ['다섯 (5)', '다섯', '다섯 명 — cinque persone'], ['여섯 (6)', '여섯', '여섯 개 — sei cose'], ['열 (10)', '열', '열 잔 — dieci bicchieri']] },
      esempi: [
        { ko: '물 두 잔 주세요.', rom: 'mul du jan juseyo.', it: 'Due bicchieri d’acqua, per favore.' },
        { ko: '학생이 세 명 있어요.', rom: 'haksaengi se myeong isseoyo.', it: 'Ci sono tre studenti.' },
        { ko: '커피 한 잔 주세요.', rom: 'keopi han jan juseyo.', it: 'Un caffè, per favore.' }
      ]
    }
  ],
  vocabolario: [
    { ko: '메뉴', rom: 'menyu', it: 'menù', exKo: '메뉴 주세요.', exRom: 'menyu juseyo.', exIt: 'Il menù, per favore.' },
    { ko: '주문해요', rom: 'jumunhaeyo', it: 'ordino, ordina (주문하다)', exKo: '커피를 주문해요.', exRom: 'keopireul jumunhaeyo.', exIt: 'Ordino un caffè.' },
    { ko: '김치찌개', rom: 'gimchijjigae', it: 'stufato di kimchi', exKo: '김치찌개 하나 주세요.', exRom: 'gimchijjigae hana juseyo.', exIt: 'Uno stufato di kimchi, per favore.' },
    { ko: '비빔밥', rom: 'bibimbap', it: 'bibimbap (riso con verdure, carne e uovo)', exKo: '비빔밥을 먹고 싶어요.', exRom: 'bibimbabeul meokgo sipeoyo.', exIt: 'Voglio mangiare il bibimbap.' },
    { ko: '불고기', rom: 'bulgogi', it: 'bulgogi (carne marinata alla griglia)', exKo: '불고기도 주세요.', exRom: 'bulgogido juseyo.', exIt: 'Mi dia anche il bulgogi.' },
    { ko: '맛있어요', rom: 'masisseoyo', it: 'è buono, è delizioso', exKo: '정말 맛있어요!', exRom: 'jeongmal masisseoyo!', exIt: 'È davvero buono!' },
    { ko: '매워요', rom: 'maewoyo', it: 'è piccante (맵다)', exKo: '김치찌개가 매워요.', exRom: 'gimchijjigaega maewoyo.', exIt: 'Lo stufato di kimchi è piccante.' },
    { ko: '안', rom: 'an', it: 'non (negazione davanti al verbo)', exKo: '안 매워요.', exRom: 'an maewoyo.', exIt: 'Non è piccante.' },
    { ko: '못', rom: 'mot', it: 'non potere (impossibilità)', exKo: '저는 못 먹어요.', exRom: 'jeoneun mot meogeoyo.', exIt: 'Non posso mangiarlo.' },
    { ko: '하나', rom: 'hana', it: 'uno (numero nativo)', exKo: '비빔밥 하나 주세요.', exRom: 'bibimbap hana juseyo.', exIt: 'Un bibimbap, per favore.' },
    { ko: '둘', rom: 'dul', it: 'due (numero nativo)', exKo: '물 두 잔 주세요.', exRom: 'mul du jan juseyo.', exIt: 'Due bicchieri d’acqua, per favore.', notaLessico: 'Davanti al contatore 둘 diventa 두.' },
    { ko: '셋', rom: 'set', it: 'tre (numero nativo)', exKo: '학생이 세 명 있어요.', exRom: 'haksaengi se myeong isseoyo.', exIt: 'Ci sono tre studenti.', notaLessico: 'Davanti al contatore 셋 diventa 세.' },
    { ko: '개', rom: 'gae', it: 'contatore per oggetti', exKo: '사과 한 개 주세요.', exRom: 'sagwa han gae juseyo.', exIt: 'Una mela, per favore.' },
    { ko: '잔', rom: 'jan', it: 'contatore per bicchieri e tazze', exKo: '물 한 잔 주세요.', exRom: 'mul han jan juseyo.', exIt: 'Un bicchiere d’acqua, per favore.' },
    { ko: '명', rom: 'myeong', it: 'contatore per persone', exKo: '친구가 세 명 있어요.', exRom: 'chinguga se myeong isseoyo.', exIt: 'Ho tre amici.' },
    { ko: '많이', rom: 'manhi', it: 'molto, tanto', exKo: '물을 많이 마셔요.', exRom: 'mureul manhi masyeoyo.', exIt: 'Bevo molta acqua.' },
    { ko: '식당', rom: 'sikdang', it: 'ristorante', exKo: '식당에 가요.', exRom: 'sikdange gayo.', exIt: 'Vado al ristorante.' },
    { ko: '정말', rom: 'jeongmal', it: 'davvero, proprio', exKo: '정말 맛있어요.', exRom: 'jeongmal masisseoyo.', exIt: 'È davvero buono.' }
  ],
  lettura: {
    formato: {"f":"oppskrift","m":{"h":"점심시간","time":"한 시간","serves":"두 명","dish":"zuppa","ing":["비빔밥","김치찌개","물","커피","돈"],"steps":[0,1,2]}},
    titolo: '점심시간', sottotitolo: 'L’ora di pranzo (A1)',
    intro: 'Leggi il testo e cerca i verbi al presente (해요), le negazioni (안) e i contatori.',
    paragrafi: [
      { ko: '점심에 저는 식당에 가요. 식당에서 비빔밥을 먹어요. 비빔밥은 안 매워요. 정말 맛있어요.', it: 'A pranzo vado al ristorante. Al ristorante mangio il bibimbap. Il bibimbap non è piccante. È davvero buono.' },
      { ko: '친구는 김치찌개를 먹어요. 김치찌개는 매워요. 친구는 물을 많이 마셔요.', it: 'Il mio amico mangia lo stufato di kimchi. Lo stufato di kimchi è piccante. Il mio amico beve molta acqua.' },
      { ko: '저는 커피를 마시고 싶어요. 그런데 돈이 없어요. 그래서 물을 마셔요.', it: 'Io vorrei bere un caffè. Però non ho denaro. Quindi bevo acqua.' }
    ],
    glossario: [
      { ko: '점심', rom: 'jeomsim', it: 'pranzo' },
      { ko: '식당', rom: 'sikdang', it: 'ristorante' },
      { ko: '친구', rom: 'chingu', it: 'amico, amica' },
      { ko: '많이', rom: 'manhi', it: 'molto' },
      { ko: '마시고 싶어요', rom: 'masigo sipeoyo', it: 'voglio bere' },
      { ko: '그런데', rom: 'geureonde', it: 'però, ma' },
      { ko: '돈', rom: 'don', it: 'denaro, soldi' },
      { ko: '그래서', rom: 'geuraeseo', it: 'quindi, perciò' }
    ]
  },
  scrittura: {
    consegna: 'Sei al ristorante: scrivi cosa vuoi mangiare, ordina due cose con i contatori e aggiungi una cosa che non mangi (con 안 o 못).',
    passi: ['Di’ cosa vuoi mangiare: …을/를 먹고 싶어요.', 'Ordina due cose: … 하나 주세요, … 한 잔 주세요.', 'Aggiungi una negazione: …은/는 안 … oppure …을/를 못 먹어요.', 'Chiudi con 감사합니다.'],
    frasi: [
      { ko: '저는 비빔밥을 먹고 싶어요.', rom: 'jeoneun bibimbabeul meokgo sipeoyo.', it: 'Voglio mangiare il bibimbap.' },
      { ko: '비빔밥 하나 주세요.', rom: 'bibimbap hana juseyo.', it: 'Un bibimbap, per favore.' },
      { ko: '물 한 잔도 주세요.', rom: 'mul han jando juseyo.', it: 'Mi dia anche un bicchiere d’acqua.' },
      { ko: '저는 매운 음식을 못 먹어요.', rom: 'jeoneun maeun eumsigeul mot meogeoyo.', it: 'Non riesco a mangiare cibi piccanti.' }
    ],
    esempio: { ko: '안녕하세요? 저는 비빔밥을 먹고 싶어요. 비빔밥 하나 주세요. 물 한 잔도 주세요. 저는 매운 음식을 못 먹어요. 감사합니다.', it: 'Buongiorno. Vorrei mangiare il bibimbap. Un bibimbap, per favore. Mi dia anche un bicchiere d’acqua. Non riesco a mangiare cibi piccanti. Grazie.' }
  },
  esercizi: [
    { tipo: 'scelta', d: 'Vuoi dire «voglio mangiare il bibimbap». Quale frase è giusta?', opzioni: ['비빔밥을 먹고 싶어요.', '비빔밥을 먹어요 싶어요.', '비빔밥이 먹고 싶어요.', '비빔밥을 안 먹고 싶어요.'], giusta: 0, spiegazione: 'Si usa la radice 먹- + <b>-고 싶어요</b>; il bibimbap è l’oggetto, quindi prende <b>을</b>: 비빔밥을 먹고 싶어요.' },
    { tipo: 'scelta', d: 'Quale frase vuol dire «non è piccante»?', opzioni: ['안 매워요.', '못 매워요.', '매워요 없어요.', '매워요 아니에요.'], giusta: 0, spiegazione: 'Con gli aggettivi si nega con <b>안</b> davanti: 안 매워요. <b>못</b> si usa per l’impossibilità con i verbi (못 먹어요); <b>아니에요</b> si usa con 이다.' },
    { tipo: 'scelta', d: 'Ordina due bicchieri d’acqua. Quale frase è giusta?', opzioni: ['물 두 잔 주세요.', '물 두 명 주세요.', '물 이 잔 주세요.', '물 둘 잔 주세요.'], giusta: 0, spiegazione: 'Per i bicchieri si usa il contatore <b>잔</b>; davanti al contatore 둘 diventa <b>두</b>: 물 두 잔 주세요.' },
    { tipo: 'completa', d: 'Completa: <b>저는 커피를 마시___ 싶어요.</b> (voglio bere un caffè)', risposte: ['고'], parole: ['고', '을', '어', '지'], spiegazione: '<b>-고 싶어요</b> si attacca alla radice: 마시고 싶어요.' },
    { tipo: 'completa', d: 'Completa: <b>김치찌개가 매워요. 그래서 저는 ___ 먹어요.</b> («non posso mangiarlo»)', risposte: ['못'], parole: ['못', '안', '없', '아니'], spiegazione: 'Per l’impossibilità si usa <b>못</b> davanti al verbo: 못 먹어요.' },
    { tipo: 'completa', d: 'Completa: <b>학생이 세 ___ 있어요.</b> (ci sono tre studenti)', risposte: ['명'], parole: ['명', '잔', '개', '세'], spiegazione: 'Per le persone si usa il contatore <b>명</b>: 세 명.' },
    { tipo: 'completa', d: 'Completa: <b>비빔밥 ___ 주세요.</b> («un bibimbap, per favore»)', risposte: ['하나', '한 개'], parole: ['하나', '개', '명', '잔'], spiegazione: 'Con 주세요 si dice <b>비빔밥 하나 주세요</b> (o 비빔밥 한 개 주세요): il numero segue il nome.' },
    { tipo: 'abbina', d: 'Abbina ogni numero nativo al valore giusto.', coppie: [['하나', '1'], ['둘', '2'], ['셋', '3'], ['넷', '4'], ['다섯', '5'], ['열', '10']], spiegazione: 'Numeri nativi: 하나 1, 둘 2, 셋 3, 넷 4, 다섯 5, 여섯 6, 일곱 7, 여덟 8, 아홉 9, 열 10.' },
    { tipo: 'riordina', d: 'Riordina le parole per formare una frase.', parole: ['먹고', '비빔밥을', '싶어요.', '저는'], frase: '저는 비빔밥을 먹고 싶어요.', it: 'Voglio mangiare il bibimbap.', spiegazione: '먹고 e 싶어요 sono due parole separate; l’oggetto 비빔밥을 sta prima del verbo.' },
    { tipo: 'ascolto', audio: '물 두 잔 주세요.', audioRom: 'mul du jan juseyo.', d: 'Cosa chiede la persona?', opzioni: ['Due bicchieri d’acqua', 'Due caffè', 'Tre bicchieri d’acqua', 'Un’acqua e un caffè'], giusta: 0, spiegazione: '<b>물</b> = acqua, <b>두 잔</b> = due bicchieri, <b>주세요</b> = per favore mi dia.' },
    { tipo: 'pronuncia', frase: '비빔밥 하나 주세요', rom: 'bibimbap hana juseyo', it: 'Un bibimbap, per favore.', nota: '비빔밥 si legge «bi-bim-bap»: i batchim ㅁ e ㅂ si sentono chiudendo le labbra, senza aggiungere vocali.' }
  ]
};

UNITA['a1-4'].esercizi.push(
  { tipo: 'trasforma', d: 'Trasforma la frase.', da: '비빔밥을 먹어요.', istruzione: 'Esprimi il desiderio con -고 싶어요: «Voglio mangiare il bibimbap».', risposte: ['비빔밥을 먹고 싶어요.'], spiegazione: 'Con <b>-고 싶어요</b> il verbo perde -다 e prende -고 싶어요: 먹다 → <b>먹고 싶어요</b>.' },
  { tipo: 'dettato', d: 'Ascolta e scrivi la richiesta.', audio: '물 좀 주세요.', rom: 'mul jom juseyo.', risposte: ['물 좀 주세요.'], spiegazione: '<b>좀</b> rende la richiesta più gentile: «Un po’ d’acqua, per favore».' }
);
