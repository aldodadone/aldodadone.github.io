/* ==========================================================================
   Solo in Accademica: un foglio unico, che non si divide mai.
   - Scorrendo veloce la pagina si allontana e a destra compare il filo, con una
     tappa per sezione; rallentando torna vicina. Il filo si può anche tirare.
   - Accanto a ogni titolo c'è scritto a che punto è la sezione. «Da fare» e
     «In corso» vengono da sole, «Finita» la dice chi scrive: è data-stato="2"
     sul titolo, e viaggia con il testo.
   Una sezione è un Titolo (H2) con tutto quello che segue.
   ========================================================================== */
(function () {
  'use strict';
  var A = window.ScritturaArchivio, P = window.ScritturaFoglio, D = window.ScritturaDocumento, S = window.ScritturaScena, crea = P.crea;
  var foglio = P.foglio, pagina = document.querySelector('.pagina'), carta = document.querySelector('.carta');
  var filo = document.getElementById('filo'), segni = document.getElementById('segni');
  function qui() { return A.spazio === 'accademica' && !S.viva(); }
  function nome(h) { return h.textContent.trim().replace(/\s+/g, ' ') || 'Senza titolo'; }
  function fra(a, x, b) { return Math.max(a, Math.min(b, x)); }

  /* ---------- a che punto è ogni sezione ---------- */
  var NOMI = ['Da fare', 'In corso', 'Finita'];
  function stato(h) {
    for (var e = h.nextSibling; e && e.nodeName !== 'H2'; e = e.nextSibling) if (e.textContent.trim()) return h.dataset.stato === '2' ? 2 : 1;
    return 0;
  }
  function tocca(h) {
    var s = stato(h);
    if (s) {
      if (s === 2) delete h.dataset.stato; else h.dataset.stato = '2';
      P.cambiato();
      return;
    }
    /* vuota: si va a scriverla */
    var p = h.nextElementSibling;
    if (!p || p.nodeName === 'H2') { p = crea('p'); p.appendChild(document.createElement('br')); h.after(p); }
    foglio.focus({ preventScroll: true });
    getSelection().collapse(p, 0);
  }

  /* le tappe: { h, y: dov'è il titolo dall'inizio della pagina, s: a che punto è, fonti } */
  var tappe = [], pagY = 0, attesa = 0, visto = '';
  function presto() { if (!attesa) attesa = requestAnimationFrame(misura); }
  function misura() {
    attesa = 0;
    if (gira || cur.s !== 1 || !qui()) return; /* si riprova quando la pagina si posa */
    var r = pagina.getBoundingClientRect(), f = foglio.getBoundingClientRect();
    pagY = r.top + window.scrollY;
    tappe = [].filter.call(foglio.children, function (e) { return e.nodeName === 'H2'; }).map(function (h) {
      var q = h.getBoundingClientRect(), fonti = D.BIBLIOGRAFIA.test(h.textContent.trim());
      return { h: h, y: q.top - r.top, mezzo: (q.top + q.bottom) / 2 - r.top, nome: nome(h), fonti: fonti, s: fonti ? 'fonti' : stato(h) };
    });
    segni.style.width = f.right - r.left + 'px';
    filo.style.setProperty('--margine', P.stretto.matches ? '0px' : Math.max(0, document.documentElement.clientWidth - carta.getBoundingClientRect().right) + 'px');
    var impronta = tappe.map(function (t) { return t.s + t.nome; }).join('|');
    if (impronta !== visto) { visto = impronta; disegna(); }
    var i = 0;
    tappe.forEach(function (t) { if (!t.fonti) segni.children[i++].style.transform = 'translateY(' + (t.mezzo - 22) + 'px)'; });
    segna(dove());
  }
  function pulsante(dove, i) {
    var b = dove.children[i];
    if (b) return b;
    b = crea('button');
    b.type = 'button';
    b.addEventListener('mousedown', function (e) { e.preventDefault(); }); /* il cursore resta dov'è */
    dove.appendChild(b);
    return b;
  }
  function sfoltisci(dove, n) { while (dove.children.length > n) dove.lastChild.remove(); }
  function disegna() {
    var sezioni = tappe.filter(function (t) { return !t.fonti; });
    sezioni.forEach(function (t, i) {
      var b = pulsante(segni, i);
      if (!b.firstChild) b.appendChild(crea('b'));
      b.className = 's' + t.s;
      b.firstChild.textContent = NOMI[t.s];
      b.setAttribute('aria-label', NOMI[t.s] + ': ' + t.nome);
      b.title = ['Vai a scriverla', 'Segna come finita', 'Riapri'][t.s];
      b.onclick = function () { tocca(t.h); };
    });
    sfoltisci(segni, sezioni.length);
    var n = tappe.length > 1 ? tappe.length : 0;
    filo.hidden = !n;
    filo.style.setProperty('--n', n || 1);
    tappe.slice(0, n).forEach(function (t, i) {
      var b = pulsante(filo, i);
      if (!b.firstChild) b.append(crea('i'), crea('span'));
      b.className = t.fonti ? 'fonti' : 's' + t.s;
      b.lastChild.textContent = t.nome + (t.s === 2 ? ', finita' : '');
    });
    sfoltisci(filo, n);
    ultima = -1;
  }

  /* ---------- la distanza: una molla sola, si può interrompere in ogni momento ----------
     o: di quanto la pagina è spostata dal suo posto; s: quanto è lontana (1 vicina, 0.5 lontana) */
  var LONTANA = 0.5, cur = { o: 0, s: 1 }, meta = { o: 0, s: 1 }, gira = 0, prima = 0;
  /* sul telefono si accosta a sinistra, così i titoli lunghi ci stanno */
  function lato(s) { return P.stretto.matches ? -(pagLargo * (1 - s) / 2 - 20) * (1 - s) / (1 - LONTANA) : 0; }
  var pagLargo = 0;
  function applica() { pagina.style.transform = cur.s === 1 ? '' : 'translate(' + lato(cur.s) + 'px,' + cur.o + 'px) scale(' + cur.s + ')'; }
  function passo(t) {
    var k = 1 - Math.exp(-Math.min(40, t - prima || 16) / 105);
    prima = t;
    cur.o += (meta.o - cur.o) * k;
    cur.s += (meta.s - cur.s) * k;
    if (Math.abs(meta.o - cur.o) < 0.4 && Math.abs(meta.s - cur.s) < 0.0008) {
      cur = { o: meta.o, s: meta.s };
      gira = 0;
      applica();
      if (cur.s === 1) { misura(); document.dispatchEvent(new Event('scrittura:posata')); }
      return;
    }
    applica();
    gira = requestAnimationFrame(passo);
  }
  function verso(o, s) {
    meta = { o: o, s: s };
    if (gira || (cur.s === s && cur.o === o)) return;
    pagLargo = pagina.offsetWidth;
    prima = performance.now();
    gira = requestAnimationFrame(passo);
  }
  function lontana(si) { carta.classList.toggle('da-lontano', si); }

  var y0 = 0, t0 = 0, vel = 0, posa, scritto = 0;
  foglio.addEventListener('input', function () { scritto = performance.now(); });
  window.addEventListener('scroll', function () {
    if (!qui() || filo.hidden) return;
    var t = performance.now(), dt = t - t0, d = Math.abs(window.scrollY - y0);
    y0 = window.scrollY;
    t0 = t;
    segna(tira ? tira.i : dove());
    if (dt > 150 || dt < 1 || d > innerHeight) { vel = 0; return; } /* fermi da un po', o un salto fatto da un comando */
    vel += (d / dt - vel) * 0.25;
    if (t - scritto < 500) return; /* la pagina che segue chi scrive non è uno slancio */
    if (vel > 0.25 && !filo.classList.contains('moto')) { filo.classList.add('moto'); carta.classList.add('in-moto'); }
    clearTimeout(posa);
    posa = setTimeout(function () {
      vel = 0;
      lontana(false);
      verso(0, 1);
      posa = setTimeout(function () { filo.classList.remove('moto'); carta.classList.remove('in-moto'); }, 900);
    }, 140);
    if (!P.movimento()) return;
    var s = 1 - fra(0, (vel - 1) / 2.6, 1) * (1 - LONTANA), m = innerHeight * 0.45 - pagY + window.scrollY;
    lontana(s < 0.72);
    verso(m * (1 - s), s);
    if (cur.s < 0.999) { cur.o = m * (1 - cur.s); applica(); }
  }, { passive: true });

  /* ---------- il filo ---------- */
  var ultima = -1;
  function segna(q) {
    if (q === ultima) return;
    ultima = q;
    [].forEach.call(filo.children, function (b, i) {
      b.classList.toggle('qui', i === q);
      b.tabIndex = i === q ? 0 : -1;
      if (i === q) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current');
    });
  }
  /* la sezione che si sta guardando; in fondo alla pagina si guarda più in basso, se no le ultime non arriverebbero mai */
  function dove() {
    var resta = document.documentElement.scrollHeight - innerHeight - window.scrollY;
    var a = (window.scrollY + innerHeight * 0.35 + Math.max(0, innerHeight * 0.6 - resta) - pagY - cur.o) / cur.s, q = 0;
    tappe.forEach(function (t, i) { if (t.y < a) q = i; });
    return q;
  }
  function quota(y) { return pagY + y - innerHeight * 0.22; }
  function vai(i) { window.scrollTo({ top: quota(tappe[i].y), behavior: P.movimento() ? 'smooth' : 'instant' }); }

  var tira = null;
  function trascina(e) {
    var r = filo.getBoundingClientRect(), n = tappe.length - 1, x = fra(0, (e.clientY - r.top - 11) / (r.height - 22) * n, n), i = Math.floor(x);
    tira.i = Math.round(x);
    segna(tira.i);
    return tappe[i].y + (tappe[Math.min(n, i + 1)].y - tappe[i].y) * (x - i);
  }
  filo.addEventListener('pointerdown', function (e) {
    e.preventDefault();
    tira = { y: e.clientY, mosso: false, i: 0 };
    filo.setPointerCapture(e.pointerId);
    filo.classList.add('tiene');
    trascina(e);
  });
  filo.addEventListener('pointermove', function (e) {
    if (!tira || (!tira.mosso && Math.abs(e.clientY - tira.y) < 6)) return;
    tira.mosso = true;
    window.scrollTo({ top: quota(trascina(e)), behavior: 'instant' });
  });
  ['pointerup', 'pointercancel'].forEach(function (che) {
    filo.addEventListener(che, function () {
      if (!tira) return;
      var t = tira;
      tira = null;
      if (!t.mosso && che === 'pointerup') vai(t.i);
      setTimeout(function () { if (!tira) filo.classList.remove('tiene'); }, 700);
    });
  });
  filo.addEventListener('keydown', function (e) {
    var i = [].indexOf.call(filo.children, document.activeElement), n = tappe.length - 1;
    var j = { ArrowDown: i + 1, ArrowUp: i - 1, Home: 0, End: n }[e.key];
    if (i < 0) return;
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); vai(i); return; }
    if (j === undefined) return;
    e.preventDefault();
    filo.children[fra(0, j, n)].focus();
  });

  /* ---------- quando aggiornarsi ---------- */
  ['scrittura:conta', 'scrittura:spazio', 'scrittura:gradino'].forEach(function (x) { document.addEventListener(x, presto); });
  if (window.ResizeObserver) { var occhio = new ResizeObserver(presto); occhio.observe(foglio); occhio.observe(pagina); }
  window.addEventListener('resize', presto);
  window.ScritturaSezioni = { stato: stato, NOMI: NOMI };
})();
