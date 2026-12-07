/* ==========================================================================
   OFFICINE ASVA · moduli di studio, unità 3 e 4
   ========================================================================== */
(function () {
  'use strict';

  /* ---------------------------------------------------------------- unità 3 */
  Moduli.registra(3, {
    titolo: 'Gabbia e spazi: l’ordine che non si vede',
    lead: 'La gabbia non si vede, ma si sente: è l’accordo invisibile che tiene allineate le parti di un foglio. Insieme ai margini, alla piega e al bianco decide dove il testo si posa e quanto respira. Il pieghevole a tre ante mostra perché è una questione di misure, non di intuizione.',
    dati: ['6 sezioni', 'circa 22 minuti di lettura', 'uno schema di gabbia, tre esempi impaginati'],
    sezioni: [
      {
        occhiello: 'Fondamenti',
        titolo: 'Che cos’è una gabbia',
        paragrafi: [
          'La gabbia è un insieme di linee invisibili che stabiliscono margini, colonne e distanze. Non è un disegno da mettere sotto il progetto: è un accordo, preso prima di cominciare, su dove le cose possono stare. Serve a garantire che due pagine diverse abbiano la stessa struttura e che chi impagina non debba decidere ogni volta da capo.',
          'Una gabbia semplice funziona quasi sempre: dodici colonne, un margine esterno, uno interno e una distanza fissa tra le colonne, il gutter. Dodici si usano perché si dividono bene, in due, in tre, in quattro, in sei. Il pieghevole a tre ante di questa unità si costruisce invece su tre colonne larghe, e la gabbia serve a tenere la stessa larghezza di testo nelle tre facciate.',
          'La gabbia si progetta dopo aver deciso il formato e prima di aver scritto la prima riga. Progettarla sul contenuto già impaginato produce una gabbia che assomiglia al contenuto e non regge quando il contenuto cambia; e cambia sempre, perché i testi arrivano a pezzi e le immagini hanno misure diverse da quelle previste.',
          'Per questo conviene calcolare la gabbia in millimetri, non a occhio. Nel pieghevole di questa unità, con un foglio da 30 × 21 centimetri, un margine esterno di 10 millimetri, uno interno di 20 e una distanza di 4 tra le colonne, restano 27 centimetri utili, cioè tre colonne da circa 87 millimetri. Scritto così il numero si può verificare; disegnato a occhio cambia ogni volta che si sposta un blocco.'
        ],
        figura: {
          svg: '<svg viewBox="0 0 680 380" role="img" aria-label="Gabbia a dodici colonne con margini e distanze tra le colonne."><rect width="680" height="380" rx="18" fill="#332A47"/><rect x="70" y="44" width="540" height="280" fill="#FBF6EC"/><rect x="100" y="72" width="480" height="224" fill="none" stroke="#B83F1C" stroke-width="1.4" stroke-dasharray="6 5"/><g fill="#2B2240" opacity=".14"><rect x="100" y="72" width="32.7" height="224"/><rect x="140.7" y="72" width="32.7" height="224"/><rect x="181.4" y="72" width="32.7" height="224"/><rect x="222.1" y="72" width="32.7" height="224"/><rect x="262.8" y="72" width="32.7" height="224"/><rect x="303.5" y="72" width="32.7" height="224"/><rect x="344.2" y="72" width="32.7" height="224"/><rect x="384.9" y="72" width="32.7" height="224"/><rect x="425.6" y="72" width="32.7" height="224"/><rect x="466.3" y="72" width="32.7" height="224"/><rect x="507" y="72" width="32.7" height="224"/><rect x="547.7" y="72" width="32.7" height="224"/></g><g stroke="#CDC3DB" stroke-width="1.2" opacity=".65"><line x1="100" y1="344" x2="580" y2="344"/><line x1="100" y1="338" x2="100" y2="350"/><line x1="580" y1="338" x2="580" y2="350"/></g><g fill="#CDC3DB" font-family="Nunito, sans-serif" font-size="13"><text x="70" y="32">foglio 30 × 21 cm</text><text x="296" y="364">area dei testi: 16 cm</text><text x="380" y="150" fill="#FBF6EC" font-size="12">colonne</text><text x="380" y="168" fill="#FBF6EC" font-size="12">gutter 8</text></g></svg>',
          didascalia: 'Margine tratteggiato, dodici colonne, distanza fissa tra le colonne. La gabbia non si stampa: serve a decidere dove i testi si appoggiano. Una riga di testo composta su quattro colonne resta più leggibile di una riga composta a tutta larghezza.'
        },
        domanda: 'Pensa al pieghevole di questa unità: tre facciate, formati diversi. Se dovessi disegnare la gabbia prima di sapere che cosa ci va dentro, su quante colonne la costruiresti e perché?'
      },
      {
        occhiello: 'Il foglio',
        titolo: 'Margini, piega, taglio',
        paragrafi: [
          'Un foglio stampato non finisce dove finisce l’inchiostro: attorno al formato c’è l’abbondanza, la parte che verrà tagliata. Il margine interno, quello dalla parte della piega o della rilegatura, non è come gli altri tre: metà del margine scompare nella piega e il testo che ci finisce dentro sembra entrare nell’altra facciata. In un pieghevole il margine interno si fa più largo, quasi sempre il doppio dell’esterno.',
          'Nel pieghevole da 10 × 21 chiuso e 30 × 21 aperto le ante non sono identiche: quella che si ripiega all’interno deve essere leggermente più stretta, altrimenti alla chiusura la carta si gonfia e il pieghevole non sta piatto. È un dettaglio che si nota soltanto alla fine, quando il lavoro è stampato, e che si evita in fase di progetto con una misura sola.',
          'Il margine ha anche una funzione ottica. Un margine superiore uguale a quello inferiore appare più grande, perché l’occhio aggiunge peso alla parte bassa del foglio; per ottenere un equilibrio percepito conviene dare qualcosa in più al margine inferiore. Non è una regola mistica: è il risultato di come guardiamo le pagine, e si verifica guardando un libro aperto.',
          'Nel pieghevole a fisarmonica c’è un dettaglio in più: l’anta che resta all’interno è anche quella che si legge per prima quando il foglio si apre. La sequenza di lettura va progettata sulla piega, non soltanto sul contenuto: se il titolo sta sull’anta interna, chi apre il pieghevole lo incontra dopo averlo aperto tutto, e questo cambia la gerarchia delle facciate. Anche per questo la prova di piega serve: mostra l’ordine in cui le facciate si presentano, non soltanto se il testo ci sta.'
        ],
        esempio: {
          titolo: 'Pieghevole a tre ante, aperto',
          html: '<div class="o-es"><div class="o-es__foglio o-es__foglio--aperto" style="max-width:560px;margin-inline:auto;padding:0;display:grid;grid-template-columns:1fr 1fr 1fr;gap:0"><div style="padding:12% 8% 10% 14%;display:grid;align-content:start;gap:10px"><p class="o-es__targhetta" style="margin:0">Anta 1</p><p style="margin:0;font:800 15px/1.2 var(--testi);color:#1F1830">Arte &amp; Moda</p><p style="margin:0;font:400 10.5px/1.5 var(--testi);color:#2B2240">Mostra di tre giorni dentro un ex mercato, con programma e mappa dei due piani.</p><p style="margin:0;font:400 10.5px/1.5 var(--testi);color:#2B2240">Ingresso libero, catalogo in sala.</p></div><div style="padding:12% 10% 10%;display:grid;align-content:start;gap:10px;border-left:1.5px dashed #B0A4C4;border-right:1.5px dashed #B0A4C4"><p class="o-es__targhetta" style="margin:0">Anta 2</p><p style="margin:0;font:400 10.5px/1.5 var(--testi);color:#2B2240">Programma delle tre giornate, con gli orari di apertura e gli incontri.</p><p style="margin:0;font:400 10.5px/1.5 var(--testi);color:#2B2240">Il margine verso le pieghe è più largo: nessuna riga finisce dentro la piega.</p></div><div style="padding:12% 14% 10% 8%;display:grid;align-content:start;gap:10px"><p class="o-es__targhetta" style="margin:0">Anta 3</p><p style="margin:0;font:800 12px/1.3 var(--testi);color:#1F1830">Dove e quando</p><p style="margin:0;font:400 10.5px/1.5 var(--testi);color:#2B2240">Ex mercato, via del Pigneto. Venerdì 14–20, sabato e domenica 10–20.</p><p style="margin:0;font:400 10.5px/1.5 var(--testi);color:#2B2240">Ingresso dal cortile, rastrelliere per le biciclette.</p></div></div><p class="o-es__nota">Le due linee tratteggiate sono le pieghe. Il margine interno è il doppio dell’esterno: è lo spazio che la piega si mangia.</p></div>',
          didascalia: 'Le tre facciate non sono tre pagine indipendenti: la gabbia è la stessa e i margini cambiano solo dove serve. Se una riga attraversa la piega, il pieghevole è sbagliato anche se il testo è perfetto.'
        },
        domanda: 'Apri un pieghevole che hai in casa e cerca il margine dalla parte della piega. È più largo degli altri? Che cosa succede al testo che ci si avvicina?'
      },
      {
        occhiello: 'Costruzione',
        titolo: 'Colonne e allineamenti',
        paragrafi: [
          'Le colonne non sono una decorazione da giornale: sono la misura della riga. Una colonna stretta produce righe corte e leggibili; una colonna larga produce righe lunghe. Con dodici colonne si può comporre un testo su quattro, sei o otto colonne, ottenendo tre misure diverse con la stessa gabbia, e questo è il vantaggio principale: variare senza ricominciare da capo.',
          'Gli allineamenti fanno il resto. I testi allineati a sinistra hanno il bordo destro irregolare, che è quello che l’occhio usa per tornare a capo; il giustificato ha bisogno di sillabazione e di una colonna non troppo stretta, altrimenti apre buchi tra le parole. Centrare è una scelta, non una comodità: il centrato toglie il punto di riferimento a sinistra e va bene per poche righe, non per un testo lungo.',
          'Il ritmo verticale è la parte che si dimentica. Se le immagini hanno altezze diverse e i testi partono a caso, le pagine sembrano uguali ma non lo sono, e il lettore sente un’irregolarità senza riuscire a nominarla. Una linea di base comune, o almeno un multiplo fisso per gli scatti verticali, risolve il problema prima che si veda.',
          'Anche il numero di colonne va scelto con un conto. Con una colonna da 87 millimetri e un corpo di 9 punti con interlinea 12 entrano circa cinquantacinque caratteri per riga, una misura comoda per un testo lungo. Sotto i quaranta caratteri l’occhio salta troppo; sopra gli ottanta si perde. Il calcolo si fa una volta, sul foglio di prova, e vale per tutte le facciate.'
        ],
        esempio: {
          titolo: 'La stessa pagina, con e senza un asse',
          html: '<div class="o-es"><div class="o-es--due"><div style="display:grid;gap:8px"><p class="o-es__targhetta" style="margin:0">Ogni blocco per conto suo</p><div class="o-es__foglio" style="position:relative;padding:9%;display:grid;gap:12px"><span aria-hidden="true" style="position:absolute;left:9%;top:0;bottom:0;width:2px;background:rgba(184,63,28,.55)"></span><p style="margin:0 0 0 10px;font:800 13px/1.3 var(--testi);color:#1F1830">Il cantiere</p><p style="margin:0 0 0 12px;font:400 11.5px/1.45 var(--testi);color:#2B2240">Un cantiere visto da chi ci lavora, con tre voci raccolte in una settimana.</p><p style="margin:0 0 0 5px;font:800 13px/1.3 var(--testi);color:#1F1830">Il turno di notte</p><p style="margin:0 0 0 18px;font:400 11.5px/1.45 var(--testi);color:#2B2240">Un ospedale alle tre del mattino, quando i corridoi si svuotano.</p></div></div><div style="display:grid;gap:8px"><p class="o-es__targhetta" style="margin:0">Tutto sullo stesso asse</p><div class="o-es__foglio" style="position:relative;padding:9%;display:grid;gap:12px"><span aria-hidden="true" style="position:absolute;left:9%;top:0;bottom:0;width:2px;background:rgba(184,63,28,.55)"></span><p style="margin:0;font:800 13px/1.3 var(--testi);color:#1F1830">Il cantiere</p><p style="margin:0;font:400 11.5px/1.45 var(--testi);color:#2B2240">Un cantiere visto da chi ci lavora, con tre voci raccolte in una settimana.</p><p style="margin:0;font:800 13px/1.3 var(--testi);color:#1F1830">Il turno di notte</p><p style="margin:0;font:400 11.5px/1.45 var(--testi);color:#2B2240">Un ospedale alle tre del mattino, quando i corridoi si svuotano.</p></div></div></div><p class="o-es__nota">La riga rossa è il margine della colonna. A sinistra due blocchi su quattro la mancano di pochi pixel e la pagina sembra storta; a destra la stessa pagina, allineata, si legge come un elenco unico.</p></div>',
          didascalia: 'Non serve allineare tutto allo stesso modo: serve che ogni elemento sia allineato a qualcosa. Gli scarti di cinque o dieci pixel si vedono più dei difetti grandi, perché l’occhio li legge come errore.'
        },
        domanda: 'Nel tuo pieghevole, la riga più lunga quanti caratteri misura? Se hai usato una colonna sola, la larghezza viene dalla gabbia o dal caso?'
      },
      {
        occhiello: 'Spazio',
        titolo: 'Il bianco come materiale',
        paragrafi: [
          'Il bianco non è lo spazio che avanza: è una quantità che si decide. Ha tre funzioni: separare i gruppi, dare respiro alla lettura, indicare una gerarchia. Un titolo circondato di bianco comanda; lo stesso titolo incastrato tra due blocchi non comanda, anche se è più grande.',
          'La proporzione conta più della quantità. Un foglio con margini al cinque per cento sembra pieno; uno con margini al quindici sembra composto. Ma il margine generoso non basta se il bianco interno è distribuito male: serve che gli spazi interni siano coerenti tra loro, cioè che nascano da una misura sola e non da un numero diverso per ogni buco.',
          'C’è poi un bianco che lavora per sottrazione: togliere un filetto, un riquadro, uno sfondo, e lasciare che sia la distanza a separare. È il bianco più difficile, perché richiede fiducia nella composizione, ed è quello che distingue un foglio ordinato da un foglio decorato. Prima di aggiungere una linea, conviene chiedersi se basterebbe uno spazio in più.',
          'Il bianco si misura in millimetri, come il testo. In un A5 una colonna sotto i 38 mm costringe a una riga troppo corta; tra una colonna e l’altra serve un gutter di 4-6 mm, che a occhio sembra sempre troppo e sulla carta sembra giusto. Il margine verso la piega si calcola una volta e mezzo l’altro: 20 mm contro 13, non 20 contro 18. Sono numeri da scrivere nel file, non da aggiustare a vista sullo schermo.',
          'La gabbia come strumento di progetto ha anche una data: il 1961, quando Müller-Brockmann pubblica Grid Systems e la trasforma in un metodo insegnabile, con il modulo quadrato come unità di misura. La lezione di quel libro non è il numero di colonne: è l’idea che margini e intervalli siano un sistema di misure legate fra loro, non una serie di buchi da tappare uno alla volta.',
          'Il bianco ha anche una misura minima che dipende dal formato: in un A5 un margine di dieci millimetri è già stretto, in un A3 è quasi invisibile. La proporzione resta la stessa, la percezione no. Chi impagina formati diversi con lo stesso margine in millimetri ottiene due progetti che sembrano fatti da mani diverse, anche quando il carattere e i colori sono identici.'
        ],
        domanda: 'Guarda il tuo layout e conta quanti elementi separano cose che potrebbero essere separate dal bianco: filetti, riquadri, sfondi. Se ne togliessi uno, che cosa perderebbe il foglio?'
      },
      {
        occhiello: 'Eccezioni',
        esempio: {
          titolo: 'La stessa eccezione, due volte',
          html: '<div class="o-es"><div class="o-es--due"><div style="display:grid;gap:8px"><p class="o-es__targhetta" style="margin:0">Uscita dichiarata</p><div class="o-es__foglio" style="padding:0;display:grid"><div style="height:96px;background:#17A398"></div><div style="padding:14px 16px;display:grid;gap:7px"><div style="height:7px;width:72%;border-radius:2px;background:rgba(43,34,64,.24)"></div><div style="height:7px;width:88%;border-radius:2px;background:rgba(43,34,64,.24)"></div><div style="height:7px;width:64%;border-radius:2px;background:rgba(43,34,64,.24)"></div><div style="height:7px;width:80%;border-radius:2px;background:rgba(43,34,64,.24)"></div></div><div style="height:1px;margin:0 16px 12px;background:rgba(184,63,28,.55)"></div></div></div><div style="display:grid;gap:8px"><p class="o-es__targhetta" style="margin:0">Uscita per caso</p><div class="o-es__foglio" style="padding:0;display:grid"><div style="height:96px;margin-left:18px;background:#17A398"></div><div style="padding:14px 16px;display:grid;gap:7px"><div style="height:7px;width:72%;border-radius:2px;background:rgba(43,34,64,.24)"></div><div style="height:7px;width:88%;border-radius:2px;background:rgba(43,34,64,.24)"></div><div style="height:7px;width:64%;border-radius:2px;background:rgba(43,34,64,.24)"></div><div style="height:7px;width:80%;border-radius:2px;background:rgba(43,34,64,.24)"></div></div></div></div></div><p class="o-es__nota">A sinistra il blocco esce dalla gabbia fino al taglio, e sotto il testo torna sulla stessa linea guida: l’eccezione è una scelta con una regola. A destra il blocco esce di 18 mm e trascina con sé i margini, che ora non corrispondono più a niente.</p></div>',
          didascalia: 'Un’eccezione si riconosce dal fatto che il resto tiene. Se l’elemento che esce è l’unico a spostarsi, la gabbia è ancora il riferimento; se anche gli altri si spostano, la gabbia non esiste.'
        },
        titolo: 'Quando uscire dalla gabbia',
        paragrafi: [
          'La gabbia serve anche quando si rompe. Un elemento che esce dalla gabbia si nota, e questo è il punto: l’eccezione ha senso se indica qualcosa, per esempio un’immagine che sfonda il margine per dare ampiezza, o un numero che esce dal blocco e diventa un segno grafico.',
          'L’errore non è uscire dalla gabbia, è uscirne per caso. Un testo che finisce tre millimetri fuori dalla colonna non sembra un’eccezione: sembra un errore di impaginazione. La differenza tra le due cose è la distanza; un’eccezione deve essere chiaramente tale, non un quasi.',
          'Vale la stessa regola per le asimmetrie: una pagina sbilanciata apposta è una scelta, una pagina sbilanciata per riempire un buco è un incidente. Prima di rompere una regola conviene sapere quale regola si sta rompendo e che cosa si guadagna: se la risposta è «niente, ma così sta più larga», allora la regola non andava rotta.',
          'In un lavoro a più mani la gabbia ha anche una funzione pratica: permette a due persone di impaginare due facciate diverse senza parlarsi. Chi entra nel file sa dove il titolo si allinea, quale distanza separa un blocco dall’altro, quanto margine resta in basso. Senza gabbia ogni facciata diventa un caso, e ogni passaggio di consegne una trattativa.'
        ],
        domanda: 'C’è un punto del tuo pieghevole in cui la gabbia andrebbe rotta apposta? Che cosa indicherebbe al lettore, e come faresti capire che è una scelta e non una distrazione?'
      },
      {
        occhiello: 'Metodo',
        titolo: 'Costruire e verificare',
        paragrafi: [
          'La gabbia si costruisce in cinque minuti e si verifica in dieci. Prima si imposta il formato con le abbondanze, poi i margini, poi le colonne e le distanze; si disegna un rettangolo di prova con un testo finto e si controlla che la riga sia leggibile. Se la riga è troppo lunga si cambia il numero di colonne, non il corpo del testo.',
          'Poi si fanno le prove che il monitor non consente: si stampa il pieghevole in bianca su un foglio A4 e si piega davvero. È il momento in cui si scoprono la piega che taglia una parola, il margine interno troppo stretto, l’anta che non chiude. Nessuna anteprima a schermo mostra questi difetti, perché lo schermo non piega la carta.',
          'L’ultima verifica è la coerenza tra le facciate: mettere i tre pannelli uno accanto all’altro e controllare che i titoli comincino alla stessa altezza, che le immagini abbiano lo stesso margine, che il bianco in basso sia lo stesso. Se le facciate sembrano dello stesso progetto senza guardare i contenuti, la gabbia ha fatto il suo lavoro.',
          'C’è un ultimo controllo che riguarda i numeri: le quote scritte nel progetto devono corrispondere a quelle del file. Se il progetto dice margine interno venti millimetri e il file ne ha diciotto, la differenza si vede in piega, non sul monitor. Il confronto tra progetto e file è noioso, e proprio per questo va fatto: è l’unico modo per scoprire che la gabbia è stata costruita due volte, in due modi diversi.'
        ],
        domanda: 'Quale prova faresti prima: la stampa in bianca o il controllo delle tre facciate affiancate? Scrivi che cosa cercheresti in ciascuna delle due.'
      }
    ],
    chiusura: {
      titolo: 'Quattro misure da decidere prima di impaginare',
      paragrafi: [
        'Il pieghevole di Arte & Moda si progetta sulle misure, non sull’ispirazione. Prima di aprire il file, scrivi queste quattro voci: sono le decisioni che la commessa chiede di saper difendere.'
      ],
      numerato: true,
      elenco: [
        '<strong>Il formato e le abbondanze,</strong> con la misura dell’anta interna, che non è uguale alle altre due.',
        '<strong>I margini:</strong> esterno, superiore, inferiore e interno, con il perché del margine doppio verso la piega.',
        '<strong>Le colonne</strong> e la misura della riga che ne deriva, in caratteri.',
        '<strong>La prova di piega:</strong> quando la farai, su quale carta, e che cosa guarderai.'
      ]
    }
  });

  /* ---------------------------------------------------------------- unità 4 */
  Moduli.registra(4, {
    titolo: 'Colore e contrasto: pochi colori, misurati',
    lead: 'Il colore non è la parte decorativa del progetto: è un’informazione. Tre colori con tre ruoli, un contrasto misurato con uno strumento e nessun dato affidato al solo colore. Sono le condizioni che rendono una locandina leggibile con poca luce, da lontano e per chi non distingue tutte le tinte.',
    dati: ['6 sezioni', 'circa 24 minuti di lettura', 'una locandina e tre esempi impaginati'],
    sezioni: [
      {
        occhiello: 'Ruoli',
        titolo: 'Il colore ha un lavoro',
        paragrafi: [
          'Tre colori, tre ruoli: uno per il fondo, uno per il testo, uno per l’accento. Il fondo dà il tono e occupa la maggior parte della superficie; il testo deve essere leggibile su quel fondo; l’accento segnala dove guardare. Se i ruoli si scambiano, per esempio se l’accento diventa fondo e il fondo diventa testo, il progetto perde la sua logica e il lettore perde il punto.',
          'Il colore acceso non è un accento se è diffuso. In una locandina con tre colori, l’accento dovrebbe occupare una minoranza della superficie: il dieci, il quindici per cento. Sopra quella soglia smette di segnalare e diventa una seconda tinta di fondo, con la conseguenza che non resta niente per indicare la cosa importante.',
          'Il colore ha anche una temperatura e un peso. I toni caldi avanzano, quelli freddi arretrano; i colori scuri pesano più di quelli chiari. Questo spiega perché un blocco scuro in alto tiene fermo il foglio e uno chiaro lo fa galleggiare. Non è una regola da manuale, è una conseguenza di come l’occhio valuta le masse.',
          'Vale anche per il colore una distinzione che si impara con l’esperienza: il colore del fondo non è un colore scelto, è un ambiente. Un manifesto su fondo notte chiede testi chiari e accenti caldi; lo stesso progetto su fondo crema chiede l’opposto. Progettare il fondo insieme al testo, e non dopo, evita di dover rifare la locandina quando ci si accorge che il contrasto non torna.'
        ],
        esempio: {
          titolo: 'Tre colori, tre ruoli',
          html: '<div class="o-es"><div class="o-es__foglio o-es__foglio--scuro" style="aspect-ratio:50/70;max-width:300px;margin-inline:auto;padding:8%;display:grid;align-content:space-between;background:#1F1830"><p class="o-es__targhetta" style="margin:0;color:#F3B33D">Festival Voci</p><p style="margin:0;font:500 26px/1.05 var(--titoli);color:#FBF6EC">Quattro<br>incontri</p><p style="margin:0;font:800 11px/1.4 var(--testi);letter-spacing:.1em;text-transform:uppercase;color:#F3B33D">Aprile · ingresso libero</p><span style="display:block;height:8px;background:#E4572E;border-radius:2px"></span></div><p class="o-es__nota">Fondo notte, testo crema, accento senape. Il senape sta sopra il dieci per cento della superficie, la striscia terracotta il resto: nessun altro elemento usa il senape.</p></div>',
          didascalia: 'I ruoli restano distinti per tutta la locandina: il fondo non diventa mai accento, il testo non diventa mai decorazione. La striscia terracotta in basso è l’unica eccezione, e ha una funzione: chiude il foglio.'
        },
        domanda: 'Nel tuo lavoro, quanti colori stanno facendo lo stesso lavoro? Se due colori indicano la stessa cosa, quale dei due puoi togliere senza perdere informazione?'
      },
      {
        occhiello: 'Leggibilità',
        esempio: {
          titolo: 'Tre coppie, tre rapporti misurati',
          html: '<div class="o-es"><div class="o-es--tre"><div style="display:grid;gap:8px"><div class="o-es__foglio" style="background:#2B2240;padding:16px;display:grid;gap:8px;min-height:118px;align-content:center"><p class="o-es__targhetta" style="margin:0;color:#B8A9D0;opacity:1">Crema su prugna</p><p style="margin:0;font:700 15px/1.3 var(--testi);color:#FBF6EC">Martedì e giovedì, 15–19</p></div><p style="margin:0;font:700 12px/1.3 var(--testi);color:#FBF6EC">13,87 : 1 <span style="font-weight:400;color:#B8A9D0">· oltre 7, va bene ovunque</span></p></div><div style="display:grid;gap:8px"><div class="o-es__foglio" style="background:#17A398;padding:16px;display:grid;gap:8px;min-height:118px;align-content:center"><p class="o-es__targhetta" style="margin:0;color:#1F1830;opacity:.75">Crema su acqua</p><p style="margin:0;font:700 15px/1.3 var(--testi);color:#FBF6EC">Martedì e giovedì, 15–19</p></div><p style="margin:0;font:700 12px/1.3 var(--testi);color:#FBF6EC">2,90 : 1 <span style="font-weight:400;color:#B8A9D0">· sotto anche il 3 dei titoli</span></p></div><div style="display:grid;gap:8px"><div class="o-es__foglio" style="background:#FBF6EC;padding:16px;display:grid;gap:8px;min-height:118px;align-content:center;border:1px solid #E4D8C6"><p class="o-es__targhetta" style="margin:0;color:#8A7F92;opacity:1">Senape su crema</p><p style="margin:0;font:700 15px/1.3 var(--testi);color:#F3B33D">Martedì e giovedì, 15–19</p></div><p style="margin:0;font:700 12px/1.3 var(--testi);color:#FBF6EC">1,72 : 1 <span style="font-weight:400;color:#B8A9D0">· non si legge a nessun corpo</span></p></div></div><p class="o-es__nota">Tre colori del progetto, tre verdetti diversi. La senape su crema sembra un accento elegante e vale meno di due a uno: è il caso in cui l’occhio, da solo, avrebbe detto sì.</p></div>',
          didascalia: 'Il rapporto si calcola sulla luminanza relativa dei due colori, non sulla loro differenza percepita a occhio. Soglie: 4,5:1 per il testo normale, 3:1 per quello grande, 7:1 per il livello più alto.'
        },
        titolo: 'Il contrasto si misura',
        paragrafi: [
          'Il contrasto tra testo e fondo si misura con una formula che produce un rapporto, e il rapporto si confronta con soglie note. Per il testo normale la soglia è 4,5 a 1; per il testo grande, che nelle linee guida corrisponde a circa 24 pixel o a 18,5 punti in grassetto, è 3 a 1; per gli elementi grafici significativi, come i bordi e le icone, è ancora 3 a 1.',
          'La scala va da 1 a 21. Un nero su bianco sta intorno a 21, un grigio medio su bianco intorno a 4, il senape su crema sta a 1,7 e sembra leggibile soltanto perché il monitor è luminoso e lo schermo sta a trenta centimetri. Sulla carta, in una stanza con poca luce, quel numero non basta.',
          'Misurare è più facile di quanto sembri: gli strumenti di sviluppo dei browser mostrano il rapporto di qualsiasi coppia di colori, e gli strumenti online fanno lo stesso incollando due codici. Il punto non è lo strumento, è l’abitudine: misurare prima di scegliere, non dopo aver scelto, quando il colore è già sulla locandina e cambiarlo costa.',
          'Le soglie non sono un esame da superare, sono un minimo: un testo a 4,6 a 1 è leggibile, non è bello. Per un manifesto che vive in strada conviene stare sopra, perché la luce reale non è quella del monitor e la carta non è bianca. Un obiettivo ragionevole per il testo principale è 7 a 1; per i testi secondari, che si leggono da vicino, 4,5 resta sufficiente.',
          'Un errore comune è misurare il contrasto del testo sul fondo del file di progetto e non su quello che si vedrà davvero: un testo crema su un’immagine scura può avere un rapporto ottimo nella zona in cui l’hai misurato e pessimo dieci pixel più in là. La misura va fatta sul punto peggiore, non sul punto medio; se il testo attraversa la fotografia, i punti da controllare sono almeno tre.'
        ],
        figura: {
          html: '<div class="o-mod__tabella"><table class="o-tab"><caption>Coppie usate nel sito, misurate</caption><thead><tr><th scope="col">Testo su fondo</th><th scope="col">Rapporto</th><th scope="col">Esito</th></tr></thead><tbody><tr><td><strong>Crema su prugna</strong><span class="o-mono">#FBF6EC / #2B2240</span></td><td>13,9 : 1</td><td class="ok">AA e AAA</td></tr><tr><td><strong>Senape su notte</strong><span class="o-mono">#F3B33D / #1F1830</span></td><td>9,2 : 1</td><td class="ok">AA e AAA</td></tr><tr><td><strong>Terracotta scuro su crema</strong><span class="o-mono">#B83F1C / #FBF6EC</span></td><td>5,2 : 1</td><td class="ok">AA</td></tr><tr><td><strong>Terracotta su crema</strong><span class="o-mono">#E4572E / #FBF6EC</span></td><td>3,4 : 1</td><td>solo grande</td></tr><tr><td><strong>Senape su crema</strong><span class="o-mono">#F3B33D / #FBF6EC</span></td><td>1,7 : 1</td><td class="no">no</td></tr></tbody></table></div>',
          didascalia: 'Numericamente, il senape è un colore chiaro: su fondo scuro funziona (9,2 a 1), su fondo crema no (1,7 a 1). Il terracotta pieno passa soltanto nel testo grande; per il testo normale serve la versione scura. Sono dati, non opinioni, e cambiano le scelte di progetto.'
        },
        domanda: 'Misura la coppia di colori del tuo progetto. Se il rapporto è sotto 4,5, che cosa cambi: il colore del testo, il fondo, oppure il corpo, spostando il testo nella categoria «grande»? Perché quella scelta e non un’altra?'
      },
      {
        occhiello: 'Accessibilità',
        titolo: 'Il colore non è un’informazione da solo',
        paragrafi: [
          'Il colore come sistema, e non come elenco di preferenze, ha due testi di riferimento: l’Arte del colore di Itten (1961) e Interaction of Color di Albers (1963). Itten mise in fila i contrasti — di tono, di quantità, di simultaneità — e spiegò perché due colori vicini si cambiano a vicenda; Albers fece della prova il metodo: si guarda che cosa succede mettendo lo stesso colore su fondi diversi, invece di fidarsi del colore isolato. È la ragione per cui una tinta si sceglie sempre con accanto il fondo che la ospiterà, e non da sola su un campione.',
          'Circa un uomo su dodici ha una forma di daltonismo, e la forma più comune confonde rosso e verde. Se un’informazione è affidata soltanto al colore — una riga rossa per gli errori, un pallino verde per i posti disponibili — quella parte del pubblico non riceve l’informazione, anche quando i colori sono ben contrastati.',
          'Le soluzioni sono semplici e non peggiorano il progetto: aggiungere una parola, una forma, una posizione, un simbolo. «Disponibile, verde» funziona anche in bianco e nero; un pallino verde da solo no. Lo stesso vale per le mappe, i grafici e le legende: la legenda deve restare leggibile anche stampata in grigi.',
          'Il test è brutale e utile: convertire il progetto in scala di grigi. Se le informazioni restano distinguibili, il colore sta facendo il suo lavoro di sostegno; se spariscono, il colore stava facendo tutto il lavoro, e il progetto non è finito.',
          'Lo stesso ragionamento vale per gli stati e per i comandi: un campo con un errore, un pulsante disattivato, un collegamento già visitato. Se l’unica differenza è il colore, una parte degli utenti non la vede. Aggiungere un simbolo, un bordo più spesso o una parola costa poco e rende il progetto più chiaro per tutti, non soltanto per chi ha una diagnosi. L’accessibilità, in questo senso, è una semplificazione: meno cose affidate a un solo canale.'
        ],
        figura: {
          svg: '<svg viewBox="0 0 680 300" role="img" aria-label="La stessa locandina a colori e in scala di grigi: l’accento colorato sparisce."><rect width="680" height="300" rx="18" fill="#332A47"/><text x="60" y="34" fill="#FBF6EC" font-size="14" font-weight="700" font-family="Nunito, sans-serif">a colori</text><rect x="60" y="48" width="200" height="200" fill="#1F1830"/><rect x="84" y="76" width="120" height="18" fill="#FBF6EC" opacity=".9"/><rect x="84" y="108" width="150" height="10" fill="#FBF6EC" opacity=".55"/><rect x="84" y="128" width="132" height="10" fill="#FBF6EC" opacity=".55"/><circle cx="120" cy="196" r="22" fill="#E4572E"/><rect x="160" y="188" width="76" height="16" fill="#F3B33D"/><text x="380" y="34" fill="#FBF6EC" font-size="14" font-weight="700" font-family="Nunito, sans-serif">in scala di grigi</text><rect x="380" y="48" width="200" height="200" fill="#2A2A2A"/><rect x="404" y="76" width="120" height="18" fill="#EDEDED"/><rect x="404" y="108" width="150" height="10" fill="#B4B4B4"/><rect x="404" y="128" width="132" height="10" fill="#B4B4B4"/><circle cx="440" cy="196" r="22" fill="#8C8C8C"/><rect x="480" y="188" width="76" height="16" fill="#8F8F8F"/><g fill="#CDC3DB" font-size="13" font-family="Nunito, sans-serif"><text x="60" y="278">il cerchio e la barra si distinguono</text><text x="380" y="278">il cerchio e la barra si somigliano</text></g></svg>',
          didascalia: 'A colori il cerchio terracotta e la barra senape dicono cose diverse. In grigi hanno quasi lo stesso valore, e l’informazione che portavano sparisce. Se il progetto deve funzionare anche in bianco e nero, la differenza va aggiunta con la forma o con una parola.'
        },
        domanda: 'Nel tuo progetto c’è un’informazione che vive soltanto nel colore? Che forma o che parola potresti aggiungere per farla arrivare anche a chi non distingue quella tinta?'
      },
      {
        occhiello: 'Stampa',
        titolo: 'Dal monitor alla carta',
        paragrafi: [
          'Sullo schermo i colori sono luce, in rosso, verde e blu; sulla carta sono inchiostri, in ciano, magenta, giallo e nero. Alcuni colori accesi, come l’arancio e il verde brillante, esistono in luce e non esistono in inchiostro: sul monitor sono più vivi di quanto potranno mai essere stampati. Per questo la scelta del colore va fatta con il profilo di stampa davanti, non con lo schermo alla massima luminosità.',
          'Il nero è un caso a parte. Un nero ottenuto con il solo inchiostro nero è profondo ma povero sui grandi pieni; un nero «ricco», ottenuto mescolando anche ciano, magenta e giallo, è più denso ma rischia di sporcare. La percentuale totale di inchiostro, cioè la somma dei quattro valori, va tenuta sotto il limite dichiarato dalla stampa, spesso intorno al trecento per cento.',
          'Anche la carta cambia il risultato: una carta riciclata assorbe e ingiallisce, una patinata tiene i colori più brillanti ma riflette la luce. La prova di stampa serve a vedere che cosa succede davvero, e va guardata con la luce dell’ambiente in cui il manifesto vivrà, non con la lampada della scrivania.',
          'Un modo pratico per non sbagliare: scegliere i colori guardandoli in quadricromia, non in RGB. La maggior parte dei programmi permette di impostare i campioni in CMYK e di vedere subito quanto un colore acceso si spenga. Se la versione stampata è deludente, meglio scoprirlo prima di aver costruito la locandina su quel colore: dopo, ogni correzione si porta dietro il progetto intero.'
        ],
        esempio: {
          titolo: 'Lo stesso colore, sullo schermo e sulla carta',
          html: '<div class="o-es"><div class="o-es--due"><div style="display:grid;gap:8px"><p class="o-es__targhetta" style="margin:0">A schermo · RGB</p><div class="o-es__foglio" style="padding:0"><div style="height:84px;background:#17A398"></div><div style="padding:12px 13px 14px;display:grid;gap:4px"><p style="margin:0;font:800 12px/1.3 var(--testi);color:#1F1830">Verde acqua, sullo schermo</p><p style="margin:0;font:400 11px/1.45 var(--testi);color:#2B2240">Il fondo emette luce: il colore sembra più acceso e più pieno.</p></div></div></div><div style="display:grid;gap:8px"><p class="o-es__targhetta" style="margin:0">In stampa · CMYK</p><div class="o-es__foglio" style="padding:0"><div style="height:84px;background:#2B7C74"></div><div style="padding:12px 13px 14px;display:grid;gap:4px"><p style="margin:0;font:800 12px/1.3 var(--testi);color:#1F1830">Lo stesso colore, stampato</p><p style="margin:0;font:400 11px/1.45 var(--testi);color:#2B2240">L’inchiostro riflette la luce: il colore perde saturazione.</p></div></div></div></div><p class="o-es__nota">La differenza è esagerata apposta per farla vedere. Su carta il verde perde brillantezza, i neri dati dai quattro inchiostri diventano più densi e i colori molto accesi si avvicinano al limite della scala stampabile.</p></div>',
          didascalia: 'La prova si fa guardando un foglio stampato, non un’anteprima sul monitor: nessuno schermo può mostrare i limiti della carta.'
        },
        domanda: 'Quale colore del tuo progetto rischia di cambiare più di tutti in stampa? Come lo verificheresti senza stampare l’intera tiratura?'
      },
      {
        occhiello: 'Contesto',
        titolo: 'Ambienti difficili',
        paragrafi: [
          'La locandina del festival «Voci» vive in posti con poca luce: androni, vetrine, muri di periferia. In quelle condizioni il contrasto percepito cala, i colori scuri si fondono con lo sfondo e i dettagli si perdono. Un progetto che funziona in studio può sparire in strada, e non è colpa della stampa.',
          'La distanza è l’altra variabile. A tre metri si leggono i corpi grandi e i contrasti forti; a dieci, soltanto le masse. Se un’informazione deve essere letta da lontano, va scritta grande e isolata, non affidata a un colore acceso su fondo scuro che a distanza diventa una macchia.',
          'Anche l’illuminazione si può stimare, e cambia il risultato. Un androne o un sottopasso stanno tra 20 e 50 lux, un corridoio scolastico tra 100 e 200, un ufficio tra 300 e 500: ogni volta che la luce si dimezza il contrasto percepito scende, e un testo che a 300 lux stava a 4,5:1 può sembrare insufficiente a 50. Per questo la soglia si verifica con i numeri della norma e poi si controlla sul posto, di sera, dove la locandina sarà appesa. E per questo, in ambienti difficili, si sale di un gradino: 7:1 invece di 4,5:1, e corpi più grandi di quelli che servirebbero in una stanza illuminata.',
          'Infine la luce cambia il colore: al tramonto tutto diventa più caldo, sotto i led freddi tutto diventa più blu, e la carta patinata riflette le luci della strada. Per questo la prova si fa fuori, alla luce vera, e non soltanto stampando un provino da guardare in ufficio.',
          'C’è una prova che costa poco e dice molto: guardare la locandina da dentro una stanza, attraverso una vetrina. Il vetro riflette, la luce cambia, il contrasto cala: è la condizione in cui molte locandine vengono viste davvero, e quella in cui un progetto troppo fine si perde. Se da lì si legge la prima riga, il manifesto è pronto per la strada.'
        ],
        domanda: 'Dove vivrà la tua locandina? Descrivi la luce di quel posto e la distanza da cui sarà guardata: cambia qualcosa nelle tue scelte di colore?'
      },
      {
        occhiello: 'Verifica',
        titolo: 'Quattro prove in un pomeriggio',
        paragrafi: [
          'Le verifiche sono quattro e si possono fare in un pomeriggio. La prima è la misura del contrasto di ogni coppia testo-fondo, con il rapporto annotato accanto al colore. La seconda è la stampa in scala di grigi, per controllare che nulla dipenda dal colore. La terza è la prova a distanza, con il foglio appeso e guardato da dove sarà visto. La quarta è la prova con poca luce, in un corridoio o sotto una lampada fioca.',
          'Le quattro prove vanno documentate, perché servono anche alla verifica dell’unità: la relazione deve poter dire che cosa è stato misurato e con quale esito. «Ho controllato il contrasto» non è una verifica; «il testo crema sul fondo prugna misura 13,9 a 1, l’accento senape sul fondo scuro 9,2 a 1, e la versione in grigi resta leggibile» lo è.',
          'Se una prova fallisce, la correzione più economica è quasi sempre spostare il colore, non ridisegnare il progetto: scurire il fondo, schiarire il testo, sostituire l’accento con uno più chiaro o più scuro. Il progetto resta quello che è, cambia il numero che lo rende leggibile.'
        ],
        domanda: 'Quale delle quattro prove salteresti se avessi poco tempo, e perché sarebbe un errore? Scrivi in due righe che cosa rischi di non vedere.'
      }
    ],
    chiusura: {
      titolo: 'Tre colori e quattro numeri',
      paragrafi: [
        'Prima di aprire il file della locandina, prendi le decisioni che il contrasto non perdona. Sono poche righe, e ti risparmiano di rifare il lavoro dopo la prima stampa.'
      ],
      numerato: true,
      elenco: [
        '<strong>I tre ruoli:</strong> fondo, testo, accento, con la percentuale di superficie che ciascuno occuperà.',
        '<strong>I rapporti misurati:</strong> il numero accanto a ogni coppia, prima di impaginare.',
        '<strong>L’informazione senza colore:</strong> che cosa aggiungi, parola o forma, perché il messaggio arrivi anche in grigi.',
        '<strong>La prova fuori:</strong> dove appendi il foglio, a quanti metri lo guardi, con quale luce.'
      ]
    }
  });
})();
