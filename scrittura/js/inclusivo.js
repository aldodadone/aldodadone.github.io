/* ==========================================================================
   Linguaggio inclusivo · il motore
   Riceve un testo e restituisce le segnalazioni, senza toccare la pagina.
   Le parole e le spiegazioni stanno in regole.js.
   ========================================================================== */
(function (radice) {
  'use strict';
  var R = radice.ScritturaRegole;

  /* da ogni articolo o preposizione plurale alle forme che servono */
  var FORME = {
    '':  { f: '',      chi: '',        sf: '',      sm: '' },
    i:   { f: 'le',    chi: '',        sf: 'la',    sm: 'il' },
    di:  { f: 'delle', chi: 'di',      sf: 'della', sm: 'del' },
    a:   { f: 'alle',  chi: 'a',       sf: 'alla',  sm: 'al' },
    da:  { f: 'dalle', chi: 'da',      sf: 'dalla', sm: 'dal' },
    in:  { f: 'nelle', chi: 'in',      sf: 'nella', sm: 'nel' },
    su:  { f: 'sulle', chi: 'su',      sf: 'sulla', sm: 'sul' }
  };
  var ARTICOLI = {
    i: 'i', gli: 'i', dei: 'di', degli: 'di', ai: 'a', agli: 'a',
    dai: 'da', dagli: 'da', nei: 'in', negli: 'in', sui: 'su', sugli: 'su'
  };

  function escape(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }

  /* spazi elastici e apostrofi dritti o curvi */
  function schema(espressioni) {
    return espressioni.split('|')
      .sort(function (a, b) { return b.length - a.length; })
      .map(function (v) { return escape(v).replace(/ /g, '[\\s\\u00a0]+').replace(/’/g, "['’]"); })
      .join('|');
  }

  function maiuscola(s, modello) {
    var c = modello.charAt(0);
    if (c === c.toUpperCase() && c !== c.toLowerCase()) return s.charAt(0).toUpperCase() + s.slice(1);
    return s;
  }

  /* la utenza → l’utenza, della utenza → dell’utenza */
  function unisci(prep, nome) {
    if (!/^[aeiouàèéìòù]/i.test(nome)) return prep + ' ' + nome;
    if (prep === 'la' || prep === 'il') return 'l’' + nome;
    return prep.replace(/l(la)?$/, '') + 'll’' + nome;
  }

  function alternative(voce, articolo, nome) {
    var f = FORME[ARTICOLI[articolo.toLowerCase()]];
    var esce = [];
    if (voce.femminile) esce.push(f.f + ' ' + voce.femminile + ' e ' + articolo.toLowerCase() + ' ' + nome.toLowerCase());
    if (voce.chi) esce.push((f.chi ? f.chi + ' ' : '') + 'chi ' + voce.chi);
    if (voce.insieme) esce.push(unisci(voce.insieme[0] === 'f' ? f.sf : f.sm, voce.insieme[1]));
    if (voce.persone) voce.persone.split('|').forEach(function (p) { esce.push(f.f + ' persone ' + p); });
    return esce;
  }

  var articoli = Object.keys(ARTICOLI).sort(function (a, b) { return b.length - a.length; }).join('|');
  var INIZIO = '(?<![\\p{L}\\p{N}])';
  var FINE = '(?![\\p{L}\\p{N}])';

  function nonSeguito(v) {
    return v.dopo ? '(?![\\s\\u00a0]+(?:' + schema(v.dopo) + ')' + FINE + ')' : '';
  }

  var persone = R.PERSONE.map(function (v) {
    return { voce: v, re: new RegExp(INIZIO + '(' + articoli + ')[\\s\\u00a0]+(' + schema(v.nomi) + ')' + FINE + nonSeguito(v), 'giu') };
  });
  var voci = R.VOCI.map(function (v) {
    var prima = v.prima ? '(?<!(?:' + INIZIO + '(?:' + schema(v.prima) + '))[\\s\\u00a0]+)' : '';
    return { voce: v, re: new RegExp(INIZIO + prima + '(?:' + schema(v.cerca) + ')' + FINE + nonSeguito(v), 'giu') };
  });

  /* «le studentesse e gli studenti» nomina già tutto il gruppo */
  function giaDoppia(testo, inizio, fine, voce) {
    if (!voce.femminile) return false;
    var intorno = testo.slice(Math.max(0, inizio - 40), inizio) + ' # ' + testo.slice(fine, fine + 40);
    return new RegExp(INIZIO + escape(voce.femminile) + '[\\s\\u00a0]+(?:e|ed|o|/)[\\s\\u00a0]+#|#[\\s\\u00a0]+(?:e|ed|o|/)[\\s\\u00a0]+(?:\\p{L}+[\\s\\u00a0]+)?' + escape(voce.femminile) + FINE, 'iu').test(intorno);
  }

  /* opzioni.ignora: insieme di id da saltare */
  function analizza(testo, opzioni) {
    var ignora = (opzioni && opzioni.ignora) || {};
    var esce = [];
    var m;
    persone.forEach(function (p) {
      if (ignora[p.voce.id]) return;
      p.re.lastIndex = 0;
      while ((m = p.re.exec(testo))) {
        if (giaDoppia(testo, m.index, m.index + m[0].length, p.voce)) continue;
        var s = segnala(p.voce, m, alternative(p.voce, m[1], m[2]));
        if (/^(?:i|gli)$/i.test(m[1])) s.gruppo = p.voce; /* può essere il soggetto della frase */
        esce.push(s);
      }
    });
    voci.forEach(function (v) {
      if (ignora[v.voce.id]) return;
      v.re.lastIndex = 0;
      while ((m = v.re.exec(testo))) esce.push(segnala(v.voce, m, v.voce.prova));
    });
    /* se due voci si sovrappongono resta la più lunga */
    esce.sort(function (a, b) { return a.inizio - b.inizio || b.fine - a.fine; });
    return esce.filter(function (s) {
      return !esce.some(function (t) {
        if (t === s || t.fine <= s.inizio || t.inizio >= s.fine) return false;
        var lt = t.fine - t.inizio, ls = s.fine - s.inizio;
        return lt > ls || (lt === ls && esce.indexOf(t) < esce.indexOf(s));
      });
    });
  }

  function segnala(voce, m, prove) {
    var s = { id: voce.id, tema: voce.tema, perche: voce.perche, trovato: m[0], inizio: m.index, fine: m.index + m[0].length, prova: [], note: [] };
    prove.forEach(function (p) {
      if (typeof p !== 'string') { s.note.push(p.nota); return; }
      p = maiuscola(p, m[0]);
      if (p.toLowerCase() !== m[0].toLowerCase() && s.prova.indexOf(p) < 0) s.prova.push(p);
    });
    return s;
  }

  /* «gli insegnanti hanno» → «il personale docente ha». Cambia solo il verbo che segue subito, e solo se la forma è sicura. */
  var VERBI = { hanno: 'ha', sono: 'è', danno: 'dà', stanno: 'sta', fanno: 'fa', vanno: 'va', sanno: 'sa', possono: 'può', devono: 'deve', debbono: 'deve', vogliono: 'vuole', vengono: 'viene', tengono: 'tiene', erano: 'era', siano: 'sia',
    escono: 'esce', salgono: 'sale', scelgono: 'sceglie', tolgono: 'toglie', raccolgono: 'raccoglie', accolgono: 'accoglie', propongono: 'propone', pongono: 'pone', muoiono: 'muore', siedono: 'siede', piacciono: 'piace', lontano: '', invano: '', piano: '', buono: '' };
  function alSingolare(v) {
    if (Object.prototype.hasOwnProperty.call(VERBI, v)) return VERBI[v];
    if (/.ranno$/.test(v)) return v.slice(0, -4) + 'à';
    if (/.arono$/.test(v)) return v.slice(0, -5) + 'ò';
    if (/.irono$/.test(v)) return v.slice(0, -5) + 'ì';
    if (/[ae]ngono$|lgono$|[eu]ggono$|erono$/.test(v)) return /ggono$/.test(v) ? v.slice(0, -3) + 'e' : '';
    if (/..ebbero$|.ssero$/.test(v)) return v.slice(0, -2);
    if (/..ono$/.test(v)) return v.slice(0, -3) + 'e';
    if (/..ano$/.test(v)) return v.slice(0, -2);
    return '';
  }
  /* dopo: il testo che segue. Torna { via, metti }, o null se è meglio che ci pensi chi scrive */
  function accorda(s, nuovo, dopo) {
    var g = s.gruppo, n = nuovo.toLowerCase(), genere = !g ? '' : g.chi && n === 'chi ' + g.chi ? 'chi' : g.insieme && n.slice(-g.insieme[1].length) === g.insieme[1] ? g.insieme[0] : '';
    var m = genere && /^([\s\u00a0]+(?:(?:non|si|ci|ne)[\s\u00a0]+)*)(\p{Ll}+)(?!\p{L})/u.exec(dopo), v = m && alSingolare(m[2]);
    if (!v) return null;
    var via = m[0], metti = m[1] + v, resto = dopo.slice(via.length);
    if (/^(?:sono|erano|siano|sembrano|saranno|vengono|stanno|restano|rimangono|sentono)$/.test(m[2])) {
      /* «sono arrivati» si accorda fino in fondo, «sono felici» no: si lascia tutto com'è */
      var p = /^([\s\u00a0]+(?:(?:già|stati|sempre|molto|più|anche)[\s\u00a0]+)*)(\p{Ll}+)/u.exec(resto);
      if (p && /[ie]$/.test(p[2]) && !/^(?:e|che|di|ai|dei|nei|se|insieme|sempre)$/.test(p[2])) {
        if (genere === 'chi' || !/(?:[aiu]t|[rse]s|[st]t|is)i$/.test(p[2])) return null;
        var o = genere === 'f' ? 'a' : 'o';
        via += p[0];
        metti += p[1].replace('stati', 'stat' + o) + p[2].slice(0, -1) + o;
      }
    }
    return { via: via, metti: metti };
  }

  radice.ScritturaInclusivo = { analizza: analizza, accorda: accorda };
})(typeof window !== 'undefined' ? window : globalThis);
