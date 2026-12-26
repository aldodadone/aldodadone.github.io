/* il modulo prepara il messaggio e apre il programma di posta del visitatore */
(function () {
  var moduli = document.querySelectorAll(".modulo");
  if (!moduli.length) return;

  var testi = {
    it: {
      apre: "Ho aperto il tuo programma di posta con il messaggio già scritto. Premi invio nella mail.",
      copia: "Copia il testo",
      copiato: "Testo copiato. Incollalo in una mail.",
      nonCopia: "Non riesco a copiare: seleziona il testo e copialo a mano.",
      righe: function (nome, tipo, messaggio) {
        return "Nome: " + nome + "\nTipo di richiesta: " + tipo + "\n\n" + messaggio;
      }
    },
    en: {
      apre: "I opened your mail program with the message ready. Press send in the mail.",
      copia: "Copy the text",
      copiato: "Text copied. Paste it into a mail.",
      nonCopia: "I cannot copy it: select the text and copy it by hand.",
      righe: function (nome, tipo, messaggio) {
        return "Name: " + nome + "\nRequest: " + tipo + "\n\n" + messaggio;
      }
    }
  };

  Array.prototype.forEach.call(moduli, function (modulo) {
    var lingua = modulo.dataset.lingua === "en" ? "en" : "it";
    var testo = testi[lingua];
    var destinatario = modulo.dataset.email;
    var oggettoBase = modulo.dataset.oggetto || "Messaggio dal sito";
    var stato = modulo.querySelector(".stato-modulo");
    var ripiego = modulo.querySelector(".ripiego");
    var copia = modulo.querySelector(".copia");
    var statoCopia = modulo.querySelector(".stato-copia");
    var bottoneCopia = modulo.querySelector("[data-copia]");

    /* se si va su un'altra pagina e si torna, il messaggio è ancora qui: resta in questa scheda finché non la si chiude */
    var BOZZA = "aldodadone.contatti", campi = modulo.elements;
    try {
      var bozza = JSON.parse(sessionStorage.getItem(BOZZA));
      if (bozza && !campi.nome.value && !campi.messaggio.value) {
        campi.nome.value = bozza.nome;
        campi.messaggio.value = bozza.messaggio;
        if (campi.tipo) campi.tipo.selectedIndex = bozza.tipo;
      }
    } catch (errore) { /* si riparte dal modulo vuoto */ }
    modulo.addEventListener("input", function () {
      try {
        sessionStorage.setItem(BOZZA, JSON.stringify({ nome: campi.nome.value, messaggio: campi.messaggio.value, tipo: campi.tipo ? campi.tipo.selectedIndex : 0 }));
      } catch (errore) { /* il messaggio vale per questa pagina */ }
    });

    modulo.addEventListener("submit", function (evento) {
      evento.preventDefault();
      var nome = modulo.elements.nome.value.trim();
      var tipo = modulo.elements.tipo ? modulo.elements.tipo.value : "";
      var messaggio = modulo.elements.messaggio.value.trim();
      var corpo = testo.righe(nome, tipo, messaggio);
      var oggetto = oggettoBase + (tipo ? " · " + tipo : "");
      var link = "mailto:" + destinatario
        + "?subject=" + encodeURIComponent(oggetto)
        + "&body=" + encodeURIComponent(corpo);

      stato.textContent = testo.apre;
      if (ripiego) ripiego.hidden = false;
      if (copia) copia.value = corpo;
      if (statoCopia) statoCopia.textContent = "";
      window.location.href = link;
    });

    if (bottoneCopia && copia) {
      bottoneCopia.addEventListener("click", function () {
        copia.select();
        var fatto = false;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(copia.value).then(function () {
            statoCopia.textContent = testo.copiato;
          }).catch(function () {
            statoCopia.textContent = testo.nonCopia;
          });
          fatto = true;
        }
        if (!fatto) {
          try {
            document.execCommand("copy");
            statoCopia.textContent = testo.copiato;
          } catch (errore) {
            statoCopia.textContent = testo.nonCopia;
          }
        }
      });
    }
  });
})();
