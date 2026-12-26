/* ==========================================================================
   Solo in Accademica: citare e fare un titolo senza lasciare la frase.
   - «(fre» propone «(Freire, 1970)», pallido davanti al cursore: Invio o un tocco.
     Dopo un cognome già fra le fonti propone l'anno: Tab o un tocco.
   - Una riga vuota, poche parole senza punto, Invio: è un titolo. Cancellando
     subito dopo torna testo.
   ========================================================================== */
(function () {
  'use strict';
  var A = window.ScritturaArchivio, F = window.ScritturaFonti, P = window.ScritturaFoglio, D = window.ScritturaDocumento, X = window.ScritturaStudio, crea = P.crea;
  var foglio = P.foglio, pagina = document.querySelector('.pagina'), eco = document.getElementById('eco'), voce = document.getElementById('eco-voce');
  var pronta = null; /* { nodo, da, a, pezzi, mostra, forte } */
  function qui() { return A.spazio === 'accademica'; }
  function pulita(t) { return t.toLocaleLowerCase('it').normalize('NFD').replace(/[\u0300-\u036f]/g, ''); }
  function parole(t) { return pulita(t).split(/[^\p{L}\p{N}]+/u).filter(Boolean); }
  function blocco(n) { while (n && n.parentNode !== foglio) n = n.parentNode; return n; }
  function vuoto(e) { return e && e.nodeName === 'P' && !e.textContent.trim(); }
  /* nella bibliografia non si cita e non si fanno titoli */
  function fraLeFonti(b) {
    while (b && b.nodeName !== 'H2' && b.nodeName !== 'H3') b = b.previousElementSibling;
    return !!b && D.BIBLIOGRAFIA.test(b.textContent.trim());
  }

  /* ---------- le parole pallide ---------- */
  function cerca(scritto) {
    var w = parole(scritto), fonti = A.fonti(), ett, trovata = null;
    if (!w.length || !/^\p{L}/u.test(w[0])) return null;
    ett = X.etichette(fonti);
    /* prima chi scrive, poi le parole del titolo: queste solo da quattro lettere in su, perché «(che» non proponga niente */
    [false, true].some(function (titolo) {
      if (titolo && w[0].length < 4) return false;
      trovata = fonti.filter(function (f) {
        var e = ett[f.id], k = parole(e.chi + ' ' + e.quando + (titolo ? ' ' + f.titolo : ''));
        return w.every(function (x) { return k.some(function (y) { return y.indexOf(x) === 0; }); });
      })[0];
      return !!trovata;
    });
    return trovata ? ett[trovata.id] : null;
  }
  function indovina() {
    var s = getSelection();
    if (!qui() || !s.rangeCount || !s.isCollapsed) return null;
    var n = s.anchorNode, a = s.anchorOffset;
    if (n.nodeType !== 3 || !foglio.contains(n)) return null;
    var b = blocco(n);
    if (!b || /^H/.test(b.nodeName) || fraLeFonti(b)) return null;
    var t = n.data.slice(0, a), m = t.match(/\(([^()]{2,80})$/), e;
    if (m) {
      e = cerca(m[1]);
      if (!e) return null;
      var intera = F.semplice(F.citazione(e, '')).slice(1), segue = pulita(intera).indexOf(pulita(m[1])) === 0;
      return { nodo: n, da: a - m[0].length, a: a + (n.data[a] === ')' ? 1 : 0), pezzi: F.citazione(e, ''), mostra: segue ? intera.slice(m[1].length) : ' ' + intera, forte: true };
    }
    if (!/\p{L}$/u.test(t) || /^[\p{L}\s]*\(/u.test(n.data.slice(a))) return null;
    var ett = X.etichette(A.fonti()), id = Object.keys(ett).filter(function (k) {
      var chi = ett[k].chiFrase;
      return chi.length > 3 && t.slice(-chi.length) === chi && !/[\p{L}\p{N}]$/u.test(t.slice(0, -chi.length));
    })[0];
    if (!id) return null;
    var anno = ' (' + ett[id].quando + ')';
    return { nodo: n, da: a, a: a, pezzi: [{ t: anno }], mostra: anno, forte: false };
  }
  function mostra() {
    pronta = document.activeElement === foglio && !pagina.style.transform ? indovina() : null; /* mentre la pagina si muove le misure sono false */
    var r = pronta && getSelection().getRangeAt(0).getClientRects()[0];
    if (!r) { nascondi(); return; }
    var stile = getComputedStyle(foglio), q = pagina.getBoundingClientRect(), f = foglio.getBoundingClientRect(), diNuovo = eco.hidden || eco.textContent !== pronta.mostra;
    eco.textContent = pronta.mostra;
    eco.style.fontFamily = stile.fontFamily;
    eco.style.fontSize = parseFloat(stile.fontSize) * (parseFloat(stile.getPropertyValue('--misura')) || 1) + 'px';
    eco.setAttribute('aria-label', 'Completa: ' + F.semplice(pronta.pezzi).trim());
    eco.hidden = false;
    if (diNuovo) voce.textContent = F.semplice(pronta.pezzi).trim() + (pronta.forte ? ', Invio per completare' : ', Tab per completare');
    /* in linea se c'è posto, se no appena sotto la riga */
    var largo = eco.offsetWidth, inLinea = !pronta.nodo.data.slice(pronta.a).trim() && r.right + largo <= f.right;
    eco.style.left = (inLinea ? r.right : fra(f.left, r.right, f.right - largo)) - q.left + 'px';
    eco.style.top = (inLinea ? r.top + (r.height - eco.offsetHeight) / 2 : r.bottom + 5) - q.top + 'px';
  }
  function fra(a, x, b) { return Math.max(a, Math.min(b, x)); }
  function nascondi() { pronta = null; eco.hidden = true; }
  function accetta() {
    var e = pronta, r = document.createRange();
    if (!e || !e.nodo.isConnected) { nascondi(); return; }
    nascondi();
    r.setStart(e.nodo, e.da);
    r.setEnd(e.nodo, Math.min(e.a, e.nodo.length));
    foglio.focus({ preventScroll: true });
    X.scrivi(r, e.pezzi);
    nascondi();
    voce.textContent = 'Citazione inserita.';
    if (X.componi()) P.avvisa('Ho messo la fonte in Bibliografia, in fondo.');
  }
  eco.addEventListener('mousedown', function (e) { e.preventDefault(); });
  eco.addEventListener('click', accetta);
  foglio.addEventListener('input', mostra);
  document.addEventListener('selectionchange', function () { if (!eco.hidden && document.activeElement !== eco) mostra(); });
  document.addEventListener('scrittura:posata', mostra);
  document.addEventListener('scrittura:aperto', nascondi);
  foglio.addEventListener('keydown', function (e) {
    if (!pronta) return;
    if (e.key === 'Tab' && !e.shiftKey) { e.preventDefault(); accetta(); }
    if (e.key === 'Escape') { e.preventDefault(); nascondi(); }
  });

  /* ---------- un titolo nasce scrivendo ---------- */
  var nato = null;
  function vaiIn(p) { getSelection().collapse(p, 0); }
  function rigaNuova() { var p = crea('p'); p.appendChild(document.createElement('br')); return p; }
  foglio.addEventListener('beforeinput', function (x) {
    var s = getSelection();
    if (!qui() || !s.rangeCount || !x.cancelable) return;
    if (x.inputType === 'insertParagraph' && pronta && pronta.forte) { x.preventDefault(); accetta(); return; }
    var b = s.isCollapsed && blocco(s.anchorNode);
    if (!b || b.nodeType !== 1) return;
    var sopra = b.previousElementSibling, sotto = b.nextElementSibling, t = b.textContent.trim();
    if (x.inputType === 'insertParagraph') {
      var r = document.createRange();
      r.selectNodeContents(b);
      r.setStart(s.anchorNode, s.anchorOffset);
      if (r.toString().trim()) return; /* il cursore è in mezzo alla riga */
      if (b.nodeName === 'H2' && vuoto(sotto)) { x.preventDefault(); vaiIn(sotto); return; }
      var stacco = sopra ? vuoto(sopra) : !sotto;
      if (b.nodeName !== 'P' || !stacco || !t || t.split(/\s+/).length > 8 || /[.,;:!?…»)]$/.test(t) || fraLeFonti(b)) return;
      x.preventDefault();
      document.execCommand('formatBlock', false, 'H2');
      nato = blocco(getSelection().anchorNode);
      if (sopra) sopra.remove();
      if (!vuoto(nato.nextElementSibling)) nato.after(rigaNuova());
      vaiIn(nato.nextElementSibling);
      if (P.movimento()) nato.animate([{ transform: 'scale(.86)', opacity: 0.4 }, { transform: 'none', opacity: 1 }], { duration: 480, easing: 'cubic-bezier(.25,.75,.25,1)' });
      voce.textContent = 'Nuova sezione: ' + t;
      P.cambiato();
    } else if (x.inputType === 'deleteContentBackward' && nato && sopra === nato && vuoto(b)) {
      x.preventDefault();
      var p = crea('p', '', nato.textContent);
      nato.replaceWith(p);
      nato = null;
      b.remove();
      getSelection().collapse(p.firstChild, p.textContent.length);
      P.cambiato();
    } else if (x.inputType.indexOf('insert') === 0) nato = null;
  });
})();
