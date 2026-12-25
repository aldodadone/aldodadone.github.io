/* ==========================================================================
   Strumenti per chi inventa storie: spunti, schede, parole che tornano spesso.
   Gli spunti sono qui sotto: per aggiungerne uno basta una riga in più.
   ========================================================================== */
(function () {
  'use strict';
  var A = window.ScritturaArchivio, P = window.ScritturaFoglio, crea = P.crea;
  function $(id) { return document.getElementById(id); }

  var SPUNTI = {
    inizio: ['Un inizio', [
      'La chiave girava, ma quella non era più la sua porta.',
      'Ogni giovedì, alla stessa ora, qualcuno suonava e se ne andava.',
      'Avevano promesso di non parlarne mai. Durò fino a colazione.',
      'La prima cosa che mancò fu il rumore del frigorifero.',
      'Il messaggio era arrivato con undici anni di ritardo.',
      'Nel quartiere tutti sapevano ballare, tranne chi quella sera doveva aprire le danze.',
      'Quando il treno si fermò in mezzo ai campi, nessuno chiese perché.',
      'Sul biglietto c’erano solo un orario e una macchia di caffè.',
      'La casa era in vendita, ma chi ci abitava non lo sapeva.',
      'Aveva imparato a mentire in tre lingue, e a dire la verità in nessuna.'
    ]],
    svolta: ['Un imprevisto', [
      'Qualcuno torna prima del previsto, e non è da solo.',
      'Un oggetto che credevamo perso ricompare nel posto sbagliato.',
      'La persona più calma della storia perde la pazienza.',
      'Salta la luce proprio mentre qualcuno sta per dire la cosa importante.',
      'Un segreto viene svelato alla persona sbagliata.',
      'Il piano funziona alla perfezione, ed è questo il problema.',
      'Arriva un aiuto da chi non doveva saperne niente.',
      'Chi racconta si accorge di aver capito male una frase, molte pagine fa.',
      'Bisogna partire subito, e c’è posto per una persona in meno.',
      'Una bugia detta a fin di bene comincia ad avere conseguenze.'
    ]],
    domanda: ['Una domanda', [
      'Che cosa tiene in tasca il tuo personaggio, e perché non lo butta?',
      'Chi chiamerebbe alle tre di notte? E chi non chiamerebbe mai?',
      'Quale complimento lo mette a disagio?',
      'Che cosa sa fare benissimo, senza averlo mai detto a nessuno?',
      'Che cosa desidera, e che cosa invece gli servirebbe davvero?',
      'In quale stanza si sente al sicuro?',
      'Quale regola non infrangerebbe mai? Che cosa potrebbe fargliela infrangere?',
      'Che odore ha la sua infanzia?',
      'Di che cosa si vergogna, anche se non è colpa sua?',
      'Chi, nella storia, non è d’accordo con il suo modo di raccontarla?'
    ]],
    sensi: ['Con i sensi', [
      'Riscrivi l’ultima scena partendo solo da quello che si sente con le orecchie.',
      'Descrivi un luogo usando il tatto: superfici, temperatura, peso.',
      'Fai entrare nella scena un odore che cambia l’umore di qualcuno.',
      'Racconta la luce della stanza, e che cosa lascia in ombra.',
      'Descrivi un pasto senza dire se è buono o cattivo.',
      'Racconta il silenzio dopo una frase: quanto dura, che cosa lo rompe.',
      'Fai capire che ore sono senza nominare l’ora.',
      'Descrivi una persona attraverso il modo in cui chiude una porta.'
    ]],
    gioco: ['Un gioco', [
      'Scrivi dieci righe senza mai usare il verbo essere.',
      'Racconta la scena dal punto di vista di chi non parla mai.',
      'Scrivi solo dialogo: niente «disse», niente descrizioni.',
      'Racconta la stessa scena a chi ha otto anni.',
      'Scrivi per cinque minuti senza cancellare niente.',
      'Comincia dalla fine e torna indietro di un’ora.',
      'Usa queste tre parole: ringhiera, mandarino, promessa.',
      'Usa queste tre parole: ascensore, conchiglia, ritardo.',
      'Taglia la prima frase che hai scritto e guarda se la storia sta in piedi lo stesso.',
      'Ogni frase deve cominciare con la lettera successiva dell’alfabeto.'
    ]]
  };

  /* ---------- spunti ---------- */
  var mazzi = {}, tipoSpunto = null;
  Object.keys(SPUNTI).forEach(function (k) {
    var b = crea('button', 'pillola', SPUNTI[k][0]);
    b.type = 'button';
    b.dataset.spunto = k;
    b.addEventListener('click', function () { pesca(k); });
    $('tipi-spunto').appendChild(b);
  });
  /* si pesca da un mazzo mescolato: niente doppioni finché non è finito */
  function pesca(k) {
    if (!mazzi[k] || !mazzi[k].length) {
      mazzi[k] = SPUNTI[k][1].map(function (t) { return [Math.random(), t]; }).sort(function (a, b) { return a[0] - b[0]; }).map(function (x) { return x[1]; });
    }
    var t = mazzi[k].pop();
    if (t === $('spunto-testo').textContent && mazzi[k].length) t = mazzi[k].pop();
    tipoSpunto = k;
    $('spunto-testo').textContent = t;
    $('spunto').hidden = false;
    [].forEach.call($('tipi-spunto').children, function (b) { b.setAttribute('aria-pressed', b.dataset.spunto === k ? 'true' : 'false'); });
  }
  $('spunto-altro').addEventListener('click', function () { pesca(tipoSpunto); });
  $('spunto-usa').addEventListener('click', function () { P.inserisci([{ t: $('spunto-testo').textContent }], 'Spunto messo nel foglio.'); });

  /* ---------- schede di personaggi e luoghi ---------- */
  var TIPI = {
    personaggio: { nome: 'Personaggio', nuovo: 'Nuovo personaggio', campi: [
      ['nome', 'Nome'], ['pronomi', 'Pronomi', 'lei, lui, loro…'], ['chi', 'Chi è', '', true], ['vuole', 'Che cosa vuole', '', true],
      ['paura', 'Di che cosa ha paura', '', true], ['voce', 'Come parla', 'Parole, modi di dire, silenzi', true], ['note', 'Altro', '', true]] },
    luogo: { nome: 'Luogo', nuovo: 'Nuovo luogo', campi: [
      ['nome', 'Nome'], ['chi', 'Com’è', '', true], ['sensi', 'Che cosa si sente', 'Suoni, odori, luce', true], ['vuole', 'Che cosa ci succede', '', true], ['note', 'Altro', '', true]] }
  };
  var aperta = null, bozza = null;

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
  function mostraSchede() {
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
        mostraSchede();
        document.querySelector('[data-scheda="' + s.id + '"] button').focus({ preventScroll: true });
      });
      li.appendChild(b);
      if (si) {
        var corpo = crea('div', 'segnalazione-corpo');
        tipo.campi.slice(1).forEach(function (c) {
          if (!s[c[0]]) return;
          var p = crea('p', 'scheda-riga');
          p.append(crea('b', '', c[1]), s[c[0]]);
          corpo.appendChild(p);
        });
        var azioni = crea('div', 'fonte-azioni');
        [['Modifica', function () { apriModulo(s.tipo, s); }], ['Elimina', function () { elimina(s); }]].forEach(function (x) {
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
    $('storia-esito').focus({ preventScroll: true });
    P.avvisa('Scheda eliminata.', 'Annulla', function () {
      if (P.testoId() === id) salva(A.schede(id).concat(s));
      else A.cambiaSchede(id, A.schede(id).concat(s));
    });
  }

  var finestra = $('finestra-scheda');
  function apriModulo(tipo, s) {
    bozza = s ? JSON.parse(JSON.stringify(s)) : { id: A.nuovoId(), tipo: tipo };
    $('t-scheda').textContent = s ? 'Modifica la scheda' : TIPI[tipo].nuovo;
    $('scheda-errore').textContent = '';
    var dove = $('scheda-campi');
    dove.textContent = '';
    TIPI[tipo].campi.forEach(function (c) {
      var l = crea('label', 'campo', c[1]), i = crea(c[3] ? 'textarea' : 'input');
      if (c[3]) i.rows = 2;
      i.value = bozza[c[0]] || '';
      i.placeholder = c[2] || '';
      i.autocomplete = 'off';
      i.addEventListener('input', function () { bozza[c[0]] = i.value; });
      l.appendChild(i);
      dove.appendChild(l);
    });
    finestra.showModal();
    finestra.scrollTop = 0;
  }
  [].forEach.call(document.querySelectorAll('[data-nuova-scheda]'), function (b) {
    b.addEventListener('click', function () { apriModulo(b.dataset.nuovaScheda); });
  });
  $('chiudi-scheda').addEventListener('click', function () { finestra.close(); });
  $('modulo-scheda').addEventListener('submit', function (e) {
    e.preventDefault();
    var pulita = { id: bozza.id, tipo: bozza.tipo };
    TIPI[bozza.tipo].campi.forEach(function (c) { var v = (bozza[c[0]] || '').trim(); if (v) pulita[c[0]] = v; });
    if (!pulita.nome) {
      $('scheda-errore').textContent = 'Manca il nome. Se non ce l’ha ancora, scrivi come lo chiami tu.';
      $('scheda-campi').querySelector('input').focus();
      return;
    }
    var l = A.schede(P.testoId()).slice(), i = l.map(function (x) { return x.id; }).indexOf(pulita.id);
    if (i < 0) l.push(pulita); else l[i] = pulita;
    aperta = pulita.id;
    finestra.close();
    salva(l);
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
  function rinfresca() { mostraSchede(); mostraRipetute(); }
  document.addEventListener('scrittura:linguetta', function (e) {
    if (e.detail !== 'storia') { parolaScelta = null; return; }
    rinfresca();
  });
  document.addEventListener('scrittura:letto', function () { if (!$('p-storia').hidden) rinfresca(); });
})();
