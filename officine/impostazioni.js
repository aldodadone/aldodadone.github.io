/* ==========================================================================
   OFFICINE ASVA · impostazioni di lettura
   Si carica nell'intestazione delle pagine: applica subito testo, contrasto
   e movimento prima che la pagina venga disegnata, poi gestisce i comandi.
   ========================================================================== */
(function () {
  'use strict';

  var CHIAVE = 'officine-asva-impostazioni';
  var INIZIALI = { testo: 'normale', contrasto: 'normale', movimento: 'auto' };
  var CHIAVI = ['testo', 'contrasto', 'movimento'];

  function leggi() {
    var imp = { testo: INIZIALI.testo, contrasto: INIZIALI.contrasto, movimento: INIZIALI.movimento };
    try {
      var grezzo = window.localStorage.getItem(CHIAVE);
      if (grezzo) {
        var letto = JSON.parse(grezzo);
        CHIAVI.forEach(function (k) {
          if (letto && typeof letto[k] === 'string') imp[k] = letto[k];
        });
      }
    } catch (e) { /* modalità privata */ }
    return imp;
  }

  function applica(imp) {
    var radice = document.documentElement;
    CHIAVI.forEach(function (k) { radice.setAttribute('data-' + k, imp[k]); });
  }

  function salva(imp) {
    try { window.localStorage.setItem(CHIAVE, JSON.stringify(imp)); } catch (e) { /* nulla da fare */ }
  }

  var stato = leggi();
  applica(stato);

  /* sugli schermi stretti la fila delle pagine scorre di lato: quella in cui
     ci si trova deve restare in vista, senza scrolling a mano */
  document.addEventListener('DOMContentLoaded', function () {
    var corrente = document.querySelector('.o-nav a[aria-current="page"]');
    if (!corrente || !corrente.closest) return;
    var fila = corrente.closest('.o-nav');
    if (!fila || fila.scrollWidth <= fila.clientWidth) return;
    fila.scrollLeft = corrente.getBoundingClientRect().left - fila.getBoundingClientRect().left + fila.scrollLeft - 10;
  });

  document.addEventListener('DOMContentLoaded', function () {
    var modulo = document.getElementById('impostazioni');
    if (!modulo) return;

    var avviso = document.querySelector('[data-avviso-impostazioni]');

    function rifletti() {
      CHIAVI.forEach(function (k) {
        var campo = modulo.querySelector('input[name="' + k + '"][value="' + stato[k] + '"]');
        if (campo) campo.checked = true;
      });
    }
    rifletti();

    modulo.addEventListener('change', function (e) {
      var nome = e.target && e.target.name;
      if (!nome || CHIAVI.indexOf(nome) === -1) return;
      stato[nome] = e.target.value;
      salva(stato);
      applica(stato);
      if (avviso) avviso.textContent = 'Salvato su questo dispositivo.';
    });

    var ripristina = document.getElementById('ripristina-impostazioni');
    if (ripristina) {
      ripristina.addEventListener('click', function () {
        stato = { testo: INIZIALI.testo, contrasto: INIZIALI.contrasto, movimento: INIZIALI.movimento };
        salva(stato);
        applica(stato);
        rifletti();
        if (avviso) avviso.textContent = 'Impostazioni riportate ai valori iniziali.';
      });
    }
  });
})();
