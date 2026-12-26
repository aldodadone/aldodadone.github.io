/* ==========================================================================
   Il testo come dato: pulizia dell'HTML, testo semplice, file Word
   Il file .docx è scritto da qui, senza librerie esterne.
   ========================================================================== */
(function () {
  'use strict';

  var BLOCCHI = { P: 'p', DIV: 'p', H1: 'h2', H2: 'h2', H3: 'h3', H4: 'h3', H5: 'h3', H6: 'h3', BLOCKQUOTE: 'blockquote', LI: 'li' };
  var SALTA = { SCRIPT: 1, STYLE: 1, TEMPLATE: 1, HEAD: 1, TITLE: 1, META: 1, LINK: 1, SVG: 1, IFRAME: 1, OBJECT: 1 };

  /* sotto questi titoli c'è la bibliografia */
  var BIBLIOGRAFIA = /^(?:bibliografia|riferimenti bibliografici)$/i;

  /* Riduce qualunque HTML a una lista piatta di blocchi:
     { tipo: 'p'|'h2'|'h3'|'blockquote'|'ul'|'ol', pezzi: [{ t, b, i }], lista } */
  function blocchi(radice) {
    var esce = [];
    var corrente = null;
    var liste = 0;

    function apri(tipo, lista, finita) {
      corrente = { tipo: tipo, lista: lista || 0, pezzi: [], finita: finita };
      esce.push(corrente);
    }
    function scrivi(t, stile) {
      if (!corrente) {
        if (!t.trim()) return;
        apri(stile.tipo, stile.lista, stile.finita);
      }
      var u = corrente.pezzi[corrente.pezzi.length - 1];
      if (u && u.b === stile.b && u.i === stile.i) u.t += t;
      else corrente.pezzi.push({ t: t, b: stile.b, i: stile.i });
    }
    function figli(nodo, stile) {
      for (var n = nodo.firstChild; n; n = n.nextSibling) visita(n, stile);
    }
    function visita(n, stile) {
      if (n.nodeType === 3) { scrivi(n.nodeValue.replace(/[\t\n\r ]+/g, ' '), stile); return; }
      if (n.nodeType !== 1) return;
      var nome = n.tagName.toUpperCase();
      if (SALTA[nome]) return;
      if (nome === 'BR') { scrivi('\n', stile); return; }

      var s = { tipo: stile.tipo, lista: stile.lista, b: stile.b, i: stile.i };
      if (nome === 'B' || nome === 'STRONG') s.b = true;
      if (nome === 'I' || nome === 'EM' || nome === 'CITE') s.i = true;
      var css = n.style || {};
      if (css.fontWeight) s.b = css.fontWeight === 'bold' || parseInt(css.fontWeight, 10) >= 600;
      if (css.fontStyle) s.i = css.fontStyle === 'italic';

      if (nome === 'UL' || nome === 'OL') {
        s.tipo = nome.toLowerCase();
        s.lista = ++liste;
        corrente = null;
        figli(n, s);
        corrente = null;
        return;
      }
      if (nome === 'TR') { corrente = null; figli(n, s); corrente = null; return; }
      if (nome === 'TD' || nome === 'TH') { figli(n, s); scrivi(' ', s); return; }
      if (BLOCCHI[nome]) {
        var dentroLista = stile.tipo === 'ul' || stile.tipo === 'ol';
        var dentroCitazione = stile.tipo === 'blockquote';
        if (nome === 'LI') { corrente = null; s.tipo = dentroLista ? stile.tipo : 'ul'; }
        else if (dentroLista) { figli(n, s); return; }
        else { corrente = null; s.tipo = dentroCitazione ? 'blockquote' : BLOCCHI[nome]; }
        /* i titoli sono già in grassetto da soli */
        if (s.tipo === 'h2' || s.tipo === 'h3') s.b = false;
        s.finita = s.tipo === 'h2' && n.getAttribute('data-stato') === '2'; /* vedi slancio.js */
        figli(n, s);
        corrente = null;
        return;
      }
      figli(n, s);
    }

    figli(radice, { tipo: 'p', lista: 0, b: false, i: false });
    return esce.map(function (b) {
      if (b.pezzi.length) {
        b.pezzi[0].t = b.pezzi[0].t.replace(/^ +/, '');
        var u = b.pezzi[b.pezzi.length - 1];
        u.t = u.t.replace(/[ \n]+$/, '');
      }
      b.pezzi = b.pezzi.filter(function (p) { return p.t; });
      return b;
    }).filter(function (b) { return b.pezzi.length; });
  }

  function xml(s) {
    return s.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\ufffe\uffff]/g, '')
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  /* HTML scritto da noi, con i soli tag ammessi: niente di quello che arriva passa così com'è */
  function pulisci(html) {
    var doc = new DOMParser().parseFromString(html, 'text/html');
    var esce = '';
    var lista = null;
    blocchi(doc.body).forEach(function (b) {
      var dentro = b.pezzi.map(function (p) {
        var t = xml(p.t).replace(/\n/g, '<br>');
        if (p.i) t = '<i>' + t + '</i>';
        if (p.b) t = '<b>' + t + '</b>';
        return t;
      }).join('');
      var inLista = b.tipo === 'ul' || b.tipo === 'ol';
      if (lista && (!inLista || lista.id !== b.lista)) { esce += '</' + lista.tipo + '>'; lista = null; }
      if (inLista) {
        if (!lista) { lista = { tipo: b.tipo, id: b.lista }; esce += '<' + b.tipo + '>'; }
        esce += '<li>' + dentro + '</li>';
      } else {
        esce += '<' + b.tipo + (b.finita ? ' data-stato="2"' : '') + '>' + dentro + '</' + b.tipo + '>';
      }
    });
    if (lista) esce += '</' + lista.tipo + '>';
    return esce;
  }

  function daTesto(testo) {
    return testo.replace(/\r\n?/g, '\n').split(/\n+/).filter(function (r) { return r.trim(); })
      .map(function (r) { return '<p>' + xml(r) + '</p>'; }).join('');
  }

  function semplice(radice, titolo) {
    var n = 0, lista = 0;
    var righe = blocchi(radice).map(function (b) {
      var t = b.pezzi.map(function (p) { return p.t; }).join('');
      if (b.lista !== lista) { lista = b.lista; n = 0; }
      if (b.tipo === 'ul') return '- ' + t;
      if (b.tipo === 'ol') return (++n) + '. ' + t;
      if (b.tipo === 'blockquote') return '«' + t.replace(/^«|»$/g, '') + '»';
      return t;
    });
    return (titolo ? titolo + '\n\n' : '') + righe.join('\n\n') + '\n';
  }

  /* ---------- zip senza compressione ---------- */
  var TABELLA = (function () {
    var t = [];
    for (var n = 0; n < 256; n++) {
      var c = n;
      for (var k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1;
      t[n] = c >>> 0;
    }
    return t;
  })();
  function crc(dati) {
    var c = 0xFFFFFFFF;
    for (var i = 0; i < dati.length; i++) c = TABELLA[(c ^ dati[i]) & 255] ^ (c >>> 8);
    return (c ^ 0xFFFFFFFF) >>> 0;
  }
  function zip(file) {
    var enc = new TextEncoder();
    var parti = [], indice = [], pos = 0, lungoIndice = 0;
    file.forEach(function (f) {
      var nome = enc.encode(f[0]), dati = enc.encode(f[1]), c = crc(dati);
      function testa(centrale) {
        var v = new DataView(new ArrayBuffer(centrale ? 46 : 30)), o = 0;
        v.setUint32(0, centrale ? 0x02014b50 : 0x04034b50, true); o = 4;
        if (centrale) { v.setUint16(o, 20, true); o += 2; }
        v.setUint16(o, 20, true); v.setUint16(o + 2, 0x0800, true); v.setUint16(o + 4, 0, true);
        v.setUint16(o + 6, 0, true); v.setUint16(o + 8, 0x21, true); /* 1 gennaio 1980 */
        v.setUint32(o + 10, c, true); v.setUint32(o + 14, dati.length, true); v.setUint32(o + 18, dati.length, true);
        v.setUint16(o + 22, nome.length, true);
        if (centrale) v.setUint32(42, pos, true);
        return new Uint8Array(v.buffer);
      }
      var locale = testa(false), centrale = testa(true);
      parti.push(locale, nome, dati);
      indice.push(centrale, nome);
      pos += locale.length + nome.length + dati.length;
      lungoIndice += centrale.length + nome.length;
    });
    var fine = new DataView(new ArrayBuffer(22));
    fine.setUint32(0, 0x06054b50, true);
    fine.setUint16(8, file.length, true); fine.setUint16(10, file.length, true);
    fine.setUint32(12, lungoIndice, true); fine.setUint32(16, pos, true);
    return parti.concat(indice, [new Uint8Array(fine.buffer)]);
  }

  /* ---------- Word ---------- */
  function word(radice, titolo) {
    var W = 'xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"';
    var CAPO = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n';
    var STILI = { p: '', h2: 'Heading1', h3: 'Heading2', blockquote: 'Quote', ul: 'ListParagraph', ol: 'ListParagraph' };
    var numerate = [];

    function testo(p) {
      var prop = (p.b ? '<w:b/>' : '') + (p.i ? '<w:i/>' : '');
      return p.t.split('\n').map(function (r, i) {
        return '<w:r>' + (prop ? '<w:rPr>' + prop + '</w:rPr>' : '') + (i ? '<w:br/>' : '') + '<w:t xml:space="preserve">' + xml(r) + '</w:t></w:r>';
      }).join('');
    }
    function paragrafo(stile, dentro, num) {
      return '<w:p><w:pPr>' + (stile ? '<w:pStyle w:val="' + stile + '"/>' : '') +
        (num ? '<w:numPr><w:ilvl w:val="0"/><w:numId w:val="' + num + '"/></w:numPr>' : '') + '</w:pPr>' + dentro + '</w:p>';
    }
    var corpo = titolo ? paragrafo('Title', testo({ t: titolo })) : '';
    var inBiblio = false;
    blocchi(radice).forEach(function (b) {
      var num = 0;
      if (b.tipo === 'h2' || b.tipo === 'h3') inBiblio = BIBLIOGRAFIA.test(b.pezzi.map(function (p) { return p.t; }).join('').trim());
      if (b.tipo === 'ul') num = 1;
      if (b.tipo === 'ol') {
        if (numerate.indexOf(b.lista) < 0) numerate.push(b.lista);
        num = 2 + numerate.indexOf(b.lista);
      }
      corpo += paragrafo(inBiblio && b.tipo === 'p' ? 'Bibliography' : STILI[b.tipo], b.pezzi.map(testo).join(''), num);
    });

    function stile(id, nome, par, car) {
      return '<w:style w:type="paragraph" w:styleId="' + id + '"><w:name w:val="' + nome + '"/><w:basedOn w:val="Normal"/><w:qFormat/><w:pPr>' + par + '</w:pPr><w:rPr>' + car + '</w:rPr></w:style>';
    }
    function livello(id, formato, segno) {
      return '<w:abstractNum w:abstractNumId="' + id + '"><w:lvl w:ilvl="0"><w:start w:val="1"/><w:numFmt w:val="' + formato + '"/><w:lvlText w:val="' + segno + '"/><w:lvlJc w:val="left"/><w:pPr><w:ind w:left="720" w:hanging="360"/></w:pPr></w:lvl></w:abstractNum>';
    }
    return zip([
      ['[Content_Types].xml', CAPO + '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/><Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/><Override PartName="/word/numbering.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.numbering+xml"/></Types>'],
      ['_rels/.rels', CAPO + '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>'],
      ['word/_rels/document.xml.rels', CAPO + '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/numbering" Target="numbering.xml"/></Relationships>'],
      ['word/document.xml', CAPO + '<w:document ' + W + '><w:body>' + corpo + '<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1418" w:right="1418" w:bottom="1418" w:left="1418" w:header="709" w:footer="709" w:gutter="0"/></w:sectPr></w:body></w:document>'],
      ['word/styles.xml', CAPO + '<w:styles ' + W + '><w:docDefaults><w:rPrDefault><w:rPr><w:rFonts w:ascii="Calibri" w:hAnsi="Calibri" w:cs="Calibri"/><w:sz w:val="24"/><w:lang w:val="it-IT"/></w:rPr></w:rPrDefault><w:pPrDefault><w:pPr><w:spacing w:after="160" w:line="300" w:lineRule="auto"/></w:pPr></w:pPrDefault></w:docDefaults><w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/><w:qFormat/></w:style>' +
        stile('Title', 'Title', '<w:spacing w:after="320"/>', '<w:b/><w:sz w:val="44"/>') +
        stile('Heading1', 'heading 1', '<w:keepNext/><w:spacing w:before="360" w:after="120"/><w:outlineLvl w:val="0"/>', '<w:b/><w:sz w:val="32"/>') +
        stile('Heading2', 'heading 2', '<w:keepNext/><w:spacing w:before="280" w:after="100"/><w:outlineLvl w:val="1"/>', '<w:b/><w:sz w:val="27"/>') +
        stile('Quote', 'Quote', '<w:ind w:left="567" w:right="567"/>', '<w:sz w:val="22"/>') +
        stile('Bibliography', 'Bibliography', '<w:ind w:left="720" w:hanging="720"/>', '') +
        stile('ListParagraph', 'List Paragraph', '<w:spacing w:after="80"/><w:ind w:left="720"/>', '') + '</w:styles>'],
      ['word/numbering.xml', CAPO + '<w:numbering ' + W + '>' + livello(0, 'bullet', '•') + livello(1, 'decimal', '%1.') +
        '<w:num w:numId="1"><w:abstractNumId w:val="0"/></w:num>' +
        numerate.map(function (_, i) { return '<w:num w:numId="' + (i + 2) + '"><w:abstractNumId w:val="1"/><w:lvlOverride w:ilvl="0"><w:startOverride w:val="1"/></w:lvlOverride></w:num>'; }).join('') + '</w:numbering>']
    ]);
  }

  window.ScritturaDocumento = { BIBLIOGRAFIA: BIBLIOGRAFIA, pulisci: pulisci, daTesto: daTesto, semplice: semplice, word: word };
})();
