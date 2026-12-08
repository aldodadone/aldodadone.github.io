/* ==========================================================================
   OFFICINE ASVA · moduli di studio
   L'impianto è uno solo per tutte le unità: qui c'è il disegno del blocco,
   mentre i contenuti stanno nei file moduli-a.js … moduli-d.js, che
   registrano il proprio capitolo con Moduli.registra(numero, dati).
   Nessun dato dell'utente: il modulo è materiale di lettura.

   Il modulo non è più un testo unico da scorrere: è un lettore a pagine.
   Una pagina per sezione, più l'apertura e la chiusura. Il testo non viene
   rimpicciolito: cambia la forma in cui si legge, non la dimensione.
   ========================================================================== */
(function (radice) {
  'use strict';

  var DATI = {};

  function registra(n, dati) {
    DATI[n] = dati;
  }

  function esc(s) {
    return String(s === null || s === undefined ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function paragrafi(lista) {
    return (lista || []).map(function (p) { return '<p>' + p + '</p>'; }).join('');
  }

  function elenco(voci, numerato) {
    if (!voci || !voci.length) return '';
    return '<ul class="o-mod__elenco' + (numerato ? ' o-mod__elenco--numeri' : '') + '">' +
      voci.map(function (v) { return '<li>' + v + '</li>'; }).join('') +
      '</ul>';
  }

  function figura(f) {
    if (!f) return '';
    var dentro = f.svg || f.html || '';
    if (!dentro) return '';
    return '<figure class="o-mod__fig"><div class="o-mod__media">' + dentro + '</div>' +
      (f.didascalia ? '<figcaption>' + f.didascalia + '</figcaption>' : '') +
      '</figure>';
  }

  function esempio(e) {
    if (!e || !e.html) return '';
    return '<div class="o-mod__esempio">' +
      (e.titolo ? '<p class="o-mod__esempio-t"><span>Esempio</span>' + e.titolo + '</p>' : '') +
      e.html +
      (e.didascalia ? '<p class="o-mod__didascalia">' + e.didascalia + '</p>' : '') +
      '</div>';
  }

  function nota(n) {
    if (!n) return '';
    var chiave = n.tipo === 'chiave';
    return '<div class="o-nota' + (chiave ? ' o-nota--acqua' : '') + '">' +
      '<span class="o-nota__icona" aria-hidden="true">' + (chiave ? 'i' : '!') + '</span>' +
      '<div><p class="o-nota__tit">' + n.titolo + '</p><p>' + n.testo + '</p></div>' +
      '</div>';
  }

  function domanda(d) {
    if (!d) return '';
    return '<div class="o-mod__domanda">' +
      '<span class="o-mod__domanda-t">Domanda di riflessione</span>' +
      '<p>' + d + '</p>' +
      '<span class="o-mod__domanda-n">Non si consegna e non viene salvata: serve a fissare il concetto prima di passare alla commessa.</span>' +
      '</div>';
  }

  /* quante parole ha una sezione: serve al tempo di lettura della pagina */
  function paroleSezione(s) {
    var pezzi = [].concat(s.paragrafi || [], s.elenco || []);
    if (s.domanda) pezzi.push(s.domanda);
    if (s.nota) pezzi.push(s.nota.titolo, s.nota.testo);
    if (s.figura && s.figura.didascalia) pezzi.push(s.figura.didascalia);
    if (s.esempio && s.esempio.didascalia) pezzi.push(s.esempio.didascalia);
    var testo = pezzi.join(' ').replace(/<[^>]*>/g, ' ');
    return testo.split(/\s+/).filter(Boolean).length;
  }

  function minuti(parole) {
    return Math.max(1, Math.round(parole / 200));
  }

  function pagina(n, indice, totale, p) {
    var id = 'm' + n + '-' + indice;
    var meta = '<p class="o-let__meta"><span class="o-let__num">Pagina ' + (indice + 1) + ' di ' + totale + '</span>' +
      '<span class="o-let__tempo">≈ ' + p.minuti + (p.minuti === 1 ? ' minuto' : ' minuti') + '</span></p>';
    return '<article class="o-let__pagina" data-pagina="' + indice + '" id="' + id + '"' +
      ' aria-labelledby="' + id + '-t"' + (indice === 0 ? '' : ' hidden') + '>' +
      meta +
      (p.occhiello ? '<p class="o-mod__num"><b>' + p.numero + '</b>' + p.occhiello + '</p>' : '') +
      '<h4 class="o-let__titolo" id="' + id + '-t" tabindex="-1">' + p.titolo + '</h4>' +
      p.corpo +
      '</article>';
  }

  /* le pagine di un modulo: apertura, una per sezione, chiusura */
  function pagine(n) {
    var d = DATI[n];
    if (!d) return [];

    var elenco = [];
    elenco.push({
      titolo: d.titolo,
      breve: 'Apertura',
      occhiello: '',
      numero: '',
      corpo: '<p class="o-let__lead">' + d.lead + '</p>' +
        (d.dati && d.dati.length ? '<p class="o-mod__dati">' + d.dati.join(' · ') + '</p>' : ''),
      minuti: minuti(String(d.lead || '').split(/\s+/).length)
    });

    d.sezioni.forEach(function (s, i) {
      elenco.push({
        titolo: s.titolo,
        breve: s.titolo,
        occhiello: s.occhiello,
        numero: ('0' + (i + 1)).slice(-2),
        corpo: '<div class="o-mod__corpo">' + paragrafi(s.paragrafi) + elenco2(s.elenco, s.numerato) + '</div>' +
          figura(s.figura) + esempio(s.esempio) + nota(s.nota) + domanda(s.domanda),
        minuti: minuti(paroleSezione(s))
      });
    });

    if (d.chiusura) {
      elenco.push({
        titolo: d.chiusura.titolo,
        breve: d.chiusura.titolo,
        occhiello: 'Prima di cominciare',
        numero: ('0' + (d.sezioni.length + 1)).slice(-2),
        corpo: '<div class="o-mod__chiusura">' +
          '<p class="o-occhiello">Prima di cominciare</p>' +
          '<div class="o-mod__corpo">' + paragrafi(d.chiusura.paragrafi) + elenco2(d.chiusura.elenco, d.chiusura.numerato) + '</div>' +
          '</div>',
        minuti: minuti(paroleSezione(d.chiusura))
      });
    }
    return elenco;
  }

  /* alias locale: `elenco` è già usato come nome di variabile */
  function elenco2(voci, numerato) { return elenco(voci, numerato); }

  function lettore(n) {
    var d = DATI[n];
    if (!d) return '';

    var pagineModulo = pagine(n);
    var totale = pagineModulo.length;

    var articoli = pagineModulo.map(function (p, i) {
      return pagina(n, i, totale, p);
    }).join('');

    var puntini = pagineModulo.map(function (p, i) {
      return '<button type="button" class="o-let__pallino" data-vai-pagina="' + i + '"' +
        ' aria-label="Pagina ' + (i + 1) + ': ' + esc(p.breve) + '"' +
        (i === 0 ? ' aria-current="true"' : '') + '></button>';
    }).join('');

    var voci = pagineModulo.map(function (p, i) {
      return '<button type="button" class="o-let__voce" data-vai-pagina="' + i + '" data-voce="' + i + '"' +
        (i === 0 ? ' aria-current="true"' : '') + '>' +
        '<span class="o-let__punto" aria-hidden="true"></span>' +
        '<span class="o-let__voce-t">' + esc(p.breve) + '</span>' +
        '<span class="o-let__ok" data-ok="' + i + '" aria-hidden="true"></span>' +
        '</button>';
    }).join('');

    return '<section class="o-mod o-let" id="modulo" data-lettore="' + n + '" aria-labelledby="modulo-' + n + '">' +

      '<div class="o-let__cornice">' +
        '<div class="o-let__testata">' +
          '<div class="o-let__unita">' +
            '<p class="o-occhiello"><span class="o-let__extra">Modulo di studio · </span>Unità ' + n + '</p>' +
            '<p class="o-let__nome" id="modulo-' + n + '">' + esc(d.titolo) + '</p>' +
          '</div>' +
          '<p class="o-let__lette" data-lette>0 di ' + totale + ' pagine lette</p>' +
          '<button type="button" class="o-let__apri" data-apri aria-expanded="false" aria-controls="indice-' + n + '">' +
            '<span>Indice</span><span data-conta-indice>0/' + totale + '</span>' +
          '</button>' +
        '</div>' +
        '<div class="o-let__barra" aria-hidden="true"><span data-barra-let style="width:0%"></span></div>' +

        '<div class="o-let__pagine" data-pagine tabindex="0" role="group" aria-roledescription="pagine del modulo" aria-label="Pagine del modulo">' +
          articoli +
        '</div>' +
        '<p class="o-solo-lettori" data-annuncio aria-live="polite"></p>' +

        '<div class="o-let__comandi">' +
          '<button type="button" class="o-btn o-btn--vuoto o-btn--piccolo" data-indietro disabled>Indietro</button>' +
          '<div class="o-let__puntini" data-puntini role="group" aria-label="Vai a una pagina">' + puntini + '</div>' +
          '<button type="button" class="o-btn o-btn--pieno o-btn--piccolo" data-avanti>Avanti</button>' +
        '</div>' +
      '</div>' +

      '<aside class="o-let__indice" id="indice-' + n + '" data-indice tabindex="-1" aria-label="Indice di completamento del modulo">' +
        '<div class="o-let__indice-testa">' +
          '<p class="o-let__indice-t">Indice del modulo</p>' +
          '<p class="o-let__indice-conta" data-indice-conta>0/' + totale + '</p>' +
          '<button type="button" class="o-let__chiudi" data-chiudi-indice aria-label="Chiudi l’indice">' +
            '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>' +
          '</button>' +
        '</div>' +
        '<p class="o-let__indice-nota" data-indice-nota>Le pagine lette restano segnate su questo dispositivo, senza account.</p>' +
        '<div class="o-let__voci">' + voci + '</div>' +
      '</aside>' +

      '<div class="o-let__velo" data-velo aria-hidden="true"></div>' +
      '</section>';
  }

  /* conteggio delle parole di un modulo: serve alle verifiche, non alla pagina */
  function contaParole(n) {
    var d = DATI[n];
    if (!d) return 0;
    var pezzi = [d.titolo, d.lead];
    d.sezioni.forEach(function (s) {
      pezzi = pezzi.concat(s.paragrafi || [], s.elenco || []);
      if (s.domanda) pezzi.push(s.domanda);
      if (s.nota) pezzi.push(s.nota.titolo, s.nota.testo);
      if (s.figura && s.figura.didascalia) pezzi.push(s.figura.didascalia);
    });
    if (d.chiusura) pezzi = pezzi.concat(d.chiusura.paragrafi || [], d.chiusura.elenco || []);
    var testo = pezzi.join(' ').replace(/<[^>]*>/g, ' ');
    return testo.split(/\s+/).filter(Boolean).length;
  }

  radice.Moduli = {
    registra: registra,
    blocco: lettore,
    lettore: lettore,
    pagine: pagine,
    contaParole: contaParole,
    dati: DATI
  };
})(typeof window !== 'undefined' ? window : this);
