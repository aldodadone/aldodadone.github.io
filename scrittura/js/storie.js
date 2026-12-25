/* ==========================================================================
   Solo nello spazio creativo: le parole che tornano spesso.
   Personaggi e luoghi stanno in albero.js
   ========================================================================== */
(function () {
  'use strict';
  var A = window.ScritturaArchivio, P = window.ScritturaFoglio, crea = P.crea;
  function $(id) { return document.getElementById(id); }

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
    A.schede(P.testoId()).forEach(function (s) { ((s.nome || '').toLocaleLowerCase('it').match(/\p{L}+/gu) || []).forEach(function (p) { nomi[p] = true; }); });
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
    if (nome === 'ripetizioni') mostraRipetute();
  }
  document.addEventListener('scrittura:linguetta', function (e) {
    if (e.detail !== 'ripetizioni') parolaScelta = null;
    rinfresca(e.detail);
  });
  document.addEventListener('scrittura:letto', function () { if (!$('p-ripetizioni').hidden) rinfresca('ripetizioni'); });
})();
