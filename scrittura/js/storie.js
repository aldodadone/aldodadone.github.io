/* ==========================================================================
   Solo nello spazio creativo: schede di personaggi e luoghi, parole che tornano spesso
   ========================================================================== */
(function () {
  'use strict';
  var A = window.ScritturaArchivio, T = window.ScritturaPassaggi, P = window.ScritturaFoglio, crea = P.crea;
  function $(id) { return document.getElementById(id); }

  /* ---------- schede di personaggi e luoghi ---------- */
  var TIPI = {
    personaggio: { nome: 'Personaggio', nuovo: 'Nuovo personaggio', campi: [
      ['nome', 'Nome'], ['pronomi', 'Pronomi', 'lei, lui, loro…'], ['chi', 'Chi è', '', true], ['vuole', 'Che cosa vuole', '', true],
      ['paura', 'Di che cosa ha paura', '', true], ['voce', 'Come parla', 'Parole, modi di dire, silenzi', true], ['note', 'Altro', '', true]] },
    luogo: { nome: 'Luogo', nuovo: 'Nuovo luogo', campi: [
      ['nome', 'Nome'], ['chi', 'Com’è', '', true], ['sensi', 'Che cosa si sente', 'Suoni, odori, luce', true], ['vuole', 'Che cosa ci succede', '', true], ['note', 'Altro', '', true]] }
  };
  /* Creazione guidata: una domanda alla volta. Le risposte finiscono negli stessi campi
     della scheda libera; dove più domande riempiono un campo, «prima» le distingue. */
  var GUIDA = {
    personaggio: [
      { campo: 'nome', chiede: 'Come si chiama?', aiuto: 'Se non lo sai ancora, va bene anche un soprannome.' },
      { campo: 'pronomi', chiede: 'Con quali pronomi ne parli?', scelte: function () { return ['lei', 'lui', 'loro']; }, aiuto: 'Scegli o scrivi i tuoi.' },
      { campo: 'chi', chiede: 'Chi è, quando la storia comincia?', aiuto: 'Che vita fa, con chi sta, che cosa si nota subito.', lungo: true },
      { campo: 'vuole', chiede: 'Che cosa vuole più di tutto?', aiuto: 'Meglio una cosa concreta: una casa, una risposta, una persona.', lungo: true },
      { campo: 'vuole', prima: 'Ostacolo: ', chiede: 'Che cosa si mette in mezzo?', aiuto: 'Qualcuno, qualcosa, o un lato del suo carattere.', lungo: true },
      { campo: 'paura', chiede: 'Di che cosa ha paura?', lungo: true },
      { campo: 'voce', chiede: 'Come parla?', aiuto: 'Parole che ripete, modi di dire, silenzi.', lungo: true },
      { campo: 'note', prima: 'Legami: ', chiede: 'Chi conta nella sua vita?', scelte: nomiPresenti, piu: true },
      { campo: 'note', prima: 'Segreto: ', chiede: 'Che cosa non racconta a nessuno?', lungo: true }
    ],
    luogo: [
      { campo: 'nome', chiede: 'Come si chiama questo posto?', aiuto: 'Anche solo «la cucina» o «il faro».' },
      { campo: 'chi', chiede: 'Che cosa si vede arrivando?', lungo: true },
      { campo: 'chi', prima: 'Quando: ', chiede: 'In che momento ci arriviamo?', aiuto: 'L’ora, la stagione, l’epoca.' },
      { campo: 'sensi', chiede: 'Che cosa si sente?', aiuto: 'Suoni, odori, luce, caldo o freddo.', lungo: true },
      { campo: 'note', prima: 'Chi ci sta: ', chiede: 'Chi si incontra qui?', scelte: nomiPresenti, piu: true },
      { campo: 'vuole', chiede: 'Che cosa ci succede?', lungo: true },
      { campo: 'note', prima: 'Nasconde: ', chiede: 'Che cosa nasconde?', aiuto: 'Una storia vecchia, un oggetto, una porta chiusa.', lungo: true }
    ]
  };
  var aperta = null, bozza = null, guida = null, salvata = false; /* guida: { passo, risposte } finché si risponde */
  function nomiPresenti() {
    return A.schede(P.testoId()).filter(function (s) { return s.tipo === 'personaggio'; }).map(function (s) { return s.nome; });
  }

  function volte(nome) {
    var cerca = nome.trim().toLocaleLowerCase('it');
    if (!cerca) return 0;
    var n = 0;
    P.paragrafi(true).forEach(function (p) {
      var t = p.t.toLocaleLowerCase('it');
      for (var i = t.indexOf(cerca); i >= 0; i = t.indexOf(cerca, i + cerca.length)) {
        if (!/[\p{L}\p{N}]/u.test(t[i - 1] || '') && !/[\p{L}\p{N}]/u.test(t[i + cerca.length] || '')) n++;
      }
    });
    return n;
  }
  /* appena: la scheda aperta è stata toccata adesso, quindi si apre con un movimento */
  function mostraSchede(appena) {
    var ul = $('schede');
    ul.textContent = '';
    A.schede(P.testoId()).forEach(function (s) {
      var tipo = TIPI[s.tipo] || TIPI.personaggio, si = aperta === s.id, n = volte(s.nome);
      var li = crea('li', 'segnalazione' + (si ? ' aperta' : '')), b = crea('button', 'segnalazione-apri');
      li.dataset.tema = s.tipo === 'luogo' ? 'disabilita' : 'genere';
      li.dataset.scheda = s.id;
      b.type = 'button';
      b.setAttribute('aria-expanded', si ? 'true' : 'false');
      var testa = crea('span', 'segnalazione-tema', tipo.nome);
      testa.appendChild(crea('span', 'citata', n ? 'nel testo ' + P.plurale(n, 'volta', 'volte') : 'non ancora nel testo'));
      b.append(testa, crea('b', '', s.nome));
      b.addEventListener('click', function () {
        aperta = si ? null : s.id;
        mostraSchede(true);
        document.querySelector('[data-scheda="' + s.id + '"] button').focus({ preventScroll: true });
      });
      li.appendChild(b);
      if (si) {
        var corpo = crea('div', 'segnalazione-corpo' + (appena ? ' sboccia' : ''));
        tipo.campi.slice(1).forEach(function (c) {
          if (!s[c[0]]) return;
          var p = crea('p', 'scheda-riga');
          p.append(crea('b', '', c[1]), s[c[0]]);
          corpo.appendChild(p);
        });
        var azioni = crea('div', 'fonte-azioni');
        [['Modifica', function () { apriModulo(s.tipo, s, li); }], ['Elimina', function () { elimina(s); }]].forEach(function (x) {
          var a = crea('button', 'segnalazione-via', x[0]);
          a.type = 'button';
          a.addEventListener('click', x[1]);
          azioni.appendChild(a);
        });
        corpo.appendChild(azioni);
        li.appendChild(corpo);
      }
      ul.appendChild(li);
    });
  }
  function salva(l) {
    A.cambiaSchede(P.testoId(), l);
    P.modificato(); /* anche un testo ancora vuoto si salva, se ha delle schede */
    mostraSchede();
  }
  function elimina(s) {
    var id = P.testoId(), prima = A.schede(id);
    salva(prima.filter(function (x) { return x.id !== s.id; }));
    $('schede-esito').focus({ preventScroll: true });
    P.avvisa('Scheda eliminata.', 'Annulla', function () {
      if (P.testoId() === id) salva(A.schede(id).concat(s));
      else A.cambiaSchede(id, A.schede(id).concat(s));
    });
  }

  var finestra = $('finestra-scheda');
  function apriModulo(tipo, s, da) {
    bozza = s ? JSON.parse(JSON.stringify(s)) : { id: A.nuovoId(), tipo: tipo };
    guida = null;
    apri(da, function () { mostraModulo(s ? 'Modifica la scheda' : TIPI[tipo].nuovo); });
  }
  /* la finestra nasce dal pulsante, o dalla scheda, che si è toccato */
  function apri(da, mostra) {
    salvata = false;
    T.apri(finestra, da, mostra);
  }
  T.segui(finestra);
  function mostraModulo(titolo) {
    var tipo = bozza.tipo, dove = $('scheda-campi');
    $('t-scheda').textContent = titolo;
    $('scheda-errore').textContent = '';
    $('scheda-avanti').textContent = 'Salva la scheda';
    $('guida-indietro').hidden = !bozza.guida || !!bozza.toccata;
    $('guida-intera').hidden = true;
    dove.textContent = '';
    TIPI[tipo].campi.forEach(function (c) {
      var l = crea('label', 'campo', c[1]), i = crea(c[3] ? 'textarea' : 'input');
      i.dataset.campo = c[0];
      i.value = bozza[c[0]] || '';
      if (c[3]) i.rows = Math.max(2, i.value.split('\n').length);
      i.placeholder = c[2] || '';
      i.autocomplete = 'off';
      i.addEventListener('input', function () {
        bozza[c[0]] = i.value;
        if (bozza.guida) { bozza.toccata = true; $('guida-indietro').hidden = true; } /* tornando alle domande si perderebbe la modifica */
      });
      l.appendChild(i);
      dove.appendChild(l);
    });
  }

  /* ---------- creazione guidata ---------- */
  function apriGuida(tipo, da) {
    bozza = { id: A.nuovoId(), tipo: tipo };
    guida = { passo: 0, prima: 0, risposte: [] };
    /* il fuoco va dato subito, o il telefono non apre la tastiera */
    apri(da, function () { mostraPasso(); if (!finestra.open) finestra.showModal(); $('scheda-campi').querySelector('input, textarea').focus({ preventScroll: true }); });
  }
  /* Quello che si è già detto resta in vista, in cima: si tocca per tornarci */
  function mostraFinora(passi) {
    var ol = crea('ol', 'guida-finora');
    ol.setAttribute('aria-label', 'Le risposte date finora');
    guida.risposte.forEach(function (r, k) {
      if (!r || !r.trim() || k === guida.passo) return;
      var li = crea('li'), b = crea('button', '', r.trim());
      b.type = 'button';
      b.dataset.passo = k;
      b.setAttribute('aria-label', passi[k].chiede + ' ' + r.trim() + '. Torna a questa domanda');
      b.addEventListener('click', function () { vaiAlPasso(k); });
      li.appendChild(b);
      ol.appendChild(li);
    });
    return ol;
  }
  function mostraPasso() {
    var passi = GUIDA[bozza.tipo], n = guida.passo, d = passi[n], dove = $('scheda-campi');
    $('t-scheda').textContent = n > 0 && (guida.risposte[0] || '').trim() || TIPI[bozza.tipo].nuovo;
    $('scheda-errore').textContent = '';
    $('guida-indietro').hidden = n === 0;
    $('guida-intera').hidden = false;
    dove.textContent = '';
    var barra = crea('div', 'guida-barra'), pieno = crea('span');
    barra.setAttribute('aria-hidden', 'true');
    pieno.style.width = (n + 1) / passi.length * 100 + '%';
    pieno.style.setProperty('--da', guida.prima / passi.length * 100 + '%');
    guida.prima = n + 1;
    barra.appendChild(pieno);
    var l = crea('label', 'campo guida-domanda'), i = crea(d.lungo ? 'textarea' : 'input');
    l.append(crea('span', 'guida-conto', 'Domanda ' + (n + 1) + ' di ' + passi.length), crea('span', 'guida-chiede', d.chiede));
    if (d.lungo) i.rows = 3;
    i.value = guida.risposte[n] || '';
    i.autocomplete = 'off';
    if (d.aiuto) {
      var aiuto = crea('span', 'guida-aiuto', d.aiuto);
      aiuto.id = 'guida-aiuto';
      i.setAttribute('aria-describedby', 'guida-aiuto');
    }
    l.appendChild(i);
    var finora = mostraFinora(passi), domanda = crea('div', 'guida-passo');
    dove.appendChild(barra);
    if (finora.children.length) dove.appendChild(finora);
    dove.appendChild(domanda);
    domanda.appendChild(l);
    if (aiuto) domanda.appendChild(aiuto);
    var bottoni = (d.scelte ? d.scelte() : []).map(function (parola) {
      var b = crea('button', 'pillola', parola);
      b.type = 'button';
      b.addEventListener('click', function () {
        var ora = pezzi(i.value), c = ora.indexOf(parola);
        if (c >= 0) ora.splice(c, 1); else if (d.piu) ora.push(parola); else ora = [parola];
        i.value = ora.join(', ');
        aggiorna();
      });
      return b;
    });
    if (bottoni.length) {
      var scelte = crea('div', 'guida-scelte');
      scelte.setAttribute('role', 'group');
      scelte.setAttribute('aria-label', 'Risposte pronte');
      scelte.append.apply(scelte, bottoni);
      domanda.appendChild(scelte);
    }
    function aggiorna() {
      guida.risposte[n] = i.value;
      bottoni.forEach(function (b) { b.setAttribute('aria-pressed', pezzi(i.value).indexOf(b.textContent) >= 0 ? 'true' : 'false'); });
      $('scheda-avanti').textContent = n === passi.length - 1 ? 'Rivedi la scheda' : i.value.trim() || n === 0 ? 'Avanti' : 'Salta';
    }
    i.addEventListener('input', aggiorna);
    aggiorna();
  }
  function pezzi(v) { return v.split(',').map(function (x) { return x.trim(); }).filter(Boolean); }
  function vaiAlPasso(n) {
    var da = guida ? guida.passo : bozza.guida.passo, campi = $('scheda-campi');
    function domanda() { return campi.querySelector('.guida-passo'); }
    function gettone(k) { return campi.querySelector('[data-passo="' + k + '"]'); }
    function campo() { return campi.querySelector('.guida-domanda :is(input,textarea)'); }
    var coppie = { finestra: [finestra, function () { return finestra; }], 'titolo-finestra': [$('t-scheda'), function () { return $('t-scheda'); }],
      barra: [campi.querySelector('.guida-barra'), function () { return campi.querySelector('.guida-barra'); }], domanda: [domanda(), domanda] };
    if (guida) {
      /* la risposta appena data sale fra le altre; quella a cui si torna scende nel campo */
      if ((guida.risposte[da] || '').trim()) coppie['risposta-' + da] = [campo(), function () { return gettone(da); }];
      if (gettone(n)) coppie['risposta-' + n] = [gettone(n), campo];
      [].forEach.call(campi.querySelectorAll('[data-passo]'), function (b) {
        var k = b.dataset.passo;
        if (+k !== n) coppie['risposta-' + k] = [b, function () { return gettone(k); }];
      });
    }
    T.passa(function () {
      if (!guida) { guida = bozza.guida; bozza = { id: bozza.id, tipo: bozza.tipo }; }
      guida.passo = n;
      mostraPasso();
      finestra.scrollTop = 0;
      var f = campi.querySelector('.guida-finora');
      if (f) f.scrollLeft = f.scrollWidth;
      campo().focus({ preventScroll: true });
    }, coppie, n < da || !guida ? 'indietro' : 'avanti');
  }
  /* Le risposte passano nella scheda, da rileggere prima di salvare */
  function finisciGuida() {
    var fatta = { id: bozza.id, tipo: bozza.tipo, guida: guida };
    GUIDA[bozza.tipo].forEach(function (d, i) {
      var v = (guida.risposte[i] || '').trim();
      if (v) fatta[d.campo] = (fatta[d.campo] ? fatta[d.campo] + '\n' : '') + (d.prima || '') + v;
    });
    /* ogni risposta scende nel campo della scheda che riempie */
    var campi = $('scheda-campi'), coppie = { finestra: [finestra, function () { return finestra; }], 'titolo-finestra': [$('t-scheda'), function () { return $('t-scheda'); }] }, presi = {};
    GUIDA[bozza.tipo].forEach(function (d, k) {
      var b = k === guida.passo ? campi.querySelector('.guida-domanda :is(input,textarea)') : campi.querySelector('[data-passo="' + k + '"]');
      if (!b || presi[d.campo] || !(guida.risposte[k] || '').trim()) return;
      presi[d.campo] = true;
      coppie['risposta-' + k] = [b, function () { return campi.querySelector('[data-campo="' + d.campo + '"]'); }];
    });
    T.passa(function () {
      bozza = fatta;
      guida = null;
      mostraModulo('Rileggi e salva');
      finestra.scrollTop = 0;
      $('t-scheda').focus({ preventScroll: true });
    }, coppie, 'avanti');
  }
  [].forEach.call(document.querySelectorAll('[data-guida]'), function (b) {
    b.addEventListener('click', function () { apriGuida(b.dataset.guida, b); });
  });
  $('guida-intera').addEventListener('click', finisciGuida);
  $('guida-indietro').addEventListener('click', function () {
    /* dalla scheda da rileggere si torna alle domande, com'erano */
    vaiAlPasso(guida ? guida.passo - 1 : bozza.guida.passo);
  });
  /* Chiusa per sbaglio a metà delle domande: le risposte si riprendono */
  finestra.addEventListener('close', function () {
    var b = bozza, g = guida;
    if (salvata || !(g ? g.risposte.some(function (r) { return r && r.trim(); }) : b.guida)) return;
    P.avvisa('Scheda non salvata.', 'Riprendi', function () {
      bozza = b; guida = g;
      apri(null, function () { if (g) mostraPasso(); else mostraModulo('Rileggi e salva'); });
    });
  });
  [].forEach.call(document.querySelectorAll('[data-nuova-scheda]'), function (b) {
    b.addEventListener('click', function () { apriModulo(b.dataset.nuovaScheda, null, b); });
  });
  $('chiudi-scheda').addEventListener('click', function () { T.chiudi(finestra); });
  function mancaNome() {
    $('scheda-errore').textContent = 'Manca il nome. Se non ce l’ha ancora, scrivi come lo chiami tu.';
    $('scheda-campi').querySelector('input').focus();
  }
  $('modulo-scheda').addEventListener('submit', function (e) {
    e.preventDefault();
    if (guida) {
      if (guida.passo === 0 && !(guida.risposte[0] || '').trim()) return mancaNome();
      return guida.passo === GUIDA[bozza.tipo].length - 1 ? finisciGuida() : vaiAlPasso(guida.passo + 1);
    }
    var pulita = { id: bozza.id, tipo: bozza.tipo };
    TIPI[bozza.tipo].campi.forEach(function (c) { var v = (bozza[c[0]] || '').trim(); if (v) pulita[c[0]] = v; });
    if (!pulita.nome) return mancaNome();
    var l = A.schede(P.testoId()).slice(), i = l.map(function (x) { return x.id; }).indexOf(pulita.id);
    if (i < 0) l.push(pulita); else l[i] = pulita;
    aperta = pulita.id;
    salvata = true;
    /* la finestra si raccoglie nella scheda che ha creato */
    T.passa(function () {
      finestra.close();
      salva(l);
      var li = document.querySelector('[data-scheda="' + pulita.id + '"]');
      if (li && P.pannelloAperto()) li.scrollIntoView({ block: 'nearest', behavior: 'instant' });
    }, { apre: [finestra, function () { return document.querySelector('[data-scheda="' + pulita.id + '"]'); }] });
    P.avvisa(A.schedeSalvate() ? 'Scheda salvata.' : 'Questo browser non mi lascia salvare: la scheda resta solo finché non chiudi.');
  });

  /* ---------- parole che tornano spesso ---------- */
  var MINIMO = 50, FINESTRA = 100, TROPPE = 3; /* tre volte in cento parole */
  var COMUNI = {};
  ('anche ancora alla alle allo agli all altra altro altri altre aveva avevo avevano avevi avere avesse avuto abbiamo avete hanno avrebbe avrei ' +
   'bene cosa cose come così cui chi che chiunque ciascuno comunque contro dalla dalle dallo dagli dall della delle dello degli dell dentro dopo dove dunque durante ' +
   'erano eravamo essere esser fatto fare fino forse fosse fossero fuori giù già infatti insieme invece intanto loro lungo mentre meno mio mia mie miei molto molta molti molte ' +
   'nella nelle nello negli nell niente nulla nostro nostra nostri nostre ogni ognuno oppure ora perché però più poco poca poi poteva potevo può possono prima proprio proprio pure ' +
   'qualche qualcosa qualcuno quale quali quando quanto quanta quanti quella quelle quelli quello quell quel quei quegli questa queste questi questo quest quasi qui quindi ' +
   'sarebbe sarà sempre senza sono siamo siete sopra sotto soltanto solo sola stata stati stato state stava stavano stesso stessa stessi stesse suo sua suoi sue sulla sulle sullo sugli sull ' +
   'tanto tanta tanti tante tra troppo tutta tutte tutti tutto tuo tua verso vicino volta volte vostro vostra uno una deve doveva dovevano voleva vuole vuoi ' +
   'disse dice dire detto aver hai').split(' ').forEach(function (p) { COMUNI[p] = true; });
  var ripetute = [], parolaScelta = null, puntoScelto = 0;

  /* «casa» e «case» contano insieme: si toglie la vocale finale */
  function radiceDi(p) { var r = p.replace(/[aeiouàèéìòóù]+$/, ''); return r.length >= 3 ? r : p; }

  function cercaRipetute() {
    var nomi = {}, gruppi = {}, posto = 0;
    A.schede(P.testoId()).forEach(function (s) { (s.nome.toLocaleLowerCase('it').match(/\p{L}+/gu) || []).forEach(function (p) { nomi[p] = true; }); });
    P.paragrafi().forEach(function (par) {
      if (par.titolo) return;
      var re = /\p{L}+/gu, m;
      while ((m = re.exec(par.t))) {
        posto++;
        var p = m[0].toLocaleLowerCase('it');
        if (p.length < 4 || COMUNI[p] || nomi[p]) continue;
        var r = radiceDi(p), g = gruppi[r] = gruppi[r] || { parole: {}, punti: [], minuscola: false };
        g.parole[p] = (g.parole[p] || 0) + 1;
        if (m[0][0] === p[0]) g.minuscola = true;
        g.punti.push({ posto: posto, par: par, da: m.index, a: m.index + m[0].length });
      }
    });
    var esce = Object.keys(gruppi).map(function (r) {
      var g = gruppi[r];
      g.radice = r;
      g.nome = Object.keys(g.parole).sort(function (a, b) { return g.parole[b] - g.parole[a]; })[0];
      return g;
    }).filter(function (g) {
      /* sempre maiuscola: è un nome proprio */
      return g.minuscola && g.punti.some(function (x, i) { var y = g.punti[i + TROPPE - 1]; return y && y.posto - x.posto <= FINESTRA; });
    });
    esce.sort(function (a, b) { return b.punti.length - a.punti.length; });
    return { quante: posto, gruppi: esce.slice(0, 12) };
  }
  function mostraRipetute() {
    var r = cercaRipetute(), dove = $('ripetute');
    ripetute = r.gruppi;
    ripetute.forEach(function (g) { g.range = g.punti.map(function (x) { return P.intervallo(x.par, x.da, x.a); }); });
    $('ripetute-esito').textContent = r.quante < MINIMO ? 'Scrivi almeno ' + MINIMO + ' parole e ti dico quali tornano spesso.'
      : ripetute.length ? 'Tocca una parola per vedere dove torna. Toccala ancora per passare al punto dopo.' : 'Nessuna parola torna troppo spesso a distanza ravvicinata.';
    dove.textContent = '';
    ripetute.forEach(function (g) {
      var b = crea('button', '', g.nome + ' · ' + g.punti.length);
      b.type = 'button';
      b.setAttribute('aria-label', g.nome + ', ' + P.plurale(g.punti.length, 'volta', 'volte'));
      b.setAttribute('aria-pressed', parolaScelta === g.radice ? 'true' : 'false');
      b.addEventListener('click', function () { vai(g); });
      dove.appendChild(b);
    });
    var scelto = ripetute.filter(function (g) { return g.radice === parolaScelta; })[0];
    if (scelto) colora(scelto);
    else if (parolaScelta) { parolaScelta = null; P.evidenzia([], null); }
  }
  function colora(g) {
    puntoScelto = puntoScelto % g.range.length;
    P.evidenzia(g.range.filter(function (_, i) { return i !== puntoScelto; }), g.range[puntoScelto]);
  }
  function vai(g) {
    puntoScelto = parolaScelta === g.radice ? puntoScelto + 1 : 0;
    parolaScelta = g.radice;
    [].forEach.call($('ripetute').children, function (b, i) { b.setAttribute('aria-pressed', ripetute[i] === g ? 'true' : 'false'); });
    colora(g);
    P.mostraPannello(false);
    window.scrollBy({ top: g.range[puntoScelto].getBoundingClientRect().top - innerHeight * 0.4 });
  }

  /* ---------- quando aggiornarsi ---------- */
  function rinfresca(nome) {
    if (nome === 'schede') mostraSchede();
    if (nome === 'ripetizioni') mostraRipetute();
  }
  document.addEventListener('scrittura:linguetta', function (e) {
    if (e.detail !== 'ripetizioni') parolaScelta = null;
    rinfresca(e.detail);
  });
  document.addEventListener('scrittura:letto', function () { ['schede', 'ripetizioni'].forEach(function (n) { if (!$('p-' + n).hidden) rinfresca(n); }); });
})();
