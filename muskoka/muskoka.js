/* Muskoka · © 2026 Aldo Dadone
   1. Caroselli orizzontali: le liste lunghe scorrono di lato, con frecce,
      punti e la scheda non visibile per intero leggermente attenuata.
   2. Animazioni d'entrata: ogni blocco appare una volta sola, quando entra
      nello schermo. Niente movimento continuo. */
(function () {
  'use strict';
  var calmo = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* sul telefono le spiegazioni dei concept partono chiuse: prima il grafico */
  if (window.matchMedia('(max-width: 600px)').matches) {
    var aperti = document.querySelectorAll('.dettagli[open]');
    for (var d = 0; d < aperti.length; d++) aperti[d].removeAttribute('open');
  }

  /* ---------- 1. caroselli ---------- */
  var FRECCIA = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg>';

  function carosello(box) {
    var binario = box.querySelector('.binario');
    if (!binario) return;
    var schede = Array.prototype.slice.call(binario.children);
    binario.setAttribute('tabindex', '0');
    schede.forEach(function (s, i) {
      s.setAttribute('role', 'group');
      s.setAttribute('aria-roledescription', 'slide');
      s.setAttribute('aria-label', (i + 1) + ' of ' + schede.length);
    });

    /* due stili: comandi sotto (punti + frecce) oppure solo due freccette
       ai lati, che compaiono quando c'è altro da quella parte */
    var minimi = box.getAttribute('data-comandi') === 'minimi';
    var comandi = document.createElement('div');
    if (minimi) {
      comandi.className = 'lati';
      comandi.innerHTML =
        '<div class="punti" hidden></div>' +
        '<button type="button" class="lato indietro" aria-label="Previous">' + FRECCIA + '</button>' +
        '<button type="button" class="lato avanti" aria-label="Next">' + FRECCIA + '</button>';
    } else {
      comandi.className = 'comandi';
      comandi.innerHTML =
        '<div class="punti" role="group" aria-label="Choose a slide"></div>' +
        '<div class="frecce">' +
        '<button type="button" class="freccia indietro" aria-label="Previous">' + FRECCIA + '</button>' +
        '<button type="button" class="freccia avanti" aria-label="Next">' + FRECCIA + '</button>' +
        '</div>';
    }
    box.appendChild(comandi);
    var punti = comandi.querySelector('.punti');
    var indietro = comandi.querySelector('.indietro');
    var avanti = comandi.querySelector('.avanti');

    function passo() {
      if (schede.length < 2) return binario.clientWidth;
      return schede[1].offsetLeft - schede[0].offsetLeft;
    }
    function perVista() {
      return Math.max(1, Math.round((binario.clientWidth + 2) / passo()));
    }
    function pagine() { return Math.ceil(schede.length / perVista()); }
    function vaiA(p) {
      var max = binario.scrollWidth - binario.clientWidth;
      var x = Math.min(max, p * perVista() * passo());
      binario.scrollTo({ left: x, behavior: calmo ? 'auto' : 'smooth' });
    }
    function paginaAttuale() {
      var max = binario.scrollWidth - binario.clientWidth;
      if (binario.scrollLeft >= max - 4) return pagine() - 1;
      return Math.round(binario.scrollLeft / (perVista() * passo()));
    }

    function costruisciPunti() {
      var n = pagine();
      punti.innerHTML = '';
      for (var i = 0; i < n; i++) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'punto';
        b.setAttribute('aria-label', 'Go to slide ' + (i + 1) + ' of ' + n);
        (function (k) { b.addEventListener('click', function () { vaiA(k); }); })(i);
        punti.appendChild(b);
      }
      box.classList.toggle('pieno', n < 2);
      aggiorna();
      segnaAttive();
    }

    function aggiorna() {
      var max = binario.scrollWidth - binario.clientWidth;
      indietro.disabled = binario.scrollLeft <= 4;
      avanti.disabled = binario.scrollLeft >= max - 4;
      var p = paginaAttuale();
      var bottoni = punti.children;
      for (var i = 0; i < bottoni.length; i++) {
        if (i === p) bottoni[i].setAttribute('aria-current', 'true');
        else bottoni[i].removeAttribute('aria-current');
      }
    }

    indietro.addEventListener('click', function () { vaiA(Math.max(0, paginaAttuale() - 1)); });
    avanti.addEventListener('click', function () { vaiA(Math.min(pagine() - 1, paginaAttuale() + 1)); });
    binario.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { e.preventDefault(); avanti.click(); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); indietro.click(); }
    });

    /* durante lo scorrimento si aggiornano solo frecce e punti; le schede
       cambiano stato una volta sola, quando lo scorrimento si è fermato */
    var attesa, fermo;
    binario.addEventListener('scroll', function () {
      cancelAnimationFrame(attesa);
      attesa = requestAnimationFrame(aggiorna);
      clearTimeout(fermo);
      fermo = setTimeout(segnaAttive, 140);
    }, { passive: true });
    binario.addEventListener('scrollend', function () {
      clearTimeout(fermo);
      segnaAttive();
    });

    /* schede di altezza molto diversa: il carosello prende l'altezza di
       quella in vista, così sotto le schede corte non resta un vuoto */
    var variabile = box.getAttribute('data-altezza') === 'variabile';
    function adatta(scheda) {
      var cs = getComputedStyle(binario);
      var extra = parseFloat(cs.paddingTop) + parseFloat(cs.paddingBottom);
      var h = (scheda.offsetHeight + extra) + 'px';
      if (binario.style.height !== h) binario.style.height = h;
    }

    /* le schede che si vedono per intero in orizzontale sono "attive";
       le altre si attenuano. Si calcola a ogni scorrimento. */
    function segnaAttive() {
      var r = binario.getBoundingClientRect();
      schede.forEach(function (s) {
        var q = s.getBoundingClientRect();
        var dentro = q.left >= r.left - 2 && q.right <= r.right + 2;
        s.classList.toggle('attiva', dentro);
        s.classList.toggle('lontana', !dentro);
        /* "vista" resta: grafici e icone si disegnano una volta e non si azzerano */
        if (dentro) s.classList.add('vista');
      });
      if (variabile) {
        var a = binario.querySelector('.attiva');
        if (a) adatta(a);
      }
    }

    if (variabile && 'ResizeObserver' in window) {
      /* se una scheda cambia altezza (es. si apre la spiegazione), il carosello la segue */
      var misura = new ResizeObserver(function () {
        var a = binario.querySelector('.attiva');
        if (a) adatta(a);
      });
      schede.forEach(function (s) { misura.observe(s); });
    }

    /* sul telefono la barra del browser che compare e scompare cambia solo
       l'altezza: si ricalcola solo quando cambia la larghezza */
    var ritardo, larghezza = window.innerWidth;
    window.addEventListener('resize', function () {
      if (window.innerWidth === larghezza) return;
      larghezza = window.innerWidth;
      clearTimeout(ritardo);
      ritardo = setTimeout(costruisciPunti, 150);
    });
    costruisciPunti();
  }

  var scatole = document.querySelectorAll('.carosello');
  for (var c = 0; c < scatole.length; c++) carosello(scatole[c]);

  /* ---------- 2. animazioni d'entrata ---------- */
  if (calmo || !('IntersectionObserver' in window)) {
    for (var k = 0; k < scatole.length; k++) scatole[k].classList.add('visibile');
    return;
  }

  var gruppi = [
    '.sezione h2', '.sezione .intro', '.tesi', '.onesta', '.carosello',
    '.extra', '.certificazioni', '.banda-lago', '.invito'
  ];
  var elementi = document.querySelectorAll(gruppi.join(','));
  for (var i = 0; i < elementi.length; i++) {
    var el = elementi[i];
    el.classList.add('rivela');
    var n = 0, p = el.previousElementSibling;
    while (p && n < 6) { if (p.tagName === el.tagName) n++; p = p.previousElementSibling; }
    el.style.setProperty('--ritardo', (el.classList.contains('carosello') ? 0 : n * 70) + 'ms');
  }
  document.documentElement.classList.add('anima');

  var osserva = new IntersectionObserver(function (voci) {
    voci.forEach(function (v) {
      if (!v.isIntersecting) return;
      v.target.classList.add('visibile');
      osserva.unobserve(v.target);
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });

  for (var j = 0; j < elementi.length; j++) osserva.observe(elementi[j]);
})();
