/* ==========================================================================
   L'applicazione installata: funziona anche senza rete (vedi ../sw.js).
   - I pulsanti [data-installa] compaiono solo dove si può installare: aprono la
     finestra del browser o, in Safari che non ne ha una, spiegano come si fa.
   - L'invito sullo scaffale arriva dopo che si è scritto qualcosa; chiuso una
     volta, non torna.
   - Barra del telefono e schermata di avvio prendono il colore della palette.
   ========================================================================== */
(function () {
  'use strict';
  var INVITO = 'aldodadone.scrittura.invito', TINTA = 'semargine-tinta';
  var radice = document.documentElement, T = window.ScritturaPassaggi, proposta = null;
  var pulsanti = [].slice.call(document.querySelectorAll('[data-installa]')), invito = document.getElementById('invito-installa');
  var installata = window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  var ua = navigator.userAgent, tocco = navigator.maxTouchPoints > 1;
  /* l'iPad si presenta come un Mac, ma si tocca */
  var iphone = /iPhone|iPad|iPod/.test(ua) || /Macintosh/.test(ua) && tocco;
  var mac = !iphone && /Macintosh/.test(ua) && !/Chrome|Chromium|Firefox/.test(ua) && +(/Version\/(\d+)/.exec(ua) || [])[1] >= 17;

  if ('serviceWorker' in navigator && window.isSecureContext) {
    navigator.serviceWorker.register('sw.js').catch(function () { /* si usa lo stesso, ma solo con la rete */ });
  }
  /* chi la installa ci tiene i testi: si chiede al browser di non cancellarli per fare spazio */
  if (installata && navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(function () {});

  /* ---------- quando si può installare ---------- */
  function siPuo() { return !installata && (!!proposta || iphone || mac); }
  function scritto() { var A = window.ScritturaArchivio; return !!A && A.tutti().some(function (t) { return t.parole > 0; }); }
  function chiuso() { try { return localStorage.getItem(INVITO) === 'no'; } catch (e) { return false; } }
  function mostra() {
    pulsanti.forEach(function (b) { b.hidden = !siPuo(); });
    if (invito) invito.hidden = !siPuo() || chiuso() || !scritto();
  }
  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    proposta = e;
    mostra();
  });
  window.addEventListener('appinstalled', function () { proposta = null; installata = true; mostra(); });
  window.addEventListener('pageshow', mostra);
  pulsanti.forEach(function (b) {
    b.addEventListener('click', function () {
      if (!proposta) { if (siPuo()) spiega(b); return; }
      proposta.prompt();
      proposta = null; /* il browser la accetta una volta sola */
      mostra();
    });
  });
  if (invito) document.getElementById('chiudi-invito').addEventListener('click', function () {
    try { localStorage.setItem(INVITO, 'no'); } catch (e) { /* vale per questa visita */ }
    invito.hidden = true;
    document.getElementById('contenuto').querySelector('a').focus({ preventScroll: true });
  });

  /* ---------- Safari: si fa a mano, in tre tocchi ---------- */
  var finestra = null;
  function icona(d) { return '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round">' + d + '</svg>'; }
  function spiega(da) {
    if (!finestra) {
      var condividi = icona('<path d="M12 15V3.500M8 7l4-3.500L16 7M8 10.500H6.500A1.500 1.500 0 0 0 5 12v7a1.500 1.500 0 0 0 1.500 1.500h11A1.500 1.500 0 0 0 19 19v-7a1.500 1.500 0 0 0-1.500-1.500H16"/>');
      var piu = icona('<rect x="4" y="4" width="16" height="16" rx="4.500"/><path d="M12 8.500v7M8.500 12h7"/>'), fatto = icona('<path d="M5 12.500l4.500 4.500L19 7.500"/>');
      finestra = document.createElement('dialog');
      finestra.className = 'finestra finestra-installa';
      finestra.setAttribute('aria-labelledby', 't-installa');
      finestra.innerHTML = '<div class="finestra-testa"><h2 id="t-installa">Installa Semargine</h2><button type="button" class="tondo-chiudi" aria-label="Chiudi">' + icona('<path d="M6 6l12 12M18 6 6 18"/>') + '</button></div><ol>' +
        (iphone
          ? '<li>' + condividi + '<span>Tocca <b>Condividi</b>. Se non lo vedi, è nei tre puntini accanto all’indirizzo.</span></li><li>' + piu + '<span>Scorri e scegli <b>Aggiungi alla schermata Home</b>.</span></li><li>' + fatto + '<span>Tocca <b>Aggiungi</b>.</span></li>'
          : '<li>' + condividi + '<span>Apri il menu <b>Archivio</b> di Safari.</span></li><li>' + piu + '<span>Scegli <b>Aggiungi al Dock</b>.</span></li><li>' + fatto + '<span>Conferma con <b>Aggiungi</b>.</span></li>') +
        '</ol><p>L’app parte con lo scaffale vuoto. Quello che hai scritto in Safari resta lì: portalo con «Altri dispositivi».</p>';
      document.body.appendChild(finestra);
      finestra.querySelector('button').addEventListener('click', function () { if (T) T.chiudi(finestra); else finestra.close(); });
      if (T) T.segui(finestra);
    }
    if (T) T.apri(finestra, da); else finestra.showModal();
  }

  /* ---------- il colore della palette ----------
     La barra del telefono cambia subito. Per la schermata di avvio il colore si
     lascia a sw.js, che lo mette nel manifesto: vale da quando si installa. */
  var barre = [].slice.call(document.querySelectorAll('meta[name="theme-color"]')), ultima = '';
  function tingi() {
    var prova = document.createElement('i');
    prova.style.cssText = 'position:absolute;visibility:hidden;transition:none;background:var(--fondo)';
    document.body.appendChild(prova);
    var c = getComputedStyle(prova).backgroundColor.match(/\d+/g);
    prova.remove();
    if (!c || c.length !== 3) return;
    var tinta = '#' + c.map(function (n) { return (+n).toString(16).padStart(2, '0'); }).join('').toUpperCase();
    if (tinta === ultima) return;
    ultima = tinta;
    barre.forEach(function (m) { m.content = tinta; });
    /* nel foglio i colori possono essere quelli di un progetto solo */
    if (document.getElementById('foglio')) return;
    if (window.caches && window.isSecureContext) caches.open(TINTA).then(function (k) { return k.put('tinta', new Response(tinta)); }).catch(function () {});
  }
  new MutationObserver(tingi).observe(radice, { attributes: true, attributeFilter: ['data-colori', 'data-theme'] });
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', tingi);

  tingi();
  mostra();
})();
