/* ==========================================================================
   Fonti in stile APA (settima edizione), con le parole italiane d'uso:
   «A cura di», «s.d.», «Consultato il».
   Qui si costruiscono solo i testi: la pagina è in studio.js.
   Una fonte: { id, tipo, autori: [{ cognome, nome }], curatori, anno, titolo, … }
   ========================================================================== */
(function () {
  'use strict';

  var LINK = { nome: 'link', etichetta: 'DOI o link', esempio: 'https://', tipo: 'url' };
  var DATA = { nome: 'data', etichetta: 'Giorno e mese, se ci sono', esempio: '12 marzo' };
  var EDIZIONE = { nome: 'edizione', etichetta: 'Edizione, se non è la prima', esempio: '2' };

  var TIPI = {
    libro: { nome: 'Libro', campi: [
      { nome: 'curatela', etichetta: 'È una raccolta a cura di queste persone', tipo: 'spunta' },
      { nome: 'titolo', etichetta: 'Titolo' }, { nome: 'editore', etichetta: 'Casa editrice' }, EDIZIONE, LINK] },
    capitolo: { nome: 'Capitolo di un libro', campi: [
      { nome: 'titolo', etichetta: 'Titolo del capitolo' }, { nome: 'curatori', etichetta: 'Chi ha curato il libro', tipo: 'persone' },
      { nome: 'opera', etichetta: 'Titolo del libro' }, { nome: 'pagine', etichetta: 'Pagine', esempio: '15-32' },
      { nome: 'editore', etichetta: 'Casa editrice' }, EDIZIONE, LINK] },
    articolo: { nome: 'Articolo di rivista', campi: [
      { nome: 'titolo', etichetta: 'Titolo dell’articolo' }, { nome: 'opera', etichetta: 'Nome della rivista' },
      { nome: 'volume', etichetta: 'Volume o annata', esempio: '12' }, { nome: 'numero', etichetta: 'Fascicolo', esempio: '3' },
      { nome: 'pagine', etichetta: 'Pagine', esempio: '15-32' }, LINK] },
    sito: { nome: 'Pagina web', campi: [
      DATA, { nome: 'titolo', etichetta: 'Titolo della pagina' }, { nome: 'opera', etichetta: 'Nome del sito' }, LINK,
      { nome: 'consultato', etichetta: 'Letta il (solo se la pagina cambia spesso)', esempio: '25 dicembre 2026' }] },
    documento: { nome: 'Rapporto o documento', campi: [
      { nome: 'titolo', etichetta: 'Titolo' }, { nome: 'numero', etichetta: 'Numero o sigla, se c’è', esempio: 'Rapporto n. 4' },
      { nome: 'editore', etichetta: 'Chi lo pubblica' }, LINK] },
    tesi: { nome: 'Tesi', campi: [
      { nome: 'titolo', etichetta: 'Titolo' },
      { nome: 'livello', etichetta: 'Tipo di tesi', scelte: ['Tesi di laurea', 'Tesi di laurea magistrale', 'Tesi di dottorato'] },
      { nome: 'editore', etichetta: 'Università' }, LINK] },
    video: { nome: 'Video', campi: [
      DATA, { nome: 'titolo', etichetta: 'Titolo' }, { nome: 'opera', etichetta: 'Dove si guarda', esempio: 'YouTube' }, LINK] }
  };

  function netto(s) { return String(s == null ? '' : s).replace(/\s+/g, ' ').trim(); }
  /* le parti di un'opera più grande (capitoli, articoli) hanno il titolo in tondo */
  function parte(f) { return f.tipo === 'capitolo' || f.tipo === 'articolo'; }
  function persone(l) {
    return (l || []).map(function (p) { return { cognome: netto(p.cognome), nome: netto(p.nome) }; })
      .filter(function (p) { return p.cognome || p.nome; })
      .map(function (p) { return p.cognome ? p : { cognome: p.nome, nome: '' }; });
  }

  /* «Maria Grazia» diventa «M. G.», «Jean-Paul» diventa «J.-P.» */
  function iniziali(nome) {
    return nome.replace(/\.(?=\S)/g, '. ').split(' ').filter(Boolean).map(function (n) {
      return n.split('-').filter(Boolean).map(function (x) { return Array.from(x)[0].toLocaleUpperCase('it') + '.'; }).join('-');
    }).join(' ');
  }
  function rovescio(p) { return p.nome ? p.cognome + ', ' + iniziali(p.nome) : p.cognome; }
  function diritto(p) { return p.nome ? iniziali(p.nome) + ' ' + p.cognome : p.cognome; }

  function elencoAutori(l) {
    var n = l.map(rovescio);
    if (n.length > 20) return n.slice(0, 19).join(', ') + ', … ' + n[n.length - 1];
    if (n.length < 2) return n.join('');
    return n.slice(0, -1).join(', ') + ', & ' + n[n.length - 1];
  }
  function elencoCuratori(l) {
    var n = l.map(diritto);
    if (n.length < 3) return n.join(' & ');
    return n.slice(0, -1).join(', ') + ', & ' + n[n.length - 1];
  }

  function punto(s) { return /[.!?…]$/.test(s) ? s : s + '.'; }
  function trattino(s) { return netto(s).replace(/^pp?\.\s*/i, '').replace(/(\d)\s*[-–—]\s*(?=\d)/g, '$1–'); }
  function conP(s) { s = trattino(s); return s && (/[–,;]| e /.test(s) ? 'pp. ' : 'p. ') + s; }
  function edizione(s) { s = netto(s); return /^\d+[ªa°]?$/.test(s) ? parseInt(s, 10) + 'ª ed.' : s; }
  function collegamento(s) {
    s = netto(s);
    var doi = s.match(/^(?:doi:?\s*|(?:https?:\/\/)?(?:dx\.)?doi\.org\/)?(10\.\d{4,9}\/\S+)$/i);
    return doi ? 'https://doi.org/' + doi[1] : s;
  }
  function anno(f) { return netto(f.anno) || 's.d.'; }

  function titoloBreve(f) {
    var t = netto(f.titolo).split(/[:.?!](?:\s|$)/)[0], p = t.split(' ');
    return p.length > 5 ? p.slice(0, 4).join(' ') : t;
  }

  /* due opere delle stesse persone nello stesso anno diventano 2020a e 2020b */
  function lettere(fonti) {
    var gruppi = {}, esce = {};
    fonti.forEach(function (f) {
      var a = persone(f.autori);
      if (!a.length) return;
      var k = (elencoAutori(a) + '|' + anno(f)).toLocaleLowerCase('it');
      (gruppi[k] = gruppi[k] || []).push(f);
    });
    Object.keys(gruppi).forEach(function (k) {
      if (gruppi[k].length < 2) return;
      gruppi[k].sort(function (x, y) { return netto(x.titolo).localeCompare(netto(y.titolo), 'it') || (x.id < y.id ? -1 : 1); })
        .forEach(function (f, i) { esce[f.id] = (netto(f.anno) ? '' : '-') + String.fromCharCode(97 + i % 26); });
    });
    return esce;
  }

  /* come si nomina la fonte nel testo: { chi, chiFrase, quando, corsivo } */
  function etichetta(f, lettera) {
    var a = persone(f.autori), quando = anno(f) + (lettera || '');
    if (!a.length) {
      var t = titoloBreve(f);
      if (parte(f)) t = '«' + t + '»';
      return { chi: t, chiFrase: t, quando: quando, corsivo: !parte(f) };
    }
    if (a.length > 2) return { chi: a[0].cognome + ' et al.', chiFrase: a[0].cognome + ' et al.', quando: quando };
    return { chi: a.map(function (p) { return p.cognome; }).join(' & '), chiFrase: a.map(function (p) { return p.cognome; }).join(' e '), quando: quando };
  }

  /* pezzi { t, i } delle due citazioni nel testo: fra parentesi, o dentro la frase */
  function citazione(e, pagine, nellaFrase) {
    var p = conP(pagine), coda = e.quando + (p ? ', ' + p : '');
    return nellaFrase
      ? [{ t: e.chiFrase, i: e.corsivo }, { t: ' (' + coda + ')' }]
      : [{ t: '(' }, { t: e.chi, i: e.corsivo }, { t: ', ' + coda + ')' }];
  }

  /* la voce di bibliografia, a pezzi { t, i } */
  function voce(f, lettera) {
    var a = persone(f.autori), pezzi = [];
    var v = {};
    ['titolo', 'opera', 'editore', 'volume', 'numero', 'livello', 'data', 'consultato'].forEach(function (k) { v[k] = netto(f[k]); });
    function s(t, i) { if (t) pezzi.push({ t: t, i: !!i }); }

    var quando = '(' + anno(f) + (lettera || '') + (v.data && netto(f.anno) ? ', ' + v.data : '') + ').';
    var chi = elencoAutori(a);
    var aggiunte = [];
    if (f.tipo === 'libro') aggiunte = [edizione(f.edizione)];
    if (f.tipo === 'documento') aggiunte = [v.numero];
    aggiunte = aggiunte.filter(Boolean);
    var quadre = f.tipo === 'tesi' ? [v.livello || 'Tesi', v.editore].filter(Boolean).join(', ') : f.tipo === 'video' ? 'Video' : '';

    function titolo() {
      var t = v.titolo || 'Senza titolo', dopo = (aggiunte.length ? ' (' + aggiunte.join(', ') + ')' : '') + (quadre ? ' [' + quadre + ']' : '');
      if (dopo) { s(t, true); s(dopo + '.'); } else s(punto(t), !parte(f));
    }
    if (chi) {
      s(f.tipo === 'libro' && f.curatela ? chi + ' (A cura di). ' : punto(chi) + ' ');
      s(quando + ' ');
      titolo();
    } else {
      titolo();
      s(' ' + quando);
    }

    if (f.tipo === 'capitolo' && v.opera) {
      var cura = persone(f.curatori);
      s(' In ' + (cura.length ? elencoCuratori(cura) + ' (A cura di), ' : ''));
      s(v.opera, true);
      var dentro = [edizione(f.edizione), conP(f.pagine)].filter(Boolean).join(', ');
      s((dentro ? ' (' + dentro + ')' : '') + '.');
    }
    if (f.tipo === 'articolo' && v.opera) {
      s(' ');
      s(v.opera + (v.volume ? ', ' + v.volume : ''), true);
      s((v.numero ? (v.volume ? '' : ', ') + '(' + v.numero + ')' : '') + (netto(f.pagine) ? ', ' + trattino(f.pagine) : '') + '.');
    }
    /* chi pubblica non si ripete se è già l'autore */
    var casa = f.tipo === 'sito' || f.tipo === 'video' ? v.opera : f.tipo === 'tesi' || f.tipo === 'articolo' ? '' : v.editore;
    if (casa && casa.toLocaleLowerCase('it') !== chi.toLocaleLowerCase('it')) s(' ' + punto(casa));
    var link = collegamento(f.link);
    if (link) s(' ' + (f.tipo === 'sito' && v.consultato ? 'Consultato il ' + v.consultato + ', da ' : '') + link);

    /* unisce i pezzi vicini con lo stesso stile */
    return pezzi.reduce(function (l, p) {
      var u = l[l.length - 1];
      if (u && u.i === p.i) u.t += p.t; else l.push({ t: p.t, i: p.i });
      return l;
    }, []);
  }

  function ordina(fonti) {
    function chiave(f) { return elencoAutori(persone(f.autori)) || netto(f.titolo); }
    return fonti.slice().sort(function (x, y) {
      return chiave(x).localeCompare(chiave(y), 'it', { sensitivity: 'base' }) ||
        netto(x.anno).localeCompare(netto(y.anno), 'it', { numeric: true }) ||
        netto(x.titolo).localeCompare(netto(y.titolo), 'it');
    });
  }

  /* dove il testo nomina ogni fonte: [{ id, inizio, fine, nellaFrase }]
     Le etichette lunghe passano per prime: «Bianchi & Rossi, 2020» non vale anche per «Rossi, 2020». */
  function cerca(testo, etichette) {
    var piano = testo.replace(/\u00a0/g, ' '), esce = [], modi = [];
    Object.keys(etichette).forEach(function (id) {
      var e = etichette[id];
      modi.push({ id: id, t: e.chi + ', ' + e.quando, frase: false }, { id: id, t: e.chiFrase + ' (' + e.quando, frase: true });
    });
    modi.sort(function (a, b) { return b.t.length - a.t.length; });
    modi.forEach(function (m) {
      for (var i = piano.indexOf(m.t); i >= 0; i = piano.indexOf(m.t, i + 1)) {
        var fine = i + m.t.length;
        if (/[\p{L}\p{N}]/u.test(piano[i - 1] || '') || /^(?:[\p{L}\p{N}]|-[a-z](?![\p{L}]))/u.test(piano.slice(fine, fine + 3))) continue;
        if (esce.some(function (x) { return i < x.fine && fine > x.inizio; })) continue;
        esce.push({ id: m.id, inizio: i, fine: fine, nellaFrase: m.frase });
      }
    });
    return esce.sort(function (a, b) { return a.inizio - b.inizio; });
  }

  function semplice(pezzi) { return pezzi.map(function (p) { return p.t; }).join(''); }

  window.ScritturaFonti = {
    TIPI: TIPI, persone: persone, lettere: lettere, etichetta: etichetta, citazione: citazione,
    voce: voce, ordina: ordina, cerca: cerca, semplice: semplice
  };
})();
