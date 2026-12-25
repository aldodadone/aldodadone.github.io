/* ==========================================================================
   Quanto è facile leggere un testo: indice Gulpease, nato per l'italiano,
   e frasi troppo lunghe. Tutto calcolato qui, senza inviare nulla.
   ========================================================================== */
(function () {
  'use strict';
  var LUNGA = 30; /* parole: oltre, chi legge rischia di perdere il filo */
  var ABBREVIAZIONI = /(?:^|[\s(«“"’'])(?:\p{Lu}|p|pp|es|cfr|cf|vol|voll|n|nn|art|artt|cap|ed|al|sig|sigg|dott|prof|proff|ing|avv|arch|on|fig|tab|ca|s|v|vv|cit|op|cd)\.$/iu;

  function parole(t) { return t.match(/[\p{L}\p{N}]+(?:-[\p{L}\p{N}]+)*/gu) || []; }

  /* le frasi di un paragrafo, con inizio e fine */
  function frasi(t) {
    var esce = [], da = 0, re = /[.!?…]+[»”")\]]*(?=\s)|\n/g, m;
    function chiudi(a) {
      var pezzo = t.slice(da, a), vuoti = pezzo.length - pezzo.trimStart().length, n = parole(pezzo).length;
      if (n) esce.push({ inizio: da + vuoti, fine: da + pezzo.trimEnd().length, parole: n });
      da = a;
    }
    while ((m = re.exec(t))) {
      var fine = m.index + m[0].length;
      if (m[0] !== '\n') {
        var dopo = t.slice(fine).trimStart();
        if (/^\p{Ll}/u.test(dopo)) continue;
        if (m[0] === '.' && ABBREVIAZIONI.test(t.slice(Math.max(0, m.index - 12), fine))) continue;
      }
      chiudi(fine);
    }
    chiudi(t.length);
    return esce;
  }

  /* paragrafi: testi già senza titoli, citazioni e bibliografia */
  function analizza(paragrafi) {
    var nParole = 0, nLettere = 0, nFrasi = 0, lunghe = [];
    paragrafi.forEach(function (t, i) {
      nLettere += (t.match(/[\p{L}\p{N}]/gu) || []).length;
      frasi(t).forEach(function (f) {
        nParole += f.parole;
        nFrasi++;
        if (f.parole > LUNGA) lunghe.push({ paragrafo: i, inizio: f.inizio, fine: f.fine, parole: f.parole });
      });
    });
    var indice = nParole ? Math.max(0, Math.min(100, Math.round(89 + (300 * nFrasi - 10 * nLettere) / nParole))) : null;
    return { indice: indice, parole: nParole, frasi: nFrasi, media: nFrasi ? nParole / nFrasi : 0, lunghe: lunghe };
  }

  /* le soglie sono quelle dell'indice: 80, 60 e 40 */
  function giudizio(n) {
    if (n >= 80) return ['Molto facile', 'Si legge bene anche con la sola licenza elementare.'];
    if (n >= 60) return ['Facile', 'Si legge bene con la licenza media.'];
    if (n >= 40) return ['Impegnativo', 'Si legge bene con un diploma. Per chi ha studiato meno può essere faticoso.'];
    return ['Difficile', 'Può essere faticoso anche per chi ha un diploma.'];
  }

  window.ScritturaLeggibilita = { analizza: analizza, frasi: frasi, giudizio: giudizio, LUNGA: LUNGA };
})();
