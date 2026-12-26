// Passaggi animati dell'esercitatore. Va caricato nell'<head>, prima degli altri.
//
// Fra due pagine il cambio è automatico: quello che hai toccato vola nel suo chip
// in alto, che dice dove sei. Dentro una pagina si chiama
//   window.passaggio(tipo, cambia, muovi)
//   tipo    avanti, indietro (stesso livello), dentro, fuori (un livello in più o
//           in meno), riordina (le cose cambiano posto)
//   cambia  la funzione che riscrive la pagina; fuoco e scorrimento vanno lì dentro
//   muovi   facoltativo: elementi da accompagnare dal vecchio al nuovo posto
// Dove il browser non sa animare, o la persona preferisce meno movimento, il
// cambio è immediato.
(function () {
  'use strict';
  var radice = document.documentElement;
  var calma = window.matchMedia('(prefers-reduced-motion: reduce)');
  var DA = 'aldodadone.passaggio.v1';
  var arrivo = 'onpagereveal' in window; // la pagina sta ancora entrando
  var turno = 0;
  var portati = null; // gli elementi scelti, per numero di chip
  var nominati = [];

  function fermo() {
    return calma.matches || radice.dataset.moto === 'fermo';
  }

  function nomina(el, nome) {
    el.style.viewTransitionName = nome;
    nominati.push(el);
  }

  function togliNomi() {
    nominati.forEach(function (el) { el.style.viewTransitionName = ''; });
    nominati = [];
  }

  function finito(transizione, fai) {
    transizione.finished.then(fai, fai);
  }

  window.passaggio = function (tipo, cambia, muovi) {
    if (fermo() || arrivo || !document.startViewTransition) {
      cambia();
      var palco = document.getElementById('palco');
      if (!fermo() && tipo !== 'riordina' && palco && palco.firstElementChild) {
        palco.firstElementChild.animate([{ opacity: 0 }, { opacity: 1 }], 220);
      }
      return;
    }
    var mio = ++turno;
    togliNomi();
    radice.dataset.passaggio = tipo;
    (muovi || []).forEach(function (el, k) { nomina(el, 'muovi-' + k); });
    var transizione = document.startViewTransition(cambia);
    transizione.ready.catch(function () { /* saltata: il cambio è già avvenuto */ });
    finito(transizione, function () {
      if (mio !== turno) return;
      delete radice.dataset.passaggio;
      togliNomi();
    });
  };

  // --- da una pagina all'altra ---
  function livello(indirizzo) {
    var parti = new URL(indirizzo).pathname.split('/studenti/')[1];
    if (parti === undefined) return -1;
    if (!parti || parti === 'index.html') return 0;
    return /(allenamento|prova|privata|ripasso)\.html$/.test(parti) ? 2 : 1;
  }
  function chip(n) {
    return document.querySelector('.posizione ol>li:nth-child(' + n + ')');
  }
  function siVede(el) {
    var r = el.getBoundingClientRect();
    return r.width > 0 && r.bottom > 0 && r.top < window.innerHeight;
  }
  function vola(el, n) {
    if (!siVede(el)) return;
    // un nome può stare su un elemento solo
    if (chip(n)) nomina(chip(n), 'none');
    nomina(el, 'passo-' + n);
  }
  function titolo(legame) {
    return legame.querySelector('h3,b') || legame;
  }

  // La scelta a frase porta più cose insieme: { 2: elemento, 3: elemento }
  window.passaggio.porta = function (scelte) {
    portati = scelte;
  };

  document.addEventListener('click', function (ev) {
    var legame = ev.target.closest && ev.target.closest('a.materia,a.argomento');
    if (!legame) return;
    portati = {};
    portati[livello(legame.href) + 1] = titolo(legame);
  }, true);

  window.addEventListener('pageswap', function (ev) {
    if (!ev.viewTransition) return;
    if (fermo()) { ev.viewTransition.skipTransition(); return; }
    var nomi = {};
    Object.keys(portati || {}).forEach(function (n) {
      var el = portati[n];
      nomi[n] = (el.selectedOptions ? el.selectedOptions[0] : el).textContent.trim();
      vola(el, n);
    });
    try {
      sessionStorage.setItem(DA, JSON.stringify({ da: location.href, nomi: nomi }));
    } catch (e) { /* senza memoria resta la dissolvenza */ }
  });

  window.addEventListener('pagereveal', function (ev) {
    // tornando indietro la pagina può essere quella di prima, con i nomi ancora addosso
    togliNomi();
    portati = null;
    arrivo = false;
    if (!ev.viewTransition) return;
    if (fermo()) { ev.viewTransition.skipTransition(); return; }
    var ricordo = {};
    try {
      ricordo = JSON.parse(sessionStorage.getItem(DA)) || {};
      sessionStorage.removeItem(DA);
    } catch (e) { /* niente da ricordare */ }
    var tipo = 'riordina';
    if (ricordo.da) {
      var prima = livello(ricordo.da);
      var ora = livello(location.href);
      if (ora > prima) tipo = 'dentro';
      if (ora < prima) {
        tipo = 'fuori';
        // si torna indietro: il chip rientra nella voce da cui era partito
        var via = new URL(ricordo.da);
        document.querySelectorAll('a.materia,a.argomento').forEach(function (a) {
          var u = new URL(a.href);
          if (u.pathname !== via.pathname) return;
          if (['a', 'm'].some(function (k) { return u.searchParams.get(k) !== via.searchParams.get(k); })) return;
          vola(titolo(a), livello(a.href) + 1);
        });
      }
      // il nome scelto è già nel chip, senza aspettare i dati
      Object.keys(ricordo.nomi || {}).forEach(function (n) {
        var posto = chip(n) && chip(n).querySelector('[aria-current="page"]');
        var nome = ricordo.nomi[n];
        if (posto && ora > prima && nome) posto.textContent = nome.charAt(0).toUpperCase() + nome.slice(1);
      });
    }
    arrivo = true;
    radice.dataset.arrivo = 'si';
    radice.dataset.passaggio = tipo;
    finito(ev.viewTransition, function () {
      arrivo = false;
      delete radice.dataset.passaggio;
      togliNomi();
    });
  });
})();
