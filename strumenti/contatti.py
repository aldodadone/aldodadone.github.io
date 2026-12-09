"""Aggiunge un modulo di contatto alle pagine contatti (IT e EN).

Campi essenziali, invio a FormSubmit (nessun account: la prima mail chiede
l'attivazione con un clic), messaggi di stato e ripiego su mailto.
"""
from pathlib import Path

RADICE = Path.cwd()
EMAIL = "aldodadone@ik.me"

MODULO_IT = '''  <section class="wrap blocco" aria-labelledby="t-form">
    <h2 id="t-form">Scrivimi qui</h2>
    <p class="intro">Quattro righe bastano. Se preferisci, scrivi una mail normale: l'indirizzo è qui sopra.</p>
    <form class="modulo" action="https://formsubmit.co/EMAIL" method="post" data-email="EMAIL" data-lingua="it">
      <div class="riga-modulo">
        <div class="campo">
          <label for="nome">Nome e cognome</label>
          <input id="nome" name="nome" type="text" autocomplete="name" required>
        </div>
        <div class="campo">
          <label for="email">La tua email</label>
          <input id="email" name="email" type="email" autocomplete="email" required>
        </div>
      </div>
      <div class="campo">
        <label for="tipo">Di cosa hai bisogno</label>
        <select id="tipo" name="tipo">
          <option>Un corso</option>
          <option>Una consulenza</option>
          <option>Un lavoro di grafica</option>
          <option>Altro</option>
        </select>
      </div>
      <div class="campo">
        <label for="messaggio">Messaggio</label>
        <textarea id="messaggio" name="messaggio" rows="6" required></textarea>
      </div>
      <input class="esca" type="text" name="_honey" tabindex="-1" autocomplete="off" aria-hidden="true">
      <input type="hidden" name="_subject" value="Messaggio dal sito">
      <input type="hidden" name="_captcha" value="false">
      <input type="hidden" name="_template" value="table">
      <p class="nota-modulo">Uso i tuoi dati solo per risponderti. Non li passo a nessuno.</p>
      <p class="invio"><button class="btn btn-pieno" type="submit">Invia il messaggio</button></p>
      <p class="stato-modulo" role="status" aria-live="polite"></p>
    </form>
  </section>

'''

MODULO_EN = '''  <section class="wrap blocco" aria-labelledby="t-form">
    <h2 id="t-form">Write to me here</h2>
    <p class="intro">Four lines are enough. If you prefer, send a normal email: the address is above.</p>
    <form class="modulo" action="https://formsubmit.co/EMAIL" method="post" data-email="EMAIL" data-lingua="en">
      <div class="riga-modulo">
        <div class="campo">
          <label for="nome">Full name</label>
          <input id="nome" name="nome" type="text" autocomplete="name" required>
        </div>
        <div class="campo">
          <label for="email">Your email</label>
          <input id="email" name="email" type="email" autocomplete="email" required>
        </div>
      </div>
      <div class="campo">
        <label for="tipo">What do you need</label>
        <select id="tipo" name="tipo">
          <option>A course</option>
          <option>A consultation</option>
          <option>A design job</option>
          <option>Something else</option>
        </select>
      </div>
      <div class="campo">
        <label for="messaggio">Message</label>
        <textarea id="messaggio" name="messaggio" rows="6" required></textarea>
      </div>
      <input class="esca" type="text" name="_honey" tabindex="-1" autocomplete="off" aria-hidden="true">
      <input type="hidden" name="_subject" value="Message from the website">
      <input type="hidden" name="_captcha" value="false">
      <input type="hidden" name="_template" value="table">
      <p class="nota-modulo">I use your data only to reply. I do not share it.</p>
      <p class="invio"><button class="btn btn-pieno" type="submit">Send the message</button></p>
      <p class="stato-modulo" role="status" aria-live="polite"></p>
    </form>
  </section>

'''

