/* Galleria della pagina Grafica: filtri, pannelli, serie da scorrere e
   vista a tutto schermo. Senza JavaScript la pagina mostra tutto aperto. */
(function () {
  'use strict';
  var griglia = document.querySelector('.opere');
  if (!griglia) return;
  var en = (document.documentElement.lang || '').indexOf('en') === 0;
  var T = en ? { prima: 'Previous', dopo: 'Next', chiudi: 'Close', di: ' of ' }
             : { prima: 'Precedente', dopo: 'Successiva', chiudi: 'Chiudi', di: ' di ' };
  var calma = matchMedia('(prefers-reduced-motion: reduce)');
  function modo() { return calma.matches ? 'auto' : 'smooth'; }
  function tutti(sel, da) { return [].slice.call((da || document).querySelectorAll(sel)); }
  function icona(d) {
    return '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="' + d + '"/></svg>';
  }
  function tondo(nome, d) {
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'tondo';
    b.setAttribute('aria-label', nome); b.innerHTML = icona(d);
    return b;
  }
  var SX = 'M14.5 6l-6 6 6 6', DX = 'M9.5 6l6 6-6 6', X = 'M6 6l12 12M18 6L6 18';

  /* ---- scorrimento condiviso da pannelli e schermo intero ---- */
  function scorri(box, voci, comandi, dati) {
    var prima = tondo(T.prima, SX), dopo = tondo(T.dopo, DX);
    var testo = document.createElement('p');
    testo.innerHTML = '<span class="conto"></span><span class="dida"></span>';
    comandi.append(prima, dopo, testo);
    var conto = testo.firstChild, dida = testo.lastChild, ora = -1, meta = null, fermo;
    function centro(v) { return v.offsetLeft - box.offsetLeft + v.offsetWidth / 2; }
    /* se la serie entra tutta nello schermo non serve scorrere: niente frecce, solo i titoli */
    function adatta() {
      if (!box.clientWidth) return;
      var ferma = voci.length > 1 && box.scrollWidth <= box.clientWidth + 2;
      if (ferma === comandi.classList.contains('sola') || voci.length < 2) return;
      comandi.classList.toggle('sola', ferma);
      if (ferma) { dida.textContent = dati.map(function (d) { return d.testo; }).join(' · '); }
      else { var i = ora; ora = -1; mostra(i); }
    }
    function mostra(i) {
      if (i === ora) return;
      ora = i;
      conto.textContent = (i + 1) + T.di + voci.length;
      dida.textContent = dati[i].testo;
      dida.lang = dati[i].lang || '';
      if (!dati[i].lang) dida.removeAttribute('lang');
      prima.disabled = i === 0; dopo.disabled = i === voci.length - 1;
    }
    function leggi() {
      if (!box.clientWidth) return;
      var max = box.scrollWidth - box.clientWidth, i = 0, min = Infinity;
      if (max > 4 && box.scrollLeft >= max - 2) i = voci.length - 1;
      else if (box.scrollLeft > 2) {
        var c = box.scrollLeft + box.clientWidth / 2;
        voci.forEach(function (v, n) { var d = Math.abs(centro(v) - c); if (d < min) { min = d; i = n; } });
      }
      mostra(i);
    }
    function vai(i, subito) {
      i = Math.max(0, Math.min(voci.length - 1, i));
      meta = i; mostra(i);
      box.scrollTo({ left: centro(voci[i]) - box.clientWidth / 2, behavior: subito ? 'instant' : modo() });
      clearTimeout(fermo); fermo = setTimeout(function () { meta = null; }, 700);
    }
    box.addEventListener('scroll', function () {
      if (meta === null) requestAnimationFrame(leggi);
    }, { passive: true });
    box.addEventListener('pointerdown', function () { meta = null; });
    prima.addEventListener('click', function () { vai(ora - 1); });
    dopo.addEventListener('click', function () { vai(ora + 1); });
    mostra(0);
    if ('ResizeObserver' in window) new ResizeObserver(adatta).observe(box);
    return { vai: vai, indice: function () { return ora; }, passo: function (n) { vai(ora + n); } };
  }

  /* ---- schermo intero ---- */
  var schermo = document.createElement('dialog');
  schermo.className = 'schermo';
  document.body.appendChild(schermo);
  function ingrandisci(titolo, dati, i, alRitorno) {
    schermo.innerHTML = '<div class="barra"><p></p></div><div class="scena" tabindex="0"></div><div class="barra giu"></div>';
    schermo.classList.toggle('sola', dati.length < 2);
    schermo.setAttribute('aria-label', titolo);
    schermo.querySelector('p').textContent = titolo;
    var chiudi = tondo(T.chiudi, X), scena = schermo.querySelector('.scena');
    schermo.firstChild.appendChild(chiudi);
    var voci = dati.map(function (d) {
      var v = document.createElement('div'), im = document.createElement('img');
      im.loading = 'lazy'; im.width = d.w; im.height = d.h; im.alt = d.alt; im.src = d.src;
      v.appendChild(im); scena.appendChild(v); return v;
    });
    var s = scorri(scena, voci, schermo.lastChild, dati);
    chiudi.addEventListener('click', function () { schermo.close(); });
    scena.addEventListener('click', function (e) { if (e.target.tagName !== 'IMG') schermo.close(); });
    schermo.onkeydown = function (e) {
      if (e.key === 'ArrowLeft') { e.preventDefault(); s.passo(-1); }
      if (e.key === 'ArrowRight') { e.preventDefault(); s.passo(1); }
    };
    schermo.onclose = function () { var n = s.indice(); schermo.innerHTML = ''; alRitorno(n); };
    schermo.showModal();
    s.vai(i, true);
    chiudi.focus();
  }

  /* ---- serie dentro i pannelli ---- */
  function prepara(pannello) {
    if (pannello.pronto) return;
    pannello.pronto = true;
    var titolo = pannello.querySelector('h3').textContent;
    var serie = tutti('.serie', pannello);
    serie.forEach(function (s) {
      var nastro = s.querySelector('.nastro'), voci = tutti('figure', nastro), comandi = document.createElement('div');
      comandi.className = 'comandi' + (voci.length < 2 ? ' sola' : '');
      s.appendChild(comandi);
      var dati = voci.map(function (f) {
        var im = f.querySelector('img'), c = f.querySelector('figcaption');
        return { src: im.getAttribute('src'), alt: im.alt, w: im.getAttribute('width'), h: im.getAttribute('height'), testo: c.textContent, lang: c.lang };
      });
      s.giro = scorri(nastro, voci, comandi, dati);
      nastro.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowLeft') { e.preventDefault(); s.giro.passo(-1); }
        if (e.key === 'ArrowRight') { e.preventDefault(); s.giro.passo(1); }
      });
      voci.forEach(function (f, i) {
        var im = f.querySelector('img'), b = document.createElement('button');
        b.type = 'button'; b.tabIndex = -1;
        f.insertBefore(b, im); b.appendChild(im);
        b.addEventListener('click', function () {
          ingrandisci(titolo, dati, i, function (n) { s.giro.vai(n, true); nastro.focus({ preventScroll: true }); });
        });
      });
    });
    var scelte = tutti('.serie-scelta button', pannello);
    scelte.forEach(function (b, i) {
      b.addEventListener('click', function () {
        scelte.forEach(function (x, n) { x.setAttribute('aria-pressed', n === i); serie[n].hidden = n !== i; serie[n].classList.toggle('vista', n === i); });
        serie[i].giro.vai(0, true);
        b.scrollIntoView({ block: 'nearest', inline: 'center', behavior: modo() });
      });
    });
  }

  /* ---- apertura delle schede, una alla volta ---- */
  var bottoni = tutti('.opera-apri', griglia);
  function pannelloDi(b) { return document.getElementById(b.getAttribute('aria-controls')); }
  function stato(b, su) {
    b.setAttribute('aria-expanded', su);
    pannelloDi(b).classList.toggle('aperto', su);
  }
  var altra = document.querySelector('.lingua a');
  function indirizzo(id) {
    /* cambiando lingua si resta sul lavoro aperto */
    if (altra) altra.hash = id || '';
    history.replaceState(null, '', id ? '#' + id : location.pathname + location.search);
  }
  function chiudi(b, fuoco) {
    stato(b, false); indirizzo('');
    if (fuoco) { b.focus({ preventScroll: true }); b.parentNode.scrollIntoView({ block: 'nearest', behavior: modo() }); }
  }
  function apri(b, subito) {
    bottoni.forEach(function (x) { if (x !== b && x.getAttribute('aria-expanded') === 'true') stato(x, false); });
    var p = pannelloDi(b);
    prepara(p); stato(b, true); indirizzo(b.parentNode.id);
    p.scrollIntoView({ block: 'start', behavior: subito ? 'instant' : modo() });
  }
  bottoni.forEach(function (b) {
    b.addEventListener('click', function () {
      if (b.getAttribute('aria-expanded') === 'true') chiudi(b); else apri(b);
    });
    var p = pannelloDi(b);
    p.querySelector('.pannello-testa .tondo').addEventListener('click', function () { chiudi(b, true); });
    p.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !schermo.open) chiudi(b, true); });
  });

  /* ---- filtri per tema ---- */
  var filtri = tutti('.filtri button');
  function filtra(tema) {
    filtri.forEach(function (f) { f.setAttribute('aria-pressed', f.dataset.tema === tema); });
    bottoni.forEach(function (b) {
      var li = b.parentNode, via = tema !== '' && li.dataset.temi.split(' ').indexOf(tema) < 0;
      if (b.getAttribute('aria-expanded') === 'true') { stato(b, false); indirizzo(''); }
      li.hidden = via; pannelloDi(b).hidden = via;
    });
  }
  filtri.forEach(function (f) {
    f.addEventListener('click', function () {
      filtra(f.dataset.tema);
      f.scrollIntoView({ block: 'nearest', inline: 'center', behavior: modo() });
      var su = document.getElementById('lavori'), y = su.getBoundingClientRect().top;
      if (y < 0) su.scrollIntoView({ block: 'start', behavior: 'instant' });
    });
  });

  /* ---- link diretto a un lavoro: grafica.html#edulia ---- */
  function daIndirizzo() {
    var li = location.hash.length > 1 && document.getElementById(location.hash.slice(1));
    if (li && li.classList.contains('opera')) { filtra(''); apri(li.querySelector('.opera-apri'), true); }
  }
  window.addEventListener('hashchange', daIndirizzo);
  daIndirizzo();
  /* il browser va da sé all'ancora quando la pagina è carica: poi si torna al pannello */
  window.addEventListener('load', function () {
    var p = location.hash && griglia.querySelector('.pannello.aperto');
    if (p) setTimeout(function () { p.scrollIntoView({ block: 'start', behavior: 'instant' }); }, 60);
  });
})();
