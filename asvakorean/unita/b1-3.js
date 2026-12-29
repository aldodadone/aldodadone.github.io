/* asvakorean., unità 10 (B1). © 2026 Aldo Dadone, CC BY-NC-SA 4.0 */
UNITA['b1-3'] = {
  id: 'b1-3', livello: 'B1', n: 3,
  titolo: 'Racconti e discorso indiretto', titoloKo: '이야기', rom: 'iyagi',
  sottotitolo: 'Prima e dopo, mentre, esperienze e «ha detto che…»',
  obiettivi: [
    'Ordinare le azioni con -기 전에 («prima di») e -(으)ㄴ 후에 («dopo che»).',
    'Unire due azioni contemporanee con -(으)면서.',
    'Raccontare un’esperienza personale con -더라고요 e -았/었던.',
    'Riferire le parole di altri con -ㄴ/는다고 해요.'
  ],
  lezione: {
    formato: {"f":"novelle","m":{"kicker":"짧은 이야기","h":"고향의 나무","page":"12","paras":[[0],[1],[2],[3]]}},
    titolo: 'La città natale di Minsu',
    sottotitolo: 'Minsu racconta un ricordo d’infanzia.',
    intro: 'Ascolta il racconto. Nota il passato, -았어요, e l’esperienza riportata con -더라고요.',
    battute: [
      { chi: '민수', ko: '제 고향은 작은 도시예요. 어릴 때 우리 집 앞에 큰 나무가 있었어요.', rom: 'je gohyangeun jageun dosiyeyo. eoril ttae uri jip ape keun namuga isseosseoyo.', it: 'La mia città natale è una piccola città. Da bambino, davanti a casa nostra c’era un grande albero.' },
      { chi: '민수', ko: '여름에는 친구들과 같이 그 나무 아래에서 놀았어요. 겨울에는 눈이 많이 왔어요.', rom: 'yeoreumeneun chingudeulgwa gachi geu namu arae-eseo norasseoyo. gyeoureneun nuni manhi wasseoyo.', it: 'D’estate giocavo sotto quell’albero con gli amici. D’inverno veniva tanta neve.' },
      { chi: '민수', ko: '지금은 그 집이 없어요. 그런데 가끔 그때를 생각해요.', rom: 'jigeumeun geu jibi eopseoyo. geureonde gakkeum geuttaereul saenggakhaeyo.', it: 'Ora quella casa non c’è più. Però a volte ripenso a quel tempo.' },
      { chi: '민수', ko: '작년에 고향에 갔는데, 그 자리에 공원이 있더라고요.', rom: 'jangnyeone gohyange ganneunde, geu jarie gongwoni itdeoragoyo.', it: 'L’anno scorso sono andato nella mia città natale e, sai, lì c’era un parco.' }
    ],
    note: [
      { titolo: 'Azioni che descrivono un nome', testo: '<b>큰 나무</b> significa «un grande albero»: l’aggettivo 크다 davanti a un nome prende -ㄴ (큰). Allo stesso modo 작다 → 작은 (piccolo), 많다 → 많은 (tanto). Lo hai già visto con 맛있는, 작은, 좋은.' },
      { titolo: 'Nota di pronuncia', testo: 'In <b>작년에</b> il batchim ㄱ di 작 si nasalizza davanti a ㄴ: si legge «장년에» (jangnyeon-e). In <b>갔는데</b> il batchim ㅆ suona «n»: «간는데» (ganneunde).' }
    ]
  },
  grammatica: [
    {
      titolo: 'Prima e dopo: -기 전에 e -(으)ㄴ 후에',
      corpo: [
        '<b>-기 전에</b> significa «prima di» e si attacca sempre alla radice: 밥을 먹기 전에 손을 씻어요 (prima di mangiare mi lavo le mani); 여행 가기 전에 표를 사요 (prima di andare in viaggio compro il biglietto).',
        '<b>-(으)ㄴ 후에</b> significa «dopo che, dopo aver»: radice in vocale + <b>ㄴ 후에</b> (가다 → 간 후에, 하다 → 한 후에, 보다 → 본 후에); radice in consonante + <b>은 후에</b> (먹다 → 먹은 후에, 읽다 → 읽은 후에). Le radici in ㄹ perdono la ㄹ davanti a ㄴ: 살다 → 산 후에 («dopo aver vissuto»).',
        'In entrambi i casi la seconda frase descrive l’azione principale: <span class="f">수업이 끝난 후에 친구를 만나요</span> «dopo che la lezione è finita incontro un’amica».'
      ],
      tabella: { cap: ['Dizionario', '-기 전에', '-(으)ㄴ 후에'], righe: [['먹다', '먹기 전에', '먹은 후에'], ['가다', '가기 전에', '간 후에'], ['읽다', '읽기 전에', '읽은 후에'], ['하다', '하기 전에', '한 후에'], ['끝나다', '끝나기 전에', '끝난 후에'], ['살다', '살기 전에', '산 후에 (ㄹ cade)']] },
      esempi: [
        { ko: '밥을 먹기 전에 손을 씻어요.', rom: 'babeul meokgi jeone soneul ssiseoyo.', it: 'Prima di mangiare mi lavo le mani.' },
        { ko: '수업이 끝난 후에 친구를 만나요.', rom: 'sueobi kkeunnan hue chingureul mannayo.', it: 'Dopo che la lezione è finita, incontro un’amica.' },
        { ko: '제주도에 가기 전에 우산을 준비해요.', rom: 'Jejudo-e gagi jeone usaneul junbihaeyo.', it: 'Prima di andare a Jeju preparo l’ombrello.' }
      ]
    },
    {
      titolo: 'Mentre: -(으)면서',
      corpo: [
        '<b>-(으)면서</b> unisce due azioni che avvengono nello stesso momento, con lo stesso soggetto: <span class="f">음악을 들으면서 공부해요</span> «studio ascoltando musica»; <span class="f">커피를 마시면서 이야기해요</span> «chiacchieriamo bevendo un caffè».',
        'Dopo una radice in vocale (o 하다) si usa <b>-면서</b>: 가다 → 가면서, 하다 → 하면서, 마시다 → 마시면서. Dopo una consonante si usa <b>-으면서</b>: 먹다 → 먹으면서, 읽다 → 읽으면서, 듣다 → <b>들으면서</b> (ㄷ → ㄹ).',
        'Le radici in ㄹ restano: 살다 → <b>살면서</b> («vivendo»).'
      ],
      tabella: { cap: ['Dizionario', 'Regola', 'Forma'], righe: [['가다', 'vocale + 면서', '가면서'], ['마시다', 'vocale + 면서', '마시면서'], ['공부하다', '하 + 면서', '공부하면서'], ['먹다', 'consonante + 으면서', '먹으면서'], ['듣다', 'ㄷ → ㄹ + 으면서', '들으면서'], ['살다', 'ㄹ resta', '살면서']] },
      esempi: [
        { ko: '음악을 들으면서 공부해요.', rom: 'eumageul deureumyeonseo gongbuhaeyo.', it: 'Studio ascoltando musica.' },
        { ko: '커피를 마시면서 이야기해요.', rom: 'keopireul masimyeonseo iyagihaeyo.', it: 'Chiacchieriamo bevendo un caffè.' },
        { ko: '바다를 보면서 저녁을 먹었어요.', rom: 'badareul bomyeonseo jeonyeogeul meogeosseoyo.', it: 'Ho cenato guardando il mare.' }
      ]
    },
    {
      titolo: 'Esperienze: -더라고요 e -았/었던',
      corpo: [
        '<b>-더라고요</b> racconta qualcosa che si è visto o sperimentato di persona, spesso con il senso di «e così, sai…»: <span class="f">어제 가 봤는데 정말 맛있더라고요</span> «ieri ci sono andato e, sai, era davvero buono»; <span class="f">친구가 벌써 집에 갔더라고요</span> «ho visto che l’amica era già tornata a casa»; <span class="f">봄에 꽃이 많이 피더라고요</span> «in primavera ho visto che fiorivano tanti fiori».',
        'Si attacca alla radice: 가다 → 가더라고요, 먹다 → 먹더라고요, 맛있다 → 맛있더라고요, 살다 → 살더라고요. Si usa solo al passato e in genere in frasi rivolte a qualcuno con cui si condivide l’esperienza.',
        '<b>-았/었던</b> si attacca a un verbo e trasforma l’azione passata in un aggettivo che descrive il nome: <span class="f">어제 먹었던 음식</span> «il cibo che ho mangiato ieri»; <span class="f">어릴 때 살았던 집</span> «la casa in cui vivevo da piccolo»; <span class="f">작년에 갔던 곳</span> «il posto dove sono andato l’anno scorso». La differenza con -(으)ㄴ 후에 è che qui non c’è «dopo»: il verbo descrive il nome.'
      ],
      esempi: [
        { ko: '어제 가 봤는데 정말 맛있더라고요.', rom: 'eoje ga bwanneunde jeongmal masitdeoragoyo.', it: 'Ieri ci sono andato e, sai, era davvero buono.' },
        { ko: '어제 먹었던 음식이 맛있었어요.', rom: 'eoje meogeotdeon eumsigi masisseosseoyo.', it: 'Il cibo che ho mangiato ieri era buono.' },
        { ko: '어릴 때 살았던 집이 생각나요.', rom: 'eoril ttae saratdeon jibi saenggangnayo.', it: 'Mi torna in mente la casa in cui vivevo da piccolo.', nota: '생각나요 = «mi viene in mente» (생각나다).' },
        { ko: '봄에 꽃이 많이 피더라고요.', rom: 'bome kkochi manhi pideoragoyo.', it: 'In primavera, sai, fiorivano molti fiori.', nota: '피다 = fiorire.' }
      ]
    },
    {
      titolo: 'Discorso indiretto: -ㄴ/는다고 해요',
      corpo: [
        'Per riferire ciò che qualcuno dice o ha detto si usa <b>-고 해요 / -고 했어요</b> con la forma del discorso indiretto: «dice che…, ha detto che…».',
        'Con i <b>verbi</b>: radice in vocale + <b>ㄴ다고 해요</b> (가다 → 간다고 해요, 하다 → 한다고 해요, 오다 → 온다고 해요); radice in consonante + <b>는다고 해요</b> (먹다 → 먹는다고 해요, 읽다 → 읽는다고 해요). Con gli <b>aggettivi</b>: radice + <b>다고 해요</b> (맛있다 → 맛있다고 해요, 바쁘다 → 바쁘다고 해요). Con i <b>nomi</b>: <b>(이)라고 해요</b> (학생이라고 해요, 의사라고 해요).',
        'Esempi: <span class="f">민수가 내일 온다고 해요</span> «Minsu dice che domani viene»; <span class="f">친구가 이 집이 맛있다고 해요</span> «l’amica dice che questo ristorante è buono»; <span class="f">선생님이 시험이 어렵다고 하셨어요</span> «la professoressa ha detto che l’esame è difficile» (con l’onorifico 하셨어요).',
        'Questo è il discorso indiretto al presente. Per il passato e il futuro esistono forme diverse (-았다고 해요, -ㄹ 거라고 해요) che vedrai nel livello B2.'
      ],
      tabella: { cap: ['Tipo', 'Forma', 'Esempio'], righe: [['Verbo, vocale', 'radice + ㄴ다고 해요', '간다고 해요 — dice che va'], ['Verbo, consonante', 'radice + 는다고 해요', '먹는다고 해요 — dice che mangia'], ['Verbo in 하다', '하 + ㄴ다고 해요', '공부한다고 해요 — dice che studia'], ['Aggettivo', 'radice + 다고 해요', '맛있다고 해요 — dice che è buono'], ['Nome', 'radice + (이)라고 해요', '학생이라고 해요 — dice di essere studente']] },
      esempi: [
        { ko: '민수가 내일 온다고 해요.', rom: 'Minsuga naeil ondago haeyo.', it: 'Minsu dice che domani viene.' },
        { ko: '친구가 이 집이 맛있다고 해요.', rom: 'chinguga i jibi masitdago haeyo.', it: 'La mia amica dice che questo ristorante è buono.' },
        { ko: '선생님께서 시험이 어렵다고 하셨어요.', rom: 'seonsaengnimkkeseo sigymi eoryeopdago hasyeosseoyo.', it: 'La professoressa ha detto che l’esame è difficile.' }
      ]
    }
  ],
  vocabolario: [
    { ko: '어릴 때', rom: 'eoril ttae', it: 'da bambino, da piccola, quando ero piccolo', exKo: '어릴 때 우리 집 앞에 나무가 있었어요.', exRom: 'eoril ttae uri jip ape namuga isseosseoyo.', exIt: 'Da bambino, davanti a casa nostra c’era un albero.' },
    { ko: '고향', rom: 'gohyang', it: 'città natale, paese d’origine', exKo: '제 고향은 작은 도시예요.', exRom: 'je gohyangeun jageun dosiyeyo.', exIt: 'La mia città natale è una piccola città.' },
    { ko: '기억', rom: 'gieok', it: 'ricordo, memoria', exKo: '좋은 기억이 있어요.', exRom: 'joeun gieogi isseoyo.', exIt: 'Ho un bel ricordo.' },
    { ko: '그때', rom: 'geuttae', it: 'allora, in quel momento', exKo: '가끔 그때를 생각해요.', exRom: 'gakkeum geuttaereul saenggakhaeyo.', exIt: 'A volte ripenso a quel tempo.' },
    { ko: '그런데', rom: 'geureonde', it: 'ma, però, comunque', exKo: '지금은 없어요. 그런데 생각나요.', exRom: 'jigeumeun eopseoyo. geureonde saenggangnayo.', exIt: 'Ora non c’è più. Però mi viene in mente.' },
    { ko: '그래서', rom: 'geuraeseo', it: 'quindi, perciò', exKo: '비가 와요. 그래서 집에 있어요.', exRom: 'biga wayo. geuraeseo jibe isseoyo.', exIt: 'Piove. Quindi resto a casa.' },
    { ko: '갑자기', rom: 'gapjagi', it: 'improvvisamente, all’improvviso', exKo: '갑자기 비가 왔어요.', exRom: 'gapjagi biga wasseoyo.', exIt: 'All’improvviso è piovuto.' },
    { ko: '벌써', rom: 'beolsseo', it: 'già', exKo: '친구가 벌써 갔어요.', exRom: 'chinguga beolsseo gasseoyo.', exIt: 'L’amica è già andata via.' },
    { ko: '아직', rom: 'ajik', it: 'ancora, non ancora', exKo: '아직 안 먹었어요.', exRom: 'ajik an meogeosseoyo.', exIt: 'Non ho ancora mangiato.' },
    { ko: '여름', rom: 'yeoreum', it: 'estate', exKo: '여름에 바다에 가요.', exRom: 'yeoreume bada-e gayo.', exIt: 'D’estate vado al mare.' },
    { ko: '겨울', rom: 'gyeoul', it: 'inverno', exKo: '겨울에는 눈이 와요.', exRom: 'gyeoureneun nuni wayo.', exIt: 'D’inverno nevica.' },
    { ko: '눈', rom: 'nun', it: 'neve; occhio', exKo: '눈이 많이 왔어요.', exRom: 'nuni manhi wasseoyo.', exIt: 'È venuta tanta neve.' },
    { ko: '나무', rom: 'namu', it: 'albero, legno', exKo: '집 앞에 큰 나무가 있어요.', exRom: 'jip ape keun namuga isseoyo.', exIt: 'Davanti a casa c’è un grande albero.' },
    { ko: '놀았어요', rom: 'norasseoyo', it: 'ho giocato (놀다)', exKo: '어릴 때 친구들과 놀았어요.', exRom: 'eoril ttae chingudeulgwa norasseoyo.', exIt: 'Da bambino giocavo con gli amici.' },
    { ko: '가끔', rom: 'gakkeum', it: 'a volte, qualche volta', exKo: '가끔 고향에 가요.', exRom: 'gakkeum gohyange gayo.', exIt: 'A volte vado nella mia città natale.' },
    { ko: '기뻤어요', rom: 'gippeosseoyo', it: 'ero felice (기쁘다)', exKo: '정말 기뻤어요.', exRom: 'jeongmal gippeosseoyo.', exIt: 'Ero davvero felice.' },
    { ko: '슬펐어요', rom: 'seulpeosseoyo', it: 'ero triste (슬프다)', exKo: '그때는 조금 슬펐어요.', exRom: 'geuttaeneun jogeum seulpeosseoyo.', exIt: 'Allora ero un po’ triste.' }
  ],
  lettura: {
    formato: {"f":"dagbok","m":{"date":"어린 시절 · 제주도","sig":"민수","paras":[[0],[1],[2]]}},
    titolo: '첫 여행', sottotitolo: 'Il primo viaggio (B1)',
    intro: 'Un ricordo di viaggio. Cerca -기 전에, -(으)ㄴ 후에, -(으)면서 e le forme del passato.',
    paragrafi: [
      { ko: '제가 어릴 때 가족과 같이 제주도에 갔어요. 그때 처음으로 바다를 봤어요.', it: 'Quando ero piccolo andai a Jeju con la famiglia. Allora vidi il mare per la prima volta.' },
      { ko: '바다를 보기 전에 사진을 많이 찍었어요. 그리고 바다를 본 후에 수영을 했어요.', it: 'Prima di vedere il mare scattai tante foto. E dopo aver visto il mare nuotai.' },
      { ko: '저녁에는 가족과 같이 바다를 보면서 저녁을 먹었어요. 정말 기뻤어요. 지금도 그날을 생각해요.', it: 'La sera mangiai con la famiglia guardando il mare. Ero davvero felice. Ancora oggi ripenso a quel giorno.' }
    ],
    glossario: [
      { ko: '가족', rom: 'gajok', it: 'famiglia' },
      { ko: '처음으로', rom: 'cheoeumeuro', it: 'per la prima volta' },
      { ko: '바다', rom: 'bada', it: 'mare' },
      { ko: '보기 전에', rom: 'bogi jeone', it: 'prima di vedere' },
      { ko: '사진', rom: 'sajin', it: 'foto' },
      { ko: '본 후에', rom: 'bon hue', it: 'dopo aver visto' },
      { ko: '수영', rom: 'suyeong', it: 'nuoto' },
      { ko: '보면서', rom: 'bomyeonseo', it: 'guardando, mentre guardava' },
      { ko: '기뻤어요', rom: 'gippeosseoyo', it: 'ero felice' },
      { ko: '지금도', rom: 'jigeumdo', it: 'anche adesso, ancora oggi' },
      { ko: '그날', rom: 'geunal', it: 'quel giorno' }
    ]
  },
  scrittura: {
    consegna: 'Racconta un ricordo dell’infanzia in cinque o sei frasi: dove eri, quando, cosa facevi, cosa hai visto o provato.',
    passi: ['Apri con 어릴 때… e presenta il luogo (우리 집 앞에…).', 'Usa il passato (-았/었어요) per le azioni di allora.', 'Collega due azioni con -고, -아/어서 o -(으)면서.', 'Chiudi con una riflessione: 지금도 그때를 생각해요. / 가끔 …'],
    frasi: [
      { ko: '어릴 때 우리 집 앞에 큰 나무가 있었어요.', rom: 'eoril ttae uri jip ape keun namuga isseosseoyo.', it: 'Da bambino, davanti a casa nostra c’era un grande albero.' },
      { ko: '여름에는 친구들과 같이 놀았어요.', rom: 'yeoreumeneun chingudeulgwa gachi norasseoyo.', it: 'D’estate giocavo con gli amici.' },
      { ko: '지금도 그때를 생각해요.', rom: 'jigeumdo geuttaereul saenggakhaeyo.', it: 'Ancora oggi ripenso a quel tempo.' },
      { ko: '작년에 고향에 갔는데 공원이 있더라고요.', rom: 'jangnyeone gohyange ganneunde gongwoni itdeoragoyo.', it: 'L’anno scorso sono andato nella mia città natale e c’era un parco.' }
    ],
    esempio: { ko: '어릴 때 우리 집 앞에 큰 나무가 있었어요. 여름에는 친구들과 같이 그 나무 아래에서 놀았어요. 겨울에는 눈이 많이 왔어요. 지금은 그 집이 없어요. 그런데 가끔 그때를 생각해요.', it: 'Da bambino, davanti a casa nostra c’era un grande albero. D’estate giocavo con gli amici sotto quell’albero. D’inverno veniva tanta neve. Ora quella casa non c’è più. Però a volte ripenso a quel tempo.' }
  },
  esercizi: [
    { tipo: 'scelta', d: 'Quale frase vuol dire «prima di mangiare mi lavo le mani»?', opzioni: ['밥을 먹기 전에 손을 씻어요.', '밥을 먹은 후에 손을 씻어요.', '밥을 먹으면서 손을 씻어요.', '밥을 먹더라고요 손을 씻어요.'], giusta: 0, spiegazione: '<b>-기 전에</b> = «prima di»: 먹기 전에.' },
    { tipo: 'scelta', d: 'Quale frase vuol dire «dopo aver mangiato incontro un’amica»?', opzioni: ['밥을 먹은 후에 친구를 만나요.', '밥을 먹기 전에 친구를 만나요.', '밥을 먹는 후에 친구를 만나요.', '밥을 먹을 후에 친구를 만나요.'], giusta: 0, spiegazione: '«Dopo aver mangiato» si dice <b>먹은 후에</b>: -(으)ㄴ 후에. 먹는 후에 e 먹을 후에 non sono corretti.' },
    { tipo: 'scelta', d: 'Scegli la forma giusta: <b>음악을 ___ 공부해요.</b> (studio ascoltando musica)', opzioni: ['들으면서', '들면서', '듣으면서', '들어서'], giusta: 0, spiegazione: '듣다 davanti a -(으)면서 cambia ㄷ in ㄹ: <b>들으면서</b>. 듣으면서 è scorretto.' },
    { tipo: 'scelta', d: 'Quale frase racconta un’esperienza vista di persona («ieri ci sono andato e era buono»)?', opzioni: ['어제 가 봤는데 정말 맛있더라고요.', '어제 가 봤는데 정말 맛있어요.', '어제 가 봤다고 해요.', '어제 가기로 했어요.'], giusta: 0, spiegazione: '<b>-더라고요</b> riporta un’esperienza diretta del passato; 맛있어요 è presente, 맛있다고 해요 è «dice che è buono», 가기로 했어요 «ho deciso di andare».' },
    { tipo: 'completa', d: '<b>수업이 끝___ 후에 친구를 만나요.</b> (끝나다 → «dopo che la lezione finisce»)', risposte: ['난'], parole: ['난', '나는', '은', '을'], spiegazione: '끝나다 ha la radice in vocale: 끝나 + ㄴ 후에 → <b>끝난 후에</b>.' },
    { tipo: 'completa', d: '<b>어릴 때 ___ 집이 생각나요.</b> (살다 → «la casa in cui vivevo»)', risposte: ['살았던', '살던'], parole: ['살았던', '살던', '사는', '산'], spiegazione: '-았/었던 descrive un nome con un’azione passata: <b>살았던 집</b> (o 살던 집).' },
    { tipo: 'completa', d: '<b>민수가 내일 ___ 해요.</b> (오다 → «Minsu dice che viene domani»)', risposte: ['온다고'], parole: ['온다고', '오는다고', '올 거라고', '왔다고'], spiegazione: '오다 ha la radice in vocale: 오 + ㄴ다고 해요 → <b>온다고 해요</b>.' },
    { tipo: 'completa', d: '<b>친구가 이 집이 ___ 해요.</b> (맛있다 → «dice che è buono»)', risposte: ['맛있다고'], parole: ['맛있다고', '맛있는다고', '맛있으라고', '맛있어요'], spiegazione: 'Con gli aggettivi si usa -다고 해요: <b>맛있다고 해요</b>.' },
    { tipo: 'abbina', d: 'Abbina ogni parola al suo significato.', coppie: [['고향', 'città natale'], ['기억', 'ricordo'], ['여름', 'estate'], ['겨울', 'inverno'], ['갑자기', 'improvvisamente'], ['벌써', 'già']], spiegazione: 'Ricorda anche: 아직 = «ancora, non ancora»; 가끔 = «a volte».' },
    { tipo: 'riordina', d: 'Riordina le parole per formare una frase.', parole: ['먹기', '손을', '씻어요.', '밥을', '전에'], frase: '밥을 먹기 전에 손을 씻어요.', it: 'Prima di mangiare mi lavo le mani.', spiegazione: 'La prima azione (먹기 전에) precede la principale (손을 씻어요).' },
    { tipo: 'pronuncia', frase: '어릴 때 우리 집 앞에 큰 나무가 있었어요', rom: 'eoril ttae uri jip ape keun namuga isseosseoyo', it: 'Da bambino, davanti a casa nostra c’era un grande albero.', nota: '있었어요 si legge «i-sseo-sseo-yo»; 어릴 때 si legge «eo-ril ttae», con la ㄸ tesa di 때.' }
  ]
};

UNITA['b1-3'].esercizi.push(
  { tipo: 'trasforma', d: 'Trasforma la frase.', da: '친구가 와요.', istruzione: 'Riporta al discorso indiretto con -ㄴ/는다고 해요: «L’amico dice che viene».', risposte: ['친구가 온다고 해요.'], spiegazione: '오다 → 오 + ㄴ + 다고 해요 = <b>온다고 해요</b>.' },
  { tipo: 'dettato', d: 'Ascolta e scrivi la frase.', audio: '도착한 후에 전화해 주세요.', rom: 'dochakhan hue jeonhwahae juseyo.', risposte: ['도착한 후에 전화해 주세요.'], spiegazione: '<b>-(으)ㄴ 후에</b> = «dopo che…»: 도착하다 → 도착한 후에.' }
);
