/* ==========================================================================
   Su telefono e tablet i comandi stanno in un pulsante solo, in basso,
   a destra o a sinistra. Temi, suoni e radio passano nelle impostazioni.
   ========================================================================== */
(function () {
  'use strict';
  var P = window.ScritturaFoglio, radice = document.documentElement;
  function $(id) { return document.getElementById(id); }

  var apri = $('tutto-apri'), menu = $('tutto-menu'), voci = $('tutto-voci'), cassetti = [].slice.call(menu.querySelectorAll('.cassetto'));
  var impostazioni = $('finestra-impostazioni');

  function mostra(si) {
    if (menu.hidden === !si) return;
    menu.hidden = !si;
    apri.setAttribute('aria-expanded', si ? 'true' : 'false');
    apri.setAttribute('aria-label', si ? 'Chiudi i comandi' : 'Apri i comandi');
    apriCassetto(null);
    window.ScritturaRiquadri.chiudi(true);
  }
  [].forEach.call(menu.querySelectorAll('.tessere>button,.cassetti>*'), function (b, i) { b.style.setProperty('--i', i); });
  /* un cassetto alla volta: quello aperto resta in luce, il resto si attenua */
  function apriCassetto(c) {
    cassetti.forEach(function (x) {
      var si = x === c;
      x.classList.toggle('aperto', si);
      x.firstElementChild.setAttribute('aria-expanded', si ? 'true' : 'false');
      x.lastElementChild.hidden = !si;
    });
    menu.classList.toggle('sceglie', !!c);
  }
  apri.addEventListener('click', function () { if (window.ScritturaAspetto.livelli()) window.ScritturaAspetto.chiudi(); else mostra(menu.hidden); });
  document.addEventListener('pointerdown', function (e) { if (!$('tutto').contains(e.target)) mostra(false); });
  $('tutto').addEventListener('keydown', function (e) {
    if (e.key !== 'Escape' || menu.hidden) return;
    e.preventDefault();
    mostra(false);
    apri.focus();
  });

  var COMANDI = {
    testi: function () { $('apri-testi').click(); },
    nuovo: function () { $('nuovo').click(); },
    versioni: function () { $('apri-versioni').click(); },
    dispositivo: function () { $('apri-dispositivo').click(); },
    capitoli: function () { $('apri-capitoli').click(); },
    albero: function () { $('apri-albero').click(); },
    aspetto: function () { $('apri-aspetto').click(); },
    concentra: function () { $('concentra').click(); },
    impostazioni: function () { window.ScritturaPassaggi.apri(impostazioni, apri); }
  };
  menu.addEventListener('click', function (e) {
    var b = e.target.closest('button');
    if (!b) return;
    if (b.hasAttribute('aria-controls')) { apriCassetto(b.getAttribute('aria-expanded') === 'true' ? null : b.parentNode); return; }
    mostra(false);
    if (b.dataset.strumento) { P.linguetta(b.dataset.strumento); P.mostraPannello(true); }
    else if (COMANDI[b.dataset.comando]) COMANDI[b.dataset.comando]();
  });
  new MutationObserver(function () {
    $('tutto-concentra').lastElementChild.textContent = $('concentra').getAttribute('aria-pressed') === 'true' ? 'Esci' : 'Schermo intero';
  }).observe($('concentra'), { attributes: true, attributeFilter: ['aria-pressed'] });

  /* ---------- impostazioni ---------- */
  $('chiudi-impostazioni').addEventListener('click', function () { window.ScritturaPassaggi.chiudi(impostazioni); });
  window.ScritturaPassaggi.segui(impostazioni);

  var MANO = 'aldodadone.scrittura.mano';
  [].forEach.call(document.querySelectorAll('input[name="mano"]'), function (r) {
    r.checked = r.value === (radice.dataset.mano || 'destra');
    r.addEventListener('change', function () {
      radice.dataset.mano = r.value;
      try { localStorage.setItem(MANO, r.value); } catch (e) { /* vale per questa visita */ }
    });
  });

  /* ---------- aspetto del testo, correttore, obiettivo ---------- */
  var PREFERENZE = 'aldodadone.scrittura.preferenze', scelte = {};
  try { scelte = JSON.parse(localStorage.getItem(PREFERENZE)) || {}; } catch (e) { scelte = {}; }
  function ricorda(k, v) {
    scelte[k] = v;
    try { localStorage.setItem(PREFERENZE, JSON.stringify(scelte)); } catch (e) { /* vale per questa visita */ }
  }
  /* «spazio» fra le righe diventa data-righe: data-spazio dice se si è in Creativa o in Accademica */
  ['misura', 'carattere', 'spazio'].forEach(function (k) {
    var attributo = k === 'spazio' ? 'data-righe' : 'data-' + k;
    if (scelte[k]) radice.setAttribute(attributo, scelte[k]);
    [].forEach.call(document.querySelectorAll('input[name="' + k + '"]'), function (r) {
      if (scelte[k]) r.checked = r.value === scelte[k];
      r.addEventListener('change', function () { radice.setAttribute(attributo, r.value); ricorda(k, r.value); });
    });
  });

  /* ---------- l'aspetto del progetto aperto ----------
     Vince su quello di tutta l'app, solo per le cose che il progetto ha scelto. */
  var V = window.ScritturaAspetto, suo = {};
  function applica(o) {
    var g = V.generali(), e = Object.assign({}, g, o);
    suo = o;
    radice.dataset.colori = e.colori;
    var tema = o.luce || g.tema;
    if (tema) radice.dataset.theme = tema === 'scuro' ? 'dark' : 'light'; else delete radice.dataset.theme;
    radice.dataset.carattere = e.carattere;
    radice.dataset.pagina = e.pagina;
    ['colori', 'carattere'].forEach(function (k) { [].forEach.call(document.querySelectorAll('input[name="' + k + '"]'), function (r) { r.checked = r.value === e[k]; }); });
    [].forEach.call(document.querySelectorAll('.tema'), function (b) { b.setAttribute('aria-pressed', e.luce === 'scuro' ? 'true' : 'false'); });
    document.dispatchEvent(new CustomEvent('scrittura:aspetto', { detail: e }));
  }
  document.addEventListener('scrittura:aperto', function () { V.chiudi(); applica(V.di(P.testoId())); });
  /* un foglio nuovo, o una copia: quello scelto prima di salvarlo passa nell'archivio */
  document.addEventListener('scrittura:salvato', function () { var id = P.testoId(); if (Object.keys(suo).length && !Object.keys(window.ScritturaArchivio.voce(id).aspetto || {}).length) V.scrivi(id, suo); });
  /* le impostazioni toccano quello che si vede: se il progetto ha la sua scelta, cambia quella */
  function mio(k, v) { var o = Object.assign({}, suo); o[k] = v; V.scrivi(P.testoId(), o); applica(o); }
  document.addEventListener('change', function (e) {
    var k = e.target.name;
    if ((k === 'colori' || k === 'carattere') && suo[k]) { e.stopPropagation(); mio(k, e.target.value); }
  }, true);
  document.addEventListener('click', function (e) {
    if (!suo.luce || !e.target.closest('.tema')) return;
    e.stopPropagation();
    mio('luce', suo.luce === 'scuro' ? 'chiaro' : 'scuro');
  }, true);
  $('apri-aspetto').addEventListener('click', function () {
    var stretto = P.stretto.matches, da = stretto ? apri : this;
    V.apri({
      id: P.testoId(), nome: 'questo progetto', origine: da, subito: 'atmosfera',
      posa: function (p) {
        var r = da.getBoundingClientRect(), sinistra = stretto && radice.dataset.mano === 'sinistra', s = p.style;
        s.width = Math.min(220, innerWidth - 32) + 'px';
        s.left = sinistra ? r.left + 'px' : !stretto ? Math.max(12, Math.min(r.left, innerWidth - 232)) + 'px' : '';
        s.right = stretto && !sinistra ? innerWidth - r.right + 'px' : '';
        s.maxHeight = (stretto ? r.top : innerHeight - r.bottom) - 24 + 'px';
        s[stretto ? 'bottom' : 'top'] = (stretto ? innerHeight - r.top : r.bottom) + 12 + 'px';
      },
      dopo: function (o, cosa) { applica(o); if (cosa === 'suono') P.soloSuono(o.suono); },
      chiusa: function () {
        apri.setAttribute('aria-expanded', 'false');
        apri.setAttribute('aria-label', 'Apri i comandi');
        da.focus({ preventScroll: true });
      }
    });
    if (stretto) { apri.setAttribute('aria-expanded', 'true'); apri.setAttribute('aria-label', 'Chiudi'); }
  });

  var correttore = $('correttore');
  function correggi(si) { P.foglio.spellcheck = si; $('titolo').spellcheck = si; }
  correttore.checked = scelte.correttore !== false;
  correggi(correttore.checked);
  correttore.addEventListener('change', function () { correggi(correttore.checked); ricorda('correttore', correttore.checked); });

  var animazioni = $('animazioni');
  function muovi(si) { if (si) delete radice.dataset.animazioni; else radice.dataset.animazioni = 'no'; }
  animazioni.checked = scelte.animazioni !== false;
  muovi(animazioni.checked);
  animazioni.addEventListener('change', function () { muovi(animazioni.checked); ricorda('animazioni', animazioni.checked); });

  /* ogni spazio ha il suo obiettivo */
  var OBIETTIVO;
  var obiettivo = $('obiettivo'), traguardo = $('traguardo'), prima = null;
  function segna(n) {
    var meta = Math.max(0, Math.round(+obiettivo.value) || 0);
    traguardo.hidden = !meta;
    if (meta) {
      traguardo.style.setProperty('--quanto', Math.min(100, n / meta * 100) + '%');
      traguardo.setAttribute('aria-valuemax', meta);
      traguardo.setAttribute('aria-valuenow', Math.min(n, meta));
      traguardo.setAttribute('aria-valuetext', P.plurale(n, 'parola', 'parole') + ' su ' + meta.toLocaleString('it-IT'));
      /* solo mentre si scrive: aprire un testo già lungo non è un traguardo */
      if (prima !== null && prima < meta && n >= meta && n - prima < 40 && document.activeElement === P.foglio) P.avvisa('Obiettivo raggiunto: ' + P.plurale(n, 'parola', 'parole') + '.');
    }
    prima = n;
  }
  document.addEventListener('scrittura:spazio', function (e) {
    OBIETTIVO = 'obiettivo-' + e.detail;
    obiettivo.value = (OBIETTIVO in scelte ? scelte[OBIETTIVO] : scelte.obiettivo) || '';
    prima = null;
  });
  obiettivo.addEventListener('input', function () { ricorda(OBIETTIVO, Math.max(0, Math.round(+obiettivo.value) || 0)); segna(P.parole()); });
  document.addEventListener('scrittura:conta', function (e) { segna(e.detail); });

  /* gli stessi comandi, in un posto o nell'altro secondo lo schermo */
  function sistema() {
    var stretto = P.stretto.matches;
    if (!stretto && impostazioni.open) impostazioni.close();
    mostra(false);
    if (stretto) $('casa-ambiente').appendChild($('blocco-ambiente'));
    else document.querySelector('#colori .tendina-voci').prepend($('blocco-ambiente'));
    (stretto ? $('casa-colori') : document.querySelector('#colori .tendina-voci')).appendChild($('blocco-colori'));
    (stretto ? $('casa-testo') : document.querySelector('#colori .tendina-voci')).appendChild($('blocco-testo'));
    (stretto ? $('casa-suoni') : document.querySelector('#suoni .tendina-voci')).appendChild($('blocco-suoni'));
  }
  P.stretto.addEventListener('change', sistema);
  sistema();

  /* tutti gli strumenti sono pronti: si apre l'ultimo testo */
  P.entra();
})();
