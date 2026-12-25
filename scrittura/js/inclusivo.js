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
        esce.push(segnala(p.voce, m, alternative(p.voce, m[1], m[2])));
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

  radice.ScritturaInclusivo = { analizza: analizza };
})(typeof window !== 'undefined' ? window : globalThis);
