/* La schermata iniziale: quanti testi ci sono in ogni spazio e quale si riprende */
(function () {
  'use strict';
  var A = window.ScritturaArchivio;
  var NOMI = { creativa: ['storia', 'storie'], accademica: ['lavoro', 'lavori'] };
  var smistati = false;
  Object.keys(NOMI).forEach(function (s) {
    var d = A.leggi(s), n = d.testi.length, stato = document.querySelector('[data-stato="' + s + '"]');
    if (!n) { stato.textContent = 'Comincia da qui'; return; }
    smistati = smistati || d.smistati;
    var t = d.testi.filter(function (x) { return x.id === d.corrente; })[0];
    stato.textContent = n.toLocaleString('it-IT') + ' ' + NOMI[s][n === 1 ? 0 : 1] + (t ? ' · riprendi «' + (t.titolo || 'Senza titolo') + '»' : '');
  });
  document.getElementById('smistati').hidden = !smistati;
})();
