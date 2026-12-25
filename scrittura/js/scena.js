/* ==========================================================================
   Le viste che nascono dal foglio: l'Albero e i Capitoli.
   Il foglio perde colore ma resta al suo posto; tornando, il cursore e la
   pagina sono dov'erano. Il tasto indietro del telefono risale di un passo,
   non lascia la storia.
   ========================================================================== */
(function () {
  'use strict';
  var P = window.ScritturaFoglio, radice = document.documentElement;
  function $(id) { return document.getElementById(id); }
  var viva = null, indietro = null, posto = null, segno = null, guardia = null, spegni = 0;
  var sotto = [document.querySelector('.barra'), document.querySelector('main'), $('tutto')];

  document.addEventListener('selectionchange', function () {
    var s = getSelection();
    if (!viva && s.rangeCount && P.foglio.contains(s.anchorNode) && P.foglio.contains(s.focusNode)) segno = s.getRangeAt(0).cloneRange();
  });
  document.addEventListener('focusin', function (e) { if (!viva && e.target.id === 'titolo') segno = null; });

  function ascolta() {
    if (!window.CloseWatcher) return;
    guardia = new window.CloseWatcher();
    guardia.onclose = function () { guardia = null; if (!viva) return; indietro(); if (viva) ascolta(); };
  }
  document.addEventListener('keydown', function (e) {
    if (!viva || e.key !== 'Escape') return;
    e.preventDefault();
    e.stopPropagation();
    indietro();
  }, true);

  /* nome: la classe che dice al foglio come farsi da parte */
  function entra(vista, nome, passo) {
    clearTimeout(spegni);
    [].forEach.call(document.querySelectorAll('.scena'), function (v) { if (v !== vista) v.hidden = true; });
    posto = { x: window.scrollX, y: window.scrollY };
    viva = vista;
    indietro = passo;
    P.mostraPannello(false);
    vista.hidden = false;
    void vista.offsetWidth; /* perché la dissolvenza parta */
    radice.classList.add('in-scena', nome);
    sotto.forEach(function (e) { e.inert = true; });
    ascolta();
  }
  /* dove: un punto del foglio in cui andare; senza, si torna dov'eravamo */
  function esci(nome, dove) {
    if (!viva) return;
    var vista = viva;
    viva = null;
    radice.classList.remove('in-scena', nome);
    sotto.forEach(function (e) { e.inert = false; });
    if (guardia) { guardia.destroy(); guardia = null; }
    if (!dove) {
      if (segno && segno.startContainer.isConnected && P.foglio.contains(segno.startContainer)) {
        P.foglio.focus({ preventScroll: true });
        var s = getSelection();
        s.removeAllRanges();
        s.addRange(segno);
      } else (P.stretto.matches ? $('tutto-apri') : $(nome === 'nell-albero' ? 'apri-albero' : 'apri-capitoli')).focus({ preventScroll: true });
      window.scrollTo({ left: posto.x, top: posto.y, behavior: 'instant' });
    } else {
      var r = dove.getBoundingClientRect();
      window.scrollBy({ top: r.top - Math.min(150, innerHeight * 0.2), behavior: 'instant' });
    }
    spegni = setTimeout(function () { vista.hidden = true; }, P.movimento() ? 950 : 0);
  }
  window.ScritturaScena = { entra: entra, esci: esci, viva: function () { return viva; } };
})();
