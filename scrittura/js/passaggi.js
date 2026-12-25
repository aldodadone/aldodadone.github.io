/* ==========================================================================
   I passaggi che tengono il filo: quello che si tocca diventa quello che si
   apre, e chiudendo torna al suo posto. Vale dentro una pagina e fra lo
   scaffale e il foglio. Come si muovono sta in animazioni.css.
   Dove il browser non conosce le «view transition», o con le animazioni
   spente, il cambio avviene subito e non manca niente.
   ========================================================================== */
(function () {
  'use strict';
  var radice = document.documentElement, messi = [], ultimo = null;

  function movimento() { return radice.dataset.animazioni !== 'no' && !matchMedia('(prefers-reduced-motion:reduce)').matches; }
  function siVede(e) {
    if (!e || !e.isConnected) return false;
    var r = e.getBoundingClientRect(), s = getComputedStyle(e);
    return r.width > 0 && r.height > 0 && r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth && s.visibility !== 'hidden';
  }
  function togli() { messi.forEach(function (e) { e.style.viewTransitionName = ''; e.style.removeProperty('view-transition-class'); }); messi = []; }
  function dai(e, nome) {
    if (!siVede(e)) return;
    e.style.viewTransitionName = nome;
    e.style.setProperty('view-transition-class', /^risposta-/.test(nome) ? 'risposta' : 'none');
    messi.push(e);
  }
  function inizia(t, tipo) {
    ultimo = t;
    radice.dataset.passaggio = tipo;
    t.ready.catch(function () { /* saltata: il contenuto è comunque cambiato */ });
    t.finished.catch(function () {}).then(function () {
      if (ultimo !== t) return;
      ultimo = null;
      togli();
      delete radice.dataset.passaggio;
    });
  }

  /* cambia: la funzione che cambia la pagina.
     coppie: { nome: [elemento di prima, funzione che trova quello di dopo] }
     tipo: avanti, indietro, o niente se non c'è una direzione */
  function passa(cambia, coppie, tipo) {
    if (!document.startViewTransition || !movimento()) { cambia(); return; }
    togli();
    Object.keys(coppie).forEach(function (n) { dai(coppie[n][0], n); });
    radice.dataset.passaggio = tipo || 'qui';
    inizia(document.startViewTransition(function () {
      togli();
      cambia();
      Object.keys(coppie).forEach(function (n) { dai(coppie[n][1](), n); });
    }), tipo || 'qui');
  }

  /* una finestra nasce da quello che si è toccato e ci torna chiudendosi */
  function apri(finestra, da, prepara) {
    /* se quello che si è toccato non si vede più, si parte dal pulsante unico */
    if (!siVede(da)) da = document.getElementById('tutto-apri');
    finestra.origine = da;
    passa(function () { if (prepara) prepara(); if (!finestra.open) finestra.showModal(); finestra.scrollTop = 0; }, { apre: [da, function () { return finestra; }] });
  }
  function chiudi(finestra) {
    if (!finestra.open) return;
    passa(function () { finestra.close(); }, { apre: [finestra, function () { return finestra.origine; }] });
  }
  function segui(finestra) {
    finestra.addEventListener('cancel', function (e) { if (e.target !== finestra) return; e.preventDefault(); chiudi(finestra); });
    finestra.addEventListener('click', function (e) { if (e.target === finestra || e.target.closest('[data-chiudi]')) chiudi(finestra); });
  }

  /* ---------- fra lo scaffale e il foglio ----------
     Ogni pagina dice chi parte e chi arriva: { parte: fn(indirizzo), arriva: fn(indirizzo) },
     che danno gli elementi { progetto, titolo }. */
  var pagina = null;
  function nomina(c) {
    if (!c) return false;
    dai(c.progetto, 'progetto');
    dai(c.titolo, 'titolo-progetto');
    return !!c.progetto;
  }
  function esce(verso) { togli(); if (pagina && movimento()) nomina(pagina.parte(verso || '')); }
  function entra(t, da) {
    if (!pagina || !movimento()) return;
    radice.dataset.passaggio = 'pagina';
    togli();
    if (nomina(pagina.arriva(da || ''))) inizia(t, 'pagina'); else delete radice.dataset.passaggio;
  }
  window.addEventListener('pageswap', function (e) { if (e.viewTransition) esce(e.activation && e.activation.entry && e.activation.entry.url); });
  window.addEventListener('pagereveal', function (e) {
    if (!e.viewTransition) return;
    var a = window.navigation && navigation.activation;
    entra(e.viewTransition, a && a.from && a.from.url);
  });
  /* tornando indietro la pagina è quella di prima: via i nomi rimasti */
  window.addEventListener('pageshow', function (e) { if (e.persisted && !ultimo) { togli(); delete radice.dataset.passaggio; } });

  window.ScritturaPassaggi = {
    passa: passa, apri: apri, chiudi: chiudi, segui: segui, esce: esce, entra: entra,
    pagina: function (p) { pagina = p; }
  };
})();
