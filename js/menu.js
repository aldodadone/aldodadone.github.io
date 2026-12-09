/* ==========================================================================
   menù a fumetto · comportamento uguale su tutte le pagine
   Il <details class="menu"> funziona già da solo: qui si aggiunge quello che
   il solo HTML non sa fare — chiudersi quando si clicca fuori, con Esc,
   quando si cambia pagina o quando la finestra torna larga da desktop.
   Senza JavaScript il menù resta apribile e chiudibile a mano.
   ========================================================================== */
(function () {
  'use strict';

  var LARGO = 1065;

  function tutti() {
    return [].slice.call(document.querySelectorAll('details.menu'));
  }

  function chiudi(d, fuoco) {
    if (!d.open) return;
    d.open = false;
    var s = d.querySelector('summary');
    if (s) {
      s.setAttribute('aria-expanded', 'false');
      if (fuoco) s.focus({ preventScroll: true });
    }
  }

  function chiudiTutti(tranne, fuoco) {
    tutti().forEach(function (d) {
      if (d !== tranne) chiudi(d, fuoco);
    });
  }

  function collega(d) {
    var s = d.querySelector('summary');
    if (!s) return;

    s.setAttribute('aria-expanded', d.open ? 'true' : 'false');

    s.addEventListener('click', function () {
      /* il clic sul summary apre o chiude: lo stato arriva al prossimo giro */
      window.setTimeout(function () {
        s.setAttribute('aria-expanded', d.open ? 'true' : 'false');
        if (d.open) chiudiTutti(d, false);
      }, 0);
    });

    d.addEventListener('toggle', function () {
      s.setAttribute('aria-expanded', d.open ? 'true' : 'false');
    });

    d.addEventListener('click', function (e) {
      var a = e.target.closest ? e.target.closest('a') : null;
      if (a) chiudi(d, false);
    });

    /* Esc chiude e riporta il fuoco sul pulsante */
    d.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && d.open) {
        e.stopPropagation();
        chiudi(d, true);
      }
    });

    /* frecce dentro il fumetto: si passa da una voce all'altra */
    d.addEventListener('keydown', function (e) {
      if (!d.open) return;
      if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
      var voci = [].slice.call(d.querySelectorAll('a'));
      var i = voci.indexOf(document.activeElement);
      if (i === -1) return;
      e.preventDefault();
      var prossimo = e.key === 'ArrowDown' ? i + 1 : i - 1;
      if (prossimo < 0) prossimo = voci.length - 1;
      if (prossimo >= voci.length) prossimo = 0;
      voci[prossimo].focus();
    });
  }

  function avvia() {
    tutti().forEach(collega);

    /* clic (o tocco) fuori dal fumetto */
    document.addEventListener('pointerdown', function (e) {
      tutti().forEach(function (d) {
        if (d.open && !d.contains(e.target)) chiudi(d, false);
      });
    }, true);

    /* Esc a livello di pagina, se il fuoco è finito altrove */
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') chiudiTutti(null, true);
    });

    /* tornando larghi il menù a tendina non serve più: si chiude */
    var mq = window.matchMedia('(min-width: ' + (LARGO + 1) + 'px)');
    function suCambio() {
      if (mq.matches) chiudiTutti(null, false);
    }
    if (mq.addEventListener) mq.addEventListener('change', suCambio);
    else if (mq.addListener) mq.addListener(suCambio);

    /* cambiando pagina con lo stesso documento in cache, si riparte chiusi */
    window.addEventListener('pageshow', function () { chiudiTutti(null, false); });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', avvia);
  } else {
    avvia();
  }
})();
