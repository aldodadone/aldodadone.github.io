/* asvakorean., unità 7 (A2). © 2026 Aldo Dadone, CC BY-NC-SA 4.0 */
UNITA['a2-3'] = {
  id: 'a2-3', livello: 'A2', n: 3,
  titolo: 'Salute e tempo libero', titoloKo: '몸과 취미', rom: 'momgwa chwimi',
  sottotitolo: 'Potere, causa e divieti',
  obiettivi: [
    'Dire cosa si sa fare e cosa non si può fare con -(으)ㄹ 수 있어요/없어요.',
    'Spiegare una causa o mettere in fila due azioni con -아/어서.',
    'Dare un divieto cortese con -지 마세요.',
    'Parlare di corpo, sintomi, sport e hobby.'
  ],
  lezione: {
    formato: {"f":"dialogo","m":{}},
    titolo: 'Che cosa fai nel tempo libero?',
    sottotitolo: 'Minsu ed Emilia parlano di sport, musica e passeggiate.',
    intro: 'Ascolta e ripeti. Cerca 수영할 수 있어요 («so nuotare») e 가서 («andando e poi»).',
    battute: [
      { chi: '민수', ko: '지난 주말에 뭐 했어요?', rom: 'jinan jumare mwo haesseoyo?', it: 'Cosa hai fatto lo scorso fine settimana?' },
      { chi: '에밀리아', ko: '등산을 했어요. 산에 가서 사진을 찍었어요.', rom: 'deungsaneul haesseoyo. sane gaseo sajineul jjigeosseoyo.', it: 'Ho fatto un’escursione. Sono andata in montagna e ho fatto delle foto.' },
      { chi: '민수', ko: '재미있었어요?', rom: 'jaemiisseosseoyo?', it: 'È stato bello?' },
      { chi: '에밀리아', ko: '네, 정말 좋았어요. 민수 씨는요?', rom: 'ne, jeongmal joasseoyo. Minsu ssi-neunyo?', it: 'Sì, è stato bellissimo. E tu, Minsu?' },
      { chi: '민수', ko: '저는 집에서 음악을 들었어요.', rom: 'jeoneun jibeseo eumageul deureosseoyo.', it: 'Io a casa ho ascoltato musica.' },
      { chi: '에밀리아', ko: '민수 씨는 운동을 좋아해요?', rom: 'Minsu ssi-neun undongeul joahaeyo?', it: 'Minsu, ti piace lo sport?' },
      { chi: '민수', ko: '네, 수영을 좋아해요. 저는 수영할 수 있어요.', rom: 'ne, suyeongeul joahaeyo. jeoneun suyeonghal su isseoyo.', it: 'Sì, mi piace il nuoto. So nuotare.' },
      { chi: '에밀리아', ko: '멋있어요! 저는 수영할 수 없어요.', rom: 'meosisseoyo! jeoneun suyeonghal su eopseoyo.', it: 'Che bello! Io non so nuotare.' }
    ],
    note: [
      { titolo: 'Un verbo con cambio', testo: '<b>듣다</b> (ascoltare) al passato fa <b>들었어요</b>: la ㄷ diventa ㄹ davanti alla vocale. <b>찍다</b> (scattare) fa 찍었어요.' },
      { titolo: 'Che bello!', testo: '<b>멋있어요</b> vuol dire «è bello, è figo, che forte»; si usa anche per complimentarsi con qualcuno. <b>좋았어요</b> è il passato di 좋아요: «è stato bello / mi è piaciuto».' }
    ]
  },
  grammatica: [
    {
      titolo: 'Potere e non potere: -(으)ㄹ 수 있어요 / 없어요',
      corpo: [
        'Per dire «so fare qualcosa / posso» si usa <b>-(으)ㄹ 수 있어요</b>; per «non so / non posso» si usa <b>-(으)ㄹ 수 없어요</b>.',
        'Dopo una radice in vocale (o 하다) si usa <b>ㄹ 수 있어요</b>: 수영하다 → <b>수영할 수 있어요</b>, 타다 → <b>탈 수 있어요</b>, 하다 → <b>할 수 있어요</b>. Dopo una consonante si usa <b>을 수 있어요</b>: 먹다 → <b>먹을 수 있어요</b>, 읽다 → <b>읽을 수 있어요</b>.',
        'Le radici in ㄹ non aggiungono nulla: 살다 → <b>살 수 있어요</b>. Tra 수 e 있어요 c’è sempre uno spazio: 수영할 / 수 / 있어요.'
      ],
      tabella: { cap: ['Dizionario', 'Regola', 'Forma'], righe: [['수영하다', 'vocale + ㄹ 수 있어요', '수영할 수 있어요'], ['타다', 'vocale + ㄹ 수 있어요', '탈 수 있어요'], ['하다', '하 + ㄹ 수 있어요', '할 수 있어요'], ['먹다', 'consonante + 을 수 있어요', '먹을 수 있어요'], ['읽다', 'consonante + 을 수 있어요', '읽을 수 있어요'], ['살다', 'ㄹ già presente', '살 수 있어요']] },
      esempi: [
        { ko: '저는 수영할 수 있어요.', rom: 'jeoneun suyeonghal su isseoyo.', it: 'So nuotare.' },
        { ko: '매운 음식을 못 먹어요. 먹을 수 없어요.', rom: 'maeun eumsigeul mot meogeoyo. meogeul su eopseoyo.', it: 'Non riesco a mangiare cibi piccanti. Non posso mangiarli.', nota: '못 먹어요 e 먹을 수 없어요 esprimono la stessa impossibilità; il primo è più breve e colloquiale.' },
        { ko: '저는 자전거를 탈 수 있어요.', rom: 'jeoneun jajaongeoreul tal su isseoyo.', it: 'So andare in bicicletta.' }
      ]
    },
    {
      titolo: 'Causa e sequenza: -아/어서',
      corpo: [
        'La desinenza <b>-아/어서</b> unisce due frasi e ha due usi principali: <b>causa</b> («siccome, perché») e <b>sequenza</b> («e poi, dopo aver fatto…»). Si forma come il presente senza 요: 가다 → 가서, 오다 → 와서, 먹다 → 먹어서, 아프다 → 아파서, 바쁘다 → 바빠서.',
        '<b>Causa:</b> <span class="f">머리가 아파서 집에 가요</span> «siccome ho mal di testa, vado a casa»; <span class="f">배가 고파서 밥을 먹어요</span> «ho fame, quindi mangio» (고프다 → 고파서).',
        '<b>Sequenza:</b> <span class="f">산에 가서 사진을 찍었어요</span> «sono andata in montagna e ho fatto le foto»; <span class="f">집에 와서 쉬어요</span> «torno a casa e mi riposo».',
        'Attenzione: con -아/어서 non si danno ordini o proposte (<span class="f">오세요</span> non diventa «와서» per dire «venga e…»); per quello si usa -(으)니까, che vedremo più avanti. Inoltre -아/어서 non si usa con il passato davanti: non «먹었어서», ma «먹어서».'
      ],
      esempi: [
        { ko: '머리가 아파서 집에서 쉬어요.', rom: 'meoriga apaseo jibeseo swieoyo.', it: 'Siccome ho mal di testa, mi riposo a casa.' },
        { ko: '학교에 가서 친구를 만나요.', rom: 'hakgyoe gaseo chingureul mannayo.', it: 'Vado a scuola e incontro un’amica.' },
        { ko: '아침에 일어나서 커피를 마셔요.', rom: 'achime ireonaseo keopireul masyeoyo.', it: 'La mattina mi alzo e bevo un caffè.' }
      ]
    },
    {
      titolo: 'Divieto cortese: -지 마세요',
      corpo: [
        'Per dire «non fare, per favore» si attacca <b>-지 마세요</b> alla radice del verbo: <b>걱정하지 마세요</b> «non si preoccupi», <b>가지 마세요</b> «non vada via», <b>먹지 마세요</b> «non lo mangi».',
        'È una forma cortese (해요체) e va bene in negozi, ambulatori, uffici e con chi non si conosce. Con i bambini o tra amici stretti diventa <b>-지 마</b> (반말).',
        'Nei cartelli e nei testi scritti si trova anche <b>-지 말 것</b> («non fare», forma impersonale e scritta): 여기에서 사진을 찍지 말 것. Basta riconoscere -지 말다 come «non fare».'
      ],
      esempi: [
        { ko: '걱정하지 마세요.', rom: 'geokjeonghaji maseyo.', it: 'Non si preoccupi.' },
        { ko: '여기에서 사진을 찍지 마세요.', rom: 'yeogieseo sajineul jjikji maseyo.', it: 'Qui non scatti foto, per favore.' },
        { ko: '매운 음식을 많이 먹지 마세요.', rom: 'maeun eumsigeul manhi meokji maseyo.', it: 'Non mangi troppo cibo piccante.' }
      ]
    }
  ],
  vocabolario: [
    { ko: '머리', rom: 'meori', it: 'testa, capelli', exKo: '머리가 아파요.', exRom: 'meoriga apayo.', exIt: 'Mi fa male la testa.' },
    { ko: '배', rom: 'bae', it: 'pancia, pera, nave (dipende dal contesto)', exKo: '배가 아파요.', exRom: 'baega apayo.', exIt: 'Mi fa male la pancia.' },
    { ko: '목', rom: 'mok', it: 'gola, collo', exKo: '목이 아파요.', exRom: 'mogi apayo.', exIt: 'Mi fa male la gola.' },
    { ko: '아파요', rom: 'apayo', it: 'fa male, mi sento male (아프다)', exKo: '어디가 아파요?', exRom: 'eodiga apayo?', exIt: 'Dove le fa male?', notaLessico: '어디가 «dove» (soggetto).' },
    { ko: '감기', rom: 'gamgi', it: 'raffreddore', exKo: '감기에 걸렸어요.', exRom: 'gamgie geollyeosseoyo.', exIt: 'Ho preso un raffreddore.', notaLessico: '감기에 걸리다 = prendere un raffreddore (espressione fissa).' },
    { ko: '열', rom: 'yeol', it: 'febbre; dieci (sino-coreano)', exKo: '열이 있어요.', exRom: 'yeori isseoyo.', exIt: 'Ho la febbre.' },
    { ko: '약', rom: 'yak', it: 'medicina, farmaco', exKo: '약을 먹어요.', exRom: 'yageul meogeoyo.', exIt: 'Prendo una medicina.', notaLessico: 'In coreano la medicina «si mangia»: 약을 먹다.' },
    { ko: '쉬어요', rom: 'swieoyo', it: 'mi riposo, si riposa (쉬다)', exKo: '오늘은 집에서 쉬어요.', exRom: 'oneureun jibeseo swieoyo.', exIt: 'Oggi mi riposo a casa.' },
    { ko: '운동', rom: 'undong', it: 'sport, attività fisica', exKo: '운동을 좋아해요?', exRom: 'undongeul joahaeyo?', exIt: 'Ti piace lo sport?' },
    { ko: '수영', rom: 'suyeong', it: 'nuoto', exKo: '수영할 수 있어요.', exRom: 'suyeonghal su isseoyo.', exIt: 'So nuotare.' },
    { ko: '등산', rom: 'deungsan', it: 'escursione in montagna', exKo: '주말에 등산을 해요.', exRom: 'jumare deungsaneul haeyo.', exIt: 'Nel fine settimana vado a fare un’escursione.' },
    { ko: '음악', rom: 'eumak', it: 'musica', exKo: '음악을 들어요.', exRom: 'eumageul deureoyo.', exIt: 'Ascolto musica.', notaLessico: '듣다 → 들어요 (presente), 들었어요 (passato).' },
    { ko: '자전거', rom: 'jajeongeo', it: 'bicicletta', exKo: '자전거를 타요.', exRom: 'jajeongeoreul tayo.', exIt: 'Vado in bicicletta.' },
    { ko: '취미', rom: 'chwimi', it: 'hobby', exKo: '취미가 뭐예요?', exRom: 'chwimiga mwoyeyo?', exIt: 'Qual è il tuo hobby?' },
    { ko: '좋아해요', rom: 'joahaeyo', it: 'mi piace, ama (좋아하다)', exKo: '저는 음악을 좋아해요.', exRom: 'jeoneun eumageul joahaeyo.', exIt: 'Mi piace la musica.' },
    { ko: '괜찮아요', rom: 'gwaenchanayo', it: 'sto bene, va bene, non importa', exKo: '괜찮아요?', exRom: 'gwaenchanayo?', exIt: 'Stai bene? / Va bene?' },
    { ko: '왜', rom: 'wae', it: 'perché', exKo: '왜 집에 가요?', exRom: 'wae jibe gayo?', exIt: 'Perché torni a casa?' },
    { ko: '걱정하지 마세요', rom: 'geokjeonghaji maseyo', it: 'non si preoccupi', exKo: '걱정하지 마세요. 괜찮아요.', exRom: 'geokjeonghaji maseyo. gwaenchanayo.', exIt: 'Non si preoccupi. Sto bene.' }
  ],
  lettura: {
    formato: {"f":"dagbok","m":{"date":"3월 10일 월요일","sig":"에밀리아","paras":[[0],[1],[2]]}},
    titolo: '오늘은 쉬어요', sottotitolo: 'Oggi riposo (A2)',
    intro: 'Un testo su un piccolo malessere. Osserva -아/어서 (causa), 못 + verbo (impossibilità) e -지 마세요 (divieto).',
    paragrafi: [
      { ko: '오늘은 몸이 안 좋아요. 머리가 아파요. 그리고 열이 있어요.', it: 'Oggi non mi sento bene. Mi fa male la testa. E ho la febbre.' },
      { ko: '머리가 아파서 학교에 못 가요. 집에서 쉬어요. 약을 먹어요.', it: 'Siccome ho mal di testa non posso andare a scuola. Mi riposo a casa. Prendo una medicina.' },
      { ko: '내일은 괜찮을 거예요. 걱정하지 마세요!', it: 'Domani starò meglio. Non preoccuparti!' }
    ],
    glossario: [
      { ko: '몸', rom: 'mom', it: 'corpo' },
      { ko: '안 좋아요', rom: 'an joayo', it: 'non va bene, non mi sento bene' },
      { ko: '아파요', rom: 'apayo', it: 'fa male' },
      { ko: '열', rom: 'yeol', it: 'febbre' },
      { ko: '아파서', rom: 'apaseo', it: 'siccome fa male' },
      { ko: '못 가요', rom: 'mot gayo', it: 'non posso andare' },
      { ko: '쉬어요', rom: 'swieoyo', it: 'mi riposo' },
      { ko: '약', rom: 'yak', it: 'medicina' },
      { ko: '먹어요', rom: 'meogeoyo', it: 'mangio, prendo' },
      { ko: '괜찮을 거예요', rom: 'gwaenchan-eul geoyeyo', it: 'starò bene, andrà bene' },
      { ko: '걱정하지 마세요', rom: 'geokjeonghaji maseyo', it: 'non ti preoccupare, non si preoccupi' }
    ]
  },
  scrittura: {
    consegna: 'Scrivi del tuo tempo libero in quattro o cinque frasi: cosa ti piace fare, cosa sai fare, cosa non sai fare e perché.',
    passi: ['Di’ cosa ti piace: 저는 …을/를 좋아해요.', 'Di’ cosa sai fare: …을/를 -(으)ㄹ 수 있어요.', 'Di’ cosa non sai fare: …-(으)ㄹ 수 없어요.', 'Aggiungi una causa o una sequenza con -아/어서: 주말에 …에 가서 ….'],
    frasi: [
      { ko: '저는 음악을 좋아해요.', rom: 'jeoneun eumageul joahaeyo.', it: 'Mi piace la musica.' },
      { ko: '주말에 친구와 같이 등산을 해요.', rom: 'jumare chinguwa gachi deungsaneul haeyo.', it: 'Nel fine settimana vado a fare un’escursione con un’amica.' },
      { ko: '저는 수영할 수 있어요.', rom: 'jeoneun suyeonghal su isseoyo.', it: 'So nuotare.' },
      { ko: '저는 수영할 수 없어요.', rom: 'jeoneun suyeonghal su eopseoyo.', it: 'Non so nuotare.' },
      { ko: '산에 가서 사진을 찍어요.', rom: 'sane gaseo sajineul jjigeoyo.', it: 'Vado in montagna e faccio delle foto.' }
    ],
    esempio: { ko: '저는 음악과 등산을 좋아해요. 주말에 친구와 같이 산에 가서 사진을 찍어요. 저는 수영할 수 없어요. 그런데 배드민턴은 할 수 있어요.', it: 'Mi piacciono la musica e le escursioni. Nel fine settimana vado in montagna con un’amica e faccio delle foto. Non so nuotare. Però so giocare a badminton.', notaLessico: '배드민턴 = badminton.' }
  },
  esercizi: [
    { tipo: 'scelta', d: 'Come si dice «so nuotare»?', opzioni: ['수영할 수 있어요.', '수영을 수 있어요.', '수영할 수 없어요.', '수영해요 수 있어요.'], giusta: 0, spiegazione: '수영하다 + -(으)ㄹ 수 있어요 → <b>수영할 수 있어요</b>.' },
    { tipo: 'scelta', d: 'Quale frase vuol dire «siccome ho mal di testa, vado a casa»?', opzioni: ['머리가 아파서 집에 가요.', '머리가 아플 수 있어요.', '머리가 아프지 마세요.', '머리가 아파요 집에 가요.'], giusta: 0, spiegazione: '<b>-아/어서</b> esprime la causa: 아프다 → 아파서. Le altre frasi sono scorrette o dicono altro.' },
    { tipo: 'scelta', d: 'Come si dice «non si preoccupi»?', opzioni: ['걱정하지 마세요.', '걱정해요.', '걱정할 수 있어요.', '걱정하지 않아요?'], giusta: 0, spiegazione: 'Radice 걱정하- + <b>-지 마세요</b> = «non si preoccupi».' },
    { tipo: 'completa', d: 'Completa: <b>저는 자전거를 ___ 수 있어요.</b> (타다)', risposte: ['탈'], parole: ['탈', '타', '탐', '타요'], spiegazione: '타다 ha la radice in vocale: 타 + ㄹ 수 있어요 → <b>탈 수 있어요</b>.' },
    { tipo: 'completa', d: 'Completa: <b>책을 ___ 수 있어요.</b> (읽다)', risposte: ['읽을'], parole: ['읽을', '읽', '읽어', '읽ㄹ'], spiegazione: '읽- finisce in consonante: si aggiunge <b>을</b> → 읽을 수 있어요.' },
    { tipo: 'completa', d: 'Completa: <b>배가 ___ 병원에 가요.</b> (아프다 → «siccome fa male»)', risposte: ['아파서'], parole: ['아파서', '아프서', '아프면', '아파요'], spiegazione: '아프다 → 아파 + 서 = <b>아파서</b>.' },
    { tipo: 'completa', d: 'Completa: <b>여기에서 사진을 찍___ 마세요.</b> (non scatti)', risposte: ['지'], parole: ['지', '을', '러', '면'], spiegazione: 'Il divieto è <b>-지 마세요</b>: 찍지 마세요.' },
    { tipo: 'abbina', d: 'Abbina ogni parola al suo significato.', coppie: [['머리', 'testa'], ['배', 'pancia'], ['목', 'gola'], ['감기', 'raffreddore'], ['약', 'medicina'], ['열', 'febbre']], spiegazione: 'Per dire che qualcosa fa male: 부위 + 가/이 + 아파요 (머리가 아파요, 배가 아파요, 목이 아파요).' },
    { tipo: 'riordina', d: 'Riordina le parole per formare una frase.', parole: ['수영할', '저는', '있어요.', '수'], frase: '저는 수영할 수 있어요.', it: 'So nuotare.', spiegazione: '수영할 / 수 / 있어요 si scrivono in tre parole separate.' },
    { tipo: 'ascolto', audio: '머리가 아파서 집에서 쉬어요.', audioRom: 'meoriga apaseo jibeseo swieoyo.', d: 'Perché resta a casa?', opzioni: ['Perché ha mal di testa', 'Perché ha la febbre alta', 'Perché lavora', 'Perché va a scuola'], giusta: 0, spiegazione: '<b>머리가 아파서</b> = siccome le fa male la testa.' },
    { tipo: 'pronuncia', frase: '걱정하지 마세요', rom: 'geokjeonghaji maseyo', it: 'Non si preoccupi.', nota: '걱정하지 si legge «geok-jeong-ha-ji»: la ㅈ è una «gi» morbida, la ㅎ di 하 leggera.' }
  ]
};

UNITA['a2-3'].esercizi.push(
  { tipo: 'dettato', d: 'Ascolta e scrivi il divieto.', audio: '여기에서 사진을 찍지 마세요.', rom: 'yeogieseo sajineul jjikji maseyo.', risposte: ['여기에서 사진을 찍지 마세요.'], spiegazione: '<b>-지 마세요</b> esprime il divieto cortese: 찍다 → 찍지 마세요.' },
  { tipo: 'trasforma', d: 'Trasforma la frase.', da: '매운 음식을 먹어요.', istruzione: 'Esprimi «non potere» con -을 수 없어요.', risposte: ['매운 음식을 먹을 수 없어요.'], spiegazione: '먹다 ha il batchim ㄱ: si usa <b>-을 수 없어요</b> → 먹을 수 없어요.' }
);
