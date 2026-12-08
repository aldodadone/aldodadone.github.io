/* ==========================================================================
   OFFICINE ASVA · interfaccia del percorso
   Si occupa soltanto della pagina: legge e scrive lo stato nel dispositivo,
   disegna l'unità aperta, il tempo residuo e il portfolio.
   ========================================================================== */
(function () {
  'use strict';

  var M = window.Motore;
  if (!M) return;

  var CHIAVE = 'officine-asva-v1';
  var stato = leggi();
  var firma = '';
  var salvataggio = null;
  var lavori = {};            /* elaborati per numero di unità: {nome, dati} */
  var archivio = archivioLavori();

  /* ---- stato sul dispositivo -------------------------------------------- */

  function leggi() {
    try {
      var grezzo = window.localStorage.getItem(CHIAVE);
      if (grezzo) {
        var letto = JSON.parse(grezzo);
        if (letto && letto.versione === 1) return letto;
      }
    } catch (e) { /* modalità privata o dati illeggibili */ }
    return M.statoIniziale();
  }

  function scrivi() {
    window.clearTimeout(salvataggio);
    salvataggio = window.setTimeout(function () {
      try { window.localStorage.setItem(CHIAVE, JSON.stringify(stato)); } catch (e) { /* nulla da fare */ }
    }, 250);
  }

  function adesso() { return Date.now(); }

  /* ---- archivio degli elaborati: IndexedDB, con riserva in memoria -------- */

  function archivioLavori() {
    var connessione = null;
    var memoria = {};
    var chiesto = false;

    function apri() {
      if (chiesto) return Promise.resolve(connessione);
      chiesto = true;
      return new Promise(function (ok) {
        if (!window.indexedDB) return ok(null);
        var richiesta;
        try { richiesta = window.indexedDB.open('officine-asva-lavori', 1); } catch (e) { return ok(null); }
        richiesta.onupgradeneeded = function () { richiesta.result.createObjectStore('lavori'); };
        richiesta.onsuccess = function () { connessione = richiesta.result; ok(connessione); };
        richiesta.onerror = function () { ok(null); };
      });
    }

    function tutto() {
      return apri().then(function (db) {
        if (!db) return memoria;
        return new Promise(function (ok) {
          var letto = {};
          try {
            var cursore = db.transaction('lavori', 'readonly').objectStore('lavori').openCursor();
            cursore.onsuccess = function () {
              var riga = cursore.result;
              if (!riga) return ok(letto);
              letto[riga.key] = riga.value;
              riga.continue();
            };
            cursore.onerror = function () { ok(letto); };
          } catch (e) { ok(letto); }
        });
      }).catch(function () { return memoria; });
    }

    function salva(n, lista) {
      memoria[n] = lista;
      return apri().then(function (db) {
        if (!db) return false;
        return new Promise(function (ok) {
          try {
            var transazione = db.transaction('lavori', 'readwrite');
            transazione.objectStore('lavori').put(lista, String(n));
            transazione.oncomplete = function () { ok(true); };
            transazione.onerror = function () { ok(false); };
          } catch (e) { ok(false); }
        });
      }).catch(function () { return false; });
    }

    return { tutto: tutto, salva: salva };
  }

  /* riduce l'immagine prima di salvarla: 1400 px sul lato lungo, JPEG */
  function comprimi(file) {
    return new Promise(function (ok) {
      var lettore = new FileReader();
      lettore.onerror = function () { ok(null); };
      lettore.onload = function () {
        var immagine = new Image();
        immagine.onerror = function () { ok(null); };
        immagine.onload = function () {
          var lato = 1400;
          var scala = Math.min(1, lato / Math.max(immagine.width, immagine.height));
          var tela = document.createElement('canvas');
          tela.width = Math.max(1, Math.round(immagine.width * scala));
          tela.height = Math.max(1, Math.round(immagine.height * scala));
          var pennello = tela.getContext('2d');
          pennello.fillStyle = '#ffffff';
          pennello.fillRect(0, 0, tela.width, tela.height);
          pennello.drawImage(immagine, 0, 0, tela.width, tela.height);
          ok({ nome: file.name.replace(/\.[^.]+$/, ''), dati: tela.toDataURL('image/jpeg', 0.78) });
        };
        immagine.src = lettore.result;
      };
      lettore.readAsDataURL(file);
    });
  }

  function miniature(n) {
    var lista = lavori[n] || [];
    if (!lista.length) return '<p class="o-aiuto" style="margin:0">Nessun elaborato caricato.</p>';
    return lista.map(function (e, i) {
      var nome = e.nome || 'Elaborato ' + (i + 1);
      return '<figure class="o-elaborato">' +
        '<img src="' + e.dati + '" alt="Elaborato ' + (i + 1) + ' dell’unità ' + n + '">' +
        '<figcaption><span>' + esc(nome) + '</span>' +
          '<button type="button" class="o-elaborato__togli" data-togli="' + i + '" aria-label="Togli ' + esc(nome) + '">×</button>' +
        '</figcaption></figure>';
    }).join('');
  }

  function collegaElaborati(n) {
    var area = document.querySelector('[data-elaborati]');
    var campo = document.getElementById('file-lavori');
    var esito = document.querySelector('[data-esito-lavori]');
    if (!campo || !area) return;

    function ridisegna() { area.innerHTML = miniature(n); }
    ridisegna();

    campo.addEventListener('change', function () {
      var scelti = Array.prototype.slice.call(campo.files || []).filter(function (f) {
        return /^image\//.test(f.type);
      });
      if (!scelti.length) { campo.value = ''; return; }
      if (esito) esito.textContent = 'Carico le immagini…';
      Promise.all(scelti.map(comprimi)).then(function (risultati) {
        var buoni = risultati.filter(Boolean);
        var lista = (lavori[n] || []).slice();
        buoni.forEach(function (e) { if (lista.length < 8) lista.push(e); });
        lavori[n] = lista;
        archivio.salva(n, lista);
        ridisegna();
        campo.value = '';
        if (esito) {
          var messaggio = buoni.length ? 'Aggiunti ' + buoni.length + '.' : 'Nessuna immagine leggibile.';
          if (buoni.length < scelti.length) messaggio += ' Qualche file non era un’immagine ed è rimasto fuori.';
          if (lista.length >= 8) messaggio += ' Il limite è di otto elaborati per unità.';
          esito.textContent = messaggio;
        }
      });
    });

    area.addEventListener('click', function (e) {
      var bottone = e.target.closest ? e.target.closest('[data-togli]') : null;
      if (!bottone) return;
      var lista = (lavori[n] || []).slice();
      lista.splice(Number(bottone.getAttribute('data-togli')), 1);
      lavori[n] = lista;
      archivio.salva(n, lista);
      ridisegna();
      if (esito) esito.textContent = 'Elaborato tolto.';
    });
  }

  /* ---- utilità ---------------------------------------------------------- */

  function esc(valore) {
    return String(valore === null || valore === undefined ? '' : valore).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function tutti(sel, dove) {
    return Array.prototype.slice.call((dove || document).querySelectorAll(sel));
  }

  function scarica(nome, testo) {
    try {
      var blob = new Blob([testo], { type: 'text/markdown;charset=utf-8' });
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url;
      a.download = nome;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.setTimeout(function () { URL.revokeObjectURL(url); }, 3000);
    } catch (e) {
      var nuova = window.open('', '_blank');
      if (nuova) { nuova.document.write('<pre>' + esc(testo) + '</pre>'); }
    }
  }

  function segno(q) {
    return (q.chiuso ? 'fine' : '') + '|' + (q.corrente || '');
  }

  function contatore(parole) {
    return parole + ' parole su ' + M.PAROLE_MINIME;
  }

  function manca(parole, criteri) {
    var daVerificare = criteri.filter(function (v) { return !v; }).length;
    var pezzi = [];
    if (daVerificare > 0) {
      pezzi.push(daVerificare + (daVerificare === 1 ? ' criterio da verificare' : ' criteri da verificare'));
    }
    if (parole < M.PAROLE_MINIME) {
      pezzi.push((M.PAROLE_MINIME - parole) + ' parole mancanti');
    }
    if (!pezzi.length) return 'La verifica è completa: chiudendo l’unità viene generato il file.';
    return 'Per chiudere l’unità restano ' + pezzi.join(' e ') + '.';
  }

  /* ---- viste ------------------------------------------------------------ */

  function vistaNome() {
    return '<div class="o-lavoro">' +
      '<p class="o-occhiello">Prima di cominciare</p>' +
      '<h2>Il nome sul portfolio</h2>' +
      '<p class="o-aiuto" style="max-width:42em;font-size:16px">Il nome compare nei file di lavoro e nell’attestato. Resta su questo dispositivo e non viene inviato altrove: il percorso non prevede account.</p>' +
      '<div class="o-campo" style="max-width:420px"><label for="nome">Nome e cognome</label><input id="nome" name="nome" autocomplete="name" enterkeyhint="done"></div>' +
      '<p class="o-aiuto" data-errore hidden style="color:var(--terracotta-chiaro)">Scrivi almeno due caratteri.</p>' +
      '<div><button class="o-btn o-btn--pieno" id="avvia">Inizia la prima unità</button></div>' +
      '</div>';
  }

  function vistaUnita(n, u) {
    var d = M.UNITA[n - 1];
    var parole = M.contaParole(u.testo);
    var criteri = u.criteri;
    var tuttiVerificati = criteri.every(Boolean);
    var pronta = tuttiVerificati && parole >= M.PAROLE_MINIME;

    /* il modulo di studio sta prima della commessa: stessa unità, altro registro */
    var modulo = (window.Moduli && window.Moduli.blocco) ? window.Moduli.blocco(n) : '';

    var elencoCriteri = d.criteri.map(function (c, i) {
      return '<li><label class="o-criterio"><input type="checkbox" data-criterio="' + i + '"' + (criteri[i] ? ' checked' : '') + '>' +
        '<span class="o-criterio__testo">' + esc(c) + '</span></label></li>';
    }).join('');

    return '<div class="o-lavoro">' +
      navUnita(n) +
      '<div class="o-lavoro__testa">' +
        '<p class="o-occhiello">Unità ' + n + ' di ' + M.TOTALE + ' · percorso libero</p>' +
        '<h2>' + esc(d.titolo) + '</h2>' +
        '<p class="o-aiuto" style="font-size:16px">' + esc(d.sintesi) + '</p>' +
      '</div>' +
      modulo +
      '<div class="o-brief">' + String(d.brief).split(/\n{2,}/).map(function (blocco) {
        return '<p>' + esc(blocco).replace(/\n/g, '<br>') + '</p>';
      }).join('') +
        (d.serve ? '<p class="o-brief__serve"><span>Prerequisiti dall’unità precedente</span>' + esc(d.serve) + '</p>' : '') +
      '</div>' +
      materialiUnita(n) +
      '<div>' +
        '<h3 style="margin-bottom:8px">Elaborati grafici</h3>' +
        '<p class="o-aiuto" style="margin-bottom:12px">Carica fino a otto immagini degli elaborati. Finiscono nel portfolio e nel file dell’unità; restano su questo dispositivo.</p>' +
        '<div class="o-elaborati" data-elaborati></div>' +
        '<div class="o-riga" style="margin-top:14px;align-items:center">' +
          '<label class="o-btn o-btn--vuoto o-btn--piccolo">Aggiungi immagini' +
            '<input id="file-lavori" class="o-solo-lettori" type="file" accept="image/*" multiple>' +
          '</label>' +
          '<p class="o-aiuto" data-esito-lavori role="status" aria-live="polite" style="margin:0"></p>' +
        '</div>' +
      '</div>' +
      '<div>' +
        '<h3 style="margin-bottom:8px">Verifica dei criteri</h3>' +
        '<p class="o-aiuto" style="margin-bottom:12px">Segna un criterio soltanto se il lavoro lo soddisfa. I criteri non sono una graduatoria: sono condizioni.</p>' +
        (u.criteriNuovi && !tuttiVerificati
          ? '<p class="o-aiuto" style="margin:0 0 10px">Questa unità era aperta con meno criteri: le verifiche già fatte restano, i ' + u.criteriNuovi + ' nuovi sono in fondo all’elenco e vanno verificati anche loro per chiudere.</p>'
          : '') +
        '<ul class="o-criteri">' + elencoCriteri + '</ul>' +
      '</div>' +
      '<div>' +
        '<h3 style="margin-bottom:8px">Relazione di autovalutazione</h3>' +
        '<p class="o-aiuto" style="margin-bottom:12px">Descrivi le decisioni prese, le alternative scartate e il motivo per cui il risultato soddisfa i criteri. Minimo ' + M.PAROLE_MINIME + ' parole.</p>' +
        '<div class="o-campo"><label class="o-solo-lettori" for="relazione">Relazione di autovalutazione</label>' +
        '<textarea id="relazione" spellcheck="true" placeholder="Che cosa hai deciso, in che ordine, e perché.">' + esc(u.testo) + '</textarea></div>' +
        '<p class="o-contatore" data-parole>' + contatore(parole) + '</p>' +
      '</div>' +
      '<div class="o-riga" style="justify-content:space-between;align-items:flex-end;gap:16px">' +
        '<button class="o-btn o-btn--pieno" id="chiudi"' + (pronta ? '' : ' disabled') + '>Chiudi l’unità e genera il file</button>' +
        '<p class="o-aiuto" data-manca style="max-width:28em">' + manca(parole, criteri) + '</p>' +
      '</div>' +
      '</div>';
  }

  function navUnita(n) {
    var voci = M.UNITA.map(function (d, i) {
      var k = i + 1;
      var u = stato.unita && stato.unita[k];
      return '<li role="none"><button type="button" role="option" class="o-unita-scelta__voce' +
        (k === n ? ' is-scelta' : '') + '" data-vai="' + k + '" aria-selected="' + (k === n) + '">' +
        '<span class="o-unita-scelta__n">' + ('0' + k).slice(-2) + '</span>' +
        '<span class="o-unita-scelta__tit">' + esc(d.titolo) + '</span>' +
        (u && u.chiusa ? '<span class="o-unita-scelta__fatta" aria-label="chiusa">✓</span>' : '') +
        '</button></li>';
    }).join('');

    var d = M.UNITA[n - 1];

    /* una tendina sola, a ogni larghezza: un bottone che apre l’elenco delle
       unità. Non è un <select> nativo perché quello, dentro certe cornici,
       non si apre: così il menù è nostro e funziona ovunque. */
    return '<div class="o-unita-scelta" data-tendina>' +
      '<span class="o-unita-scelta__et">Unità ' + n + ' di ' + M.TOTALE + '</span>' +
      '<button type="button" class="o-unita-scelta__bottone" data-apri-tendina' +
        ' aria-expanded="false" aria-controls="unita-lista">' +
        '<span class="o-unita-scelta__val">' + ('0' + n).slice(-2) + ' · ' + esc(d.titolo) + '</span>' +
        '<span class="o-unita-scelta__freccia" aria-hidden="true"></span>' +
      '</button>' +
      '<ul class="o-unita-scelta__lista" id="unita-lista" role="listbox" aria-label="Scegli l’unità da aprire" hidden>' +
        voci +
      '</ul>' +
      '</div>';
  }

  function materialiUnita(n) {
    var d = M.UNITA[n - 1];
    var lista = d.materiali || [];
    if (!lista.length) return '';
    var voci = lista.map(function (m) {
      return '<li><a href="' + m.file + '" download>' +
        '<span class="o-materiali__tipo">' + esc(m.tipo) + '</span>' +
        '<span class="o-materiali__tit">' + esc(m.titolo) + '</span></a></li>';
    }).join('');
    return '<div class="o-materiali">' +
              '<h3 style="margin-bottom:8px">Allegati della commessa</h3>' +
      '<p class="o-aiuto" style="margin-bottom:12px">I file che accompagnano la richiesta. Vanno letti prima di cominciare: la consegna li dà per acquisiti.</p>' +
      '<ul class="o-materiali__elenco">' + voci + '</ul>' +
      (d.materialiZip
        ? '<p style="margin:14px 0 0"><a class="o-btn o-btn--vuoto o-btn--piccolo" href="' + d.materialiZip + '" download>Scarica tutti gli allegati (ZIP)</a></p>'
        : '') +
      '</div>';
  }

  function vistaChiusa(n, u) {
    var d = M.UNITA[n - 1];
    var verifica = M.criteriVerificati(u, n);
    return '<div class="o-lavoro">' +
      navUnita(n) +
      '<div class="o-lavoro__testa">' +
        '<p class="o-occhiello">Unità ' + n + ' di ' + M.TOTALE + ' · chiusa il ' + M.formattaData(u.chiusa) + '</p>' +
        '<h2>' + esc(d.titolo) + '</h2>' +
        '<p class="o-aiuto" style="font-size:16px">' + esc(d.sintesi) + '</p>' +
      '</div>' +
      '<div class="o-brief">' + String(d.brief).split(/\n{2,}/).map(function (blocco) {
        return '<p>' + esc(blocco).replace(/\n/g, '<br>') + '</p>';
      }).join('') +
        (d.serve ? '<p class="o-brief__serve"><span>Prerequisiti dall’unità precedente</span>' + esc(d.serve) + '</p>' : '') +
      '</div>' +
      materialiUnita(n) +
      '<div>' +
        '<h3 style="margin-bottom:8px">I criteri verificati</h3>' +
        '<ul class="o-portfolio__elenco">' + verifica.elenco.map(function (c) {
          return '<li>' + (c.fatto ? '✓ ' : '— ') + esc(c.testo) + '</li>';
        }).join('') + '</ul>' +
      '</div>' +
      '<div>' +
        '<h3 style="margin-bottom:8px">Autovalutazione</h3>' +
        '<p class="o-portfolio__testo">' + esc(String(u.testo || '').trim()) + '</p>' +
      '</div>' +
      '<div class="o-riga">' +
        '<button class="o-btn o-btn--vuoto" data-scarica="' + n + '">Scarica il file dell’unità ' + n + '</button>' +
      '</div>' +
      '</div>';
  }

  function collegaNav() {
    tutti('[data-vai]').forEach(function (bottone) {
      bottone.addEventListener('click', function () {
        stato.vista = Number(bottone.getAttribute('data-vai'));
        scrivi();
        renderPercorso();
      });
    });
  }

  /* la tendina delle unità: gli ascolti stanno sul documento, così valgono
     anche per il pannello ridisegnato dopo ogni scelta */
  function chiudiTendina() {
    tutti('[data-tendina]').forEach(function (t) {
      var b = t.querySelector('[data-apri-tendina]');
      var l = t.querySelector('.o-unita-scelta__lista');
      if (b) b.setAttribute('aria-expanded', 'false');
      if (l) l.hidden = true;
      t.classList.remove('is-aperto');
    });
  }

  function alternaTendina(bottone) {
    var tendina = bottone.closest('[data-tendina]');
    var lista = tendina.querySelector('.o-unita-scelta__lista');
    if (bottone.getAttribute('aria-expanded') === 'true') { chiudiTendina(); return; }
    chiudiTendina();
    bottone.setAttribute('aria-expanded', 'true');
    lista.hidden = false;
    tendina.classList.add('is-aperto');
    var scelta = lista.querySelector('.is-scelta');
    if (scelta) scelta.focus({ preventScroll: true });
  }

  function collegaTendina() {
    document.addEventListener('click', function (e) {
      var t = e.target;
      if (!t || !t.closest) return;
      var voce = t.closest('.o-unita-scelta__voce');
      if (voce) {
        var n = Number(voce.getAttribute('data-vai'));
        chiudiTendina();
        if (!n || n < 1 || n > M.TOTALE || n === Number(stato.vista)) return;
        stato.vista = n;
        scrivi();
        renderPercorso();
        return;
      }
      var bottone = t.closest('[data-apri-tendina]');
      if (bottone) { alternaTendina(bottone); return; }
      if (!t.closest('[data-tendina]')) chiudiTendina();
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') chiudiTendina();
      if (!e.target || !e.target.closest) return;
      var lista = e.target.closest('.o-unita-scelta__lista');
      if (!lista) return;
      if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
      var voci = tutti('.o-unita-scelta__voce', lista);
      var i = voci.indexOf(document.activeElement);
      if (i === -1) return;
      e.preventDefault();
      var p = e.key === 'ArrowDown' ? i + 1 : i - 1;
      if (p < 0) p = voci.length - 1;
      if (p >= voci.length) p = 0;
      voci[p].focus();
    });
  }

  function unitaScelta(q) {
    var scelta = Number(stato.vista);
    if (scelta >= 1 && scelta <= M.TOTALE) return scelta;
    return q.corrente || 1;
  }

  function vistaFine() {
    return '<div class="o-lavoro">' +
      '<p class="o-occhiello">Percorso concluso</p>' +
      '<h2>Le otto unità sono chiuse</h2>' +
      '<p class="o-aiuto" style="max-width:42em;font-size:16px">Il portfolio raccoglie i file delle otto unità nell’ordine del processo di lavoro. L’attestato riporta le date e un codice di riferimento.</p>' +
      '<div class="o-riga">' +
        '<a class="o-btn o-btn--pieno" href="portfolio.html">Apri il portfolio</a>' +
        '<button class="o-btn o-btn--vuoto" data-portfolio-md>Scarica il portfolio in Markdown</button>' +
      '</div>' +
      '</div>';
  }

  /* ---- disegno della pagina percorso ------------------------------------ */

  function barra(q) {
    var b = document.querySelector('[data-barra]');
    var t = document.querySelector('[data-avanzamento]');
    if (b) b.style.width = Math.round((q.completate / q.totale) * 100) + '%';
    if (t) {
      t.textContent = q.completate === 0
        ? 'Nessuna unità chiusa. Tutte le unità sono già aperte.'
        : q.completate + (q.completate === 1 ? ' unità chiusa' : ' unità chiuse') + ' su ' + q.totale + '.';
    }
  }

  function aggiornaRiepilogo() {
    var el = document.querySelector('[data-unita-chiuse]');
    if (!el) return;
    if (!stato.nome) {
      el.textContent = 'Nessun percorso su questo dispositivo.';
      return;
    }
    var q = M.quadro(stato, adesso());
    el.textContent = stato.nome + ' · ' + q.completate + (q.completate === 1 ? ' unità chiusa' : ' unità chiuse') + ' su ' + q.totale + '.';
  }

  function aggiornaStorico(q) {
    var sezione = document.getElementById('sezione-storico');
    var elenco = document.getElementById('storico');
    if (!sezione || !elenco) return;
    var chiuse = M.riepilogo(stato).filter(function (r) { return r.chiusa; });
    if (!chiuse.length) { sezione.hidden = true; elenco.innerHTML = ''; return; }
    sezione.hidden = false;
    elenco.innerHTML = chiuse.map(function (r) {
      return '<li><div><span class="o-storico__tit">Unità ' + r.n + ' · ' + esc(r.titolo) + '</span>' +
        '<span class="o-storico__meta">Chiusa il ' + M.formattaData(r.chiusa) + ' · ' + r.parole + ' parole</span></div>' +
        '<button class="o-btn o-btn--vuoto o-btn--piccolo" data-scarica="' + r.n + '">Scarica il file</button></li>';
    }).join('');
  }

  function renderPercorso() {
    var pannello = document.getElementById('pannello');
    if (!pannello) return;
    var q = M.quadro(stato, adesso());
    firma = segno(q);
    barra(q);

    if (!stato.nome) {
      pannello.innerHTML = vistaNome();
      collegaNome();
      aggiornaStorico(q);
      return;
    }

    if (q.chiuso) {
      pannello.innerHTML = vistaFine();
      aggiornaStorico(q);
      return;
    }

    var n = unitaScelta(q);
    var gia = stato.unita && stato.unita[n];
    if (gia && gia.chiusa) {
      pannello.innerHTML = vistaChiusa(n, gia);
      collegaNav();
      aggiornaStorico(q);
      return;
    }

    var u = M.apri(stato, n, adesso());
    scrivi();
    pannello.innerHTML = vistaUnita(n, u);
    if (window.Lettore && window.Lettore.monta) window.Lettore.monta(pannello);
    collegaUnita(n, u);
    collegaElaborati(n);
    collegaNav();
    aggiornaStorico(q);
  }

  function collegaNome() {
    var campo = document.getElementById('nome');
    var bottone = document.getElementById('avvia');
    var errore = document.querySelector('[data-errore]');
    if (!campo || !bottone) return;

    campo.focus();
    function conferma() {
      var valore = campo.value.trim();
      if (valore.length < 2) {
        if (errore) errore.hidden = false;
        campo.focus();
        return;
      }
      stato.nome = valore;
      stato.iniziato = adesso();
      scrivi();
      renderPercorso();
    }
    bottone.addEventListener('click', conferma);
    campo.addEventListener('keydown', function (e) { if (e.key === 'Enter') conferma(); });
  }

  function collegaUnita(n, u) {
    var area = document.getElementById('relazione');
    var bottone = document.getElementById('chiudi');
    var conta = document.querySelector('[data-parole]');
    var nota = document.querySelector('[data-manca]');
    var caselle = tutti('[data-criterio]');

    function aggiorna() {
      var parole = M.contaParole(area.value);
      var tuttiVerificati = u.criteri.every(Boolean);
      var pronta = tuttiVerificati && parole >= M.PAROLE_MINIME;
      if (conta) {
        conta.textContent = contatore(parole);
        conta.classList.toggle('o-contatore--ok', parole >= M.PAROLE_MINIME);
      }
      if (bottone) bottone.disabled = !pronta;
      if (nota) nota.textContent = manca(parole, u.criteri);
    }

    if (area) {
      area.addEventListener('input', function () {
        u.testo = area.value;
        u.parole = M.contaParole(area.value);
        scrivi();
        aggiorna();
      });
    }

    caselle.forEach(function (casella) {
      casella.addEventListener('change', function () {
        var i = Number(casella.getAttribute('data-criterio'));
        u.criteri[i] = casella.checked;
        scrivi();
        aggiorna();
      });
    });

    if (bottone) {
      bottone.addEventListener('click', function () {
        if (!M.puoChiudere(u)) return;
        M.chiudi(stato, n, adesso());
        stato.vista = Math.min(n + 1, M.TOTALE);
        scrivi();
        var file = M.componiFile(stato, n, lavori[n]);
        if (file) scarica(M.nomeFile(n), file);
        renderPercorso();
      });
    }
  }

  /* ---- importazione dei file .md --------------------------------------- */

  function bloccoImport() {
    return '<div class="o-lavoro" style="gap:14px">' +
      '<div>' +
        '<p class="o-occhiello">Importazione</p>' +
        '<h3 style="font-size:20px;margin-bottom:6px">Importare i file di lavoro</h3>' +
        '<p class="o-aiuto" style="max-width:46em">Se hai cambiato browser o cancellato i dati, carica qui i file .md scaricati alla chiusura delle unità: vengono ricostruiti lo stato e il portfolio. Le unità già presenti non vengono sovrascritte.</p>' +
      '</div>' +
      '<div class="o-riga">' +
        '<label class="o-btn o-btn--vuoto">Scegli i file .md' +
          '<input id="file-importa" class="o-solo-lettori" type="file" accept=".md,text/markdown,text/plain" multiple>' +
        '</label>' +
        '<p class="o-aiuto" data-esito role="status" aria-live="polite"></p>' +
      '</div>' +
      '</div>';
  }

  function leggiTutti(file) {
    return Promise.all(file.map(function (f) {
      if (typeof f.text === 'function') return f.text();
      return new Promise(function (ok, ko) {
        var lettore = new FileReader();
        lettore.onload = function () { ok(String(lettore.result)); };
        lettore.onerror = function () { ko(lettore.error); };
        lettore.readAsText(f);
      });
    })).catch(function () { return []; });
  }

  function salvaOra() {
    window.clearTimeout(salvataggio);
    try { window.localStorage.setItem(CHIAVE, JSON.stringify(stato)); } catch (e) { /* nulla da fare */ }
  }

  function messaggioImport(importate, presenti, scartati) {
    var pezzi = [];
    if (importate.length) {
      pezzi.push('Unità importate: ' + importate.join(', ') + '.');
    }
    if (presenti.length) {
      pezzi.push('Già presenti, lasciate com’erano: ' + presenti.join(', ') + '.');
    }
    if (scartati) {
      pezzi.push('File non riconosciuti: ' + scartati + '.');
    }
    if (!pezzi.length) pezzi.push('Nessun file da importare.');
    return pezzi.join(' ');
  }

  function collegaImport() {
    var campo = document.getElementById('file-importa');
    var esito = document.querySelector('[data-esito]');
    if (!campo) return;


    campo.addEventListener('change', function () {
      var scelti = Array.prototype.slice.call(campo.files || []);
      if (!scelti.length) return;

      leggiTutti(scelti).then(function (testi) {
        var importate = [];
        var presenti = [];
        var scartati = 0;
        var lavoriDaSalvare = [];

        testi.forEach(function (testo) {
          var res = M.importaTesto(stato, testo);
          if (res.esito === 'importato') importate.push(res.n);
          else if (res.esito === 'presente') presenti.push(res.n);
          else scartati++;
          if (res.elaborati && res.elaborati.length && !(lavori[res.n] || []).length) {
            lavori[res.n] = res.elaborati;
            lavoriDaSalvare.push(res.n);
          }
        });

        lavoriDaSalvare.forEach(function (n) { archivio.salva(n, lavori[n]); });

        salvaOra();
        importate.sort(function (a, b) { return a - b; });
        presenti.sort(function (a, b) { return a - b; });

        aggiornaRiepilogo();
        if (document.getElementById('pannello')) renderPercorso();
        if (document.getElementById('portfolio')) renderPortfolio();

        if (esito) esito.textContent = messaggioImport(importate, presenti, scartati);
        campo.value = '';
      });
    });
  }

  /* ---- portfolio -------------------------------------------------------- */

  function elaboratiHtml(n) {
    var lista = lavori[n] || [];
    if (!lista.length) return '';
    return '<div class="o-elaborati">' + lista.map(function (e, i) {
      return '<figure class="o-elaborato">' +
        '<img src="' + e.dati + '" alt="Elaborato ' + (i + 1) + ' dell’unità ' + n + ': ' + esc(e.nome || '') + '">' +
        '<figcaption>' + esc(e.nome || 'Elaborato ' + (i + 1)) + '</figcaption></figure>';
    }).join('') + '</div>';
  }

  function schedaPortfolio(r) {
    var criteri = r.criteri.map(function (c) {
      return '<li>' + (c.fatto ? '✓ ' : '· ') + esc(c.testo) + '</li>';
    }).join('');
    return '<article class="o-portfolio__unita">' +
      '<p class="o-occhiello">Unità ' + r.n + '</p>' +
      '<h3>' + esc(r.titolo) + '</h3>' +
      '<p class="o-aiuto">Aperta il ' + M.formattaData(r.avvio) + ' · chiusa il ' + M.formattaData(r.chiusa) + ' · ' + r.parole + ' parole</p>' +
      '<div class="o-portfolio__commessa">' +
        '<h4 style="margin:18px 0 6px">Commessa</h4>' +
        String(r.brief).split(/\n{2,}/).map(function (blocco) {
          return '<p>' + esc(blocco).replace(/\n/g, '<br>') + '</p>';
        }).join('') +
        elaboratiHtml(r.n) +
      '</div>' +
      '<h4 style="margin:18px 0 6px">Criteri verificati</h4>' +
      '<ul class="o-portfolio__elenco">' + criteri + '</ul>' +
      (r.criteriParziali
        ? '<p class="o-aiuto">Unità chiusa quando i criteri erano ' + r.criteri.length + ': i ' + (r.criteriAttuali - r.criteri.length) + ' aggiunti dopo non erano previsti e non sono verificati qui.</p>'
        : '') +
      '<h4 class="o-portfolio__autovalutazione" style="margin:18px 0 6px">Autovalutazione</h4>' +
      '<p class="o-portfolio__testo">' + esc(r.testo) + '</p>' +
      '<h4 style="margin:18px 0 6px">Nota metodologica</h4>' +
      '<p class="o-aiuto">' + esc(r.nota) + '</p>' +
      '</article>';
  }

  function renderPortfolio() {
    var box = document.getElementById('portfolio');
    if (!box) return;

    /* quando il portfolio è composto la copertina fa da apertura: la scheda
       introduttiva della pagina sparisce, per non ripetere lo stesso titolo */
    var testa = document.getElementById('testa-portfolio');
    if (testa) testa.hidden = !!(stato.nome && M.quadro(stato, adesso()).chiuso);

    if (!stato.nome) {
      box.innerHTML = '<div class="o-card o-card--piatto">' +
        '<p class="o-aiuto" style="font-size:16px;max-width:42em">Il percorso non è ancora iniziato su questo dispositivo. Il portfolio si compone quando le otto unità sono chiuse: si comincia dalla prima.</p>' +
        '<div class="o-azioni" style="margin-top:18px"><a class="o-btn o-btn--pieno" href="percorso.html">Inizia il percorso</a></div>' +
        '</div>';
      return;
    }

    var q = M.quadro(stato, adesso());
    if (!q.chiuso) {
      box.innerHTML = '<div class="o-card o-card--piatto">' +
        '<p class="o-aiuto" style="font-size:16px;max-width:42em">Il portfolio non è ancora disponibile: si compone soltanto quando tutte le unità sono chiuse. Al momento risultano concluse ' + q.completate + ' unità su ' + M.TOTALE + '.</p>' +
        '<div class="o-progresso" style="margin-top:16px"><span class="o-progresso__barra" style="width:' + Math.round((q.completate / q.totale) * 100) + '%"></span></div>' +
        '<div class="o-azioni" style="margin-top:18px"><a class="o-btn o-btn--vuoto" href="percorso.html">Torna al percorso</a></div>' +
        '</div>';
      return;
    }

    var date = M.datePercorso(stato);
    var codice = M.codiceAttestato(stato);
    var righe = M.riepilogo(stato);

    box.innerHTML = '<div class="o-portfolio">' +
      '<div class="o-copertina">' +
        '<span class="o-logotipo o-logotipo--piccolo"><span class="o-logotipo__riga">Officine</span><span class="o-logotipo__nome">Asva</span></span>' +
        '<p class="o-occhiello" style="margin-top:20px">Portfolio del percorso</p>' +
        '<h1>' + esc(stato.nome) + '</h1>' +
        '<p class="o-lead">Otto unità svolte dal ' + M.formattaData(date.inizio) + ' al ' + M.formattaData(date.fine) + '.</p>' +
      '</div>' +
      '<div class="o-attestato">' +
        '<div class="o-attestato__marca"><span class="o-logotipo o-logotipo--piccolo">' +
          '<span class="o-logotipo__riga">Officine</span><span class="o-logotipo__nome">Asva</span></span></div>' +
        '<div>' +
          '<h3 class="o-attestato__tit">Attestato di partecipazione</h3>' +
          '<p class="o-attestato__testo">' + esc(stato.nome) + ' ha completato le otto unità del percorso Officine Asva dal ' +
            M.formattaData(date.inizio) + ' al ' + M.formattaData(date.fine) + '. Codice di riferimento: ' + codice + '.</p>' +
          '<p class="o-aiuto">L’attestato documenta lo svolgimento del percorso e non certifica competenze professionali.</p>' +
        '</div>' +
      '</div>' +
      '<div class="o-riga o-noprint">' +
        '<button class="o-btn o-btn--pieno" id="stampa">Stampa o salva in PDF</button>' +
        '<button class="o-btn o-btn--vuoto" id="portfolio-md">Scarica in Markdown</button>' +
      '</div>' +
      righe.map(schedaPortfolio).join('') +
      '</div>';

    var stampa = document.getElementById('stampa');
    if (stampa) stampa.addEventListener('click', function () { window.print(); });
    var md = document.getElementById('portfolio-md');
    if (md) md.addEventListener('click', function () {
      var testo = M.componiPortfolio(stato, lavori);
      if (testo) scarica('officine-asva-portfolio.md', testo);
    });
  }

  /* ---- avvio ------------------------------------------------------------ */

  document.addEventListener('click', function (e) {
    var bersaglio = e.target.closest ? e.target.closest('[data-scarica]') : null;
    if (bersaglio) {
      var n = Number(bersaglio.getAttribute('data-scarica'));
      var file = M.componiFile(stato, n, lavori[n]);
      if (file) scarica(M.nomeFile(n), file);
      return;
    }
    var tutto = e.target.closest ? e.target.closest('[data-portfolio-md]') : null;
    if (tutto) {
      var testo = M.componiPortfolio(stato, lavori);
      if (testo) scarica('officine-asva-portfolio.md', testo);
    }
  });

  function ciclo() {
    window.setInterval(function () {
      var q = M.quadro(stato, adesso());
      if (segno(q) !== firma) renderPercorso();
    }, 15000);
  }

  function avvia() {
    var areaImport = document.getElementById('importa');
    if (areaImport) {
      areaImport.innerHTML = bloccoImport();
      collegaImport();
    }

    aggiornaRiepilogo();
    collegaTendina();

    if (document.getElementById('pannello')) {
      renderPercorso();
      ciclo();
    }
    if (document.getElementById('portfolio')) {
      renderPortfolio();
    }
  }

  archivio.tutto().then(function (letti) {
    lavori = letti || {};
    avvia();
  }).catch(function () { avvia(); });
})();
