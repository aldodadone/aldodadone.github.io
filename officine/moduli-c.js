/* ==========================================================================
   OFFICINE ASVA · moduli di studio, unità 5 e 6
   ========================================================================== */
(function () {
  'use strict';

  /* ---------------------------------------------------------------- unità 5 */
  Moduli.registra(5, {
    titolo: 'Immagine e ritaglio: decidere che cosa mostrare',
    lead: 'Una fotografia in un progetto non riempie uno spazio: afferma qualcosa. Sceglierla, ritagliarla, dimensionarla e farle sostenere il testo sono quattro decisioni distinte, e ognuna toglie qualcosa. La copertina del rapporto annuale serve a imparare a dire che cosa si è lasciato fuori.',
    dati: ['6 sezioni', 'circa 22 minuti di lettura', 'uno schema di ritagli, due esempi impaginati'],
    sezioni: [
      {
        occhiello: 'Scelta',
        titolo: 'La foto deve dire qualcosa',
        paragrafi: [
          'In una copertina la fotografia ha un compito: dire di che cosa parla il rapporto. La cooperativa ha quattro immagini, di formati e qualità diverse, e questo è già un dato di progetto. Non si potrà scegliere quella che sta meglio nella pagina e poi adattare il senso: si dovrà scegliere quella che dice qualcosa e verificare se regge la stampa.',
          'Il primo filtro è il contenuto: che cosa mostra, chi c’è, che cosa succede. Il secondo è la pertinenza: quella scena parla del lavoro della cooperativa o è soltanto una bella fotografia di persone? Il terzo è la qualità tecnica, che arriva dopo, perché una foto giusta e mediocre si può spesso salvare, mentre una foto sbagliata e perfetta resta sbagliata.',
          'C’è un errore frequente: scegliere l’immagine che riempie meglio lo spazio. Lo spazio si progetta dopo; il senso no. Se la foto racconta l’accoglienza e la copertina parla di numeri, il lettore riceve due messaggi e non sa quale seguire.',
          'La fotografia come documento, e non come decorazione, ha una tradizione precisa: la fotografia «oggettiva» della scuola svizzera degli anni Cinquanta, che preferiva il dettaglio tecnico alla messa in scena, e il reportage di Cartier-Bresson, che chiamava «momento decisivo» l’istante in cui forma e contenuto coincidono. Da lì viene l’idea che una foto scelta per una copertina debba avere un contenuto riconoscibile e un punto focale chiaro: il resto è composizione.',
          'Un conto che dice quanto margine di ritaglio hai: un A4 a 300 punti per pollice chiede 2.480 × 3.508 pixel, cioè circa 8,7 megapixel. Una foto da 24 megapixel concede due o tre ritagli senza perdere qualità; una da 8 megapixel non ne concede nessuno. Prima di innamorarti del dettaglio da estrarre, guarda i pixel che hai: il ritaglio si progetta sul file, non sulla speranza.',
          'Un criterio che funziona: immaginare la didascalia prima di scegliere. Se in una riga si riesce a dire che cosa mostra la foto e perché è lì, la scelta è argomentabile; se la didascalia è «una foto di persone», la foto sta decorando la pagina.',
          'Vale la pena chiedersi, prima di guardare le immagini, che cosa deve capire chi apre il rapporto: che l’associazione lavora con le persone, che i numeri crescono, che il territorio risponde. La risposta cambia la foto: una scena di gruppo dice relazione, un dettaglio di mani dice lavoro, un ambiente vuoto dice solitudine. Nessuna di queste è più bella delle altre, ma soltanto una è giusta per quel rapporto.'
        ],
        domanda: 'Guarda le immagini che hai a disposizione per un tuo lavoro recente e prova a scrivere la didascalia di ciascuna in una riga. Quante di quelle didascalie raccontano qualcosa che serve al progetto?'
      },
      {
        occhiello: 'Ritaglio',
        titolo: 'Punto focale e proporzioni',
        paragrafi: [
          'Ogni immagine ha un punto focale: il viso, la mano, l’oggetto che lo sguardo cerca per primo. Il ritaglio esiste per rispettarlo. Se il punto focale finisce a un millimetro dal bordo, l’immagine sembra soffocare; se resta sempre al centro di un formato quadrato, spesso sembra ferma.',
          'Le proporzioni cambiano il senso. Un formato verticale stringe e isola; un quadrato stabilizza; un orizzontale largo racconta un ambiente. La copertina A4 chiede un verticale, l’anteprima per il web chiede un quadrato: sono due immagini diverse, non la stessa immagine in due misure.',
          'Il margine attorno al soggetto è la parte più difficile da dosare. La pratica suggerisce di lasciare abbastanza spazio perché il soggetto non tocchi il bordo, e di far sembrare il taglio una decisione invece di un incidente. Se il soggetto è una persona, il taglio non cade sulle articolazioni: sopra il gomito, sopra il ginocchio, mai sul polso.',
          'La regola dei terzi è un aiuto, non una legge: serve a ricordare che il centro non è l’unica posizione possibile. Un’immagine con il soggetto al centro funziona benissimo quando la simmetria è il punto del progetto, per esempio in un ritratto frontale o in una composizione architettonica.',
          'Un esercizio utile è ricavare dal formato finale lo spazio per il testo prima ancora di scegliere l’immagine. Se la copertina A4 deve ospitare un titolo di tre righe in alto e una didascalia in basso, l’immagine disponibile non è tutta la pagina: è la fascia che resta. Sapere quanto vale quella fascia cambia la scelta della fotografia, perché esclude le immagini che hanno il soggetto proprio dove andrà il titolo.'
        ],
        figura: {
          svg: '<svg viewBox="0 0 680 320" role="img" aria-label="Tre ritagli della stessa scena: verticale, quadrato e storia, con il soggetto che resta dentro i margini."><rect width="680" height="320" rx="18" fill="#332A47"/><g><rect x="60" y="60" width="150" height="210" fill="#3D3356"/><rect x="60" y="200" width="150" height="70" fill="#4A4064"/><circle cx="135" cy="128" r="30" fill="#E4572E"/><path d="M99 214c0-24 16-42 36-42s36 18 36 42z" fill="#17A398"/><circle cx="135" cy="128" r="3" fill="#FBF6EC"/><text x="60" y="46" fill="#FBF6EC" font-size="13" font-family="Nunito, sans-serif">A4 · verticale</text></g><g><rect x="256" y="60" width="150" height="150" fill="#3D3356"/><rect x="256" y="190" width="150" height="20" fill="#4A4064"/><circle cx="331" cy="122" r="26" fill="#E4572E"/><path d="M301 196c0-21 13-37 30-37s30 16 30 37z" fill="#17A398"/><circle cx="331" cy="122" r="3" fill="#FBF6EC"/><text x="256" y="46" fill="#FBF6EC" font-size="13" font-family="Nunito, sans-serif">1:1 · anteprima</text></g><g><rect x="452" y="60" width="118" height="210" fill="#3D3356"/><rect x="452" y="212" width="118" height="58" fill="#4A4064"/><circle cx="511" cy="140" r="26" fill="#E4572E"/><path d="M481 244c0-21 13-37 30-37s30 16 30 37z" fill="#17A398"/><circle cx="511" cy="140" r="3" fill="#FBF6EC"/><text x="452" y="46" fill="#FBF6EC" font-size="13" font-family="Nunito, sans-serif">9:16 · storia</text></g><g fill="#CDC3DB" font-size="12.5" font-family="Nunito, sans-serif"><text x="60" y="298">il volto resta dentro i margini</text><text x="256" y="298">il quadrato taglia il contesto</text><text x="452" y="298">la storia isola il soggetto</text></g></svg>',
          didascalia: 'Il punto bianco è il punto focale. Nei tre formati il soggetto resta dentro i margini, ma cambia il contesto: il verticale lo mostra, il quadrato lo stringe, la storia lo isola. Nessuno dei tre è un ritaglio dell’altro.'
        },
        domanda: 'Prendi un’immagine del tuo progetto e segna il punto focale. Se dovessi ricavarne un quadrato e una storia, che cosa resterebbe del contesto e che cosa perderesti?'
      },
      {
        occhiello: 'Tecnica',
        titolo: 'Risoluzione: i numeri che contano',
        paragrafi: [
          'La stampa chiede circa 300 punti per pollice. La formula è semplice: centimetri diviso 2,54, per 300. Un A4, cioè 21 × 29,7 centimetri, chiede 2480 × 3508 pixel; un 70 × 100 ne chiede 8268 × 11811. Sono numeri grandi, e servono a capire perché una fotografia presa da un sito non basta mai per un manifesto.',
          'Ingrandire un’immagine non aggiunge dettaglio: aggiunge pixel inventati, e il risultato si vede sulla carta come morbidezza o come scalettatura. Se la foto disponibile è più piccola del necessario le strade sono tre: usarla più piccola, sostituirla, oppure accettarne la qualità dichiarandola. Quello che non si fa è consegnare un file che sembra a posto sullo schermo e si sfalda in stampa.',
          'Il formato del file conta meno di quanto si pensi, ma la compressione conta. Un JPEG troppo compresso produce aloni attorno ai bordi netti, e quei bordi in stampa diventano sbavature. Per le immagini con testo o con linee nette meglio il PNG; per le fotografie un JPEG a qualità alta è sufficiente.',
          'Un chiarimento che evita molte discussioni: i punti per pollice e i pixel non sono la stessa cosa, anche se si confondono. La risoluzione di un file è una relazione tra pixel e centimetri; sullo schermo contano soltanto i pixel. È per questo che una foto da 1200 pixel può essere perfetta per un post e insufficiente per una copertina A4: non è la foto a cambiare, è il destinatario.'
        ],
        figura: {
          html: '<div class="o-mod__tabella"><table class="o-tab"><caption>Pixel necessari a 300 punti per pollice</caption><thead><tr><th scope="col">Formato</th><th scope="col">Centimetri</th><th scope="col">Pixel</th></tr></thead><tbody><tr><td>A5</td><td>14,8 × 21</td><td>1748 × 2480</td></tr><tr><td>A4</td><td>21 × 29,7</td><td>2480 × 3508</td></tr><tr><td>A3</td><td>29,7 × 42</td><td>3508 × 4961</td></tr><tr><td>Manifesto</td><td>50 × 70</td><td>5906 × 8268</td></tr><tr><td>Manifesto grande</td><td>70 × 100</td><td>8268 × 11811</td></tr><tr><td>Anteprima web</td><td>1080 px di lato lungo</td><td>1080 × 1080</td></tr></tbody></table></div>',
          didascalia: 'Le stesse cifre si ricavano in un minuto con un calcolatore, ma conviene saperle a memoria: servono a dire subito se la foto che il committente ha mandato può diventare una copertina o soltanto una miniatura.'
        },
        domanda: 'Controlla la risoluzione reale di una foto che vorresti usare. A quale formato arriva, senza ingrandirla? Se non arriva alla copertina, che cosa cambi: la foto, il formato o il ruolo dell’immagine?'
      },
      {
        occhiello: 'Senso',
        titolo: 'Ritagliare è rinunciare',
        paragrafi: [
          'Ritagliare è rinunciare, e la rinuncia va saputa. Quando si taglia via metà di una scena si decide che quella metà non serve: il contesto, la seconda persona, l’oggetto che spiegava tutto. Se non si sa dire che cosa si è tolto, non si è ancora deciso che cosa si mostra.',
          'Il ritaglio cambia anche il tono. La stessa fotografia tagliata stretta sul viso diventa un ritratto; tagliata larga sull’ambiente diventa una scena. Un ritaglio che toglie lo sguardo verso l’esterno chiude l’immagine; uno che lo conserva apre uno spazio in cui il testo può entrare e respirare.',
          'C’è poi il ritaglio che distorce il senso: togliere una persona da un gruppo, spostare un oggetto fuori campo, tagliare un cartello che contraddice la didascalia. Sono interventi che in un progetto editoriale vanno dichiarati e in un progetto sociale sono spesso inaccettabili, perché cambiano i fatti e non soltanto la composizione.',
          'Il ritaglio ha anche una responsabilità sulle persone. Una foto scattata a un evento può raccontare l’evento, non illustrare un’altra situazione: cambiare contesto a un’immagine è un modo di mentire che non si vede, perché la foto resta vera mentre il suo significato no. In un progetto sociale è una questione di sostanza, non di formalità.'
        ],
        esempio: {
          titolo: 'Lo stesso scatto, due ritagli',
          html: '<div class="o-es"><div class="o-es--due"><div style="display:grid;gap:8px"><p class="o-es__targhetta" style="margin:0">16:9 · il soggetto si perde</p><div class="o-es__foglio" style="padding:0"><div style="position:relative;aspect-ratio:16/9;background:#413A5C"><span aria-hidden="true" style="position:absolute;left:12%;top:40%;width:22px;height:22px;border-radius:50%;background:#E4572E"></span><span aria-hidden="true" style="position:absolute;left:9%;top:52%;width:44px;height:16px;border-radius:9px;background:#B83F1C"></span></div></div></div><div style="display:grid;gap:8px"><p class="o-es__targhetta" style="margin:0">1:1 · il soggetto comanda</p><div class="o-es__foglio" style="padding:0"><div style="position:relative;aspect-ratio:1/1;background:#413A5C"><span aria-hidden="true" style="position:absolute;left:34%;top:32%;width:46px;height:46px;border-radius:50%;background:#E4572E"></span><span aria-hidden="true" style="position:absolute;left:24%;top:44%;width:92px;height:26px;border-radius:14px;background:#B83F1C"></span></div></div></div></div><p class="o-es__nota">A sinistra tanto spazio vuoto e l’unica cosa che conta rimpicciolita in un angolo; a destra lo stesso soggetto riempie il formato, e lo spazio che resta è quello che serve a respirare.</p></div>',
          didascalia: 'Le due aree colorate rappresentano un soggetto e il suo appoggio, non una fotografia: servono a mostrare dove cade l’attenzione dentro il riquadro, non come si ritaglia un’immagine vera.'
        },
        domanda: 'Nell’ultimo ritaglio che hai fatto, che cosa hai tolto? Se qualcuno ti chiedesse perché, avresti una ragione che riguarda il messaggio o soltanto lo spazio disponibile?'
      },
      {
        occhiello: 'Convivenza',
        esempio: {
          titolo: 'Testo e immagine: tre convivenze',
          html: '<div class="o-es"><div class="o-es--tre"><div style="display:grid;gap:8px"><p class="o-es__targhetta" style="margin:0">Banda piena</p><div class="o-es__foglio" style="padding:0;overflow:hidden"><div style="height:74px;background:linear-gradient(135deg,#8A7F92,#2B2240)"></div><div style="padding:10px 12px"><p style="margin:0;font:700 11px/1.35 var(--testi);color:#1F1830">Quattro incontri, aprile</p></div></div><p class="o-es__nota" style="font-size:11.5px">La foto sta sopra, il testo su carta: nessun rischio di leggibilità.</p></div><div style="display:grid;gap:8px"><p class="o-es__targhetta" style="margin:0">Velo</p><div class="o-es__foglio" style="padding:0;overflow:hidden;background:linear-gradient(135deg,#8A7F92,#2B2240);display:grid;align-content:end;min-height:118px"><p style="margin:10px;padding:7px 9px;border-radius:5px;background:rgba(31,24,48,.82);font:700 11px/1.35 var(--testi);color:#FBF6EC">Quattro incontri, aprile</p></div><p class="o-es__nota" style="font-size:11.5px">Il velo scuro sotto il testo alza il contrasto locale: funziona se resta discreto.</p></div><div style="display:grid;gap:8px"><p class="o-es__targhetta" style="margin:0">Testo sulla foto</p><div class="o-es__foglio" style="padding:0;overflow:hidden;background:linear-gradient(135deg,#8A7F92,#2B2240);display:grid;align-content:end;min-height:118px"><p style="margin:10px;font:700 11px/1.35 var(--testi);color:#FBF6EC">Quattro incontri, aprile</p></div><p class="o-es__nota" style="font-size:11.5px">Regge solo su una zona uniforme e scura: la prova si fa guardando la foto, non il file.</p></div></div><p class="o-es__nota">Le tre soluzioni non sono equivalenti: la prima è la più sicura, la seconda è la più elegante, la terza è quella che si paga con una verifica in più.</p></div>',
          didascalia: 'Il testo sopra un’immagine non si giudica dal contrasto medio della foto: si giudica nella zona esatta in cui cade il testo, riga per riga.'
        },
        titolo: 'Testo sopra l’immagine',
        paragrafi: [
          'Il testo sopra un’immagine vive di contrasto locale, non globale. Una foto può essere mediamente scura e avere una zona chiara proprio dove cade la parola: il contrasto misurato sull’intera immagine non dice nulla. Si guarda la zona, non la media.',
          'Le soluzioni sono quattro: scegliere una zona tranquilla e comporre il testo lì; aggiungere un velo, che può essere un colore pieno a bassa opacità o una sfumatura; spostare il testo fuori dall’immagine; cambiare immagine. Il velo è la soluzione più usata e la più facile da sbagliare: troppo leggero non serve, troppo forte cancella la fotografia.',
          'Un accorgimento che funziona quasi sempre: il testo chiaro su una foto scura ha bisogno di un alone scuro sotto di sé; il testo scuro su una foto chiara ha bisogno di un alone chiaro. Non è un’ombra decorativa, è una garanzia di leggibilità che si nota soltanto quando manca.',
          'Se il testo deve stare sopra un volto, la soluzione onesta è spostarlo: coprire gli occhi con una riga è un errore di composizione e, in certi contesti, una mancanza di rispetto. Il testo cerca una zona tranquilla, non una zona comoda; se la foto non ha una zona tranquilla, la foto non è quella giusta per quel testo.'
        ],
        domanda: 'Dove cade il testo sulla tua copertina: su una zona tranquilla o su una zona che si muove? Se la foto fosse stampata in bianco e nero, il testo resterebbe leggibile?'
      },
      {
        occhiello: 'Prove',
        titolo: 'Tre verifiche e una domanda',
        paragrafi: [
          'Le prove sono tre. La prima: stampare la copertina in A4, alla dimensione vera, e guardarla da un metro e mezzo. La seconda: ritagliare la stessa immagine in quadrato e guardarla sul telefono, dove il soggetto deve restare riconoscibile anche in miniatura. La terza: chiedere a qualcuno che non conosce il progetto che cosa vede, senza spiegare.',
          'Documentare le prove costa dieci minuti e cambia il lavoro: per ogni prova si annotano la misura reale, la luce, il tempo di lettura e che cosa si è perso. Non serve un report: bastano quattro righe con i numeri. La differenza tra «mi sembra che si legga» e «a un metro si legge in due secondi, sotto la finestra» è tutta lì, e si sente quando la copertina arriva in tipografia.',
          'La prova del quadrato è la più severa, perché il formato piccolo toglie dettaglio: quello che resta è il soggetto principale. Se nel quadrato si vede una schiena e non un volto, il ritaglio non ha funzionato, anche se nella versione A4 era perfetto.',
          'Documentare le prove serve alla verifica dell’unità: che cosa è stato tagliato, perché, e che cosa si è controllato. La risposta più utile non è «ho scelto la foto più bella», ma «ho scelto questa perché mostra l’attività di cui parla il rapporto, ho tagliato lo sfondo perché distraeva, e nel quadrato il volto resta leggibile».',
          'Una prova che si dimentica spesso è la stampa in bianco e nero: molte copie di un rapporto vengono fotocopiate o stampate su stampanti d’ufficio senza colore. Se l’immagine funziona soltanto per il contrasto di tinte, in grigi diventa una macchia; se funziona per la composizione, resta leggibile. È lo stesso principio del modulo sul colore, applicato a una fotografia.'
        ],
        domanda: 'Qual è il rischio più grande della tua copertina: un testo illeggibile o un’immagine che non dice niente? Scegli quello che temi di più e scrivi la prova che faresti per escluderlo.'
      }
    ],
    chiusura: {
      titolo: 'Quattro decisioni sull’immagine',
      paragrafi: [
        'Prima di aprire il file, scrivi le quattro decisioni che riguardano la fotografia. Ti serviranno anche quando il committente chiederà perché non hai usato l’altra immagine.'
      ],
      numerato: true,
      elenco: [
        '<strong>Il compito:</strong> in una riga, che cosa mostra la foto e perché è al posto della copertina.',
        '<strong>Il punto focale</strong> e lo spazio che gli lasci attorno, nel formato A4 e nel quadrato.',
        '<strong>Le misure:</strong> pixel disponibili, formato massimo possibile, eventuale dichiarazione di qualità.',
        '<strong>Che cosa togli</strong> con il ritaglio, e perché la parte tolta non serviva al messaggio.'
      ]
    }
  });

  /* ---------------------------------------------------------------- unità 6 */
  Moduli.registra(6, {
    titolo: 'Il manifesto: dal file alla strada',
    lead: 'Un manifesto non si giudica sul monitor: si giudica dalla strada, con la luce vera e la fretta di chi passa. Prima di arrivarci servono un formato, un’abbondanza, un’area di sicurezza, un colore dichiarato e una prova di lettura fatta uscendo dalla stanza.',
    dati: ['6 sezioni', 'circa 24 minuti di lettura', 'uno schema tecnico, due esempi impaginati'],
    sezioni: [
      {
        occhiello: 'Formato',
        titolo: 'Il formato comanda',
        paragrafi: [
          'Il formato non è una cornice neutra: decide quanto testo entra e da quanto lontano si legge. Un 70 × 100 si guarda da otto o dieci metri, a volte da venti; un A3 da due o tre metri, in un corridoio; un A5 si tiene in mano. Progettare un 70 × 100 con la logica di un A5 significa scrivere troppo e troppo piccolo.',
          'Per l’affissione urbana esistono formati standard, come il 6 × 3 metri dei grandi impianti, ma per un centro antiviolenza il riferimento è il manifesto da strada, 70 × 100, oppure il 100 × 140. Quello che conta è sapere dove sarà appeso: su un muro di periferia, in una stazione, in un ambulatorio. Il contesto decide la distanza, la distanza decide la scala.',
          'La proporzione del foglio ha anche un effetto sul tono: il verticale stringe e concentra, l’orizzontale apre e racconta. Un manifesto verticale con un testo breve sembra un avviso; lo stesso testo su un orizzontale sembra una scena. La scelta va fatta prima di impaginare, non dopo.',
          'Un errore di formato si paga due volte: la prima in stampa, la seconda in lettura. Un 70 × 100 progettato come una pagina di rivista, con tre colonne di testo e un corpo da dieci punti, si vede bene da vicino e sparisce da lontano; un A3 progettato come un manifesto da strada, con un titolo da ottanta punti, si legge benissimo in corridoio e risulta povero in mano. Il formato e la distanza sono la stessa decisione presa da due lati.',
          'Il 70 × 100 non è una misura nata per la grafica: è il foglio dell’affissione italiana, quello dei manifesti del cinema e delle campagne pubbliche del Novecento, e ancora oggi è la misura con cui si ragiona in strada. Il 100 × 140 e il 140 × 200 crescono in altezza, il 6 × 3 metri dei pannelli urbani lavora a decine di metri di distanza. Conoscere la famiglia dei formati aiuta a scegliere: un’immagine pensata per il 70 × 100 non si adatta al 6 × 3 senza essere ridisegnata.',
          'Anche il supporto conta: un manifesto su carta riciclata assorbe e perde definizione nei tratti sottili, uno su patinata tiene i mezzi toni ma riflette la luce. Se il manifesto deve stare in un posto umido o all’aperto, la scelta della carta e della plastificazione fa parte del progetto, non della produzione: cambia il contrasto, cambia la durata, cambia il modo in cui il colore invecchia.'
        ],
        esempio: {
          titolo: 'Tre informazioni in A3, sette in A4',
          html: '<div class="o-es"><div class="o-es--due" style="display:grid;grid-template-columns:1fr 1fr;gap:14px;align-items:start"><div style="display:grid;gap:8px"><p class="o-es__targhetta" style="margin:0">A3 · letto a tre metri</p><div class="o-es__foglio" style="aspect-ratio:1/1.414;padding:9%;display:grid;align-content:space-between"><p style="margin:0;font:800 19px/1.05 var(--testi);color:#1F1830">Sportello giovani</p><p style="margin:0;font:400 12.5px/1.4 var(--testi);color:#2B2240">Ascolto gratuito, 16–25 anni</p><p style="margin:0;font:800 11px/1.4 var(--testi);letter-spacing:.09em;text-transform:uppercase;color:#B83F1C">Martedì e giovedì, 15–19</p></div></div><div style="display:grid;gap:8px"><p class="o-es__targhetta" style="margin:0">A4 · più informazioni, meno misura</p><div class="o-es__foglio" style="aspect-ratio:1/1.414;padding:9%;display:grid;align-content:start;gap:5px"><p style="margin:0;font:800 12px/1.1 var(--testi);color:#1F1830">Sportello giovani</p><p style="margin:0;font:400 8.5px/1.4 var(--testi);color:#2B2240">Ascolto gratuito per ragazze e ragazzi dai 16 ai 25 anni, nel quartiere, con operatori formati.</p><p style="margin:0;font:400 8.5px/1.4 var(--testi);color:#2B2240">Si accede su appuntamento, anche senza documenti; il servizio è gratuito e riservato.</p><p style="margin:0;font:400 8.5px/1.4 var(--testi);color:#2B2240">Sede in via dei Mille 4, piano terra, ingresso accessibile.</p><p style="margin:0;font:400 8.5px/1.4 var(--testi);color:#2B2240">Per informazioni: 055 000 000, dal lunedì al venerdì.</p><p style="margin:0;font:800 8.5px/1.4 var(--testi);letter-spacing:.09em;text-transform:uppercase;color:#B83F1C">Martedì e giovedì, 15–19</p></div></div></div><p class="o-es__nota">Il formato non è una cornice da riempire: decide quanto testo entra e quanto deve essere grande. Se le informazioni crescono, cresce il formato oppure si taglia il testo; se il formato resta, resta la quantità.</p></div>',
          didascalia: 'Le due prove sono mostrate alla stessa larghezza: quello che si perde passando da A3 ad A4 è la dimensione delle lettere, cioè la distanza da cui il manifesto si legge.'
        },
        domanda: 'Dove sarà appeso il tuo manifesto e da quanti metri sarà guardato? Scrivi la distanza e immagina la prima riga: a quella distanza quante parole riesci davvero a leggere?'
      },
      {
        occhiello: 'Tecnica',
        titolo: 'Taglio, abbondanza, area di sicurezza',
        paragrafi: [
          'Il file di stampa si costruisce con tre misure che non si vedono nel risultato finale ma decidono se il risultato esiste. Il formato finito è quello che si vede; l’abbondanza è la parte che viene tagliata, tre millimetri per lato; l’area di sicurezza è la fascia interna dove il testo può stare senza rischiare il taglio, dieci millimetri dal formato.',
          'I crocini di taglio, se il formato lo prevede, stanno fuori dall’abbondanza e servono alla stampa, non al progetto. Le immagini che devono arrivare al bordo del foglio vanno portate oltre l’abbondanza: un’immagine che finisce esattamente al formato, dopo il taglio, mostra un filo bianco.',
          'L’errore più comune è mettere il testo dentro l’abbondanza: dopo il taglio la prima lettera sparisce o resta a metà. Il secondo è dimenticare l’abbondanza sulle immagini a tutta pagina. Nessuno dei due si vede sul monitor, perché il monitor mostra soltanto il formato finito.',
          'Vale la pena stampare una volta un manifesto con le guide visibili, per vedere che cosa succede al margine: il taglio non è preciso al decimo di millimetro e la carta si muove. Per questo l’area di sicurezza non è una precauzione eccessiva, è la tolleranza del mestiere. Chi lavora in tipografia lo sa e lo dà per scontato; chi progetta deve ricordarsene, perché il file è l’unica cosa che può prevederlo.'
        ],
        figura: {
          svg: '<svg viewBox="0 0 680 380" role="img" aria-label="Schema tecnico del manifesto: formato finito, abbondanza di tre millimetri e area di sicurezza di dieci."><rect width="680" height="380" rx="18" fill="#332A47"/><rect x="246" y="26" width="196" height="324" fill="none" stroke="#E4572E" stroke-width="1.6" stroke-dasharray="7 5"/><rect x="254" y="34" width="180" height="308" fill="#FBF6EC"/><rect x="268" y="48" width="152" height="280" fill="none" stroke="#17A398" stroke-width="1.4" stroke-dasharray="5 4"/><g stroke="#CDC3DB" stroke-width="1.1" opacity=".7"><line x1="196" y1="34" x2="246" y2="34"/><line x1="196" y1="342" x2="246" y2="342"/><line x1="196" y1="26" x2="196" y2="350"/></g><g fill="#FBF6EC" font-family="Nunito, sans-serif" font-size="14"><text x="40" y="40">abbondanza 3 mm</text><text x="40" y="120">formato finito</text><text x="40" y="200">70 × 100 cm</text><text x="40" y="300">area di sicurezza 10 mm</text></g><g fill="#CDC3DB" font-family="Nunito, sans-serif" font-size="12.5"><text x="254" y="370">i crocini di taglio stanno fuori dall’abbondanza</text></g><g fill="#2B2240"><circle cx="254" cy="34" r="2.6"/><circle cx="434" cy="34" r="2.6"/><circle cx="254" cy="342" r="2.6"/><circle cx="434" cy="342" r="2.6"/></g></svg>',
          didascalia: 'Il rettangolo crema è il formato finito, quello tratteggiato in arancio l’abbondanza, quello in acqua l’area di sicurezza. Il testo resta dentro l’acqua, le immagini a tutta pagina arrivano oltre l’arancio.'
        },
        domanda: 'Nel tuo file, l’immagine di fondo arriva oltre l’abbondanza o si ferma al formato? E il testo più vicino al bordo quanto dista dal taglio?'
      },
      {
        occhiello: 'Scala',
        titolo: 'La scala per la strada',
        paragrafi: [
          'La scala del manifesto si costruisce sulla distanza, non sul gusto. Una regola pratica diffusa assegna un centimetro di altezza delle lettere per ogni tre metri di distanza; per un manifesto che deve essere letto in due secondi conviene raddoppiare. A quindici metri servono lettere alte almeno cinque centimetri, meglio dieci per il titolo.',
          'Il testo approvato non si tocca, e questo cambia il lavoro: non si può accorciare la frase, si può soltanto gerarchizzarla. Un periodo lungo si divide in righe brevi, si dà peso alle parole che portano il senso, si isola l’azione. Se il testo è di venti parole e il manifesto deve essere letto da lontano, l’unica strada è che le prime tre siano leggibili a distanza e le altre si leggano avvicinandosi.',
          'La scala dei caratteri va pensata per il manifesto, non per lo schermo: corpi da 120, 48 e 24 punti non sono eccessi, sono normali. Il rischio opposto è il manifesto tutto grande, che a distanza diventa una massa e da vicino urla. Servono due livelli, non uno.',
          'Il testo approvato, quando è lungo, si può comporre su due livelli dentro la stessa frase: le prime parole grandi, il resto più piccolo. È una soluzione onesta, perché non cambia le parole e non le taglia. Quello che non si fa è ridurre tutto il testo per farlo stare: se il committente ha approvato una frase, ha approvato anche la sua leggibilità.',
          'Un modo per verificare la scala senza stampare un 70 × 100 è ridurre il progetto al dieci per cento e guardarlo da un metro e mezzo: la distanza compensa la riduzione. È un trucco da studio, non una prova definitiva, ma elimina subito i titoli troppo piccoli e le gerarchie che esistono soltanto da vicino.'
        ],
        figura: {
          html: '<div class="o-mod__tabella"><table class="o-tab"><caption>Altezza minima delle lettere secondo la distanza</caption><thead><tr><th scope="col">Formato</th><th scope="col">Dove si guarda</th><th scope="col">Distanza</th><th scope="col">Maiuscole</th></tr></thead><tbody><tr><td>A5</td><td>in mano</td><td>35 cm</td><td>3 mm</td></tr><tr><td>A3</td><td>bacheca, corridoio</td><td>2–3 m</td><td>1–1,5 cm</td></tr><tr><td>70 × 100</td><td>muro, strada</td><td>8–15 m</td><td>4–8 cm</td></tr><tr><td>100 × 140</td><td>stazione, piazza</td><td>15–25 m</td><td>8–12 cm</td></tr><tr><td>6 × 3</td><td>affissione urbana</td><td>20–40 m</td><td>15–30 cm</td></tr></tbody></table></div>',
          didascalia: 'Le cifre sono indicative, ma danno l’ordine di grandezza e servono a discutere con il committente: un titolo da due centimetri su un 70 × 100 non è un titolo, è una didascalia.'
        },
        domanda: 'Quante parole del testo approvato devono essere lette da lontano? Scepile e scrivi per ciascuna l’altezza che avrà in centimetri. Le altre a che distanza si leggono?'
      },
      {
        occhiello: 'Stampa',
        esempio: {
          titolo: 'Il nero: tre ricette, tre usi',
          html: '<div class="o-es"><div class="o-es--tre"><div style="display:grid;gap:8px"><div class="o-es__foglio" style="padding:0;overflow:hidden"><div style="height:64px;background:#000000"></div><div style="padding:9px 11px"><p style="margin:0;font:700 11px/1.3 var(--testi);color:#1F1830">0 / 0 / 0 / 100</p><p style="margin:2px 0 0;font:400 10.5px/1.4 var(--testi);color:#2B2240">Testo piccolo</p></div></div><p class="o-es__nota" style="font-size:11.5px">Un solo inchiostro: è il nero del testo, quello che resta nitido anche a corpo piccolo.</p></div><div style="display:grid;gap:8px"><div class="o-es__foglio" style="padding:0;overflow:hidden"><div style="height:64px;background:#08060C"></div><div style="padding:9px 11px"><p style="margin:0;font:700 11px/1.3 var(--testi);color:#1F1830">60 / 40 / 40 / 100</p><p style="margin:2px 0 0;font:400 10.5px/1.4 var(--testi);color:#2B2240">Grandi pieni</p></div></div><p class="o-es__nota" style="font-size:11.5px">Nero ricco: più denso, si usa nei grandi campi neri e non nel testo.</p></div><div style="display:grid;gap:8px"><div class="o-es__foglio" style="padding:0;overflow:hidden"><div style="height:64px;background:#000000;display:grid;place-items:center"><span style="font:800 9px/1 var(--testi);letter-spacing:.1em;color:#F3B33D">REGISTRO</span></div><div style="padding:9px 11px"><p style="margin:0;font:700 11px/1.3 var(--testi);color:#1F1830">100 / 100 / 100 / 100</p><p style="margin:2px 0 0;font:400 10.5px/1.4 var(--testi);color:#2B2240">Da evitare</p></div></div><p class="o-es__nota" style="font-size:11.5px">Quattro pieni sovrapposti: sfonda la copertura e stampa male, su carta patinata soprattutto.</p></div></div><p class="o-es__nota">Le tre ricette sembrano lo stesso nero sullo schermo, e non lo sono sulla carta. La differenza si decide nel file, prima di mandarlo in stampa.</p></div>',
          didascalia: 'I valori sono le percentuali di ciano, magenta, giallo e nero. Il nero ricco si usa per i pieni, il nero a solo inchiostro K per tutto ciò che deve restare leggibile.'
        },
        titolo: 'Il colore nel file di stampa',
        paragrafi: [
          'Il manifesto si consegna in quadricromia, con il profilo colore che la stampa richiede e il nero impostato di conseguenza. Il nero del testo piccolo sta al cento per cento di inchiostro nero, senza gli altri tre: un nero ricco su un corpo piccolo rischia di sporcarsi e di perdere definizione.',
          'I neri ricchi servono per i grandi pieni, dove la densità conta. La somma degli inchiostri va tenuta sotto il limite dichiarato dalla stampa, spesso intorno al trecento per cento. Le immagini vanno convertite in CMYK con il profilo giusto e poi controllate: una foto convertita male perde saturazione e diventa spenta.',
          'Il PDF di stampa è un formato, non una garanzia: va esportato con i caratteri incorporati, i livelli appiattiti, le immagini alla risoluzione giusta e l’abbondanza inclusa. Un PDF «leggero» o «per il web» non è un file di stampa, anche se si apre bene sullo schermo.',
          'Un numero che evita le ristampe: la copertura totale d’inchiostro, cioè la somma delle quattro percentuali in un punto, non dovrebbe superare il 300-320% su carta patinata e il 260-280% su carta non patinata, altrimenti il foglio si imbarca e asciuga male. Un nero ricco costruito con 60/40/40/100 sta nel limite; un nero fatto con quattro pieni al 100% lo sfonda, stampa sporco e, sulle macchine più vecchie, non asciuga mai.',
          'Un dettaglio che causa ristampe: le immagini in RGB inserite in un file in quadricromia. Il programma le converte, ma con criteri che non conosci; il risultato può essere più spento o più contrastato del previsto. La conversione va fatta prima, con il profilo giusto, e verificata a schermo con la simulazione della carta attiva.'
        ],
        domanda: 'Apri il tuo file e controlla il colore del testo più piccolo: è nero pieno o nero ricco? Se è ricco, che cosa rischia in stampa su un corpo da dieci punti?'
      },
      {
        occhiello: 'Prova',
        titolo: 'La prova di lettura',
        paragrafi: [
          'La prova di lettura si fa uscendo dalla stanza. Si stampa il manifesto in scala reale, oppure lo si proietta a distanza equivalente, e lo si guarda dal punto in cui sarà visto: dal marciapiede opposto, dall’ingresso della scuola, dalla fermata dell’autobus. Si misura la distanza a passi e si annotano l’ora e la luce.',
          'Si cronometra: quanto tempo serve per leggere la prima riga, per capire che cosa si offre, per trovare come contattare. Se serve più di qualche secondo, il manifesto non è finito. La prova va ripetuta con poca luce, perché la sera è metà della vita di un manifesto.',
          'Poi si chiede a qualcuno che passa: che cosa hai letto? La risposta onesta è la verifica più utile, e va scritta così com’è nella relazione, anche quando è imbarazzante. «Ho letto il numero, non il nome» dice esattamente dove il progetto va corretto.',
          'La prova di lettura ha un valore anche quando il risultato è deludente: è il materiale più utile per la relazione di autovalutazione, perché dimostra che il progetto è stato giudicato da qualcuno che non lo conosceva. Scrivere «la prova non è stata fatta» è meno convincente che scrivere «la prova è stata fatta e ha rivelato che il numero era troppo piccolo».'
        ],
        domanda: 'Progetta la tua prova di lettura: dove andrai, a quanti passi ti metterai, che cosa cronometrerai e a chi chiederai che cosa ha letto.'
      },
      {
        occhiello: 'Consegna',
        titolo: 'Consegnare il file',
        paragrafi: [
          'La consegna ha una sua disciplina. Il file si nomina in modo riconoscibile, con il nome del progetto, il formato e la versione, senza date confuse e senza «definitivo_definitivo». Il PDF di stampa viaggia con l’abbondanza, i crocini se richiesti, i colori dichiarati e le immagini in CMYK.',
          'Accanto al PDF si consegna un’anteprima leggibile, un JPG a bassa risoluzione, e una scheda di due righe: formato, abbondanza, profilo colore, carta suggerita. La scheda non è burocrazia: evita che il tipografo interpreti, e le interpretazioni costano ristampe.',
          'Infine la prova di stampa: se il budget lo consente si stampa un provino o si chiede una prova colore. Se non è possibile, si dichiara che la prova non c’è stata. La differenza tra un lavoro professionale e uno improvvisato, in questa fase, sta quasi tutta nella chiarezza della consegna.',
          'Un elenco di controllo, alla fine, evita quasi tutti i problemi: formato e abbondanza, profilo colore, immagini in quadricromia e alla risoluzione giusta, caratteri incorporati, livelli appiattiti, nero del testo impostato, testo dentro l’area di sicurezza, nessun elemento fuori dal formato. Sono nove voci e si spuntano in tre minuti. Le ristampe nascono quasi sempre da una di queste nove.'
        ],
        domanda: 'Prepara la scheda di consegna del tuo manifesto: quattro righe, nel formato che useresti davvero. Che cosa manca, oggi, per poterla compilare?'
      }
    ],
    chiusura: {
      titolo: 'Le misure del file, prima di esportare',
      paragrafi: [
        'Il manifesto si gioca su poche misure. Scrivile prima di esportare: sono le stesse che il tipografo controllerà, e le stesse che la verifica dell’unità chiederà di documentare.'
      ],
      numerato: true,
      elenco: [
        '<strong>Formato finito e abbondanza,</strong> con il formato del documento in millimetri.',
        '<strong>Area di sicurezza:</strong> quanti millimetri dal taglio, e che cosa ci sta dentro.',
        '<strong>Colore:</strong> profilo, nero del testo, limite di inchiostro totale.',
        '<strong>La prova:</strong> distanza, luce, tempo di lettura, chi ha risposto alla domanda.'
      ]
    }
  });
})();
