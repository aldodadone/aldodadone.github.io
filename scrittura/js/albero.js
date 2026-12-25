/* ==========================================================================
   Solo nello spazio creativo: l'albero della storia.
   Dal titolo nasce un tronco; personaggi e luoghi sono i suoi rami, e ogni
   risposta fa crescere il ramo dopo. Il foglio non si chiude e non si copre:
   si scolorisce, resta dietro, e quando si torna il cursore è dov'era.
   Non c'è niente da salvare: quello che si scrive è già al suo posto.
   ========================================================================== */
(function () {
  'use strict';
  var A = window.ScritturaArchivio, P = window.ScritturaFoglio, S = window.ScritturaScena, crea = P.crea;
  function $(id) { return document.getElementById(id); }

  /* ---------- le domande ----------
     campo: dove finisce la risposta nell'archivio. Dove più domande riempiono
     lo stesso campo, «prima» apre la riga e le distingue.
     x e riga: il posto nell'albero; da: i rami da cui nasce. */
  /* livelli: ogni riga dell'albero ha un nome e una frase che la racconta */
  var TIPI = {
    personaggio: { nome: 'Personaggio', livelli: [
      ['Il nome', 'Tutto comincia da un nome.'], ['L’incontro', 'Quello che si nota incontrando {nome}.'], ['Il motore', 'Sotto la superficie: un desiderio e una paura.'],
      ['La crepa', 'Dove le cose si complicano: un ostacolo, un segreto.'], ['Le radici', 'Le persone attorno a {nome}, e tutto il resto.']], tratti: [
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
    luogo: { nome: 'Luogo', livelli: [
      ['Il nome', 'Un posto esiste quando qualcuno lo chiama.'], ['L’arrivo', 'Il momento, lo sguardo, i suoni.'], ['La vita', 'Quello che succede qui, e quello che non si vede.'],
      ['Le presenze', 'Chi ci passa, e tutto il resto.']], tratti: [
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
  var FOGLIA = 'M0 0C2-11 13-15 22-12C20-2 11 4 0 0Z', COROLLA = '<svg class="corolla" viewBox="-50 -50 100 100" aria-hidden="true">' + [0, 45, 90, 135, 180, 225, 270, 315].map(function (g) { return '<ellipse cy="-33" rx="12" ry="16" transform="rotate(' + g + ')"/>'; }).join('') + '</svg>', NS = 'http://www.w3.org/2000/svg';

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
  var RIGA = 146, PASSO = 166, RACCONTO = 84, BINARIO = 54, spina = null, racconto = null, tappe = $('albero-tappe');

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
  function nato2(s, d) { return !!risposta(s, d) || !!visti[s.id + '/' + d.id] || tratti(s).some(function (x) { return x.da && x.da.indexOf(d.id) >= 0 && nato2(s, x); }); }
  function icona(k) { return '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + ICONE[k] + '</svg>'; }

  /* la prima domanda ancora senza risposta: è lì che si riprende */
  function prossima(s) { return tratti(s).filter(function (d) { return !risposta(s, d).trim(); })[0]; }
  function puntoDi(s) { return attivo ? tratto(s, attivo) : prossima(s); }

  /* dove va ogni cosa. Si richiama a ogni cambiamento: il movimento viene da sé */
  function disponi() {
    var W = scena.clientWidth, largo = Math.min((W - (aperto ? BINARIO : 0)) * 0.33, 190), lato = Math.min(W * 0.26, 170), vuole = [], fili = [];
    var l = elenco().slice();
    if (nuovo && !l.some(function (s) { return s.id === nuovo.id; })) l.push(nuovo);
    scena.style.setProperty('--largo', Math.floor(largo - 4) + 'px');
    var apertura = aperto && scheda(aperto), punto = apertura && puntoDi(apertura), livello = punto ? punto.riga || 0 : -1, dice = null, FUORI = 0.27, LONTANO = 0.12;
    var y = 96, rigaAperta = -1, ultimaRiga = Math.ceil(l.length / 2);
    vuole.push({ k: 'radice', tipo: 'radice', x: 0, y: y, testo: titolo(), aria: aperto ? titolo() + ': torna a tutto l’albero' : titolo() + ': torna al testo', v: aperto ? 0.45 : 1 });
    y += 40;
    if (!aperto) { dice = { k: l.length ? 'tutto' : 'inizio', y: y + 14, sotto: true, frase: l.length ? 'Tocca un ramo per farlo crescere, o aggiungine uno.' : 'Ogni storia ha qualcuno e un posto. Da chi cominci?' }; y += 66; }
    var righe = [];
    for (var r = 0; r <= ultimaRiga; r++) {
      y += r ? PASSO : 100;
      if (aperto && Math.floor(indice(l, aperto) / 2) === r && livello < 1) y += RACCONTO - 6;
      righe.push(y);
      if (r === ultimaRiga) break;
      for (var c = 0; c < 2 && r * 2 + c < l.length; c++) {
        var s = l[r * 2 + c], qui = aperto === s.id, n = volte(s.nome), lontano = aperto && !qui, m = c ? 1 : -1;
        var nome = s.nome || 'Senza nome', cosa = TIPI[tipoDi(s)].nome, accanto = lontano && Math.floor(indice(l, aperto) / 2) === r, luceQui = accanto && W < 700 ? 0 : LONTANO, sotto = n ? P.plurale(n, 'volta', 'volte') + ' nel testo' : cosa;
        if (qui) rigaAperta = r;
        vuole.push({ k: s.id, tipo: 'ramo', x: qui ? 0 : m * (lontano && Math.floor(indice(l, aperto) / 2) === r ? Math.min(W * 0.4, 300) : lato), y: y, icona: tipoDi(s), testo: nome, sotto: sotto,
          acceso: !!s.nome, attivo: qui && attivo === 'nome', fuori: lontano || qui && livello > 0, v: lontano ? luceQui : qui && livello > 0 ? 0.6 : 1, muto: accanto,
          aria: nome + ', ' + cosa + (n ? ', ' + sotto : ''), espanso: qui });
        fili.push({ k: 'g' + s.id, a: 'giunto' + r, b: s.id, modo: 'ramo', pieno: !!s.nome, v: lontano ? luceQui : qui && livello > 0 ? 0.45 : 1, foglia: true, verso: m, spesso: 7 });
        if (qui && livello < 1) dice = livello < 0 ? { k: s.id + '*', y: y, frase: nome + ' ha messo radici. Tocca quello che vuoi cambiare.' } : narra(s, 0, y);
      }
      if (rigaAperta === r) y += albero(l[indice(l, aperto)], y);
    }
    function albero(s, da) {
      var fondo = 0, posti = {}, elem = tratti(s), rigaAttiva = attivo ? livello : 99;
      if (livello > 0) dice = narra(s, livello, da + livello * RIGA + RACCONTO);
      elem.slice(1).forEach(function (d) {
        if (!nato(s, d)) return;
        var v = risposta(s, d).trim(), si = attivo === d.id, giu = d.riga * RIGA + (livello > 0 && d.riga >= livello ? RACCONTO : 0) + (d.riga > rigaAttiva ? alto - 26 : 0), luce = livello < 0 || d.riga === livello, k = s.id + '/' + d.id;
        fondo = Math.max(fondo, giu);
        posti[d.id] = true;
        vuole.push({ k: k, tipo: 'tratto', x: d.x * largo, y: da + giu, icona: ICONE[d.id] ? d.id : tipoDi(s) + '/' + d.id, testo: v || d.nome, acceso: !!v, attivo: si, pronto: !v,
          fuori: !luce, v: !luce ? FUORI : attivo && !si ? 0.75 : 1, muto: !!attivo && !si && d.riga === rigaAttiva, aria: d.nome + (v ? ': ' + v : ', da scrivere'), nasce: s.id });
      });
      elem.slice(1).forEach(function (d) {
        if (posti[d.id]) d.da.forEach(function (p) { fili.push({ k: s.id + p + d.id, a: p === 'nome' ? s.id : s.id + '/' + p, b: s.id + '/' + d.id, modo: 'tratto', pieno: !!risposta(s, d).trim() || attivo === d.id, foglia: !!risposta(s, d).trim(), v: livello < 0 || d.riga === livello ? 1 : FUORI, verso: d.x < 0 ? -1 : 1, spesso: Math.max(2.5, 6 - d.riga) }); });
      });
      if (attivo) fondo = Math.max(fondo, rigaAttiva * RIGA + (livello > 0 ? RACCONTO : 0) + alto + 20);
      if (!attivo && haQualcosa(s)) { fondo += 118; vuole.push({ k: s.id + '#via', tipo: 'azione', x: 0, y: da + fondo, testo: 'Elimina', aria: 'Elimina ' + (s.nome || 'questo ramo'), v: 0.7, nasce: s.id }); }
      return fondo + 10;
    }
    var gemme = aperto ? LONTANO : 1;
    [['personaggio', -1], ['luogo', 1]].forEach(function (x) {
      vuole.push({ k: '+' + x[0], tipo: 'gemma', x: x[1] * lato, y: y, icona: 'piu', testo: TIPI[x[0]].nome, aria: 'Nuovo ' + x[0], v: gemme, fuori: !!aperto });
      fili.push({ k: 'g+' + x[0], a: 'giunto' + ultimaRiga, b: '+' + x[0], modo: 'ramo', pieno: false, v: gemme, verso: x[1], spesso: 5 });
    });
    /* il tronco: un segmento per riga, da un giunto all'altro */
    righe.forEach(function (yr, r) {
      vuole.push({ k: 'giunto' + r, tipo: 'giunto', x: 0, y: yr - 86, v: 1 });
      fili.push({ k: 't' + r, a: r ? 'giunto' + (r - 1) : 'radice', b: 'giunto' + r, modo: 'tronco', pieno: r < ultimaRiga, v: rigaAperta >= 0 && r > rigaAperta ? 0 : aperto ? 0.35 : 1, spesso: Math.max(6, 11 - r * 1.5) });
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
    racconta(dice);
    segnaTappe(apertura, punto);
    muovi();
    document.dispatchEvent(new CustomEvent('scrittura:gradino'));
  }
  function narra(s, n, y) {
    var x = TIPI[tipoDi(s)].livelli[n];
    return { k: s.id + n, y: y, titolo: x[0], frase: x[1].replace('{nome}', s.nome || (tipoDi(s) === 'luogo' ? 'questo posto' : 'questa persona')) };
  }
  /* la frase del livello: la vecchia svanisce, la nuova le sale accanto */
  function racconta(d) {
    if (racconto && (!d || racconto.k !== d.k)) {
      var vecchio = racconto.e;
      vecchio.removeAttribute('id');
      vecchio.classList.add('via');
      setTimeout(function () { vecchio.remove(); }, P.movimento() ? 450 : 0);
      racconto = null;
    }
    if (!d) return;
    if (!racconto) {
      racconto = { k: d.k, e: crea('p', 'racconto') };
      racconto.e.id = 'albero-racconto';
      mondo.insertBefore(racconto.e, casa);
    }
    racconto.sotto = d.sotto;
    racconto.y = d.y;
    racconto.e.textContent = '';
    if (d.titolo) racconto.e.appendChild(crea('b', '', d.titolo));
    racconto.e.appendChild(crea('span', '', d.frase));
  }

  /* ---------- il percorso in miniatura, a sinistra ---------- */
  function segnaTappe(s, punto) {
    tappe.hidden = !s;
    if (!s) { tappe.dataset.di = ''; return; }
    var l = tratti(s), tipo = tipoDi(s), livelli = TIPI[tipo].livelli;
    tappe.setAttribute('aria-label', 'Il percorso di ' + (s.nome || 'questo ramo'));
    if (tappe.dataset.di !== s.id) {
      tappe.dataset.di = s.id;
      tappe.innerHTML = '<svg aria-hidden="true"><path/><path class="fatto" pathLength="1"/></svg>';
      l.forEach(function (d) {
        var b = crea('button');
        b.type = 'button';
        b.innerHTML = '<i>' + icona(d.id === 'nome' ? tipo : ICONE[d.id] ? d.id : tipo + '/' + d.id) + '</i>';
        b.addEventListener('click', function () { if (attivo !== d.id) { chiedi(d.id); plop(chiave()); } });
        tappe.appendChild(b);
      });
    }
    /* con la tastiera aperta il percorso si stringe, ma resta tutto in vista */
    var H = Math.min(scena.clientHeight, window.visualViewport ? visualViewport.height : 1e4), tastiera = H < 480;
    var su = tastiera ? 30 : 74, passi = l.length - 1 + (livelli.length - 1) * 0.55, passo = Math.min(50, (H - su - (tastiera ? 24 : 130)) / passi), y = su, prima = 0, qui = punto ? l.indexOf(punto) : l.length - 1, d = '', py = 0, px = 0, yq = 0;
    l.forEach(function (t, i) {
      if (i) y += passo * ((t.riga || 0) !== prima ? 1.55 : 1);
      prima = t.riga || 0;
      var x = BINARIO / 2 + (i % 2 ? 7 : -5), b = tappe.children[i + 1], v = risposta(s, t).trim();
      d += i ? 'C' + px + ' ' + (py + y) / 2 + ' ' + x + ' ' + (py + y) / 2 + ' ' + x + ' ' + y : 'M' + x + ' ' + y;
      px = x; py = y;
      if (i === qui) yq = y;
      b.className = (v ? 'fatta' : '') + (t === punto ? ' qui' : '') + (punto && prima === (punto.riga || 0) ? ' vicina' : '');
      if (t === punto) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current');
      b.setAttribute('aria-label', livelli[prima][0] + ', ' + (t.nome || 'Nome') + (v ? ': scritto' : ': da scrivere'));
      b.style.height = Math.max(24, passo) + 'px';
      b.style.transform = 'translate(' + (x - BINARIO / 2) + 'px,' + (y - Math.max(24, passo) / 2) + 'px)';
    });
    var svg = tappe.firstChild;
    svg.children[0].setAttribute('d', d);
    svg.children[1].setAttribute('d', d);
    svg.children[1].style.strokeDashoffset = 1 - (yq - su) / (y - su);
  }

  /* ---------- plop: il ramo si schiaccia, rimbalza e sboccia ---------- */
  function plop(k) {
    var n = N[k];
    if (!n || !n.b || !P.movimento()) return;
    if (navigator.vibrate) navigator.vibrate(12);
    n.b.animate([{ scale: '1' }, { scale: '1.18 .78', offset: 0.18 }, { scale: '.86 1.2', offset: 0.42 }, { scale: '1.07 .95', offset: 0.68 }, { scale: '1' }], { duration: 620, easing: 'ease-out' });
    var p = crea('span', 'plop');
    p.setAttribute('aria-hidden', 'true');
    for (var i = 0; i < 9; i++) { var f = crea('i'); f.style.setProperty('--g', i * 40 + 'deg'); f.style.setProperty('--l', (i % 3 ? 62 : 80) + 'px'); p.appendChild(f); }
    n.e.appendChild(p);
    setTimeout(function () { p.remove(); }, 1100);
  }
  function indice(l, id) { return l.map(function (s) { return s.id; }).indexOf(id); }
  function titolo() { return $('titolo').value.trim() || 'La tua storia'; }

  function rendi(vuole, fili) {
    var ora = performance.now(), dopo = null, nuovi = 0, tieni = {};
    vuole.forEach(function (w) {
      var n = N[w.k];
      tieni[w.k] = true;
      if (!n) {
        /* nasce già al suo posto: prima ci arriva il ramo, poi sboccia in punta */
        n = N[w.k] = { k: w.k, x: w.x, y: w.y, s: 0, o: 1, quando: ora + nuovi * 130 };
        if (w.tipo === 'giunto') n.s = 1; else nuovi++;
        if (w.tipo !== 'giunto') {
          n.e = crea('div', 'nodo');
          n.b = crea('button');
          n.b.type = 'button';
          n.e.appendChild(n.b);
          if (w.icona) { n.t = crea('span'); n.t.setAttribute('aria-hidden', 'true'); n.e.appendChild(n.t); n.e.insertAdjacentHTML('afterbegin', COROLLA); }
          n.e.addEventListener('click', function (e) { e.stopPropagation(); tocca(n.k); });
          casa.insertBefore(n.e, dopo ? dopo.nextSibling : casa.firstChild);
        }
      }
      if (n.via) { n.via = false; n.quando = ora; }
      n.tx = w.x; n.ty = w.y; n.ts = 1; n.to = w.v;
      if (!n.e) return;
      dopo = n.e;
      n.e.className = 'nodo ' + w.tipo + (w.acceso ? ' acceso' : '') + (w.pronto ? ' pronto' : '') + (w.attivo ? ' attivo' : '') + (w.muto ? ' muto' : '') + (w.fuori ? ' fuori' : '');
      if (w.icona && n.icona !== w.icona) { n.icona = w.icona; n.b.innerHTML = icona(w.icona); }
      n.b.setAttribute('aria-label', w.aria);
      if (w.tipo === 'ramo') n.b.setAttribute('aria-expanded', w.espanso ? 'true' : 'false');
      if (!w.icona) { n.b.textContent = w.testo; return; }
      n.t.textContent = '';
      n.t.appendChild(crea('b', '', w.testo));
      if (w.sotto) n.t.appendChild(crea('small', '', w.sotto));
      n.th = w.attivo || w.muto ? 0 : n.t.offsetTop + n.t.offsetHeight - 2; /* i rami dopo partono da sotto l'etichetta */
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
        f.g.innerHTML = '<path class="spento"' + (w.modo === 'legame' ? '' : ' pathLength="1"') + '/><path class="pieno" pathLength="1" stroke-dasharray="1 1"/><path class="foglia" d="' + FOGLIA + '"/>';
        f.spento = f.g.children[0]; f.luce = f.g.children[1]; f.foglia = f.g.children[2];
        fogli.appendChild(f.g);
      }
      f.w = w; f.via = false;
      if (w.modo === 'ramo' || w.modo === 'tratto') N[w.b].filo = f;
      f.spento.style.strokeWidth = f.luce.style.strokeWidth = w.spesso || '';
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
    /* una molla vera: arriva, passa di poco, si assesta */
    function molla(o, k, a, dura, frena, scala) {
      if (fermo) { o[k] = a; return; }
      var v = 'v' + k, d = a - o[k];
      o[v] = (o[v] || 0) + (dura * d - frena * (o[v] || 0)) * dt;
      o[k] += o[v] * dt;
      if (Math.abs(d) * scala > 0.3 || Math.abs(o[v]) * scala > 2) resta++; else { o[k] = a; o[v] = 0; }
    }
    /* l'albero si sposta di lato per far posto al percorso */
    var centro = { x: scena.clientWidth / 2 + (aperto ? BINARIO / 2 : 0) };
    if (!spina) spina = { x: centro.x };
    molla(spina, 'x', centro.x, 42, 11, 1);
    var mezzo = spina.x;
    Object.keys(N).forEach(function (k) {
      var n = N[k];
      if (!fermo && t < n.quando) { resta++; if (n.e) n.e.style.visibility = 'hidden'; return; }
      molla(n, 'x', n.tx, 46, 11, 1); molla(n, 'y', n.ty, 46, 11, 1);
      if (n.via) verso(n, 's', 0, m, 40);
      else if (n.s || !n.filo || n.filo.p > 0.8) molla(n, 's', n.ts, 120, 10.5, 40);
      else resta++;
      verso(n, 'o', n.to, m, 40);
      if (!n.e) return;
      if (n.t) { if (n.h === undefined) n.h = n.th; verso(n, 'h', n.th, m, 1); }
      if (n.via && n.s < 0.04) { n.e.remove(); delete N[k]; return; }
      n.e.style.transform = 'translate(' + (mezzo + n.x) + 'px,' + n.y + 'px) scale(' + Math.max(0, n.s) + ')';
      n.e.style.opacity = n.o * Math.max(0, Math.min(1, n.s * 1.6));
      n.e.style.visibility = '';
    });
    Object.keys(F).forEach(function (k) {
      var f = F[k], w = f.w, a = N[w.a], b = N[w.b];
      if (!a || !b || f.via && f.o < 0.03) { if (f.via || !a || !b) { f.g.remove(); delete F[k]; } return; }
      var pronto = fermo || t >= b.quando;
      if (!pronto) { resta++; f.g.style.opacity = 0; return; }
      verso(f, 'p', 1, lento * 1.3, 40); verso(f, 'c', w.pieno ? 1 : 0, lento, 40); verso(f, 'o', f.via ? 0 : w.v, m, 40);
      var x1 = mezzo + a.x, y1 = a.y + (w.a === 'radice' ? 26 : w.modo === 'tratto' ? a.h || 0 : 0), x2 = mezzo + b.x, y2 = b.y - (w.modo === 'ramo' || w.modo === 'tratto' ? 29 : 0), d; /* fino al bordo, non dietro l'icona */
      if (w.modo === 'tronco') { d = 'M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2; }
      else if (w.modo === 'legame') { var gx = (x1 + x2) / 2, su = Math.abs(x2 - x1) < 30 ? (x1 < mezzo ? -74 : 74) : 0; d = 'M' + x1 + ' ' + y1 + 'Q' + (gx + su) + ' ' + ((y1 + y2) / 2 - (su ? 0 : 46)) + ' ' + x2 + ' ' + y2; }
      else {
        var my = (y1 + y2) / 2;
        d = 'M' + x1 + ' ' + y1 + 'C' + x1 + ' ' + my + ' ' + x2 + ' ' + my + ' ' + x2 + ' ' + y2;
        var q = w.foglia ? Math.max(0, f.c * 2 - 1) : 0;
        f.foglia.setAttribute('transform', 'translate(' + (x1 + x2) / 2 + ' ' + my + ') scale(' + w.verso * q + ' ' + q + ') rotate(-12)');
      }
      f.spento.setAttribute('d', d); f.luce.setAttribute('d', d);
      if (w.modo !== 'legame') { f.spento.style.strokeDasharray = f.p < 1 ? f.p + ' 2' : ''; f.spento.style.visibility = f.p < 0.02 ? 'hidden' : ''; }
      f.luce.style.strokeDashoffset = 1 - Math.min(f.c, f.p); f.luce.style.visibility = f.c < 0.02 ? 'hidden' : '';
      f.g.style.opacity = f.o;
    });
    if (racconto) racconto.e.style.transform = 'translate(' + mezzo + 'px,' + racconto.y + 'px) translate(-50%,' + (racconto.sotto ? '0' : 'calc(-100% - 50px)') + ')';
    /* la domanda sta attaccata al suo ramo */
    if (attivo) {
      var n = N[chiave()];
      var s = { v: sboccio }; verso(s, 'v', 1, m, 40); sboccio = s.v;
      if (n) {
        var largo = fiore.offsetWidth, x = Math.max(BINARIO + 8, Math.min(scena.clientWidth - largo - 14, mezzo + n.x - largo / 2));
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
    meta = n ? Math.max(0, n.ty - Math.max(aperto ? 168 : 104, scena.clientHeight * 0.2)) : 0;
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
    if (!risposta(s, l[i])) saltati[s.id + '/' + attivo] = true; else plop(chiave()); /* sboccia */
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
    if (k[0] === '+') { 
      lascia();
      nuovo = { id: A.nuovoId(), tipo: k.slice(1), nome: '' };
      aperto = nuovo.id;
      /* la gemma toccata diventa il ramo nuovo; al suo posto ne spunterà un'altra */
      N[k].k = aperto; N[aperto] = N[k]; delete N[k];
      F['g' + aperto] = F['g' + k]; delete F['g' + k];
      chiedi('nome');
      plop(aperto);
      return;
    }
    if (/#via$/.test(k)) { elimina(k.slice(0, -4)); return; }
    var due = k.split('/');
    if (due[1]) { if (attivo !== due[1]) { chiedi(due[1]); plop(k); } return; }
    if (aperto === k) { if (attivo === 'nome') return; chiedi('nome'); plop(k); return; }
    lascia();
    aperto = k;
    saltati = {};
    disponi();
    guarda(k);
    plop(k);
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

  /* ---------- il foglio si scolorisce, e poi riprende colore (js/scena.js) ---------- */
  function apri() {
    if (vivo || S.viva() || A.spazio !== 'creativa') return;
    testoFermo = P.paragrafi(true).map(function (p) { return p.t.toLocaleLowerCase('it'); });
    vivo = true;
    lascia();
    visti = {}; saltati = {};
    Object.keys(N).forEach(function (k) { if (N[k].e) N[k].e.remove(); });
    Object.keys(F).forEach(function (k) { F[k].g.remove(); });
    N = {}; F = {};
    spina = null;
    S.entra(scena, 'nell-albero', indietro);
    disponi();
    /* il titolo sale dal suo posto sul foglio */
    var r = $('titolo').getBoundingClientRect(), n = N.radice;
    n.s = 1; n.x = 0; n.y = Math.max(40, Math.min(r.top + r.height / 2, scena.clientHeight * 0.6));
    scena.scrollTop = 0;
    mondo.style.height = '';
    stendi();
    n.b.focus({ preventScroll: true });
  }
  function torna() {
    if (!vivo) return;
    lascia();
    vivo = false;
    S.esci('nell-albero');
  }
  /* per gerarchia.js: che cosa c'è sopra, gradino per gradino */
  window.ScritturaAlbero = { risali: indietro, gradini: function () {
    if (!vivo) return [];
    var l = ['Testo'], s = aperto && scheda(aperto);
    if (s) l.push('Albero');
    if (s && attivo) l.push(s.nome || TIPI[tipoDi(s)].nome);
    return l;
  } };
  scena.addEventListener('click', function (e) { if (!e.target.closest('.nodo,#albero-domanda,#albero-tappe')) { if (aperto) risali(); } });
  if (window.visualViewport) visualViewport.addEventListener('resize', function () { var s = vivo && aperto && scheda(aperto); if (s) segnaTappe(s, puntoDi(s)); });
  window.addEventListener('resize', function () { if (vivo) { if (attivo) misura(); disponi(); stendi(); } });
  document.addEventListener('scrittura:spazio', torna);
  $('apri-albero').addEventListener('click', apri);
  $('fai-crescere').addEventListener('click', apri);
})();
