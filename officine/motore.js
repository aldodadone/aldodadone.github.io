/* ==========================================================================
   OFFICINE ASVA · motore del percorso
   Contiene i dati delle otto unità e le regole: durata di ogni unità,
   condizioni di sblocco, verifica scritta, composizione dei file e del
   portfolio. Non tocca il DOM: può essere provato da solo.
   ========================================================================== */
(function (radice) {
  'use strict';

  var GIORNO = 24 * 60 * 60 * 1000;
  var PAROLE_MINIME = 300;
  var TOTALE = 8;

  var UNITA = [
    {
      n: 1,
      titolo: 'Gerarchia',
      sintesi: 'Stabilire che cosa si legge per primo, e perché.',
      giorni: 2,
      brief: 'Da: Giulia Ferraro — centro di ascolto «Ponte»\nOggetto: manifesto A3 per lo sportello giovani\n\nBuongiorno, le scrivo per un lavoro piccolo e urgente. Il centro di ascolto «Ponte», qui a Roma, apre uno sportello gratuito per ragazze e ragazzi dai 16 ai 25 anni e vuole farsi trovare dalle scuole del quartiere.\n\nServe un manifesto A3 da attaccare nelle bacheche e nelle portinerie. Lo stampiamo in bianco e nero, in copisteria, su carta riciclata 90 g: niente fotografie, niente logo, solo tipografia. Dentro devono stare tre cose — che cosa offre lo sportello, a chi si rivolge, come si prende appuntamento — e chi passa davanti deve capirle in pochi secondi.\n\nIl testo è nostro e non va cambiato; l’impaginazione è tutta sua. Consegna: PDF pronto per la stampa entro venerdì 20 marzo. Se ha bisogno di un confronto sono in sede il martedì mattina, altrimenti scriva pure qui.\n\nGrazie, Giulia Ferraro',
      criteri: [
        'Guardato due secondi, il foglio dice di che cosa si tratta senza che si legga altro.',
        'Un elemento comanda, e gli altri due stanno almeno un gradino sotto, per misura o per peso.',
        'Le distanze tra i blocchi seguono una misura sola, ricavata dal margine e non scelta a occhio.',
        'Stampato in bianco e nero, il testo si legge a un metro e a tre, e non perde niente in scala di grigi.',
        'Il file è un A3 in scala 1:1, con 3 mm di abbondanza e nessun testo oltre i 5 mm dal taglio.',
        'Tolto un elemento qualsiasi, il foglio peggiora: nessuno è decorazione.',
        'La gerarchia resta la stessa anche riducendo il foglio alla metà, come in una fotocopia.'
      ],
      nota: 'Tre testi su un A3. La difficoltà sta nel decidere quale il lettore incontra per ultimo.'
    },
    {
      n: 2,
      titolo: 'Tipografia',
      sintesi: 'Scegliere i caratteri, ordinarli, dosare corpo e interlinea.',
      giorni: 2,
      brief: 'Da: Marta De Santis — cinema Farnese\nOggetto: programma di sala per la rassegna sul lavoro\n\nBuongiorno, il Farnese organizza a marzo una rassegna di quattro film sul lavoro e vorremmo il programma di sala da distribuire all’ingresso. Formato A5, due pagine: copertina con titolo e date, interno con titoli, orari, una sinossi di quattro righe per film e due righe di presentazione della rassegna.\n\nSi stampa in digitale su carta riciclata, ma la stessa cosa la leggono anche dal telefono, aprendo il PDF: tenga conto di due dimensioni di lettura diverse. Gli orari sono definitivi; le sinossi le scriviamo noi e le mando entro lunedì.\n\nConsegna: PDF per la stampa e una versione leggibile a schermo entro il 12 marzo. Il preventivo della copisteria è già chiuso, quindi niente formati fuori misura.\n\nGrazie, Marta De Santis',
      criteri: [
        'Sai spiegare perché hai scelto quei caratteri, e la risposta non è «mi piacevano».',
        'In tutto il programma usi due famiglie o due tagli, non tre.',
        'Titoli, testi e didascalie si distinguono senza bisogno del colore.',
        'La riga sta tra 45 e 75 caratteri e l’interlinea tra 120% e 145% del corpo.',
        'Ridotto alla larghezza di un telefono, il testo si legge senza zoom.',
        'Gli orari sono tutti allineati sulla stessa colonna e si trovano in un colpo d’occhio.',
        'In stampa il corpo del testo non scende sotto i 9 punti.'
      ],
      nota: 'Il programma si prova alla dimensione vera, sul foglio e sul telefono. Sul monitor grande funziona sempre.'
    },
    {
      n: 3,
      titolo: 'Gabbia e spazi',
      sintesi: 'Costruire un ordine senza occupare ogni centimetro.',
      giorni: 2,
      brief: 'Da: Elena Ricci — associazione Arte & Moda\nOggetto: pieghevole a tre ante per la mostra di marzo\n\nBuongiorno, l’associazione Arte & Moda fa una mostra di tre giorni dentro un ex mercato e ci serve un pieghevole a tre ante: chiuso 10 × 21 cm, aperto 30 × 21. Dentro ci vanno il programma delle tre giornate, la mappa dei due piani e le informazioni pratiche (indirizzo, orari, ingresso).\n\nStia attento alla piega: il margine interno non è come gli altri tre, e l’ultima volta il testo ci è finito dentro. La mappa la forniamo noi, è un disegno semplice che si può rifare; il programma è definitivo.\n\nConsegna: PDF con le abbondanze entro il 28 febbraio, perché stampiamo la settimana dopo. Budget di stampa: 400 copie in offset piccolo formato, due colori.\n\nGrazie, Elena Ricci',
      criteri: [
        'La gabbia è la stessa sul fronte e sul retro, e tiene anche quando cambia l’anta.',
        'Dalla parte della piega il margine è più largo di quello esterno, e nessuna riga lo attraversa.',
        'I blocchi stanno sulla gabbia; se uno esce, sai dirmi perché e che cosa lo tiene fermo.',
        'Il bianco è distribuito apposta, non è quello che avanza.',
        'La mappa si capisce senza legenda lunga e regge la stampa in due colori.',
        'Chiuso a 10 × 21, il pieghevole si apre senza che il testo cada nella piega.',
        'Nel PDF le quote sono quelle dichiarate: 300 × 210 mm aperti, 3 mm di abbondanza per lato.'
      ],
      nota: 'La gabbia non si vede. Quando manca, però, si sente: l’occhio trova gli allineamenti anche senza misurarli.'
    },
    {
      n: 4,
      titolo: 'Colore e contrasto',
      sintesi: 'Scegliere pochi colori e verificarne la leggibilità.',
      giorni: 2,
      brief: 'Da: Paolo Neri — festival «Voci»\nOggetto: locandina 50 × 70 per quattro incontri\n\nBuongiorno, per la quarta edizione del festival «Voci» ci serve una locandina 50 × 70 per quattro incontri pubblici. La attacchiamo anche in posti con poca luce — androni, portinerie, fermate — e ci devono leggere anche le persone ipovedenti: è un vincolo che non si discute.\n\nTre colori al massimo, nero del testo compreso: fondo, testo e un accento. Il resto lo decide lei. Il contrasto però lo misuri e ce lo dichiari: non lo guardi soltanto. Il programma e il titolo sono definitivi; il resto del testo lo possiamo asciugare se serve.\n\nConsegna: PDF per la stampa entro il 5 aprile, con una scheda di una pagina che riporti i rapporti di contrasto misurati.\n\nGrazie, Paolo Neri',
      criteri: [
        'Il contrasto tra testo e fondo è misurato, sta sopra 4,5:1 e i valori sono riportati nella scheda.',
        'I tre colori hanno un ruolo ciascuno e lo tengono fino in fondo.',
        'Nessuna informazione è affidata al solo colore.',
        'Stampata in scala di grigi, la locandina si capisce ancora tutta.',
        'Da tre metri, con poca luce, la prima riga si legge.',
        'L’accento non supera il dieci per cento della superficie.',
        'Il file dichiara i colori in CMYK con il profilo usato, e i valori corrispondono a quelli misurati.'
      ],
      nota: 'Un colore acceso sembra più leggibile di quanto sia. Il contrasto si misura, non si guarda.'
    },
    {
      n: 5,
      titolo: 'Immagine e ritaglio',
      sintesi: 'Decidere che cosa mostrare e che cosa escludere.',
      giorni: 2,
      brief: 'Da: Chiara Bonetti — cooperativa «Terra Comune»\nOggetto: copertina del rapporto annuale, A4 e quadrato\n\nBuongiorno, pubblichiamo il rapporto annuale e ci serve la copertina. Le passo quattro fotografie: formati diversi e qualità diversa, perché è quello che abbiamo. La copertina è A4 e ne usa una sola; poi mi serve la stessa copertina in quadrato per il web, da usare come anteprima.\n\nLa foto deve dire qualcosa del rapporto, non soltanto stare bene nella pagina. Il titolo è «Il lavoro che resta» e va sopra l’immagine o accanto, decida lei. Le didascalie le scriviamo noi.\n\nConsegna: PDF A4 con 3 mm di abbondanza e JPG quadrato 2000 × 2000 entro il 18 maggio. Se una foto non basta per la stampa me lo dica subito, così ne cerchiamo un’altra.\n\nGrazie, Chiara Bonetti',
      criteri: [
        'La foto scelta dice qualcosa del rapporto, non è solo quella che stava meglio nella pagina.',
        'Sai dire che cosa hai tagliato via e perché, con il formato di partenza e quello di arrivo.',
        'Per la stampa in A4 la risoluzione basta: almeno 2.480 × 3.508 pixel, nessuna immagine sgranata.',
        'Nel quadrato il soggetto principale c’è ancora, e non è un ritaglio automatico.',
        'Il testo non cade su una parte dell’immagine che lo rende illeggibile, e il contrasto è verificato.',
        'Il quadrato non è l’A4 ridotto: la composizione è rifatta per quel formato.',
        'Nel PDF la foto è in CMYK, a 300 ppi effettivi, con 3 mm di abbondanza.'
      ],
      nota: 'Ritagliare è rinunciare. Se non sai dire che cosa hai tolto, non hai ancora deciso che cosa mostri.'
    },
    {
      n: 6,
      titolo: 'Il manifesto',
      sintesi: 'Portare il progetto al formato reale e alla stampa.',
      giorni: 2,
      brief: 'Da: Serena Vitale — centro antiviolenza «La Casa»\nOggetto: campagna di affissione 70 × 100\n\nBuongiorno, parte la campagna di affissione in città e ci serve un manifesto 70 × 100, quadricromia, 3 mm di abbondanza per lato. Il testo è già approvato dal direttivo e dalle avvocate: non si tocca, nemmeno una virgola, e non possiamo aggiungere informazioni.\n\nL’affissione parte il 6 giugno e resta su per tre settimane, in strade con traffico e in due fermate della metro. Ci serve il file di stampa e una prova di lettura fatta dalla strada, non dal monitor: da quanto lontano si legge, con che luce, in quanto tempo.\n\nConsegna: PDF/X-4 e la prova documentata in una pagina entro il 20 maggio. Il fornitore di stampa vuole il profilo colore dichiarato.\n\nGrazie, Serena Vitale',
      criteri: [
        'Formato, abbondanze e profilo colore sono giusti nel file: 700 × 1000 mm, 3 mm per lato.',
        'I testi stanno dentro la distanza di sicurezza dal taglio, con almeno 5 mm di margine.',
        'La scala dei caratteri è pensata per la strada: la prima riga si legge da dieci metri.',
        'Il file è pronto: immagini in CMYK, nessun elemento fuori area, nero del testo a solo K.',
        'La copertura totale d’inchiostro sta sotto il 300%, dichiarata nel PDF.',
        'La prova a distanza è documentata: distanza, luce, tempo di lettura, che cosa non si è letto.',
        'Il testo approvato è rimasto identico, parola per parola, e si legge senza aggiunte.'
      ],
      nota: 'La leggibilità si verifica uscendo dalla stanza. Al monitor va tutto bene, ed è esattamente il problema.'
    },
    {
      n: 7,
      titolo: 'Dal manifesto al social',
      sintesi: 'Ricondurre un sistema visivo a formati diversi.',
      giorni: 2,
      brief: 'Da: Paolo Neri — festival «Voci»\nOggetto: formati social dalla locandina\n\nBuongiorno, dalla locandina tiriamo fuori i formati social: un post 4:5, una storia 9:16 e la copertina dell’evento. Non voglio la locandina rimpicciolita: voglio il sistema ricomposto, in modo che si capisca che è sempre lo stesso festival anche senza il logo.\n\nIl testo lo riscriviamo insieme, ma lei mi proponga le versioni brevi: nella storia il carattere deve restare grande, e le informazioni in basso vanno tenute lontane dal campo della risposta. I formati servono entro il 2 aprile, la pubblicazione parte il 3.\n\nConsegna: PNG 1080 × 1350, 1080 × 1920 e 1200 × 628, più una pagina con le regole del sistema (colori, caratteri, misure, aree sicure).\n\nGrazie, Paolo Neri',
      criteri: [
        'Messi uno accanto all’altro, i tre formati si riconoscono come la stessa famiglia.',
        'Nessuno dei tre è un ritaglio o una riduzione di un altro.',
        'Titoli e testi stanno dentro le aree sicure: nella storia il campo della risposta non li copre.',
        'Sul telefono, alla dimensione vera, si legge senza zoom.',
        'Sai spiegare perché un formato è diverso dall’altro, e la differenza è una decisione, non un residuo.',
        'Le regole sono scritte in una pagina: colori con i valori, caratteri con i corpi, misure e margini.',
        'I file sono esportati nelle misure dichiarate, senza deformazioni e con il testo leggibile a dimensione reale.'
      ],
      nota: 'Cambia formato e guarda. Se ti serve il marchio per capire che è sempre lo stesso festival, il sistema non regge.'
    },
    {
      n: 8,
      titolo: 'La campagna',
      sintesi: 'Ricostruire il processo, non soltanto il risultato.',
      giorni: 2,
      brief: 'Da: ufficio commesse\nOggetto: ultimo lavoro, la committenza la scegli tu\n\nUltimo incarico del percorso, e questa volta la scelta è tua: un ente, un’associazione, un progetto che ti interessa, sui temi del sito. Prima di cominciare scrivimi in mezza pagina chi è, che cosa fa e perché quel lavoro vale la pena.\n\nMi servono sei tavole: contesto, problema, ricerca, concept, sistema visivo con le applicazioni, verifica. Mi interessa il percorso più del poster: devo capire come sei arrivato lì, che cosa hai scartato e perché.\n\nSe il committente è reale, chiedigli un riscontro alla fine e riportalo; se non lo è, la verifica si fa con qualcuno che assomigli al pubblico. Consegna: sei tavole in PDF entro la fine dell’unità, con i criteri di verifica dichiarati prima delle soluzioni.\n\nA presto',
      criteri: [
        'Il contesto e il problema arrivano prima delle soluzioni, e il problema è scritto in una frase verificabile.',
        'La ricerca contiene anche i tentativi scartati, non solo le cose che hanno funzionato.',
        'Ogni scelta visiva è collegata a una decisione che sai raccontare in due righe.',
        'Il sistema tiene su almeno tre applicazioni diverse, e le regole sono scritte.',
        'I criteri di verifica sono dichiarati prima delle soluzioni, non dopo.',
        'Alla fine c’è una verifica con un esito, compreso quello negativo, e che cosa cambieresti.',
        'Le sei tavole si capiscono senza che tu le spieghi a voce, e ognuna contiene almeno un elemento visivo.'
      ],
      nota: 'Una presentazione si giudica da quanto è difficile contestarla. La gradevolezza viene dopo.'
    }
  ];

  /* Quello che la commessa dà per già fatto, e gli allegati che la accompagnano. */
  var SERVE = {
    1: 'Non serve nulla: la prima unità parte da un foglio bianco.',
    2: 'Serve la scelta tipografica dell’unità 1: le due famiglie del manifesto restano quelle del programma.',
    3: 'Serve il manifesto dell’unità 1: la gabbia del pieghevole riprende i suoi margini e le sue distanze.',
    4: 'Serve il programma di sala dell’unità 2: i tre colori della locandina nascono dal suo impianto.',
    5: 'Serve la locandina dell’unità 4: la copertina della campagna usa la stessa famiglia e lo stesso fondo.',
    6: 'Serve il pieghevole dell’unità 3: il manifesto riprende la gabbia e i margini già verificati.',
    7: 'Serve la locandina del festival dell’unità 4: i formati social sono ricomposizioni di quella.',
    8: 'Servono tutte le unità precedenti: la campagna riusa caratteri, colori e regole già verificati.'
  };

  var MATERIALI = {
    1: [],
    2: [
      { file: 'materiali/unita-2/sinossi-orari.pdf', titolo: 'Sinossi e orari della rassegna', tipo: 'PDF' },
      { file: 'materiali/unita-2/sinossi-orari.txt', titolo: 'Sinossi e orari, testo semplice', tipo: 'TXT' },
      { file: 'materiali/unita-2/leggi-mi.txt', titolo: 'Nota di accompagnamento', tipo: 'TXT' }
    ],
    3: [
      { file: 'materiali/unita-3/mappa-due-piani.svg', titolo: 'Mappa dei due piani, vettoriale', tipo: 'SVG' },
      { file: 'materiali/unita-3/mappa-due-piani.pdf', titolo: 'Mappa dei due piani', tipo: 'PDF' },
      { file: 'materiali/unita-3/leggi-mi.txt', titolo: 'Nota di accompagnamento', tipo: 'TXT' }
    ],
    4: [],
    5: [
      { file: 'materiali/unita-5/01-ortaggi-2480x1653.jpg', titolo: 'Ortaggi, la foto migliore (2480 × 1653)', tipo: 'JPG' },
      { file: 'materiali/unita-5/02-incontro-1200x800.jpg', titolo: 'Incontro in cooperativa (1200 × 800)', tipo: 'JPG' },
      { file: 'materiali/unita-5/03-serra-1600x2400.jpg', titolo: 'In serra, verticale (1600 × 2400)', tipo: 'JPG' },
      { file: 'materiali/unita-5/04-scatole-1600x1600.jpg', titolo: 'Chiusura delle scatole (1600 × 1600)', tipo: 'JPG' },
      { file: 'materiali/unita-5/leggi-mi.txt', titolo: 'Nota di accompagnamento', tipo: 'TXT' }
    ],
    6: [
      { file: 'materiali/unita-6/testo-approvato.pdf', titolo: 'Testo approvato, versione definitiva', tipo: 'PDF' },
      { file: 'materiali/unita-6/testo-approvato.txt', titolo: 'Testo approvato, da copiare', tipo: 'TXT' },
      { file: 'materiali/unita-6/leggi-mi.txt', titolo: 'Nota di accompagnamento', tipo: 'TXT' }
    ],
    7: [
      { file: 'materiali/unita-7/locandina-voci.pdf', titolo: 'Locandina «Voci», quarta edizione (PDF)', tipo: 'PDF' },
      { file: 'materiali/unita-7/locandina-voci.svg', titolo: 'Locandina «Voci», file vettoriale', tipo: 'SVG' },
      { file: 'materiali/unita-7/leggi-mi.txt', titolo: 'Nota di accompagnamento', tipo: 'TXT' }
    ],
    8: []
  };

  UNITA.forEach(function (d) {
    d.serve = SERVE[d.n] || '';
    d.materiali = MATERIALI[d.n] || [];
    d.materialiZip = d.materiali.length ? 'materiali/unita-' + d.n + '.zip' : null;
  });

  function statoIniziale() {
    return { versione: 1, nome: '', iniziato: null, unita: {} };
  }

  function unitaDi(stato, n) {
    if (!stato || !stato.unita) return null;
    return stato.unita[n] || null;
  }

  function durataUnita(n) {
    var d = UNITA[n - 1];
    return (d ? d.giorni : 2) * GIORNO;
  }

  function contaParole(testo) {
    if (!testo) return 0;
    var t = String(testo).replace(/<[^>]*>/g, ' ').trim();
    if (!t) return 0;
    return t.split(/\s+/).filter(Boolean).length;
  }

  /* crea il record dell'unità con l'orario di apertura, se non esiste già */
  function apri(stato, n, adesso) {
    if (!stato.unita) stato.unita = {};
    var attesi = UNITA[n - 1] ? UNITA[n - 1].criteri.length : 0;
    if (!stato.unita[n]) {
      stato.unita[n] = {
        avvio: adesso,
        criteri: [],
        testo: '',
        parole: 0,
        chiusa: null
      };
    }
    var u = stato.unita[n];
    if (!u.criteri) u.criteri = [];
    /* se l’unità ha più criteri di quando è stata aperta, la verifica si allinea:
       le caselle già segnate restano, quelle nuove partono da verificare */
    if (!u.chiusa && u.criteri.length < attesi) {
      var nuove = attesi - u.criteri.length;
      for (var k = 0; k < nuove; k++) u.criteri.push(false);
      u.criteriNuovi = (u.criteriNuovi || 0) + nuove;
    } else if (u.criteri.length > attesi) {
      u.criteri = u.criteri.slice(0, attesi);
    }
    return u;
  }

  function fineFinestra(stato, n) {
    var u = unitaDi(stato, n);
    return u && u.avvio ? u.avvio + durataUnita(n) : null;
  }

  /* Ogni unità è sempre accessibile: il percorso propone un ordine, non lo impone.
     La funzione resta perché il resto del motore la interroga. */
  function sbloccata(stato, n) {
    return n >= 1 && n <= TOTALE;
  }

  function puoChiudere(u) {
    if (!u || !u.criteri || !u.criteri.length) return false;
    var tutti = u.criteri.every(Boolean);
    return tutti && contaParole(u.testo) >= PAROLE_MINIME;
  }

  function chiudi(stato, n, adesso) {
    var u = apri(stato, n, adesso);
    if (!puoChiudere(u)) return null;
    u.chiusa = adesso;
    u.parole = contaParole(u.testo);
    u.criteriChiusura = u.criteri.length;
    return u;
  }

  /* fotografia del percorso in un dato momento */
  function quadro(stato, adesso) {
    var completate = 0;
    for (var i = 1; i <= TOTALE; i++) {
      var u = unitaDi(stato, i);
      if (u && u.chiusa) completate++;
    }
    var corrente = null;
    var attesa = null;
    for (var j = 1; j <= TOTALE; j++) {
      var v = unitaDi(stato, j);
      if (v && v.chiusa) continue;
      if (sbloccata(stato, j, adesso)) {
        corrente = j;
      } else {
        attesa = { unita: j, fino: fineFinestra(stato, j - 1) };
      }
      break;
    }
    return { completate: completate, totale: TOTALE, corrente: corrente, attesa: attesa, chiuso: completate === TOTALE };
  }

  function formattaData(ts) {
    if (!ts) return '—';
    try {
      return new Date(ts).toLocaleDateString('it-IT', { day: 'numeric', month: 'long', year: 'numeric' });
    } catch (e) {
      return new Date(ts).toISOString().slice(0, 10);
    }
  }

  function dataISO(ts) {
    if (!ts) return '—';
    var d = new Date(ts);
    function due(v) { return ('0' + v).slice(-2); }
    return d.getFullYear() + '-' + due(d.getMonth() + 1) + '-' + due(d.getDate());
  }

  function formattaTempo(ms) {
    if (ms === null || ms === undefined) return '—';
    if (ms <= 0) return 'concluso';
    var g = Math.floor(ms / GIORNO);
    var h = Math.floor((ms % GIORNO) / 3600000);
    var m = Math.floor((ms % 3600000) / 60000);
    if (g > 0) return g + (g === 1 ? ' giorno' : ' giorni') + (h > 0 ? ' e ' + h + (h === 1 ? ' ora' : ' ore') : '');
    if (h > 0) return h + (h === 1 ? ' ora' : ' ore') + ' e ' + m + ' min';
    return m + ' min';
  }

  /* ---- file di lavoro di una unità -------------------------------------- */

  function componiFile(stato, n, elaborati) {
    var u = unitaDi(stato, n);
    var d = UNITA[n - 1];
    if (!u || !u.chiusa || !d) return null;
    var righe = [];
    righe.push('# Officine Asva · Unità ' + n + ' — ' + d.titolo);
    righe.push('');
    righe.push('Partecipante: ' + (stato.nome || '—'));
    righe.push('Unità aperta il: ' + dataISO(u.avvio));
    righe.push('Unità chiusa il: ' + dataISO(u.chiusa));
    righe.push('Durata prevista dall’unità: ' + d.giorni + ' giorni');
    righe.push('Parole dell’autovalutazione: ' + (u.parole || contaParole(u.testo)) + ' (minimo ' + PAROLE_MINIME + ')');
    righe.push('');
    righe.push('## La commessa');
    righe.push('');
    righe.push(d.brief);
    righe.push('');
    /* nel file entrano solo immagini incorporate: un collegamento non sarebbe un elaborato */
    var buoni = (elaborati || []).filter(function (e) {
      return e && typeof e.dati === 'string' && /^data:image\/(jpeg|jpg|png|webp|gif);base64,/i.test(e.dati);
    });
    if (buoni.length) {
      righe.push('## Gli elaborati');
      righe.push('');
      buoni.forEach(function (e, i) {
        var nome = String(e.nome || '').replace(/[\[\]()]/g, ' ').trim();
        righe.push('![Elaborato ' + (i + 1) + (nome ? ' · ' + nome : '') + '](' + e.dati + ')');
      });
      righe.push('');
    }
    if (d.serve) {
      righe.push('## Serve dall’unità precedente');
      righe.push('');
      righe.push(d.serve);
      righe.push('');
    }
    if (d.materiali && d.materiali.length) {
      righe.push('## Materiali allegati alla commessa');
      righe.push('');
      d.materiali.forEach(function (m) { righe.push('- ' + m.titolo + ' · ' + m.file); });
      righe.push('');
    }
    var verifica = criteriVerificati(u, n);
    righe.push('## I criteri verificati');
    righe.push('');
    verifica.elenco.forEach(function (c) {
      righe.push((c.fatto ? '- [x] ' : '- [ ] ') + c.testo);
    });
    if (verifica.parziale) {
      righe.push('');
      righe.push('Unità chiusa quando i criteri erano ' + verifica.elenco.length + ': i ' + (d.criteri.length - verifica.elenco.length) + ' aggiunti dopo non erano previsti e non sono verificati qui.');
    }
    righe.push('');
    righe.push('## Autovalutazione');
    righe.push('');
    righe.push(String(u.testo || '').trim());
    righe.push('');
    righe.push('## Nota metodologica');
    righe.push('');
    righe.push(d.nota);
    righe.push('');
    return righe.join('\n');
  }

  function nomeFile(n) {
    var d = UNITA[n - 1];
    var numero = ('0' + n).slice(-2);
    var titolo = (d ? d.titolo : 'unita').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    return 'officine-asva-' + numero + '-' + titolo + '.md';
  }

  /* ---- riepilogo e portfolio -------------------------------------------- */

  /* I criteri in vigore quando l’unità è stata chiusa: se l’elenco è cresciuto
     dopo, la chiusura resta valida per quelli previsti allora, e i nuovi non
     vengono attribuiti a chi non li ha mai visti. */
  function criteriVerificati(u, n) {
    var d = UNITA[n - 1];
    if (!d) return { elenco: [], parziale: false };
    var usati = d.criteri.length;
    if (u && u.chiusa) {
      var allora = u.criteriChiusura || (u.criteri ? u.criteri.length : 0);
      if (allora > 0 && allora < usati) usati = allora;
    }
    var elenco = d.criteri.slice(0, usati).map(function (c, i) {
      return { testo: c, fatto: !!(u && u.criteri && u.criteri[i]) };
    });
    return { elenco: elenco, parziale: usati < d.criteri.length };
  }

  function riepilogo(stato) {
    var out = [];
    for (var i = 1; i <= TOTALE; i++) {
      var u = unitaDi(stato, i);
      var d = UNITA[i - 1];
      if (!u || !d) continue;
      out.push({
        n: i,
        titolo: d.titolo,
        sintesi: d.sintesi,
        brief: d.brief,
        nota: d.nota,
        avvio: u.avvio,
        chiusa: u.chiusa,
        parole: u.parole || contaParole(u.testo),
        criteri: criteriVerificati(u, i).elenco,
        criteriParziali: criteriVerificati(u, i).parziale,
        criteriAttuali: d.criteri.length,
        testo: String(u.testo || '').trim()
      });
    }
    return out;
  }

  function codiceAttestato(stato) {
    var ultima = 0;
    for (var i = 1; i <= TOTALE; i++) {
      var u = unitaDi(stato, i);
      if (u && u.chiusa && u.chiusa > ultima) ultima = u.chiusa;
    }
    var s = (stato.nome || '') + '|' + dataISO(stato.iniziato) + '|' + dataISO(ultima);
    var h = 5381;
    for (var k = 0; k < s.length; k++) {
      h = ((h * 33) ^ s.charCodeAt(k)) >>> 0;
    }
    return 'OA-' + h.toString(36).toUpperCase().slice(0, 6);
  }

  function datePercorso(stato) {
    var inizio = stato.iniziato || null;
    var fine = null;
    for (var i = 1; i <= TOTALE; i++) {
      var u = unitaDi(stato, i);
      if (!u) continue;
      if (!inizio || (u.avvio && u.avvio < inizio)) inizio = u.avvio;
      if (u.chiusa && (!fine || u.chiusa > fine)) fine = u.chiusa;
    }
    return { inizio: inizio, fine: fine };
  }

  function componiPortfolio(stato, lavori) {
    var q = quadro(stato, Date.now());
    if (!q.chiuso) return null;
    var date = datePercorso(stato);
    var righe = [];
    righe.push('# Officine Asva · Portfolio del percorso');
    righe.push('');
    righe.push('**' + (stato.nome || 'Partecipante') + '**');
    righe.push('');
    righe.push('Percorso svolto dal ' + formattaData(date.inizio) + ' al ' + formattaData(date.fine) + '.');
    righe.push('Attestato n. ' + codiceAttestato(stato) + '.');
    righe.push('');
    righe.push('Otto unità di lavoro, ciascuna con una commessa, un tempo minimo di elaborazione e una verifica scritta. Il portfolio segue l’ordine del processo: che cosa è stato richiesto, con quali criteri è stato giudicato, quali decisioni sono state prese.');
    righe.push('');
    righe.push('## Indice');
    righe.push('');
    UNITA.forEach(function (d) {
      righe.push(d.n + '. ' + d.titolo + ' — ' + d.sintesi);
    });
    righe.push('');
    for (var i = 1; i <= TOTALE; i++) {
      var f = componiFile(stato, i, lavori && lavori[i]);
      if (!f) continue;
      righe.push('---');
      righe.push('');
      righe.push(f);
    }
    return righe.join('\n');
  }

  /* ---- importazione dei file di lavoro ---------------------------------- */

  var MESI = {
    gennaio: 0, febbraio: 1, marzo: 2, aprile: 3, maggio: 4, giugno: 5,
    luglio: 6, agosto: 7, settembre: 8, ottobre: 9, novembre: 10, dicembre: 11
  };

  function normalizza(testo) {
    return String(testo === null || testo === undefined ? '' : testo)
      .toLowerCase()
      .replace(/[àá]/g, 'a').replace(/[èé]/g, 'e').replace(/[ìí]/g, 'i')
      .replace(/[òó]/g, 'o').replace(/[ùú]/g, 'u')
      .replace(/[’']/g, "'")
      .replace(/[^a-z0-9]+/g, ' ')
      .trim();
  }

  /* accetta la data ISO scritta nei file, con riserva per il formato italiano */
  function dataDaTesto(valore) {
    var iso = /(\d{4})-(\d{2})-(\d{2})/.exec(String(valore || ''));
    if (iso) {
      var d = new Date(Number(iso[1]), Number(iso[2]) - 1, Number(iso[3]), 12, 0, 0, 0);
      return isNaN(d.getTime()) ? null : d.getTime();
    }
    var it = /(\d{1,2})\s+([a-zà-ù]+)\s+(\d{4})/i.exec(String(valore || ''));
    if (it) {
      var mese = MESI[it[2].toLowerCase()];
      if (mese !== undefined) {
        var t = new Date(Number(it[3]), mese, Number(it[1]), 12, 0, 0, 0);
        return isNaN(t.getTime()) ? null : t.getTime();
      }
    }
    return null;
  }

  var SEZIONI = ['la commessa', 'la committenza', 'gli elaborati', 'i criteri verificati', 'autovalutazione', 'nota metodologica'];

  /* legge un file prodotto da componiFile e ne ricava i dati dell'unità */
  function leggiFile(markdown) {
    var righe = String(markdown || '').replace(/\r\n?/g, '\n').split('\n');
    var numero = /Unit[àa]\s+(\d+)/i.exec(righe[0] || '');
    if (!numero) return null;
    var n = Number(numero[1]);
    var dati = UNITA[n - 1];
    if (!dati) return null;

    var campi = {};
    var sezione = null;
    var criteri = [];
    var testo = [];
    var lavori = [];

    for (var i = 1; i < righe.length; i++) {
      var riga = righe[i];
      var intestazione = /^##\s+(.*)$/.exec(riga);
      if (intestazione) {
        var nome = normalizza(intestazione[1]);
        if (SEZIONI.indexOf(nome) !== -1) { sezione = nome; continue; }
      }
      if (!sezione) {
        var campo = /^([^:]+):\s*(.*)$/.exec(riga);
        if (campo) campi[normalizza(campo[1])] = campo[2].trim();
        continue;
      }
      if (sezione === 'i criteri verificati') {
        var voce = /^-\s*\[(x|X|\s)\]\s*(.*)$/.exec(riga);
        if (voce) criteri.push({ fatto: voce[1].toLowerCase() === 'x', testo: voce[2].trim() });
      } else if (sezione === 'autovalutazione') {
        testo.push(riga);
      } else if (sezione === 'gli elaborati') {
        /* solo immagini incorporate: un collegamento esterno non è un elaborato */
        var immagine = /^!\[([^\]]*)\]\((data:image\/(?:jpeg|jpg|png|webp|gif);base64,[A-Za-z0-9+/=\s]+)\)\s*$/.exec(riga.trim());
        if (immagine) {
          var nomeLavoro = immagine[1].replace(/^Elaborato \d+\s*(·\s*)?/, '').trim();
          lavori.push({ nome: nomeLavoro, dati: immagine[2].replace(/\s+/g, '') });
        }
      }
    }

    var corpo = testo.join('\n').trim();
    if (!corpo) return null;
    var chiusa = dataDaTesto(campi['unita chiusa il']);
    if (!chiusa) return null;
    var avvio = dataDaTesto(campi['unita aperta il']) || chiusa;

    var verifiche = dati.criteri.map(function () { return false; });
    criteri.forEach(function (c, posizione) {
      var indice = -1;
      for (var k = 0; k < dati.criteri.length; k++) {
        if (normalizza(dati.criteri[k]) === normalizza(c.testo)) { indice = k; break; }
      }
      /* i file scritti con una versione precedente dei criteri si riconoscono dalla posizione */
      if (indice === -1 && posizione < dati.criteri.length) indice = posizione;
      if (indice > -1 && c.fatto) verifiche[indice] = true;
    });

    var partecipante = campi['partecipante'] || '';
    if (partecipante === '—' || normalizza(partecipante) === '') partecipante = '';

    return {
      n: n,
      nome: partecipante,
      avvio: avvio,
      chiusa: chiusa,
      criteri: verifiche,
      criteriFile: criteri.length,
      testo: corpo,
      parole: contaParole(corpo),
      elaborati: lavori
    };
  }

  /* inserisce una unità importata, senza sovrascrivere quelle già chiuse */
  function importa(stato, dati) {
    if (!dati) return { esito: 'scarto' };
    if (!stato.unita) stato.unita = {};
    var esistente = stato.unita[dati.n];
    if (esistente && esistente.chiusa) return { esito: 'presente', n: dati.n, elaborati: dati.elaborati || [] };
    stato.unita[dati.n] = {
      avvio: dati.avvio || dati.chiusa,
      criteri: dati.criteri,
      testo: dati.testo,
      parole: dati.parole,
      chiusa: dati.chiusa
    };
    /* un file scritto con meno criteri dice quanti ne erano in vigore allora */
    if (dati.criteriFile && dati.criteriFile < dati.criteri.length) {
      stato.unita[dati.n].criteriChiusura = dati.criteriFile;
    }
    if (!stato.nome && dati.nome) stato.nome = dati.nome;
    if (!stato.iniziato || dati.avvio < stato.iniziato) stato.iniziato = dati.avvio;
    return { esito: 'importato', n: dati.n, elaborati: dati.elaborati || [] };
  }

  function importaTesto(stato, markdown) {
    return importa(stato, leggiFile(markdown));
  }

  var Motore = {
    GIORNO: GIORNO,
    PAROLE_MINIME: PAROLE_MINIME,
    TOTALE: TOTALE,
    UNITA: UNITA,
    statoIniziale: statoIniziale,
    unitaDi: unitaDi,
    durataUnita: durataUnita,
    contaParole: contaParole,
    apri: apri,
    fineFinestra: fineFinestra,
    sbloccata: sbloccata,
    puoChiudere: puoChiudere,
    chiudi: chiudi,
    quadro: quadro,
    formattaData: formattaData,
    formattaTempo: formattaTempo,
    componiFile: componiFile,
    nomeFile: nomeFile,
    riepilogo: riepilogo,
    criteriVerificati: criteriVerificati,
    codiceAttestato: codiceAttestato,
    datePercorso: datePercorso,
    dataISO: dataISO,
    leggiFile: leggiFile,
    importa: importa,
    importaTesto: importaTesto,
    componiPortfolio: componiPortfolio
  };

  radice.Motore = Motore;
})(typeof module !== 'undefined' && module.exports ? module.exports : (typeof window !== 'undefined' ? window : this));
