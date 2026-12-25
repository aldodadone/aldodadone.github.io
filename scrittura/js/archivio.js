/* ==========================================================================
   I testi restano nel browser di chi scrive (localStorage), mai altrove.
   Un elenco leggero e una voce per ogni testo, così salvare costa poco.
   ========================================================================== */
(function () {
  'use strict';
  var ELENCO = 'aldodadone.scrittura.v1';
  var TESTO = 'aldodadone.scrittura.testo.';
  var FONTI = 'aldodadone.scrittura.fonti';

  function vuoto() { return { testi: [], corrente: null, opzioni: { controllo: true, ignora: {} } }; }

  function leggi() {
    var d;
    try { d = JSON.parse(localStorage.getItem(ELENCO)); } catch (e) { d = null; }
    var v = vuoto();
    if (!d || typeof d !== 'object') return v;
    if (Array.isArray(d.testi)) v.testi = d.testi.filter(function (t) { return t && typeof t.id === 'string'; });
    v.corrente = d.corrente || null;
    if (d.opzioni) {
      v.opzioni.controllo = d.opzioni.controllo !== false;
      v.opzioni.ignora = d.opzioni.ignora || {};
    }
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

  window.ScritturaArchivio = {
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
    leggi: leggi,
    nuovoId: nuovoId,
    voce: function (id) { return trova(leggi(), id); },
    contenuto: function (id) { try { return localStorage.getItem(TESTO + id) || ''; } catch (e) { return ''; } },
    /* lancia un errore se lo spazio è finito o il browser non permette di salvare */
    salva: function (t, html) {
      localStorage.setItem(TESTO + t.id, html);
      cambia(function (d) {
        var v = trova(d, t.id);
        if (!v) { v = { id: t.id, creato: t.creato || Date.now() }; d.testi.push(v); }
        v.titolo = t.titolo;
        v.parole = t.parole;
        v.modificato = t.modificato;
        d.corrente = t.id;
      });
    },
    apri: function (id) { try { cambia(function (d) { d.corrente = id; }); } catch (e) { /* vale per questa visita */ } },
    elimina: function (id) {
      cambia(function (d) {
        d.testi = d.testi.filter(function (t) { return t.id !== id; });
        if (d.corrente === id) d.corrente = null;
      });
      localStorage.removeItem(TESTO + id);
    },
    opzioni: function (fn) { try { return cambia(function (d) { fn(d.opzioni); }).opzioni; } catch (e) { var o = leggi().opzioni; fn(o); return o; } }
  };
})();
