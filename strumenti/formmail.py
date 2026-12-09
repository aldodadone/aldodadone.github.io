"""Sostituisce il modulo di contatto: niente servizi, solo il programma di posta."""
from pathlib import Path

RADICE = Path.cwd()
EMAIL = "aldodadone@ik.me"

IT = '''  <section class="wrap blocco" aria-labelledby="t-form">
    <h2 id="t-form">Scrivimi qui</h2>
    <p class="intro">Scrivi quattro righe. Poi il pulsante apre il tuo programma di posta con il messaggio già pronto: controlli e premi invio.</p>
    <form class="modulo" action="mailto:EMAIL" method="post" enctype="text/plain" data-email="EMAIL" data-lingua="it" data-oggetto="Messaggio dal sito">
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
      <p class="nota-modulo">Uso i tuoi dati solo per risponderti. Non li passo a nessuno.</p>
      <p class="invio"><button class="btn btn-pieno" type="submit">Apri la mail con il messaggio</button></p>
      <p class="stato-modulo" role="status" aria-live="polite"></p>
      <div class="ripiego" hidden>
        <p class="nota-modulo">Il programma di posta non si è aperto? Copia il testo qui sotto e invialo a <a href="mailto:EMAIL">EMAIL</a>.</p>
        <textarea class="copia" rows="9" readonly aria-label="Testo del messaggio"></textarea>
        <p class="invio"><button class="btn btn-vuoto" type="button" data-copia>Copia il testo</button></p>
        <p class="stato-copia" role="status" aria-live="polite"></p>
      </div>
    </form>
  </section>

'''

EN = '''  <section class="wrap blocco" aria-labelledby="t-form">
    <h2 id="t-form">Write to me here</h2>
    <p class="intro">Write four lines. Then the button opens your mail program with the message ready: check it and press send.</p>
    <form class="modulo" action="mailto:EMAIL" method="post" enctype="text/plain" data-email="EMAIL" data-lingua="en" data-oggetto="Message from the website">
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
      <p class="nota-modulo">I use your data only to reply. I do not share it.</p>
      <p class="invio"><button class="btn btn-pieno" type="submit">Open the mail with the message</button></p>
      <p class="stato-modulo" role="status" aria-live="polite"></p>
      <div class="ripiego" hidden>
        <p class="nota-modulo">The mail program did not open? Copy the text below and send it to <a href="mailto:EMAIL">EMAIL</a>.</p>
        <textarea class="copia" rows="9" readonly aria-label="Message text"></textarea>
        <p class="invio"><button class="btn btn-vuoto" type="button" data-copia>Copy the text</button></p>
        <p class="stato-copia" role="status" aria-live="polite"></p>
      </div>
    </form>
  </section>

'''

CSS = '''
/* modulo: testo pronto da copiare */
.ripiego{margin-top:20px}
.copia{font:inherit;font-size:15px;line-height:1.5;color:var(--testo);background:var(--t1);border:2px solid var(--linea);border-radius:10px;padding:12px 14px;width:100%;min-height:180px;resize:vertical}
.stato-copia{margin:10px 0 0;font-size:14px;color:var(--tenue)}
'''


def sezione(s):
    inizio = s.find('  <section class="wrap blocco" aria-labelledby="t-form">')
    if inizio < 0:
        raise SystemExit("sezione del modulo non trovata")
    fine = s.find("</section>", inizio) + len("</section>")
    return inizio, fine


def pagina(nome, blocco):
    p = RADICE / nome
    s = p.read_text(encoding="utf-8")
    a, b = sezione(s)
    s = s[:a] + blocco.replace("EMAIL", EMAIL) + s[b:].lstrip(chr(10))
    p.write_text(s, encoding="utf-8")


def css():
    p = RADICE / "css" / "style.css"
    s = p.read_text(encoding="utf-8")
    if "testo pronto da copiare" in s:
        raise SystemExit("css già presente")
    p.write_text(s.rstrip() + chr(10) + CSS, encoding="utf-8")


if __name__ == "__main__":
    pagina("contatti.html", IT)
    pagina("en/contatti.html", EN)
    css()
    print("fatto")
