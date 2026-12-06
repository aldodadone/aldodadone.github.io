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
      giorni: 7,
      brief: 'Ti passo un lavoro vero. Il centro di ascolto «Ponte», qui a Roma, apre uno sportello gratuito per ragazze e ragazzi dai 16 ai 25 anni e mi ha chiesto un manifesto A3 da attaccare nelle scuole del quartiere. Lo stampano in bianco e nero: niente fotografie, niente logo, solo tipografia. Dentro ci devono stare tre cose: che cosa offre lo sportello, a chi si rivolge, come si prende appuntamento. Chi passa davanti deve capirlo subito, senza leggere tutto.',
      criteri: [
        'Guardalo due secondi: si capisce di che cosa si tratta?',
        'C’è un elemento che comanda e gli altri stanno al loro posto, senza litigare.',
        'Gli spazi tra i blocchi seguono una misura sola, non una diversa per ogni buco.',
        'Stampato, il testo si legge a un metro e anche a tre.',
        'Togli un elemento: se non manca niente, era decorazione.'
      ],
      nota: 'Tre testi su un A3. La difficoltà sta nel decidere quale il lettore incontra per ultimo.'
    },
    {
      n: 2,
      titolo: 'Tipografia',
      sintesi: 'Scegliere i caratteri, ordinarli, dosare corpo e interlinea.',
      giorni: 7,
      brief: 'Il cinema Farnese organizza una rassegna di quattro film sul lavoro e mi ha chiesto il programma di sala. A5, due pagine: titoli, orari, una sinossi breve per ogni film e due righe di presentazione. Si stampa in digitale su carta riciclata, ma la stessa cosa la leggono anche sul telefono, quindi tieni d’occhio due dimensioni di lettura diverse.',
      criteri: [
        'Sai spiegarmi perché hai scelto quei caratteri, e la risposta non è «mi piacevano».',
        'In tutto il programma usi due famiglie o due tagli, non tre.',
        'Titoli, testi e didascalie si distinguono senza bisogno del colore.',
        'La riga non è troppo lunga e l’interlinea lascia respirare il testo.',
        'Ridotto alla misura del telefono si legge ancora, senza zoom.'
      ],
      nota: 'Il programma si prova alla dimensione vera, sul foglio e sul telefono. Sul monitor grande funziona sempre.'
    },
    {
      n: 3,
      titolo: 'Gabbia e spazi',
      sintesi: 'Costruire un ordine senza occupare ogni centimetro.',
      giorni: 7,
      brief: 'L’associazione Arte & Moda fa una mostra di tre giorni dentro un ex mercato. Mi serve un pieghevole a tre ante: chiuso 10×21 cm, aperto 30×21. Dentro ci vanno il programma, la mappa dei due piani e le informazioni pratiche. Stai attento alla piega: il margine interno non è come gli altri tre.',
      criteri: [
        'La gabbia è la stessa sul fronte e sul retro, e tiene anche quando cambia l’anta.',
        'Dalla parte della piega il margine è più largo: il testo non ci finisce dentro.',
        'I blocchi stanno sulla gabbia; se uno esce, sai dirmi perché.',
        'Il bianco è distribuito apposta, non è quello che avanza.',
        'La mappa si capisce senza legenda lunga.'
      ],
      nota: 'La gabbia non si vede. Quando manca, però, si sente: l’occhio trova gli allineamenti anche senza misurarli.'
    },
    {
      n: 4,
      titolo: 'Colore e contrasto',
      sintesi: 'Scegliere pochi colori e verificarne la leggibilità.',
      giorni: 7,
      brief: 'Il festival «Voci» mi ha chiesto una locandina 50×70 per quattro incontri pubblici. C’è un vincolo che non si discute: la attaccano anche in posti con poca luce e ci devono leggere anche le persone ipovedenti. Tre colori al massimo, nero del testo compreso. Il resto lo decidi tu. Il contrasto, però, lo misuri: non lo guardi.',
      criteri: [
        'Il contrasto tra testo e fondo l’hai misurato con uno strumento e sta sopra la soglia.',
        'I tre colori hanno un ruolo ciascuno e lo tengono fino in fondo.',
        'Nessuna informazione è affidata al solo colore.',
        'Stampata in scala di grigi si capisce ancora tutto.',
        'Da tre metri, con poca luce, la prima riga si legge.'
      ],
      nota: 'Un colore acceso sembra più leggibile di quanto sia. Il contrasto si misura, non si guarda.'
    },
    {
      n: 5,
      titolo: 'Immagine e ritaglio',
      sintesi: 'Decidere che cosa mostrare e che cosa escludere.',
      giorni: 7,
      brief: 'Una cooperativa sociale pubblica il rapporto annuale. Ti passo quattro fotografie: formati diversi e qualità diversa, perché è quello che avevano. La copertina è A4 e ne usa una sola. Poi mi serve la stessa copertina in quadrato per il web, da usare come anteprima.',
      criteri: [
        'La foto che hai scelto dice qualcosa del rapporto, non è solo quella che stava meglio nella pagina.',
        'Sai dirmi che cosa hai tagliato via e perché.',
        'Per la stampa in A4 la risoluzione basta: niente immagine sfocata o sgranata.',
        'Nel quadrato il soggetto principale c’è ancora.',
        'Il testo non cade su una parte dell’immagine che lo rende illeggibile.'
      ],
      nota: 'Ritagliare è rinunciare. Se non sai dire che cosa hai tolto, non hai ancora deciso che cosa mostri.'
    },
    {
      n: 6,
      titolo: 'Il manifesto',
      sintesi: 'Portare il progetto al formato reale e alla stampa.',
      giorni: 7,
      brief: 'Campagna di affissione per un centro antiviolenza. Formato 70×100, quadricromia, 3 mm di abbondanza per lato. Il testo è già approvato: non si tocca, nemmeno una virgola. Mi consegni il file di stampa e una prova di lettura fatta dalla strada, non dal monitor.',
      criteri: [
        'Formato, abbondanze e profilo colore sono giusti nel file.',
        'I testi stanno dentro la distanza di sicurezza dal taglio.',
        'La scala dei caratteri è pensata per la strada, non per lo schermo.',
        'Il file è pronto per la stampa: niente elementi fuori area, immagini in CMYK.',
        'La prova a distanza è documentata: da quanto lontano, con che luce, in quanto tempo l’hai letta.'
      ],
      nota: 'La leggibilità si verifica uscendo dalla stanza. Al monitor va tutto bene, ed è esattamente il problema.'
    },
    {
      n: 7,
      titolo: 'Dal manifesto al social',
      sintesi: 'Ricondurre un sistema visivo a formati diversi.',
      giorni: 7,
      brief: 'Dalla locandina del festival «Voci» tiriamo fuori i formati social: un post 4:5, una storia 9:16 e la copertina dell’evento. Non voglio la locandina rimpicciolita, voglio il sistema ricomposto, in modo che si capisca che è sempre lo stesso festival.',
      criteri: [
        'Metti i tre formati uno accanto all’altro: si vede che sono della stessa famiglia.',
        'Nessuno dei tre è un ritaglio o una riduzione di un altro.',
        'Titoli e testi stanno dentro le aree di sicurezza: la storia non li taglia.',
        'Sul telefono, alla dimensione vera, si legge senza zoom.',
        'Sai spiegarmi perché un formato è diverso dall’altro.'
      ],
      nota: 'Cambia formato e guarda. Se ti serve il marchio per capire che è sempre lo stesso festival, il sistema non regge.'
    },
    {
      n: 8,
      titolo: 'La campagna',
      sintesi: 'Ricostruire il processo, non soltanto il risultato.',
      giorni: 7,
      brief: 'Ultimo lavoro, e lo scegli tu: un ente, un’associazione, un progetto che ti interessa, sui temi del sito. Sei tavole: contesto, ricerca, concept, sistema visivo, applicazioni, verifica. Mi interessa il percorso più del poster: devo capire come sei arrivato lì.',
      criteri: [
        'Il contesto e il problema arrivano prima delle soluzioni.',
        'Ogni scelta visiva è collegata a una decisione che sai raccontare.',
        'Il sistema tiene su almeno tre applicazioni diverse.',
        'Alla fine c’è una verifica, con criteri che hai dichiarato prima.',
        'Le tavole si capiscono senza che tu le spieghi a voce.'
      ],
      nota: 'Una presentazione si giudica da quanto è difficile contestarla. La gradevolezza viene dopo.'
    }
  ];

  function statoIniziale() {
    return { versione: 1, nome: '', iniziato: null, unita: {} };
  }

  function unitaDi(stato, n) {
    if (!stato || !stato.unita) return null;
    return stato.unita[n] || null;
  }

  function durataUnita(n) {
    var d = UNITA[n - 1];
    return (d ? d.giorni : 7) * GIORNO;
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
    if (!stato.unita[n]) {
      stato.unita[n] = {
        avvio: adesso,
        criteri: (UNITA[n - 1] ? UNITA[n - 1].criteri : []).map(function () { return false; }),
        testo: '',
        parole: 0,
        chiusa: null
      };
    }
    return stato.unita[n];
  }

  function fineFinestra(stato, n) {
    var u = unitaDi(stato, n);
    return u && u.avvio ? u.avvio + durataUnita(n) : null;
  }

  function sbloccata(stato, n, adesso) {
    if (n <= 1) return true;
    var precedente = unitaDi(stato, n - 1);
    if (!precedente || !precedente.chiusa) return false;
    var fine = fineFinestra(stato, n - 1);
    return fine !== null && adesso >= fine;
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
    righe.push('## I criteri verificati');
    righe.push('');
    d.criteri.forEach(function (c, i) {
      righe.push((u.criteri && u.criteri[i] ? '- [x] ' : '- [ ] ') + c);
    });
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
        criteri: d.criteri.map(function (c, k) {
          return { testo: c, fatto: !!(u.criteri && u.criteri[k]) };
        }),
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
      if (indice === -1 && criteri.length === dati.criteri.length) indice = posizione;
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
