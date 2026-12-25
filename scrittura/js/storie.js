/* ==========================================================================
   Solo nello spazio creativo: schede di personaggi e luoghi, parole che tornano spesso
   ========================================================================== */
(function () {
  'use strict';
  var A = window.ScritturaArchivio, P = window.ScritturaFoglio, crea = P.crea;
  if (P.spazio !== 'creativa') return;
  function $(id) { return document.getElementById(id); }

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
    $('schede-esito').focus({ preventScroll: true });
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
