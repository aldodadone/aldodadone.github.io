/* ==========================================================================
   La home: uno scaffale con tutti i progetti, storie e lavori.
   Ogni copertina è disegnata a partire dall'id del testo, quindi resta uguale
   nel tempo; i colori seguono la palette scelta.
   ========================================================================== */
(function () {
  'use strict';
  var A = window.ScritturaArchivio, K = window.ScritturaComune, SPAZI = window.ScritturaSpazi, T = window.ScritturaPassaggi, P = window.ScritturaAspetto, crea = K.crea, plurale = K.plurale;
  var radice = document.documentElement, scaffale = document.getElementById('scaffale'), scelto = null;
  function $(id) { return document.getElementById(id); }
  function vista() { return document.querySelector('input[name="vista"]:checked').value; }
  function altro(spazio) { return spazio === 'creativa' ? 'accademica' : 'creativa'; }
  function titolo(t) { return t.titolo || 'Senza titolo'; }

  /* ---------- copertine ---------- */
  function dado(id) {
    var n = 7;
    for (var i = 0; i < id.length; i++) n = (n * 31 + id.charCodeAt(i)) >>> 0;
    return function (da, a) { n = (n * 1103515245 + 12345) % 2147483648; return Math.round(da + n / 2147483648 * (a - da)); };
  }
  /* il primo disegno nasce dall'id e quindi è solo suo, gli altri si scelgono */
  var DISEGNI = {
    creativa: [null,
      '<path class="k2 piena" d="M-5 150Q50 78 100 138T205 118V255H-5Z"/><circle class="k1" cx="134" cy="72" r="28"/>',
      '<path class="onda" d="M100 158V66M100 124Q60 122 52 88M100 104Q142 102 150 66"/><circle class="k2" cx="51" cy="80" r="16"/><circle class="k1" cx="152" cy="56" r="21"/><circle class="k3" cx="100" cy="58" r="10"/>',
      '<rect class="k1" x="56" y="46" width="92" height="104" rx="12"/><path class="onda" d="M102 46V150M56 98H148"/><circle class="k2" cx="126" cy="71" r="12"/>',
      '<path class="onda" d="M-10 74Q20 48 50 74T110 74T170 74T230 74M-10 104Q20 78 50 104T110 104T170 104T230 104M-10 134Q20 108 50 134T110 134T170 134T230 134"/><circle class="k3" cx="146" cy="52" r="10"/>',
      '<path class="onda" d="M56 62L112 110 150 58M112 110L46 138M112 110L160 142"/><circle class="k2" cx="56" cy="62" r="11"/><circle class="k1" cx="112" cy="110" r="20"/><circle class="k3" cx="150" cy="58" r="8"/><circle class="k3" cx="46" cy="138" r="8"/><circle class="k2" cx="160" cy="142" r="11"/>'],
    accademica: [null,
      '<path class="righe" d="M54 52H184M54 78H184M54 104H184M54 130H184M68 40V142M98 40V142M128 40V142M158 40V142"/><circle class="k2" cx="128" cy="78" r="17"/>',
      '<path class="margine" d="M70 134V104M100 134V72M130 134V90M160 134V52"/><path class="righe" d="M52 140H180"/><circle class="k3" cx="160" cy="46" r="8"/>',
      '<circle class="k1" cx="98" cy="92" r="38"/><circle class="k2" cx="140" cy="92" r="38"/>',
      '<path class="margine" d="M118 46L60 78 118 110 176 78Z"/><path class="righe" d="M86 98V124Q118 142 150 124V98"/>',
      '<rect class="k1" x="54" y="48" width="84" height="54" rx="16"/><rect class="k2" x="104" y="92" width="74" height="46" rx="16"/>']
  };
  function disegno(id, spazio, n) {
    var d = dado(id), svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 200 250');
    svg.setAttribute('preserveAspectRatio', 'xMidYMid slice');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('class', 'copertina');
    svg.innerHTML = DISEGNI[spazio][n || 0] || (spazio === 'creativa'
      ? '<circle class="k1" cx="' + d(108, 165) + '" cy="' + d(62, 95) + '" r="' + d(40, 62) + '"/><circle class="k2" cx="' + d(40, 82) + '" cy="' + d(108, 138) + '" r="' + d(15, 27) + '"/><circle class="k3" cx="' + d(92, 155) + '" cy="' + d(132, 150) + '" r="' + d(6, 11) + '"/>' +
        '<path class="onda" d="M-10 ' + d(92, 132) + 'C' + d(18, 50) + ' ' + d(18, 62) + ' ' + d(58, 82) + ' ' + d(138, 172) + ' 110 ' + d(78, 112) + 'S' + d(158, 182) + ' ' + d(18, 62) + ' 215 ' + d(78, 122) + '"/>'
      : '<path class="margine" d="M34 0V250"/><path class="righe" d="M52 54H' + d(140, 182) + 'M52 74H' + d(110, 182) + 'M52 94H' + d(140, 182) + 'M52 114H' + d(86, 150) + '"/><circle class="k2" cx="34" cy="' + d(56, 122) + '" r="' + d(12, 20) + '"/>');
    return svg;
  }

  function vuota(spazio, nome) {
    var li = crea('li'), a = crea('a', 'tomo nuovo');
    a.href = 'foglio.html?spazio=' + spazio + '&nuovo=1';
    a.innerHTML = '<svg class="piu" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>';
    a.appendChild(crea('b', '', nome));
    li.appendChild(a);
    return li;
  }
  function progetto(t, posto) {
    var li = crea('li'), a = crea('a', 'tomo ' + (t.spazio === 'creativa' ? 'libro tinta-' + posto % 3 : 'quaderno')), sotto = crea('div', 'sotto');
    a.href = 'foglio.html?spazio=' + t.spazio + '&testo=' + encodeURIComponent(t.id);
    a.append(disegno(t.id, t.spazio, t.aspetto && t.aspetto.disegno), crea('span', 'genere', SPAZI[t.spazio].progetto), crea('b', '', titolo(t)));
    var p = crea('p');
    p.append(K.giorno(t.modificato || Date.now(), true), crea('br'), plurale(t.parole || 0, 'parola', 'parole'));
    var altre = crea('button', 'altro');
    altre.type = 'button';
    altre.setAttribute('aria-label', 'Altre azioni per ' + titolo(t));
    altre.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><circle cx="5" cy="12" r="2.2"/><circle cx="12" cy="12" r="2.2"/><circle cx="19" cy="12" r="2.2"/></svg>';
    altre.addEventListener('click', function () { apriAzioni(t, a); });
    sotto.append(p, altre);
    li.dataset.id = t.id;
    li.append(a, sotto);
    vesti(a, P.pulisci(t.aspetto));
    a.draggable = false;
    tieni(a, function () { personalizza(t, a); });
    return li;
  }

  /* ---------- tenendo premuta una copertina si personalizza il progetto ---------- */
  function vesti(a, o) {
    ['colori', 'carattere'].forEach(function (k) { if (o[k]) a.dataset[k] = o[k]; else delete a.dataset[k]; });
    a.style.colorScheme = o.luce ? (o.luce === 'scuro' ? 'dark' : 'light') : '';
  }
  function tieni(a, fai) {
    var attesa, x, y, fatto = false;
    function lascia() { clearTimeout(attesa); }
    a.addEventListener('pointerdown', function (e) {
      fatto = false;
      if (e.button) return;
      x = e.clientX; y = e.clientY;
      attesa = setTimeout(vai, 400);
    });
    function vai() { lascia(); fatto = true; fai(); }
    a.addEventListener('pointermove', function (e) { if (Math.abs(e.clientX - x) + Math.abs(e.clientY - y) > 12) lascia(); });
    ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (n) { a.addEventListener(n, lascia); });
    /* tasto destro, tasto menù della tastiera, e il telefono che aprirebbe il menù del link */
    a.addEventListener('contextmenu', function (e) { e.preventDefault(); if (!fatto) vai(); });
    a.addEventListener('click', function (e) { if (!fatto) return; fatto = false; e.preventDefault(); e.stopImmediatePropagation(); });
  }
  function personalizza(t, a) {
    var li = a.parentNode, corpo = document.body, resto = document.querySelectorAll('.casa-testa,.casa-corpo,.casa-piede,.porta-app');
    function ferma(si) { [].forEach.call(resto, function (e) { e.inert = si; }); }
    scaffale.classList.add('fermo');
    li.classList.add('preso');
    corpo.classList.add('sfuma');
    P.apri({
      id: t.id, nome: titolo(t), origine: a, guardia: true,
      copertina: function (n) {
        var c = crea('span', 'tomo ' + (t.spazio === 'creativa' ? a.className.match(/libro tinta-\d/)[0] : 'quaderno'));
        c.appendChild(disegno(t.id, t.spazio, n));
        vesti(c, P.di(t.id));
        return c;
      },
      /* accanto alla copertina, dal lato dove c'è più posto */
      posa: function (p) {
        var r = a.getBoundingClientRect(), destra = innerWidth - r.right >= r.left, s = p.style;
        s.left = destra ? r.right + 12 + 'px' : '';
        s.right = destra ? '' : innerWidth - r.left + 12 + 'px';
        s.width = Math.min(210, (destra ? innerWidth - r.right : r.left) - 24) + 'px';
        s.maxHeight = innerHeight - 24 + 'px';
        s.top = Math.max(12, Math.min(r.top, innerHeight - 12 - p.offsetHeight)) + 'px';
      },
      dopo: function (o, cosa) {
        vesti(a, o);
        if (cosa !== 'disegno') return;
        var nuovo = disegno(t.id, t.spazio, o.disegno);
        a.querySelector('.copertina').replaceWith(nuovo);
        nuovo.classList.add('nuova');
      },
      chiusa: function () { ferma(false); corpo.classList.remove('sfuma'); li.classList.remove('preso'); a.focus({ preventScroll: true }); }
    });
    ferma(true);
  }

  function disegna() {
    var tutti = A.tutti(), storie = tutti.filter(function (t) { return t.spazio === 'creativa'; }), due = storie.length > 0 && storie.length < tutti.length;
    $('filtro').hidden = !due;
    if (!due) document.querySelector('input[name="vista"][value="tutti"]').checked = true;
    var v = vista();
    /* un file di solo testo aperto da qui va nello spazio che si sta guardando */
    A.spazio = v === 'tutti' ? 'creativa' : v;
    scaffale.textContent = '';
    $('casa-vuota').hidden = tutti.length > 0;
    if (!tutti.length) scaffale.append(vuota('creativa', 'Nuova storia'), vuota('accademica', 'Nuovo lavoro'));
    else {
      var nuovo = v === 'tutti' ? vuota('creativa', 'Nuovo progetto') : vuota(v, v === 'creativa' ? 'Nuova storia' : 'Nuovo lavoro');
      if (v === 'tutti') nuovo.firstChild.addEventListener('click', function (e) {
        if (e.metaKey || e.ctrlKey || e.shiftKey) return;
        e.preventDefault();
        T.apri($('finestra-nuovo'), nuovo.firstChild);
      });
      scaffale.appendChild(nuovo);
      tutti.filter(function (t) { return v === 'tutti' || t.spazio === v; })
        .sort(function (a, b) { return b.modificato - a.modificato; })
        .forEach(function (t) { scaffale.appendChild(progetto(t, storie.indexOf(storie.filter(function (s) { return s.id === t.id; })[0]))); });
    }
    [].forEach.call(scaffale.children, function (li, i) { li.style.setProperty('--i', i); });
  }
  /* le copertine che restano scivolano al loro nuovo posto */
  function ridisegna(prima) {
    var coppie = {};
    function copertina(id) { return scaffale.querySelector('[data-id="' + id + '"]'); }
    A.tutti().forEach(function (t) { if (/^[\w-]+$/.test(t.id)) coppie['copertina-' + t.id] = [copertina(t.id), function () { return copertina(t.id); }]; });
    T.passa(function () { if (prima) prima(); disegna(); scaffale.classList.add('fermo'); }, coppie);
  }
  [].forEach.call(document.querySelectorAll('input[name="vista"]'), function (r) { r.addEventListener('change', function () { ridisegna(); }); });

  /* ---------- azioni su un progetto ---------- */
  var azioni = $('finestra-progetto');
  function apriAzioni(t, da) {
    scelto = t;
    $('t-progetto').textContent = titolo(t);
    $('progetto-dati').textContent = SPAZI[t.spazio].progetto + ' · ' + plurale(t.parole || 0, 'parola', 'parole') + ' · ' + K.giorno(t.modificato || Date.now());
    $('progetto-apri').href = 'foglio.html?spazio=' + t.spazio + '&testo=' + encodeURIComponent(t.id);
    $('progetto-sposta').textContent = 'Sposta fra ' + (t.spazio === 'creativa' ? 'i lavori' : 'le storie');
    T.apri(azioni, da);
  }
  $('progetto-personalizza').addEventListener('click', function () {
    var t = scelto, li = [].filter.call(scaffale.children, function (x) { return x.dataset.id === t.id; })[0];
    azioni.close();
    li.scrollIntoView({ block: 'nearest', behavior: 'instant' });
    personalizza(t, li.querySelector('.tomo'));
  });
  $('progetto-sposta').addEventListener('click', function () {
    var t = scelto, la = altro(t.spazio);
    function vai(dove) { try { A.sposta(t.id, dove); } catch (e) { K.avvisa('Non riesco a spostarlo.'); return false; } return true; }
    var fatto;
    ridisegna(function () { azioni.close(); fatto = vai(la); if (fatto) detto(); });
    function detto() { K.avvisa('Ora è fra ' + (la === 'creativa' ? 'le storie' : 'i lavori') + '.', 'Annulla', function () { ridisegna(function () { vai(t.spazio); }); }); }
  });
  $('progetto-elimina').addEventListener('click', function () {
    var t = scelto, html = A.contenuto(t.id), schede = A.schede(t.id);
    ridisegna(function () {
      azioni.close();
      try { A.elimina(t.id); } catch (e) { K.avvisa('Non riesco a eliminarlo.'); return; }
      A.cambiaSchede(t.id, []);
      K.avvisa('Progetto eliminato.', 'Annulla', function () {
        ridisegna(function () {
          try { A.salva(t, html); } catch (e) { K.avvisa('Non riesco a recuperarlo.'); return; }
          A.cambiaSchede(t.id, schede);
        });
      });
    });
  });
  $('progetto-porta').addEventListener('click', function () {
    uno = scelto.id;
    $('apri-dispositivo').click();
    uno = null;
  });

  /* ---------- altri dispositivi: la finestra è in trasferisci.js ---------- */
  var uno = null, portato = null;
  $('apri-dispositivo').addEventListener('click', function () { portato = uno; });
  window.ScritturaCasa = {
    testoId: function () { return portato; }, salva: function () { return true; },
    avvisa: K.avvisa, plurale: plurale, scarica: K.scarica, arrivati: disegna,
    nomeFile: function (est) { var v = portato && A.voce(portato); return K.nomeFile(v ? v.titolo || '' : '', est); }
  };

  /* ---------- finestre e impostazioni ---------- */
  $('apri-impostazioni').addEventListener('click', function () { T.apri($('finestra-impostazioni'), this); });
  ['finestra-nuovo', 'finestra-progetto', 'finestra-impostazioni'].forEach(function (id) {
    T.segui($(id));
  });
  [].forEach.call(document.querySelectorAll('input[name="colori"]'), function (r) {
    r.checked = r.value === (radice.dataset.colori || 'malva');
    r.addEventListener('change', function () {
      radice.dataset.colori = r.value;
      try { localStorage.setItem('aldodadone.scrittura.colori', r.value); } catch (e) { /* vale per questa visita */ }
    });
  });
  var PREFERENZE = 'aldodadone.scrittura.preferenze', animazioni = $('animazioni');
  animazioni.checked = radice.dataset.animazioni !== 'no';
  animazioni.addEventListener('change', function () {
    if (animazioni.checked) delete radice.dataset.animazioni; else radice.dataset.animazioni = 'no';
    try {
      var p = JSON.parse(localStorage.getItem(PREFERENZE)) || {};
      p.animazioni = animazioni.checked;
      localStorage.setItem(PREFERENZE, JSON.stringify(p));
    } catch (e) { /* vale per questa visita */ }
  });

  disegna();

  /* ---------- dallo scaffale al foglio e ritorno ---------- */
  var toccato = null;
  document.addEventListener('click', function (e) { toccato = e.target.closest('a[href^="foglio.html"]') || toccato; }, true);
  T.pagina({
    parte: function (verso) { return /foglio\.html/.test(verso) && toccato ? { progetto: toccato.id === 'progetto-apri' ? azioni : toccato, titolo: toccato.querySelector('.genere + b') } : null; },
    arriva: function (da) {
      if (!/foglio\.html/.test(da)) return null;
      var id = null;
      try { id = sessionStorage.getItem('aldodadone.scrittura.aperto'); } catch (e) { id = A.leggi(/spazio=accademica/.test(da) ? 'accademica' : 'creativa').corrente; }
      var li = [].filter.call(scaffale.children, function (x) { return x.dataset.id === id; })[0] || scaffale.firstElementChild, c = li.querySelector('.tomo');
      scaffale.classList.add('fermo');
      li.scrollIntoView({ block: 'nearest', behavior: 'instant' });
      return { progetto: c, titolo: li.dataset.id ? c.querySelector('b') : null };
    }
  });
  /* tornando indietro dal foglio, o se un'altra scheda ha cambiato qualcosa */
  window.addEventListener('pageshow', function (e) { if (e.persisted) { radice.dataset.passaggio = 'pagina'; [].forEach.call(document.querySelectorAll('dialog[open]'), function (d) { d.close(); }); disegna(); setTimeout(function () { delete radice.dataset.passaggio; }, 1200); } });
  window.addEventListener('storage', function (e) { if (e.key === null || e.key === 'aldodadone.scrittura.v1') disegna(); });
})();
