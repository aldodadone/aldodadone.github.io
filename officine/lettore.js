/* ==========================================================================
   OFFICINE ASVA · lettore del modulo
   Trasforma il modulo di studio in pagine da sfogliare: una pagina per
   sezione, i puntini di posizione, l'indice di completamento e la memoria
   di quello che è già stato letto. Il testo non si tocca: cambia la forma.
   Lo stato vive in localStorage, non c'è nessun account.
   ========================================================================== */
(function (radice) {
  'use strict';

  var CHIAVE = 'officine:lettura';
  var ATTESA = 3000; /* una pagina conta come letta dopo tre secondi */

  function leggiTutto() {
    try {
      var grezzo = window.localStorage.getItem(CHIAVE);
      var dati = grezzo ? JSON.parse(grezzo) : {};
      return dati && typeof dati === 'object' ? dati : {};
    } catch (e) {
      return {};
    }
  }

  function scriviTutto(dati) {
    try { window.localStorage.setItem(CHIAVE, JSON.stringify(dati)); } catch (e) { /* modalità privata */ }
  }

  function statoUnita(n) {
    var tutti = leggiTutto();
    var u = tutti[n];
    if (!u || typeof u !== 'object') u = {};
    if (!Array.isArray(u.lette)) u.lette = [];
    if (typeof u.ultima !== 'number') u.ultima = 0;
    return u;
  }

  function segnaLetta(n, i) {
    var tutti = leggiTutto();
    var u = tutti[n] && typeof tutti[n] === 'object' ? tutti[n] : {};
    if (!Array.isArray(u.lette)) u.lette = [];
    if (u.lette.indexOf(i) === -1) u.lette.push(i);
    u.ultima = i;
    tutti[n] = u;
    scriviTutto(tutti);
    return u;
  }

  function salvaUltima(n, i) {
    var tutti = leggiTutto();
    var u = tutti[n] && typeof tutti[n] === 'object' ? tutti[n] : {};
    if (!Array.isArray(u.lette)) u.lette = [];
    u.ultima = i;
    tutti[n] = u;
    scriviTutto(tutti);
  }

  function monta(radice) {
    if (!radice || !radice.querySelector) return;
    var box = radice.querySelector('[data-lettore]');
    if (!box || box.getAttribute('data-montato') === '1') return;
    box.setAttribute('data-montato', '1');

    var n = Number(box.getAttribute('data-lettore'));
    if (!n) return;

    var pagine = [].slice.call(box.querySelectorAll('[data-pagina]'));
    var totale = pagine.length;
    if (!totale) return;

    var puntini = [].slice.call(box.querySelectorAll('.o-let__pallino'));
    var voci = [].slice.call(box.querySelectorAll('[data-voce]'));
    var indietro = box.querySelector('[data-indietro]');
    var avanti = box.querySelector('[data-avanti]');
    var leggiEl = box.querySelector('[data-lette]');
    var barra = box.querySelector('[data-barra-let]');
    var annuncio = box.querySelector('[data-annuncio]');
    var apri = box.querySelector('[data-apri]');
    var indice = box.querySelector('[data-indice]');
    var chiudi = box.querySelector('[data-chiudi-indice]');
    var velo = box.querySelector('[data-velo]');
    var area = box.querySelector('[data-pagine]');
    var contaIndice = box.querySelector('[data-conta-indice]');
    var contaIndice2 = box.querySelector('[data-indice-conta]');

    var corrente = 0;
    var timer = null;

    /* la forma dipende dalla larghezza vera del lettore, non da quella della
       finestra: la pagina lo tiene dentro una colonna stretta, quindi una
       media query sul viewport sbaglierebbe */
    function misuraLarghezza() {
      box.classList.toggle('is-largo', box.clientWidth >= 860);
    }
    misuraLarghezza();
    if (typeof window.ResizeObserver === 'function') {
      new window.ResizeObserver(misuraLarghezza).observe(box);
    } else {
      window.addEventListener('resize', misuraLarghezza);
    }

    function indiceDaHash() {
      var m = /^#m(\d+)-(\d+)$/.exec(window.location.hash || '');
      if (!m || Number(m[1]) !== n) return null;
      var i = Number(m[2]);
      return i >= 0 && i < totale ? i : null;
    }

    function titoloPagina(i) {
      var t = pagine[i].querySelector('.o-let__titolo');
      return t ? t.textContent.trim() : 'Pagina ' + (i + 1);
    }

    function aggiorna() {
      var stato = statoUnita(n);
      var lette = stato.lette.filter(function (i) { return i >= 0 && i < totale; });
      var numero = lette.length;

      if (leggiEl) leggiEl.textContent = numero + ' di ' + totale + (numero === 1 ? ' pagina letta' : ' pagine lette');
      if (barra) barra.style.width = Math.round((numero / totale) * 100) + '%';
      if (contaIndice) contaIndice.textContent = numero + '/' + totale;
      if (contaIndice2) contaIndice2.textContent = numero + '/' + totale;

      puntini.forEach(function (p, i) {
        p.classList.toggle('is-letta', lette.indexOf(i) !== -1);
        if (i === corrente) p.setAttribute('aria-current', 'true');
        else p.removeAttribute('aria-current');
      });

      voci.forEach(function (v, i) {
        v.classList.toggle('is-letta', lette.indexOf(i) !== -1);
        if (i === corrente) v.setAttribute('aria-current', 'true');
        else v.removeAttribute('aria-current');
        var ok = v.querySelector('[data-ok]');
        if (ok) ok.textContent = lette.indexOf(i) !== -1 ? '✓' : '';
      });
    }

    function programmaLettura() {
      window.clearTimeout(timer);
      timer = window.setTimeout(function () {
        segnaLetta(n, corrente);
        aggiorna();
      }, ATTESA);
    }

    function mostra(i) {
      if (i < 0 || i >= totale) return;
      corrente = i;

      pagine.forEach(function (p, j) {
        if (j === i) {
          p.hidden = false;
          p.classList.add('is-attiva');
        } else {
          p.hidden = true;
          p.classList.remove('is-attiva');
        }
      });

      if (area) area.scrollTop = 0;
      if (indietro) indietro.disabled = i === 0;
      if (avanti) avanti.disabled = i === totale - 1;

      if (annuncio) annuncio.textContent = 'Pagina ' + (i + 1) + ' di ' + totale + ': ' + titoloPagina(i);

      aggiorna();
      salvaUltima(n, i);
      programmaLettura();

      try {
        window.history.replaceState(null, '', '#m' + n + '-' + i);
      } catch (e) { /* file:// */ }
    }

    function vai(i) {
      /* scelto dall'indice: il foglio si chiude e il fuoco torna sul foglio
         di lettura, che è ancora al suo posto dopo la chiusura */
      var dalFoglio = box.classList.contains('is-indice');
      mostra(i);
      if (dalFoglio) {
        chiudiIndice(false);
        if (area) area.focus({ preventScroll: true });
      }
    }

    /* --- indice a foglio, su telefono --- */
    function apriIndice() {
      box.classList.add('is-indice');
      if (apri) apri.setAttribute('aria-expanded', 'true');
      if (indice) indice.focus({ preventScroll: true });
    }
    function chiudiIndice(restituisci) {
      box.classList.remove('is-indice');
      if (apri) {
        apri.setAttribute('aria-expanded', 'false');
        if (restituisci !== false) apri.focus({ preventScroll: true });
      }
    }

    if (apri) apri.addEventListener('click', function () { apriIndice(); });
    if (chiudi) chiudi.addEventListener('click', function () { chiudiIndice(); });
    if (velo) velo.addEventListener('click', function () { chiudiIndice(); });

    /* --- comandi --- */
    if (indietro) indietro.addEventListener('click', function () { vai(corrente - 1, true); });
    if (avanti) avanti.addEventListener('click', function () { vai(corrente + 1, true); });

    puntini.concat(voci).forEach(function (b) {
      b.addEventListener('click', function () { vai(Number(b.getAttribute('data-vai-pagina')), true); });
    });

    /* --- tastiera --- */
    box.addEventListener('keydown', function (e) {
      var t = e.target;
      var tag = t && t.tagName ? t.tagName.toLowerCase() : '';
      if (tag === 'input' || tag === 'textarea' || tag === 'select') return;
      if (e.key === 'ArrowRight') { e.preventDefault(); vai(corrente + 1, true); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); vai(corrente - 1, true); }
      else if (e.key === 'Escape' && box.classList.contains('is-indice')) { chiudiIndice(); }
    });

    /* --- swipe --- */
    var partenza = null;
    if (area) {
      area.addEventListener('pointerdown', function (e) {
        if (e.pointerType === 'mouse') return;
        partenza = { x: e.clientX, y: e.clientY };
      });
      area.addEventListener('pointerup', function (e) {
        if (!partenza) return;
        var dx = e.clientX - partenza.x;
        var dy = e.clientY - partenza.y;
        partenza = null;
        if (Math.abs(dx) > 48 && Math.abs(dy) < 60) {
          vai(dx < 0 ? corrente + 1 : corrente - 1, true);
        }
      });
    }

    /* --- hash e ritorno alla pagina lasciata --- */
    window.addEventListener('hashchange', function () {
      var i = indiceDaHash();
      if (i !== null && i !== corrente) mostra(i, false);
    });

    var iniziale = indiceDaHash();
    if (iniziale === null) {
      var stato = statoUnita(n);
      iniziale = stato.ultima >= 0 && stato.ultima < totale ? stato.ultima : 0;
    }
    mostra(iniziale, false);
  }

  radice.Lettore = { monta: monta };

  function avvia() {
    var pannello = document.getElementById('pannello');
    if (pannello) monta(pannello);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', avvia);
  } else {
    avvia();
  }
})(typeof window !== 'undefined' ? window : this);
