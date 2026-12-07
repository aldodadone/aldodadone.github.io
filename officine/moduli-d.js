/* ==========================================================================
   OFFICINE ASVA · moduli di studio, unità 7 e 8
   ========================================================================== */
(function () {
  'use strict';

  /* ---------------------------------------------------------------- unità 7 */
  Moduli.registra(7, {
    titolo: 'Dal manifesto al social: ricomporre, non ridurre',
    lead: 'Un sistema visivo non è una locandina: è l’insieme delle regole che permettono di ricomporla in altri formati. Il post 4:5, la storia 9:16 e la copertina dell’evento non sono ritagli: sono lo stesso festival, ricomposto con ciò che resta quando il formato cambia.',
    dati: ['6 sezioni', 'circa 22 minuti di lettura', 'uno schema di formati, due esempi impaginati'],
    sezioni: [
      {
        occhiello: 'Principio',
        titolo: 'Sistema, non riduzione',
        paragrafi: [
          'Ridurre un manifesto significa prendere il file e rimpicciolirlo. Il risultato è un manifesto piccolo, con il testo che diventa illeggibile e la gerarchia che si appiattisce. Ricomporre significa invece rifare il lavoro dentro un formato nuovo, usando gli stessi elementi: caratteri, colori, posizione dei blocchi, tono delle immagini.',
          'Un sistema visivo si riconosce da tre cose: il colore di fondo, la voce tipografica, un elemento grafico ricorrente. Se metti i formati uno accanto all’altro e si capisce che sono dello stesso festival senza leggere il nome, il sistema regge. Se per capirlo ti serve il logo, il sistema non esiste: c’è soltanto un’immagine ripetuta.',
          'Il lavoro sul sistema comincia dalla locandina, ma non finisce lì: ogni formato aggiunge una regola, per esempio dove sta il titolo, quanto spazio resta per la data, che cosa si può togliere. Queste regole vanno scritte, altrimenti la quarta applicazione sarà diversa dalle prime tre e nessuno saprà dire perché.',
          'Scrivere le regole non è un esercizio formale. Una regola utile è una frase che si può applicare senza discutere: «il titolo parte sempre dal margine superiore, a due centimetri», «la data sta sempre in basso a destra, mai al centro», «il fondo è sempre notte, l’accento è sempre senape». Con tre o quattro regole di questo tipo chiunque può comporre il quarto formato e restare dentro il sistema.',
          'Un sistema scritto ha anche un effetto sul committente: rende discutibile una scelta senza discutere il gusto. «La data va in basso a destra» è una regola, e le regole si cambiano con un argomento; «mi piace di più al centro» è un’opinione, e le opinioni si affrontano a colpi di riunioni. La differenza, in un progetto lungo, è quasi tutta lì.'
        ],
        domanda: 'Prendi un progetto che hai già fatto in un solo formato: quali tre elementi potrebbero diventare la costante di un sistema? Scegli quelli che si riconoscono anche in una miniatura.'
      },
      {
        occhiello: 'Formati',
        titolo: 'Tre formati, tre grammatiche',
        paragrafi: [
          'Il post 4:5 si guarda in un feed, tra altre immagini, a pochi centimetri di distanza. Il formato verticale lascia spazio a un titolo grande e a poche righe, ma il contenuto deve funzionare anche in miniatura, perché nel feed l’immagine arriva piccola e la maggior parte delle persone non la apre.',
          'La storia 9:16 occupa lo schermo intero ed è un formato maleducato: i bordi superiore e inferiore sono coperti dall’interfaccia, e la parte centrale è quella che si vede. Le aree di sicurezza qui non sono un dettaglio: il titolo che finisce in alto sparisce sotto l’orologio, la data in basso sparisce sotto il campo di risposta.',
          'La copertina dell’evento è quasi orizzontale e viene guardata dentro una lista: deve dire il nome, la data e il luogo in una riga ciascuno. È il formato più vicino a un’intestazione e il meno adatto a un’immagine forte: se l’immagine c’è, deve stare dietro, non davanti alle informazioni.',
          'Le misure aiutano a non sbagliare: il post 4:5 è 1080 × 1350, il quadrato 1080 × 1080, la storia 1080 × 1920. Sono misure pensate per il telefono e vanno guardate alla dimensione vera: un 1080 × 1920 ridotto al trenta per cento sul monitor dà un’idea completamente sbagliata di come apparirà in mano a chi lo guarda.',
          'Le piattaforme, poi, ricomprimono: un file perfetto può essere caricato e restituito con meno dettaglio, e i bordi netti sono la prima cosa che soffre. Per questo conviene controllare i formati nella versione pubblicata, non soltanto nel file di progetto: la differenza tra un’anteprima e il post reale è spesso la differenza tra un progetto che si legge e uno che sembra sfocato.'
        ],
        figura: {
          svg: '<svg viewBox="0 0 680 330" role="img" aria-label="Tre formati social con le aree di sicurezza: post 4:5, quadrato e storia 9:16."><rect width="680" height="330" rx="18" fill="#332A47"/><g><rect x="60" y="52" width="150" height="188" fill="#1F1830"/><rect x="72" y="64" width="126" height="164" fill="none" stroke="#17A398" stroke-dasharray="5 4"/><rect x="84" y="86" width="86" height="16" fill="#FBF6EC" opacity=".9"/><rect x="84" y="112" width="102" height="9" fill="#FBF6EC" opacity=".5"/><rect x="84" y="128" width="94" height="9" fill="#FBF6EC" opacity=".5"/><rect x="84" y="190" width="70" height="14" fill="#F3B33D"/><text x="60" y="38" fill="#FBF6EC" font-size="13" font-family="Nunito, sans-serif">post 4:5</text><text x="60" y="266" fill="#CDC3DB" font-size="12" font-family="Nunito, sans-serif">1080 × 1350 px</text></g><g><rect x="264" y="52" width="150" height="150" fill="#1F1830"/><rect x="276" y="64" width="126" height="126" fill="none" stroke="#17A398" stroke-dasharray="5 4"/><rect x="288" y="86" width="86" height="16" fill="#FBF6EC" opacity=".9"/><rect x="288" y="112" width="102" height="9" fill="#FBF6EC" opacity=".5"/><rect x="288" y="152" width="70" height="14" fill="#F3B33D"/><text x="264" y="38" fill="#FBF6EC" font-size="13" font-family="Nunito, sans-serif">quadrato 1:1</text><text x="264" y="228" fill="#CDC3DB" font-size="12" font-family="Nunito, sans-serif">1080 × 1080 px</text></g><g><rect x="468" y="30" width="118" height="212" fill="#1F1830"/><rect x="480" y="42" width="94" height="188" fill="none" stroke="#17A398" stroke-dasharray="5 4"/><rect x="488" y="66" width="66" height="14" fill="#FBF6EC" opacity=".9"/><rect x="488" y="88" width="78" height="8" fill="#FBF6EC" opacity=".5"/><rect x="488" y="176" width="58" height="12" fill="#F3B33D"/><text x="468" y="16" fill="#FBF6EC" font-size="13" font-family="Nunito, sans-serif">storia 9:16</text><text x="452" y="266" fill="#CDC3DB" font-size="12" font-family="Nunito, sans-serif">1080 × 1920 px</text></g><g fill="#CDC3DB" font-size="12.5" font-family="Nunito, sans-serif"><text x="60" y="300">l’area in acqua resta visibile: fuori, l’interfaccia copre.</text></g></svg>',
          didascalia: 'Le tre aree in acqua sono le zone che l’interfaccia non copre. Nella storia l’area utile è molto più stretta di quanto sembri guardando il file sul monitor: tutto ciò che sta in alto e in basso è a rischio.'
        },
        domanda: 'Ritaglia a mente il tuo progetto nei tre formati: che cosa resta visibile nella storia, dove l’interfaccia copre, e che cosa dovrà essere spostato?'
      },
      {
        occhiello: 'Adattamento',
        titolo: 'Il testo si riscrive, non si taglia',
        paragrafi: [
          'Il testo non si trasporta, si riscrive. La locandina dice «Quattro incontri sul lavoro, dal 4 al 7 marzo, biblioteca di quartiere, ingresso libero»; il post 4:5 può permettersi due righe, la storia una riga e un invito, la copertina dell’evento il nome e la data. Le informazioni sono le stesse, le frasi no.',
          'Riscrivere non significa tagliare a metà. Significa decidere che cosa è indispensabile in quel formato e che cosa può stare nella descrizione, nel testo del post o nel link. Un formato piccolo che contiene tutte le informazioni è un formato illeggibile: la selezione è parte del progetto, non una resa.',
          'Anche la gerarchia si adatta. Nella locandina il titolo comanda; nella storia può comandare la data, perché chi guarda ha già visto il titolo altrove. Il sistema tiene insieme gli elementi, non le priorità: le priorità si decidono sul contesto d’uso, e cambiano con il formato.',
          'Attenzione a non deformare: allargare o stringere un’immagine per farla entrare nel formato è un intervento che si vede subito, e che nessun testo giustifica. Se l’immagine non entra si ricompone; se il soggetto non entra si cambia immagine. La proporzione è parte del contenuto, non un dettaglio tecnico.',
          'Un conto pratico: nella locandina il titolo ha quaranta caratteri e li regge; nel post 4:5, alla larghezza del feed, ne stanno ventisei su due righe; nella storia diciotto, perché la colonna è stretta e l’occhio guarda in fretta. Non è un limite tecnico da aggirare rimpicciolendo il carattere: è il formato che chiede un altro testo, più corto o meglio spezzato.',
          'Anche la quantità di testo cambia il formato: una storia con tre righe si legge, una con otto no, perché il pollice copre la parte bassa e l’occhio non torna indietro. Meglio una frase sola, scritta bene, che un paragrafo ridotto a caratteri minuscoli per farlo entrare.'
        ],
        esempio: {
          titolo: 'La locandina ridotta e la storia riscritta',
          html: '<div class="o-es"><div class="o-es--due" style="display:grid;grid-template-columns:1fr 1fr;gap:14px;align-items:start"><div style="display:grid;gap:8px;justify-items:center"><p class="o-es__targhetta" style="margin:0">Ridotta · tutte le parole</p><div class="o-es__foglio" style="aspect-ratio:9/16;width:100%;max-width:150px;padding:11%;display:grid;align-content:space-between"><p style="margin:0;font:800 9px/1.2 var(--testi);color:#1F1830">Sportello giovani</p><p style="margin:0;font:400 6px/1.5 var(--testi);color:#2B2240">Ascolto gratuito per ragazze e ragazzi dai 16 ai 25 anni, nel quartiere.</p><p style="margin:0;font:400 6px/1.5 var(--testi);color:#2B2240">Su appuntamento, martedì e giovedì dalle 15 alle 19.</p><p style="margin:0;font:800 6px/1.5 var(--testi);letter-spacing:.08em;text-transform:uppercase;color:#B83F1C">Via dei Mille 4 · piano terra</p></div></div><div style="display:grid;gap:8px;justify-items:center"><p class="o-es__targhetta" style="margin:0">Riscritta · quello che serve</p><div class="o-es__foglio" style="aspect-ratio:9/16;width:100%;max-width:150px;padding:11%;display:grid;align-content:space-between"><p style="margin:0;font:800 13px/1.1 var(--testi);color:#1F1830">Ascolto<br>gratuito</p><p style="margin:0;font:400 7px/1.5 var(--testi);color:#2B2240">Per ragazze e ragazzi dai 16 ai 25 anni.</p><p style="margin:0;font:800 7px/1.5 var(--testi);letter-spacing:.08em;text-transform:uppercase;color:#B83F1C">Martedì e giovedì · 15–19</p></div></div></div><p class="o-es__nota">A sinistra le stesse parole della locandina, rimpicciolite: sul telefono diventano una trama grigia. A destra un messaggio solo, grande, e una riga che dice dove andare. Il formato verticale chiede meno testo, non testo più piccolo.</p></div>',
          didascalia: 'Riscrivere non significa tradire il progetto: significa scegliere, per ogni formato, la frase che quel formato riesce a portare.'
        },
        domanda: 'Scrivi la stessa informazione per i tre formati: una frase per il post, una riga per la storia, un titolo per la copertina. Che cosa hai dovuto togliere e dove potrebbe stare?'
      },
      {
        occhiello: 'Identità',
        titolo: 'La costante che tiene insieme',
        paragrafi: [
          'La costante che tiene insieme i formati è quasi sempre una cosa sola, ripetuta con disciplina: un colore di fondo, una striscia, un trattamento tipografico. Non serve un logo in ogni angolo; serve che l’occhio, passando da un formato all’altro, ritrovi lo stesso segno.',
          'Nel festival «Voci» la costante può essere il fondo notte con il titolo in senape: è sufficiente ed è riconoscibile anche in miniatura. Se invece la costante è un’immagine, va verificata nel ritaglio più stretto, perché è lì che si rompe: un dettaglio che funziona in orizzontale può diventare irriconoscibile in verticale.',
          'La costanza vale anche per le proporzioni. Se nella locandina il titolo occupa il quaranta per cento dell’altezza, nel post non può occuparne il dieci: il rapporto tra gli elementi è parte del sistema, non un dettaglio di impaginazione. È questo che rende un sistema un sistema e non una raccolta di file.',
          'La costante va verificata anche nei colori: se il fondo notte sul post diventa un viola più chiaro per «stare meglio nel feed», il sistema si è già rotto. Le differenze di resa tra schermi esistono, e sono un motivo in più per tenere i valori fissi e controllarli, invece di correggerli a occhio su ogni dispositivo.',
          'I sistemi di identità visiva, quelli che reggono cento supporti diversi, nascono negli anni Sessanta: le Olimpiadi di Monaco del 1972, con il programma di Otl Aicher, sono il caso di scuola — un alfabeto di segni, colori e griglie che funziona su un poster, su un biglietto e su una segnaletica senza essere ridisegnato ogni volta. Il social ha aggiunto formati, non ha cambiato il problema: un sistema si giudica da quanto resta riconoscibile quando cambia la cornice.',
          'Una costante tipografica regge bene i cambi di formato: un titolo in Fredoka maiuscolo resta riconoscibile anche quando cambia il colore di fondo, mentre un colore senza il carattere si confonde con il resto del feed. Se devi scegliere una sola costante da difendere, scegli quella tipografica.'
        ],
        domanda: 'Qual è la tua costante: un colore, un segno o un trattamento tipografico? Prova a descriverla in una riga che potrebbe stare in un manuale d’uso.'
      },
      {
        occhiello: 'Errori',
        titolo: 'Gli errori che si vedono subito',
        paragrafi: [
          'Gli errori si ripetono. Il primo è la locandina rimpicciolita: si riconosce dal testo che sembra una didascalia e dal margine che si assottiglia fino a sparire. Il secondo è il testo tagliato dalla storia: la riga più importante finisce sotto l’interfaccia e nessuno la legge.',
          'Il terzo è la leggibilità a quattro pollici: un progetto pensato su un monitor da ventisette pollici che, sul telefono, chiede lo zoom. Il quarto è il file sbagliato: un’immagine da tre megabyte caricata come storia, che il telefono dell’utente non scarica in tempo e che la piattaforma ricomprime fino a rovinarla.',
          'C’è poi un errore di sistema: cambiare carattere o colore da un formato all’altro perché «in verticale non funzionava». Se il sistema non regge il formato, il problema è nel sistema, non nel formato. Cambiare gli elementi a ogni applicazione produce quattro progetti che si somigliano per caso, e nessuno di loro è il progetto.',
          'C’è un errore che riguarda il tempo: pubblicare i formati in momenti diversi, senza averli guardati insieme. La serie si giudica affiancata, e affiancata va rivista prima di pubblicare. Se i tre pezzi sono stati approvati separatamente, la probabilità che siano diversi tra loro è alta, e il sistema si scopre soltanto dopo la pubblicazione.',
          'C’è infine un errore di prospettiva: progettare i formati social pensando al monitor del computer, dove tutto sta comodo, e non al pollice che scorre. Sul telefono il contenuto utile è più in alto di quanto sembri, l’attenzione dura meno e il testo piccolo non viene letto affatto. Il modo più semplice per non sbagliare è lavorare sul telefono, con il file aperto a dimensione reale: le decisioni cambiano da sole.',
          'La verifica finale si fa in dieci minuti e ha un ordine: prima il formato più piccolo, poi quello più grande, poi la serie. Chi comincia dal formato grande si abitua a un lusso di spazio che sul telefono non esiste, e prende decisioni che dopo deve disfare.'
        ],
        domanda: 'Quale di questi errori rischi di commettere per primo? Scrivi la contromisura concreta: per esempio «prima di esportare la storia, controllo l’altezza dell’area coperta».'
      },
      {
        occhiello: 'Verifica',
        esempio: {
          titolo: 'Dove finisce il testo in una storia',
          html: '<div class="o-es"><div class="o-es--due"><div style="display:grid;gap:8px;justify-items:start"><p class="o-es__targhetta" style="margin:0">9:16 · area sicura</p><div style="position:relative;width:168px;height:298px;border-radius:10px;background:linear-gradient(160deg,#332A47,#1F1830);overflow:hidden"><div style="position:absolute;inset:0;border:1px dashed rgba(251,246,236,.45)"></div><div style="position:absolute;left:0;right:0;top:0;height:14%;background:rgba(251,246,236,.10)"></div><div style="position:absolute;left:0;right:0;bottom:0;height:20%;background:rgba(251,246,236,.10)"></div><div style="position:absolute;left:10%;right:10%;top:26%;display:grid;gap:7px"><div style="height:8px;border-radius:2px;background:rgba(251,246,236,.92)"></div><div style="height:8px;width:78%;border-radius:2px;background:rgba(251,246,236,.92)"></div><div style="height:5px;width:88%;border-radius:2px;background:rgba(251,246,236,.40)"></div></div></div></div><div style="display:grid;gap:10px;align-content:start"><p style="margin:0;font:400 12.5px/1.55 var(--testi);color:#F1E9DB">Le due bande chiare sono le zone che l’interfaccia copre: in alto il nome dell’account, in basso il campo della risposta. Il tratteggio è il confine dell’area sicura.</p><p style="margin:0;font:400 12.5px/1.55 var(--testi);color:#F1E9DB">Su 1080 × 1920 pixel, l’area sicura comoda sta tra i 250 e i 320 pixel dal bordo inferiore e un centinaio da quello superiore. Tutto ciò che sta fuori si perde, e non sempre nello stesso modo: dipende dal telefono di chi guarda.</p><p style="margin:0;font:400 12.5px/1.55 var(--testi);color:#F1E9DB">Per questo la prova si fa con il formato aperto su un telefono vero, non con l’anteprima dell’editor, che mostra la storia sempre intera e sempre al centro.</p></div></div><p class="o-es__nota">Un titolo che finisce sotto il campo della risposta non è un dettaglio: è un titolo che metà del pubblico non legge, e nessuno ti dirà che l’ha perso.</p></div>',
          didascalia: 'L’area sicura non è un margine estetico: è lo spazio che l’interfaccia non copre. Si disegna nel file, con le guide, prima di comporre.'
        },
        titolo: 'Provare sul telefono',
        paragrafi: [
          'La verifica si fa sul telefono, alla dimensione vera, con il pollice sopra lo schermo. Si guarda il post nel feed, la storia a schermo intero, la copertina nella lista degli eventi. Ogni prova ha la sua domanda: si legge senza zoom? il titolo si vede in miniatura? la data sta sopra l’interfaccia?',
          'Poi si mettono i tre formati uno accanto all’altro, su un foglio o in una griglia: si vede che sono della stessa famiglia? Se sì, il sistema funziona; se serve leggere il nome per capirlo, manca la costante o manca la disciplina nel ripeterla.',
          'Infine si prova la serie: pubblicare tre post di seguito e guardarli come li vedrebbe chi scorre. La ripetizione è il test più onesto, perché è esattamente ciò che accade nel feed: il sistema o si riconosce in mezzo al rumore, o non esiste.'
        ],
        domanda: 'Che cosa guarderai per primo quando aprirai il progetto sul telefono? Scrivi tre controlli in ordine di importanza, e per ciascuno il difetto che stai cercando.'
      }
    ],
    chiusura: {
      titolo: 'Le regole del sistema, in quattro righe',
      paragrafi: [
        'Prima di ricomporre i formati, scrivi le regole. Sono le stesse che ti serviranno nella relazione, quando dovrai spiegare perché il festival si riconosce anche senza il nome.'
      ],
      numerato: true,
      elenco: [
        '<strong>La costante:</strong> l’elemento che si ripete in tutti i formati e che cosa lo rende riconoscibile in miniatura.',
        '<strong>Le priorità per formato:</strong> che cosa comanda nel post, nella storia, nella copertina, e perché cambia.',
        '<strong>Le aree di sicurezza:</strong> quanto margine lascia ogni formato e dove l’interfaccia copre.',
        '<strong>La prova:</strong> come guarderai i tre formati affiancati e che cosa considererai un fallimento.'
      ]
    }
  });

  /* ---------------------------------------------------------------- unità 8 */
  Moduli.registra(8, {
    titolo: 'La campagna: ricostruire il processo',
    lead: 'L’ultima unità non chiede un poster: chiede di raccontare come ci sei arrivato. Sei tavole, un problema dichiarato, una ricerca, un concept, un sistema, le applicazioni e una verifica con criteri stabiliti prima. Il portfolio si giudica dalla solidità del percorso, non dalla bravura dell’immagine finale.',
    dati: ['6 sezioni', 'circa 24 minuti di lettura', 'uno schema del processo, tre esempi impaginati'],
    sezioni: [
      {
        occhiello: 'Metodo',
        titolo: 'Il processo è il contenuto',
        paragrafi: [
          'Una campagna non è un manifesto più grande: è un insieme di decisioni che tengono insieme più applicazioni. Per questo l’ultima unità chiede di ricostruire il processo, non di produrre un’immagine: sei tavole che mostrano da dove sei partito, che cosa hai scoperto, quale idea hai scelto, come l’hai tradotta in un sistema, dove l’hai applicata e come hai verificato che funzionasse.',
          'Il processo non è una sequenza rigida. Capita di tornare indietro: la ricerca cambia il concept, un’applicazione rivela che il sistema non regge. Quello che conta è che il percorso sia ricostruibile: chi guarda le tavole deve poter seguire il filo, anche quando il filo ha fatto un giro.',
          'Il committente lo scegli tu, e la scelta è già parte del lavoro: un ente, un’associazione, un progetto che ti interessa, sui temi del sito. La condizione è che ci sia un problema reale da risolvere, non soltanto uno spazio da riempire con una grafica.',
          'La differenza tra un esercizio e un progetto sta nella conseguenza: un progetto ha qualcuno che lo userà, un luogo in cui vivrà, una persona che potrebbe non capirlo. Scegliere un committente reale, anche piccolo, rende il lavoro più difficile e più vero: le decisioni hanno un costo, e il portfolio lo mostra.'
        ],
        figura: {
          svg: '<svg viewBox="0 0 680 250" role="img" aria-label="Il processo in sei passaggi, dal contesto alla verifica, con un ritorno possibile verso il concept."><rect width="680" height="250" rx="18" fill="#332A47"/><g font-family="Nunito, sans-serif"><g><rect x="26" y="62" width="92" height="72" rx="12" fill="#3D3356"/><text x="40" y="90" fill="#F3B33D" font-size="15" font-weight="700">01</text><text x="40" y="112" fill="#FBF6EC" font-size="12.5">Contesto</text></g><g><rect x="132" y="62" width="92" height="72" rx="12" fill="#3D3356"/><text x="146" y="90" fill="#F3B33D" font-size="15" font-weight="700">02</text><text x="146" y="112" fill="#FBF6EC" font-size="12.5">Problema</text></g><g><rect x="238" y="62" width="92" height="72" rx="12" fill="#3D3356"/><text x="252" y="90" fill="#F3B33D" font-size="15" font-weight="700">03</text><text x="252" y="112" fill="#FBF6EC" font-size="12.5">Ricerca</text></g><g><rect x="344" y="62" width="92" height="72" rx="12" fill="#3D3356"/><text x="358" y="90" fill="#F3B33D" font-size="15" font-weight="700">04</text><text x="358" y="112" fill="#FBF6EC" font-size="12.5">Concept</text></g><g><rect x="450" y="62" width="92" height="72" rx="12" fill="#3D3356"/><text x="464" y="90" fill="#F3B33D" font-size="15" font-weight="700">05</text><text x="464" y="112" fill="#FBF6EC" font-size="12.5">Sistema</text></g><g><rect x="556" y="62" width="92" height="72" rx="12" fill="#17A398"/><text x="570" y="90" fill="#1F1830" font-size="15" font-weight="700">06</text><text x="570" y="112" fill="#1F1830" font-size="12.5">Verifica</text></g><g stroke="#CDC3DB" stroke-width="1.4" opacity=".7"><line x1="118" y1="98" x2="132" y2="98"/><line x1="224" y1="98" x2="238" y2="98"/><line x1="330" y1="98" x2="344" y2="98"/><line x1="436" y1="98" x2="450" y2="98"/><line x1="542" y1="98" x2="556" y2="98"/></g><path d="M602 146c0 34-40 40-84 40H390c-40 0-62-8-62-36" fill="none" stroke="#E4572E" stroke-width="1.6" stroke-dasharray="6 5"/><text x="300" y="204" fill="#E4572E" font-size="12" text-anchor="middle">la verifica può rimandare al concept</text><text x="26" y="230" fill="#CDC3DB" font-size="12">Sei tavole seguono questo ordine: chi guarda deve poter ricostruire il filo.</text></g></svg>',
          didascalia: 'Le sei fasi non sono una scaletta da spuntare: sono le domande a cui le tavole devono rispondere. Il ritorno indietro non è un errore, è la parte del processo che dimostra che il lavoro è stato giudicato mentre si faceva.'
        },
        domanda: 'Racconta in tre righe il progetto che vorresti fare: chi è il committente, quale problema ha, che cosa vorresti cambiare. Se non riesci a stare in tre righe, il progetto è ancora troppo grande.'
      },
      {
        occhiello: 'Tavole 1 e 2',
        titolo: 'Contesto e problema',
        paragrafi: [
          'La prima tavola è il contesto: chi è il committente, che cosa fa, a chi parla, in quale situazione. Non è un riassunto della storia dell’associazione: è la descrizione del punto in cui il progetto interviene. Una tavola di contesto utile si legge in trenta secondi e dice perché quel lavoro serviva.',
          'La seconda tavola è il problema, e va scritto in una frase. «Le persone dai 18 ai 25 anni non sanno che lo sportello esiste» è un problema; «migliorare la comunicazione» non lo è. Il problema deve essere verificabile: se non si può dire che cosa significherebbe risolverlo, non è un problema, è un’intenzione.',
          'Dal problema discendono i vincoli: il budget, i formati, i tempi, i materiali già approvati, le parole che l’ente usa e quelle che non vuole usare. I vincoli non sono ostacoli da nascondere: sono la parte del progetto che dimostra che hai lavorato dentro una situazione reale, e non dentro un esercizio.',
          'Un modo per rendere il problema verificabile è chiedersi che cosa si potrebbe misurare: quante persone chiamano, quante si presentano, quante sanno che il servizio esiste. Non serve un’indagine statistica: basta dichiarare che cosa cambierebbe e come lo si vedrebbe. Senza questa frase la verifica finale non ha nulla da verificare.',
          'La ricerca si dimensiona, e i numeri aiutano a non dispersi: tre o quattro fonti citabili, cinque conversazioni con persone del pubblico giusto, una decina di progetti simili guardati per capire che cosa è già stato fatto. Pochi materiali, scelti, non una bibliografia. Una ricerca che non ha escluso niente non ha ancora deciso che cosa stava cercando.',
          'L’errore più frequente nella tavola del problema è la frase generica: «il pubblico non conosce l’associazione». Non è verificabile e non dice che cosa fare. Una formulazione utile contiene un soggetto, un comportamento osservabile e una conseguenza: «i ragazzi tra i 16 e i 25 anni del quartiere non sanno che lo sportello è gratuito, e per questo non entrano». Da lì discendono le scelte, compreso il formato: se il problema è la conoscenza, serve un manifesto in strada; se è la fiducia, serve altro.',
          'Il problema, una volta scritto, va tenuto davanti per tutto il progetto: è il criterio con cui si scarta un’idea bella ma inutile. Quando un concept piace a tutti e non risolve il problema, di solito è perché il problema era scritto in modo generico. Rileggerlo ogni volta che si prende una decisione è noioso, e funziona.'
        ],
        domanda: 'Scrivi il problema del tuo progetto in una frase sola, con un soggetto e un verbo. Poi scrivi come sapresti che è risolto: che cosa dovrebbe cambiare, e dove lo vedresti?'
      },
      {
        occhiello: 'Tavole 3 e 4',
        esempio: {
          titolo: 'La tavola di ricerca: quattro caselle',
          html: '<div class="o-es"><div class="o-es__foglio" style="padding:18px;display:grid;gap:10px"><div style="display:grid;grid-template-columns:1fr 1fr;gap:10px"><div style="border:1px solid #E4D8C6;border-radius:6px;padding:10px;display:grid;gap:6px;align-content:start"><p class="o-es__targhetta" style="margin:0">Fonti</p><div style="height:5px;border-radius:2px;background:rgba(43,34,64,.22)"></div><div style="height:5px;width:82%;border-radius:2px;background:rgba(43,34,64,.22)"></div><div style="height:5px;width:64%;border-radius:2px;background:rgba(43,34,64,.22)"></div></div><div style="border:1px solid #E4D8C6;border-radius:6px;padding:10px;display:grid;gap:6px;align-content:start"><p class="o-es__targhetta" style="margin:0">Osservazioni</p><div style="height:5px;border-radius:2px;background:rgba(43,34,64,.22)"></div><div style="height:5px;width:74%;border-radius:2px;background:rgba(43,34,64,.22)"></div><div style="height:5px;width:58%;border-radius:2px;background:rgba(43,34,64,.22)"></div></div><div style="border:1px solid #E4D8C6;border-radius:6px;padding:10px;display:grid;gap:6px;align-content:start"><p class="o-es__targhetta" style="margin:0">Tentativi scartati</p><div style="height:5px;border-radius:2px;background:rgba(184,63,28,.30)"></div><div style="height:5px;width:80%;border-radius:2px;background:rgba(184,63,28,.30)"></div><div style="height:5px;width:52%;border-radius:2px;background:rgba(184,63,28,.30)"></div></div><div style="border:1px solid rgba(23,163,152,.45);border-radius:6px;padding:10px;display:grid;gap:6px;align-content:start;background:rgba(23,163,152,.06)"><p class="o-es__targhetta" style="margin:0;color:#17A398;opacity:1">Concept</p><div style="height:5px;border-radius:2px;background:rgba(43,34,64,.28)"></div><div style="height:5px;width:70%;border-radius:2px;background:rgba(43,34,64,.28)"></div></div></div></div><p class="o-es__nota">Quattro caselle, una gerarchia: prima che cosa hai guardato, poi che cosa hai visto, poi che cosa hai buttato, infine la frase che tiene tutto. Se la casella dei tentativi scartati è vuota, la ricerca non è finita.</p></div>',
          didascalia: 'Una tavola di ricerca si giudica dalla terza casella. I tentativi andati male dicono che cosa hai capito; senza, resta un elenco di cose viste.'
        },
        titolo: 'Ricerca e concept',
        paragrafi: [
          'La ricerca non è un elenco di link. È quello che hai guardato per capire: le persone, i luoghi, i materiali già prodotti, i progetti simili fatti da altri. Bastano poche cose scelte bene: tre interviste brevi, una passeggiata nel quartiere, una raccolta di manifesti concorrenti. La quantità non sostituisce la scelta.',
          'Dal materiale raccolto si estrae il concept: una frase che tiene insieme il problema e l’idea. «Non sei solo, ma non lo sai» è un concept; «comunicazione empatica e inclusiva» è una categoria. Il concept deve poter essere detto in una riga e deve poter essere sbagliato: se nessuno può contestarlo, non dice niente.',
          'Il concept si traduce in una scelta visiva: un’immagine, un gesto tipografico, un colore. È il passaggio in cui molti progetti si perdono, perché la scelta visiva viene fatta per gusto e poi si cerca una spiegazione. L’ordine giusto è il contrario: prima la ragione, poi la forma che la rende visibile.',
          'La ricerca si documenta con poco: due pagine di appunti, tre fotografie, una citazione. Quello che conta non è la quantità di materiale, è la traccia del ragionamento: che cosa hai guardato, che cosa hai scartato, che cosa ti ha fatto cambiare idea. La tavola di ricerca serve a questo, non a dimostrare che hai letto molto.',
          'Una tavola di ricerca fatta bene contiene anche i tentativi andati male: il manifesto che sembrava forte e non diceva niente, la foto scartata perché fuori tema, la frase che il committente ha rifiutato. Sono le tracce che rendono credibile il resto, perché dimostrano che la scelta è stata fatta tra alternative e non per mancanza di alternative.'
        ],
        domanda: 'Qual è il concepto del tuo progetto in una riga? Se dovessi mostrarlo a una persona esterna, che cosa dovrebbe capire senza che tu dica altro?'
      },
      {
        occhiello: 'Tavole 5 e 6',
        titolo: 'Sistema, applicazioni, verifica',
        paragrafi: [
          'Il sistema visivo è l’insieme delle regole che rendono il concept applicabile: quali caratteri, quali colori, quale griglia, quale trattamento delle immagini, che cosa si può e che cosa non si può fare. Un sistema si riconosce dal fatto che permette di comporre una cosa nuova senza chiedere il permesso.',
          'Le applicazioni dimostrano che il sistema regge. Non servono dieci pezzi: tre bastano, scelti per metterlo alla prova in direzioni diverse, per esempio un manifesto, un formato social e un oggetto fisico o una pagina web. Se il sistema funziona soltanto sul manifesto, non è un sistema: è un manifesto.',
          'La verifica distingue un progetto da una cartella di immagini. I criteri si dichiarano prima, non dopo: leggibilità a una certa distanza, contrasto misurato, coerenza tra le applicazioni, rispetto dei vincoli. Poi si documenta che cosa è stato provato e con quale esito, compresi i fallimenti. Un criterio scelto dopo si adatta al risultato e non verifica niente.',
          'Un sistema visivo si scrive anche quando sembra ovvio: «titoli in Fredoka maiuscolo, testi in Nunito, fondo notte, accento senape, griglia a tre colonne, immagini sempre a tutta pagina». Con questa riga il sistema è verificabile e trasferibile. Senza, resta nella testa di chi l’ha fatto e nessuno può applicarlo senza chiedere.'
        ],
        esempio: {
          titolo: 'Tre applicazioni da un sistema, tre pezzi senza',
          html: '<div class="o-es"><p class="o-es__targhetta" style="margin:0">Un sistema, tre applicazioni</p><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px;align-items:start;max-width:420px"><div class="o-es__foglio" style="aspect-ratio:1/1.414;padding:9%;display:grid;align-content:space-between"><p style="margin:0;font:800 9.5px/1.2 var(--testi);color:#1F1830">Sportello<br>giovani</p><p style="margin:0;font:800 7px/1.4 var(--testi);letter-spacing:.08em;text-transform:uppercase;color:#B83F1C">Manifesto</p></div><div class="o-es__foglio" style="aspect-ratio:9/16;padding:9%;display:grid;align-content:space-between"><p style="margin:0;font:800 9.5px/1.2 var(--testi);color:#1F1830">Sportello<br>giovani</p><p style="margin:0;font:800 7px/1.4 var(--testi);letter-spacing:.08em;text-transform:uppercase;color:#B83F1C">Storia</p></div><div class="o-es__foglio" style="aspect-ratio:1.75/1;padding:9%;display:grid;align-content:space-between"><p style="margin:0;font:800 7px/1.2 var(--testi);color:#1F1830">Sportello giovani</p><p style="margin:0;font:800 7px/1.4 var(--testi);letter-spacing:.08em;text-transform:uppercase;color:#B83F1C">Biglietto</p></div></div><p class="o-es__targhetta" style="margin:8px 0 0">Tre pezzi, nessun sistema</p><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px;align-items:start;max-width:420px"><div class="o-es__foglio" style="aspect-ratio:1/1.414;padding:9%;display:grid;align-content:space-between;background:#FDE9C2"><p style="margin:0;font:500 9.5px/1.2 var(--titoli);color:#0E7C73">Ascolto giovani</p><p style="margin:0;font:400 7px/1.4 var(--testi);color:#2B2240">Manifesto</p></div><div class="o-es__foglio" style="aspect-ratio:9/16;padding:9%;display:grid;align-content:space-between;background:#1F1830"><p style="margin:0;font:400 9.5px/1.2 var(--testi);color:#F3B33D">Spazio ragazzi</p><p style="margin:0;font:700 7px/1.4 var(--testi);color:#FBF6EC">Post social</p></div><div class="o-es__foglio" style="aspect-ratio:1.75/1;padding:9%;display:grid;align-content:space-between;background:#D3F0EC"><p style="margin:0;font:800 8px/1.2 var(--testi);letter-spacing:.06em;text-transform:uppercase;color:#B83F1C">Giovani in ascolto</p><p style="margin:0;font:400 7px/1.4 var(--testi);color:#2B2240">Volantino</p></div></div><p class="o-es__nota">Le tre applicazioni in alto condividono carattere, colori e posizione del titolo: si riconoscono come un progetto solo, anche viste a giorni di distanza. Le tre in basso funzionano da sole ma non si somigliano: nessuno le collega, e ognuna ricomincia da capo.</p></div>',
          didascalia: 'Un sistema non è un marchio ripetuto: è un insieme di decisioni — due caratteri, tre colori, una posizione del titolo — che regge formati diversi senza perdere l’identità.'
        },
        domanda: 'Quali tre applicazioni metterebbero davvero alla prova il tuo sistema? Sceglile per difficoltà, non per comodità, e scrivi che cosa rischia di rompersi in ciascuna.'
      },
      {
        occhiello: 'Racconto',
        titolo: 'Le tavole si leggono da sole',
        paragrafi: [
          'Le tavole si leggono da sole. Chi le guarda non ha la tua voce, non ha le tue spiegazioni, non sa che cosa hai scartato. Per questo ogni tavola ha un titolo, una riga di spiegazione e il materiale che serve a capire: non un testo lungo, non una poesia, non un elenco di didascalie.',
          'L’ordine delle tavole è l’ordine del processo, e ogni tavola deve poter essere capita in trenta secondi. Se una tavola richiede una spiegazione orale, la tavola non è finita. Se un titolo dice «Concept» e sotto c’è una nuvola di parole, il concept non c’è.',
          'L’ultimo controllo è la sequenza: leggere le sei tavole di fila, come farebbe chi valuta un portfolio, e vedere se il racconto tiene. Il test è semplice: alla fine si deve poter dire che cosa hai scoperto, che cosa hai deciso e che cosa hai verificato. Se manca uno dei tre, manca una tavola.',
          'Un criterio pratico per le tavole: ognuna deve contenere almeno un elemento che non sia testo. Un documento, una fotografia, uno schizzo, un confronto prima-dopo. Le tavole fatte solo di parole si leggono come una relazione e perdono il vantaggio del formato: chi valuta un portfolio guarda prima le immagini, poi legge.'
        ],
        esempio: {
          titolo: 'La sequenza delle sei tavole',
          html: '<div class="o-es"><div class="o-es--tre" style="display:grid;gap:12px"><div class="o-es__foglio" style="padding:9%;display:grid;align-content:start;gap:6px"><span style="font:700 10px/1 var(--testi);letter-spacing:.12em;text-transform:uppercase;color:#B83F1C">Tavola 01</span><p style="margin:0;font:800 14px/1.2 var(--testi);color:#1F1830">Contesto</p><p style="margin:0;font:400 10px/1.45 var(--testi);color:#2B2240">Chi è il committente, a chi parla, in quale situazione.</p></div><div class="o-es__foglio" style="padding:9%;display:grid;align-content:start;gap:6px"><span style="font:700 10px/1 var(--testi);letter-spacing:.12em;text-transform:uppercase;color:#B83F1C">Tavola 02</span><p style="margin:0;font:800 14px/1.2 var(--testi);color:#1F1830">Problema</p><p style="margin:0;font:400 10px/1.45 var(--testi);color:#2B2240">Una frase verificabile, con i vincoli che la accompagnano.</p></div><div class="o-es__foglio" style="padding:9%;display:grid;align-content:start;gap:6px"><span style="font:700 10px/1 var(--testi);letter-spacing:.12em;text-transform:uppercase;color:#B83F1C">Tavola 03</span><p style="margin:0;font:800 14px/1.2 var(--testi);color:#1F1830">Ricerca</p><p style="margin:0;font:400 10px/1.45 var(--testi);color:#2B2240">Che cosa hai guardato, chi hai ascoltato, che cosa hai scartato.</p></div><div class="o-es__foglio" style="padding:9%;display:grid;align-content:start;gap:6px"><span style="font:700 10px/1 var(--testi);letter-spacing:.12em;text-transform:uppercase;color:#B83F1C">Tavola 04</span><p style="margin:0;font:800 14px/1.2 var(--testi);color:#1F1830">Concept</p><p style="margin:0;font:400 10px/1.45 var(--testi);color:#2B2240">Una riga, e la scelta visiva che la rende visibile.</p></div><div class="o-es__foglio" style="padding:9%;display:grid;align-content:start;gap:6px"><span style="font:700 10px/1 var(--testi);letter-spacing:.12em;text-transform:uppercase;color:#B83F1C">Tavola 05</span><p style="margin:0;font:800 14px/1.2 var(--testi);color:#1F1830">Sistema</p><p style="margin:0;font:400 10px/1.45 var(--testi);color:#2B2240">Caratteri, colori, griglia, regole; tre applicazioni affiancate.</p></div><div class="o-es__foglio" style="padding:9%;display:grid;align-content:start;gap:6px"><span style="font:700 10px/1 var(--testi);letter-spacing:.12em;text-transform:uppercase;color:#B83F1C">Tavola 06</span><p style="margin:0;font:800 14px/1.2 var(--testi);color:#1F1830">Verifica</p><p style="margin:0;font:400 10px/1.45 var(--testi);color:#2B2240">Criteri dichiarati prima, prove, esiti, cosa rifaresti.</p></div></div></div>',
          didascalia: 'Sei tavole dello stesso formato, con lo stesso margine e la stessa scala di titoli: la sequenza si legge come un racconto, non come sei file accostati. Ogni tavola risponde a una domanda, e nessuna comincia dalla soluzione.'
        },
        domanda: 'Prendi le tue sei tavole e leggile di fila, come farebbe chi non ti conosce. Che cosa manca: il problema, la decisione o la prova?'
      },
      {
        occhiello: 'Portfolio',
        titolo: 'Che cosa resta dopo la verifica',
        paragrafi: [
          'La verifica non chiude soltanto l’unità: chiude il percorso. Alla fine resta un portfolio di otto lavori, e l’ultimo è quello in cui il processo si vede meglio. È il pezzo che vale la pena mostrare, perché dimostra una cosa che un poster da solo non dimostra: che sai prendere decisioni e spiegarle.',
          'Rileggendo le otto unità si vede una progressione: la gerarchia ha insegnato a decidere le priorità, la tipografia a scegliere gli strumenti, la gabbia a costruire l’ordine, il colore a misurare, l’immagine a rinunciare, il manifesto a consegnare, i formati a ricomporre. L’ultima unità le mette insieme, e per questo la sua verifica è più severa.',
          'La domanda da tenere per ultima è quella che un committente vero farebbe: che cosa hai risolto, e come lo so? Se la risposta sta nelle tavole, senza che tu debba parlare, il percorso è finito. Se serve la tua voce, manca ancora una tavola, oppure una prova.',
          'Se il progetto ha un committente reale, la verifica più forte è la sua reazione: che cosa ha capito, che cosa ha chiesto di cambiare, che cosa non ha notato. Non è una prova di gradimento, è la prova che il progetto comunica. Un committente che chiede «e adesso dove lo metto?» ha capito il progetto meglio di uno che dice «bello».',
          'Se il committente non c’è, la verifica si fa con qualcuno che assomigli al pubblico: un conoscente che non sa nulla del progetto, una persona della fascia d’età giusta, un collega che non ha visto le tavole. Basta una conversazione di dieci minuti, con tre domande: che cosa hai capito, che cosa ti ha colpito, che cosa non ti è chiaro. Le risposte vanno scritte subito, perché dopo un’ora si ricordano in modo impreciso.'
        ],
        domanda: 'Se dovessi mostrare un solo lavoro del percorso a un committente, quale sceglieresti? Scrivi perché, e che cosa quel lavoro dimostra che gli altri non dimostrano.'
      }
    ],
    chiusura: {
      titolo: 'Prima di aprire le sei tavole',
      paragrafi: [
        'L’ultima unità si progetta scrivendo, prima ancora che disegnando. Quattro righe che valgono come indice del lavoro e come traccia della relazione finale.'
      ],
      numerato: true,
      elenco: [
        '<strong>Il committente e il problema,</strong> in due frasi: chi, e che cosa non funziona oggi.',
        '<strong>Il concept,</strong> in una riga che si possa contestare, con la scelta visiva che lo traduce.',
        '<strong>Le tre applicazioni</strong> che mettono alla prova il sistema, e che cosa rischia di rompersi in ciascuna.',
        '<strong>I criteri di verifica,</strong> scritti prima di cominciare, con il modo in cui li misurerai.'
      ]
    }
  });
})();
