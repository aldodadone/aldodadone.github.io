/* ==========================================================================
   Il foglio, uguale nei due spazi
   ========================================================================== */
(function () {
  'use strict';
  var A = window.ScritturaArchivio, D = window.ScritturaDocumento, I = window.ScritturaInclusivo, TEMI = window.ScritturaRegole.TEMI;
  function $(id) { return document.getElementById(id); }

  var SPAZI = window.ScritturaSpazi, spazio = SPAZI[A.spazio];
  function altro() { return A.spazio === 'creativa' ? 'accademica' : 'creativa'; }

  var pannello = $('pannello');
  var foglio = $('foglio'), titolo = $('titolo'), stato = $('stato'), conta = $('conta');
  var lista = $('segnalazioni'), esito = $('esito'), interruttore = $('controllo');
  var elencoTesti = $('elenco-testi'), finestra = $('finestra-testi');

  var radice = document.documentElement;
  var testo = null;         /* { id, titolo, modificato, parole } */
  var daSalvare = false;
  var trovate = [];         /* segnalazioni con il loro Range */
  var scelta = -1;
  var opzioni = A.leggi().opzioni;
  var evidenzia = typeof Highlight !== 'undefined' && window.CSS && CSS.highlights;

  var K = window.ScritturaComune, crea = K.crea, plurale = K.plurale, avvisa = K.avvisa, scarica = K.scarica;

  /* ---------- salvataggio ---------- */
  var attesa;
  function segnaStato(frase, errore) {
    stato.textContent = frase;
    stato.classList.toggle('errore', !!errore);
    stato.classList.toggle('in-corso', daSalvare && !errore);
  }
  function modificato() {
    daSalvare = true;
    segnaStato('Salvo…');
    clearTimeout(attesa);
    attesa = setTimeout(salva, 500);
  }
  function vuoto() { return !foglio.textContent.trim() && !titolo.value.trim(); }
  function daTenere() { return !vuoto() || A.schede(testo.id).length > 0; }

  function salva() {
    clearTimeout(attesa);
    if (!daSalvare) return true;
    var salvata = A.voce(testo.id);
    if (!salvata && !daTenere()) { daSalvare = false; segnaStato(''); return true; }
    /* lo stesso testo è stato cambiato in un'altra scheda: si tengono tutte e due le versioni */
    if (salvata && testo.modificato && salvata.modificato > testo.modificato) {
      var schede = A.schede(testo.id);
      testo = { id: A.nuovoId() };
      A.cambiaSchede(testo.id, schede);
      titolo.value = (titolo.value.trim() || 'Senza titolo') + ' (copia)';
      altezzaTitolo();
      avvisa('Questo testo era aperto anche in un’altra scheda. Ho salvato la tua versione come copia.');
    }
    testo.titolo = titolo.value.trim();
    testo.parole = parole();
    testo.modificato = Date.now();
    try {
      A.salva(testo, foglio.innerHTML);
      daSalvare = false;
      segnaStato('Salvato su questo dispositivo');
      document.dispatchEvent(new CustomEvent('scrittura:salvato'));
      return true;
    } catch (e) {
      segnaStato('Non riesco a salvare: scarica una copia', true);
      return false;
    }
  }

  /* ---------- conteggi ---------- */
  function testoVisibile() { return foglio.innerText || ''; }
  function parole() { return (testoVisibile().match(/[\p{L}\p{N}]+(?:-[\p{L}\p{N}]+)*/gu) || []).length; }
  function aggiornaConta() {
    var n = parole(), battute = testoVisibile().replace(/\n+/g, '').length;
    conta.textContent = plurale(n, 'parola', 'parole') + ' · ' + plurale(battute, 'battuta', 'battute') +
      (n >= 200 ? ' · ' + plurale(Math.round(n / 200), 'minuto', 'minuti') + ' di lettura' : '');
    document.dispatchEvent(new CustomEvent('scrittura:conta', { detail: n }));
    $('inviti').hidden = !vuoto();
    foglio.classList.toggle('vuoto', !foglio.textContent.trim() && !foglio.querySelector('li,h2,h3,blockquote'));
  }

  /* ---------- controllo del linguaggio ---------- */
  var ritardo;
  function controllaTraPoco() { clearTimeout(ritardo); ritardo = setTimeout(controlla, 350); }

  var BIBLIOGRAFIA = D.BIBLIOGRAFIA;
  /* il testo di ogni paragrafo, con la strada per tornare ai nodi.
     La bibliografia non si controlla; le citazioni solo se lo chiede chi chiama. */
  function paragrafi(conCitazioni) {
    var esce = [], ora = null, fuori = false;
    function chiudi() { if (ora && ora.t) esce.push(ora); ora = null; }
    (function visita(n) {
      for (var c = n.firstChild; c; c = c.nextSibling) {
        if (c.nodeType === 3) {
          if (!ora) ora = { t: '', nodi: [], titolo: /^H\d$/.test(n.tagName) || !!(n.closest && n.closest('h1,h2,h3')) };
          ora.nodi.push({ n: c, da: ora.t.length });
          ora.t += c.nodeValue;
        } else if (c.nodeType === 1) {
          if (c.tagName === 'BR') { if (ora) ora.t += '\n'; continue; }
          if (/^H\d$/.test(c.tagName)) fuori = BIBLIOGRAFIA.test(c.textContent.trim());
          if (fuori || (c.tagName === 'BLOCKQUOTE' && !conCitazioni)) { chiudi(); continue; }
          var blocco = /^(P|DIV|H\d|LI|UL|OL|BLOCKQUOTE)$/.test(c.tagName);
          if (blocco) chiudi();
          visita(c);
          if (blocco) chiudi();
        }
      }
    })(foglio);
    chiudi();
    return esce;
  }
  function intervallo(p, da, a) {
    var r = document.createRange();
    p.nodi.forEach(function (x) {
      var fine = x.da + x.n.nodeValue.length;
      if (da >= x.da && da < fine) r.setStart(x.n, da - x.da);
      if (a > x.da && a <= fine) r.setEnd(x.n, a - x.da);
    });
    return r;
  }

  /* qualche parola intera attorno alla segnalazione */
  function primaDi(t) { return t.length <= 32 ? t : '…' + t.slice(-32).replace(/^\S*\s/, ''); }
  function dopoDi(t) { return t.length <= 32 ? t : t.slice(0, 32).replace(/\s\S*$/, '') + '…'; }

  function controlla() {
    clearTimeout(ritardo);
    trovate = [];
    if (opzioni.controllo) {
      paragrafi().forEach(function (p) {
        I.analizza(p.t, { ignora: opzioni.ignora }).forEach(function (s) {
          s.range = intervallo(p, s.inizio, s.fine);
          s.contesto = [primaDi(p.t.slice(0, s.inizio)), dopoDi(p.t.slice(s.fine))];
          trovate.push(s);
        });
      });
    }
    scelta = -1;
    mostra();
    colora();
    document.dispatchEvent(new CustomEvent('scrittura:letto'));
  }

  /* gli altri strumenti possono colorare le loro frasi al posto delle segnalazioni */
  var altri = null;
  function colora() {
    if (!evidenzia) return;
    CSS.highlights.delete('segnala');
    CSS.highlights.delete('scelta');
    if (radice.classList.contains('concentra')) return;
    if (altri) {
      if (altri.tutte.length) CSS.highlights.set('segnala', new Highlight(...altri.tutte));
      if (altri.scelta) CSS.highlights.set('scelta', new Highlight(altri.scelta));
      return;
    }
    if (!trovate.length) return;
    var h = new Highlight();
    trovate.forEach(function (s, i) { if (i !== scelta) h.add(s.range); });
    CSS.highlights.set('segnala', h);
    if (trovate[scelta]) CSS.highlights.set('scelta', new Highlight(trovate[scelta].range));
  }

  function mostra() {
    lista.textContent = '';
    var ignorate = Object.keys(opzioni.ignora).length;
    $('ripristina').hidden = !ignorate || !opzioni.controllo;
    $('ripristina').textContent = 'Riattiva ' + plurale(ignorate, 'voce ignorata', 'voci ignorate');
    $('promemoria').hidden = !trovate.length;
    $('anello').textContent = trovate.length;
    $('anello').hidden = !trovate.length;
    $('tutto-conta').textContent = trovate.length;
    $('tutto-conta').hidden = !trovate.length;
    $('cassetto-conta').textContent = trovate.length;
    $('cassetto-conta').hidden = !trovate.length;
    if (!opzioni.controllo) { esito.textContent = 'Il controllo è spento.'; return; }
    if (!foglio.textContent.trim()) { esito.textContent = 'Scrivi qualcosa: le parole su cui riflettere compaiono qui.'; return; }
    if (!trovate.length) { esito.textContent = 'Nessuna segnalazione. L’elenco non conosce tutto: una rilettura tua, o di chi è coinvolto, vale di più.'; return; }
    esito.textContent = trovate.length === 1 ? 'Una parola su cui riflettere.' : trovate.length.toLocaleString('it-IT') + ' punti su cui riflettere.';
    trovate.forEach(function (s, i) { lista.appendChild(scheda(s, i)); });
  }

  function scheda(s, i) {
    var li = crea('li', 'segnalazione');
    var apri = crea('button', 'segnalazione-apri');
    apri.type = 'button';
    apri.setAttribute('aria-expanded', 'false');
    li.dataset.tema = s.tema;
    apri.appendChild(crea('span', 'segnalazione-tema', TEMI[s.tema]));
    var frase = crea('span', 'segnalazione-frase');
    frase.append(s.contesto[0], crea('mark', '', s.trovato), s.contesto[1]);
    apri.appendChild(frase);
    apri.addEventListener('click', function () { scegli(scelta === i ? -1 : i, true); });
    li.appendChild(apri);

    var corpo = crea('div', 'segnalazione-corpo');
    corpo.hidden = true;
    corpo.appendChild(crea('p', '', s.perche));
    if (s.prova.length) {
      corpo.appendChild(crea('p', 'segnalazione-prova', 'Tocca un’alternativa per usarla'));
      var gruppo = crea('div', 'alternative');
      s.prova.forEach(function (p) {
        var b = crea('button', '', p);
        b.type = 'button';
        b.addEventListener('click', function () { sostituisci(s, p); });
        gruppo.appendChild(b);
      });
      corpo.appendChild(gruppo);
    }
    s.note.forEach(function (n) { corpo.appendChild(crea('p', 'segnalazione-nota', n)); });
    var via = crea('button', 'segnalazione-via', 'Non segnalarlo più');
    via.type = 'button';
    via.addEventListener('click', function () {
      opzioni = A.opzioni(function (o) { o.ignora[s.id] = true; });
      controlla();
      esito.focus();
      avvisa('Non lo segnalerò più.', 'Annulla', function () {
        opzioni = A.opzioni(function (o) { delete o.ignora[s.id]; });
        controlla();
      });
    });
    corpo.appendChild(via);
    li.appendChild(corpo);
    return li;
  }

  /* daScheda: la scelta arriva dall'elenco, quindi si mostra il punto nel testo */
  function scegli(i, daScheda) {
    scelta = i;
    [].forEach.call(lista.children, function (li, k) {
      li.classList.toggle('aperta', k === i);
      li.firstChild.setAttribute('aria-expanded', k === i ? 'true' : 'false');
      li.lastChild.hidden = k !== i;
    });
    colora();
    if (i < 0) return;
    if (!daScheda) { lista.children[i].scrollIntoView({ block: 'nearest' }); return; }
    var r = trovate[i].range.getBoundingClientRect();
    if (!stretto.matches && (r.top < 180 || r.bottom > innerHeight - 60)) {
      window.scrollBy({ top: r.top - innerHeight / 2 });
    }
  }

  function sostituisci(s, nuovo) {
    mostraPannello(false);
    foglio.focus({ preventScroll: true });
    var sel = getSelection();
    /* il verbo subito dopo si accorda da solo, quando è sicuro */
    var fine = s.range.endContainer, verbo = fine.nodeType === 3 && I.accorda(s, nuovo, fine.data.slice(s.range.endOffset));
    if (verbo) { s.range.setEnd(fine, s.range.endOffset + verbo.via.length); nuovo += verbo.metti; }
    sel.removeAllRanges();
    sel.addRange(s.range);
    /* insertText lascia funzionare Annulla (Ctrl+Z) */
    if (!document.execCommand('insertText', false, nuovo)) {
      s.range.deleteContents();
      s.range.insertNode(document.createTextNode(nuovo));
      foglio.normalize();
    }
    cambiato();
    controlla();
    avvisa(verbo ? 'Fatto. Ora è «' + verbo.metti.trim() + '». Rileggi il resto della frase.' : 'Fatto. Rileggi la frase: verbi e aggettivi possono cambiare.', 'Annulla', function () {
      foglio.focus({ preventScroll: true });
      document.execCommand('undo');
    });
  }

  /* ---------- scrittura ---------- */
  function cambiato() { aggiornaConta(); modificato(); controllaTraPoco(); }

  try { document.execCommand('defaultParagraphSeparator', false, 'p'); document.execCommand('styleWithCSS', false, false); } catch (e) { /* non serve ovunque */ }

  foglio.addEventListener('focus', function () {
    if (!foglio.firstChild) {
      foglio.innerHTML = '<p><br></p>';
      getSelection().collapse(foglio.firstChild, 0);
    }
  });
  foglio.addEventListener('input', cambiato);
  titolo.addEventListener('input', function () {
    if (/\n/.test(titolo.value)) titolo.value = titolo.value.replace(/\s*\n\s*/g, ' ');
    altezzaTitolo();
    modificato();
    aggiornaConta();
  });
  /* un titolo lungo va a capo, invece di sparire */
  function altezzaTitolo() { titolo.style.height = 'auto'; titolo.style.height = titolo.scrollHeight + 'px'; }
  window.addEventListener('resize', altezzaTitolo);
  if (document.fonts) document.fonts.ready.then(altezzaTitolo);
  titolo.addEventListener('keydown', function (e) { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); foglio.focus(); } });

  foglio.addEventListener('paste', function (e) {
    var html = e.clipboardData.getData('text/html'), piano = e.clipboardData.getData('text/plain');
    if (!html && !piano) return;
    e.preventDefault();
    if (!html && !/\n/.test(piano)) { document.execCommand('insertText', false, piano); return; }
    var pulito = html ? D.pulisci(html) : D.daTesto(piano);
    /* un solo paragrafo si unisce alla riga in cui si incolla */
    var solo = pulito.match(/^<p>((?:(?!<\/p>)[\s\S])*)<\/p>$/);
    document.execCommand('insertHTML', false, solo ? solo[1] : pulito);
  });
  foglio.addEventListener('drop', function (e) { if (e.dataTransfer.files.length) e.preventDefault(); });

  foglio.addEventListener('click', function (e) {
    var i = -1;
    trovate.forEach(function (s, k) {
      [].forEach.call(s.range.getClientRects(), function (r) {
        if (e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom) i = k;
      });
    });
    if (i < 0 || altri) return;
    linguetta('parole');
    if (stretto.matches) mostraPannello(true);
    scegli(i, false);
  });

  /* ---------- pulsanti di formato ---------- */
  function blocco() {
    var n = getSelection().anchorNode;
    var esce = {};
    while (n && n !== foglio) {
      if (n.nodeType === 1) esce[n.tagName.toLowerCase()] = n;
      n = n.parentNode;
    }
    return n ? esce : {};
  }
  var AZIONI = {
    b: function () { document.execCommand('bold'); },
    i: function () { document.execCommand('italic'); },
    ul: function () { document.execCommand('insertUnorderedList'); },
    ol: function () { document.execCommand('insertOrderedList'); },
    h2: function (s) { document.execCommand('formatBlock', false, s.h2 ? 'P' : 'H2'); },
    h3: function (s) { document.execCommand('formatBlock', false, s.h3 ? 'P' : 'H3'); },
    blockquote: function (s) {
      if (!s.blockquote) { document.execCommand('formatBlock', false, 'BLOCKQUOTE'); return; }
      document.execCommand('formatBlock', false, 'P');
      if (blocco().blockquote) document.execCommand('outdent');
    }
  };
  var formati = [].slice.call(document.querySelectorAll('[data-formato]'));
  function aggiornaFormati() {
    var s = blocco();
    formati.forEach(function (b) {
      var f = b.dataset.formato, su = !!s[f];
      if (f === 'b' || f === 'i') {
        try { su = document.activeElement === foglio && document.queryCommandState(f === 'b' ? 'bold' : 'italic'); } catch (e) { su = false; }
      }
      b.setAttribute('aria-pressed', su ? 'true' : 'false');
    });
  }
  formati.forEach(function (b) {
    b.addEventListener('mousedown', function (e) { e.preventDefault(); }); /* la selezione resta dov'è */
    b.addEventListener('click', function () {
      if (document.activeElement !== foglio) foglio.focus();
      AZIONI[b.dataset.formato](blocco());
      aggiornaFormati();
      cambiato();
    });
  });
  document.addEventListener('selectionchange', aggiornaFormati);

  /* ---------- i miei testi ---------- */
  function apri(id) {
    var v = id && A.voce(id);
    testo = v ? { id: v.id, creato: v.creato, modificato: v.modificato } : { id: A.nuovoId(), creato: Date.now() };
    titolo.value = v ? v.titolo || '' : '';
    altezzaTitolo();
    /* si ripulisce anche ciò che arriva dalla memoria: può venire da un backup */
    foglio.innerHTML = v ? D.pulisci(A.contenuto(id)) : '';
    if (v) A.apri(id);
    daSalvare = false;
    segnaStato(v ? 'Salvato su questo dispositivo' : '');
    aggiornaConta();
    controlla();
    document.dispatchEvent(new CustomEvent('scrittura:aperto', { detail: v ? v.modificato : null }));
    if (avviato) arriva(); /* all'inizio ci pensa il passaggio dallo scaffale */
  }
  var avviato = false;
  function arriva() {
    if (movimento()) document.querySelector('.pagina').animate([{ opacity: 0, transform: 'translateY(14px)' }, { opacity: 1, transform: 'none' }], { duration: 620, easing: 'cubic-bezier(.25,.75,.25,1)' });
  }
  /* chi preferisce poco movimento, dal dispositivo o dalle impostazioni, non ne vede */
  function movimento() { return radice.dataset.animazioni !== 'no' && !matchMedia('(prefers-reduced-motion:reduce)').matches; }

  function disegnaTesti() {
    var d = A.leggi();
    elencoTesti.textContent = '';
    d.testi.sort(function (a, b) { return b.modificato - a.modificato; }).forEach(function (t, i) {
      var li = crea('li');
      li.style.setProperty('--i', i);
      var b = crea('button', 'testo-apri');
      b.type = 'button';
      if (testo && t.id === testo.id) b.setAttribute('aria-current', 'true');
      b.appendChild(crea('b', '', t.titolo || 'Senza titolo'));
      b.appendChild(crea('span', '', plurale(t.parole || 0, 'parola', 'parole') + ' · ' +
        new Date(t.modificato || Date.now()).toLocaleDateString('it-IT', { day: 'numeric', month: 'long', year: 'numeric' })));
      b.addEventListener('click', function () { if (!salva()) return; apri(t.id); finestra.close(); });
      var x = crea('button', 'testo-elimina', 'Elimina');
      x.type = 'button';
      x.setAttribute('aria-label', 'Elimina ' + (t.titolo || 'Senza titolo'));
      x.addEventListener('click', function () { elimina(t); });
      var azioni = crea('div', 'testo-azioni'), s = crea('button', 'testo-elimina', 'Sposta in ' + SPAZI[altro()].breve);
      s.type = 'button';
      s.setAttribute('aria-label', 'Sposta ' + (t.titolo || 'Senza titolo') + ' in ' + SPAZI[altro()].nome);
      s.addEventListener('click', function () { sposta(t); });
      azioni.append(s, x);
      li.append(b, azioni);
      elencoTesti.appendChild(li);
    });
    $('nessun-testo').hidden = d.testi.length > 0;
  }
  function sposta(t) {
    var qui = A.spazio, la = altro();
    if (testo.id === t.id && !salva()) return;
    try { A.sposta(t.id, la); } catch (e) { finestra.close(); avvisa('Non riesco a spostarlo.'); return; }
    if (testo.id === t.id) apri(null);
    disegnaTesti();
    finestra.close();
    avvisa('Ora è in ' + SPAZI[la].nome + '.', 'Annulla', function () {
      try { A.sposta(t.id, qui); } catch (e) { avvisa('Non riesco a riportarlo qui.'); return; }
      if (vuoto()) apri(t.id);
    });
  }
  function elimina(t) {
    var html = A.contenuto(t.id), aperto = testo.id === t.id, schede = A.schede(t.id);
    try { A.elimina(t.id); } catch (e) { finestra.close(); avvisa('Non riesco a eliminarlo.'); return; }
    A.cambiaSchede(t.id, []);
    if (aperto) apri(null);
    disegnaTesti();
    finestra.close();
    avvisa('Testo eliminato.', 'Annulla', function () {
      A.cambiaSchede(t.id, schede);
      try { A.salva(t, html); } catch (e) { avvisa('Non riesco a recuperarlo.'); return; }
      if (aperto && vuoto()) apri(t.id);
      else A.apri(testo.id);
    });
  }

  $('apri-testi').addEventListener('click', function () { salva(); window.ScritturaPassaggi.apri(finestra, this, disegnaTesti); });
  $('chiudi-testi').addEventListener('click', function () { window.ScritturaPassaggi.chiudi(finestra); });
  window.ScritturaPassaggi.segui(finestra);
  function nuovo() { if (!salva()) return; if (finestra.open) finestra.close(); apri(null); titolo.focus(); }
  $('nuovo').addEventListener('click', nuovo);
  $('nuovo-finestra').addEventListener('click', nuovo);

  /* ---------- scaricare e riprendere ---------- */
  function nomeFile(est) { return K.nomeFile(titolo.value, est); }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-scarica]');
    if (!b) return;
    $('scarica').open = false;
    if (vuoto()) { avvisa('Il foglio è ancora vuoto.'); return; }
    if (b.dataset.scarica === 'word') scarica(D.word(foglio, titolo.value.trim()), 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', nomeFile('.docx'));
    if (b.dataset.scarica === 'testo') scarica([D.semplice(foglio, titolo.value.trim())], 'text/plain;charset=utf-8', nomeFile('.txt'));
    if (b.dataset.scarica === 'stampa') window.print();
  });
  /* le tendine si chiudono toccando fuori o con Esc */
  [].forEach.call(document.querySelectorAll('.tendina'), function (t) {
    document.addEventListener('pointerdown', function (e) { if (!t.contains(e.target)) t.open = false; });
    t.addEventListener('keydown', function (e) { if (e.key === 'Escape' && t.open) { e.preventDefault(); t.open = false; t.firstElementChild.focus(); } });
  });

  /* ---------- colori ---------- */
  var COLORI = 'aldodadone.scrittura.colori';
  [].forEach.call(document.querySelectorAll('input[name="colori"]'), function (r) {
    r.checked = r.value === (document.documentElement.dataset.colori || 'malva');
    r.addEventListener('change', function () {
      document.documentElement.dataset.colori = r.value;
      try { localStorage.setItem(COLORI, r.value); } catch (e) { /* vale per questa visita */ }
    });
  });

  /* ---------- controllo: acceso, spento, voci ignorate ---------- */
  interruttore.checked = opzioni.controllo;
  interruttore.addEventListener('change', function () {
    opzioni = A.opzioni(function (o) { o.controllo = interruttore.checked; });
    controlla();
  });
  $('ripristina').addEventListener('click', function () {
    opzioni = A.opzioni(function (o) { o.ignora = {}; });
    controlla();
    esito.focus();
  });
  /* linguette del pannello: la prima, il linguaggio inclusivo, c'è in tutti e due gli spazi */
  var linguette = [].slice.call(document.querySelectorAll('[role="tab"]'));
  function linguetta(nome) {
    var prima = linguette.filter(function (l) { return l.getAttribute('aria-selected') === 'true'; })[0], dopo = $('l-' + nome);
    pannello.style.setProperty('--verso', linguette.indexOf(dopo) < linguette.indexOf(prima) ? -1 : 1);
    linguette.forEach(function (l) {
      var si = l.id === 'l-' + nome;
      l.setAttribute('aria-selected', si ? 'true' : 'false');
      l.tabIndex = si ? 0 : -1;
      if (si) l.parentNode.scrollTo({ left: l.offsetLeft - (l.parentNode.clientWidth - l.offsetWidth) / 2 });
      $(l.getAttribute('aria-controls')).hidden = !si;
    });
    segnaLinguetta();
    if (altri) { altri = null; colora(); }
    document.dispatchEvent(new CustomEvent('scrittura:linguetta', { detail: nome }));
  }
  /* il segno scivola sotto la linguetta scelta */
  function segnaLinguetta() {
    var l = linguette.filter(function (x) { return x.getAttribute('aria-selected') === 'true'; })[0], su = l.parentNode.style;
    su.setProperty('--segno-x', l.offsetLeft + 'px');
    su.setProperty('--segno-l', l.offsetWidth + 'px');
  }
  if (window.ResizeObserver) { var occhio = new ResizeObserver(segnaLinguetta); linguette.forEach(function (l) { occhio.observe(l); }); }
  linguette.forEach(function (l) {
    l.addEventListener('click', function () { linguetta(l.id.slice(2)); });
    l.addEventListener('keydown', function (e) {
      var passo = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      if (!passo) return;
      e.preventDefault();
      var qui = linguette.filter(function (x) { return !x.dataset.solo || x.dataset.solo === A.spazio; });
      var altra = qui[(qui.indexOf(l) + passo + qui.length) % qui.length];
      linguetta(altra.id.slice(2));
      altra.focus();
    });
  });

  /* su schermi stretti gli strumenti salgono dal basso, sopra il foglio */
  var stretto = window.matchMedia('(max-width:960px),(max-width:1400px) and (pointer:coarse)'); /* come in scrittura.css */
  function mostraPannello(si, fuoco) {
    if (pannello.classList.contains('aperto') === si) return;
    pannello.classList.toggle('aperto', si);
    if (si) { pannello.querySelector('.strumento:not([hidden]) .esito').focus({ preventScroll: true }); return; }
    if (fuoco) $('tutto-apri').focus({ preventScroll: true });
  }
  $('chiudi-pannello').addEventListener('click', function () { mostraPannello(false, true); });
  $('velo').addEventListener('click', function () { mostraPannello(false); });
  pannello.addEventListener('keydown', function (e) { if (e.key === 'Escape' && stretto.matches) { e.preventDefault(); mostraPannello(false, true); } });

  /* ---------- schermo intero ----------
     Dove il browser non lo permette (iPhone) il foglio occupa comunque tutta la pagina. */
  var bottoneIntero = $('concentra');
  function pieno() { return document.fullscreenElement || document.webkitFullscreenElement; }
  function concentra(si) {
    if (radice.classList.contains('concentra') === si) return;
    radice.classList.toggle('concentra', si);
    radice.classList.remove('scrivo');
    bottoneIntero.setAttribute('aria-pressed', si ? 'true' : 'false');
    bottoneIntero.lastElementChild.textContent = si ? 'Esci' : 'Schermo intero';
    bottoneIntero.title = si ? 'Esci dallo schermo intero' : 'Schermo intero';
    altezzaTitolo();
    colora();
    arriva();
    if (si) {
      var chiedi = radice.requestFullscreen || radice.webkitRequestFullscreen;
      if (chiedi) { var p = chiedi.call(radice); if (p) p.catch(function () { /* resta il foglio a tutta pagina */ }); }
      foglio.focus();
      seguiRiga();
    } else if (pieno()) {
      (document.exitFullscreen || document.webkitExitFullscreen).call(document);
    }
  }
  bottoneIntero.addEventListener('click', function () { concentra(!radice.classList.contains('concentra')); });
  ['fullscreenchange', 'webkitfullscreenchange'].forEach(function (e) {
    document.addEventListener(e, function () { if (!pieno()) concentra(false); });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !e.defaultPrevented && !document.querySelector('.tendina[open],dialog[open]')) concentra(false);
    if (e.key === 'Tab') radice.classList.remove('scrivo');
  });
  /* mentre si scrive i comandi svaniscono, e la riga resta a metà schermo */
  foglio.addEventListener('input', function () {
    if (!radice.classList.contains('concentra')) return;
    radice.classList.add('scrivo');
    seguiRiga();
  });
  ['pointermove', 'pointerdown'].forEach(function (e) {
    document.addEventListener(e, function () { radice.classList.remove('scrivo'); }, { passive: true });
  });
  function seguiRiga() {
    var sel = getSelection();
    if (!sel.rangeCount || !foglio.contains(sel.anchorNode)) return;
    var r = sel.getRangeAt(0).getClientRects()[0];
    if (!r) { var n = sel.anchorNode; r = (n.nodeType === 1 ? n : n.parentNode).getBoundingClientRect(); }
    var scarto = r.bottom - innerHeight * 0.55;
    if (Math.abs(scarto) > 24) window.scrollBy({ top: scarto, behavior: 'instant' });
  }

  /* ---------- suoni ---------- */
  var S = window.ScritturaSuoni, VOLUME = 'aldodadone.scrittura.volume';
  var RADIO = 'aldodadone.scrittura.radio';
  var volume = $('volume'), statoRadio = $('radio-stato'), radioScelta = null, inPausa = false, inProva = null;
  var bottoniSuono = [].slice.call(document.querySelectorAll('[data-suono]'));
  var suonoSuo = null;
  function segnaSuoni() {
    var accesi = [].filter.call($('blocco-suoni').querySelectorAll('[data-suono],[data-radio]'), function (b) { return b.getAttribute('aria-pressed') === 'true'; }), suona = accesi.length > 0;
    $('che-suona').textContent = accesi.map(function (b) { return (b.querySelector('b') || b).textContent.trim(); }).join(', ');
    $('suoni').classList.toggle('suona', suona);
    /* il suono del progetto non parte da solo: si accende da qui */
    var suo = bottoniSuono.filter(function (b) { return b.dataset.suono === suonoSuo; })[0];
    $('ferma-suoni').hidden = !suona && !suo;
    $('ferma-suoni').querySelector('b').textContent = suona ? 'Spegni l’audio' : 'Accendi l’audio';
    if (!suona && suo) $('che-suona').textContent = suo.textContent.trim();
    clearTimeout(riposo);
    if (suona && !suonava) ultimoTocco = Date.now();
    suonava = suona;
    if (suona) controllaRiposo();
  }

  /* se chi scrive si ferma a lungo, suoni e radio si spengono: nessuno li ascolta, e la radio continua a scaricare */
  var RIPOSO = 'aldodadone.scrittura.riposo', riposo, suonava = false, ultimoTocco = 0, spentiDaSoli = null;
  var sceltaRiposo = [].slice.call(document.querySelectorAll('input[name="riposo"]'));
  function minutiRiposo() { return +sceltaRiposo.filter(function (r) { return r.checked; })[0].value; }
  function controllaRiposo() {
    clearTimeout(riposo);
    if (!minutiRiposo()) return;
    var manca = ultimoTocco + minutiRiposo() * 60000 - Date.now();
    if (manca > 0) { riposo = setTimeout(controllaRiposo, manca); return; }
    var url = radioScelta, suoni = bottoniSuono.filter(function (b) { return b.getAttribute('aria-pressed') === 'true'; });
    ultimoTocco = Date.now(); /* la radio ci mette qualche secondo a sfumare */
    S.sfumaRadio();
    suoni.forEach(function (b) { suono(b, false); });
    spentiDaSoli = function () { if (url) { S.spegniRadio(); ascolta(url); } suoni.forEach(function (b) { suono(b, true); }); };
  }
  ['pointerdown', 'keydown', 'input', 'wheel'].forEach(function (che) {
    document.addEventListener(che, function () {
      ultimoTocco = Date.now();
      if (!spentiDaSoli) return;
      avvisa('Eri in pausa: ho spento l’audio.', 'Riaccendi', spentiDaSoli);
      spentiDaSoli = null;
    }, { passive: true, capture: true });
  });
  sceltaRiposo.forEach(function (r) {
    try { if (localStorage.getItem(RIPOSO) === r.value) r.checked = true; } catch (e) { /* resta mezz’ora */ }
    r.addEventListener('change', function () {
      try { localStorage.setItem(RIPOSO, r.value); } catch (e) { /* vale per questa visita */ }
      segnaSuoni();
    });
  });
  function suono(b, si) {
    try { S[si ? 'accendi' : 'spegni'](b.dataset.suono); } catch (e) { avvisa('Questo browser non riesce a creare i suoni.'); return; }
    b.setAttribute('aria-pressed', si ? 'true' : 'false');
    segnaSuoni();
  }
  bottoniSuono.forEach(function (b) {
    b.addEventListener('click', function () { suono(b, b.getAttribute('aria-pressed') !== 'true'); });
  });
  function soloSuono(nome) {
    S.spegniRadio();
    bottoniSuono.forEach(function (b) { var si = b.dataset.suono === nome; if (si !== (b.getAttribute('aria-pressed') === 'true')) suono(b, si); });
  }
  $('ferma-suoni').addEventListener('click', function () { soloSuono(suonava ? null : suonoSuo); });
  document.addEventListener('scrittura:aspetto', function (e) { suonoSuo = e.detail.suono; segnaSuoni(); });

  function ascolta(url) {
    if (radioScelta === url && !inPausa) { S.spegniRadio(); return; }
    S.accendiRadio(url);
    radioScelta = url;
    segnaRadio();
  }
  function segnaRadio() {
    [].forEach.call(document.querySelectorAll('[data-radio]'), function (b) { b.setAttribute('aria-pressed', b.dataset.radio === radioScelta && !inPausa ? 'true' : 'false'); });
    segnaSuoni();
  }
  $('blocco-suoni').addEventListener('click', function (e) {
    var b = e.target.closest('[data-radio]');
    if (b) { inProva = null; ascolta(b.dataset.radio); }
  });

  /* le radio aggiunte da chi scrive: [{ nome, url }] */
  var mie = [];
  try { mie = (JSON.parse(localStorage.getItem(RADIO)) || []).filter(function (r) { return r && /^https:\/\//i.test(r.url); }); } catch (e) { mie = []; }
  function cambiaMie(l) {
    mie = l;
    try { localStorage.setItem(RADIO, JSON.stringify(l)); } catch (e) { /* vale per questa visita */ }
    var dove = $('radio-mie');
    dove.textContent = '';
    mie.forEach(function (r) {
      var riga = crea('div', 'radio-mia'), b = crea('button', 'radio'), dentro = crea('span'), via = crea('button', 'radio-via', 'Togli');
      b.type = via.type = 'button';
      b.dataset.radio = r.url;
      dentro.append(crea('b', '', r.nome), crea('small', '', r.url.replace(/^https:\/\/([^\/:]+).*/i, '$1')));
      b.appendChild(dentro);
      via.setAttribute('aria-label', 'Togli ' + r.nome);
      via.addEventListener('click', function () {
        if (radioScelta === r.url) S.spegniRadio();
        cambiaMie(mie.filter(function (x) { return x.url !== r.url; }));
        $('aggiungi-radio').focus();
      });
      riga.append(b, via);
      dove.appendChild(riga);
    });
    segnaRadio();
  }
  function moduloRadio(si) {
    $('radio-tua').hidden = !si;
    $('aggiungi-radio').setAttribute('aria-expanded', si ? 'true' : 'false');
  }
  $('aggiungi-radio').addEventListener('click', function () {
    moduloRadio($('radio-tua').hidden);
    if (!$('radio-tua').hidden) $('radio-nome').focus();
  });
  $('radio-tua').addEventListener('submit', function (e) {
    e.preventDefault();
    var url = $('radio-url').value.trim();
    if (!/^https:\/\/[^\s\/]+/i.test(url)) { statoRadio.textContent = 'Serve un indirizzo che comincia con https://'; return; }
    if (/\.(pls|m3u8?|asx|xspf)(\?|$)/i.test(url) && !/;/.test(url)) { statoRadio.textContent = 'Questa è una playlist: serve l’indirizzo diretto dello streaming, che spesso finisce con .mp3 o /stream.'; return; }
    if (document.querySelector('[data-radio="' + CSS.escape(url) + '"]')) { statoRadio.textContent = 'Questa radio c’è già.'; return; }
    if (radioScelta === url) S.spegniRadio();
    ascolta(url);
    inProva = { nome: $('radio-nome').value.trim() || url.replace(/^https:\/\/([^\/:]+).*/i, '$1'), url: url };
  });

  S.suCambioRadio(function (stato) {
    if (stato === 'spenta' || stato === 'errore') radioScelta = null;
    inPausa = stato === 'pausa';
    var frase = { pausa: 'La radio è in pausa.', attesa: 'Mi collego alla radio…', accesa: 'La radio è accesa.', spenta: '', errore: 'Questa radio non risponde. Prova l’altra, o scegli un suono d’ambiente.' }[stato];
    /* una radio nuova si aggiunge solo se suona davvero */
    if (inProva && stato === 'accesa') {
      var nuova = inProva;
      inProva = null;
      cambiaMie(mie.concat(nuova));
      $('radio-tua').reset();
      moduloRadio(false);
      frase = 'Funziona: l’ho aggiunta alle tue radio.';
    } else if (inProva && stato === 'errore') {
      inProva = null;
      frase = 'Non parte, quindi non l’ho aggiunta. Controlla che sia l’indirizzo dello streaming, non quello del sito.';
    }
    statoRadio.textContent = frase;
    segnaRadio();
  });
  cambiaMie(mie);
  function cambiaVolume() { S.volume(volume.value / 100); volume.style.setProperty('--quanto', volume.value + '%'); }
  try { if (localStorage.getItem(VOLUME) !== null) volume.value = localStorage.getItem(VOLUME); } catch (e) { /* si parte dal volume medio */ }
  volume.addEventListener('input', function () {
    cambiaVolume();
    try { localStorage.setItem(VOLUME, volume.value); } catch (e) { /* vale per questa visita */ }
  });
  cambiaVolume();

  $('esempio').addEventListener('click', function () {
    titolo.value = spazio.esempio[0];
    altezzaTitolo();
    foglio.innerHTML = D.pulisci(spazio.esempio[1]);
    cambiato();
    controlla();
  });

  /* la radio e i suoni si fermano cambiando pagina: al ritorno si riaccendono con un tocco */
  var SUONAVA = 'aldodadone.scrittura.suonava';
  window.addEventListener('pagehide', function () {
    if (!suonava) return;
    try { sessionStorage.setItem(SUONAVA, JSON.stringify({ radio: radioScelta, suoni: bottoniSuono.filter(function (b) { return b.getAttribute('aria-pressed') === 'true'; }).map(function (b) { return b.dataset.suono; }) })); } catch (e) { /* si riaccende a mano */ }
  });
  window.addEventListener('pageshow', function (e) {
    var era = null;
    try { era = JSON.parse(sessionStorage.getItem(SUONAVA)); sessionStorage.removeItem(SUONAVA); } catch (x) { /* niente da riaccendere */ }
    if (!era || e.persisted && suonava) return;
    avvisa('L’audio si è fermato cambiando pagina.', 'Riaccendi', function () {
      if (era.radio) ascolta(era.radio);
      bottoniSuono.forEach(function (b) { if (era.suoni.indexOf(b.dataset.suono) >= 0) suono(b, true); });
    });
  });

  window.addEventListener('pagehide', salva);
  document.addEventListener('visibilitychange', function () { if (document.hidden) salva(); });
  window.addEventListener('beforeunload', function (e) { if (!salva()) e.preventDefault(); });

  /* prova subito se il browser permette di salvare */
  try { localStorage.setItem('aldodadone.scrittura.prova', '1'); localStorage.removeItem('aldodadone.scrittura.prova'); }
  catch (e) { avvisa('Questo browser non mi lascia salvare: prima di chiudere, scarica una copia.'); }

  /* quello che serve a studio.js e storie.js */
  window.ScritturaFoglio = {
    foglio: foglio, crea: crea, plurale: plurale, avvisa: avvisa, paragrafi: paragrafi, intervallo: intervallo,
    cambiato: cambiato, controlla: controlla, mostraPannello: mostraPannello, pannelloAperto: function () { return !stretto.matches || pannello.classList.contains('aperto'); }, linguetta: linguetta, stretto: stretto, modificato: modificato,
    testoId: function () { return testo.id; }, parole: parole, salva: salva, apri: apri, vuoto: vuoto, scarica: scarica, nomeFile: nomeFile, movimento: movimento,
    contenuto: function () { return { id: testo.id, titolo: titolo.value.trim(), html: foglio.innerHTML }; },
    /* tutto il testo in una volta: una versione ripresa */
    metti: function (t, html) { titolo.value = t; altezzaTitolo(); foglio.innerHTML = html; cambiato(); controlla(); salva(); },
    soloSuono: soloSuono,
    evidenzia: function (tutte, una) { altri = { tutte: tutte, scelta: una }; colora(); }
  };

  /* ---------- i due spazi ----------
     Si cambia restando sul foglio: ogni spazio riprende dal suo ultimo testo.
     Quello che ha data-solo si nasconde in scrittura.css. */
  var scelte = [].slice.call(document.querySelectorAll('input[name="ambiente"]'));
  function entra(nome) {
    A.entra(nome);
    spazio = SPAZI[nome];
    radice.dataset.spazio = nome;
    segnaSpazio();
    [].forEach.call(document.querySelectorAll('[data-dello-spazio]'), function (e) { e.textContent = spazio[e.dataset.delloSpazio]; });
    document.title = spazio.nome + ' · Semargine';
    foglio.dataset.invito = spazio.invito;
    $('apri-testi').title = spazio.testi;
    $('nuovo').title = spazio.nuovo;
    try { history.replaceState(history.state, '', '?spazio=' + nome); } catch (e) { /* l'indirizzo resta com'è */ }
    document.dispatchEvent(new CustomEvent('scrittura:spazio', { detail: nome }));

    var d = A.leggi(), ultimo = d.testi.filter(function (t) { return t.id === d.corrente; })[0];
    opzioni = d.opzioni;
    interruttore.checked = opzioni.controllo;
    linguetta('parole');
    apri(ultimo ? ultimo.id : null);
    if (d.smistati && d.testi.length) {
      avvisa('Ora ci sono due spazi. Se un testo è finito in quello sbagliato, lo sposti da «' + spazio.testi + '».', 'Vedi', function () { $('apri-testi').click(); });
      A.smistamentoVisto();
    }
  }
  function cambiaSpazio(nome) {
    if (nome === A.spazio) return;
    if (!salva()) { segnaSpazio(); $('finestra-impostazioni').close(); avvisa('Non riesco a salvare questo testo: scaricane una copia prima di cambiare spazio.'); return; }
    $('finestra-impostazioni').close();
    $('colori').open = false;
    mostraPannello(false);
    /* prende anche il posto di un «Annulla» che parlerebbe dell'altro spazio */
    avvisa('Ora sei in ' + SPAZI[nome].nome + '.');
    entra(nome);
    window.scrollTo(0, 0);
  }
  function segnaSpazio() { scelte.forEach(function (r) { r.checked = r.value === A.spazio; }); }
  scelte.forEach(function (r) { r.addEventListener('change', function () { cambiaSpazio(r.value); }); });
  /* dalla home si arriva con ?testo=… o con ?nuovo=1 */
  window.ScritturaFoglio.entra = function () {
    var chiesto = new URLSearchParams(location.search), v = A.voce(chiesto.get('testo'));
    if (v && v.spazio === A.spazio) A.apri(v.id);
    entra(A.spazio);
    aPunto();
    if (chiesto.get('nuovo')) { apri(null); if (!stretto.matches) titolo.focus(); }
    avviato = true;
  };

  /* ---------- il punto del foglio in cui si era, testo per testo ----------
     { testo: [paragrafo in cima allo schermo, pixel già passati] }, gli ultimi venti */
  var PUNTI = 'aldodadone.scrittura.punti', punto = null, attesaPunto;
  function leggiPunti() { try { return JSON.parse(localStorage.getItem(PUNTI)) || {}; } catch (e) { return {}; } }
  function segnaPunto() {
    if (radice.classList.contains('in-scena') || carta.style.position === 'fixed') return;
    var i = [].findIndex.call(foglio.children, function (e) { return e.getBoundingClientRect().bottom > 0; });
    punto = window.scrollY > 40 && i >= 0 ? [testo.id, i, Math.round(-foglio.children[i].getBoundingClientRect().top)] : [testo.id];
  }
  function salvaPunto() {
    if (!punto) return;
    var p = leggiPunti(), id = punto[0];
    delete p[id]; /* così l'ultimo finisce in fondo */
    if (punto.length > 1) p[id] = punto.slice(1);
    Object.keys(p).slice(0, -20).forEach(function (k) { delete p[k]; });
    try { localStorage.setItem(PUNTI, JSON.stringify(p)); } catch (e) { /* si riapre dall'inizio */ }
  }
  /* arrivando dalla copertina il foglio è tagliato all'altezza dello schermo:
     ci si sposta appena il passaggio finisce */
  function aPunto() {
    var p = leggiPunti()[testo.id];
    if (!p || !foglio.children[p[0]]) return;
    var id = testo.id;
    window.addEventListener('pageshow', function () {
      function vai() {
        var e = foglio.children[p[0]];
        if (testo.id !== id || !e || radice.classList.contains('in-scena')) return;
        window.scrollTo({ top: e.getBoundingClientRect().top + window.scrollY + p[1], behavior: 'instant' });
        if (movimento()) carta.animate([{ opacity: 0 }, { opacity: 1 }], 240);
      }
      /* al primo disegno si sa se c'è un passaggio in corso */
      requestAnimationFrame(function () {
        if (radice.dataset.passaggio !== 'pagina') return vai();
        new MutationObserver(function (m, o) { if (radice.dataset.passaggio !== 'pagina') { o.disconnect(); if (window.scrollY < 40) vai(); } })
          .observe(radice, { attributes: true, attributeFilter: ['data-passaggio'] });
      });
    }, { once: true });
  }
  window.addEventListener('scroll', function () { clearTimeout(attesaPunto); attesaPunto = setTimeout(segnaPunto, 150); }, { passive: true });
  window.addEventListener('pagehide', salvaPunto);
  document.addEventListener('visibilitychange', function () { if (document.hidden) salvaPunto(); });

  /* ---------- dal foglio allo scaffale e ritorno ---------- */
  var carta = document.querySelector('.carta');
  window.ScritturaPassaggi.pagina({
    parte: function (verso) {
      if (!/\/(index\.html)?([?#].*)?$/.test(verso)) return null;
      try { sessionStorage.setItem('aldodadone.scrittura.aperto', testo.id); } catch (e) { /* si torna al primo posto */ }
      var mini = document.querySelector('.fra-capitoli .mio .mini');
      if (mini) return { progetto: mini, titolo: null };
      /* se il foglio è lungo ne parte solo la parte che si vede, dov'è */
      var r = carta.getBoundingClientRect(), su = Math.max(r.top, 0);
      if (r.top < 0 || r.bottom > innerHeight) {
        carta.style.cssText = 'position:fixed;margin:0;box-sizing:border-box;overflow:hidden;top:' + su + 'px;left:' + r.left + 'px;width:' + r.width + 'px;height:' + (Math.min(r.bottom, innerHeight) - su) + 'px';
        carta.scrollTop = su - r.top;
      }
      return { progetto: carta, titolo: titolo.value ? titolo : null };
    },
    arriva: function (da) { return /\/(index\.html)?([?#].*)?$/.test(da) ? { progetto: carta, titolo: titolo.value ? titolo : null } : null; }
  });
  window.addEventListener('pageshow', function (e) { if (e.persisted) { var y = carta.scrollTop; carta.style.cssText = ''; carta.scrollTop = 0; if (y) window.scrollTo(0, y); } });
})();
