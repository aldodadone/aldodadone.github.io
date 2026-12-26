/* ==========================================================================
   L'aspetto di ogni progetto: colori, luce, carattere, pagina, suono, copertina.
   Quello che un progetto non sceglie segue le impostazioni di tutta l'app.
   Un'atmosfera è un insieme pronto di queste scelte, con un nome.

   Si sceglie da una cascata di bottoni, la stessa sullo scaffale (tenendo premuta
   una copertina) e nel foglio (dal pulsante unico): ogni bottone è una cosa da
   cambiare, e toccandolo lascia il posto alle sue alternative. Toccando fuori,
   l'animazione torna indietro per la strada da cui è venuta.
   ========================================================================== */
(function () {
  'use strict';
  var A = window.ScritturaArchivio, K = window.ScritturaComune, crea = K.crea, radice = document.documentElement;
  var MIE = 'aldodadone.scrittura.atmosfere';
  var VARIABILI = {
    colori: ['Colori', { malva: 'Malva', miami: 'Miami', videocassetta: 'Video\u00adcassetta', polaroid: 'Polaroid', memphis: 'Memphis', walkman: 'Walkman' }],
    luce: ['Chiaro o scuro', { chiaro: 'Chiaro', scuro: 'Scuro' }],
    carattere: ['Carattere', { normale: 'Semplice', grazie: 'Da libro', leggibile: 'Più leggibile' }],
    pagina: ['Pagina', { normale: 'Normale', rientro: 'Con i rientri', stretta: 'Righe corte' }],
    suono: ['Suono', { no: 'Silenzio', pioggia: 'Pioggia', mare: 'Mare', vento: 'Vento', camino: 'Camino', notte: 'Notte', accordi: 'Accordi' }]
  };
  var CHIAVI = Object.keys(VARIABILI), DISEGNI = 6;
  var PRONTE = [
    { nome: 'Giorno', colori: 'malva', luce: 'chiaro', carattere: 'normale', pagina: 'normale', suono: 'no' },
    { nome: 'Notte', colori: 'walkman', luce: 'scuro', carattere: 'grazie', pagina: 'normale', suono: 'pioggia' },
    { nome: 'Libro', colori: 'polaroid', luce: 'chiaro', carattere: 'grazie', pagina: 'rientro', suono: 'no' },
    { nome: 'Studio', colori: 'miami', luce: 'chiaro', carattere: 'leggibile', pagina: 'stretta', suono: 'no' }
  ];

  /* ---------- leggere e scrivere ---------- */
  function ricordo(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function valida(k, v) { return Object.prototype.hasOwnProperty.call(VARIABILI[k][1], v); }
  /* tiene solo valori conosciuti: può arrivare da un file */
  function pulisci(o) {
    var esce = {};
    if (!o || typeof o !== 'object') return esce;
    CHIAVI.forEach(function (k) { if (valida(k, o[k])) esce[k] = o[k]; });
    if (o.disegno > 0 && o.disegno < DISEGNI) esce.disegno = Math.floor(o.disegno);
    return esce;
  }
  /* un foglio nuovo non è ancora nell'archivio: la scelta aspetta il primo salvataggio */
  var inAttesa = {};
  function di(id) { var v = A.voce(id); return pulisci(v && v.aspetto || inAttesa[id]); }
  function scrivi(id, o) {
    inAttesa[id] = o;
    try { if (A.aspetto(id, o)) delete inAttesa[id]; } catch (e) { /* vale per questa visita */ }
  }
  function generali() {
    var p = {}, tema = ricordo('aldodadone.tema');
    try { p = JSON.parse(ricordo('aldodadone.scrittura.preferenze')) || {}; } catch (e) { /* quelle di partenza */ }
    var c = ricordo('aldodadone.scrittura.colori');
    return {
      colori: valida('colori', c) ? c : 'malva', luce: tema || (matchMedia('(prefers-color-scheme:dark)').matches ? 'scuro' : 'chiaro'), tema: tema,
      carattere: valida('carattere', p.carattere) ? p.carattere : 'normale', pagina: 'normale', suono: 'no'
    };
  }
  function mie() {
    try { return (JSON.parse(ricordo(MIE)) || []).filter(function (a) { return a && typeof a.nome === 'string'; }).map(function (a) { return Object.assign(pulisci(a), { nome: a.nome }); }); } catch (e) { return []; }
  }
  function salvaMie(l) { try { localStorage.setItem(MIE, JSON.stringify(l)); return true; } catch (e) { K.avvisa('Non riesco a salvarla.'); return false; } }
  function propria(o) { return CHIAVI.some(function (k) { return o[k]; }); }
  function uguali(a, o) { var g = Object.assign(generali(), o); return CHIAVI.every(function (k) { return a[k] === g[k]; }); }

  /* ---------- la cascata ---------- */
  var aperta = null; /* { o, velo, scatola, radici, scelte } */
  function movimento() { return radice.dataset.animazioni !== 'no' && !matchMedia('(prefers-reduced-motion:reduce)').matches; }
  function bottone(nome, segno) {
    var b = crea('button', 'goccia');
    b.type = 'button';
    if (segno) b.appendChild(segno);
    b.appendChild(crea('span', '', nome));
    return b;
  }
  function tondo(a) {
    var t = crea('i', 'tinta');
    t.dataset.colori = a.colori;
    if (a.luce) t.style.colorScheme = a.luce === 'scuro' ? 'dark' : 'light';
    return t;
  }

  /* tutte finiscono insieme, così al contrario ripartono dall'ultima */
  function anima(piano, da) {
    var l = [].slice.call(piano.children), passo = Math.min(45, 300 / l.length);
    piano.moti = [];
    if (!movimento()) return;
    l.forEach(function (e, i) {
      var r = e.getBoundingClientRect(), ultimo = l.length - 1 - i, partenza = da(r, e);
      piano.moti.push(e.animate([Object.assign({ opacity: 0 }, partenza), { opacity: 1, transform: 'none' }],
        { duration: 440, delay: i * passo, endDelay: ultimo * passo, easing: 'cubic-bezier(.25,.75,.25,1)', fill: 'both' }));
    });
  }
  function riavvolgi(piano) {
    return Promise.all(piano.moti.map(function (m) { m.playbackRate = 1.7; m.reverse(); return m.finished.catch(function () {}); }));
  }
  function daOrigine(r) {
    var o = aperta.o.origine.getBoundingClientRect();
    return { transform: 'translate(' + (o.left + o.width / 2 - r.left - r.width / 2) * .45 + 'px,' + (o.top + o.height / 2 - r.top - r.height / 2) * .6 + 'px) scale(.7)' };
  }

  function posa(p) {
    p.classList.remove('scorre');
    aperta.o.posa(p);
    p.classList.toggle('scorre', p.scrollHeight > p.clientHeight + 1);
  }
  function mostraRadici() {
    var p = crea('div', 'piano');
    voci().forEach(function (v) {
      var b = bottone(v[1]);
      b.dataset.voce = v[0];
      b.setAttribute('aria-expanded', 'false');
      b.addEventListener('click', function () { if (!aperta.ferma) mostraScelte(v[0], b); });
      p.appendChild(b);
    });
    aperta.scatola.appendChild(p);
    aperta.radici = p;
    posa(p);
    anima(p, daOrigine);
  }
  function voci() {
    var l = [['atmosfera', 'Atmosfera']];
    if (aperta.o.copertina) l.push(['disegno', 'Copertina']);
    return l.concat(CHIAVI.map(function (k) { return [k, VARIABILI[k][0]]; }));
  }

  function mostraScelte(quale, da, fermi) {
    var o = aperta.o, p = crea('div', 'piano piano-' + quale), nome = voci().filter(function (v) { return v[0] === quale; })[0][1], testa = bottone(nome);
    p.setAttribute('role', 'group');
    p.setAttribute('aria-label', nome);
    testa.classList.add('testa');
    testa.setAttribute('aria-expanded', 'true');
    testa.addEventListener('click', risali);
    p.appendChild(testa);
    function voce(b, scelta, fai) {
      b.segna = function () { b.setAttribute('aria-pressed', scelta() ? 'true' : 'false'); };
      b.addEventListener('click', function () { if (aperta.ferma) return; fai(); aggiorna(p); });
      p.appendChild(b);
      return b;
    }
    function cambia(fn) { var n = di(o.id); fn(n); scrivi(o.id, n); o.dopo(n, quale); }
    if (quale === 'atmosfera') atmosfere(p, voce, cambia);
    else if (quale === 'disegno') {
      for (var i = 0; i < DISEGNI; i++) (function (i) {
        var b = crea('button', 'goccia mini');
        b.type = 'button';
        b.setAttribute('aria-label', 'Copertina ' + (i + 1));
        b.appendChild(o.copertina(i));
        voce(b, function () { return (di(o.id).disegno || 0) === i; }, function () { cambia(function (n) { if (i) n.disegno = i; else delete n.disegno; }); });
      })(i);
    } else Object.keys(VARIABILI[quale][1]).forEach(function (v) {
      voce(bottone(VARIABILI[quale][1][v], quale === 'colori' ? tondo({ colori: v }) : null),
        function () { return Object.assign(generali(), di(o.id))[quale] === v; },
        function () { cambia(function (n) { n[quale] = v; }); });
    });
    aggiorna(p);

    if (aperta.scelte) aperta.scelte.remove();
    aperta.scatola.appendChild(p);
    aperta.scelte = p;
    p.da = da;
    if (aperta.radici) { aperta.radici.classList.add('dietro'); aperta.radici.inert = true; }
    posa(p);
    /* il bottone toccato va in cima, le alternative scendono da lui */
    var su = da && da.getBoundingClientRect(), qui = testa.getBoundingClientRect();
    if (da) da.classList.add('partito');
    anima(p, function (r, e) {
      if (!su) return daOrigine(r);
      return e === testa ? { opacity: 1, transform: 'translate(' + (su.left - qui.left) + 'px,' + (su.top - qui.top) + 'px)' } : { transform: 'translate(0,' + ((da ? su.top : qui.top) - r.top) * .5 + 'px) scale(.8)' };
    });
    if (fermi) p.moti.forEach(function (m) { m.finish(); });
    else testa.focus({ preventScroll: true });
    gradino();
  }
  function aggiorna(p) { [].forEach.call(p.children, function (b) { if (b.segna) b.segna(); }); if (p.isConnected) posa(p); }

  function atmosfere(p, voce, cambia) {
    var o = aperta.o;
    function metti(a) { cambia(function (n) { CHIAVI.forEach(function (k) { if (a) n[k] = a[k]; else delete n[k]; }); }); }
    function rifai() { var da = p.da; mostraScelte('atmosfera', da, true); }
    voce(bottone('Come le impostazioni'), function () { return !propria(di(o.id)); }, function () { metti(null); }).classList.add('larga');
    PRONTE.concat(mie()).forEach(function (a) { voce(bottone(a.nome, tondo(a)), function () { return propria(di(o.id)) && uguali(a, di(o.id)); }, function () { metti(a); }); });

    function scelta(l) { return propria(di(o.id)) && l.filter(function (a) { return uguali(a, di(o.id)); })[0]; }
    var salva = bottone('+ Salva questa'), modulo = crea('form', 'goccia nome-atmosfera'), campo = crea('input'), via = bottone('');
    salva.segna = function () { salva.hidden = !propria(di(o.id)) || !!scelta(PRONTE.concat(mie())); modulo.hidden = true; };
    salva.addEventListener('click', function () { salva.hidden = true; modulo.hidden = false; posa(p); campo.focus(); });
    campo.placeholder = 'Come si chiama?';
    campo.maxLength = 24;
    campo.setAttribute('aria-label', 'Nome dell’atmosfera');
    var ok = crea('button', '', 'Salva');
    ok.type = 'submit';
    modulo.append(campo, ok);
    modulo.addEventListener('submit', function (e) {
      e.preventDefault();
      var nome = campo.value.trim(), tutte = Object.assign(generali(), di(o.id)), a = { nome: nome };
      if (!nome) { campo.focus(); return; }
      CHIAVI.forEach(function (k) { a[k] = tutte[k]; });
      if (!salvaMie(mie().concat(a))) return;
      metti(a);
      rifai();
    });
    via.segna = function () { var a = scelta(mie()); via.hidden = !a; via.lastChild.textContent = a ? 'Togli «' + a.nome + '»' : ''; };
    via.addEventListener('click', function () {
      var a = scelta(mie()), prima = mie();
      if (!salvaMie(prima.filter(function (x) { return x.nome !== a.nome || !uguali(x, di(o.id)); }))) return;
      rifai();
      K.avvisa('Tolta dalle atmosfere. Il progetto resta così.', 'Annulla', function () { salvaMie(prima); if (aperta && aperta.scelte) rifai(); });
    });
    p.append(salva, modulo, via);
  }

  /* un gradino indietro: dalle alternative ai bottoni, dai bottoni a niente */
  function risali() {
    if (!aperta || aperta.ferma || !aperta.scelte) return;
    var p = aperta.scelte, qui = aperta;
    aperta.scelte = null;
    aperta.ferma = true;
    if (aperta.radici) { aperta.radici.classList.remove('dietro'); aperta.radici.inert = false; }
    gradino();
    riavvolgi(p).then(function () {
      p.remove();
      qui.ferma = false;
      if (aperta !== qui) return;
      if (!qui.radici) mostraRadici();
      if (p.da) { p.da.classList.remove('partito'); p.da.focus({ preventScroll: true }); } else qui.radici.firstChild.focus({ preventScroll: true });
    });
  }
  function indietro() { if (aperta && aperta.scelte && aperta.radici) risali(); else chiudi(); }

  function chiudi() {
    if (!aperta) return;
    var qui = aperta, p = qui.scelte, r = qui.radici;
    aperta = null;
    qui.velo.remove();
    if (qui.guardia) qui.guardia.destroy();
    removeEventListener('resize', misura);
    document.removeEventListener('keydown', tasti, true);
    qui.scatola.inert = true;
    qui.o.chiusa();
    gradino();
    if (r) r.classList.remove('dietro');
    (p ? riavvolgi(p) : Promise.resolve()).then(function () {
      if (p) { if (p.da) p.da.classList.remove('partito'); p.remove(); }
      return r && riavvolgi(r);
    }).then(function () { qui.scatola.remove(); });
  }
  function tasti(e) {
    if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); indietro(); return; }
    var passo = { ArrowDown: 1, ArrowUp: -1 }[e.key], p = aperta.scelte || aperta.radici;
    if (!passo || !p) return;
    var l = [].filter.call(p.querySelectorAll('button'), function (b) { return b.offsetParent || b.getClientRects().length; }), n = l.indexOf(document.activeElement);
    e.preventDefault();
    l[(n + passo + l.length) % l.length].focus();
  }
  /* la tastiera del telefono cambia solo l'altezza: si chiude quando si gira lo schermo */
  var larghezza = 0;
  function misura() { if (innerWidth !== larghezza) chiudi(); }
  function gradino() { document.dispatchEvent(new CustomEvent('scrittura:gradino')); }

  /* o: { id, nome, origine, posa(piano), dopo(aspetto, cosa), chiusa(), copertina(n)?, subito? } */
  function apri(o) {
    if (aperta) return;
    aperta = { o: o, velo: crea('div', 'velo-aspetto'), scatola: crea('div', 'aspetto') };
    aperta.scatola.setAttribute('role', 'group');
    aperta.scatola.setAttribute('aria-label', 'Personalizza ' + o.nome);
    /* il dito che ha tenuto premuto si alza qui sopra: conta solo un tocco nuovo */
    var nuovo = false;
    aperta.velo.addEventListener('pointerdown', function () { nuovo = true; });
    aperta.velo.addEventListener('click', function () { if (nuovo) chiudi(); });
    document.body.append(aperta.velo, aperta.scatola);
    document.addEventListener('keydown', tasti, true);
    addEventListener('resize', misura);
    larghezza = innerWidth;
    if (o.subito) mostraScelte(o.subito); else { mostraRadici(); aperta.radici.firstChild.focus({ preventScroll: true }); }
    /* sullo scaffale il tasto indietro del telefono chiude la cascata; nel foglio ci pensa gerarchia.js */
    if (o.guardia && window.CloseWatcher) { aperta.guardia = new CloseWatcher(); aperta.guardia.onclose = chiudi; }
    gradino();
  }

  window.ScritturaAspetto = {
    pulisci: pulisci, di: di, scrivi: scrivi, generali: generali, valori: VARIABILI, apri: apri, chiudi: chiudi, indietro: indietro, anima: anima, riavvolgi: riavvolgi, movimento: movimento,
    livelli: function () { return !aperta ? 0 : aperta.scelte && aperta.radici ? 2 : 1; }
  };
})();
