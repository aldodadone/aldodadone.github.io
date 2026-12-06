/* ==========================================================================
   OFFICINE ASVA · moduli di studio
   L'impianto è uno solo per tutte le unità: qui c'è il disegno del blocco,
   mentre i contenuti stanno nei file moduli-a.js … moduli-d.js, che
   registrano il proprio capitolo con Moduli.registra(numero, dati).
   Nessun dato dell'utente: il modulo è materiale di lettura.
   ========================================================================== */
(function (radice) {
  'use strict';

  var DATI = {};

  function registra(n, dati) {
    DATI[n] = dati;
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

  function blocco(n) {
    var d = DATI[n];
    if (!d) return '';

    var indice = d.sezioni.map(function (s, i) {
      return '<li><a href="#m' + n + '-' + (i + 1) + '"><span>' + ('0' + (i + 1)).slice(-2) + '</span>' + s.titolo + '</a></li>';
    }).join('');

    var sezioni = d.sezioni.map(function (s, i) {
      return '<section class="o-mod__sezione" id="m' + n + '-' + (i + 1) + '">' +
        '<p class="o-mod__num"><b>' + ('0' + (i + 1)).slice(-2) + '</b>' + s.occhiello + '</p>' +
        '<h4>' + s.titolo + '</h4>' +
        '<div class="o-mod__corpo">' + paragrafi(s.paragrafi) + elenco(s.elenco, s.numerato) + '</div>' +
        figura(s.figura) + esempio(s.esempio) + nota(s.nota) + domanda(s.domanda) +
        '</section>';
    }).join('');

    var chiusura = d.chiusura
      ? '<div class="o-mod__chiusura">' +
        '<p class="o-occhiello">Prima di cominciare</p>' +
        '<h4>' + d.chiusura.titolo + '</h4>' +
        '<div class="o-mod__corpo">' + paragrafi(d.chiusura.paragrafi) + elenco(d.chiusura.elenco, d.chiusura.numerato) + '</div>' +
        '</div>'
      : '';

    return '<section class="o-mod" id="modulo" aria-labelledby="modulo-' + n + '">' +
      '<div class="o-mod__testa">' +
      '<p class="o-occhiello">Modulo di studio · Unità ' + n + '</p>' +
      '<h3 class="o-mod__tit" id="modulo-' + n + '">' + d.titolo + '</h3>' +
      '<p class="o-mod__lead">' + d.lead + '</p>' +
      '<p class="o-mod__dati">' + (d.dati || []).join(' · ') + '</p>' +
      '<ul class="o-mod__indice" aria-label="Sezioni del modulo">' + indice + '</ul>' +
      '</div>' +
      sezioni + chiusura +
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
    blocco: blocco,
    contaParole: contaParole,
    dati: DATI
  };
})(typeof window !== 'undefined' ? window : this);
