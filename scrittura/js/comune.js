/* ==========================================================================
   Quello che serve sia alla home sia al foglio.
   ========================================================================== */
(function () {
  'use strict';
  function crea(tag, classe, scritta) {
    var e = document.createElement(tag);
    if (classe) e.className = classe;
    if (scritta != null) e.textContent = scritta;
    return e;
  }
  function plurale(n, uno, tanti) { return n.toLocaleString('it-IT') + ' ' + (n === 1 ? uno : tanti); }

  /* ---------- avvisi ---------- */
  var spegni, avviso = document.getElementById('avviso');
  function avvisa(frase, azione, fn) {
    clearTimeout(spegni);
    avviso.textContent = '';
    avviso.appendChild(crea('span', '', frase));
    if (azione) {
      var b = crea('button', '', azione);
      b.type = 'button';
      b.addEventListener('click', function () { avviso.hidden = true; fn(); });
      avviso.appendChild(b);
    }
    avviso.hidden = false;
    spegni = setTimeout(function () { avviso.hidden = true; }, azione ? 10000 : 5000);
  }

  function scarica(parti, tipo, nome) {
    var a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob(parti, { type: tipo }));
    a.download = nome;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 20000);
  }
  function nomeFile(titolo, est) {
    return ((titolo.trim() || 'Senza titolo').replace(/[\\/:*?"<>|\u0000-\u001f]+/g, ' ').replace(/\s+/g, ' ').replace(/^\.+/, '').trim().slice(0, 80) || 'Testo') + est;
  }
  /* «Oggi, 18:40»; con breve, l'ora compare solo oggi */
  function giorno(ms, breve) {
    var d = new Date(ms), oggi = new Date(), ieri = new Date(Date.now() - 86400000), eOggi = d.toDateString() === oggi.toDateString();
    var g = eOggi ? 'Oggi' : d.toDateString() === ieri.toDateString() ? 'Ieri'
      : d.toLocaleDateString('it-IT', { day: 'numeric', month: 'long', year: d.getFullYear() === oggi.getFullYear() ? undefined : 'numeric' });
    return breve && !eOggi ? g : g + ', ' + d.toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit' });
  }

  /* tenere premuto: vale il dito, il tasto destro e il tasto menù della tastiera. se(): quando non vale */
  function tieni(a, fai, se) {
    var attesa, x, y, fatto = false;
    function lascia() { clearTimeout(attesa); }
    a.addEventListener('pointerdown', function (e) {
      fatto = false;
      if (e.button || se && !se()) return;
      x = e.clientX; y = e.clientY;
      attesa = setTimeout(vai, 400);
    });
    function vai() { lascia(); fatto = true; fai(); }
    a.addEventListener('pointermove', function (e) { if (Math.abs(e.clientX - x) + Math.abs(e.clientY - y) > 12) lascia(); });
    ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (n) { a.addEventListener(n, lascia); });
    /* tasto destro, tasto menù della tastiera, e il telefono che aprirebbe il suo menù */
    a.addEventListener('contextmenu', function (e) { if (se && !se()) return; e.preventDefault(); if (!fatto) vai(); });
    a.addEventListener('click', function (e) { if (!fatto) return; fatto = false; e.preventDefault(); e.stopImmediatePropagation(); });
  }

  window.ScritturaComune = { tieni: tieni, crea: crea, plurale: plurale, avvisa: avvisa, scarica: scarica, nomeFile: nomeFile, giorno: giorno };
})();
