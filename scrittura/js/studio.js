/* ==========================================================================
   Solo nello spazio accademico: leggibilità e fonti, nel pannello accanto al foglio
   ========================================================================== */
(function () {
  'use strict';
  var A = window.ScritturaArchivio, F = window.ScritturaFonti, L = window.ScritturaLeggibilita, D = window.ScritturaDocumento, T = window.ScritturaPassaggi, P = window.ScritturaFoglio;
  var crea = P.crea, foglio = P.foglio;
  function $(id) { return document.getElementById(id); }
  function aperta(nome) { return !$('p-' + nome).hidden; }

  /* ---------- quanto si legge bene ---------- */
  var MINIMO = 50; /* con meno parole l'indice non dice nulla */
  var lunghe = [], fraseScelta = -1;

  function leggi() {
    var par = P.paragrafi().filter(function (p) { return !p.titolo; });
    var r = L.analizza(par.map(function (p) { return p.t; }));
    lunghe = r.lunghe.map(function (f) {
      var p = par[f.paragrafo];
      return { range: P.intervallo(p, f.inizio, f.fine), testo: p.t.slice(f.inizio, f.fine), parole: f.parole };
    });
    fraseScelta = -1;
    var basta = r.parole >= MINIMO;
    $('misura').hidden = !basta;
    $('lettura-nota').hidden = !basta;
    $('lunghe-titolo').hidden = !lunghe.length;
    $('lettura-esito').textContent = !basta ? 'Servono almeno ' + MINIMO + ' parole per misurare il testo. Ora sono ' + r.parole + '.'
      : 'In media ' + Math.round(r.media) + ' parole per frase. ' + (lunghe.length ? P.plurale(lunghe.length, 'frase supera', 'frasi superano') + ' le ' + L.LUNGA + '.' : 'Nessuna frase supera le ' + L.LUNGA + '.');
    if (basta) {
      var g = L.giudizio(r.indice);
      $('misura-numero').textContent = r.indice;
      $('misura-nome').textContent = g[0];
      $('misura-frase').textContent = g[1];
      $('misura-segno').style.setProperty('--dove', Math.max(3, Math.min(97, r.indice)) + '%');
    }
    var ul = $('lunghe');
    ul.textContent = '';
    lunghe.forEach(function (f, i) {
      var li = crea('li', 'segnalazione'), b = crea('button', 'segnalazione-apri');
      b.type = 'button';
      b.appendChild(crea('span', 'segnalazione-tema', f.parole + ' parole'));
      b.appendChild(crea('span', 'segnalazione-frase', f.testo.length > 90 ? f.testo.slice(0, 90).replace(/\s\S*$/, '') + '…' : f.testo));
      b.addEventListener('click', function () { vaiAllaFrase(i); });
      li.appendChild(b);
      ul.appendChild(li);
    });
    colora();
  }
  function colora() {
    P.evidenzia(lunghe.filter(function (_, i) { return i !== fraseScelta; }).map(function (f) { return f.range; }),
      lunghe[fraseScelta] && lunghe[fraseScelta].range);
  }
  function vaiAllaFrase(i) {
    fraseScelta = i;
    [].forEach.call($('lunghe').children, function (li, k) { li.classList.toggle('aperta', k === i); });
    colora();
    P.mostraPannello(false);
    var r = lunghe[i].range.getBoundingClientRect();
    window.scrollBy({ top: r.top - innerHeight * 0.35 });
  }

  /* ---------- fonti: elenco ---------- */
  var fonti = A.fonti(), fonteAperta = null;

  function etichette(l) {
    var lettere = F.lettere(l), esce = {};
    l.forEach(function (f) { esce[f.id] = F.etichetta(f, lettere[f.id]); });
    return esce;
  }
  /* dove il testo nomina le fonti, con il Range di ogni punto */
  function citazioni(ett) {
    var esce = [];
    P.paragrafi(true).forEach(function (p) {
      F.cerca(p.t, ett).forEach(function (c) { c.range = P.intervallo(p, c.inizio, c.fine); esce.push(c); });
    });
    return esce;
  }
  function vesti(dove, pezzi) {
    dove.textContent = '';
    pezzi.forEach(function (p) { dove.appendChild(p.i ? crea('i', '', p.t) : document.createTextNode(p.t)); });
    return dove;
  }
  function html(pezzi) {
    var d = document.createElement('div');
    return vesti(d, pezzi).innerHTML;
  }
  function citate() {
    var visti = {};
    citazioni(etichette(fonti)).forEach(function (c) { visti[c.id] = true; });
    return visti;
  }

  /* scorre solo l'elenco, mai la pagina */
  function porta(li) {
    var s = li.closest('.scorre'), a = s.getBoundingClientRect(), b = li.getBoundingClientRect();
    if (b.top < a.top || b.height > a.height) s.scrollTop += b.top - a.top - 4;
    else if (b.bottom > a.bottom) s.scrollTop += b.bottom - a.bottom + 4;
  }

  /* appena: la fonte aperta è stata toccata adesso, quindi si apre con un movimento */
  function mostraFonti(appena) {
    var visti = citate(), ett = etichette(fonti), lettere = F.lettere(fonti), n = Object.keys(visti).length;
    $('fonti-esito').textContent = !fonti.length
      ? 'Cerca libri e articoli, o scrivi tu i dati: alle regole di APA penso io.'
      : 'Tocca una fonte per citarla. Oppure, mentre scrivi, apri una parentesi e comincia il cognome.';
      var b = $('bibliografia');
    b.hidden = !n;
    b.className = 'btn btn-pieno';
    b.textContent = trovaBibliografia() ? 'Aggiorna la bibliografia' : 'Crea la bibliografia';
    var ul = $('fonti');
    ul.textContent = '';
    F.ordina(fonti).forEach(function (f) { ul.appendChild(schedaFonte(f, ett[f.id], lettere[f.id], visti[f.id], appena)); });
  }

  function schedaFonte(f, e, lettera, citata, appena) {
    var li = crea('li', 'segnalazione'), apri = crea('button', 'segnalazione-apri'), si = fonteAperta === f.id;
    li.dataset.fonte = f.id;
    li.classList.toggle('aperta', si);
    apri.type = 'button';
    apri.setAttribute('aria-expanded', si ? 'true' : 'false');
    var testa = crea('span', 'segnalazione-tema', F.TIPI[f.tipo].nome);
    if (citata) testa.appendChild(crea('span', 'citata', 'Citata'));
    apri.appendChild(testa);
    apri.appendChild(vesti(crea('span', 'segnalazione-frase'), [{ t: e.chiFrase, i: e.corsivo }, { t: ', ' + e.quando }]));
    if (F.persone(f.autori).length) apri.lastChild.appendChild(document.createTextNode(' · ' + f.titolo));
    apri.addEventListener('click', function () {
      fonteAperta = si ? null : f.id;
      mostraFonti(true);
      var qui = document.querySelector('[data-fonte="' + f.id + '"]');
      qui.firstChild.focus({ preventScroll: true });
      porta(qui);
    });
    li.appendChild(apri);
    if (!si) return li;

    var corpo = crea('div', 'segnalazione-corpo' + (appena ? ' sboccia' : ''));
    var pagine = crea('input');
    pagine.autocomplete = 'off';
    pagine.placeholder = '15-32';
    var campo = crea('label', 'campo campo-corto', 'Pagine, se servono');
    campo.appendChild(pagine);
    corpo.appendChild(campo);
    corpo.appendChild(crea('p', 'segnalazione-prova', 'Tocca la forma che ti serve'));
    var gruppo = crea('div', 'alternative');
    var forme = [false, true].map(function (nellaFrase) {
      var b = crea('button');
      b.type = 'button';
      b.addEventListener('click', function () { inserisci(F.citazione(e, pagine.value, nellaFrase)); });
      gruppo.appendChild(b);
      return b;
    });
    function rinfresca() { forme.forEach(function (b, i) { vesti(b, F.citazione(e, pagine.value, !!i)); }); }
    pagine.addEventListener('input', rinfresca);
    rinfresca();
    corpo.appendChild(gruppo);
    corpo.appendChild(vesti(crea('p', 'voce-fonte segnalazione-nota'), F.voce(f, lettera)));
    var azioni = crea('div', 'fonte-azioni');
    [['Modifica', function () { apriModulo(f, null, this); }], ['Elimina', function () { eliminaFonte(f); }]].forEach(function (x) {
      var b = crea('button', 'segnalazione-via', x[0]);
      b.type = 'button';
      b.addEventListener('click', x[1]);
      azioni.appendChild(b);
    });
    corpo.appendChild(azioni);
    li.appendChild(corpo);
    return li;
  }

  /* ---------- citare nel testo ---------- */
  var cursore = null; /* l'ultimo punto in cui si stava scrivendo */
  document.addEventListener('selectionchange', function () {
    var s = getSelection();
    if (s.rangeCount && foglio.contains(s.anchorNode) && foglio.contains(s.focusNode)) cursore = s.getRangeAt(0).cloneRange();
  });
  function scrivi(range, pezzi) {
    var s = getSelection();
    s.removeAllRanges();
    s.addRange(range);
    var corsivo = pezzi.some(function (p) { return p.i; });
    /* così funziona anche Annulla (Ctrl+Z) */
    document.execCommand(corsivo ? 'insertHTML' : 'insertText', false, corsivo ? html(pezzi) : F.semplice(pezzi));
  }
  function inserisci(pezzi) {
    P.mostraPannello(false);
    var punto = cursore && foglio.contains(cursore.startContainer) ? cursore.cloneRange() : null;
    foglio.focus({ preventScroll: true });
    if (!punto) {
      /* mai scritto qui: in fondo al testo, prima della bibliografia */
      var bib = trovaBibliografia(), ultimo = bib ? bib.titolo.previousElementSibling : foglio.lastElementChild;
      punto = document.createRange();
      punto.selectNodeContents(ultimo || foglio);
    }
    punto.collapse(false);
    var prima = document.createRange();
    prima.selectNodeContents(foglio);
    prima.setEnd(punto.startContainer, punto.startOffset);
    var blocco = punto.startContainer.nodeType === 1 ? punto.startContainer : punto.startContainer.parentNode;
    blocco = blocco.closest('p,li,h2,h3,blockquote,div');
    if (blocco && foglio.contains(blocco) && blocco !== foglio) prima.setStart(blocco, 0);
    if (/[^\s(«“\[]$/.test(prima.toString())) pezzi = [{ t: ' ' }].concat(pezzi);
    scrivi(punto, pezzi);
    P.avvisa(componi() ? 'Citazione inserita, e la fonte è in Bibliografia.' : 'Citazione inserita.');
  }

  /* ---------- bibliografia in fondo al testo ---------- */
  function trovaBibliografia() {
    var t = [].filter.call(foglio.querySelectorAll('h2,h3'), function (h) { return D.BIBLIOGRAFIA.test(h.textContent.trim()); }).pop();
    if (!t) return null;
    while (t.parentNode !== foglio) t = t.parentNode;
    var voci = [];
    for (var n = t.nextSibling; n && !/^H[1-6]$/.test(n.nodeName); n = n.nextSibling) voci.push(n);
    return { titolo: t, voci: voci };
  }
  /* mette in fondo le fonti citate, in ordine; dice se la bibliografia prima non c'era */
  function componi() {
    var visti = citate(), lettere = F.lettere(fonti), bib = trovaBibliografia();
    var titolo = bib && bib.titolo;
    var voci = F.ordina(fonti).filter(function (f) { return visti[f.id]; }).map(function (f) { return vesti(crea('p'), F.voce(f, lettere[f.id])); });
    if (bib) bib.voci.forEach(function (n) {
      n.remove();
      /* le voci scritte a mano, che non corrispondono a nessuna fonte, restano al loro posto alfabetico */
      var t = n.textContent.trim();
      if (!t || fonti.some(function (f) { return t.indexOf(f.titolo) >= 0; })) return;
      if (n.nodeName !== 'P') { voci.push(n); return; }
      var i = 0;
      while (i < voci.length && voci[i].textContent.localeCompare(t, 'it', { sensitivity: 'base' }) < 0) i++;
      voci.splice(i, 0, n);
    });
    else {
      /* via le righe vuote in fondo, ma non quella di una sezione ancora da scrivere */
      for (var u = foglio.lastElementChild; u && !u.textContent.trim() && u.previousElementSibling && !/^H/.test(u.previousElementSibling.nodeName); u = foglio.lastElementChild) u.remove();
      titolo = foglio.appendChild(crea('h2', '', 'Bibliografia'));
    }
    var dopo = titolo.nextSibling;
    voci.forEach(function (v) { foglio.insertBefore(v, dopo); });
    P.cambiato();
    P.controlla();
    return !bib;
  }
  $('bibliografia').addEventListener('click', function () {
    var prima = foglio.innerHTML, nuova = componi(), fatto = foglio.innerHTML;
    P.mostraPannello(false);
    trovaBibliografia().titolo.scrollIntoView({ block: 'center' });
    P.avvisa(nuova ? 'Bibliografia creata, con le sole fonti citate.' : 'Bibliografia aggiornata.', 'Annulla', function () {
      if (foglio.innerHTML !== fatto) { P.avvisa('Hai già cambiato il testo: non posso tornare indietro da qui.'); return; }
      foglio.innerHTML = prima;
      P.cambiato();
      P.controlla();
    });
  });

  /* ---------- salvare, cambiare, eliminare ---------- */
  /* Se cambia il modo di citare una fonte (un nome corretto, un 2020 che diventa 2020a),
     si correggono anche le citazioni già presenti nel testo aperto. */
  function cambiaFonti(fn) {
    var vecchie = etichette(fonti), punti = citazioni(vecchie);
    fonti = A.cambiaFonti(fn);
    var nuove = etichette(fonti), cambiate = 0;
    punti.reverse().forEach(function (c) {
      var v = vecchie[c.id], n = nuove[c.id];
      if (!n || (v.chi === n.chi && v.quando === n.quando)) return;
      if (!cambiate) foglio.focus({ preventScroll: true });
      scrivi(c.range, c.nellaFrase ? [{ t: n.chiFrase, i: n.corsivo }, { t: ' (' + n.quando }] : [{ t: n.chi, i: n.corsivo }, { t: ', ' + n.quando }]);
      cambiate++;
    });
    if (cambiate) { P.cambiato(); P.controlla(); }
    mostraFonti();
    return cambiate;
  }
  function eliminaFonte(f) {
    cambiaFonti(function (l) { return l.filter(function (x) { return x.id !== f.id; }); });
    fonteAperta = null;
    mostraFonti();
    $('fonti-esito').focus({ preventScroll: true });
    P.avvisa('Fonte eliminata.', 'Annulla', function () { cambiaFonti(function (l) { return l.concat(f); }); });
  }

  /* ---------- modulo ---------- */
  var finestra = $('finestra-fonte'), tipo = $('fonte-tipo'), campi = $('fonte-campi');
  var bozza = null, inModifica = false;

  Object.keys(F.TIPI).forEach(function (k) {
    var o = crea('option', '', F.TIPI[k].nome);
    o.value = k;
    tipo.appendChild(o);
  });

  function campoTesto(etichetta, valore, su) {
    var l = crea('label', 'campo', etichetta), i = crea('input');
    i.value = valore || '';
    i.autocomplete = 'off';
    i.addEventListener('input', function () { su(i.value); anteprima(); });
    l.appendChild(i);
    return l;
  }
  function disegnaPersone(dove, chiave, legenda, nota) {
    var l = bozza[chiave] = bozza[chiave] && bozza[chiave].length ? bozza[chiave] : [{ cognome: '', nome: '' }];
    dove.textContent = '';
    dove.className = 'persone';
    dove.appendChild(crea('legend', '', legenda));
    if (nota) dove.appendChild(crea('p', '', nota));
    l.forEach(function (p) {
      var riga = crea('div', 'persona');
      riga.append(campoTesto('Cognome o ente', p.cognome, function (v) { p.cognome = v; }), campoTesto('Nome', p.nome, function (v) { p.nome = v; }));
      dove.appendChild(riga);
    });
    var b = crea('button', 'link', 'Aggiungi un’altra persona');
    b.type = 'button';
    b.addEventListener('click', function () {
      l.push({ cognome: '', nome: '' });
      disegnaPersone(dove, chiave, legenda, nota);
      dove.querySelectorAll('.persona')[l.length - 1].querySelector('input').focus();
    });
    dove.appendChild(b);
  }
  function disegnaModulo() {
    disegnaPersone($('fonte-autori'), 'autori', bozza.tipo === 'video' ? 'Chi l’ha pubblicato' : 'Chi l’ha scritto', 'Se è un ente o un canale, lascia vuoto il nome.');
    campi.textContent = '';
    F.TIPI[bozza.tipo].campi.forEach(function (c) {
      if (c.tipo === 'persone') {
        var s = crea('fieldset');
        disegnaPersone(s, c.nome, c.etichetta);
        campi.appendChild(s);
        return;
      }
      if (c.tipo === 'spunta') {
        var l = crea('label', 'campo campo-spunta'), i = crea('input');
        i.type = 'checkbox';
        i.checked = !!bozza[c.nome];
        i.addEventListener('change', function () { bozza[c.nome] = i.checked; anteprima(); });
        l.append(i, c.etichetta);
        campi.appendChild(l);
        return;
      }
      if (c.scelte) {
        var ls = crea('label', 'campo', c.etichetta), sel = crea('select');
        c.scelte.forEach(function (x) { sel.appendChild(crea('option', '', x)); });
        sel.value = bozza[c.nome] = bozza[c.nome] || c.scelte[0];
        sel.addEventListener('change', function () { bozza[c.nome] = sel.value; anteprima(); });
        ls.appendChild(sel);
        campi.appendChild(ls);
        return;
      }
      var e = campoTesto(c.etichetta, bozza[c.nome], function (v) { bozza[c.nome] = v; }), input = e.querySelector('input');
      if (c.esempio) input.placeholder = c.esempio;
      if (c.tipo === 'url') { input.inputMode = 'url'; input.autocapitalize = 'none'; input.spellcheck = false; }
      if (c.nome === 'titolo') input.id = 'fonte-titolo';
      campi.appendChild(e);
    });
    anteprima();
  }
  /* una fonte nuova lasciata a metà si ritrova alla prossima apertura */
  var BOZZA = 'aldodadone.scrittura.fonte', daTenere = false;
  function iniziata(b) {
    return !!b && Object.keys(b).some(function (k) {
      return k !== 'id' && k !== 'tipo' && (Array.isArray(b[k]) ? b[k].some(function (p) { return p.cognome || p.nome; }) : typeof b[k] === 'string' && b[k].trim() && !(F.TIPI[b.tipo].campi.some(function (c) { return c.nome === k && c.scelte; })));
    });
  }
  function leggiBozza() { try { var b = JSON.parse(localStorage.getItem(BOZZA)); return b && F.TIPI[b.tipo] && iniziata(b) ? b : null; } catch (e) { return null; } }
  function tieni() {
    if (!daTenere) return;
    try { if (iniziata(bozza)) localStorage.setItem(BOZZA, JSON.stringify(bozza)); else localStorage.removeItem(BOZZA); } catch (e) { /* vale finché la finestra è aperta */ }
  }
  function anteprima() {
    tieni();
    $('fonte-errore').textContent = '';
    vesti($('fonte-anteprima'), F.voce(bozza));
  }
  /* f: una fonte già salvata; trovata: i dati arrivati dalla ricerca, ancora da salvare */
  function apriModulo(f, trovata, da) {
    T.apri(finestra, da, function () { if (cercatore.open) cercatore.close(); preparaModulo(f, trovata); });
  }
  function preparaModulo(f, trovata) {
    inModifica = !!f;
    daTenere = !f && !trovata;
    var ripresa = daTenere && leggiBozza();
    $('fonte-svuota').hidden = !ripresa;
    bozza = ripresa || (f ? JSON.parse(JSON.stringify(f)) : Object.assign({ tipo: 'libro' }, trovata && JSON.parse(JSON.stringify(trovata)), { id: A.nuovoId() }));
    $('t-fonte').textContent = f ? 'Modifica la fonte' : trovata ? 'Controlla e salva' : 'Nuova fonte';
    $('fonte-trovata').hidden = !trovata;
    tipo.value = bozza.tipo;
    $('fonte-anno').value = bozza.anno || '';
    disegnaModulo();
    if (!finestra.open) finestra.showModal();
    if (trovata) $('t-fonte').focus({ preventScroll: true });
  }
  tipo.addEventListener('change', function () { bozza.tipo = tipo.value; disegnaModulo(); });
  $('fonte-anno').addEventListener('input', function (e) { bozza.anno = e.target.value; anteprima(); });
  $('nuova-fonte').addEventListener('click', function () { apriModulo(null, null, this); });

  /* ---------- ricerca ---------- */
  var cercatore = $('finestra-cerca'), inCorso = null, daMano = null;
  function giaMia(f) {
    return fonti.some(function (x) {
      return (f.link && (x.link || '').toLowerCase() === f.link.toLowerCase()) ||
        (x.tipo === f.tipo && (x.anno || '') === (f.anno || '') && x.titolo.toLocaleLowerCase('it') === f.titolo.toLocaleLowerCase('it'));
    });
  }
  function apriRicerca(da) {
    T.apri(cercatore, da, function () {
      if (finestra.open) finestra.close();
      if (!cercatore.open) cercatore.showModal();
      $('cerca-parole').select();
    });
  }
  function mostraTrovate(l) {
    var ul = $('cerca-risultati');
    ul.textContent = '';
    l.forEach(function (f, i) {
      var li = crea('li', 'segnalazione'), b = crea('button', 'segnalazione-apri'), testa = crea('span', 'segnalazione-tema', F.TIPI[f.tipo].nome);
      b.type = 'button';
      li.style.setProperty('--i', i);
      if (giaMia(f)) testa.appendChild(crea('span', 'citata', 'Già tra le tue'));
      var chi = F.persone(f.autori).map(function (p) { return (p.nome + ' ' + p.cognome).trim(); });
      if (chi.length > 3) chi = chi.slice(0, 2).concat('altre persone');
      b.append(testa, crea('b', '', f.titolo), crea('span', 'trovata-dati', [chi.join(', '), f.anno || 'senza data', f.opera || f.editore].filter(Boolean).join(' · ')));
      b.addEventListener('click', function () { apriModulo(null, f, li); });
      li.appendChild(b);
      ul.appendChild(li);
    });
  }
  function dici(frase, mano) {
    $('cerca-esito').textContent = frase;
    daMano = mano || null;
    $('cerca-mano').hidden = !mano;
  }
  function racconta(r) {
    var n = r.fonti.length, muto = r.guasti.length ? ' ' + r.guasti[0] + ' non ha risposto: riprova tra poco per vedere anche il resto.' : '';
    if (r.sbagliato) return dici('In questo ISBN c’è una cifra che non torna. Ricontrollalo.', {});
    if (n) return dici((r.modo === 'parole' ? 'Tocca quella giusta.' : 'Trovata. Toccala per controllarla.') + muto, r.modo === 'parole' ? {} : null);
    if (muto) return dici('Non ho trovato niente, ma' + muto, {});
    if (r.modo === 'doi') return dici('Questo DOI non è nell’archivio. Puoi scrivere tu gli altri dati: il link lo metto io.', { tipo: 'articolo', link: 'https://doi.org/' + r.codice });
    if (r.modo === 'isbn') return dici('Questo ISBN non è negli archivi: capita con i libri italiani. Prova con titolo e cognome, o scrivi tu i dati.', {});
    dici('Non ho trovato niente. Prova con meno parole, per esempio il cognome e una parola del titolo. I libri italiani a volte mancano: in quel caso scrivi tu i dati.', {});
  }
  $('cerca-fonte').addEventListener('click', function () { apriRicerca(this); });
  $('torna-risultati').addEventListener('click', function () { apriRicerca(finestra); });
  $('chiudi-cerca').addEventListener('click', function () { T.chiudi(cercatore); });
  $('cerca-mano').addEventListener('click', function () {
    var dati = daMano;
    apriModulo(null, dati.link ? dati : null, this);
  });
  $('modulo-cerca').addEventListener('submit', function (e) {
    e.preventDefault();
    var testo = $('cerca-parole').value.trim();
    if (inCorso) inCorso.abort();
    mostraTrovate([]);
    if (testo.length < 3) { inCorso = null; dici('Scrivi almeno una parola del titolo, un cognome o un codice.'); $('cerca-parole').focus(); return; }
    if (navigator.onLine === false) { inCorso = null; dici('Per cercare serve internet. Senza rete puoi scrivere tu i dati.', {}); return; }
    var mia = inCorso = new AbortController();
    dici('Sto cercando…');
    window.ScritturaRicerca.cerca(testo, mia).then(function (r) {
      if (inCorso !== mia) return;
      mostraTrovate(r.fonti);
      racconta(r);
    }, function () {
      if (inCorso === mia) dici('Gli archivi non rispondono. Riprova tra poco, o scrivi tu i dati.', {});
    });
  });
  $('fonte-svuota').addEventListener('click', function () { try { localStorage.removeItem(BOZZA); } catch (e) { /* non c'era */ } preparaModulo(null, null); $('fonte-anno').focus(); });
  $('chiudi-fonte').addEventListener('click', function () { T.chiudi(finestra); });

  $('modulo-fonte').addEventListener('submit', function (e) {
    e.preventDefault();
    if (!(bozza.titolo || '').trim()) {
      $('fonte-errore').textContent = 'Manca il titolo.';
      $('fonte-titolo').focus();
      return;
    }
    /* si tengono solo i campi del tipo scelto */
    var pulita = { id: bozza.id, tipo: bozza.tipo, autori: F.persone(bozza.autori), anno: (bozza.anno || '').trim() };
    F.TIPI[bozza.tipo].campi.forEach(function (c) {
      var v = bozza[c.nome];
      if (c.tipo === 'persone') v = F.persone(v);
      else if (typeof v === 'string') v = v.trim();
      if (v) pulita[c.nome] = v;
    });
    finestra.close();
    if (daTenere) { daTenere = false; try { localStorage.removeItem(BOZZA); } catch (x) { /* non c'era */ } }
    fonteAperta = pulita.id;
    var n = cambiaFonti(function (l) {
      return l.filter(function (x) { return x.id !== pulita.id; }).concat(pulita);
    });
    var scheda = document.querySelector('[data-fonte="' + pulita.id + '"]');
    if (scheda) porta(scheda);
    P.avvisa((!A.fontiSalvate() ? 'Questo browser non mi lascia salvare: la fonte resta solo finché non chiudi.' : inModifica ? 'Fonte aggiornata.' : 'Fonte salvata.') + (n ? ' Ho corretto anche ' + P.plurale(n, 'citazione', 'citazioni') + ' nel testo.' : ''));
  });

  /* ---------- quando aggiornarsi ---------- */
  $('cita').addEventListener('mousedown', function (e) { e.preventDefault(); });
  $('cita').addEventListener('click', function () {
    P.linguetta('fonti');
    if (P.stretto.matches) P.mostraPannello(true);
    else $('fonti-esito').focus({ preventScroll: true });
  });
  document.addEventListener('scrittura:linguetta', function (e) {
    if (e.detail === 'lettura') leggi();
    if (e.detail === 'fonti') { fonti = A.fonti(); mostraFonti(); }
  });
  document.addEventListener('scrittura:letto', function () {
    if (aperta('lettura')) leggi();
    /* non si ridisegna l'elenco sotto le dita di chi sta compilando le pagine */
    if (aperta('fonti') && !$('fonti').contains(document.activeElement)) mostraFonti();
  });
  /* per scrivendo.js */
  window.ScritturaStudio = { etichette: etichette, scrivi: scrivi, componi: componi };
})();
