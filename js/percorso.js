/* ==========================================================================
   Il percorso come linea del tempo orizzontale
   Una tappa alla volta: le più vecchie a sinistra, le più recenti a destra,
   si parte dalla più recente. L'anno sta in alto e cambia solo quando si
   passa a un anno diverso. In basso la linea, con le frecce ai due capi.
   Senza JavaScript resta l'elenco completo.
   ========================================================================== */
(function () {
  'use strict';

  var lista = document.querySelector('ol.percorso');
  if (!lista) return;

  var en = (document.documentElement.lang || '').indexOf('en') === 0;
  var T = en
    ? { prima: 'Earlier step', dopo: 'Later step', di: 'of', tappe: 'Career timeline' }
    : { prima: 'Tappa precedente', dopo: 'Tappa successiva', di: 'di', tappe: 'Linea del tempo del percorso' };

  var oggi = new Date().getFullYear();

  // l'anno di ogni tappa: il primo numero di quattro cifre, altrimenti oggi
  var tappe = [].slice.call(lista.children).map(function (li, i) {
    var q = li.querySelector('.quando');
    var m = q ? q.textContent.match(/\d{4}/) : null;
    return { li: li, anno: m ? +m[0] : oggi, ordine: i };
  });
  tappe.sort(function (a, b) { return a.anno - b.anno || a.ordine - b.ordine; });
  // l'anno grande sta già in alto: nella riga piccola resta solo il luogo
  tappe.forEach(function (t) {
    var q = t.li.querySelector('.quando');
    if (!q) return;
    var m = q.textContent.match(/^(\d{4})\s*·\s*(.+)$/);
    if (m && +m[1] === t.anno) q.textContent = m[2];
  });
  tappe.forEach(function (t) { lista.appendChild(t.li); });

  // struttura
  var scheda = document.createElement('div');
  scheda.className = 'lt-scheda';
  scheda.setAttribute('role', 'region');
  scheda.setAttribute('aria-roledescription', 'carousel');
  scheda.setAttribute('aria-label', T.tappe);
  scheda.tabIndex = 0;

  var anno = document.createElement('p');
  anno.className = 'lt-anno';
  anno.setAttribute('aria-hidden', 'true');
  var annoTesto = document.createElement('span');
  anno.appendChild(annoTesto);

  var vista = document.createElement('div');
  vista.className = 'lt-vista';

  var base = document.createElement('div');
  base.className = 'lt-base';
  var freccia = function (dir, etichetta, d) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'lt-freccia';
    b.setAttribute('aria-label', etichetta);
    b.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="' + d + '"/></svg>';
    b.addEventListener('click', function () { vai(attuale + dir); });
    return b;
  };
  var indietro = freccia(-1, T.prima, 'M14.5 6l-6 6 6 6');
  var avanti = freccia(1, T.dopo, 'M9.5 6l6 6-6 6');
  var linea = document.createElement('div');
  linea.className = 'lt-linea';
  linea.setAttribute('aria-hidden', 'true');
  var pieno = document.createElement('span');
  pieno.className = 'lt-pieno';
  linea.appendChild(pieno);
  var punti = tappe.map(function (t, i) {
    var p = document.createElement('i');
    p.style.left = (tappe.length > 1 ? (i / (tappe.length - 1)) * 100 : 50) + '%';
    linea.appendChild(p);
    return p;
  });
  var conta = document.createElement('p');
  conta.className = 'lt-conta';
  conta.setAttribute('aria-live', 'polite');

  base.appendChild(indietro);
  base.appendChild(linea);
  base.appendChild(avanti);

  lista.parentNode.insertBefore(scheda, lista);
  vista.appendChild(lista);
  scheda.appendChild(anno);
  scheda.appendChild(vista);
  scheda.appendChild(base);
  scheda.appendChild(conta);
  lista.classList.add('lt-tappe');
  document.documentElement.classList.add('lt-attiva');

  var M = window.Memoria, era = M && M.leggi('tappa');
  var attuale = tappe[era] ? era : tappe.length - 1;
  var annoMostrato = null;
  var fermo = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function altezza() {
    vista.style.height = tappe[attuale].li.offsetHeight + 'px';
  }

  function mostraAnno(a, dir) {
    if (a === annoMostrato) return;
    if (annoMostrato === null || fermo) {
      annoTesto.textContent = a;
      annoMostrato = a;
      return;
    }
    annoMostrato = a;
    anno.dataset.verso = dir > 0 ? 'avanti' : 'indietro';
    anno.classList.add('esce');
    window.setTimeout(function () {
      annoTesto.textContent = a;
      anno.classList.remove('esce');
      anno.classList.add('entra');
      requestAnimationFrame(function () {
        requestAnimationFrame(function () { anno.classList.remove('entra'); });
      });
    }, 220);
  }

  function vai(i) {
    if (i < 0 || i >= tappe.length) return;
    var dir = i - attuale;
    attuale = i;
    lista.style.transform = 'translateX(' + (-100 * i) + '%)';
    tappe.forEach(function (t, j) {
      t.li.setAttribute('aria-hidden', j === i ? 'false' : 'true');
      t.li.inert = j !== i;
    });
    punti.forEach(function (p, j) {
      p.classList.toggle('fatto', j <= i);
      p.classList.toggle('qui', j === i);
    });
    pieno.style.width = (tappe.length > 1 ? (i / (tappe.length - 1)) * 100 : 0) + '%';
    indietro.disabled = i === 0;
    avanti.disabled = i === tappe.length - 1;
    conta.textContent = (i + 1) + ' ' + T.di + ' ' + tappe.length;
    mostraAnno(tappe[i].anno, dir);
    altezza();
    if (dir && M) M.ricorda('tappa', i);
  }

  // tastiera e trascinamento col dito
  scheda.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') { e.preventDefault(); vai(attuale - 1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); vai(attuale + 1); }
  });
  var x0 = null;
  vista.addEventListener('pointerdown', function (e) { x0 = e.clientX; });
  vista.addEventListener('pointerup', function (e) {
    if (x0 === null) return;
    var dx = e.clientX - x0;
    x0 = null;
    if (Math.abs(dx) > 40) vai(attuale + (dx < 0 ? 1 : -1));
  });
  window.addEventListener('resize', altezza);

  vai(attuale);
  // dopo il primo disegno le transizioni possono partire
  requestAnimationFrame(function () { scheda.classList.add('pronta'); });
})();
