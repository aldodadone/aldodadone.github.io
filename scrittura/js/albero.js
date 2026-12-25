/* ==========================================================================
   Solo nello spazio creativo: l'albero della storia.
   Dal titolo nasce un tronco; personaggi e luoghi sono i suoi rami, e ogni
   risposta fa crescere il ramo dopo. Il foglio non si chiude e non si copre:
   si scolorisce, resta dietro, e quando si torna il cursore è dov'era.
   Non c'è niente da salvare: quello che si scrive è già al suo posto.
   ========================================================================== */
(function () {
  'use strict';
  var A = window.ScritturaArchivio, P = window.ScritturaFoglio, crea = P.crea, radice = document.documentElement;
  function $(id) { return document.getElementById(id); }

  /* ---------- le domande ----------
     campo: dove finisce la risposta nell'archivio. Dove più domande riempiono
     lo stesso campo, «prima» apre la riga e le distingue.
     x e riga: il posto nell'albero; da: i rami da cui nasce. */
  var TIPI = {
    personaggio: { nome: 'Personaggio', tratti: [
      { id: 'nome', campo: 'nome', chiede: 'Come si chiama?', aiuto: 'Va bene anche un soprannome' },
      { id: 'pronomi', nome: 'Pronomi', campo: 'pronomi', chiede: 'Con quali pronomi ne parli?', aiuto: 'Scegli o scrivi i tuoi', scelte: function () { return ['lei', 'lui', 'loro']; }, x: -1, riga: 1, da: ['nome'] },
      { id: 'chi', nome: 'Chi è', campo: 'chi', chiede: 'Chi è, quando la storia comincia?', aiuto: 'Che vita fa, con chi sta', x: 0, riga: 1, da: ['nome'] },
      { id: 'voce', nome: 'Voce', campo: 'voce', chiede: 'Come parla?', aiuto: 'Parole che ripete, silenzi', x: 1, riga: 1, da: ['nome'] },
      { id: 'vuole', nome: 'Vuole', campo: 'vuole', chiede: 'Che cosa vuole più di tutto?', aiuto: 'Una casa, una risposta, una persona', x: -0.62, riga: 2, da: ['chi'] },
      { id: 'paura', nome: 'Paura', campo: 'paura', chiede: 'Di che cosa ha paura?', aiuto: 'Anche una paura piccola', x: 0.62, riga: 2, da: ['chi'] },
      { id: 'ostacolo', nome: 'Ostacolo', campo: 'vuole', prima: 'Ostacolo: ', chiede: 'Che cosa si mette in mezzo?', aiuto: 'Qualcuno, qualcosa, il suo carattere', x: -0.62, riga: 3, da: ['vuole'] },
      { id: 'segreto', nome: 'Segreto', campo: 'note', prima: 'Segreto: ', chiede: 'Che cosa non racconta a nessuno?', aiuto: 'Forse nemmeno a te', x: 0.62, riga: 3, da: ['paura'] },
      { id: 'legami', nome: 'Legami', campo: 'note', prima: 'Legami: ', chiede: 'Chi conta nella sua vita?', aiuto: 'Un nome, o più di uno', scelte: nomi, piu: true, x: -0.62, riga: 4, da: ['ostacolo'] },
      { id: 'altro', nome: 'Altro', campo: 'note', chiede: 'Che cos’altro vuoi ricordare?', aiuto: 'Quello che non sta altrove', x: 0.62, riga: 4, da: ['segreto'] }] },
    luogo: { nome: 'Luogo', tratti: [
      { id: 'nome', campo: 'nome', chiede: 'Come si chiama questo posto?', aiuto: 'Anche solo «la cucina» o «il faro»' },
      { id: 'quando', nome: 'Quando', campo: 'chi', prima: 'Quando: ', chiede: 'In che momento ci arriviamo?', aiuto: 'L’ora, la stagione, l’epoca', x: -1, riga: 1, da: ['nome'] },
      { id: 'chi', nome: 'Si vede', campo: 'chi', chiede: 'Che cosa si vede arrivando?', aiuto: 'La prima cosa che salta agli occhi', x: 0, riga: 1, da: ['nome'] },
      { id: 'sensi', nome: 'Si sente', campo: 'sensi', chiede: 'Che cosa si sente?', aiuto: 'Suoni, odori, luce, caldo o freddo', x: 1, riga: 1, da: ['nome'] },
      { id: 'vuole', nome: 'Succede', campo: 'vuole', chiede: 'Che cosa ci succede?', aiuto: 'Una volta, o tutti i giorni', x: -0.62, riga: 2, da: ['chi'] },
      { id: 'nasconde', nome: 'Nasconde', campo: 'note', prima: 'Nasconde: ', chiede: 'Che cosa nasconde?', aiuto: 'Un oggetto, una porta chiusa', x: 0.62, riga: 2, da: ['chi'] },
      { id: 'legami', nome: 'Chi ci sta', campo: 'note', prima: 'Chi ci sta: ', chiede: 'Chi si incontra qui?', aiuto: 'Un nome, o più di uno', scelte: nomi, piu: true, x: -0.62, riga: 3, da: ['vuole'] },
      { id: 'altro', nome: 'Altro', campo: 'note', chiede: 'Che cos’altro vuoi ricordare?', aiuto: 'Quello che non sta altrove', x: 0.62, riga: 3, da: ['nasconde'] }] }
  };
  var ICONE = {
    personaggio: '<circle cx="12" cy="8.500" r="4"/><path d="M4.500 20c.8-4 3.800-6 7.500-6s6.700 2 7.500 6"/>',
    luogo: '<path d="M12 21s-6.500-5.600-6.500-11a6.500 6.500 0 0 1 13 0c0 5.400-6.500 11-6.500 11Z"/><circle cx="12" cy="10" r="2.300"/>',
    pronomi: '<path d="M4 6h16v10h-9l-4 4v-4H4z"/>',
    'personaggio/chi': '<path d="M4 11l8-7 8 7v9H4zM10 20v-6h4v6"/>',
    'luogo/chi': '<path d="M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12Z"/><circle cx="12" cy="12" r="2.800"/>',
    voce: '<path d="M5 10v4M9 6v12M13 9v6M17 4v16M21 10v4"/>', sensi: '<path d="M5 10v4M9 6v12M13 9v6M17 4v16M21 10v4"/>',
    'personaggio/vuole': '<path d="M12 3l2.600 5.700 6.200.700-4.600 4.200 1.300 6.100L12 16.600l-5.500 3.100 1.300-6.100L3.200 9.400l6.200-.700z"/>',
    'luogo/vuole': '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.600 5.600l2.800 2.800M15.600 15.600l2.800 2.800M18.400 5.600l-2.800 2.800M8.400 15.600l-2.800 2.800"/>',
    ostacolo: '<path d="M3 19l6-11 4 6 2-3 6 8z"/>', paura: '<path d="M13 3L5 14h6l-1 7 8-11h-6z"/>',
    segreto: '<rect x="5" y="11" width="14" height="9" rx="2.500"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>', nasconde: '<rect x="5" y="11" width="14" height="9" rx="2.500"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    legami: '<circle cx="7" cy="8" r="3"/><circle cx="17" cy="8" r="3"/><path d="M2.500 19c.5-3 2-4.500 4.500-4.500s4 1.500 5 3c1-1.500 2.500-3 5-3s4 1.500 4.500 4.500"/>',
    quando: '<circle cx="12" cy="12" r="8.500"/><path d="M12 7v5l3.500 2"/>', altro: '<path d="M4 20l1-4.500L16 4.500l3.500 3.500L8.500 19z"/>', piu: '<path d="M12 5v14M5 12h14"/>'
  };
  var FOGLIA = 'M0 0C2-11 13-15 22-12C20-2 11 4 0 0Z', NS = 'http://www.w3.org/2000/svg';

  /* ---------- quello che c'è scritto ---------- */
  function tipoDi(s) { return TIPI[s.tipo] ? s.tipo : 'personaggio'; }
  function tratti(s) { return TIPI[tipoDi(s)].tratti; }
  function elenco() { return A.schede(P.testoId()); }
  function pezzi(v) { return v.split(',').map(function (x) { return x.trim(); }).filter(Boolean); }
  function nomi() {
    return elenco().filter(function (s) { return tipoDi(s) === 'personaggio' && s.nome && s.id !== aperto; }).map(function (s) { return s.nome; });
  }
  /* un campo si divide fra i suoi rami; quello che non ha un'etichetta va al ramo che non ne ha */
  function dividi(s, campo) {
    var qui = tratti(s).filter(function (d) { return d.campo === campo; }), esce = {}, ora = qui.filter(function (d) { return !d.prima; })[0].id;
    (s[campo] || '').split('\n').forEach(function (riga) {
      var d = qui.filter(function (x) { return x.prima && riga.indexOf(x.prima.trim()) === 0; })[0];
      if (d) { ora = d.id; riga = riga.slice(d.prima.trim().length).replace(/^ /, ''); }
      esce[ora] = ora in esce ? esce[ora] + '\n' + riga : riga;
    });
    return esce;
  }
  function risposta(s, d) { return dividi(s, d.campo)[d.id] || ''; }
  function scrivi(id, d, valore) {
    var l = elenco().slice(), i = l.map(function (x) { return x.id; }).indexOf(id), s = {}, prima = i < 0 ? { id: id, tipo: nuovo.tipo, nome: '' } : l[i];
    Object.keys(prima).forEach(function (k) { s[k] = prima[k]; });
    var parti = dividi(s, d.campo);
    parti[d.id] = valore;
    var testo = tratti(s).filter(function (x) { return x.campo === d.campo; }).sort(function (a, b) { return (a.prima ? 1 : 0) - (b.prima ? 1 : 0); }).map(function (x) {
      var v = (parti[x.id] || '').trim();
      return v && (x.prima || '') + v;
    }).filter(Boolean).join('\n');
    if (testo || d.campo === 'nome') s[d.campo] = testo; else delete s[d.campo];
    if (i < 0) { if (!testo) return; l.push(s); } else l[i] = s;
    metti(l);
  }
  function metti(l) {
    A.cambiaSchede(P.testoId(), l);
    P.modificato(); /* anche un testo ancora vuoto si salva, se il suo albero è cominciato */
    if (!A.schedeSalvate() && !detto) { detto = true; P.avvisa('Questo browser non mi lascia salvare: l’albero resta solo finché non chiudi.'); }
  }
  function haQualcosa(s) { return tratti(s).some(function (d) { return risposta(s, d).trim(); }); }
  function volte(nome) {
    var cerca = (nome || '').trim().toLocaleLowerCase('it'), n = 0;
    if (!cerca) return 0;
    testoFermo.forEach(function (t) {
      for (var i = t.indexOf(cerca); i >= 0; i = t.indexOf(cerca, i + cerca.length)) {
        if (!/[\p{L}\p{N}]/u.test(t[i - 1] || '') && !/[\p{L}\p{N}]/u.test(t[i + cerca.length] || '')) n++;
      }
    });
    return n;
  }

  /* ---------- la scena ---------- */
  var scena = $('albero'), mondo = $('albero-mondo'), fogli = $('albero-fili'), casa = $('albero-nodi'), fiore = $('albero-domanda');
  var campo = $('albero-campo'), gocce = $('albero-gocce'), chiede = $('albero-chiede');
  var N = {}, F = {}; /* nodi e fili: ognuno insegue il suo posto */
  var vivo = false, aperto = null, attivo = null, nuovo = null, visti = {}, saltati = {}, testoFermo = [], detto = false;
  var sboccio = 0, alto = 0, meta = null, gira = 0, ultimo = 0, altezza = 0;
  var RIGA = 142, PASSO = 152;

  function scheda(id) {
    return elenco().filter(function (s) { return s.id === id; })[0] || (nuovo && nuovo.id === id ? nuovo : null);
  }
  function tratto(s, id) { return tratti(s).filter(function (d) { return d.id === id; })[0]; }
  function nato(s, d) {
    if (!d.da || visti[s.id + '/' + d.id] || risposta(s, d)) return true;
    if (d.da.some(function (p) { return visti[s.id + '/' + p] || risposta(s, tratto(s, p)); })) return true;
    /* un ramo già scritto più in là tiene in vita quelli che lo reggono */
    return tratti(s).some(function (x) { return x.da && x.da.indexOf(d.id) >= 0 && nato2(s, x); });
  }
  function nato2(s, d) { return !!risposta(s, d) || tratti(s).some(function (x) { return x.da && x.da.indexOf(d.id) >= 0 && nato2(s, x); }); }
  function icona(k) { return '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + ICONE[k] + '</svg>'; }

  /* dove va ogni cosa. Si richiama a ogni cambiamento: il movimento viene da sé */
  function disponi() {
    var W = scena.clientWidth, largo = Math.min(W * 0.31, 190), lato = Math.min(W * 0.26, 170), vuole = [], fili = [];
    var l = elenco().slice();
    if (nuovo && !l.some(function (s) { return s.id === nuovo.id; })) l.push(nuovo);
    var y = 96, rigaAperta = -1, ultimaRiga = Math.ceil(l.length / 2);
    vuole.push({ k: 'radice', tipo: 'radice', x: 0, y: y, testo: titolo(), aria: aperto ? titolo() + ': torna a tutto l’albero' : titolo() + ': torna al testo', v: attivo ? 0.45 : 1 });
    y += 40;
    var righe = [];
    for (var r = 0; r <= ultimaRiga; r++) {
      y += r ? PASSO : 100;
      righe.push(y);
      if (r === ultimaRiga) break;
      for (var c = 0; c < 2 && r * 2 + c < l.length; c++) {
        var s = l[r * 2 + c], qui = aperto === s.id, n = volte(s.nome), lontano = aperto && !qui, m = c ? 1 : -1;
        var nome = s.nome || 'Senza nome', cosa = TIPI[tipoDi(s)].nome, sotto = n ? P.plurale(n, 'volta', 'volte') + ' nel testo' : cosa;
        if (qui) rigaAperta = r;
        vuole.push({ k: s.id, tipo: 'ramo', x: qui ? 0 : m * (lontano && Math.floor(indice(l, aperto) / 2) === r ? Math.min(W * 0.4, 300) : lato), y: y, icona: tipoDi(s), testo: nome, sotto: sotto,
          acceso: !!s.nome, attivo: qui && attivo === 'nome', v: lontano ? 0.22 : qui && attivo && attivo !== 'nome' ? 0.6 : 1, muto: lontano && Math.floor(indice(l, aperto) / 2) === r,
          aria: nome + ', ' + cosa + (n ? ', ' + sotto : ''), espanso: qui });
        fili.push({ k: 'g' + s.id, a: 'giunto' + r, b: s.id, modo: 'ramo', pieno: !!s.nome, v: lontano ? 0.22 : 1, foglia: true, verso: m });
      }
      if (rigaAperta === r) y += albero(l[indice(l, aperto)], y);
    }
    function albero(s, da) {
      var fondo = 0, posti = {}, elem = tratti(s), rigaAttiva = attivo ? tratto(s, attivo).riga || 0 : 99;
      elem.slice(1).forEach(function (d) {
        if (!nato(s, d)) return;
        var v = risposta(s, d).trim(), si = attivo === d.id, giu = d.riga * RIGA + (d.riga > rigaAttiva ? alto - 26 : 0), k = s.id + '/' + d.id;
        fondo = Math.max(fondo, giu);
        posti[d.id] = true;
        vuole.push({ k: k, tipo: 'tratto', x: d.x * largo, y: da + giu, icona: ICONE[d.id] ? d.id : tipoDi(s) + '/' + d.id, testo: v || d.nome, acceso: !!v, attivo: si, pronto: !v,
          v: attivo && !si ? 0.6 : 1, muto: !!attivo && !si && d.riga === rigaAttiva, aria: d.nome + (v ? ': ' + v : ', da scrivere'), nasce: s.id });
      });
      elem.slice(1).forEach(function (d) {
        if (posti[d.id]) d.da.forEach(function (p) { fili.push({ k: s.id + p + d.id, a: p === 'nome' ? s.id : s.id + '/' + p, b: s.id + '/' + d.id, modo: 'tratto', pieno: !!risposta(s, d).trim() || attivo === d.id, foglia: !!risposta(s, d).trim(), v: 1, verso: d.x < 0 ? -1 : 1 }); });
      });
      if (attivo) fondo = Math.max(fondo, (rigaAttiva * RIGA) + alto + 20);
      if (!attivo && haQualcosa(s)) { fondo += 118; vuole.push({ k: s.id + '#via', tipo: 'azione', x: 0, y: da + fondo, testo: 'Elimina', aria: 'Elimina ' + (s.nome || 'questo ramo'), v: 1, nasce: s.id }); }
      return fondo + 10;
    }
    var gemme = aperto ? 0.22 : 1;
    [['personaggio', -1], ['luogo', 1]].forEach(function (x) {
      vuole.push({ k: '+' + x[0], tipo: 'gemma', x: x[1] * lato, y: y, icona: 'piu', testo: TIPI[x[0]].nome, aria: 'Nuovo ' + x[0], v: gemme });
      fili.push({ k: 'g+' + x[0], a: 'giunto' + ultimaRiga, b: '+' + x[0], modo: 'ramo', pieno: false, v: gemme, verso: x[1] });
    });
    /* il tronco: un segmento per riga, da un giunto all'altro */
    righe.forEach(function (yr, r) {
      vuole.push({ k: 'giunto' + r, tipo: 'giunto', x: 0, y: yr - 86, v: 1 });
      fili.push({ k: 't' + r, a: r ? 'giunto' + (r - 1) : 'radice', b: 'giunto' + r, modo: 'tronco', pieno: r < ultimaRiga, v: rigaAperta >= 0 && r > rigaAperta ? 0 : aperto ? 0.4 : 1 });
    });
    /* chi conta per chi: un filo leggero, quando si guarda tutto l'albero */
    if (!aperto) l.forEach(function (s) {
      var con = pezzi(risposta(s, tratto(s, 'legami'))).map(function (x) { return x.toLocaleLowerCase('it'); });
      l.forEach(function (z) {
        if (z === s || !z.nome || con.indexOf(z.nome.toLocaleLowerCase('it')) < 0 || F['l' + z.id + s.id] && fili.some(function (f) { return f.k === 'l' + z.id + s.id; })) return;
        fili.push({ k: 'l' + s.id + z.id, a: s.id, b: z.id, modo: 'legame', v: 0.75 });
      });
    });

    altezza = y + 200;
    rendi(vuole, fili);
    muovi();
  }
  function indice(l, id) { return l.map(function (s) { return s.id; }).indexOf(id); }
  function titolo() { return $('titolo').value.trim() || 'La tua storia'; }

  function rendi(vuole, fili) {
    var ora = performance.now(), dopo = null, nuovi = 0, tieni = {};
    vuole.forEach(function (w) {
      var n = N[w.k];
      tieni[w.k] = true;
      if (!n) {
        var da = N[w.nasce] || N.radice || { x: 0, y: w.y };
        n = N[w.k] = { x: w.nasce ? da.x : w.tipo === 'giunto' ? 0 : w.x * 0.3, y: w.nasce ? da.y : w.y - 50, s: 0, o: 1, quando: ora + nuovi * 95 };
        if (w.tipo === 'giunto') n.s = 1; else nuovi++;
        if (w.tipo !== 'giunto') {
          n.e = crea('div', 'nodo');
          n.b = crea('button');
          n.b.type = 'button';
          n.e.appendChild(n.b);
          if (w.icona) { n.b.innerHTML = icona(w.icona); n.t = crea('span'); n.t.setAttribute('aria-hidden', 'true'); n.e.appendChild(n.t); }
          n.e.addEventListener('click', function () { tocca(w.k); });
          casa.insertBefore(n.e, dopo ? dopo.nextSibling : casa.firstChild);
        }
      }
      if (n.via) { n.via = false; n.quando = ora; }
      n.tx = w.x; n.ty = w.y; n.ts = 1; n.to = w.v;
      if (!n.e) return;
      dopo = n.e;
      n.e.className = 'nodo ' + w.tipo + (w.acceso ? ' acceso' : '') + (w.pronto ? ' pronto' : '') + (w.attivo ? ' attivo' : '') + (w.muto ? ' muto' : '');
      n.b.setAttribute('aria-label', w.aria);
      if (w.tipo === 'ramo') n.b.setAttribute('aria-expanded', w.espanso ? 'true' : 'false');
      if (!w.icona) { n.b.textContent = w.testo; return; }
      n.t.textContent = '';
      n.t.appendChild(crea('b', '', w.testo));
      if (w.sotto) n.t.appendChild(crea('small', '', w.sotto));
    });
    Object.keys(N).forEach(function (k) {
      var n = N[k];
      if (tieni[k] || n.via) return;
      if (!n.e) { delete N[k]; return; }
      /* chi se ne va rientra nel ramo da cui era nato */
      var da = N[k.split(/[/#]/)[0]];
      n.via = true; n.ts = 0; n.to = 0; n.quando = 0;
      if (da && da !== n) { n.tx = da.tx; n.ty = da.ty; }
      if (n.e.contains(document.activeElement)) scena.focus({ preventScroll: true });
    });
    var restano = {};
    fili.forEach(function (w) {
      restano[w.k] = true;
      var f = F[w.k];
      if (!f) {
        f = F[w.k] = { p: 0, c: 0, o: 0 };
        f.g = document.createElementNS(NS, 'g');
        f.g.setAttribute('class', 'filo ' + w.modo);
        f.g.innerHTML = '<path class="spento"/><path class="pieno" pathLength="1" stroke-dasharray="1 1"/><path class="foglia" d="' + FOGLIA + '"/>';
        f.spento = f.g.children[0]; f.luce = f.g.children[1]; f.foglia = f.g.children[2];
        fogli.appendChild(f.g);
      }
      f.w = w; f.via = false;
    });
    Object.keys(F).forEach(function (k) { if (!restano[k]) F[k].via = true; });
  }

  /* ---------- il movimento ---------- */
  function muovi() { if (!gira) { ultimo = performance.now(); gira = requestAnimationFrame(giro); } }
  function giro(t) {
    var dt = Math.min(0.05, Math.max(0.001, (t - ultimo) / 1000)), fermo = !P.movimento();
    ultimo = t;
    var m = fermo ? 1 : 1 - Math.exp(-dt * 4.6), lento = fermo ? 1 : 1 - Math.exp(-dt * 2.8), resta = 0;
    function verso(o, k, a, q, scala) { var d = a - o[k]; o[k] += d * q; if (Math.abs(d) * (scala || 1) > 0.3) resta++; else o[k] = a; }
    var mezzo = scena.clientWidth / 2;
    Object.keys(N).forEach(function (k) {
      var n = N[k];
      if (!fermo && t < n.quando) { resta++; if (n.e) n.e.style.visibility = 'hidden'; return; }
      verso(n, 'x', n.tx, m); verso(n, 'y', n.ty, m); verso(n, 's', n.ts, n.via ? m : lento * 1.5, 40); verso(n, 'o', n.to, m, 40);
      if (!n.e) return;
      if (n.via && n.s < 0.04) { n.e.remove(); delete N[k]; return; }
      n.e.style.transform = 'translate(' + (mezzo + n.x) + 'px,' + n.y + 'px) scale(' + n.s + ')';
      n.e.style.opacity = n.o * Math.min(1, n.s * 1.6);
      n.e.style.visibility = '';
    });
    Object.keys(F).forEach(function (k) {
      var f = F[k], w = f.w, a = N[w.a], b = N[w.b];
      if (!a || !b || f.via && f.o < 0.03) { if (f.via || !a || !b) { f.g.remove(); delete F[k]; } return; }
      var pronto = fermo || t >= b.quando;
      if (!pronto) { resta++; f.g.style.opacity = 0; return; }
      verso(f, 'p', 1, lento, 40); verso(f, 'c', w.pieno ? 1 : 0, lento, 40); verso(f, 'o', f.via ? 0 : w.v, m, 40);
      var x1 = mezzo + a.x, y1 = a.y + (w.a === 'radice' ? 26 : 0), x2 = mezzo + b.x, y2 = b.y, d;
      if (w.modo === 'tronco') { y2 = y1 + (y2 - y1) * f.p; d = 'M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2; }
      else if (w.modo === 'legame') { var gx = (x1 + x2) / 2, su = Math.abs(x2 - x1) < 30 ? (x1 < mezzo ? -74 : 74) : 0; d = 'M' + x1 + ' ' + y1 + 'Q' + (gx + su) + ' ' + ((y1 + y2) / 2 - (su ? 0 : 46)) + ' ' + x2 + ' ' + y2; }
      else {
        x2 = x1 + (x2 - x1) * f.p; y2 = y1 + (y2 - y1) * f.p;
        var my = (y1 + y2) / 2;
        d = 'M' + x1 + ' ' + y1 + 'C' + x1 + ' ' + my + ' ' + x2 + ' ' + my + ' ' + x2 + ' ' + y2;
        var q = w.foglia ? Math.max(0, f.c * 2 - 1) : 0;
        f.foglia.setAttribute('transform', 'translate(' + (x1 + x2) / 2 + ' ' + my + ') scale(' + w.verso * q + ' ' + q + ') rotate(-12)');
      }
      f.spento.setAttribute('d', d); f.luce.setAttribute('d', d);
      f.luce.style.strokeDashoffset = 1 - f.c; f.luce.style.visibility = f.c < 0.02 ? 'hidden' : '';
      f.g.style.opacity = f.o;
    });
    /* la domanda sta attaccata al suo ramo */
    if (attivo) {
      var n = N[chiave()];
      var s = { v: sboccio }; verso(s, 'v', 1, m, 40); sboccio = s.v;
      if (n) {
        var largo = fiore.offsetWidth, x = Math.max(20, Math.min(scena.clientWidth - largo - 20, mezzo + n.x - largo / 2));
        fiore.style.transform = 'translate(' + x + 'px,' + (n.y + 46 + (1 - sboccio) * 24) + 'px)';
      }
      fiore.style.opacity = sboccio;
    }
    /* lo sguardo segue, finché non si scorre con le dita */
    if (meta !== null) {
      var qui = scena.scrollTop, va = Math.max(0, Math.min(meta, mondo.offsetHeight - scena.clientHeight)), g = va - qui;
      if (Math.abs(g) < 1.5) { scena.scrollTop = va; meta = null; } else { scena.scrollTop = qui + (Math.abs(g * m) < 1 ? Math.sign(g) : g * m); resta++; }
    }
    if (resta && vivo) gira = requestAnimationFrame(giro);
    else { gira = 0; if (vivo) stendi(true); }
  }
  /* la scena si allunga subito e si accorcia da ferma, così non salta */
  function stendi(ferma) {
    var h = Math.max(altezza + scena.clientHeight * (attivo ? 0.6 : 0.1), scena.clientHeight);
    if (ferma || h > mondo.offsetHeight) mondo.style.height = h + 'px';
  }
  function guarda(k) {
    stendi();
    var n = N[k];
    meta = n ? Math.max(0, n.ty - Math.max(104, scena.clientHeight * 0.17)) : 0;
    muovi();
  }
  ['wheel', 'touchmove'].forEach(function (x) { scena.addEventListener(x, function () { meta = null; }, { passive: true }); });

  /* ---------- le domande ---------- */
  function chiave() { return attivo === 'nome' ? aperto : aperto + '/' + attivo; }
  function misura() {
    campo.style.height = 'auto';
    campo.style.height = campo.scrollHeight + 'px';
    var h = fiore.offsetHeight + 30, cambia = Math.abs(h - alto) > 2;
    alto = h;
    return cambia;
  }
  function chiedi(id) {
    var s = scheda(aperto), d = tratto(s, id);
    attivo = id;
    visti[s.id + '/' + id] = true;
    sboccio = 0;
    fiore.hidden = false;
    chiede.textContent = d.chiede;
    campo.value = risposta(s, d);
    campo.placeholder = d.aiuto || '';
    gocce.textContent = '';
    (d.scelte ? d.scelte() : []).forEach(function (parola) {
      var b = crea('button', '', parola);
      b.type = 'button';
      b.addEventListener('click', function () {
        var ora = pezzi(campo.value), c = ora.indexOf(parola);
        if (c >= 0) ora.splice(c, 1); else if (d.piu) ora.push(parola); else ora = [parola];
        campo.value = ora.join(', ');
        scritto();
        if (!d.piu && c < 0) { var era = chiave(); setTimeout(function () { if (attivo && chiave() === era) avanti(); }, P.movimento() ? 380 : 0); }
      });
      gocce.appendChild(b);
    });
    segnaGocce();
    misura();
    disponi();
    guarda(chiave());
    campo.focus({ preventScroll: true }); /* subito, o il telefono non apre la tastiera */
    campo.setSelectionRange(campo.value.length, campo.value.length);
  }
  function segnaGocce() { var ora = pezzi(campo.value); [].forEach.call(gocce.children, function (b) { b.setAttribute('aria-pressed', ora.indexOf(b.textContent) >= 0 ? 'true' : 'false'); }); }
  function scritto() {
    var s = scheda(aperto);
    scrivi(aperto, tratto(s, attivo), campo.value);
    segnaGocce();
    misura();
    disponi();
  }
  function raccogli() { attivo = null; alto = 0; fiore.hidden = true; }
  /* la risposta entra nel suo ramo, e il pensiero passa al ramo dopo */
  function avanti() {
    var s = scheda(aperto), l = tratti(s), i = l.map(function (d) { return d.id; }).indexOf(attivo);
    if (!risposta(s, l[i])) saltati[s.id + '/' + attivo] = true;
    var p = l.slice(i + 1).concat(l.slice(0, i)).filter(function (d) { return !risposta(s, d) && !saltati[s.id + '/' + d.id] && nato(s, d); })[0];
    if (p) { chiedi(p.id); return; }
    raccogli();
    disponi();
    guarda(aperto);
    N[aperto].b.focus({ preventScroll: true });
  }
  campo.addEventListener('input', scritto);
  campo.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); avanti(); }
  });
  $('albero-avanti').addEventListener('click', avanti);

  /* ---------- toccare, salire, tornare ---------- */
  function tocca(k) {
    if (k === 'radice') { if (aperto) { risali(); if (aperto) risali(); } else torna(); return; }
    if (k[0] === '+') { lascia(); nuovo = { id: A.nuovoId(), tipo: k.slice(1), nome: '' }; aperto = nuovo.id; chiedi('nome'); return; }
    if (/#via$/.test(k)) { elimina(k.slice(0, -4)); return; }
    var due = k.split('/');
    if (due[1]) { if (attivo !== due[1]) chiedi(due[1]); return; }
    if (aperto === k) { if (attivo === 'nome') return; chiedi('nome'); return; }
    lascia();
    aperto = k;
    saltati = {};
    disponi();
    guarda(k);
  }
  /* un ramo rimasto senza niente non resta nell'albero */
  function lascia() {
    var era = aperto && scheda(aperto);
    raccogli();
    if (era && !haQualcosa(era)) { var l = elenco(), resto = l.filter(function (s) { return s.id !== era.id; }); if (resto.length !== l.length) metti(resto); }
    aperto = null;
    nuovo = null;
  }
  function risali() {
    var era = aperto;
    if (attivo) raccogli(); else lascia();
    if (aperto && !haQualcosa(scheda(aperto))) lascia();
    disponi();
    guarda(aperto);
    var n = N[era] && !N[era].via ? N[era] : N.radice;
    n.b.focus({ preventScroll: true });
    if (!aperto && n !== N.radice) guarda(era);
  }
  function indietro() { if (aperto) risali(); else torna(); }
  function elimina(id) {
    var testo = P.testoId(), prima = elenco().slice(), i = indice(prima, id), s = prima[i];
    lascia();
    metti(prima.filter(function (x) { return x.id !== id; }));
    disponi();
    guarda(null);
    N.radice.b.focus({ preventScroll: true });
    P.avvisa((s.nome || 'Il ramo') + ' non è più nell’albero.', 'Annulla', function () {
      var l = A.schede(testo).slice();
      l.splice(Math.min(i, l.length), 0, s);
      if (P.testoId() === testo) { metti(l); if (vivo) { disponi(); } } else A.cambiaSchede(testo, l);
    });
  }

  /* ---------- il foglio si scolorisce, e poi riprende colore ---------- */
  var posto = null, segno = null, guardia = null, foglioIntero = [document.querySelector('.barra'), document.querySelector('main'), $('tutto')];
  document.addEventListener('selectionchange', function () {
    var s = getSelection();
    if (!vivo && s.rangeCount && P.foglio.contains(s.anchorNode) && P.foglio.contains(s.focusNode)) segno = s.getRangeAt(0).cloneRange();
  });
  document.addEventListener('focusin', function (e) { if (!vivo && e.target.id === 'titolo') segno = null; });
  function ascolta() {
    /* il tasto indietro del telefono risale l'albero, non lascia la storia */
    if (!window.CloseWatcher) return;
    guardia = new window.CloseWatcher();
    guardia.onclose = function () { guardia = null; if (!vivo) return; indietro(); if (vivo) ascolta(); };
  }
  function apri() {
    if (vivo || A.spazio !== 'creativa') return;
    posto = { x: window.scrollX, y: window.scrollY };
    testoFermo = P.paragrafi(true).map(function (p) { return p.t.toLocaleLowerCase('it'); });
    P.mostraPannello(false);
    vivo = true;
    lascia();
    visti = {}; saltati = {};
    Object.keys(N).forEach(function (k) { if (N[k].e) N[k].e.remove(); });
    Object.keys(F).forEach(function (k) { F[k].g.remove(); });
    N = {}; F = {};
    scena.hidden = false;
    void scena.offsetWidth; /* perché la dissolvenza parta */
    radice.classList.add('nell-albero');
    foglioIntero.forEach(function (e) { e.inert = true; });
    disponi();
    /* il titolo sale dal suo posto sul foglio */
    var r = $('titolo').getBoundingClientRect(), n = N.radice;
    n.s = 1; n.x = 0; n.y = Math.max(40, Math.min(r.top + r.height / 2, scena.clientHeight * 0.6));
    scena.scrollTop = 0;
    mondo.style.height = '';
    stendi();
    n.b.focus({ preventScroll: true });
    ascolta();
  }
  function torna() {
    if (!vivo) return;
    lascia();
    vivo = false;
    radice.classList.remove('nell-albero');
    foglioIntero.forEach(function (e) { e.inert = false; });
    if (guardia) { guardia.destroy(); guardia = null; }
    if (segno && segno.startContainer.isConnected && P.foglio.contains(segno.startContainer)) {
      P.foglio.focus({ preventScroll: true });
      var s = getSelection();
      s.removeAllRanges();
      s.addRange(segno);
    } else (P.stretto.matches ? $('tutto-apri') : $('apri-albero')).focus({ preventScroll: true });
    window.scrollTo({ left: posto.x, top: posto.y, behavior: 'instant' });
    setTimeout(function () { if (!vivo) scena.hidden = true; }, P.movimento() ? 900 : 0);
  }
  $('albero-torna').addEventListener('click', torna);
  scena.addEventListener('click', function (e) { if (!e.target.closest('.nodo,#albero-domanda,#albero-torna')) { if (aperto) risali(); } });
  document.addEventListener('keydown', function (e) {
    if (!vivo) return;
    if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); indietro(); }
  }, true);
  window.addEventListener('resize', function () { if (vivo) { if (attivo) misura(); disponi(); stendi(); } });
  document.addEventListener('scrittura:spazio', torna);
  $('apri-albero').addEventListener('click', apri);
  $('fai-crescere').addEventListener('click', apri);
})();
