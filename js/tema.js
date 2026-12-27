/* tema chiaro e scuro: la scelta resta su questo dispositivo */
(function () {
  'use strict';
  var CHIAVE = 'aldodadone.tema';

  function attuale() {
    var scelto = document.documentElement.dataset.theme;
    if (scelto === 'dark' || scelto === 'light') return scelto;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  function segna() {
    var t = attuale();
    var pulsanti = document.querySelectorAll('.tema');
    for (var i = 0; i < pulsanti.length; i++) {
      pulsanti[i].setAttribute('aria-pressed', t === 'dark' ? 'true' : 'false');
    }
  }

  function applica(t) {
    document.documentElement.dataset.theme = t;
    try {
      localStorage.setItem(CHIAVE, t === 'dark' ? 'scuro' : 'chiaro');
    } catch (e) {
      /* navigazione privata: vale solo per questa pagina */
    }
    segna();
  }

  function riprendi() {
    var t = null;
    try { t = localStorage.getItem(CHIAVE); } catch (e) { return; }
    if (t) document.documentElement.dataset.theme = t === 'scuro' ? 'dark' : 'light';
    else delete document.documentElement.dataset.theme;
    segna();
  }

  function avvia() {
    segna();
    var pulsanti = document.querySelectorAll('.tema');
    for (var i = 0; i < pulsanti.length; i++) {
      pulsanti[i].addEventListener('click', function () {
        applica(attuale() === 'dark' ? 'light' : 'dark');
      });
    }
    var mq = window.matchMedia('(prefers-color-scheme: dark)');
    var cambia = function () {
      if (!document.documentElement.dataset.theme) segna();
    };
    if (mq.addEventListener) mq.addEventListener('change', cambia);
    else if (mq.addListener) mq.addListener(cambia);
    /* il tema può cambiare altrove: in un'altra scheda, o in una pagina aperta
       dopo questa, che tornando indietro ricompare com'era */
    window.addEventListener('storage', function (e) { if (e.key === CHIAVE) riprendi(); });
    window.addEventListener('pageshow', function (e) { if (e.persisted) riprendi(); });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', avvia);
  } else {
    avvia();
  }
})();
