/* ==========================================================================
   Ogni testo sta in uno spazio solo (creativa o accademica) e ogni spazio vede
   soltanto i suoi. I testi restano nel browser di chi scrive (localStorage), mai altrove.
   Un elenco leggero e una voce per ogni testo, così salvare costa poco.
   ========================================================================== */
(function () {
  'use strict';
  var ELENCO = 'aldodadone.scrittura.v1';
  var TESTO = 'aldodadone.scrittura.testo.';
  var FONTI = 'aldodadone.scrittura.fonti';

  var SPAZIO = document.documentElement.dataset.spazio || 'creativa';

  function daDato(o) { return { controllo: !o || o.controllo !== false, ignora: Object.assign({}, o && o.ignora) }; }

  /* i testi nati prima dei due spazi: chi ha schede va con le storie, chi cita fonti con lo studio */
  function indovina(id) {
    if ((leggiSchede()[id] || []).length) return 'creativa';
    var html = '';
    try { html = localStorage.getItem(TESTO + id) || ''; } catch (e) { /* resta vuoto */ }
    return /<h\d>\s*(?:bibliografia|riferimenti bibliografici)\s*<\/h\d>/i.test(html) ||
      /\(\p{Lu}[^()]{0,120}, (?:\d{4}[a-z]?|s\.d\.)(?:, [^()]*)?\)/u.test(html.replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ')) ? 'accademica' : 'creativa';
  }

  function vuoto() { return { testi: [], correnti: {}, opzioniDi: { creativa: daDato(), accademica: daDato() }, smistati: false }; }

  function leggi() {
    var d;
    try { d = JSON.parse(localStorage.getItem(ELENCO)); } catch (e) { d = null; }
    var v = vuoto();
    if (!d || typeof d !== 'object') return v;
    if (Array.isArray(d.testi)) v.testi = d.testi.filter(function (t) { return t && typeof t.id === 'string'; });
    v.smistati = !!d.smistati;
    v.testi.forEach(function (t) {
      if (t.spazio === 'creativa' || t.spazio === 'accademica') return;
      t.spazio = indovina(t.id);
      v.smistati = true;
    });
    v.correnti = Object.assign({}, d.correnti);
    if (!d.correnti && d.corrente) {
      var c = trova(v, d.corrente);
      if (c) v.correnti[c.spazio] = c.id;
    }
    var di = d.opzioniDi || {};
    v.opzioniDi = { creativa: daDato(di.creativa || d.opzioni), accademica: daDato(di.accademica || d.opzioni) };
    return v;
  }
  /* rilegge sempre l'elenco prima di scriverlo: un'altra scheda può averlo cambiato */
  function cambia(fn) {
    var d = leggi();
    fn(d);
    localStorage.setItem(ELENCO, JSON.stringify(d));
    return d;
  }
  function trova(d, id) { return d.testi.filter(function (t) { return t.id === id; })[0]; }
  function nuovoId() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 7); }

  /* se il browser non permette di salvare, le fonti valgono per questa visita */
  var inMemoria = null;
  function leggiFonti() {
    if (inMemoria) return inMemoria;
    try {
      var l = JSON.parse(localStorage.getItem(FONTI));
      return Array.isArray(l) ? l.filter(function (f) { return f && typeof f.id === 'string'; }) : [];
    } catch (e) { return []; }
  }

  /* schede di personaggi e luoghi, raccolte per testo: { idTesto: [scheda] } */
  var SCHEDE = 'aldodadone.scrittura.schede', schedeInMemoria = null;
  function leggiSchede() {
    if (schedeInMemoria) return schedeInMemoria;
    try {
      var d = JSON.parse(localStorage.getItem(SCHEDE));
      return d && typeof d === 'object' && !Array.isArray(d) ? d : {};
    } catch (e) { return {}; }
  }

  function descrivi(d, spazio) {
    var testi = d.testi.filter(function (t) { return t.spazio === spazio; });
    return { testi: testi, corrente: d.correnti[spazio] || null, opzioni: d.opzioniDi[spazio], smistati: d.smistati };
  }

  window.ScritturaArchivio = {
    spazio: SPAZIO,
    entra: function (nome) {
      window.ScritturaArchivio.spazio = SPAZIO = nome;
      try { localStorage.setItem('aldodadone.scrittura.spazio', nome); } catch (e) { /* vale per questa visita */ }
    },
    /* un testo passa all'altro spazio, con tutto quello che ha */
    sposta: function (id, spazio) {
      cambia(function (d) {
        var v = trova(d, id);
        if (!v) return;
        if (d.correnti[v.spazio] === id) d.correnti[v.spazio] = null;
        v.spazio = spazio;
      });
    },
    smistamentoVisto: function () { try { cambia(function (d) { d.smistati = false; }); } catch (e) { /* si ripete la prossima volta */ } },
    tutti: function () { return leggi().testi; },
    schede: function (id) { var l = leggiSchede()[id]; return Array.isArray(l) ? l : []; },
    cambiaSchede: function (id, l) {
      var d = leggiSchede();
      if (l.length) d[id] = l; else delete d[id];
      try { localStorage.setItem(SCHEDE, JSON.stringify(d)); schedeInMemoria = null; } catch (e) { schedeInMemoria = d; }
    },
    schedeSalvate: function () { return !schedeInMemoria; },
    fonti: leggiFonti,
    fontiSalvate: function () { return !inMemoria; },
    /* rilegge prima di scrivere, come per i testi */
    cambiaFonti: function (fn) {
      var l = fn(leggiFonti());
      try { localStorage.setItem(FONTI, JSON.stringify(l)); inMemoria = null; } catch (e) { inMemoria = l; }
      return l;
    },
    leggi: function (spazio) { return descrivi(leggi(), spazio || SPAZIO); },
    nuovoId: nuovoId,
    voce: function (id) { return trova(leggi(), id); },
    contenuto: function (id) { try { return localStorage.getItem(TESTO + id) || ''; } catch (e) { return ''; } },
    /* lancia un errore se lo spazio è finito o il browser non permette di salvare */
    salva: function (t, html) {
      localStorage.setItem(TESTO + t.id, html);
      cambia(function (d) {
        var v = trova(d, t.id);
        if (!v) { v = { id: t.id, creato: t.creato || Date.now(), spazio: t.spazio || SPAZIO }; if (t.aspetto) v.aspetto = t.aspetto; d.testi.push(v); }
        v.titolo = t.titolo;
        v.parole = t.parole;
        v.modificato = t.modificato;
        if (v.spazio === SPAZIO) d.correnti[SPAZIO] = t.id;
      });
    },
    /* colori, carattere e copertina del progetto: non contano come una modifica al testo */
    aspetto: function (id, o) { return !!trova(cambia(function (d) { var v = trova(d, id); if (v) v.aspetto = o; }), id); },
    apri: function (id) { try { cambia(function (d) { d.correnti[SPAZIO] = id; }); } catch (e) { /* vale per questa visita */ } },
    elimina: function (id) {
      cambia(function (d) {
        d.testi = d.testi.filter(function (t) { return t.id !== id; });
        Object.keys(d.correnti).forEach(function (s) { if (d.correnti[s] === id) d.correnti[s] = null; });
      });
      localStorage.removeItem(TESTO + id);
    },
    opzioni: function (fn) { try { return cambia(function (d) { fn(d.opzioniDi[SPAZIO]); }).opzioniDi[SPAZIO]; } catch (e) { var o = leggi().opzioniDi[SPAZIO]; fn(o); return o; } }
  };
})();
