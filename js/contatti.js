/* invio del modulo di contatto senza uscire dalla pagina */
(function () {
  var moduli = document.querySelectorAll(".modulo");
  if (!moduli.length) return;

  var testi = {
    it: {
      invio: "Invio…",
      attesa: "Invio in corso…",
      ok: "Grazie, il messaggio è partito. Ti rispondo presto.",
      errore: "Il messaggio non è partito. Scrivimi a <a href=\"mailto:EMAIL\">EMAIL</a> oppure riprova.",
      bottone: "Invia il messaggio"
    },
    en: {
      invio: "Sending…",
      attesa: "Sending…",
      ok: "Thank you, the message is on its way. I will reply soon.",
      errore: "The message did not go out. Write to <a href=\"mailto:EMAIL\">EMAIL</a> or try again.",
      bottone: "Send the message"
    }
  };

  Array.prototype.forEach.call(moduli, function (modulo) {
    var lingua = modulo.dataset.lingua === "en" ? "en" : "it";
    var testo = testi[lingua];
    var email = modulo.dataset.email;
    var bottone = modulo.querySelector("button[type=submit]");
    var stato = modulo.querySelector(".stato-modulo");

    modulo.addEventListener("submit", function (evento) {
      evento.preventDefault();
      if (stato.classList.contains("ok")) return;
      var dati = {};
      Array.prototype.forEach.call(modulo.elements, function (campo) {
        if (campo.name) dati[campo.name] = campo.value;
      });
      if (dati._honey) return;

      modulo.setAttribute("aria-busy", "true");
      stato.classList.remove("errore", "ok");
      stato.textContent = testo.attesa;
      if (bottone) bottone.textContent = testo.invio;

      var limite = new Promise(function (_, rifiuta) {
        setTimeout(function () { rifiuta(new Error("tempo scaduto")); }, 12000);
      });

      Promise.race([
        fetch("https://formsubmit.co/ajax/" + encodeURIComponent(email), {
          method: "POST",
          headers: { "Content-Type": "application/json", "Accept": "application/json" },
          body: JSON.stringify(dati)
        }).then(function (risposta) {
          if (!risposta.ok) throw new Error("stato " + risposta.status);
          return risposta.json();
        }),
        limite
      ])
        .then(function (esito) {
          if (String(esito.success) !== "true") throw new Error("rifiutato");
          stato.classList.add("ok");
          stato.textContent = testo.ok;
          modulo.reset();
        })
        .catch(function () {
          stato.classList.add("errore");
          stato.innerHTML = testo.errore.replace("EMAIL", email);
        })
        .then(function () {
          modulo.removeAttribute("aria-busy");
          if (bottone) bottone.textContent = testo.bottone;
        });
    });
  });
})();
