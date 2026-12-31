# aldodadone.github.io

Il sito personale di Aldo Dadone, formatore e progettista didattico a Roma.

**Online:** [aldodadone.github.io](https://aldodadone.github.io/)

## asvanorsk.

La cartella `asvanorsk/` contiene il corso di norvegese, online su [aldodadone.github.io/asvanorsk/](https://aldodadone.github.io/asvanorsk/).
HTML, CSS e JavaScript semplici, senza librerie: si modifica direttamente nella cartella.
- `index.html`, `stile.css`, `app.js` (percorso, lezioni, mappa, guida e impostazioni), `sito.css` e `sito.js` (menù e piè di pagina del sito).
- `vie.js`: le 49 unità, i luoghi e le tappe. `unita/dNN.js`: testi, regole ed esercizi di ogni unità; si scaricano quando si apre l'unità.
- `voce/uNN.mp3` e `voce/lNN.mp3`: la voce di ogni unità e delle sue letture, in un file solo. Inizio e durata di ogni frase stanno in `CLIP` e `LC`, dentro `unita/dNN.js`: se cambia un testo letto a voce va rifatto anche l'audio. La voce è «talesyntese» di Piper (dati CC0).
- Unità 40–49 (B2): oltre alle tappe di sempre hanno il capitolo in due parti (`K1`, `K2`), le sue parole (`N`), un classico libero da diritti (`G`) e la scrittura guidata (`S`, esercizio `tema`). La loro voce sta in `voce/kNN.mp3`, con i tempi in `KC`. La tappa `Z`, nelle unità 13, 26, 39 e 49, è la prova di livello: gli esercizi li sceglie `scegliZ()` in `app.js`.
- Vocabolario: le tappe `V1`, `V2`… contengono solo le parole (`p`: norvegese, italiano, voce, esempio nelle due lingue, forma della parola da evidenziare); gli esercizi li crea `lessico()` in `app.js`, sempre nello stesso ordine. La pronuncia sta in `voce/pNN.mp3`, con i tempi in `PC`.
- Il ripasso nel tempo sta in `s.rip` (chiave `unità|tappa|esercizio`, valore `[gradino, giorno]`): se si aggiungono esercizi a una tappa vanno messi in fondo, così le chiavi già salvate restano valide.
- Prove per saltare (`provaU()` da un'unità a un'altra, `provaT()` dentro un'unità, in `app.js`): le domande vengono solo da quello che si salta. Da 10 domande e 75% per un'unità a 60 domande e 90% per tutto il corso. Una tappa saltata con la prova vale 2 in `s.fatte`, una fatta vale 1. `s.da` è l'unità di chi ne sta solo guardando un'altra; le prove a metà stanno in `s.corso`, con chiave `J:…`.
- Ripasso: la vista è in `ripV()`; gli esercizi in scadenza sono la sessione `RIP`, il ripasso libero è `RIL` e cresce con unità e tappe superate.
- Mappa: una carta geografica vera, in riquadri WebP (`mappa/mc-*` chiari, `ms-*` scuri), con sopra una tela che disegna percorso, città e nomi. Lo zoom va da `KMIN()` a `KMAX`. Il tracciato fra una città e la successiva segue strade, ferrovie e rotte: sta in `VIAG`, in `mappa.js`; il mezzo di ogni tratto è in `mezzi.js`.
- Dalla mappa all'unità: toccando una città si apre il menù a raggiera (`raggi()`), e da lì si entra con un cerchio che si allarga (`cerchio()`). I due pulsanti tondi, Ripasso e Mappa, li disegna `barraGiu()`: ognuno apre la sua schermata e la richiude.
- Animazioni: ci sono solo quelle che fanno capire dove si va, che cosa è cambiato o che la voce sta parlando. Niente si muove quando non si tocca niente. Prima di aggiungerne una si legge `CLAUDE.md`.
- `forme.js`, `varianti.js`, `cart.js`, `luoghi.js`, `mezzi.js`: i disegni di sentieri, cartoline e mappa. `formati.js`, `figure.js`, `scene.js`: quelli delle lezioni, che si scaricano con la prima lezione.
- `sw.js`: tiene sul dispositivo quello che si è aperto. Quando si cambia un file va aggiornato il numero di versione, uguale in `index.html`, `app.js` (`VER`) e `sw.js` (`V` e l'elenco dei file).
- I progressi stanno in `asva-v12`, le impostazioni in `asvanorsk-impostazioni`. Chi aveva cominciato con la versione precedente (`norsk-profil-v2`) ritrova le lezioni fatte: se ne occupa `eredita()` in `app.js`.

## asvakorean.

La cartella `asvakorean/` contiene il corso di coreano (A1–C1), online su [aldodadone.github.io/asvakorean/](https://aldodadone.github.io/asvakorean/). Sorella di asvanorsk: stessa pagina del viaggio, stessi file semplici, senza librerie, e in più il coreano.
- `index.html`, `stile.css` (lo stile di asvanorsk più, in fondo, il livello coreano), `app.js` (viaggio, sessione delle tappe, mappa, guida e impostazioni), `disegni.js` (paesaggi, sfondo del viaggio, colline, timbri), `mappa.js` (i percorsi `VIAG` fra le 33 città, lungo le strade di Natural Earth), `mezzi.js` (`MEZ`: il mezzo di ogni tratto, `t` treno, `c` corriera, `a` aereo; `TR`, `TF`, `TP`, `CO`, `CF`, `CV`, `AE`, `AO`: i disegni di treno, corriera e aereo per l'animazione del viaggio), `sito.css` e `sito.js` (menù e piè di pagina del sito).
- `lingua.js` (`LINGUA`: pronuncia con assimilazioni, latinizzazione riveduta, tastiera a due mani, coniugazioni e irregolari, impronta dei file audio), `esercizi.js` (`ESERCIZI`: gli esercizi ricavati da vocabolario, esempi e alfabeto) e `strumenti.js` (alfabeto, sillabe, ricalco, suoni a confronto, tastiera, verbi, indice delle regole, dizionario; si scarica quando si apre).
- `dati/corso.js`: la mappa di livelli e unità (33 unità: l'alfabeto `a0`, poi dalla A1-1 alla C1-5; `r` i titoli delle regole, `v` quante parole, `vecchie` le 18 unità di prima). `unita/<id>.js`: lezione, grammatica, vocabolario, lettura, scrittura, esercizi di ogni unità; si caricano quando si apre l'unità.
- `dati/cultura.js`, `dati/letture.js` (testi letterari liberi da diritti, con crediti e fonti), `dati/esame.js` (informazioni TOPIK ed esempi), `dati/dizionario.js` (generato dalle unità: parola, forme per la ricerca, esempio, livello).
- Viaggio: una sola pagina (`main#casa`), senza indirizzi con `#`. `dati/luoghi.js` ha le 33 città (nome coreano e italiano, scena, posizione sulla mappa, testo della cartolina, scheda di cultura collegata). Ogni unità è un sentiero di tappe: parole (`voc`), racconto (`lez`), una tappa per regola (`g0`, `g1`…), lettura (`lett`), frasi tue (`scritta`), prova (`prova`); l'alfabeto ha dieci passi (`z0`–`z9`) e la prova. Ogni tappa è spiegazione più esercizi; la prova si supera con il 70% e cambia domande a ogni tentativo. In fondo c'è la cartolina; Minji, la mascotte, sta sulla tappa da fare; sotto il sentiero c'è la fermata successiva. Completate tutte le tappe si riceve la cartolina del luogo (`P.cartoline`, dentro `asvakorean-progresso`), che si apre in un riquadro. Se si guarda un'unità più avanti senza farla, `P.da` ricorda dove si era: in cima al sentiero compare l'avviso `.occh` per tornare indietro (`data-apu`) o per fare la prova (`data-jb`). Passando a un'altra unità parte l'animazione del viaggio (`M.viaggia`): il mezzo del tratto (`MEZ`: treno, corriera, o aereo per i voli da e per Jeju) segue il sentiero o l'arco; un tocco o Esc lo salta (`salta()`).
- Mappa: si apre dal pulsante tondo Mappa in basso a destra (`barraGiu()`), o dalla fermata successiva. È una carta vera della Corea del Sud, fatta come quella di asvanorsk: dati Natural Earth (pubblico dominio) e quote pvlib, disegnata in riquadri WebP in `mappa/` (un foglio intero leggero, riquadri medi e di dettaglio; si scaricano solo quando si vedono) e dipinta su `#mcv` in `app.js`. La proiezione ha centro a 127,5° E e 36,3° N, la stessa dei riquadri; una unità vale 0,924 km. Sopra la carta si disegnano i percorsi tra le 33 città (ambra i tratti fatti, blu gli altri; traversine per il treno; i voli per e da Jeju non si disegnano), il reticolo con i gradi, i nomi geografici con la scala e le 33 città: numero e nome compaiono avvicinando (sempre per l'unità scelta e per quella in corso). Si trascina e si ingrandisce (rotella, doppio tocco, spillo); i pulsanti A1–C1 inquadrano il livello, «Elenco» apre l'elenco delle unità. Il riquadro in basso mostra l'unità scelta, le sue tappe e la cartolina. I riquadri stanno in `asva-core-unita`; se cambia la proiezione vanno rigenerati con gli strumenti di asvanorsk (adattati: `luoghi_kr.json`, centro 127,5/36,3). Toccando un luogo si apre il menù a raggiera (`raggi()`): Guarda, la prova per saltare le unità o la cartolina. Si entra e si esce dalla mappa con un cerchio (`cerchio()`, `entraDa()`, `entraMappa()`, `esceMappa()`); i pulsanti tondi sono tre: Strumenti, Ripasso e Mappa.
- Tappe ed extra si aprono a tutto schermo (`#ov`), come in asvanorsk, con barra di avanzamento, pulsante della regola e piè di pagina con l'esito. Dizionario, Esami e TOPIK, Letture, Cultura e «Ripassa gli errori» si aprono da lì, dalla Guida o da «Elenco».
- Audio: `dati/voce.js` elenca i 2.844 file in `voce/*.mp3` (circa 34 MB, mono 22050 Hz, scaricati solo quando si ascoltano). Il nome è l'impronta del testo (`LINGUA.hash`), quindi la stessa frase ha un solo file. Sono generati con Piper e la voce `ko_KR-kss-medium` (dataset KSS, CC BY-NC-SA 4.0) a partire dalla pronuncia effettiva (`LINGUA.pronuncia`), non dalla grafia. Se cambia un testo coreano va rifatto il suo file; dove manca parla la voce `ko-KR` del browser. «Ascolta tutto» legge una lezione, una lettura o una poesia frase per frase.
- Esercizi di undici tipi (scelta, ascolto, completa, abbina, riordina, pronuncia, dettato, trova l'errore, trasforma, componi la sillaba, ricalca la lettera), circa 1.500. Dove si scrive c'è la tastiera coreana a schermo; dove si parla ci si può registrare e riascoltare (la registrazione non esce dal dispositivo). L'errore viene spiegato lettera per lettera (`spiega()`). Durante gli esercizi si apre «Rivedi la regola». Gli errori tornano a fine tappa e nel ripasso di domani; le risposte giuste tornano dopo 2, 5, 12, 30 e 75 giorni. Il ripasso sta nel pulsante tondo Ripasso (`#rip`, `ripV()`): per oggi, libero o di una sola unità. La prova per saltare le unità (`provaU()`, `mode:'salto'`) fa domande solo sulle unità non ancora fatte, in ordine: più unità si saltano, più domande ci sono e più alta è la soglia; chi passa le trova fatte (`P.saltate`), gli errori vanno nel ripasso, e se si è solidi solo su un pezzo si può ripartire da lì (`data-parz`). Se si esce o si ricarica a metà, la tappa resta «Lasciata a metà» e riprende dalla stessa domanda (`localStorage`, `asvakorean-tappe`).
- La guida (pulsante tondo in alto a destra) raccoglie le impostazioni (tema, velocità della voce, ascolto automatico, testo 90–130%, romanizzazione, carattere leggibile, interlinea, contrasto, animazioni, traduzioni), il codice per esportare/importare i progressi e «Scarica tutto» (offline).
- I progressi stanno in `asvakorean-progresso` (`ver`: 2, i progressi della versione a 18 unità si convertono da soli in `migra()`; `v`: unità aperta, `sez`: tappe fatte, `es`, `prove`, `esami`, `scritti`, `rip`, `err`, `cartoline`, `saltate`, `corso`, `sal`, `da`), le impostazioni in `asvakorean-impostazioni`. Il tema chiaro/scuro è condiviso con il resto del sito (`aldodadone.tema`).
- `sw.js`: tiene sul dispositivo quello che si è aperto. Quando si cambia un file va aggiornato il numero di versione, uguale in `index.html`, `app.js` (`VER`) e `sw.js` (`V` e l'elenco dei file).

## pianopiano. · Italiano L2

La cartella `italiano/` contiene il corso di italiano L2 (A1–B2), online su [aldodadone.github.io/italiano/](https://aldodadone.github.io/italiano/).
© Jackeline Vanessa Herrera; progettato e realizzato da Aldo Dadone.
Anche qui è la versione già pronta (`dist/` del progetto `italiano-l2`): per aggiornarla si sostituisce il contenuto della cartella.
La firma dell'attestato va messa in `italiano/firma/firma.png` (istruzioni in `italiano/firma/LEGGIMI.md`).

## Semargine

La cartella `scrittura/` contiene Semargine, un'applicazione per scrivere online su [aldodadone.github.io/scrittura/](https://aldodadone.github.io/scrittura/): la home con lo scaffale dei progetti (`index.html`, `scrittura/js/casa.js`), il foglio (`foglio.html`) e la guida (`guida.html`). Non usa librerie né servizi esterni: i testi restano nel browser di chi scrive.
Gli spazi sono due, separati, e si cambiano dalle Impostazioni del foglio (o con `foglio.html?spazio=creativa` e `foglio.html?spazio=accademica`). La pagina è la stessa; quello che ha `data-solo` si vede in uno spazio soltanto, e i nomi e i testi di ognuno stanno in `scrittura/js/spazi.js`. Il linguaggio inclusivo c'è in tutti e due.
È installabile (`scrittura/manifest.webmanifest`, icone in `scrittura/icone/`) e funziona senza rete grazie a `scrittura/sw.js`. Quando si cambia un file di stile o uno script basta aggiornare il suo `?v=` nelle pagine. L'invito a installarla, le istruzioni per Safari e il colore della barra stanno in `scrittura/js/installa.js`; la schermata di avvio prende la palette scelta perché `sw.js` colora il manifesto. Le immagini della finestra di installazione sono in `scrittura/schermate/` (JPEG, stesse proporzioni per ogni gruppo): vanno rifatte quando cambia l'aspetto, insieme a quelle della Guida in `img/scrittura/`.
Le parole segnalate, le spiegazioni e le alternative stanno tutte in `scrittura/js/regole.js`, con le istruzioni in cima al file. I temi di colore sono in `scrittura/colori.css`.
Le regole delle citazioni APA (settima edizione, con le forme italiane «A cura di» e «s.d.») stanno in `scrittura/js/fonti.js`; la ricerca in Crossref e Open Library (solo le parole cercate, mai il testo) in `scrittura/js/ricerca.js`; l'indice Gulpease e la soglia delle frasi lunghe in `scrittura/js/leggibilita.js`.
Capitoli e scene (i titoli T1 e T2 del foglio) si riordinano da `scrittura/js/struttura.js`. Le versioni precedenti dei testi stanno in IndexedDB, nel browser di chi scrive: `scrittura/js/versioni.js` (l'archivio è `scrittura/js/deposito.js`), con il confronto in `scrittura/js/confronto.js`. I movimenti sono tutti in `scrittura/animazioni.css`; i passaggi che tengono il filo (la copertina che diventa foglio, il pulsante che diventa finestra) partono da `scrittura/js/passaggi.js`. Nella home e nel foglio gli script non hanno `defer`: la pagina si mostra quando i testi ci sono già, e il passaggio trova dove arrivare.
Per continuare su un altro dispositivo un testo, o tutti, viaggiano in un file: `scrittura/js/trasferisci.js`. Riaprendolo, un testo che c'è già si aggiorna alla stesura più recente e l'altra va fra le versioni.

L'Albero e i Capitoli sono viste che nascono dal foglio: come si entra e si torna al punto esatto è in `scrittura/js/scena.js`, l'aspetto comune in `scrittura/scene.css`. Le frasi che raccontano ogni livello dell'Albero sono in cima a `scrittura/js/albero.js` (`livelli`).
Indietro sale sempre di un gradino (progetti, capitoli, foglio, quello che ci si apre sopra), dal pulsante in basso come dal tasto del telefono: è in `scrittura/js/gerarchia.js`.
Nello spazio creativo personaggi e luoghi sono i rami dell'albero della storia: domande, posti dei rami e movimento stanno in `scrittura/js/albero.js`, l'aspetto in `scrittura/albero.css`. Ogni risposta si salva mentre si scrive, nello stesso formato delle vecchie schede, che quindi diventano rami da sole. Le parole ripetute stanno in `scrittura/js/storie.js`, gli strumenti dello spazio accademico in `scrittura/js/studio.js`.
Su telefono e tablet tutti i comandi passano da un pulsante unico (`scrittura/js/comandi.js`), che contiene anche le impostazioni. La larghezza a cui compare è scritta in due punti che devono restare uguali: `stretto` in `scrittura/js/app.js` e la regola `@media` in `scrittura/scrittura.css`.
Il carattere «Più leggibile» è Atkinson Hyperlegible, del Braille Institute (licenza in `fonts/atkinson-hyperlegible-OFL.txt`).
I suoni d'ambiente sono generati dal browser (`scrittura/js/suoni.js`). Le radio già pronte sono due, Nightride Chillsynth e Moss Garden: i loro indirizzi stanno in `scrittura/foglio.html`, negli attributi `data-radio`. Nessuna delle due pubblica condizioni per chi le inserisce in altri siti: se lo chiedono, vanno tolte. Party Vibe è stata tolta perché non partiva. SomaFM vieta l'uso senza un permesso scritto.

## Crediti

La mappa dell'Unione europea nella pagina Progetti è adattata da [MapSVG](https://mapsvg.com/) (pacchetto `@svg-maps/world`), con licenza [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.it): i 27 paesi sono stati uniti in un'unica forma e i contorni leggermente smussati.

## Muskoka

La cartella `muskoka/` contiene la pagina in inglese per i servizi rivolti al Muskoka, nel design system «Muskoka · Quattro stagioni» (la palette cambia con la stagione). Per ora non è collegata dal menù né dalla sitemap e chiede ai motori di ricerca di non indicizzarla.
I caratteri Fraunces e Nunito sono distribuiti con licenza [SIL Open Font License 1.1](https://openfontlicense.org/).
Lo sfondo della pagina Muskoka è una rielaborazione grafica dei dati [Natural Earth](https://www.naturalearthdata.com/) (pubblico dominio): laghi, baia e fiumi addolciti, con curve concentriche attorno all'acqua.
La stampa di esempio di Lake Muskoka nella pagina `muskoka/cottages/` usa la sagoma del lago e delle isole da OpenStreetMap: © OpenStreetMap contributors, licenza [ODbL](https://opendatacommons.org/licenses/odbl/).
Caratteri della stampa di esempio: Great Vibes e DM Mono, entrambi con licenza SIL Open Font License 1.1.

## La memoria delle pagine

Chi esce da una pagina e ci torna, da un link, con Indietro o ricaricando, la ritrova com'era. Se ne occupa `js/memoria.js`, uguale per tutto il sito: le istruzioni sono in cima al file. Resta nella scheda del browser finché non la si chiude.
Semargine, l'Esercitatore, le Officine e i due corsi tengono in più il lavoro vero e proprio, che resta anche dopo aver chiuso il browser. Il tema chiaro o scuro è uno solo per tutti (`aldodadone.tema`).

## Ritocchi da ripetere quando si aggiorna pianopiano.

`italiano/` è una versione già pronta: se si sostituisce con una nuova `dist/`, vanno riportati a mano questi punti.
- `italiano/sw.js`: le unità non stanno più nell'elenco iniziale. Si salvano quando si aprono o quando si scarica il loro audio (regola `pianopiano-unita` e righe in fondo al file).
- `italiano/assets/index-ripresa-1.js`: è il file principale del corso con i ritocchi che tengono lezioni ed esercizi lasciati a metà, fanno salire il tasto indietro di un gradino e seguono il tema del sito. Le funzioni aggiunte cominciano per `sito` e stanno in fondo al file; le chiamate si trovano cercando `sito`. Se il file cambia, cambia anche il nome, in `index.html` e in `sw.js`.
- `sito.css`, il collegamento `canonical` e l'anteprima del link (`og:image` con le sue misure e `twitter:card`) in `italiano/index.html`.

## Anteprime dei link

Le immagini che compaiono quando si condivide una pagina stanno in `img/og/`, una per pagina, e si rifanno tutte insieme con `strumenti/anteprime/anteprime.js` (le istruzioni sono in cima al file). Vanno rifatte quando una pagina cambia aspetto o se ne aggiunge una. Dopo si aggiorna il `?v=` negli `og:image`, altrimenti WhatsApp e gli altri continuano a mostrare l'immagine vecchia.

## Carattere dei testi

`fonts/inter-variabile.woff2` è Inter (SIL Open Font License 1.1) in un solo file, con i pesi da 400 a 800 e i soli segni usati nel sito. Se in una pagina serve un segno nuovo, va aggiunto al file.
