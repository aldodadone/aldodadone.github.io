/* ==========================================================================
   La home: uno scaffale con tutti i progetti, storie e lavori.
   Ogni copertina è disegnata a partire dall'id del testo, quindi resta uguale
   nel tempo; i colori seguono la palette scelta.
   ========================================================================== */
(function () {
  'use strict';
  var A = window.ScritturaArchivio, K = window.ScritturaComune, SPAZI = window.ScritturaSpazi, T = window.ScritturaPassaggi, crea = K.crea, plurale = K.plurale;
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
  function disegno(id, spazio) {
    var d = dado(id), svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 200 250');
    svg.setAttribute('preserveAspectRatio', 'xMidYMid slice');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('class', 'copertina');
    svg.innerHTML = spazio === 'creativa'
      ? '<circle class="k1" cx="' + d(108, 165) + '" cy="' + d(62, 95) + '" r="' + d(40, 62) + '"/><circle class="k2" cx="' + d(40, 82) + '" cy="' + d(108, 138) + '" r="' + d(15, 27) + '"/><circle class="k3" cx="' + d(92, 155) + '" cy="' + d(132, 150) + '" r="' + d(6, 11) + '"/>' +
        '<path class="onda" d="M-10 ' + d(92, 132) + 'C' + d(18, 50) + ' ' + d(18, 62) + ' ' + d(58, 82) + ' ' + d(138, 172) + ' 110 ' + d(78, 112) + 'S' + d(158, 182) + ' ' + d(18, 62) + ' 215 ' + d(78, 122) + '"/>'
      : '<path class="margine" d="M34 0V250"/><path class="righe" d="M52 54H' + d(140, 182) + 'M52 74H' + d(110, 182) + 'M52 94H' + d(140, 182) + 'M52 114H' + d(86, 150) + '"/><circle class="k2" cx="34" cy="' + d(56, 122) + '" r="' + d(12, 20) + '"/>';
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
    a.append(disegno(t.id, t.spazio), crea('span', 'genere', SPAZI[t.spazio].progetto), crea('b', '', titolo(t)));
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
    return li;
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
