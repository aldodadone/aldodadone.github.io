/* ==========================================================================
   Capitoli e scene (o sezioni e sottosezioni): l'indice del testo, da riordinare.
   Non c'è un archivio a parte: un capitolo è un Titolo (T1) con tutto quello che
   segue, una scena è un Sottotitolo (T2). Spostarli sposta i paragrafi nel foglio.
   Il foglio si compatta nel capitolo in cui si sta scrivendo, e da un capitolo si
   riapre: in mezzo c'è un foglio finto che cambia misura.
   ========================================================================== */
(function () {
  'use strict';
  var A = window.ScritturaArchivio, P = window.ScritturaFoglio, D = window.ScritturaDocumento, SPAZI = window.ScritturaSpazi;
  var foglio = P.foglio, crea = P.crea;
  function $(id) { return document.getElementById(id); }
  var S = window.ScritturaScena, lista = $('struttura'), vista = $('capitoli'), carta = document.querySelector('.carta'), ultimoPunto = null, aperta = false, vola = null;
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
  /* una parte che ha il suo foglietto: i capitoli, e quello che viene prima del primo */
  function capo(parti, i) { while (i > 0 && parti[i].livello === 2) i--; return i; }
  function disegna() {
    var parti = leggi(), io = qui(parti), t = parole(), n = parti.filter(function (p) { return p.livello; }).length;
    $('struttura-esito').textContent = n ? 'Tocca un foglietto per scriverci. Con le frecce lo sposti, insieme a tutto quello che contiene.' : t.vuoto;
    lista.textContent = '';
    if (!parti.length) parti.push({ livello: 0, el: null, nodi: [], conta: 0 });
    parti = parti.filter(function (p) { return p.livello || p.conta || parti.length === 1; });
    if (io < 0 || io >= parti.length) io = qui(parti);
    var mio = io < 0 ? 0 : capo(parti, io), zoom = innerWidth < 350 ? 0.48 : P.stretto.matches ? 0.56 : 0.5;
    parti.forEach(function (p, i) {
      var li = crea('li', 'parte'), vai = crea('button', 'parte-vai'), foglietto = capo(parti, i) === i, conta = p.conta;
      li.parte = p.el;
      li.nodo = p.el || p.nodi[0];
      li.dataset.livello = p.livello;
      if (foglietto) for (var k = i + 1; k < parti.length && capo(parti, k) === i; k++) conta += parti[k].conta;
      vai.type = 'button';
      var Z = window.ScritturaSezioni, dati = (A.spazio === 'accademica' && p.livello === 1 && !p.fissa ? Z.NOMI[Z.stato(p.el)] + ' · ' : '') + P.plurale(conta, 'parola', 'parole'), titolo = p.livello ? nome(p.el) : 'Inizio';
      if (i === io || i === mio) vai.setAttribute('aria-current', 'true');
      if (foglietto) {
        li.classList.add('capo');
        if (i === mio) li.classList.add('mio');
        li.appendChild(miniatura(p, parti.slice(i + 1).filter(function (_, k) { return capo(parti, i + 1 + k) === i; }), zoom, i === mio));
        vai.setAttribute('aria-label', titolo + ', ' + dati + (i === mio ? ', stavi scrivendo qui' : ''));
        var lato = crea('span', 'parte-dati', dati);
        if (i === mio) lato.appendChild(crea('b', '', 'Continua qui'));
        vai.appendChild(lato);
      } else vai.append(crea('b', '', titolo), crea('span', '', dati));
      vai.addEventListener('click', function () { torna(li, i === io || i === mio && capo(parti, io) === i ? null : li.nodo); });
      li.appendChild(vai);
      if (p.livello && !p.fissa) {
        var frecce = crea('span', 'parte-frecce');
        frecce.append(freccia(-1, 'Sposta su ' + titolo, p.el, meta(leggi(), leggi().map(function (x) { return x.el; }).indexOf(p.el), -1) !== undefined),
          freccia(1, 'Sposta giù ' + titolo, p.el, meta(leggi(), leggi().map(function (x) { return x.el; }).indexOf(p.el), 1) !== undefined));
        li.appendChild(frecce);
      }
      lista.appendChild(li);
    });
  }
  /* il foglio vero, in piccolo: stesse righe, stessi a capo. Dove si sta scrivendo, il titolo e il punto in cui si è;
     negli altri bastano le prime righe */
  function miniatura(p, dopo, zoom, mio) {
    var m = crea('span', 'mini'), dentro = crea('div', 'foglio'), lunghezza = 0;
    m.setAttribute('aria-hidden', 'true');
    var nodi = dopo.reduce(function (l, x) { return l.concat(x.nodi); }, p.nodi), n = mio && ultimoPunto;
    while (n && n.parentNode !== foglio) n = n.parentNode;
    var i = nodi.indexOf(n);
    if (i > 3) nodi = (p.el ? [p.el] : []).concat(nodi.slice(i - 1));
    nodi.some(function (n) {
      dentro.appendChild(n.cloneNode(true));
      lunghezza += n.textContent.length;
      return lunghezza > 420;
    });
    if (!dentro.textContent.trim()) dentro.appendChild(crea('p', 'mini-bianco', 'Ancora bianco'));
    var largo = foglio.clientWidth;
    dentro.style.width = largo + 'px';
    dentro.style.transform = 'scale(' + zoom + ')';
    m.style.width = Math.round(largo * zoom + 30) + 'px';
    m.appendChild(dentro);
    return m;
  }

  /* ---------- il foglio che si compatta e si riapre ---------- */
  function visibile() {
    var r = carta.getBoundingClientRect(), su = Math.max(0, r.top), giu = Math.min(innerHeight, r.bottom);
    return { left: r.left, top: su, width: r.width, height: Math.max(60, giu - su) };
  }
  /* quello che si vede adesso del foglio, copiato riga per riga */
  function copiaDelFoglio(r) {
    var a = crea('div', 'volo-foglio'), testo = crea('div', 'foglio'), primo = null;
    a.style.width = r.width + 'px';
    var t = $('titolo').getBoundingClientRect();
    if (t.bottom > 0 && $('titolo').value) {
      var titolo = crea('div', 'titolo-testo', $('titolo').value);
      titolo.style.cssText = 'position:absolute;margin:0;left:' + (t.left - r.left) + 'px;top:' + (t.top - r.top) + 'px;width:' + t.width + 'px';
      a.appendChild(titolo);
    }
    [].some.call(foglio.children, function (n) {
      var q = n.getBoundingClientRect();
      if (q.bottom < 0) return false;
      if (q.top > innerHeight) return true;
      if (!primo) primo = q;
      testo.appendChild(n.cloneNode(true));
      return false;
    });
    var f = foglio.getBoundingClientRect();
    testo.style.cssText = 'position:absolute;left:' + (f.left - r.left) + 'px;top:' + ((primo || f).top - r.top) + 'px;width:' + f.width + 'px';
    a.appendChild(testo);
    var barra = carta.querySelector('.comandi-testo'), b = barra.getBoundingClientRect();
    if (b.width) {
      var c = barra.cloneNode(true);
      c.style.cssText = 'position:absolute;left:0;top:' + (b.top - r.top) + 'px;width:' + r.width + 'px;box-sizing:border-box';
      a.appendChild(c);
    }
    [].forEach.call(a.querySelectorAll('[id]'), function (e) { e.removeAttribute('id'); });
    return a;
  }
  function volo(mini, apre, fine) {
    if (vola) vola();
    if (!mini || !P.movimento()) { fine(); return; }
    var g = visibile(), q = mini.getBoundingClientRect(), k = q.width / g.width, v = crea('div', 'volo'), a = copiaDelFoglio(g), b = crea('div', 'volo-mini');
    b.appendChild(mini.firstChild.cloneNode(true));
    b.style.width = q.width + 'px';
    v.setAttribute('aria-hidden', 'true');
    v.append(b, a);
    document.body.appendChild(v);
    mini.style.visibility = 'hidden';
    var tempo = { duration: 860, easing: 'cubic-bezier(.45,.05,.15,1)', fill: 'both', direction: apre ? 'reverse' : 'normal' };
    if (apre) tempo.easing = 'cubic-bezier(.85,0,.55,.95)';
    function misura(r, raggio) { return { left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px', borderRadius: raggio }; }
    var moto = v.animate([misura(g, '26px'), misura(q, '20px')], tempo);
    a.animate([{ transform: 'none', opacity: 1 }, { opacity: 1, offset: 0.2 }, { opacity: 0, offset: 0.55 }, { transform: 'scale(' + k + ')', opacity: 0 }], tempo);
    b.animate([{ transform: 'scale(' + 1 / k + ')', opacity: 0 }, { opacity: 0, offset: 0.45 }, { opacity: 1, offset: 0.8 }, { transform: 'none', opacity: 1 }], tempo);
    var finito = false;
    vola = function () {
      if (finito) return;
      finito = true;
      vola = null;
      mini.style.visibility = '';
      fine();
      v.remove();
    };
    moto.finished.then(vola, vola);
  }
  function apri() {
    if (S.viva()) return;
    aperta = true;
    /* la copia va presa prima che il foglio si faccia da parte */
    var vecchia = visibile();
    disegna();
    S.entra(vista, 'fra-capitoli', function () { torna(); });
    vista.scrollTop = 0;
    var li = lista.querySelector('.mio') || lista.firstChild, r = li.getBoundingClientRect();
    vista.scrollTop = Math.max(0, r.top - vista.clientHeight * 0.34);
    /* gli altri foglietti arrivano a cascata, dal più vicino */
    var tutti = [].slice.call(lista.children), io = tutti.indexOf(li);
    tutti.forEach(function (x, i) { x.style.setProperty('--i', Math.min(8, Math.abs(i - io))); });
    vista.classList.add('arriva');
    li.querySelector('.parte-vai').focus({ preventScroll: true });
    if (vecchia.height) volo(li.querySelector('.mini'), false, function () { plop(li); });
    setTimeout(function () { vista.classList.remove('arriva'); }, 1700);
  }
  function plop(li) { if (P.movimento()) li.querySelector('.mini').animate([{ scale: 1 }, { scale: 0.96 }, { scale: 1.03 }, { scale: 1 }], { duration: 420, easing: 'ease-out' }); }
  /* dove: il punto a cui andare; senza, si torna dove si stava scrivendo */
  function torna(li, dove) {
    if (!aperta) return;
    aperta = false;
    li = li || lista.querySelector('.mio');
    if (li && !li.querySelector('.mini')) { while (li && !li.classList.contains('capo')) li = li.previousElementSibling; }
    var el = dove && (dove.nodeType === 1 ? dove : dove.parentNode);
    radice.classList.add('si-riapre');
    S.esci('fra-capitoli', el);
    if (el) $('tutto-apri').focus({ preventScroll: true });
    volo(li && li.querySelector('.mini'), true, function () { radice.classList.remove('si-riapre'); });
  }
  var radice = document.documentElement;
  $('apri-capitoli').addEventListener('click', apri);
  window.ScritturaCapitoli = {
    ci: function () { return !!foglio.querySelector(':scope > h2, :scope > h3'); },
    aperti: function () { return aperta; }, apri: apri, nome: function () { return SPAZI[A.spazio].capitoli; }
  };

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
    P.cambiato();
    /* il foglietto nuovo si apre subito, col nome provvisorio già selezionato: basta scriverci sopra */
    disegna();
    var li = rigaDi(h);
    li.scrollIntoView({ block: 'nearest', behavior: 'instant' });
    torna(li, h);
    foglio.focus({ preventScroll: true });
    getSelection().selectAllChildren(h);
    P.controlla();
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
    $('apri-capitoli').title = $('t-capitoli').textContent = SPAZI[A.spazio].capitoli;
    torna();
  });
  document.addEventListener('scrittura:letto', function () { if (aperta && !vista.contains(document.activeElement)) disegna(); });
})();
