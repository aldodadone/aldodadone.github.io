/* ==========================================================================
   Capitoli e scene (o sezioni e sottosezioni): l'indice del testo, da riordinare.
   Non c'è un archivio a parte: un capitolo è un Titolo (T1) con tutto quello che
   segue, una scena è un Sottotitolo (T2). Spostarli sposta i paragrafi nel foglio.
   ========================================================================== */
(function () {
  'use strict';
  var A = window.ScritturaArchivio, P = window.ScritturaFoglio, D = window.ScritturaDocumento, SPAZI = window.ScritturaSpazi;
  var foglio = P.foglio, crea = P.crea;
  function $(id) { return document.getElementById(id); }
  var lista = $('struttura'), ultimoPunto = null;
  function parole() { return SPAZI[A.spazio].struttura; }

  /* le parti del testo, in ordine: { livello: 0 (prima di ogni titolo) | 1 | 2, el, nodi, conta, fissa } */
  function leggi() {
    var parti = [], ora = null;
    [].forEach.call(foglio.childNodes, function (n) {
      var livello = n.nodeName === 'H2' ? 1 : n.nodeName === 'H3' ? 2 : 0;
      if (livello || !ora) {
        ora = { livello: livello, el: livello ? n : null, nodi: [], conta: 0 };
        parti.push(ora);
      }
      ora.nodi.push(n);
      if (n !== ora.el) ora.conta += quante(n.textContent);
    });
    parti.forEach(function (p) { p.fissa = p.livello === 1 && D.BIBLIOGRAFIA.test(p.el.textContent.trim()); });
    return parti;
  }
  function quante(t) { return (t.match(/[\p{L}\p{N}]+(?:-[\p{L}\p{N}]+)*/gu) || []).length; }
  /* fin dove arriva la parte i: un capitolo comprende le sue scene */
  function fine(parti, i) {
    var j = i + 1;
    if (parti[i].livello === 1) while (j < parti.length && parti[j].livello !== 1) j++;
    return j;
  }
  function inizioDi(parti, i) { return i < parti.length ? parti[i].nodi[0] : null; }

  /* il nodo davanti a cui finirebbe la parte i, o undefined se non si può spostare */
  function meta(parti, i, verso) {
    var p = parti[i], j = fine(parti, i), k;
    if (p.fissa) return undefined;
    if (p.livello === 1) {
      if (verso < 0) {
        for (k = i - 1; k >= 0; k--) if (parti[k].livello === 1) return parti[k].fissa ? undefined : parti[k].el;
        return undefined;
      }
      return j < parti.length && !parti[j].fissa ? inizioDi(parti, fine(parti, j)) : undefined;
    }
    if (verso < 0) {
      /* la prima scena di un capitolo passa in fondo a quello prima */
      return i > 0 && parti[i - 1].livello && (parti[i - 1].livello === 2 || i > 1) ? parti[i - 1].el : undefined;
    }
    return j < parti.length && !parti[j].fissa ? inizioDi(parti, j + 1) : undefined;
  }
  function sposta(el, verso) {
    var parti = leggi(), i = parti.map(function (p) { return p.el; }).indexOf(el), dove = i < 0 ? undefined : meta(parti, i, verso);
    if (dove === undefined) return;
    var prima = foglio.innerHTML, vecchi = posizioni(), nodi = [];
    parti.slice(i, fine(parti, i)).forEach(function (p) { nodi = nodi.concat(p.nodi); });
    nodi.forEach(function (n) { foglio.insertBefore(n, dove); });
    var dopo = foglio.innerHTML;
    P.cambiato();
    disegna();
    scorri(vecchi);
    var riga = rigaDi(el), b = riga && (riga.querySelector('[data-verso="' + verso + '"]:not(:disabled)') || riga.querySelector('.parte-vai'));
    if (b) b.focus({ preventScroll: true });
    var titoli = leggi().filter(function (p) { return p.livello === (el.nodeName === 'H2' ? 1 : 2); }).map(function (p) { return p.el; });
    P.avvisa('«' + nome(el) + '» ora è al posto ' + (titoli.indexOf(el) + 1) + ' di ' + titoli.length + '.', 'Annulla', function () {
      if (foglio.innerHTML !== dopo) { P.avvisa('Hai già cambiato il testo: per tornare indietro usa le versioni.'); return; }
      foglio.innerHTML = prima;
      P.cambiato();
      P.controlla();
    });
    P.controlla();
  }
  function nome(el) { return el.textContent.trim().replace(/\s+/g, ' ') || 'Senza titolo'; }

  /* ---------- elenco ---------- */
  function rigaDi(el) { return [].filter.call(lista.children, function (li) { return li.parte === el; })[0]; }
  function posizioni() {
    return [].map.call(lista.children, function (li) { return [li.parte, li.getBoundingClientRect().top]; });
  }
  /* ogni riga scivola dal posto di prima a quello nuovo */
  function scorri(vecchi) {
    if (!P.movimento()) return;
    vecchi.forEach(function (v) {
      var li = v[0] && rigaDi(v[0]);
      var scarto = li ? v[1] - li.getBoundingClientRect().top : 0;
      if (scarto) li.animate([{ transform: 'translateY(' + scarto + 'px)' }, { transform: 'none' }], { duration: 520, easing: 'cubic-bezier(.3,.7,.2,1)' });
    });
  }
  function qui(parti) {
    var n = ultimoPunto;
    if (!n || !foglio.contains(n)) return -1;
    while (n.parentNode !== foglio) { n = n.parentNode; if (!n) return -1; }
    for (var i = 0; i < parti.length; i++) if (parti[i].nodi.indexOf(n) >= 0) return i;
    return -1;
  }
  function freccia(verso, etichetta, el, si) {
    var b = crea('button', 'parte-freccia');
    b.type = 'button';
    b.dataset.verso = verso;
    b.disabled = !si;
    b.setAttribute('aria-label', etichetta);
    b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="' + (verso < 0 ? 'M6 14.500l6-6 6 6' : 'M6 9.500l6 6 6-6') + '"/></svg>';
    b.addEventListener('click', function () { sposta(el, verso); });
    return b;
  }
  function disegna() {
    var parti = leggi(), io = qui(parti), t = parole(), n = parti.filter(function (p) { return p.livello; }).length;
    $('struttura-esito').textContent = n ? 'Tocca un titolo per andarci. Con le frecce lo sposti, insieme a tutto quello che contiene.' : t.vuoto;
    lista.textContent = '';
    parti.forEach(function (p, i) {
      if (!p.livello && !p.conta) return;
      var li = crea('li', 'parte'), vai = crea('button', 'parte-vai');
      li.parte = p.el;
      li.dataset.livello = p.livello;
      var conta = p.conta;
      if (p.livello === 1) for (var k = i + 1; k < fine(parti, i); k++) conta += parti[k].conta;
      vai.type = 'button';
      if (i === io) vai.setAttribute('aria-current', 'true');
      vai.append(crea('b', '', p.livello ? nome(p.el) : 'Inizio'), crea('span', '', P.plurale(conta, 'parola', 'parole')));
      vai.addEventListener('click', function () { raggiungi(p.el || p.nodi[0]); });
      li.appendChild(vai);
      if (p.livello && !p.fissa) {
        li.append(freccia(-1, 'Sposta su ' + nome(p.el), p.el, meta(parti, i, -1) !== undefined),
          freccia(1, 'Sposta giù ' + nome(p.el), p.el, meta(parti, i, 1) !== undefined));
      }
      lista.appendChild(li);
    });
  }
  function raggiungi(n) {
    P.mostraPannello(false);
    var el = n.nodeType === 1 ? n : n.parentNode;
    window.scrollBy({ top: el.getBoundingClientRect().top - Math.min(170, innerHeight * 0.2) });
    if (P.movimento() && el !== foglio) el.animate([{ opacity: 0.25 }, { opacity: 1 }], { duration: 1100, easing: 'ease-out' });
  }

  /* ---------- aggiungere ---------- */
  function aggiungi(livello) {
    var parti = leggi(), t = parole(), io = qui(parti), dove = null, k;
    if (!foglio.textContent.trim()) { foglio.textContent = ''; parti = []; io = -1; }
    /* in fondo, ma prima della bibliografia */
    parti.forEach(function (p) { if (p.fissa) dove = p.el; });
    if (livello === 2 && io >= 0 && !parti[io].fissa) {
      k = io;
      while (k > 0 && parti[k].livello !== 1) k--;
      dove = inizioDi(parti, parti[k].livello === 1 ? fine(parti, k) : io + 1);
    }
    var quanti = parti.filter(function (p) { return p.livello === livello && !p.fissa; }).length;
    var h = crea(livello === 1 ? 'h2' : 'h3', '', (livello === 1 ? t.uno : t.sotto) + ' ' + (quanti + 1)), riga = crea('p');
    riga.appendChild(document.createElement('br'));
    foglio.insertBefore(h, dove);
    foglio.insertBefore(riga, dove);
    P.mostraPannello(false);
    /* il nome provvisorio è già selezionato: basta scriverci sopra */
    foglio.focus({ preventScroll: true });
    getSelection().selectAllChildren(h);
    P.cambiato();
    P.controlla();
    raggiungi(h);
  }
  $('nuovo-capitolo').addEventListener('click', function () { aggiungi(1); });
  $('nuova-scena').addEventListener('click', function () { aggiungi(2); });

  /* ---------- quando aggiornarsi ---------- */
  document.addEventListener('selectionchange', function () {
    var s = getSelection();
    if (s.anchorNode && s.anchorNode !== foglio && foglio.contains(s.anchorNode)) ultimoPunto = s.anchorNode;
  });
  document.addEventListener('scrittura:spazio', function () {
    var t = parole();
    $('nuovo-capitolo').textContent = t.nuovo;
    $('nuova-scena').textContent = t.nuovoSotto;
  });
  document.addEventListener('scrittura:linguetta', function (e) { if (e.detail === 'struttura') disegna(); });
  document.addEventListener('scrittura:letto', function () { if (!$('p-struttura').hidden && !lista.contains(document.activeElement)) disegna(); });
})();
