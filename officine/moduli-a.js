/* ==========================================================================
   OFFICINE ASVA · moduli di studio, unità 1 e 2
   Contenuti dei capitoli. Il disegno è in moduli.js.
   ========================================================================== */
(function () {
  'use strict';

  /* ---------------------------------------------------------------- unità 1 */
  Moduli.registra(1, {
    titolo: 'La gerarchia: decidere che cosa si legge per primo',
    lead: 'Un manifesto si guarda due secondi prima di decidere se vale la pena leggerlo. La gerarchia è il modo in cui il progetto prende quella decisione al posto di chi passa: dice che cosa arriva per primo, che cosa sostiene, che cosa può aspettare. Non si nota quando c’è; si nota quando manca.',
    dati: ['6 sezioni', 'circa 22 minuti di lettura', 'uno schema, tre esempi impaginati'],
    sezioni: [
      {
        occhiello: 'Percezione',
        titolo: 'Che cosa guarda l’occhio, prima di leggere',
        paragrafi: [
          'Chi passa davanti a un manifesto non lo legge: lo riconosce. In due secondi lo sguardo fa tre cose, sempre nello stesso ordine. Cerca un punto di appoggio, quasi sempre l’elemento più grande o più contrastato; verifica se quello che vede lo riguarda; decide se fermarsi. Il progetto non può obbligare nessuno a leggere, ma può rendere quella prima occhiata facile oppure faticosa.',
          'La gerarchia visiva è l’ordine in cui gli elementi si presentano. Non è un abbellimento da aggiungere alla fine, quando i testi sono già sistemati: è la struttura del messaggio, e si decide mentre si dispone. Un foglio con tre informazioni della stessa misura non è neutro. Ha già detto che le tre cose pesano uguale, e quindi ha detto che nessuna conta più delle altre.',
          'Nella commessa di questa unità le informazioni sono tre e non pesano uguale. Che cosa offre lo sportello è la ragione per cui qualcuno si ferma; a chi si rivolge gli dice se quella è la porta giusta; come si prende appuntamento è ciò che deve accadere dopo. Se le tre righe hanno la stessa forza, la terza — l’unica che porta a un’azione — si perde tra le altre due.',
          'La regola dei due secondi non è una trovata dei corsi di comunicazione. I manifesti della scuola svizzera degli anni Cinquanta — Müller-Brockmann, Hofmann, Ruder — la trasformarono in metodo: un solo elemento grande, pochi testi, tutto il resto in seconda fila, perché il passante leggesse qualcosa anche senza fermarsi. Prima di loro la tipografia elementare di Tschichold, nel 1928, aveva già tolto l’ornamento che rallentava la lettura. Quella che oggi sembra sobrietà era, allora, una decisione sulla velocità.',
          'Anche la distanza si può mettere in numeri, e il conto è semplice: l’altezza delle maiuscole del titolo, moltiplicata per 250, dà la distanza alla quale quel titolo si legge ancora. A tre metri servono circa 12 mm di maiuscola, cioè un corpo intorno ai 50 punti; a dieci metri, 40 mm, cioè 160-170 punti. Un titolo alto 8 mm costringe il lettore a due metri, e in un corridoio nessuno si avvicina. Prima di disegnare conviene fare questo conto, perché dopo, quando il foglio è bello, nessuno ha voglia di rifarlo.',
          'C’è un modo semplice per sapere se la gerarchia esiste: coprire tutto tranne un elemento e chiedersi se il manifesto funziona ancora. Se la risposta è sì per ogni elemento, allora nessuno comanda; se la risposta è no per uno solo, quello è il punto da cui costruire il resto. La domanda da tenere in mano è una sola: che cosa deve restare, se di questo foglio si ricorda una cosa sola? Quella risposta si vede dal foglio, non dalla relazione che la spiega.'
        ],
        domanda: 'Pensa all’ultimo manifesto che ti ha fatto fermare. Prova a ricostruire che cosa hai letto per primo: era l’informazione più importante o soltanto la più grande? E dove andava lo sguardo dopo?'
      },
      {
        occhiello: 'Strumenti',
        titolo: 'Tre leve, non dieci',
        paragrafi: [
          'La gerarchia si costruisce con tre leve, e con quelle bisogna saper fare tutto. La prima è la dimensione: un testo grande si vede prima di uno piccolo, ed è il modo più diretto per dire chi comanda. La seconda è il contrasto, che non significa soltanto colore: un blocco scuro su fondo chiaro, un carattere molto pesante accanto a uno leggero, una riga in maiuscoletto in mezzo al testo normale producono lo stesso effetto di un salto di misura.',
          'La terza leva è lo spazio. Un elemento isolato dagli altri acquista peso senza cambiare corpo né colore: è il principio per cui un numero di telefono con il vuoto intorno si trova subito, mentre lo stesso numero affogato in un paragrafo non si trova. Lo spazio è la leva più economica e la più trascurata, perché non si vede: si vede soltanto il suo effetto.',
          'Le tre leve vanno usate insieme, ma non tutte e tre su ogni elemento, altrimenti si annullano. Se il titolo è più grande, più contrastato e anche isolato, e la stessa cosa vale per tutto il resto, il foglio diventa una gara. La regola pratica è distribuire: al primo livello tutte e tre, al secondo una o due, al terzo nessuna.'
        ],
        figura: {
          svg: '<svg viewBox="0 0 680 380" role="img" aria-label="Due manifesti a confronto: a sinistra tre righe della stessa misura, a destra tre livelli di lettura."><rect width="680" height="380" rx="18" fill="#332A47"/><text x="52" y="30" fill="#FBF6EC" font-size="15" font-weight="700" font-family="Nunito, sans-serif">A · tutto uguale</text><rect x="52" y="52" width="230" height="300" rx="6" fill="#FBF6EC"/><rect x="76" y="88" width="182" height="24" rx="4" fill="#2B2240" opacity=".82"/><rect x="76" y="164" width="182" height="24" rx="4" fill="#2B2240" opacity=".82"/><rect x="76" y="240" width="182" height="24" rx="4" fill="#2B2240" opacity=".82"/><text x="52" y="374" fill="#CDC3DB" font-size="13" font-family="Nunito, sans-serif">ogni riga ha lo stesso peso</text><text x="404" y="30" fill="#FBF6EC" font-size="15" font-weight="700" font-family="Nunito, sans-serif">B · tre livelli</text><rect x="404" y="52" width="230" height="300" rx="6" fill="#FBF6EC"/><rect x="428" y="84" width="182" height="56" rx="4" fill="#2B2240"/><rect x="428" y="172" width="126" height="22" rx="4" fill="#2B2240" opacity=".78"/><rect x="428" y="222" width="156" height="12" rx="4" fill="#2B2240" opacity=".5"/><rect x="428" y="248" width="138" height="12" rx="4" fill="#2B2240" opacity=".5"/><circle cx="440" cy="306" r="11" fill="#E4572E"/><text x="404" y="374" fill="#CDC3DB" font-size="13" font-family="Nunito, sans-serif">1 grande · 2 medio · 3 dettaglio</text></svg>',
          didascalia: '<b>A sinistra</b> le tre righe hanno misura e peso simili: il foglio non dice da dove cominciare. <b>A destra</b> il titolo occupa il primo livello, la frase che spiega il secondo, l’informazione pratica il terzo; le distanze cambiano insieme alle misure, e l’occhio scende senza esitare.'
        },
        domanda: 'Prendi un lavoro che hai già fatto e conta quante leve hai usato sul titolo: misura, contrasto, spazio. Se ne hai usate tre su un elemento e zero sugli altri, che cosa succede al secondo livello?'
      },
      {
        occhiello: 'Livelli',
        titolo: 'Tre livelli bastano',
        paragrafi: [
          'Un manifesto, una locandina, una copertina reggono tre livelli: quello che si vede da lontano, quello che si legge quando ci si avvicina, quello che si consulta quando si è già interessati. Il primo è quasi sempre una parola o un numero; il secondo è la frase che spiega; il terzo è l’informazione pratica, cioè orari, indirizzo, prezzo, modalità.',
          'La distanza tra i livelli deve vedersi, non misurarsi. Non serve una scala matematica: serve una differenza che resista alla stampa e alla distanza. Un titolo di 48 punti accanto a un testo di 11 si distingue; un titolo di 14 accanto a un testo di 12 non si distingue, anche se sulla scrivania la differenza sembra evidente.',
          'Il numero dei livelli non è un merito. Un foglio con sei misure diverse non è più ricco di uno con tre: è più faticoso. Chi progetta aggiunge un livello soltanto quando ha un’informazione che appartiene a una categoria nuova, e lo toglie quando si accorge che due livelli stanno facendo lo stesso lavoro. Attenzione anche a un equivoco frequente: il testo piccolo non è automaticamente secondario. Un’informazione breve, isolata e in grassetto si trova prima di un paragrafo grande ma grigio. La gerarchia non è una classifica di dimensioni, è una classifica di attenzione.'
        ],
        esempio: {
          titolo: 'Lo stesso manifesto, ridotto, con tre livelli',
          html: '<div class="o-es"><div class="o-es__foglio" style="aspect-ratio:1/1.414;max-width:340px;margin-inline:auto;padding:9%;display:grid;align-content:space-between;gap:7%"><p class="o-es__targhetta" style="margin:0">Esempio · A3 ridotto</p><p style="margin:0;font:800 30px/1.02 var(--testi);letter-spacing:-.02em;color:#1F1830">Sportello giovani</p><p style="margin:0;font:400 15px/1.4 var(--testi);color:#2B2240">Ascolto gratuito per ragazze e ragazzi dai 16 ai 25 anni, nel quartiere.</p><p style="margin:0;font:800 12px/1.4 var(--testi);letter-spacing:.1em;text-transform:uppercase;color:#B83F1C">Martedì e giovedì, 15–19 · su appuntamento</p></div></div>',
          didascalia: 'Il titolo dice che cosa succede; la frase dice a chi; la riga in maiuscoletto dice come. Nessun elemento ripete il lavoro di un altro, e le distanze crescono man mano che l’informazione si allontana dal centro del messaggio.'
        },
        domanda: 'Nel tuo lavoro, quante informazioni stanno davvero nel terzo livello? Se sono più di quattro, quali potresti togliere senza che il manifesto perda qualcosa di necessario?'
      },
      {
        occhiello: 'Spazio',
        titolo: 'Lo spazio separa e unisce',
        paragrafi: [
          'Due elementi vicini si leggono come parenti; due elementi lontani, come estranei. È il modo più antico e più affidabile di costruire gruppi, e funziona anche quando manca tutto il resto: senza filetti, senza riquadri, senza colori diversi basta la distanza. Per questo la spaziatura non è il riempimento che resta dopo aver disposto i testi: è una decisione.',
          'La regola è semplice da enunciare e difficile da rispettare: la distanza tra due gruppi deve essere chiaramente maggiore della distanza dentro ciascun gruppo. Se l’orario dista dall’indirizzo quanto dista dal titolo, l’occhio non sa se l’orario appartiene al titolo o all’indirizzo, e riparte da capo. Il «chiaramente» è la parte che si sbaglia: serve un rapporto visibile, non un millimetro.',
          'Il margine esterno ha una funzione diversa da quello interno: è la cornice che tiene insieme il foglio. Un manifesto con margini stretti sembra che stia per uscire dal formato; uno con margini generosi sembra composto, anche quando i testi sono gli stessi. In un formato piccolo, come un A5, il margine è anche lo spazio che le dita non coprono.',
          'Restano gli allineamenti: una linea invisibile che attraversa il foglio e tiene ferme le cose. Non serve allineare tutto allo stesso modo, serve che ogni elemento sia allineato a qualcosa. L’elemento che sfugge a tutte le linee è quello che sembra caduto lì per caso.'
        ],
        nota: {
          titolo: 'Se tutto è lontano, niente è vicino',
          testo: 'Aggiungere spazio intorno a ogni elemento non produce ordine: produce dispersione. Lo spazio lavora per contrasto, come le misure e i colori. Se il foglio è tutto arioso, il gruppo non si forma; se è tutto stretto, il gruppo non si separa. È la differenza tra le distanze a informare.'
        },
        esempio: {
          titolo: 'Le stesse tre righe, con due spaziazioni',
          html: '<div class="o-es"><div class="o-es--due"><div style="display:grid;gap:8px"><p class="o-es__targhetta" style="margin:0">Distanze uguali</p><div class="o-es__foglio" style="padding:9%;display:grid;gap:10px"><p style="margin:0;font:800 16px/1.15 var(--testi);color:#1F1830">Sportello giovani</p><p style="margin:0;font:400 12px/1.45 var(--testi);color:#2B2240">Ascolto gratuito per ragazze e ragazzi dai 16 ai 25 anni.</p><p style="margin:0;font:800 10.5px/1.4 var(--testi);letter-spacing:.09em;text-transform:uppercase;color:#B83F1C">Martedì e giovedì, 15–19</p></div></div><div style="display:grid;gap:8px"><p class="o-es__targhetta" style="margin:0">Distanze graduate</p><div class="o-es__foglio" style="padding:9%;display:grid"><p style="margin:0 0 6px;font:800 16px/1.15 var(--testi);color:#1F1830">Sportello giovani</p><p style="margin:0;font:400 12px/1.45 var(--testi);color:#2B2240">Ascolto gratuito per ragazze e ragazzi dai 16 ai 25 anni.</p><p style="margin:34px 0 0;font:800 10.5px/1.4 var(--testi);letter-spacing:.09em;text-transform:uppercase;color:#B83F1C">Martedì e giovedì, 15–19</p></div></div></div><p class="o-es__nota">A sinistra le tre righe distano uguale, e l’orario sembra appartenere alla frase. A destra la distanza cresce con la distanza del significato: titolo, spiegazione, informazione pratica.</p></div>',
          didascalia: 'Nessuna riga è cambiata, né il carattere né il colore: cambia solo lo spazio tra i blocchi. È la prova che la gerarchia si costruisce anche senza toccare il testo.'
        },
        domanda: 'Guarda un tuo layout e misura con l’occhio due distanze: quella tra titolo e sottotitolo e quella tra sottotitolo e testo. Sono uguali? Che cosa dice al lettore questa uguaglianza?'
      },
      {
        occhiello: 'Errori tipici',
        esempio: {
          titolo: 'Cinque errori e il segnale che li smaschera',
          html: '<div class="o-es"><div class="o-es__foglio" style="padding:20px;display:grid;gap:0"><div style="display:grid;grid-template-columns:1fr 1.15fr;gap:14px;padding:0 0 9px;border-bottom:1px solid #E4D8C6"><p class="o-es__targhetta" style="margin:0">Errore</p><p class="o-es__targhetta" style="margin:0">Il segnale</p></div><div style="display:grid;grid-template-columns:1fr 1.15fr;gap:14px;padding:11px 0;border-bottom:1px solid #EFE6D6"><p style="margin:0;font:700 12.5px/1.35 var(--testi);color:#1F1830">Tutto grande</p><p style="margin:0;font:400 12.5px/1.35 var(--testi);color:#2B2240">Socchiudi gli occhi: resta una macchia sola, e nessuna parola si stacca.</p></div><div style="display:grid;grid-template-columns:1fr 1.15fr;gap:14px;padding:11px 0;border-bottom:1px solid #EFE6D6"><p style="margin:0;font:700 12.5px/1.35 var(--testi);color:#1F1830">Tutto piccolo</p><p style="margin:0;font:400 12.5px/1.35 var(--testi);color:#2B2240">A tre metri il foglio è grigio uniforme, e nessuno si avvicina per scoprire che c’era un titolo.</p></div><div style="display:grid;grid-template-columns:1fr 1.15fr;gap:14px;padding:11px 0;border-bottom:1px solid #EFE6D6"><p style="margin:0;font:700 12.5px/1.35 var(--testi);color:#1F1830">Tre leve su ogni riga</p><p style="margin:0;font:400 12.5px/1.35 var(--testi);color:#2B2240">Il peso, la misura e il contrasto si rincorrono: lo sguardo rimbalza e non sa dove fermarsi.</p></div><div style="display:grid;grid-template-columns:1fr 1.15fr;gap:14px;padding:11px 0;border-bottom:1px solid #EFE6D6"><p style="margin:0;font:700 12.5px/1.35 var(--testi);color:#1F1830">Spazi tutti diversi</p><p style="margin:0;font:400 12.5px/1.35 var(--testi);color:#2B2240">I blocchi sembrano appartenere a gruppi che non esistono: la distanza racconta parentele inventate.</p></div><div style="display:grid;grid-template-columns:1fr 1.15fr;gap:14px;padding:11px 0"><p style="margin:0;font:700 12.5px/1.35 var(--testi);color:#1F1830">Un livello in più</p><p style="margin:0;font:400 12.5px/1.35 var(--testi);color:#2B2240">Togli un elemento e il foglio migliora: vuol dire che quel livello non serviva, o che nessuno degli altri comandava.</p></div></div><p class="o-es__nota">Gli errori si riconoscono dai segnali, non dalle intenzioni. Se il segnale compare, il livello da correggere è quasi sempre uno solo: quello che non ha una ragione per stare lì.</p></div>',
          didascalia: 'Ogni errore ha una prova che lo rende oggettivo: la sfocatura, la distanza, il dito, la rimozione. La colonna di destra si guarda prima di quella di sinistra.'
        },
        titolo: 'Cinque modi per non avere gerarchia',
        paragrafi: [
          'Gli errori di gerarchia si somigliano tutti e hanno una radice comune: la paura del vuoto e il timore che qualcosa passi inosservato. Ingrandire, colorare e riempire sembrano mosse prudenti; in realtà tolgono al foglio la capacità di dire che cosa conta.'
        ],
        numerato: true,
        elenco: [
          '<strong>Ingrandire tutto.</strong> Se ogni elemento cresce, il rapporto tra gli elementi resta lo stesso e il foglio diventa soltanto più affollato. La gerarchia è una differenza, non una quantità.',
          '<strong>Colorare tutto.</strong> Con cinque tinte accese nessuna è un accento. Il colore funziona quando è raro; se è diffuso, diventa una seconda tinta di fondo.',
          '<strong>Mettere il grassetto su ogni riga.</strong> Il grassetto perde forza quando è la norma: due righe in grassetto si vedono, venti no.',
          '<strong>Riempire i vuoti con decorazioni.</strong> Cornici, filetti, sfumature e frecce competono con il testo per la stessa attenzione e di solito vincono, perché sono più contrastate.',
          '<strong>Affidare la priorità a ciò che c’è per convenzione.</strong> Il logo grande perché il logo c’è, la data in alto perché si mette in alto: la gerarchia segue il messaggio, non il modello.'
        ],
        domanda: 'Nel tuo ultimo lavoro, quale di questi cinque errori riconosci? Prova a rifarlo togliendo un elemento: che cosa hai perso davvero e che cosa era soltanto abitudine?'
      },
      {
        occhiello: 'Verifica',
        titolo: 'Il test dei due secondi e dei tre metri',
        paragrafi: [
          'La gerarchia si verifica, non si intuisce. Il primo test costa poco: socchiudere gli occhi fino a far perdere i dettagli. Quello che resta visibile è la gerarchia reale del foglio; se resta una macchia uniforme, la gerarchia non c’è, qualunque cosa dica il progetto.',
          'Il secondo test si fa alla distanza vera. Un A3 si guarda da tre metri, un manifesto da strada da dieci o quindici, una locandina in un corridoio da due. Si stampa in scala ridotta, si appende, ci si allontana. Sul monitor tutto funziona: è il motivo per cui la prova va fatta fuori dal monitor.',
          'Il terzo test è la domanda a qualcuno che non sa niente del lavoro: «che cosa dice questo foglio?». Non serve chiedere se piace; serve ascoltare l’ordine in cui la persona riferisce le informazioni. Se comincia dalla cosa che avevi messo al primo livello, la gerarchia ha funzionato; se esita o parte dal dettaglio, il primo livello non è abbastanza forte.',
          'L’ultimo controllo è il più severo e si fa alla fine: togliere un elemento e guardare. Se non manca niente, quell’elemento era decorazione. Se manca qualcosa, quel qualcosa ha un ruolo, e la gerarchia lo stava già usando.',
          'Nella commessa del centro «Ponte» le tre prove si possono fare in mezza giornata, e conviene farle in un ordine preciso: prima la sfocatura, perché è l’unica che mostra che cosa resta quando il dettaglio sparisce; poi la distanza, perché dice se il titolo regge la strada; infine la domanda a una persona esterna, che è l’unica prova non falsificabile. Aggiungere un elemento per «migliorare» dopo una prova andata male è la tentazione più comune: se il test dice che nulla comanda, la soluzione non è un altro testo, è togliere qualcosa.'
        ],
        domanda: 'Quando hai controllato un tuo lavoro per l’ultima volta? Scrivi i tre passaggi che useresti per verificare questa commessa: da quale distanza, con quale luce, a chi chiederesti.'
      }
    ],
    chiusura: {
      titolo: 'Quattro decisioni, prima di aprire il file',
      paragrafi: [
        'Il modulo serve a questo: arrivare alla commessa con le idee già in ordine. Prima di cominciare il manifesto del centro «Ponte», prendi quattro decisioni e scrivile in due righe ciascuna. Serviranno anche alla relazione di autovalutazione, quando dovrai spiegare perché il foglio funziona.'
      ],
      numerato: true,
      elenco: [
        '<strong>L’ordine.</strong> Qual è l’informazione che deve restare se il passante si ricorda una cosa sola?',
        '<strong>Il primo livello.</strong> Con quale leva lo costruisci, fra misura, contrasto e spazio? Perché quella e non le altre due?',
        '<strong>I livelli.</strong> Quanti ne usi e che cosa appartiene a ciascuno? Se sono più di tre, quali si possono unire?',
        '<strong>La prova.</strong> Da quale distanza guarderai il foglio, e che cosa considererai un fallimento?'
      ]
    }
  });

  /* ---------------------------------------------------------------- unità 2 */
  Moduli.registra(2, {
    titolo: 'La tipografia: scegliere, ordinare, dosare',
    lead: 'Il carattere non è una firma personale da mettere in fondo al lavoro: è lo strumento con cui il testo diventa leggibile. Sceglierlo bene significa sapere che cosa deve fare, scegliere due famiglie e difenderle, dosare corpo, interlinea e misura. Il resto è disciplina.',
    dati: ['6 sezioni', 'circa 23 minuti di lettura', 'uno schema anatomico, tre esempi impaginati'],
    sezioni: [
      {
        occhiello: 'Anatomia',
        titolo: 'Il carattere è uno strumento, non un gusto',
        paragrafi: [
          'Un carattere tipografico è un attrezzo, come una squadra o un cutter: serve a fare un lavoro e si sceglie per come lo fa, non per come sta nella vetrina. Prima di scegliere conviene sapere di che cosa è fatto. L’occhio è la parte chiusa della lettera, il buco della «o»; l’asta è il tratto verticale; la spalla è la curva che parte dall’asta; la gamba è il tratto che scende; il grazie è il piedino terminale che chiude le aste nei caratteri cosiddetti «con grazie».',
          'Le famiglie si dividono in tre grandi gruppi, e la divisione non è accademica: cambia la lettura. I caratteri con grazie hanno terminali che guidano l’occhio lungo la riga e reggono bene i testi lunghi. Quelli senza grazie sono più neutri, funzionano a tutte le dimensioni e sugli schermi si comportano meglio. I monospaziati, in cui ogni segno occupa la stessa larghezza, servono dove i caratteri devono incolonnarsi: cifre, tabelle, codice.',
          'Contano poi le variabili, che spesso pesano più della famiglia: il peso, cioè quanto è spesso il tratto; la larghezza; la presenza del corsivo e del maiuscoletto; la qualità delle cifre. Un carattere con due varianti ben disegnate fa un lavoro migliore di uno con dodici varianti usate a caso. Per il programma del cinema Farnese servono un peso normale per i testi, uno più marcato per i titoli e, se possibile, cifre tabellari, perché gli orari si leggono in colonna.'
        ],
        figura: {
          svg: '<svg viewBox="0 0 680 360" role="img" aria-label="Anatomia di una lettera: occhio, spalla, asta, gamba e grazie."><rect width="680" height="360" rx="18" fill="#332A47"/><text x="96" y="286" font-family="Fredoka, sans-serif" font-size="240" font-weight="500" fill="#F3B33D">R</text><g stroke="#CDC3DB" stroke-width="1.2" opacity=".7"><line x1="196" y1="182" x2="300" y2="132"/><line x1="216" y1="122" x2="300" y2="96"/><line x1="112" y1="230" x2="300" y2="196"/><line x1="222" y1="252" x2="300" y2="264"/><line x1="112" y1="282" x2="300" y2="318"/></g><g fill="#FBF6EC" font-family="Nunito, sans-serif" font-size="16"><text x="310" y="137">occhio</text><text x="310" y="101">spalla</text><text x="310" y="201">asta</text><text x="310" y="269">gamba</text><text x="310" y="323">terminale (grazie)</text></g><text x="96" y="330" fill="#CDC3DB" font-size="13" font-family="Nunito, sans-serif">R di Fredoka: senza grazie, terminale netto</text></svg>',
          didascalia: 'Le parti che si nominano quando si sceglie un carattere. In un carattere senza grazie il terminale è netto; in uno con grazie è il «grazie» a chiudere l’asta, e la differenza si vede alla dimensione del testo, non a quella del titolo.'
        },
        domanda: 'Scegli un testo che leggi ogni giorno, per esempio l’orario dei treni o l’etichetta di un alimento. Riconosci il gruppo del carattere e una ragione per cui è stato scelto in quel contesto?'
      },
      {
        occhiello: 'Scelta',
        titolo: 'Due famiglie, difese con argomenti',
        paragrafi: [
          'La scelta dei caratteri si difende con tre argomenti, e nessuno dei tre è «mi piace». Il primo è il tono: un carattere geometrico e regolare dice ordine e contemporaneità; uno con grazie dalla forma morbida dice tradizione e lettura distesa. Il secondo è il compito: il carattere deve reggere le dimensioni in cui lo userai, dal titolo di 40 punti alla didascalia di 9. Il terzo è la leggibilità verificabile: le lettere si distinguono tra loro, le cifre si allineano, gli accenti non collidono.',
          'Due famiglie bastano a un intero programma. Non è una regola estetica, è una ragione pratica: due famiglie producono un numero finito di combinazioni che si ricordano, quattro producono un catalogo che nessuno controlla. Se serve più varietà si lavora dentro la stessa famiglia, sui pesi e sulle dimensioni, prima di aggiungerne un’altra.',
          'L’abbinamento più sicuro mette insieme una famiglia per i titoli e una per i testi, con un rapporto riconoscibile: una senza grazie dai tratti pieni per i titoli e una con grazie per la lettura, oppure due tagli della stessa famiglia, uno molto marcato e uno normale. Quello che non funziona è l’abbinamento per assonanza: due caratteri così simili da sembrare lo stesso, ma non abbastanza da stare insieme con naturalezza.',
          'Le famiglie che usiamo hanno una data, e la data spiega l’uso. La Futura nasce nel 1927 per la stampa e per la pubblicità: forme geometriche, occhio grande, un carattere pensato per essere letto da lontano. Nel 1957 arrivano quasi insieme la Helvetica, disegnata da Miedinger con Hoffmann per la fonderia Haas, e la Univers di Frutiger: sono caratteri nati per risolvere problemi di leggibilità in piccolo, su moduli, tabelle e orari. Sapere da dove vengono aiuta a scegliere: la prima è un carattere da titolo, le seconde sono caratteri da testo e da segnaletica.',
          'Un numero che sorprende: due caratteri con lo stesso corpo non hanno la stessa altezza. In 12 punti la minuscola della Futura è alta circa 5,5 punti, quella della Helvetica circa 6,2: a pari misura la pagina in Helvetica sembra più grande e la riga più corta. Per questo, cambiando famiglia, la misura si ricontrolla sulla stampa invece di tenere il numero del file precedente; e per questo due progetti dichiarati «corpo 10» possono avere leggibilità molto diverse.',
          'C’è un dettaglio che distingue chi ha esperienza: il carattere si sceglie guardando le parole che dovrà comporre davvero, non l’alfabeto. «Cinema Farnese», «rassegna sul lavoro», «ore 21.15» contengono le lettere e i numeri che servono; l’alfabeto completo dice poco.'
        ],
        domanda: 'Che cosa risponderesti a un committente che chiede «un carattere più moderno»? Prova a rispondere con due argomenti che riguardano il tono e il compito, senza nominare un solo nome di font.'
      },
      {
        occhiello: 'Misura',
        titolo: 'Corpo, interlinea, lunghezza di riga',
        paragrafi: [
          'Tre misure governano la leggibilità di un testo e vanno decise insieme: il corpo, cioè la dimensione; l’interlinea, cioè la distanza tra le righe; la lunghezza della riga, cioè quanti caratteri entrano. Cambiarne una senza le altre è la causa più frequente dei testi che «non si leggono» senza che si sappia dire perché.',
          'La lunghezza comoda sta tra i 60 e i 75 caratteri per riga, spazi compresi. Sotto i 45 l’occhio salta troppo spesso a capo e perde il ritmo; sopra gli 85 fatica a ritrovare l’inizio della riga successiva. In un A5 le due colonne o i margini generosi servono esattamente a questo, non a rendere la pagina più elegante.',
          'L’interlinea, per un testo lungo, sta tra 1,4 e 1,6 volte il corpo. Sotto, le righe si toccano e il testo diventa una massa grigia; sopra, le righe si separano e la lettura perde continuità. Le cifre che si vedono nei programmi di impaginazione, per esempio 12/16 o 12/18, significano corpo 12 con interlinea 16 o 18 punti: è un rapporto, ed è quello che conta.',
          'Sul telefono il discorso cambia di misura, non di logica. La riga corta impone un corpo più grande del previsto, l’interlinea resta generosa e il contrasto tra testo e fondo deve essere più alto che sulla carta, perché lo schermo si guarda in condizioni di luce peggiori. Un programma di sala che funziona in A5 e non sul telefono non ha finito il suo lavoro.'
        ],
        esempio: {
          titolo: 'Programma di sala A5: due famiglie, tre tagli',
          html: '<div class="o-es"><div class="o-es--due"><div class="o-es__foglio" style="aspect-ratio:1/1.414;padding:8%;display:grid;align-content:start;gap:8%"><p class="o-es__targhetta" style="margin:0">Cinema Farnese</p><p style="margin:0;font:500 21px/1.06 var(--titoli);color:#1F1830">Il lavoro<br>in quattro film</p><p style="margin:0;font:400 12px/1.5 var(--testi);color:#2B2240">Rassegna di quattro film sul lavoro, dal 4 al 7 marzo. Ingresso 6 euro, ridotto 4.</p><p style="margin:0;font:800 10.5px/1.4 var(--testi);letter-spacing:.1em;text-transform:uppercase;color:#B83F1C">Programma di sala · A5</p></div><div class="o-es__foglio" style="aspect-ratio:1/1.414;padding:8%;display:grid;align-content:start;gap:6%"><div><p style="margin:0 0 2px;font:800 13px/1.2 var(--testi);color:#1F1830">La fabbrica</p><p style="margin:0 0 3px;font:700 10px/1.3 var(--testi);letter-spacing:.06em;text-transform:uppercase;color:#B83F1C">martedì 4 · ore 21.15</p><p style="margin:0;font:400 11px/1.5 var(--testi);color:#2B2240">Tre turni, una catena che non si ferma. La storia di chi resta quando la sirena suona.</p></div><div><p style="margin:0 0 2px;font:800 13px/1.2 var(--testi);color:#1F1830">Il cantiere</p><p style="margin:0 0 3px;font:700 10px/1.3 var(--testi);letter-spacing:.06em;text-transform:uppercase;color:#B83F1C">mercoledì 5 · ore 19.00</p><p style="margin:0;font:400 11px/1.5 var(--testi);color:#2B2240">Un cantiere visto da chi ci lavora, con le voci di tre operai e un caposquadra.</p></div><div><p style="margin:0 0 2px;font:800 13px/1.2 var(--testi);color:#1F1830">Il turno di notte</p><p style="margin:0 0 3px;font:700 10px/1.3 var(--testi);letter-spacing:.06em;text-transform:uppercase;color:#B83F1C">giovedì 6 · ore 21.15</p><p style="margin:0;font:400 11px/1.5 var(--testi);color:#2B2240">Un ospedale alle tre del mattino, quando i corridoi si svuotano e resta il personale.</p></div></div></div><p class="o-es__nota">Titoli in Fredoka, testi e orari in Nunito: due famiglie, tre tagli, nessun colore per distinguere i livelli. La riga resta sotto i settantacinque caratteri anche a corpo piccolo.</p></div>',
          didascalia: 'Le sinossi hanno righe corte perché la colonna è stretta, gli orari si distinguono per peso e maiuscoletto, non per il colore. Il maiuscoletto spaziato sulla data è un dettaglio: dice che la riga è un’etichetta, non una frase.'
        },
        domanda: 'Prendi un testo che hai scritto e conta i caratteri della riga più lunga. Se supera gli ottantacinque, che cosa puoi cambiare: i margini, il corpo o la larghezza della colonna? Quale scelta ti costa meno?'
      },
      {
        occhiello: 'Gerarchia tipografica',
        titolo: 'Ordinare con pochi strumenti',
        paragrafi: [
          'Dentro una famiglia la gerarchia si costruisce con quattro strumenti: il peso, la dimensione, le maiuscole e lo spazio. Il corsivo è il quinto, e va usato per le citazioni e per i titoli di opera, non per sottolineare parole a caso. Il colore viene dopo: se la gerarchia si capisce soltanto dal colore, chi non distingue quel colore non la vede.',
          'Il maiuscoletto è lo strumento più sottovalutato: dà rilievo a una riga senza aumentarne il corpo e mantiene la linea di base compatta. Va usato con la spaziatura tra le lettere leggermente aperta, altrimenti le parole si incollano. Le maiuscole piene, invece, vanno riservate a poche parole: una riga intera in maiuscolo si legge più lentamente, perché le lettere perdono le differenze di altezza che aiutano a riconoscere le parole.',
          'Le cifre meritano un pensiero a parte. In un programma di sala gli orari si leggono in colonna, quindi servono cifre della stessa larghezza, dette tabellari; nei titoli si possono usare cifre proporzionali, più armoniose. Molti caratteri prevedono entrambe le versioni: è un’impostazione, non un caso.',
          'La regola che tiene insieme tutto è questa: ogni strumento deve fare un lavoro distinto. Se il titolo è più grande, più pesante e anche in maiuscoletto, gli altri due strumenti non aggiungono informazione; se due elementi usano lo stesso strumento per ragioni diverse, il lettore non sa quale sia il più importante.'
        ],
        esempio: {
          titolo: 'La stessa locandina, ordinata in due modi',
          html: '<div class="o-es"><div class="o-es--due"><div style="display:grid;gap:8px"><p class="o-es__targhetta" style="margin:0">Gerarchia affidata al colore</p><div class="o-es__foglio" style="padding:9%;display:grid;gap:9px"><p style="margin:0;font:700 13px/1.4 var(--testi);color:#B83F1C">Rassegna di quattro film sul lavoro</p><p style="margin:0;font:700 13px/1.4 var(--testi);color:#0E7C73">Dal 4 al 7 marzo, cinema Farnese</p><p style="margin:0;font:700 13px/1.4 var(--testi);color:#2B2240">Ingresso 6 euro, ridotto 4</p><p style="margin:0;font:700 13px/1.4 var(--testi);color:#6B5E80">Programma di sala</p></div></div><div style="display:grid;gap:8px"><p class="o-es__targhetta" style="margin:0">Gerarchia affidata a peso e misura</p><div class="o-es__foglio" style="padding:9%;display:grid;gap:7px"><p style="margin:0;font:800 17px/1.2 var(--testi);color:#1F1830">Quattro film sul lavoro</p><p style="margin:0;font:400 12.5px/1.45 var(--testi);color:#2B2240">Dal 4 al 7 marzo, cinema Farnese</p><p style="margin:6px 0 0;font:800 10.5px/1.4 var(--testi);letter-spacing:.09em;text-transform:uppercase;color:#B83F1C">Ingresso 6 euro · ridotto 4</p><p style="margin:0;font:400 10.5px/1.4 var(--testi);color:#2B2240">Programma di sala</p></div></div></div><p class="o-es__nota">A sinistra quattro colori allo stesso peso: quattro concorrenti, e in fotocopia in bianco e nero non resta niente. A destra il peso e la misura fanno il lavoro, e il colore resta un rinforzo.</p></div>',
          didascalia: 'Se la gerarchia si regge solo sul colore, chi non distingue quel colore non la vede, e una stampa in economia la cancella del tutto.'
        },
        domanda: 'Nel tuo lavoro, quali informazioni stai distinguendo soltanto con il colore? Immagina il foglio stampato in bianco e nero: che cosa resta riconoscibile e che cosa si confonde?'
      },
      {
        occhiello: 'Errori',
        titolo: 'Dove si perde la leggibilità',
        paragrafi: [
          'Alcuni difetti ricorrono con una regolarità che sorprende. La riga troppo lunga è il primo: il testo occupa tutta la larghezza del foglio, l’occhio arriva in fondo e non ritrova l’inizio della riga successiva. La correzione non è ridurre il corpo, è ridurre la misura.',
          'Il secondo è il testo chiaro su fondo chiaro, oppure il grigio al sessanta per cento usato per le didascalie perché sembra più elegante. La leggibilità non è un gusto: si misura. Il terzo è il giustificato senza sillabazione, che apre fiumi di bianco tra le parole e spezza il ritmo; il quarto è la spaziatura negativa tra le lettere, che avvicina i segni fino a farli toccare.',
          'Ci sono poi i difetti che vengono dall’impaginazione, non dal carattere: titoli centrati sopra testi allineati a sinistra, didascalie della stessa misura del testo, elenchi senza rientri, note a piè di pagina indistinguibili dal corpo. Ognuno di questi obbliga il lettore a un lavoro che il progetto avrebbe dovuto fare al posto suo.',
          'Un caso a parte è il testo su immagine: quello che sembra leggibile sul monitor sparisce sulla carta, perché la fotografia ha zone chiare e scure che lo schermo rende più uniformi. Se il testo deve stare su un’immagine serve una zona tranquilla o un velo, e la verifica va fatta sulla stampa.'
        ],
        nota: {
          titolo: 'Il carattere non salva un testo mal impaginato',
          testo: 'Cambiare famiglia è la prima cosa che si tenta quando un testo non funziona, ed è quasi sempre l’ultima che servirebbe. Prima si controllano misura della riga, interlinea, corpo e allineamento; nella maggior parte dei casi il difetto sta lì, e nessun carattere lo risolve.'
        },
        domanda: 'Rileggi l’ultima cosa che hai impaginato: quale dei quattro difetti — riga lunga, contrasto debole, giustificato senza sillabazione, spaziatura negativa — era presente? Come lo correggeresti senza cambiare carattere?'
      },
      {
        occhiello: 'Prova',
        esempio: {
          titolo: 'Lo stesso testo a due misure',
          html: '<div class="o-es"><div class="o-es--due"><div style="display:grid;gap:8px"><p class="o-es__targhetta" style="margin:0">Corpo 15, interlinea 1,5</p><div class="o-es__foglio o-es__foglio--scuro" style="max-width:240px;padding:18px;border-radius:20px"><p style="margin:0;font:400 15px/1.5 var(--testi);color:#FBF6EC">Quattro film sul lavoro, dal 4 al 7 marzo. Ingresso 6 euro, ridotto 4.</p></div></div><div style="display:grid;gap:8px"><p class="o-es__targhetta" style="margin:0">Corpo 11, interlinea 1,2</p><div class="o-es__foglio o-es__foglio--scuro" style="max-width:240px;padding:18px;border-radius:20px"><p style="margin:0;font:400 11px/1.2 var(--testi);color:#FBF6EC">Quattro film sul lavoro, dal 4 al 7 marzo. Ingresso 6 euro, ridotto 4.</p></div></div></div><p class="o-es__nota">Stessa informazione, stesso schermo: a sinistra si legge senza zoom, a destra si ingrandisce e si perde il filo. La prova si fa alla larghezza vera del telefono, non sul monitor del computer.</p></div>',
          didascalia: 'Il corpo 11 non è «un po’ piccolo»: è un testo che chiede uno sforzo a ogni riga. La differenza si vede solo alla dimensione di lettura, ed è per questo che la prova si fa sul telefono.'
        },
        titolo: 'Provare alla dimensione vera',
        paragrafi: [
          'Un testo si prova dove sarà letto. Per il programma del cinema Farnese significa due prove distinte: la stampa in A5, tenuta in mano alla distanza di lettura, e lo schermo del telefono, con il pollice sopra il foglio. La prova sul monitor grande non conta, perché ingrandisce tutto e nasconde proprio i problemi che si cercano.',
          'La stampa di prova va fatta alla dimensione reale, su una carta simile a quella finale: la carta riciclata assorbe l’inchiostro e allarga i tratti, quindi un testo al limite del leggibile sul monitor diventa pieno e sporco. Se non si può stampare si riduce il file al cento per cento e lo si guarda alla distanza di lettura, senza zoom.',
          'Sul telefono la prova si fa con il documento aperto alla larghezza reale, non con l’anteprima che lo adatta. Si legge una sinossi intera, si cerca un orario, si prova a capire dove finisce un film e comincia l’altro. Se per farlo serve lo zoom, il corpo è troppo piccolo, e non c’è margine di trattativa: il pubblico non ingrandisce.',
          'L’ultima prova è quella che costa più coraggio: dare il foglio a qualcuno e chiedere che cosa ha capito, senza spiegare niente. Le esitazioni dicono dove il testo si è rotto; le domande dicono che cosa manca. Un programma di sala si giudica da quanto è facile trovare l’orario del film che si vuole vedere.'
        ],
        domanda: 'Quale prova faresti per prima su questo programma, la stampa o lo schermo? Scrivi in due righe che cosa considereresti un difetto grave in ciascuna delle due.'
      }
    ],
    chiusura: {
      titolo: 'Le decisioni da prendere prima del file',
      paragrafi: [
        'Il programma del cinema Farnese si progetta meglio se le scelte tipografiche sono dichiarate prima di aprire il file. Quattro righe, da scrivere e da tenere davanti mentre si impagina.'
      ],
      numerato: true,
      elenco: [
        '<strong>Le due famiglie,</strong> e la ragione di ciascuna in una frase che non contenga la parola «bello».',
        '<strong>La misura della riga:</strong> quanti caratteri, a quale corpo, in quale colonna.',
        '<strong>I livelli:</strong> che cosa distingue titolo, sinossi, orario, didascalia. Con quale strumento, senza il colore.',
        '<strong>Le due prove:</strong> dove e come le farai, e che cosa guarderai per dire che il testo funziona.'
      ]
    }
  });
})();
