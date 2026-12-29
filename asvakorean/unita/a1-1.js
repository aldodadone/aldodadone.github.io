/* asvakorean., unità 1 (A1). © 2026 Aldo Dadone, CC BY-NC-SA 4.0 */
UNITA['a1-1'] = {
  id: 'a1-1', livello: 'A1', n: 1,
  titolo: 'Primi incontri', titoloKo: '첫 만남', rom: 'cheot mannam',
  sottotitolo: 'Saluti, presentazioni e cortesia',
  obiettivi: [
    'Salutare e presentarsi con le forme cortesi (해요체 e 합쇼체).',
    'Dire chi si è e chi non si è, con 이에요/예요, 이에요/아니에요 e 입니다.',
    'Usare le particelle di tema 은/는 e di soggetto 이/가.',
    'Scambiare le prime battute in un dialogo semplice.'
  ],
  lezione: {
    formato: {"f":"dialogo","m":{}},
    titolo: 'Al corso di coreano',
    sottotitolo: 'Un primo incontro tra due studenti nella hall della scuola.',
    intro: 'È il primo giorno di corso. Minsu ed Emilia si incontrano nella hall della scuola di lingue. Ascolta ogni battuta, ripetila e prova a coprire la traduzione italiana.',
    battute: [
      { chi: '민수', ko: '안녕하세요? 저는 민수입니다.', rom: 'annyeonghaseyo? jeoneun Minsu-imnida.', it: 'Buongiorno. Io sono Minsu.' },
      { chi: '에밀리아', ko: '안녕하세요? 만나서 반갑습니다. 저는 에밀리아예요.', rom: 'annyeonghaseyo? mannaseo bangapseumnida. jeoneun Emilia-yeyo.', it: 'Buongiorno. Piacere di conoscerla. Io sono Emilia.' },
      { chi: '민수', ko: '에밀리아 씨는 학생이에요?', rom: 'Emilia ssi-neun haksaeng-ieyo?', it: 'Emilia, lei è studentessa?' },
      { chi: '에밀리아', ko: '네, 학생이에요. 민수 씨는 선생님이에요?', rom: 'ne, haksaeng-ieyo. Minsu ssi-neun seonsaengnim-ieyo?', it: 'Sì, sono studentessa. Minsu, lei è insegnante?' },
      { chi: '민수', ko: '아니요, 저도 학생이에요.', rom: 'aniyo, jeodo haksaeng-ieyo.', it: 'No, anch’io sono studente.' },
      { chi: '에밀리아', ko: '아, 네. 저도 만나서 반갑습니다.', rom: 'a, ne. jeodo mannaseo bangapseumnida.', it: 'Ah, capisco. Piacere di conoscerla anche a me.' }
    ],
    note: [
      { titolo: 'Come si chiama chi ci parla?', testo: 'In coreano il nome di una persona si usa con <b>씨</b> dopo il nome (<span lang="ko">민수 씨</span>) e con <b>선생님</b> («insegnante», usato anche come titolo di rispetto) per chi insegna. Non si usa il nome da solo con una persona appena conosciuta o più grande.' },
      { titolo: 'Due livelli di cortesia', testo: '<b>입니다</b> e <b>반갑습니다</b> sono in <b>합쇼체</b>, la forma formale; <b>이에요/예요</b> e <b>학생이에요</b> sono in <b>해요체</b>, cortese ma più quotidiana. Entrambe vanno bene con chi non si conosce: la prima è più cerimoniosa, la seconda più naturale nelle presentazioni semplici.' }
    ]
  },
  grammatica: [
    {
      titolo: 'Essere: 이다 e le forme cortesi',
      corpo: [
        'In coreano il verbo «essere» è <b>이다</b>. Al presente cortese (해요체) diventa <b>이에요</b> dopo una consonante finale e <b>예요</b> dopo una vocale. Alla forma formale (합쇼체) si usa <b>입니다</b>, uguale dopo consonanti e vocali.',
        'Per dire «non è» si usa <b>아니에요</b> (in coppia con 이/가: 학생이 아니에요, 의사가 아니에요).',
        'Il coreano non cambia la forma per persona: <span class="f">학생이에요</span> può significare «sono, sei, è studente». Il soggetto (<span class="f">저는</span>, <span class="f">민수 씨는</span>…) dice di chi si parla.'
      ],
      tabella: { cap: ['Forma', 'Dopo consonante (학생)', 'Dopo vocale (의사)'], righe: [['Cortese (해요체)', '학생이에요', '의사예요'], ['Formale (합쇼체)', '학생입니다', '의사입니다'], ['Negativo', '학생이 아니에요', '의사가 아니에요']] },
      esempi: [
        { ko: '저는 학생이에요.', rom: 'jeoneun haksaeng-ieyo.', it: 'Sono studente (studentessa).' },
        { ko: '에밀리아 씨는 선생님이에요?', rom: 'Emilia ssi-neun seonsaengnim-ieyo?', it: 'La signorina Emilia è insegnante?' },
        { ko: '저는 의사가 아니에요.', rom: 'jeoneun uisaga anieyo.', it: 'Non sono medico.' },
        { ko: '저는 민수입니다.', rom: 'jeoneun Minsu-imnida.', it: 'Io sono Minsu. (formale)', nota: '입니다 si usa soprattutto nelle presentazioni ufficiali e nei contesti di lavoro.' }
      ]
    },
    {
      titolo: 'Le particelle 은/는 e 이/가',
      corpo: [
        'Le particelle si attaccano direttamente al nome e ne indicano la funzione nella frase. <b>은</b> (dopo consonante) e <b>는</b> (dopo vocale) segnano il <b>tema</b>: di chi o di cosa si parla, ciò che è già noto o messo a confronto («quanto a…»).',
        '<b>이</b> (dopo consonante) e <b>가</b> (dopo vocale) segnano il <b>soggetto</b>, spesso un’informazione nuova: chi compie l’azione o chi è identificato da 이에요/아니에요.',
        'Nelle presentazioni si usa quasi sempre il tema: <span class="f">저는 …</span> («io…»). Con i pronomi: 저는, 제가; 너는, 네가.'
      ],
      tabella: { cap: ['Particella', 'Dopo consonante', 'Dopo vocale', 'Uso'], righe: [['Tema', '은', '는', 'di chi o di cosa si parla'], ['Soggetto', '이', '가', 'soggetto, informazione nuova']] },
      esempi: [
        { ko: '저는 학생이에요. 민수 씨는 선생님이에요.', rom: 'jeoneun haksaeng-ieyo. Minsu ssi-neun seonsaengnim-ieyo.', it: 'Io sono studente. Minsu, invece, è insegnante.' },
        { ko: '민수 씨가 선생님이에요.', rom: 'Minsu ssiga seonsaengnim-ieyo.', it: 'È Minsu l’insegnante. (risposta a «chi è l’insegnante?»)' },
        { ko: '에밀리아 씨는 학생이 아니에요.', rom: 'Emilia ssi-neun haksaeng-i anieyo.', it: 'Emilia non è studentessa.' }
      ]
    }
  ],
  vocabolario: [
    { ko: '안녕하세요?', rom: 'annyeonghaseyo?', it: 'buongiorno, ciao (cortese)', exKo: '안녕하세요? 만나서 반갑습니다.', exRom: 'annyeonghaseyo? mannaseo bangapseumnida.', exIt: 'Buongiorno. Piacere di conoscerla.' },
    { ko: '만나서 반갑습니다', rom: 'mannaseo bangapseumnida', it: 'piacere di conoscerla', exKo: '만나서 반갑습니다, 선생님.', exRom: 'mannaseo bangapseumnida, seonsaengnim.', exIt: 'Piacere di conoscerla, professore.' },
    { ko: '네', rom: 'ne', it: 'sì', exKo: '네, 학생이에요.', exRom: 'ne, haksaeng-ieyo.', exIt: 'Sì, sono studentessa.' },
    { ko: '아니요', rom: 'aniyo', it: 'no', exKo: '아니요, 선생님이 아니에요.', exRom: 'aniyo, seonsaengnim-i anieyo.', exIt: 'No, non sono insegnante.' },
    { ko: '감사합니다', rom: 'gamsahamnida', it: 'grazie (formale)', exKo: '감사합니다, 선생님.', exRom: 'gamsahamnida, seonsaengnim.', exIt: 'Grazie, professore.' },
    { ko: '죄송합니다', rom: 'joesonghamnida', it: 'mi scusi, mi dispiace (formale)', exKo: '죄송합니다. 늦었어요.', exRom: 'joesonghamnida. neujeosseoyo.', exIt: 'Mi scusi. Sono in ritardo.', notaLessico: 'qui 늦었어요 è un extra: «sono arrivato tardi».' },
    { ko: '저', rom: 'jeo', it: 'io (umile)', exKo: '저는 학생이에요.', exRom: 'jeoneun haksaeng-ieyo.', exIt: 'Sono studente.' },
    { ko: '이름', rom: 'ireum', it: 'nome', exKo: '제 이름은 에밀리아예요.', exRom: 'je ireumeun Emilia-yeyo.', exIt: 'Il mio nome è Emilia.' },
    { ko: '학생', rom: 'haksaeng', it: 'studente, studentessa', exKo: '민수 씨는 학생이에요.', exRom: 'Minsu ssi-neun haksaeng-ieyo.', exIt: 'Minsu è uno studente.' },
    { ko: '선생님', rom: 'seonsaengnim', it: 'insegnante (anche titolo di rispetto)', exKo: '선생님, 안녕하세요?', exRom: 'seonsaengnim, annyeonghaseyo?', exIt: 'Buongiorno, professore.' },
    { ko: '한국', rom: 'Hanguk', it: 'Corea', exKo: '한국은 아름다워요.', exRom: 'Hangugeun areumdawoyo.', exIt: 'La Corea è bella.', notaLessico: 'frase di esempio: 아름다워요 «è bella» si studia più avanti.' },
    { ko: '한국어', rom: 'hangugeo', it: 'lingua coreana', exKo: '한국어는 재미있어요.', exRom: 'hangugeoneun jaemiisseoyo.', exIt: 'Il coreano è interessante.', notaLessico: '재미있어요 «è interessante, divertente» si studia più avanti.' },
    { ko: '사람', rom: 'saram', it: 'persona', exKo: '에밀리아 씨는 좋은 사람이에요.', exRom: 'Emilia ssi-neun joeun saram-ieyo.', exIt: 'Emilia è una brava persona.', notaLessico: '좋은 «buono» si studia più avanti.' }
  ],
  lettura: {
    formato: {"f":"oppslag","m":{"int":"학교 게시판","notes":[{"l":[0],"c":"sign","head":"새 친구","from":"에밀리아"},{"l":[1],"c":"y","from":"에밀리아"},{"l":[2],"c":"b","from":"에밀리아"}]}},
    titolo: '새 친구', sottotitolo: 'Un nuovo amico (A1)',
    intro: 'Leggi il testo, poi apri la traduzione solo se serve. Le parole del glossario sono tutte nel testo.',
    paragrafi: [
      { ko: '안녕하세요? 저는 에밀리아입니다. 이탈리아 사람이에요. 저는 한국어 학생이에요.', it: 'Buongiorno. Io sono Emilia. Sono italiana. Sono studentessa di coreano.' },
      { ko: '민수 씨는 한국 사람이에요. 민수 씨는 학생이 아니에요. 민수 씨는 한국어 선생님이에요.', it: 'Minsu è coreano. Minsu non è studente. Minsu è insegnante di coreano.' },
      { ko: '오늘은 첫 수업이에요. 민수 씨가 제 선생님이에요. 정말 반갑습니다!', it: 'Oggi è la prima lezione. Minsu è il mio insegnante. Sono davvero felice di conoscerlo!', nota: '민수 씨가 제 선생님이에요: 가 mette in rilievo chi è l’insegnante; 제 è «mio, mia» (forma umile di 나의).' }
    ],
    glossario: [
      { ko: '새', rom: 'sae', it: 'nuovo, nuova' },
      { ko: '친구', rom: 'chingu', it: 'amico, amica' },
      { ko: '이탈리아', rom: 'Itallia', it: 'Italia' },
      { ko: '사람', rom: 'saram', it: 'persona' },
      { ko: '학생', rom: 'haksaeng', it: 'studente, studentessa' },
      { ko: '선생님', rom: 'seonsaengnim', it: 'insegnante' },
      { ko: '한국어 선생님', rom: 'hangugeo seonsaengnim', it: 'insegnante di coreano' },
      { ko: '오늘', rom: 'oneul', it: 'oggi' },
      { ko: '첫', rom: 'cheot', it: 'primo, prima' },
      { ko: '수업', rom: 'sueop', it: 'lezione, corso' },
      { ko: '정말', rom: 'jeongmal', it: 'davvero, proprio' }
    ]
  },
  scrittura: {
    consegna: 'Presentati in tre o quattro frasi: saluta, di’ il tuo nome, di’ se sei studente o insegnante e aggiungi una cosa su di te.',
    passi: ['Apri con 안녕하세요?', 'Scrivi 저는 + il tuo nome + 입니다 oppure 이에요/예요 (dopo consonante 이에요, dopo vocale 예요).', 'Aggiungi una frase con 저는 …이에요 o …이 아니에요.', 'Chiudi con 만나서 반갑습니다.'],
    frasi: [
      { ko: '안녕하세요? 저는 안나예요.', rom: 'annyeonghaseyo? jeoneun Anna-yeyo.', it: 'Buongiorno, sono Anna.' },
      { ko: '저는 학생이에요.', rom: 'jeoneun haksaeng-ieyo.', it: 'Sono studentessa.' },
      { ko: '저는 선생님이 아니에요.', rom: 'jeoneun seonsaengnim-i anieyo.', it: 'Non sono insegnante.' },
      { ko: '만나서 반갑습니다.', rom: 'mannaseo bangapseumnida.', it: 'Piacere di conoscerla.' }
    ],
    esempio: { ko: '안녕하세요? 저는 마르코입니다. 저는 학생이에요. 이탈리아 사람이에요. 만나서 반갑습니다.', it: 'Buongiorno. Sono Marco. Sono studente. Sono italiano. Piacere di conoscerla.' }
  },
  esercizi: [
    { tipo: 'scelta', d: 'Ti presenti a una persona più grande che non conosci. Quale saluto usi?', opzioni: ['안녕하세요?', '안녕?', '잘 가.', '어서 와.'], giusta: 0, spiegazione: '<b>안녕하세요?</b> è il saluto cortese, adatto a chi non conosci o è più grande. <b>안녕?</b> è informale (반말), <b>잘 가</b> vuol dire «ciao, vai» (informale), <b>어서 와</b> «benvenuto» (informale).' },
    { tipo: 'scelta', d: 'Scegli la forma corretta: <b>저는 의사___</b>', opzioni: ['예요', '이에요', '은', '가'], giusta: 0, spiegazione: '의사 finisce in vocale (ㅏ), quindi si usa <b>예요</b>: 의사예요.' },
    { tipo: 'scelta', d: 'Scegli la forma corretta: <b>저는 학생___</b>', opzioni: ['이에요', '예요', '가', '는'], giusta: 0, spiegazione: '학생 finisce in consonante finale (ㅇ), quindi si usa <b>이에요</b>: 학생이에요.' },
    { tipo: 'completa', d: 'Completa con la particella di tema: <b>저___ 학생이에요.</b> (io)', risposte: ['는'], parole: ['는', '은', '이', '가'], spiegazione: '저 finisce in vocale, quindi il tema si marca con <b>는</b>: 저는.' },
    { tipo: 'completa', d: 'Completa con la particella di soggetto: <b>민수 씨___ 선생님이에요?</b>', risposte: ['가'], parole: ['가', '이', '는', '은'], spiegazione: '씨 finisce in vocale e introduce il soggetto nuovo della domanda: <b>가</b>, cioè 민수 씨가.' },
    { tipo: 'abbina', d: 'Abbina ogni parola al suo significato.', coppie: [['안녕하세요', 'buongiorno'], ['감사합니다', 'grazie'], ['죄송합니다', 'mi scusi'], ['학생', 'studente'], ['선생님', 'insegnante']], spiegazione: 'Ricorda: 감사합니다 e 죄송합니다 sono le forme formali di ringraziamento e scusa.' },
    { tipo: 'riordina', d: 'Riordina le parole per formare una frase.', parole: ['저는', '학생이에요.'], frase: '저는 학생이에요.', it: 'Sono studente.', spiegazione: 'Il tema 저는 apre la frase; il verbo 이에요 sta alla fine.' },
    { tipo: 'riordina', d: 'Riordina le parole per formare una frase.', parole: ['선생님이에요.', '민수', '씨는'], frase: '민수 씨는 선생님이에요.', it: 'Minsu è insegnante.', spiegazione: 'La particella 는 si attacca a 씨: 민수 씨는. 이에요 segue 선생님, che finisce in consonante.' },
    { tipo: 'ascolto', audio: '만나서 반갑습니다.', audioRom: 'mannaseo bangapseumnida.', d: 'Cosa vuol dire la frase che senti?', opzioni: ['Piacere di conoscerla.', 'Grazie mille.', 'Mi scusi.', 'A presto.'], giusta: 0, spiegazione: '<b>만나서 반갑습니다</b> = «piacere di conoscerla» (letteralmente «sono felice di incontrarla»).' },
    { tipo: 'pronuncia', frase: '안녕하세요?', rom: 'annyeonghaseyo?', it: 'Buongiorno.', nota: 'La <b>ㅇ</b> finale di 안 e 녕 suona «ng»; pronuncia «an-nyeong-ha-se-yo» con l’intonazione che sale alla fine, perché è una domanda.' }
  ]
};

UNITA['a1-1'].esercizi.push(
  { tipo: 'dettato', d: 'Ascolta e scrivi il saluto.', audio: '안녕하세요. 만나서 반가워요.', rom: 'annyeonghaseyo. mannaseo bangawoyo.', risposte: ['안녕하세요. 만나서 반가워요.'], spiegazione: '<b>만나서 반가워요</b> = «piacere di conoscerti»: si dice dopo il primo saluto.' },
  { tipo: 'correggi', d: 'Trova la parola sbagliata nella frase.', frase: ['저는', '학생은', '이에요'], giusta: 1, correzione: '저는 학생이에요.', spiegazione: 'Con <b>학생</b>, che finisce in consonante, si usa <b>이에요</b>: 저는 학생이에요. La particella 은/는 non si ripete dopo il soggetto.' }
);
