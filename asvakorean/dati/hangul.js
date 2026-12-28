/* asvakorean., l’alfabeto Hangul: tre lezioni con esercizi. © 2026 Aldo Dadone, CC BY-NC-SA 4.0 */
window.HANGUL = {
  intro: 'L’Hangul (한글) è l’alfabeto del coreano. Le lettere non si scrivono in fila, ma si compongono in blocchi quadrati: ogni blocco è una sillaba. In tre lezioni impari a leggere e a pronunciare bene.',
  rapida: {
    vocali: [{ ko: 'ㅏ', rom: 'a' }, { ko: 'ㅑ', rom: 'ya' }, { ko: 'ㅓ', rom: 'eo' }, { ko: 'ㅕ', rom: 'yeo' }, { ko: 'ㅗ', rom: 'o' }, { ko: 'ㅛ', rom: 'yo' }, { ko: 'ㅜ', rom: 'u' }, { ko: 'ㅠ', rom: 'yu' }, { ko: 'ㅡ', rom: 'eu' }, { ko: 'ㅣ', rom: 'i' }],
    consonanti: [{ ko: 'ㄱ', rom: 'g/k' }, { ko: 'ㄴ', rom: 'n' }, { ko: 'ㄷ', rom: 'd/t' }, { ko: 'ㄹ', rom: 'r/l' }, { ko: 'ㅁ', rom: 'm' }, { ko: 'ㅂ', rom: 'b/p' }, { ko: 'ㅅ', rom: 's' }, { ko: 'ㅇ', rom: '–/ng' }, { ko: 'ㅈ', rom: 'j' }, { ko: 'ㅊ', rom: 'ch' }, { ko: 'ㅋ', rom: 'k' }, { ko: 'ㅌ', rom: 't' }, { ko: 'ㅍ', rom: 'p' }, { ko: 'ㅎ', rom: 'h' }],
    batchim: [{ ko: 'ㄱ', rom: 'k' }, { ko: 'ㄴ', rom: 'n' }, { ko: 'ㄷ', rom: 't' }, { ko: 'ㄹ', rom: 'l' }, { ko: 'ㅁ', rom: 'm' }, { ko: 'ㅂ', rom: 'p' }, { ko: 'ㅇ', rom: 'ng' }]
  },
  lezioni: [
    {
      id: 'h1', breve: 'Prima lezione', titolo: 'Lettere e sillabe', sottotitolo: 'Vocali, consonanti e come nasce un blocco: le basi per leggere qualsiasi parola.',
      parti: [
        {
          titolo: 'Che cos’è l’Hangul',
          testo: [
            'L’Hangul fu ideato nel 1443 e promulgato nel 1446 sotto il re Sejong con il nome di <b>훈민정음</b> (hunminjeongeum, «i suoni giusti per istruire il popolo»). Prima si scriveva con i caratteri cinesi, difficili da imparare per la maggior parte della gente.',
            'Le lettere di base sono <b>24</b>: 14 consonanti e 10 vocali. A queste si aggiungono le consonanti tese (<span class="f">ㄲ ㄸ ㅃ ㅆ ㅉ</span>) e le vocali composte: in tutto <b>40</b> lettere, 19 consonanti e 21 vocali.',
            'Regola d’oro: le lettere non vanno una dopo l’altra come in italiano. <b>Consonante + vocale</b> (e, se c’è, una consonante finale) formano un blocco quadrato, e ogni blocco si legge come una sola sillaba. Per esempio <span class="f">ㅎ + ㅏ = 하</span> (ha), <span class="f">ㄴ + ㅏ = 나</span> (na).'
          ],
          parole: [{ ko: '한글', rom: 'hangeul', it: 'Hangul, l’alfabeto coreano' }, { ko: '한국어', rom: 'hangugeo', it: 'lingua coreana' }]
        },
        {
          titolo: 'Le dieci vocali semplici',
          testo: [
            'Le vocali si scrivono con tratti orizzontali e verticali. Quelle con il tratto verticale (<span class="f">ㅏ ㅑ ㅓ ㅕ ㅣ</span>) vanno a destra della consonante; quelle con il tratto orizzontale (<span class="f">ㅗ ㅛ ㅜ ㅠ ㅡ</span>) vanno sotto.',
            'Attenzione a <b>ㅓ</b> (eo) e <b>ㅡ</b> (eu): non esistono suoni identici in italiano. <b>eo</b> è una «o» aperta, <b>eu</b> è una «u» non arrotondata, a metà tra «i» e «u». La <b>ㅐ</b> (ae) e la <b>ㅔ</b> (e), che incontrerai nelle parole, a Seoul si pronunciano ormai quasi allo stesso modo, come una «e».'
          ],
          tabella: {
            cap: ['Vocale', 'Romanizzazione', 'Suono'],
            righe: [['ㅏ', 'a', 'a di «casa»'], ['ㅑ', 'ya', 'ia di «piano»'], ['ㅓ', 'eo', 'o aperta'], ['ㅕ', 'yeo', 'io aperta'], ['ㅗ', 'o', 'o chiusa di «sole»'], ['ㅛ', 'yo', 'io chiusa'], ['ㅜ', 'u', 'u di «luna»'], ['ㅠ', 'yu', 'iu'], ['ㅡ', 'eu', 'u non arrotondata'], ['ㅣ', 'i', 'i di «vino»']]
          },
          parole: [{ ko: '아기', rom: 'agi', it: 'bambino, bambina' }, { ko: '우유', rom: 'uyu', it: 'latte' }, { ko: '오이', rom: 'oi', it: 'cetriolo' }, { ko: '여우', rom: 'yeou', it: 'volpe' }, { ko: '야구', rom: 'yagu', it: 'baseball' }, { ko: '유리', rom: 'yuri', it: 'vetro' }]
        },
        {
          titolo: 'Le quattordici consonanti di base',
          testo: [
            'Cinque consonanti sono <b>aspirate</b> (<span class="f">ㅊ ㅋ ㅌ ㅍ</span> e <span class="f">ㅎ</span>): si pronunciano con uno sbuffo d’aria in più. La <b>ㅇ</b> all’inizio di una sillaba non ha suono: si mette solo come «segnaposto» perché il blocco deve cominciare da una consonante (<span class="f">아 = a</span>, <span class="f">오 = o</span>). In fondo alla sillaba, invece, la ㅇ suona <b>ng</b>.',
            'La <b>ㄹ</b> è un suono tra «r» e «l»: a inizio sillaba somiglia a una «r» battuta (<span class="f">라마</span> rama, «lama»), in fondo alla sillaba è una «l» (<span class="f">물</span> mul, «acqua»).'
          ],
          tabella: {
            cap: ['Consonante', 'Romanizzazione', 'Suono'],
            righe: [['ㄱ', 'g / k', 'g di «gatto» a inizio sillaba, k a fine sillaba'], ['ㄴ', 'n', 'n di «naso»'], ['ㄷ', 'd / t', 'd di «dado», t a fine sillaba'], ['ㄹ', 'r / l', 'r a inizio sillaba, l in fondo'], ['ㅁ', 'm', 'm di «mano»'], ['ㅂ', 'b / p', 'b di «banca», p a fine sillaba'], ['ㅅ', 's', 's di «sole» (davanti a i suona come «sc»)'], ['ㅇ', '– / ng', 'muta a inizio sillaba, ng in fondo'], ['ㅈ', 'j', 'gi di «giorno»'], ['ㅊ', 'ch', 'c di «cena», aspirata'], ['ㅋ', 'k', 'k aspirata'], ['ㅌ', 't', 't aspirata'], ['ㅍ', 'p', 'p aspirata'], ['ㅎ', 'h', 'h di «hotel», leggera']]
          },
          parole: [{ ko: '나무', rom: 'namu', it: 'albero' }, { ko: '바다', rom: 'bada', it: 'mare' }, { ko: '사과', rom: 'sagwa', it: 'mela' }, { ko: '포도', rom: 'podo', it: 'uva' }, { ko: '두부', rom: 'dubu', it: 'tofu' }, { ko: '치마', rom: 'chima', it: 'gonna' }, { ko: '토마토', rom: 'tomato', it: 'pomodoro' }, { ko: '하마', rom: 'hama', it: 'ippopotamo' }]
        },
        {
          titolo: 'Come nasce una sillaba',
          testo: [
            'La consonante sta in alto o a sinistra; la vocale decide la forma del blocco. Con una vocale verticale si va a destra (<span class="f">가</span>, <span class="f">나</span>, <span class="f">다</span>); con una vocale orizzontale si va sotto (<span class="f">고</span>, <span class="f">노</span>, <span class="f">도</span>).',
            'Quando c’è una consonante finale, questa va in fondo al blocco: <span class="f">ㄱ + ㅏ + ㄴ = 간</span> (gan). La studieremo nella lezione 2 con il nome di <b>batchim</b>.',
            'Una sillaba con ㅇ iniziale si legge semplicemente con la sua vocale: <span class="f">아</span> a, <span class="f">오</span> o, <span class="f">우</span> u, <span class="f">이</span> i.'
          ],
          parole: [{ ko: '아이', rom: 'ai', it: 'bambino, bambina' }, { ko: '오리', rom: 'ori', it: 'anatra' }, { ko: '가수', rom: 'gasu', it: 'cantante' }, { ko: '지도', rom: 'jido', it: 'mappa' }, { ko: '고기', rom: 'gogi', it: 'carne' }, { ko: '피아노', rom: 'piano', it: 'pianoforte' }]
        },
        {
          titolo: 'Consonanti tese e aspirate',
          testo: [
            'Alcune consonanti formano terne: <b>semplice</b>, <b>tesa</b> e <b>aspirata</b>. La tesa si scrive doppia e si pronuncia con la gola tesa, senza aria: <span class="f">ㄲ</span> kk, <span class="f">ㄸ</span> tt, <span class="f">ㅃ</span> pp, <span class="f">ㅆ</span> ss, <span class="f">ㅉ</span> jj. L’aspirata aggiunge uno sbuffo d’aria: <span class="f">ㅋ</span> k, <span class="f">ㅌ</span> t, <span class="f">ㅍ</span> p, <span class="f">ㅊ</span> ch.',
            'Per chi parla italiano la differenza tra semplice, tesa e aspirata è la parte più difficile della pronuncia: allenala con calma, anche con la voce del browser. La romanizzazione ufficiale (Revised Romanization) le distingue: <b>g</b> / <b>kk</b> / <b>k</b>, <b>d</b> / <b>tt</b> / <b>t</b>, <b>b</b> / <b>pp</b> / <b>p</b>, <b>j</b> / <b>jj</b> / <b>ch</b>.'
          ],
          tabella: {
            cap: ['Semplice', 'Tesa', 'Aspirata'],
            righe: [['ㄱ g', 'ㄲ kk', 'ㅋ k'], ['ㄷ d', 'ㄸ tt', 'ㅌ t'], ['ㅂ b', 'ㅃ pp', 'ㅍ p'], ['ㅅ s', 'ㅆ ss', '—'], ['ㅈ j', 'ㅉ jj', 'ㅊ ch']]
          },
          parole: [{ ko: '꼬마', rom: 'kkoma', it: 'bimbo, piccolino' }, { ko: '까치', rom: 'kkachi', it: 'gazza' }, { ko: '아빠', rom: 'appa', it: 'papà' }, { ko: '뿌리', rom: 'ppuri', it: 'radice' }, { ko: '코', rom: 'ko', it: 'naso' }, { ko: '키', rom: 'ki', it: 'statura, chiave' }, { ko: '차', rom: 'cha', it: 'tè' }, { ko: '피', rom: 'pi', it: 'sangue' }]
        }
      ],
      esercizi: [
        { tipo: 'scelta', d: 'Quale lettera si legge «a»?', opzioni: ['ㅏ', 'ㅓ', 'ㅗ', 'ㅣ'], giusta: 0, spiegazione: 'La <b>ㅏ</b> si legge «a». <b>ㅓ</b> è «eo» (o aperta), <b>ㅗ</b> è «o» e <b>ㅣ</b> è «i».' },
        { tipo: 'scelta', d: 'Come si legge la sillaba <b>고</b>?', opzioni: ['go', 'gu', 'geo', 'gi'], giusta: 0, spiegazione: '<b>ㄱ</b> + <b>ㅗ</b> = <b>고</b>, che si legge «go»: la vocale orizzontale ㅗ va sotto la consonante.' },
        { tipo: 'completa', d: 'La sillaba che si legge «na» si scrive ___.', risposte: ['나'], parole: ['나', '다', '마'], spiegazione: '<b>ㄴ</b> (n) + <b>ㅏ</b> (a) = <b>나</b> (na).' },
        { tipo: 'abbina', d: 'Abbina ogni sillaba alla sua pronuncia.', coppie: [['가', 'ga'], ['누', 'nu'], ['비', 'bi'], ['소', 'so'], ['하', 'ha']], spiegazione: 'Ricorda: la vocale verticale va a destra (가, 비, 소), quella orizzontale va sotto (누).' },
        { tipo: 'ascolto', audio: '바다', audioRom: 'bada', d: 'Ascolta e scegli la parola che senti.', opzioni: ['바다', '포도', '사과', '나무'], giusta: 0, spiegazione: '<b>바다</b> si legge «bada» e vuol dire «mare». <b>포도</b> è podo (uva), <b>사과</b> è sagwa (mela), <b>나무</b> è namu (albero).' },
        { tipo: 'pronuncia', frase: '아기', rom: 'agi', it: 'bambino, bambina', nota: 'La <b>ㄱ</b> tra due vocali si sente morbida, quasi una «g» italiana. Ripeti due volte, poi confronta con l’audio.' }
      ]
    },
    {
      id: 'h2', breve: 'Seconda lezione', titolo: 'Batchim: la consonante finale', sottotitolo: 'Il suono che chiude la sillaba, i sette suoni finali, il passaggio alla vocale successiva e i batchim doppi.',
      parti: [
        {
          titolo: 'Cos’è il batchim',
          testo: [
            'Il <b>받침</b> (batchim) è la consonante che sta in fondo al blocco, sotto la vocale: in <span class="f">밥</span> (bap, riso) il batchim è <b>ㅂ</b>; in <span class="f">집</span> (jip, casa) è <b>ㅂ</b>; in <span class="f">산</span> (san, montagna) è <b>ㄴ</b>.',
            'Il batchim non si pronuncia come una consonante piena: la bocca si chiude e il suono si ferma. Per questo, anche se le consonanti sono 14, i suoni finali possibili sono solo <b>sette</b>: <span class="f">ㄱ, ㄴ, ㄷ, ㄹ, ㅁ, ㅂ, ㅇ</span>. Tutte le altre consonanti finali si leggono come uno di questi sette.'
          ],
          parole: [{ ko: '국', rom: 'guk', it: 'zuppa' }, { ko: '밥', rom: 'bap', it: 'riso cotto, pasto' }, { ko: '집', rom: 'jip', it: 'casa' }, { ko: '물', rom: 'mul', it: 'acqua' }, { ko: '산', rom: 'san', it: 'montagna' }, { ko: '강', rom: 'gang', it: 'fiume' }]
        },
        {
          titolo: 'I sette suoni finali',
          testo: [
            'Ecco la tabella da tenere a portata di mano. Il suono tra parentesi è la romanizzazione ufficiale.',
            'Nota bene: <b>ㅅ, ㅆ, ㅈ, ㅊ, ㅌ, ㅎ</b> in fondo alla sillaba si leggono tutti come una <b>t</b> «fermata»: <span class="f">옷</span> si legge «ot», non «os». E <b>ㄲ, ㅋ</b> si leggono come una <b>k</b> fermata: <span class="f">밖</span> è «bak».'
          ],
          tabella: {
            cap: ['Suono finale', 'Lettere che lo producono', 'Esempi'],
            righe: [['ㄱ (k)', 'ㄱ, ㅋ, ㄲ', '국 guk (zuppa), 밖 bak (fuori)'], ['ㄴ (n)', 'ㄴ', '산 san (montagna), 눈 nun (neve, occhio)'], ['ㄷ (t)', 'ㄷ, ㅅ, ㅆ, ㅈ, ㅊ, ㅌ, ㅎ', '옷 ot (vestito), 낮 nat (giorno), 꽃 kkot (fiore), 밭 bat (campo)'], ['ㄹ (l)', 'ㄹ', '물 mul (acqua), 말 mal (parola, cavallo)'], ['ㅁ (m)', 'ㅁ', '밤 bam (notte, castagna), 감 gam (cachi)'], ['ㅂ (p)', 'ㅂ, ㅍ', '밥 bap (riso), 앞 ap (davanti), 잎 ip (foglia)'], ['ㅇ (ng)', 'ㅇ', '강 gang (fiume), 공 gong (palla)']]
          },
          parole: [{ ko: '꽃', rom: 'kkot', it: 'fiore' }, { ko: '옷', rom: 'ot', it: 'vestito' }, { ko: '낮', rom: 'nat', it: 'giorno (diurno)' }, { ko: '밭', rom: 'bat', it: 'campo coltivato' }, { ko: '앞', rom: 'ap', it: 'davanti' }, { ko: '잎', rom: 'ip', it: 'foglia' }]
        },
        {
          titolo: 'Il batchim si sposta: la liaison',
          testo: [
            'Quando dopo il batchim arriva una vocale (per esempio una particella come <b>이/가</b>, <b>을/를</b> o <b>에</b>, oppure una desinenza che comincia per vocale), la consonante finale «scivola» sulla sillaba successiva e riprende il suo suono vero. Si chiama <b>연음</b> (yeon-eum, collegamento).',
            'Attenzione: succede anche con le lettere che a fine sillaba si leggevano «t»: <span class="f">꽃이</span> non è «kkoti» ma <b>꼬치</b> (kkochi); <span class="f">옷을</span> è <b>오슬</b> (oseul).',
            'Con il batchim <b>ㅇ</b> non cambia nulla: <span class="f">강이</span> resta «gang-i».'
          ],
          tabella: {
            cap: ['Scritto', 'Si legge', 'Romanizzazione'],
            righe: [['밥이', '바비', 'babi'], ['옷을', '오슬', 'oseul'], ['꽃이', '꼬치', 'kkochi'], ['집에', '지베', 'jibe'], ['한국어', '한구거', 'hangugeo']]
          },
          parole: [{ ko: '밥이', rom: 'babi', it: 'il riso (soggetto)' }, { ko: '꽃이', rom: 'kkochi', it: 'il fiore (soggetto)' }, { ko: '집에', rom: 'jibe', it: 'a casa, in casa' }, { ko: '한국어', rom: 'hangugeo', it: 'lingua coreana' }]
        },
        {
          titolo: 'I batchim doppi (겹받침)',
          testo: [
            'Alcuni batchim sono formati da due consonanti. In genere se ne pronuncia una sola; davanti a una vocale, invece, spesso si sentono tutte e due, divise tra le sillabe.',
            'Esempi davanti a vocale: <span class="f">값이</span> → 갑시 (gap-si), <span class="f">읽어요</span> → 일거요 (il-geo-yo), <span class="f">없어요</span> → 업써요 (eop-sseo-yo), <span class="f">앉아요</span> → 안자요 (an-ja-yo).'
          ],
          tabella: {
            cap: ['Scritto', 'Si legge', 'Significato'],
            righe: [['값', '갑 (gap)', 'prezzo'], ['닭', '닥 (dak)', 'gallo'], ['삶', '삼 (sam)', 'vita'], ['읽다', '익따 (ik-da)', 'leggere'], ['없다', '업따 (eop-da)', 'non esserci'], ['앉다', '안따 (an-da)', 'sedersi'], ['여덟', '여덜 (yeodeol)', 'otto']]
          },
          parole: [{ ko: '값', rom: 'gap', it: 'prezzo' }, { ko: '닭', rom: 'dak', it: 'gallo' }, { ko: '삶', rom: 'sam', it: 'vita' }, { ko: '읽다', rom: 'ikda', it: 'leggere' }, { ko: '없다', rom: 'eopda', it: 'non esserci, non avere' }, { ko: '여덟', rom: 'yeodeol', it: 'otto' }]
        }
      ],
      esercizi: [
        { tipo: 'scelta', d: 'Come si legge <b>낮</b>?', opzioni: ['nat', 'naj', 'nas', 'na'], giusta: 0, spiegazione: 'Il batchim <b>ㅈ</b> si legge come una <b>t</b> fermata: <b>낮</b> → nat (giorno).' },
        { tipo: 'scelta', d: 'Quale di queste sillabe ha un batchim?', opzioni: ['밥', '바', '아', '오'], giusta: 0, spiegazione: '<b>밥</b> ha il batchim <b>ㅂ</b> in fondo. <b>바</b>, <b>아</b> e <b>오</b> sono formate solo da consonante e vocale.' },
        { tipo: 'completa', d: '<b>밥이</b> si legge ___ (in Hangul).', risposte: ['바비', 'babi'], parole: ['바비', '밥이', '바피', '바기'], spiegazione: 'Con la liaison il batchim ㅂ passa alla sillaba dopo: <b>밥이</b> → <b>바비</b> (babi).' },
        { tipo: 'scelta', d: 'Come si legge <b>꽃</b>, da solo?', opzioni: ['kkot', 'kkochi', 'kkos', 'kko'], giusta: 0, spiegazione: 'Da solo, il batchim <b>ㅊ</b> di <b>꽃</b> si legge «t»: kkot. Davanti a vocale diventerebbe <b>꼬치</b> (kkochi).' },
        { tipo: 'abbina', d: 'Abbina ogni parola al suo significato.', coppie: [['집', 'casa'], ['물', 'acqua'], ['산', 'montagna'], ['밥', 'riso, pasto'], ['꽃', 'fiore']], spiegazione: 'Osserva il batchim: ㅂ in 집 e 밥, ㄹ in 물, ㄴ in 산, ㅊ in 꽃 (che si legge «t»).' },
        { tipo: 'ascolto', audio: '밥이', audioRom: '바비 (babi)', d: 'Ascolta. Come si legge la parola scritta <b>밥이</b>?', opzioni: ['바비', '바피', '바기', '밥이'], giusta: 0, spiegazione: 'L’audio legge <b>바비</b> (babi): con la liaison il batchim ㅂ si sposta davanti alla vocale.' },
        { tipo: 'pronuncia', frase: '읽다', rom: 'ikda', it: 'leggere', nota: 'Batchim doppio <b>ㄺ</b> seguito da ㄷ: si pronuncia ㄱ, e la ㄷ dopo il batchim si rafforza in «tt»: <b>익따</b> (ikda).' }
      ]
    },
    {
      id: 'h3', breve: 'Terza lezione', titolo: 'Regole di lettura e pronuncia', sottotitolo: 'I cambi di suono più importanti del coreano standard: nasalizzazione, aspirazione, tensificazione, palatalizzazione e la particella 의.',
      parti: [
        {
          titolo: 'Perché non si legge lettera per lettera',
          testo: [
            'In coreano molte consonanti cambiano suono a contatto con altre. Sono regole regolari, non eccezioni: legano le sillabe dentro la parola o tra una parola e la particella che segue. La romanizzazione ufficiale scrive la <b>pronuncia reale</b>, non la scrittura: per questo <span class="f">좋다</span> si scrive «jota» e non «johda».',
            'Qui trovi le cinque regole che incontri di più da subito. Non serve impararle a memoria: leggile, ascolta gli esempi e torna quando incontri una parola difficile.'
          ],
          tabella: {
            cap: ['Regola', 'Cosa succede', 'Esempio'],
            righe: [['Nasalizzazione', 'ㄱ/ㄷ/ㅂ + ㄴ/ㅁ → ㅇ/ㄴ/ㅁ', '국물 → 궁물 (gungmul)'], ['Liquidazione', 'ㄴ + ㄹ → ㄹㄹ; ㄹ + ㄴ → ㄹㄹ', '연락 → 열락 (yeollak)'], ['Palatalizzazione', 'ㄷ/ㅌ + 이 → 지/치', '같이 → 가치 (gachi)'], ['Aspirazione', 'ㄱ/ㄷ/ㅂ/ㅈ + ㅎ → ㅋ/ㅌ/ㅍ/ㅊ', '축하 → 추카 (chuka)'], ['Tensificazione', 'batchim + ㄱ/ㄷ/ㅂ/ㅅ/ㅈ → ㄲ/ㄸ/ㅃ/ㅆ/ㅉ', '학교 → 학꾜 (hakgyo)']]
          }
        },
        {
          titolo: 'Nasalizzazione',
          testo: [
            'Un batchim <b>ㄱ</b>, <b>ㄷ</b> o <b>ㅂ</b> seguito da <b>ㄴ</b> o <b>ㅁ</b> diventa nasale: <b>ㄱ → ㅇ</b>, <b>ㄷ → ㄴ</b>, <b>ㅂ → ㅁ</b>. È il caso di <span class="f">입니다</span>, che si legge sempre <b>임니다</b> (im-ni-da).'
          ],
          parole: [{ ko: '국물', rom: 'gungmul', it: 'brodo' }, { ko: '학년', rom: 'hangnyeon', it: 'anno scolastico' }, { ko: '입니다', rom: 'imnida', it: 'è (forma cortese formale)' }, { ko: '먹는', rom: 'meongneun', it: 'che mangia' }, { ko: '잡는', rom: 'jamneun', it: 'che prende' }]
        },
        {
          titolo: 'Liquidazione e palatalizzazione',
          testo: [
            '<b>Liquidazione:</b> quando <b>ㄴ</b> e <b>ㄹ</b> si incontrano, in qualunque ordine, suonano tutti e due come una «l» doppia: <span class="f">연락</span> → 열락 (yeollak), <span class="f">한라산</span> → 할라산 (Hallasan), <span class="f">진리</span> → 질리 (jilli), <span class="f">신라</span> → 실라 (Silla).',
            '<b>Palatalizzazione:</b> un batchim <b>ㄷ</b> o <b>ㅌ</b> seguito dalla vocale <b>이</b> (o dalla particella <b>이</b>) diventa <b>ㅈ</b> o <b>ㅊ</b>: <span class="f">굳이</span> → 구지 (guji), <span class="f">같이</span> → 가치 (gachi), <span class="f">밭이</span> → 바치 (bachi).'
          ],
          parole: [{ ko: '연락', rom: 'yeollak', it: 'contatto' }, { ko: '신라', rom: 'Silla', it: 'Silla (antico regno)' }, { ko: '같이', rom: 'gachi', it: 'insieme' }, { ko: '굳이', rom: 'guji', it: 'apposta, ostinatamente' }, { ko: '밭이', rom: 'bachi', it: 'il campo (soggetto)' }]
        },
        {
          titolo: 'Aspirazione e tensificazione',
          testo: [
            '<b>Aspirazione:</b> quando <b>ㄱ, ㄷ, ㅂ, ㅈ</b> incontrano <b>ㅎ</b> (e viceversa), nasce una consonante aspirata <b>ㅋ, ㅌ, ㅍ, ㅊ</b>: <span class="f">축하</span> → 추카 (chuka), <span class="f">입학</span> → 이팍 (ipak), <span class="f">좋다</span> → 조타 (jota), <span class="f">놓고</span> → 노코 (noko), <span class="f">많다</span> → 만타 (manta).',
            '<b>Tensificazione:</b> dopo un batchim <b>ㄱ, ㄷ, ㅂ</b>, le consonanti <b>ㄱ, ㄷ, ㅂ, ㅅ, ㅈ</b> diventano tese <b>ㄲ, ㄸ, ㅃ, ㅆ, ㅉ</b>: <span class="f">학교</span> → 학꾜 (hakgyo), <span class="f">국밥</span> → 국빱 (gukppap), <span class="f">먹다</span> → 먹따 (meoktta), <span class="f">잡다</span> → 잡따 (japtta), <span class="f">있다</span> → 읻따 (itda), <span class="f">책상</span> → 책쌍 (chaekssang).'
          ],
          parole: [{ ko: '축하', rom: 'chuka', it: 'auguri, congratulazioni' }, { ko: '입학', rom: 'ipak', it: 'immatricolazione, ingresso a scuola' }, { ko: '놓다', rom: 'nota', it: 'posare, mettere giù' }, { ko: '많다', rom: 'manta', it: 'essere molto, essere tanti' }, { ko: '학교', rom: 'hakgyo', it: 'scuola' }, { ko: '먹다', rom: 'meoktta', it: 'mangiare' }]
        },
        {
          titolo: 'Il batchim ㅎ e la particella 의',
          testo: [
            'Il <b>ㅎ</b> finale è debole: davanti a vocale sparisce. <span class="f">좋아요</span> → 조아요 (joayo), <span class="f">좋은</span> → 조은 (jo-eun), <span class="f">많아요</span> → 마나요 (manayo), <span class="f">싫어요</span> → 시러요 (sireoyo), <span class="f">않아요</span> → 아나요 (anayo).', 
            'La particella possessiva <b>의</b> («di») si pronuncia di solito come una «e» aperta, soprattutto nel parlato: <span class="f">나의 책</span> → 나에 책 (nae chaek, «il mio libro»). All’inizio di parola resta più vicina a «ui»: <span class="f">의사</span> (uisa, medico). Nei testi la vedrai scritta sempre <b>의</b>.',
            'Ultimo consiglio: la romanizzazione aiuta a leggere, ma gli occhi devono abituarsi prima all’Hangul. Copri la romanizzazione e prova a leggere: se sbagli, ascolta il pulsante di voce.'
          ],
          parole: [{ ko: '좋아요', rom: 'joayo', it: 'è buono, mi piace' }, { ko: '많아요', rom: 'manayo', it: 'c’è ne sono tanti, è molto' }, { ko: '싫어요', rom: 'sireoyo', it: 'non mi piace, no grazie' }, { ko: '의사', rom: 'uisa', it: 'medico' }, { ko: '나의 책', rom: 'nae chaek', it: 'il mio libro' }]
        }
      ],
      esercizi: [
        { tipo: 'scelta', d: 'Come si legge <b>국물</b>?', opzioni: ['궁물 (gungmul)', '국물 (gukmul)', '국뿔 (gukppul)', '구물 (gumul)'], giusta: 0, spiegazione: 'Nasalizzazione: il batchim <b>ㄱ</b> davanti a <b>ㅁ</b> diventa <b>ㅇ</b>, quindi <b>국물</b> → 궁물 (gungmul).' },
        { tipo: 'scelta', d: 'Come si legge <b>같이</b>?', opzioni: ['가치', '갇이', '가시', '같이'], giusta: 0, spiegazione: 'Palatalizzazione: il batchim <b>ㅌ</b> davanti a <b>이</b> diventa <b>ㅊ</b>: <b>같이</b> → <b>가치</b>, che si romanizza «gachi» e vuol dire «insieme».' },
        { tipo: 'scelta', d: 'Qual è la pronuncia corretta di <b>학교</b>?', opzioni: ['학꾜', '항교', '하교', '학교'], giusta: 0, spiegazione: 'Tensificazione: dopo il batchim <b>ㄱ</b>, la <b>ㄱ</b> di 교 si rafforza in <b>ㄲ</b>: <b>학꾜</b> (hakgyo).' },
        { tipo: 'completa', d: 'Scrivi in Hangul come si legge <b>좋아요</b>.', risposte: ['조아요'], parole: ['조아요', '좋아요', '조하요', '조와요'], spiegazione: 'Il batchim <b>ㅎ</b> davanti a vocale sparisce: 좋아요 → <b>조아요</b> (joayo).' },
        { tipo: 'abbina', d: 'Abbina ogni parola scritta alla sua pronuncia.', coppie: [['축하', '추카'], ['입학', '이팍'], ['많다', '만타'], ['놓다', '노타'], ['연락', '열락']], spiegazione: 'Aspirazione in 축하, 입학, 많다, 놓다; liquidazione in 연락 (ㄴ + ㄹ → ㄹㄹ).' },
        { tipo: 'ascolto', audio: '꽃이', audioRom: '꼬치 (kkochi)', d: 'Ascolta. Quale parola viene letta?', opzioni: ['꼬치 (꽃이)', '꼬시 (꽃이?)', '꼳이 (꽃이?)', '꼬기 (꽃이?)'], giusta: 0, spiegazione: 'Liaison + palatalizzazione: <b>꽃이</b> → <b>꼬치</b> (kkochi).' },
        { tipo: 'pronuncia', frase: '감사합니다', rom: 'gamsahamnida', it: 'grazie (formale)', nota: 'Si scrive <b>감사합니다</b>, ma si legge con la nasalizzazione di 합니다 → <b>함니다</b>: gam-sa-ham-ni-da. Prova a dirlo con lo stesso ritmo dell’audio.' }
      ]
    }
  ]
};
