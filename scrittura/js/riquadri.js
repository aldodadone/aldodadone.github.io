/* ==========================================================================
   I tre riquadri in cima ai comandi li sceglie chi scrive, uno spazio per volta.
   Tenendone premuto uno, sotto compaiono i comandi che possono prenderne il
   posto. È uno scambio: quello che esce va dove stava quello che entra, così
   nessun comando si perde.
   ========================================================================== */
(function () {
  'use strict';
  var K = window.ScritturaComune, V = window.ScritturaAspetto, crea = K.crea, radice = document.documentElement;
  var menu = document.getElementById('tutto-menu'), voci = document.getElementById('tutto-voci'), cassetti = menu.querySelector('.cassetti');
  var CHIAVE = 'aldodadone.scrittura.riquadri', scelti = {}, aperto = null;
  try { scelti = JSON.parse(localStorage.getItem(CHIAVE)) || {}; } catch (e) { scelti = {}; }

  /* i comandi sono quelli già scritti nel menù, ognuno col suo posto di partenza */
  var tutti = [].slice.call(menu.querySelectorAll('.tessere>button,.cassetto-dentro button,.cassetti>[data-comando="aspetto"]'));
  var casa = tutti.map(function (b) { var s = document.createComment(''); b.before(s); return s; });
  function chiave(b) { return b.dataset.comando || b.dataset.strumento || b.dataset.scarica; }
  function nome(b) { return (b.querySelector('b') || b.querySelector('span')).textContent.trim(); }
  function diQui(b) { return !b.dataset.solo || b.dataset.solo === radice.dataset.spazio; }
  function inAlto() { return [].filter.call(voci.children, function (b) { return b.nodeName === 'BUTTON' && diQui(b); }); }

  function scambia(a, b) {
    var segno = document.createComment('');
    a.replaceWith(segno);
    b.replaceWith(a);
    segno.replaceWith(b);
  }
  function disponi() {
    casa.forEach(function (s, i) { s.after(tutti[i]); });
    var mie = scelti[radice.dataset.spazio];
    /* a schermo intero resta la disposizione di partenza, che ha il pulsante per uscire */
    if (Array.isArray(mie) && !radice.classList.contains('concentra')) mie.slice(0, 3).forEach(function (k, i) {
      var ora = inAlto()[i], b = tutti.filter(function (x) { return chiave(x) === k && diQui(x); })[0];
      if (b && b !== ora) scambia(ora, b);
    });
    tutti.forEach(function (b) { b.classList.toggle('cassetto-testa', b.parentNode === cassetti); });
    inAlto().forEach(function (b, i) { b.style.setProperty('--i', i); });
  }

  function apri(b) {
    if (aperto || radice.classList.contains('concentra')) return;
    var lista = crea('div', 'scambi'), alti = inAlto();
    lista.setAttribute('role', 'group');
    lista.setAttribute('aria-label', 'Al posto di ' + nome(b));
    tutti.filter(function (x) { return diQui(x) && alti.indexOf(x) < 0; }).forEach(function (x) {
      var s = crea('button');
      s.type = 'button';
      s.append(x.querySelector('svg').cloneNode(true), crea('span', '', nome(x)));
      s.addEventListener('click', function () { metti(alti.indexOf(b), chiave(x), s); });
      lista.appendChild(s);
    });
    if (scelti[radice.dataset.spazio]) {
      var r = crea('button', 'da-capo', 'Rimetti i tre di partenza');
      r.type = 'button';
      r.addEventListener('click', function () { delete scelti[radice.dataset.spazio]; ricorda(); chiudi(true); disponi(); inAlto()[0].focus({ preventScroll: true }); });
      lista.appendChild(r);
    }
    lista.addEventListener('click', function (e) { e.stopPropagation(); });
    aperto = { b: b, lista: lista };
    alti.forEach(function (x) { x.inert = x !== b; });
    b.classList.add('esce');
    b.setAttribute('aria-expanded', 'true');
    menu.classList.add('scambia');
    voci.after(lista);
    var da = b.getBoundingClientRect();
    V.anima(lista, function (q) { return { transform: 'translate(' + (da.left + da.width / 2 - q.left - q.width / 2) * .3 + 'px,' + (da.bottom - q.top) * .5 + 'px) scale(.8)' }; });
  }
  function chiudi(subito) {
    if (!aperto) return;
    var x = aperto;
    aperto = null;
    tutti.forEach(function (b) { b.inert = false; });
    x.b.classList.remove('esce');
    x.b.removeAttribute('aria-expanded');
    function via() { x.lista.remove(); if (!aperto) menu.classList.remove('scambia'); }
    if (subito) via(); else { x.lista.inert = true; V.riavvolgi(x.lista).then(via); }
  }
  function ricorda() { try { localStorage.setItem(CHIAVE, JSON.stringify(scelti)); } catch (e) { /* vale per questa visita */ } }
  function metti(i, k, da) {
    var l = inAlto().map(chiave), r = da.getBoundingClientRect();
    l[i] = k;
    scelti[radice.dataset.spazio] = l;
    ricorda();
    chiudi(true);
    disponi();
    var b = inAlto()[i], q = b.getBoundingClientRect();
    if (V.movimento()) b.animate([{ transform: 'translate(' + (r.left - q.left) + 'px,' + (r.top - q.top) + 'px)', opacity: .5 }, { transform: 'none', opacity: 1 }], { duration: 480, easing: 'cubic-bezier(.25,.75,.25,1)' });
    b.focus({ preventScroll: true });
  }

  tutti.forEach(function (b) { K.tieni(b, function () { if (b.parentNode === voci) apri(b); }, function () { return b.parentNode === voci && !radice.classList.contains('concentra'); }); });
  /* con la scelta aperta, toccare un riquadro la richiude */
  voci.addEventListener('click', function (e) { if (aperto) { e.stopPropagation(); e.preventDefault(); chiudi(); } });
  menu.addEventListener('keydown', function (e) { if (e.key === 'Escape' && aperto) { var b = aperto.b; e.preventDefault(); e.stopPropagation(); chiudi(); b.focus({ preventScroll: true }); } });
  document.addEventListener('scrittura:spazio', disponi);
  new MutationObserver(disponi).observe(document.getElementById('concentra'), { attributes: true, attributeFilter: ['aria-pressed'] });

  window.ScritturaRiquadri = { chiudi: chiudi, aperti: function () { return !!aperto; } };
})();
