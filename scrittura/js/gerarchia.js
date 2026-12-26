/* ==========================================================================
   Indietro vuol dire sempre su di un gradino, mai «al passo di prima»:

     progetti › capitoli › foglio › quello che ci si apre sopra
                                    (comandi, strumenti, schermo intero,
                                     albero › ramo › domanda)

   Il pulsante #su, il percorso in alto e il tasto indietro del telefono fanno la
   stessa cosa. Perché il telefono lo sappia, la cronologia del browser tiene una
   voce per gradino: { sem: a che altezza siamo }. Il gradino 0 sono i progetti.
   Nel foglio le finestre (dialog) il tasto indietro le chiude già da solo.
   ========================================================================== */
(function () {
  'use strict';
  function $(id) { return document.getElementById(id); }
  var SCAFFALE = /\/(index\.html)?([?#].*)?$/;
  function vieneDaiProgetti() {
    var n = window.navigation;
    if (n && n.currentEntry && n.entries) {
      var prima = n.entries()[n.currentEntry.index - 1];
      return !!prima && SCAFFALE.test(prima.url || '');
    }
    return !!document.referrer && new URL(document.referrer).origin === location.origin && SCAFFALE.test(document.referrer);
  }
  function legami(verso, fai) {
    document.addEventListener('click', function (e) {
      var a = e.target.closest('a[href]');
      if (!a || e.defaultPrevented || e.ctrlKey || e.metaKey || e.shiftKey || !verso.test(a.getAttribute('href'))) return;
      e.preventDefault();
      fai(a);
    });
  }

  /* ---------- la Guida: un gradino solo ---------- */
  var P = window.ScritturaFoglio;
  if (!$('foglio')) {
    legami(/^index\.html$/, function (a) { if (vieneDaiProgetti()) history.back(); else location.replace(a.getAttribute('href')); });
    legami(/^foglio\.html/, function (a) { location.replace(a.getAttribute('href')); });
    return;
  }

  /* ---------- il foglio ---------- */
  var radice = document.documentElement, C = window.ScritturaCapitoli, B = window.ScritturaAlbero, S = window.ScritturaScena;
  var su = $('su'), menu = $('tutto-menu'), pannello = $('pannello'), briciola = $('su-capitoli');

  /* i gradini da qui ai progetti, dal più alto: come si chiama quello sopra, e come ci si arriva */
  function gradini() {
    var l = [], capitoli = C.nome();
    if (C.aperti()) return [{ sopra: 'Progetti', sali: progetti }];
    if (C.ci()) l.push({}, { sopra: capitoli, sali: C.apri }); else l.push({ sopra: 'Progetti', sali: progetti });
    if (radice.classList.contains('concentra')) l.push({ sali: function () { $('concentra').click(); } });
    if (P.stretto.matches && pannello.classList.contains('aperto')) l.push({ sali: function () { P.mostraPannello(false, true); } });
    if (!menu.hidden) l.push({ sali: function () { $('tutto-apri').click(); } });
    if (window.ScritturaRiquadri.aperti()) l.push({ sali: function () { window.ScritturaRiquadri.chiudi(); } });
    for (var i = window.ScritturaAspetto.livelli(); i > 0; i--) l.push({ sali: window.ScritturaAspetto.indietro });
    B.gradini().forEach(function (nome) { l.push({ sopra: nome, sali: B.risali }); });
    return l;
  }
  function sali() { var l = gradini(); l[l.length - 1].sali(); }

  var altezza = 0, nostro = false, attesa = 0;
  function progetti() {
    if (!altezza) { location.replace('index.html'); return; }
    nostro = false;
    history.go(-altezza);
  }
  /* la cronologia segue quello che si vede */
  function allinea() {
    attesa = 0;
    if (nostro) return;
    var l = gradini(), h = l.length, cima = l[h - 1];
    while (altezza < h) history.pushState({ sem: ++altezza }, '');
    if (altezza > h) { nostro = true; history.go(h - altezza); }
    briciola.hidden = !C.ci();
    briciola.textContent = C.nome();
    su.hidden = !cima.sopra;
    if (cima.sopra) { su.lastElementChild.textContent = cima.sopra; su.setAttribute('aria-label', 'Su: ' + cima.sopra); }
  }
  function presto() { if (!attesa) attesa = setTimeout(allinea, 0); }
  window.addEventListener('popstate', function (e) {
    var h = e.state && e.state.sem;
    if (h === undefined || h === null) return;
    var passi = altezza - h;
    altezza = h;
    if (nostro) { nostro = false; presto(); return; }
    if (h === 0) { location.replace('index.html'); return; }
    var aperta = document.querySelector('dialog[open]');
    if (passi > 0 && aperta) { window.ScritturaPassaggi.chiudi(aperta); passi--; }
    while (passi-- > 0 && gradini().length > h) sali();
    presto();
  });

  var qui = history.state;
  if (qui && qui.sem) altezza = qui.sem; /* pagina ricaricata */
  else if (vieneDaiProgetti()) { altezza = 1; history.replaceState({ sem: 1 }, ''); }
  else history.replaceState({ sem: 0 }, ''); /* arrivando da fuori, sotto si mette un gradino per i progetti */

  su.addEventListener('click', sali);
  briciola.addEventListener('click', C.apri);
  legami(/^index\.html$/, progetti);
  new MutationObserver(presto).observe(radice, { attributes: true, attributeFilter: ['class'] });
  [menu, pannello].forEach(function (e) { new MutationObserver(presto).observe(e, { attributes: true, attributeFilter: ['class', 'hidden'] }); });
  ['scrittura:letto', 'scrittura:spazio', 'scrittura:gradino'].forEach(function (x) { document.addEventListener(x, presto); });
  window.addEventListener('pageshow', function (e) { if (e.persisted) { altezza = history.state && history.state.sem || 0; nostro = false; presto(); } });
  allinea();
})();
