/* Accesso alle Officine Asva.
   La password non è scritta qui: c'è solo la sua impronta SHA-256.
   Per cambiarla: apri la console del browser su una pagina delle Officine e incolla
     crypto.subtle.digest('SHA-256', new TextEncoder().encode('nuova-password'))
       .then(b => console.log([...new Uint8Array(b)].map(n => n.toString(16).padStart(2, '0')).join('')))
   poi sostituisci il valore di IMPRONTA con quello che compare. */
(function () {
  'use strict';

  var IMPRONTA = 'cedadaa64e5235ca743e9a951322bee47295be5b36e2af8018488beb63e684a3';
  var CHIAVE = 'officine-asva-accesso';
  var GIORNI = 30;
  var radice = document.documentElement;

  function impronta(testo) {
    if (!window.crypto || !window.crypto.subtle) return Promise.resolve('');
    return window.crypto.subtle
      .digest('SHA-256', new TextEncoder().encode(testo))
      .then(function (buffer) {
        return Array.prototype.map
          .call(new Uint8Array(buffer), function (numero) {
            return numero.toString(16).padStart(2, '0');
          })
          .join('');
      });
  }

  function ricordato() {
    try {
      var dato = JSON.parse(window.localStorage.getItem(CHIAVE) || 'null');
      return !!dato && dato.impronta === IMPRONTA && dato.fino > Date.now();
    } catch (errore) {
      return false;
    }
  }

  function ricorda() {
    try {
      window.localStorage.setItem(
        CHIAVE,
        JSON.stringify({ impronta: IMPRONTA, fino: Date.now() + GIORNI * 86400000 })
      );
    } catch (errore) {
      /* senza memoria la password va reinserita a ogni pagina */
    }
  }

  function apri(schermo) {
    radice.removeAttribute('data-blocco');
    if (schermo && schermo.parentNode) schermo.parentNode.removeChild(schermo);
    var contenuto = document.querySelector('main');
    if (contenuto) contenuto.setAttribute('tabindex', '-1');
  }

  function chiudi() {
    if (document.querySelector('.o-accesso')) return;

    var schermo = document.createElement('div');
    schermo.className = 'o-accesso';
    schermo.innerHTML =
      '<form class="o-accesso__riquadro" novalidate>' +
      '<p class="o-occhiello">Officine Asva</p>' +
      '<h1 class="o-accesso__titolo">Accesso riservato</h1>' +
      '<p class="o-accesso__testo">Inserisci la password del percorso. Se non ce l’hai, <a href="../contatti.html">scrivimi</a>.</p>' +
      '<label class="o-accesso__etichetta" for="o-accesso-password">Password</label>' +
      '<input class="o-accesso__campo" id="o-accesso-password" name="password" type="password" autocomplete="current-password" spellcheck="false" required>' +
      '<p class="o-accesso__errore" role="alert" hidden>La password non è corretta.</p>' +
      '<button class="o-btn o-btn--pieno o-btn--blocco" type="submit">Entra</button>' +
      '</form>';

    var form = schermo.querySelector('form');
    var campo = schermo.querySelector('.o-accesso__campo');
    var errore = schermo.querySelector('.o-accesso__errore');
    var bottone = schermo.querySelector('.o-btn');

    form.addEventListener('submit', function (evento) {
      evento.preventDefault();
      var prova = campo.value.trim();
      if (!prova) {
        errore.hidden = false;
        errore.textContent = 'Scrivi la password.';
        campo.focus();
        return;
      }
      bottone.disabled = true;
      verifica(prova);
    });

    function verifica(prova) {
      impronta(prova).then(function (valore) {
        bottone.disabled = false;
        if (valore && valore === IMPRONTA) {
          ricorda();
          apri(schermo);
          return;
        }
        errore.hidden = false;
        errore.textContent = valore
          ? 'La password non è corretta.'
          : 'L’accesso richiede una connessione protetta (https).';
        campo.select();
      });
    }

    document.body.appendChild(schermo);
    campo.focus();
  }

  if (ricordato()) {
    apri(null);
  } else {
    radice.setAttribute('data-blocco', '');
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', chiudi);
    } else {
      chiudi();
    }
  }
})();