CSS = '''
/* modulo di contatto */
.modulo{max-width:680px;margin-top:26px}
.riga-modulo{display:grid;gap:18px}
@media (min-width:720px){.riga-modulo{grid-template-columns:1fr 1fr}}
.campo{display:flex;flex-direction:column;gap:7px;margin-bottom:18px}
.campo label{font-weight:600;font-size:15px;letter-spacing:.01em}
.campo input,.campo select,.campo textarea{
  font:inherit;font-size:17px;color:var(--testo);background:transparent;
  border:2px solid var(--linea);border-radius:10px;padding:12px 14px;width:100%;
  transition:border-color .15s,background .15s
}
.campo textarea{resize:vertical;min-height:150px}
.campo input:hover,.campo select:hover,.campo textarea:hover{border-color:var(--tenue)}
.campo input:focus,.campo select:focus,.campo textarea:focus{outline:none;border-color:var(--pulsante);background:var(--t1)}
.campo select{appearance:none;background-image:linear-gradient(45deg,transparent 49%,var(--tenue) 50%),linear-gradient(135deg,var(--tenue) 50%,transparent 51%);background-size:7px 7px,7px 7px;background-position:calc(100% - 22px) 50%,calc(100% - 15px) 50%;background-repeat:no-repeat;padding-right:44px}
.nota-modulo{font-size:14px;color:var(--tenue);margin:0 0 16px;max-width:52ch}
.invio{margin:0}
.esca{position:absolute;left:-9999px;width:1px;height:1px;opacity:0}
.stato-modulo{margin:14px 0 0;font-weight:600;font-size:16px;min-height:1px}
.stato-modulo.errore{color:#B0443B}
:root[data-theme="dark"] .stato-modulo.errore{color:#E0B96B}
.modulo[aria-busy="true"] button{opacity:.6;pointer-events:none}
'''

JS = '''/* invio del modulo di contatto senza uscire dalla pagina */
(function () {
  var moduli = document.querySelectorAll(".modulo");
  if (!moduli.length) return;

  var testi = {
    it: {
      invio: "Invio…",
      attesa: "Invio in corso…",
      ok: "Grazie, il messaggio è partito. Ti rispondo presto.",
      errore: "Qualcosa non ha funzionato. Scrivimi a EMAIL oppure riprova.",
      bottone: "Invia il messaggio"
    },
    en: {
      invio: "Sending…",
      attesa: "Sending…",
      ok: "Thank you, the message is on its way. I will reply soon.",
      errore: "Something went wrong. Write to EMAIL or try again.",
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

      fetch("https://formsubmit.co/ajax/" + encodeURIComponent(email), {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify(dati)
      })
        .then(function (risposta) {
          if (!risposta.ok) throw new Error("stato " + risposta.status);
          return risposta.json();
        })
        .then(function (esito) {
          if (String(esito.success) !== "true") throw new Error("rifiutato");
          stato.classList.add("ok");
          stato.textContent = testo.ok;
          modulo.reset();
        })
        .catch(function () {
          stato.classList.add("errore");
          stato.textContent = testo.errore.replace("EMAIL", email);
        })
        .then(function () {
          modulo.removeAttribute("aria-busy");
          if (bottone) bottone.textContent = testo.bottone;
        });
    });
  });
})();
'''


def pagina(nome, modulo, cartella_script):
    p = RADICE / nome
    s = p.read_text(encoding="utf-8")
    blocco = modulo.replace("EMAIL", EMAIL)
    ago = '  <section class="wrap blocco" aria-labelledby="t-aiuto">'
    if 'class="modulo"' in s:
        raise SystemExit("modulo già presente: " + nome)
    if ago not in s:
        raise SystemExit("punto di inserimento non trovato: " + nome)
    s = s.replace(ago, blocco + ago, 1)
    script = '<script src="' + cartella_script + 'js/tema.js" defer></script>'
    if script not in s:
        raise SystemExit("script tema non trovato: " + nome)
    nuovo = script + chr(10) + '<script src="' + cartella_script + 'js/contatti.js" defer></script>'
    s = s.replace(script, nuovo, 1)
    p.write_text(s, encoding="utf-8")


def css():
    p = RADICE / "css" / "style.css"
    s = p.read_text(encoding="utf-8")
    if "modulo di contatto" in s:
        raise SystemExit("css già presente")
    p.write_text(s.rstrip() + chr(10) + CSS, encoding="utf-8")


def js():
    p = RADICE / "js" / "contatti.js"
    p.write_text(JS, encoding="utf-8")


if __name__ == "__main__":
    pagina("contatti.html", MODULO_IT, "")
    pagina("en/contatti.html", MODULO_EN, "../")
    css()
    js()
    print("fatto")
