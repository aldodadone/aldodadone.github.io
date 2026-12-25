/* ==========================================================================
   Confronto fra due stesure: che cosa è stato tolto e che cosa aggiunto.
   Prima si allineano i paragrafi, poi le parole dentro quelli cambiati.
   ========================================================================== */
(function () {
  'use strict';
  var D = window.ScritturaDocumento, TANTE = 1200;

  function paragrafi(html) {
    var d = new DOMParser().parseFromString(D.pulisci(html), 'text/html');
    return [].map.call(d.body.querySelectorAll('p,h2,h3,li'), function (e) { return { t: e.textContent.replace(/\s+/g, ' ').trim(), titolo: /^H/.test(e.nodeName) }; })
      .filter(function (p) { return p.t; });
  }

  /* la più lunga sequenza in comune: [['=', a, b] | ['-', a] | ['+', b]] */
  function allinea(a, b, uguali) {
    var da = 0, finA = a.length, finB = b.length, testa = [], coda = [], i, j;
    while (da < finA && da < finB && uguali(a[da], b[da])) { testa.push(['=', a[da], b[da]]); da++; }
    while (finA > da && finB > da && uguali(a[finA - 1], b[finB - 1])) { finA--; finB--; coda.unshift(['=', a[finA], b[finB]]); }
    var n = finA - da, m = finB - da, mezzo = [];
    if (n * m > TANTE * TANTE) {
      for (i = da; i < finA; i++) mezzo.push(['-', a[i]]);
      for (j = da; j < finB; j++) mezzo.push(['+', b[j]]);
      return testa.concat(mezzo, coda);
    }
    var L = [];
    for (i = n; i >= 0; i--) {
      L[i] = new Uint16Array(m + 1);
      for (j = m - 1; j >= 0 && i < n; j--) L[i][j] = uguali(a[da + i], b[da + j]) ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
    }
    i = j = 0;
    while (i < n || j < m) {
      if (i < n && j < m && uguali(a[da + i], b[da + j])) { mezzo.push(['=', a[da + i], b[da + j]]); i++; j++; }
      else if (i < n && (j === m || L[i + 1][j] >= L[i][j + 1])) mezzo.push(['-', a[da + i++]]);
      else mezzo.push(['+', b[da + j++]]);
    }
    return testa.concat(mezzo, coda);
  }

  function pezzi(t) { return t.match(/[\p{L}\p{N}]+|\s+|[^\p{L}\p{N}\s]/gu) || []; }
  function somiglia(a, b) {
    var x = new Set(pezzi(a).filter(function (p) { return p.length > 2; })), y = pezzi(b).filter(function (p) { return p.length > 2; });
    return y.filter(function (p) { return x.has(p); }).length / Math.max(x.size, y.length, 1);
  }
  function dentro(a, b) {
    var esce = [];
    allinea(pezzi(a), pezzi(b), function (x, y) { return x === y; }).forEach(function (r) {
      var u = esce[esce.length - 1];
      if (u && u.segno === r[0]) u.t += r[1]; else esce.push({ segno: r[0], t: r[1] });
    });
    return esce;
  }

  /* [{ segno: '=' | '-' | '+' | '~', t, titolo, pezzi }] — «~» è un paragrafo ritoccato */
  function confronta(prima, dopo) {
    var righe = allinea(paragrafi(prima), paragrafi(dopo), function (x, y) { return x.t === y.t; }), esce = [], tolti = [], messi = [];
    function svuota() {
      tolti.forEach(function (p) {
        var k = messi.findIndex(function (q) { return somiglia(p.t, q.t) >= 0.4; });
        if (k < 0) { esce.push({ segno: '-', t: p.t, titolo: p.titolo }); return; }
        messi.splice(0, k).forEach(function (q) { esce.push({ segno: '+', t: q.t, titolo: q.titolo }); });
        var q = messi.shift();
        esce.push({ segno: '~', t: q.t, titolo: q.titolo, pezzi: dentro(p.t, q.t) });
      });
      messi.forEach(function (q) { esce.push({ segno: '+', t: q.t, titolo: q.titolo }); });
      tolti = []; messi = [];
    }
    righe.forEach(function (r) {
      if (r[0] === '-') tolti.push(r[1]);
      else if (r[0] === '+') messi.push(r[1]);
      else { svuota(); esce.push({ segno: '=', t: r[1].t, titolo: r[1].titolo }); }
    });
    svuota();
    return esce;
  }

  /* il confronto da leggere: i paragrafi uguali si riassumono in una riga */
  function mostra(dove, righe, plurale) {
    dove.textContent = '';
    var uguali = 0;
    function el(tag, classe, t) { var e = document.createElement(tag); if (classe) e.className = classe; if (t) e.textContent = t; return e; }
    function riassumi() {
      if (uguali) dove.appendChild(el('p', 'uguali', plurale(uguali, 'paragrafo uguale', 'paragrafi uguali')));
      uguali = 0;
    }
    righe.forEach(function (r) {
      if (r.segno === '=') { uguali++; return; }
      riassumi();
      var p = el('p', r.titolo ? 'titolo' : '');
      (r.pezzi || [{ segno: r.segno, t: r.t }]).forEach(function (x) {
        p.appendChild(x.segno === '=' ? document.createTextNode(x.t) : el(x.segno === '-' ? 'del' : 'ins', '', x.t));
      });
      dove.appendChild(p);
    });
    riassumi();
  }

  window.ScritturaConfronto = { confronta: confronta, mostra: mostra };
})();
