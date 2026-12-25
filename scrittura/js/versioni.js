/* ==========================================================================
   Le versioni precedenti di ogni testo (vedi deposito.js per dove stanno).
   Se ne salva una quando si ricomincia a scrivere, com'era il testo, e una ogni
   dieci minuti di lavoro.
   ========================================================================== */
(function () {
  'use strict';
  var A = window.ScritturaArchivio, T = window.ScritturaPassaggi, P = window.ScritturaFoglio, D = window.ScritturaDocumento, C = window.ScritturaConfronto, crea = P.crea;
  function $(id) { return document.getElementById(id); }
  var V = window.ScritturaDeposito, elenco = V.elenco, aggiungi = V.aggiungi, quante = V.quante;
  var OGNI = 10 * 60000, ORFANE = 30 * 86400000;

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
    V.tutte().then(function (l) {
      var vivi = A.tutti().map(function (t) { return t.id; });
      if (!vivi.length) return;
      var via = l.filter(function (v) { return vivi.indexOf(v.testo) < 0 && Date.now() - v.quando > ORFANE; }).map(function (v) { return v.id; });
      return via.length ? V.togli(via) : null;
    }).catch(function () { /* si riprova alla prossima visita */ });
  }, 5000);

  /* ---------- finestra ---------- */
  var finestra = $('finestra-versioni'), scelta = null;
  var giorno = window.ScritturaComune.giorno;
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
        b.addEventListener('click', function () {
          T.passa(function () { mostraUna(v); }, { finestra: [finestra, laFinestra], 'titolo-finestra': [b.querySelector('b'), ilTitolo], domanda: [$('versioni-elenco'), function () { return $('versioni-una'); }] }, 'avanti');
        });
        li.appendChild(b);
        ul.appendChild(li);
      });
    }).catch(function () { $('versioni-esito').textContent = 'Non riesco a leggere le versioni in questo browser.'; });
  }
  function laFinestra() { return finestra; }
  function ilTitolo() { return $('t-versioni'); }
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
    mostraElenco().then(function () { T.apri(finestra, $('apri-versioni')); });
  });
  $('chiudi-versioni').addEventListener('click', function () { T.chiudi(finestra); });
  T.segui(finestra);
  $('versioni-indietro').addEventListener('click', function () { 
    T.passa(function () {
      $('versioni-elenco').hidden = false;
      $('versioni-una').hidden = true;
      $('t-versioni').textContent = 'Versioni';
    }, { finestra: [finestra, laFinestra], domanda: [$('versioni-una'), function () { return $('versioni-elenco'); }] }, 'indietro');
    mostraElenco().then(function () { $('t-versioni').focus({ preventScroll: true }); });
  });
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
