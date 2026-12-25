/* ==========================================================================
   Le versioni precedenti di ogni testo, nel browser di chi scrive (IndexedDB).
   Se ne salva una quando si ricomincia a scrivere, com'era il testo, e una ogni
   dieci minuti di lavoro. Quelle con un nome restano sempre; delle altre se ne
   tengono al massimo QUANTE, togliendo per prime le più ravvicinate.
   ========================================================================== */
(function () {
  'use strict';
  var A = window.ScritturaArchivio, P = window.ScritturaFoglio, D = window.ScritturaDocumento, C = window.ScritturaConfronto, crea = P.crea;
  function $(id) { return document.getElementById(id); }
  var OGNI = 10 * 60000, QUANTE = 40, RECENTI = 10, ORFANE = 30 * 86400000;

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

  /* ---------- salvataggio da sole ---------- */
  var ora = { id: null }; /* { id, base: com'era all'apertura, ultima: quando si è salvata l'ultima versione } */
  document.addEventListener('scrittura:aperto', function (e) {
    var c = P.contenuto();
    ora = { id: c.id, base: c.html.trim() ? c : null, quando: e.detail, ultima: Date.now() };
  });
  document.addEventListener('scrittura:salvato', function () {
    var c = P.contenuto(), fatto;
    if (c.id !== ora.id) ora = { id: c.id, base: null, ultima: Date.now() };
    if (ora.base) {
      if (ora.base.html === c.html) return;
      fatto = aggiungi(ora.base, ora.quando);
      ora.base = null;
      ora.ultima = Date.now();
    } else if (Date.now() - ora.ultima >= OGNI && c.html.trim()) {
      ora.ultima = Date.now();
      fatto = aggiungi(c);
    }
    if (fatto) fatto.catch(function () { /* spazio finito: il testo è comunque salvato */ });
  });

  /* le versioni dei testi eliminati spariscono dopo un mese, non subito: c'è chi ci ripensa */
  setTimeout(function () {
    apertura.then(function (db) {
      var vivi = A.tutti().map(function (t) { return t.id; });
      if (!db || !vivi.length) return;
      return fai('readonly', function (s) { return s.getAll(); }).then(function (l) {
        var via = l.filter(function (v) { return vivi.indexOf(v.testo) < 0 && Date.now() - v.quando > ORFANE; }).map(function (v) { return v.id; });
        return via.length ? togli(via) : null;
      });
    }).catch(function () { /* si riprova alla prossima visita */ });
  }, 5000);

  /* ---------- finestra ---------- */
  var finestra = $('finestra-versioni'), scelta = null;
  function giorno(ms) {
    var d = new Date(ms), oggi = new Date(), ieri = new Date(Date.now() - 86400000);
    var g = d.toDateString() === oggi.toDateString() ? 'Oggi' : d.toDateString() === ieri.toDateString() ? 'Ieri'
      : d.toLocaleDateString('it-IT', { day: 'numeric', month: 'long', year: d.getFullYear() === oggi.getFullYear() ? undefined : 'numeric' });
    return g + ', ' + d.toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit' });
  }
  function scarto(v) {
    var n = v.parole - quante(P.contenuto().html);
    return P.plurale(v.parole, 'parola', 'parole') + (n ? ' · ' + P.plurale(Math.abs(n), 'parola', 'parole') + (n > 0 ? ' in più' : ' in meno') + ' di adesso' : '');
  }
  function mostraElenco() {
    scelta = null;
    $('versioni-elenco').hidden = false;
    $('versioni-una').hidden = true;
    $('t-versioni').textContent = 'Versioni';
    return elenco(P.contenuto().id).then(function (l) {
      var ul = $('versioni');
      ul.textContent = '';
      $('versioni-esito').textContent = l.length
        ? 'Tocca una versione per vedere che cosa è cambiato, e se vuoi riprenderla.'
        : 'Qui non c’è ancora nessuna versione. Mentre scrivi ne salvo una ogni dieci minuti, e una ogni volta che riapri il testo e lo cambi.';
      l.forEach(function (v, i) {
        var li = crea('li'), b = crea('button', 'testo-apri versione');
        b.type = 'button';
        li.style.setProperty('--i', i);
        b.append(crea('b', '', v.nome || giorno(v.quando)), crea('span', '', (v.nome ? giorno(v.quando) + ' · ' : '') + scarto(v)));
        b.addEventListener('click', function () { mostraUna(v); });
        li.appendChild(b);
        ul.appendChild(li);
      });
    }).catch(function () { $('versioni-esito').textContent = 'Non riesco a leggere le versioni in questo browser.'; });
  }
  function mostraUna(v) {
    scelta = v;
    $('versioni-elenco').hidden = true;
    $('versioni-una').hidden = false;
    $('t-versioni').textContent = v.nome || giorno(v.quando);
    $('versione-dati').textContent = (v.nome ? giorno(v.quando) + ' · ' : '') + scarto(v);
    document.querySelector('input[name="versione-vista"][value="cambia"]').checked = true;
    mostraVista();
    finestra.scrollTop = 0;
    $('t-versioni').focus({ preventScroll: true });
  }
  function mostraVista() {
    var intero = document.querySelector('input[name="versione-vista"]:checked').value === 'intero', dove = $('versione-testo');
    dove.className = intero ? 'lettura-versione' : 'lettura-versione confronto';
    $('versione-legenda').hidden = intero;
    if (intero) { dove.innerHTML = D.pulisci(scelta.html); return; }
    var c = P.contenuto(), righe = C.confronta(scelta.html, c.html);
    if (righe.every(function (r) { return r.segno === '='; })) {
      dove.textContent = '';
      dove.appendChild(crea('p', 'uguali', scelta.titolo === c.titolo ? 'È uguale al testo di adesso.' : 'Cambia solo il titolo: era «' + (scelta.titolo || 'Senza titolo') + '».'));
    } else C.mostra(dove, righe, P.plurale);
  }
  [].forEach.call(document.querySelectorAll('input[name="versione-vista"]'), function (r) { r.addEventListener('change', mostraVista); });

  function riprendi(v) {
    var adesso = P.contenuto();
    /* prima si mette al sicuro la stesura di adesso */
    return aggiungi(adesso).then(function () {
      if (P.contenuto().html !== adesso.html) return;
      finestra.close();
      P.metti(v.titolo, D.pulisci(v.html));
      P.avvisa('Ho ripreso la versione di ' + giorno(v.quando).replace(/^\p{Lu}/u, function (x) { return x.toLowerCase(); }) + '.', 'Annulla', function () {
        if (P.contenuto().id === adesso.id) P.metti(adesso.titolo, adesso.html);
      });
    }).catch(function () { finestra.close(); P.avvisa('Non riesco a mettere al sicuro il testo di adesso, quindi non l’ho cambiato.'); });
  }
  $('apri-versioni').addEventListener('click', function () {
    P.salva();
    $('versione-nome').value = '';
    mostraElenco().then(function () { finestra.showModal(); finestra.scrollTop = 0; });
  });
  $('chiudi-versioni').addEventListener('click', function () { finestra.close(); });
  finestra.addEventListener('click', function (e) { if (e.target === finestra) finestra.close(); });
  $('versioni-indietro').addEventListener('click', function () { mostraElenco().then(function () { $('t-versioni').focus({ preventScroll: true }); }); });
  $('riprendi-versione').addEventListener('click', function () { riprendi(scelta); });
  $('modulo-versione').addEventListener('submit', function (e) {
    e.preventDefault();
    var c = P.contenuto(), campo = $('versione-nome');
    if (!c.html.trim()) { $('versioni-esito').textContent = 'Il foglio è ancora vuoto.'; return; }
    aggiungi(c, Date.now(), campo.value.trim() || 'Salvata da te').then(function () {
      campo.value = '';
      ora.ultima = Date.now();
      return mostraElenco();
    }).catch(function () { $('versioni-esito').textContent = 'Non riesco a salvarla: lo spazio di questo browser è finito.'; });
  });
})();
