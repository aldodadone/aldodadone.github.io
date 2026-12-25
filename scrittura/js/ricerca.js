/* ==========================================================================
   Ricerca delle fonti, solo quando chi scrive tocca «Cerca».
   Articoli, capitoli e tesi: Crossref. Libri: Open Library.
   Partono solo le parole cercate, mai il testo. Qui si interrogano gli archivi e
   si traducono le risposte nel formato di fonti.js: la pagina è in studio.js.
   ========================================================================== */
(function () {
  'use strict';
  var CROSSREF = 'https://api.crossref.org/works', LIBRI = 'https://openlibrary.org/search.json';
  var CAMPI_CROSSREF = 'DOI,title,subtitle,author,editor,issued,container-title,volume,issue,page,article-number,type,publisher';
  var CAMPI_LIBRI = 'key,title,subtitle,author_name,first_publish_year,editions,editions.title,editions.subtitle,editions.publisher,editions.publish_date';
  var ATTESA = 15000, QUANTI = 10, SOMIGLIA = 0.6;

  /* ---------- pulizia ---------- */
  function netto(s) {
    var d = new DOMParser().parseFromString(String(s == null ? '' : s).replace(/\s*\n\s*/g, ': '), 'text/html');
    return d.body.textContent.replace(/([:.?!]):(?=\s)/g, '$1').replace(/\s+/g, ' ').trim();
  }
  /* TUTTO MAIUSCOLO diventa una frase normale: i nomi propri li sistema chi scrive */
  function frase(s) {
    s = netto(s).replace(/([^.])\.$/, '$1');
    if (s.length < 9 || s !== s.toLocaleUpperCase('it')) return s;
    return s.toLocaleLowerCase('it').replace(/(^|[:.?!]\s+)(\P{L}*)(\p{L})/gu, function (_, a, b, c) { return a + b + c.toLocaleUpperCase('it'); });
  }
  function nomeProprio(s) {
    s = netto(s);
    if (s.length < 3 || s !== s.toLocaleUpperCase('it') || /\./.test(s)) return s;
    return s.toLocaleLowerCase('it').replace(/(^|[\s'’-])(\p{L})/gu, function (_, a, b) { return a + b.toLocaleUpperCase('it'); });
  }
  function intero(titolo, sotto) {
    titolo = frase(titolo);
    sotto = frase(sotto);
    return sotto && titolo.indexOf(sotto) < 0 ? titolo + (/[:.?!]$/.test(titolo) ? ' ' : ': ') + sotto : titolo;
  }
  function editore(s) { return netto(s).replace(/^publicado por\s+/i, '').replace(/[\s,;:]+$/, ''); }
  /* «Tullio De Mauro»: il cognome comincia dalla particella */
  function dividi(nome) {
    nome = netto(nome);
    var v = nome.split(/,\s*/);
    if (v.length === 2) return { cognome: nomeProprio(v[0]), nome: nomeProprio(v[1]) };
    var p = nome.split(' '), i = p.length - 1;
    while (i > 1 && /^(?:de|di|del|della|dell['’]|dalla|dal|da|dei|degli|lo|la|li|van|von|der|den|le|du|mac)$/i.test(p[i - 1])) i--;
    return { cognome: p.slice(i).join(' '), nome: p.slice(0, i).join(' ') };
  }
  function senzaDoppioni(l, chiave) {
    var visti = {};
    return l.filter(function (x) { var k = chiave(x); return visti[k] ? false : (visti[k] = true); });
  }

  /* ---------- Crossref ---------- */
  var TIPI = {
    'journal-article': 'articolo', book: 'libro', monograph: 'libro', 'edited-book': 'libro', 'reference-book': 'libro',
    'book-chapter': 'capitolo', 'book-section': 'capitolo', 'book-part': 'capitolo', 'reference-entry': 'capitolo', 'proceedings-article': 'capitolo',
    dissertation: 'tesi', report: 'documento', 'posted-content': 'documento', other: 'documento'
  };
  function persone(l) {
    return (l || []).map(function (p) { return p.family ? { cognome: nomeProprio(p.family), nome: nomeProprio(p.given) } : { cognome: netto(p.name || p.given), nome: '' }; })
      .filter(function (p) { return p.cognome; });
  }
  function daCrossref(x) {
    var tipo = TIPI[x.type], titoli = x.title || [], opere = x['container-title'] || [];
    if (!tipo || !titoli[0]) return null;
    var f = { tipo: tipo, autori: persone(x.author), titolo: intero(titoli[0], (x.subtitle || [])[0]), link: 'https://doi.org/' + x.DOI };
    var data = ((x.issued || {})['date-parts'] || [[]])[0][0];
    if (data) f.anno = String(data);
    if (tipo === 'articolo') {
      f.opera = netto(opere[0]);
      f.volume = netto(x.volume);
      f.numero = netto(x.issue);
      f.pagine = netto(x.page || x['article-number']);
    } else f.editore = editore(x.publisher);
    if (tipo === 'capitolo') {
      f.opera = frase(opere[opere.length - 1]); /* prima c'è la collana, poi il libro */
      f.curatori = persone(x.editor);
      f.pagine = netto(x.page);
    }
    if (tipo === 'libro' && !f.autori.length && x.editor) { f.autori = persone(x.editor); f.curatela = f.autori.length > 0; }
    if (tipo === 'tesi') f.livello = 'Tesi di dottorato';
    return f;
  }

  /* ---------- Open Library ---------- */
  function daLibri(x) {
    /* l'edizione che somiglia di più a ciò che si è cercato, di solito quella italiana */
    var e = ((x.editions || {}).docs || [])[0] || {}, anno = /\b(1[5-9]|20)\d\d\b/.exec((e.publish_date || [])[0] || '');
    var f = {
      tipo: 'libro', titolo: intero(e.title || x.title, e.title ? e.subtitle : x.subtitle), editore: editore((e.publisher || [])[0]),
      autori: senzaDoppioni((x.author_name || []).map(dividi), function (p) { return (p.nome + ' ' + p.cognome).toLowerCase(); })
    };
    f.anno = anno ? anno[0] : e.title || !x.first_publish_year ? '' : String(x.first_publish_year);
    return f.titolo ? f : null;
  }

  /* ---------- richieste ---------- */
  function chiedi(indirizzo, dati, segnale) {
    return fetch(indirizzo + '?' + new URLSearchParams(dati), { signal: segnale, referrerPolicy: 'no-referrer', credentials: 'omit' }).then(function (r) {
      if (!r.ok) throw new Error(r.status);
      return r.json();
    });
  }
  /* Crossref accetta una richiesta al secondo: si aspetta il proprio turno, e si riprova una volta */
  var ultima = 0;
  function pausa(ms, segnale) {
    return new Promise(function (si, no) {
      setTimeout(function () { if (segnale.aborted) no(new Error('interrotta')); else si(); }, ms);
    });
  }
  function articoli(dati, segnale) {
    function manda() {
      var attesa = Math.max(0, ultima + 1200 - Date.now());
      ultima = Date.now() + attesa;
      return pausa(attesa, segnale).then(function () { return chiedi(CROSSREF, Object.assign({ select: CAMPI_CROSSREF }, dati), segnale); });
    }
    return manda().catch(function (e) { if (segnale.aborted) throw e; return manda(); }).then(function (d) { return d.message.items.map(daCrossref).filter(Boolean); });
  }
  function libri(q, segnale) {
    return chiedi(LIBRI, { q: q, lang: 'it', limit: QUANTI, fields: CAMPI_LIBRI }, segnale).then(function (d) { return d.docs.map(daLibri).filter(Boolean); });
  }

  /* ---------- che cosa somiglia davvero a ciò che si è cercato ---------- */
  var VUOTE = ' il lo la gli le un una uno di del dello della dei degli delle da dal dalla in nel nella con su sul sulla per tra fra che non al alla ai alle and the of for or not et de la el ';
  function parole(s) {
    return (s.toLocaleLowerCase('it').normalize('NFD').replace(/\p{M}/gu, '').match(/[\p{L}\p{N}]+/gu) || [])
      .filter(function (p) { return p.length > 1 && VUOTE.indexOf(' ' + p + ' ') < 0; });
  }
  function nomi(l) { return (l || []).map(function (p) { return p.nome + ' ' + p.cognome; }).join(' '); }
  function punteggio(f, cercate) {
    var ha = parole([f.titolo, nomi(f.autori), nomi(f.curatori), f.opera, f.editore, f.anno].join(' ')), t = parole(f.titolo);
    function quante(dove) { return cercate.filter(function (p) { return dove.some(function (x) { return x === p || (p.length > 3 && x.indexOf(p) === 0); }); }).length / cercate.length; }
    var n = quante(ha);
    if (n < SOMIGLIA) return 0;
    /* a parità, prima il titolo che dice solo quello che si è cercato */
    var corto = parole(f.titolo.split(/[:.?!]\s/)[0]), solo = corto.filter(function (x) { return cercate.indexOf(x) >= 0; }).length / (corto.length || 1);
    return n + quante(t) / 10 + solo * 0.3 + (f.autori.length ? 0.05 : 0);
  }

  function leggiDoi(s) {
    var m = /\b10\.\d{4,9}\/[^\s"<>]+/.exec(s);
    if (!m) return '';
    m = m[0];
    try { m = decodeURIComponent(m); } catch (e) { /* resta com'è */ }
    return m.replace(/[.,;:]+$/, '');
  }
  function leggiIsbn(s) {
    s = s.replace(/^\s*isbn(?:-1[03])?\s*:?/i, '').replace(/[\s‐-―-]/g, '').toUpperCase();
    return /^(?:\d{13}|\d{9}[\dX])$/.test(s) ? s : '';
  }
  function isbnGiusto(s) {
    var n = s.split('').map(function (c) { return c === 'X' ? 10 : +c; });
    return n.reduce(function (t, c, i) { return t + c * (n.length === 13 ? (i % 2 ? 3 : 1) : 10 - i); }, 0) % (n.length === 13 ? 10 : 11) === 0;
  }

  /* Promessa di { modo: 'doi' | 'isbn' | 'parole', codice, fonti, guasti }.
     guasti: gli archivi che non hanno risposto. Fallisce solo se non risponde nessuno. */
  function cerca(testo, controllo) {
    var doi = leggiDoi(testo), isbn = doi ? '' : leggiIsbn(testo), segnale = controllo.signal, guasti = [];
    if (isbn && !isbnGiusto(isbn)) return Promise.resolve({ modo: 'isbn', codice: isbn, sbagliato: true, fonti: [], guasti: guasti });
    var orologio = setTimeout(function () { controllo.abort(); }, ATTESA);
    function prova(nome, p) { return p.catch(function (e) { guasti.push(nome); if (guasti.length > 1) throw e; return []; }); }
    var lavoro;
    if (doi) {
      /* come filtro, e non nell'indirizzo: così un codice che non c'è dà un elenco vuoto, non un errore */
      lavoro = articoli({ filter: 'doi:' + doi }, segnale).then(function (l) { return { modo: 'doi', codice: doi, fonti: l.slice(0, 1), guasti: guasti }; });
    } else if (isbn) {
      lavoro = prova('Open Library', libri('isbn:' + isbn, segnale)).then(function (l) {
        return l.length ? l : prova('Crossref', articoli({ filter: 'isbn:' + isbn, rows: 20 }, segnale)).then(function (a) { return a.filter(function (f) { return f.tipo === 'libro'; }).slice(0, 1); });
      }).then(function (l) { return { modo: 'isbn', codice: isbn, fonti: l.slice(0, 3), guasti: guasti }; });
    } else {
      var cercate = parole(testo).slice(0, 12);
      var q = cercate.join(' ');
      if (!cercate.length) { clearTimeout(orologio); return Promise.resolve({ modo: 'parole', fonti: [], guasti: guasti }); }
      lavoro = Promise.all([
        prova('Open Library', libri(q, segnale).then(function (l) {
          /* basta una parola di troppo per non trovare nulla: si riprova con meno rigore */
          return l.length || cercate.length < 2 ? l : libri(cercate.join(' OR '), segnale);
        })),
        prova('Crossref', articoli({ 'query.bibliographic': testo, rows: 20 }, segnale))
      ]).then(function (l) {
        var tutte = l[0].concat(l[1]).map(function (f, i) { return { f: f, p: punteggio(f, cercate), i: i }; }).filter(function (x) { return x.p; });
        tutte.sort(function (a, b) { return b.p - a.p || a.i - b.i; });
        var fonti = senzaDoppioni(tutte.map(function (x) { return x.f; }), function (f) { return parole(f.titolo).join(' ') + '|' + (f.anno || '') + '|' + f.tipo; });
        return { modo: 'parole', fonti: fonti.slice(0, QUANTI), guasti: guasti };
      });
    }
    return lavoro.finally(function () { clearTimeout(orologio); });
  }

  window.ScritturaRicerca = { cerca: cerca };
})();
