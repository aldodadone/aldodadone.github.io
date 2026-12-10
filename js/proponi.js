/* Esercitatore: «Proponilo a scuola». Il sito non raccoglie nulla:
   il messaggio parte dal telefono o dalla posta di chi lo invia. */
(function () {
  'use strict';
  var b = document.getElementById('proponi');
  if (!b) return;
  var stato = document.getElementById('proponi-stato');
  var url = 'https://aldodadone.github.io/scuole.html';
  var oggetto = 'Una proposta di laboratorio per la nostra classe';
  var testo = 'Buongiorno,\n\n' +
    'ho trovato le proposte di Aldo Dadone, formatore che porta nelle scuole laboratori su intercultura, parità di genere, sport inclusivo e preparazione ai test universitari. ' +
    'Penso che un incontro così servirebbe alla nostra classe: possiamo parlarne insieme?\n\n' +
    'Qui ci sono i laboratori e i contatti: ' + url + '\n\n' +
    'Grazie,\n';
  function copia() {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(oggetto + '\n\n' + testo).then(function () {
        if (stato) stato.textContent = 'Messaggio copiato: puoi incollarlo dove vuoi.';
      }, function () {});
    }
  }
  b.addEventListener('click', function () {
    if (navigator.share) {
      navigator.share({ title: oggetto, text: testo }).catch(function () {});
      return;
    }
    copia();
    window.location.href = 'mailto:?subject=' + encodeURIComponent(oggetto) + '&body=' + encodeURIComponent(testo);
  });
})();
