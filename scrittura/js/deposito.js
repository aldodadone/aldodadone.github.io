/* ==========================================================================
   Dove stanno le versioni precedenti: IndexedDB, nel browser di chi scrive.
   Quelle con un nome restano sempre; delle altre se ne tengono al massimo
   QUANTE, togliendo per prime le più ravvicinate.
   ========================================================================== */
(function () {
  'use strict';
  var A = window.ScritturaArchivio, QUANTE = 40, RECENTI = 10;

  /* ---------- archivio ---------- */
  var memoria = null; /* se il browser non concede IndexedDB, valgono finché la pagina è aperta */
  var apertura = new Promise(function (si, no) {
    var r = indexedDB.open('aldodadone.scrittura', 1);
    r.onupgradeneeded = function () { r.result.createObjectStore('versioni', { keyPath: 'id' }).createIndex('testo', 'testo'); };
    r.onsuccess = function () { si(r.result); };
    r.onerror = r.onblocked = function () { no(r.error); };
  }).catch(function () { memoria = []; return null; });

  function fai(modo, fn) {
    return apertura.then(function (db) {
      return new Promise(function (si, no) {
        var t = db.transaction('versioni', modo), r = fn(t.objectStore('versioni'));
        t.oncomplete = function () { si(r && r.result); };
        t.onerror = t.onabort = function () { no(t.error); };
      });
    });
  }
  function elenco(testo) {
    return apertura.then(function (db) {
      return db ? fai('readonly', function (s) { return s.index('testo').getAll(testo); }) : memoria.filter(function (v) { return v.testo === testo; });
    }).then(function (l) { return l.sort(function (a, b) { return b.quando - a.quando; }); });
  }
  function scrivi(v) {
    return apertura.then(function (db) {
      if (db) return fai('readwrite', function (s) { return s.put(v); });
      memoria = memoria.filter(function (x) { return x.id !== v.id; }).concat(v);
    });
  }
  function togli(ids) {
    return apertura.then(function (db) {
      if (db) return fai('readwrite', function (s) { ids.forEach(function (id) { s.delete(id); }); });
      memoria = memoria.filter(function (v) { return ids.indexOf(v.id) < 0; });
    });
  }

  function quante(html) {
    var d = new DOMParser().parseFromString(html.replace(/<\/(?:p|h\d|li|blockquote)>|<br>/g, '$& '), 'text/html');
    return (d.body.textContent.match(/[\p{L}\p{N}]+(?:-[\p{L}\p{N}]+)*/gu) || []).length;
  }
  /* non si salva due volte di fila la stessa stesura */
  function aggiungi(c, quando, nome) {
    return elenco(c.id).then(function (l) {
      var u = l[0];
      if (u && u.html === c.html && u.titolo === c.titolo) {
        if (!nome) return u;
        u.nome = nome;
        return scrivi(u).then(function () { return u; });
      }
      var v = { id: A.nuovoId(), testo: c.id, quando: quando || Date.now(), titolo: c.titolo, html: c.html, parole: quante(c.html) };
      if (nome) v.nome = nome;
      return scrivi(v).then(function () { return sfoltisci([v].concat(l)); }).then(function () { return v; });
    });
  }
  function sfoltisci(l) {
    var libere = l.filter(function (v) { return !v.nome; }).sort(function (a, b) { return b.quando - a.quando; }), via = [];
    while (libere.length > QUANTE) {
      var k = RECENTI, poco = Infinity;
      for (var i = RECENTI; i < libere.length - 1; i++) {
        var vuoto = libere[i - 1].quando - libere[i + 1].quando;
        if (vuoto < poco) { poco = vuoto; k = i; }
      }
      via.push(libere.splice(k, 1)[0].id);
    }
    return via.length ? togli(via) : null;
  }

  window.ScritturaDeposito = {
    elenco: elenco, aggiungi: aggiungi, togli: togli, quante: quante,
    /* false se le versioni durano solo finché la pagina è aperta */
    dura: function () { return apertura.then(function (db) { return !!db; }); },
    tutte: function () { return apertura.then(function (db) { return db ? fai('readonly', function (s) { return s.getAll(); }) : []; }); }
  };
})();
