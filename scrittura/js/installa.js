/* ==========================================================================
   L'applicazione installata: funziona anche senza rete (vedi ../sw.js).
   I pulsanti [data-installa] compaiono solo se il browser sa installarla.
   ========================================================================== */
(function () {
  'use strict';
  var proposta = null, pulsanti = [].slice.call(document.querySelectorAll('[data-installa]'));
  var installata = window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;

  if ('serviceWorker' in navigator && window.isSecureContext) {
    navigator.serviceWorker.register('sw.js').catch(function () { /* si usa lo stesso, ma solo con la rete */ });
  }
  /* chi la installa ci tiene i testi: si chiede al browser di non cancellarli per fare spazio */
  if (installata && navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(function () {});

  function mostra(si) { pulsanti.forEach(function (b) { b.hidden = !si; }); }
  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    proposta = e;
    mostra(true);
  });
  window.addEventListener('appinstalled', function () { proposta = null; mostra(false); });
  pulsanti.forEach(function (b) {
    b.addEventListener('click', function () {
      if (!proposta) return;
      proposta.prompt();
      proposta = null; /* il browser la accetta una volta sola */
      mostra(false);
    });
  });
})();
