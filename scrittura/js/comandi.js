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
  apri.addEventListener('click', function () { mostra(menu.hidden); });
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
