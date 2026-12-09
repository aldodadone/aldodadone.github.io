"""Toglie il campo email dal modulo e le regole CSS non più usate."""
from pathlib import Path

RADICE = Path.cwd()

IT = '''      <div class="riga-modulo">
        <div class="campo">
          <label for="nome">Nome e cognome</label>
          <input id="nome" name="nome" type="text" autocomplete="name" required>
        </div>
        <div class="campo">
          <label for="email">La tua email</label>
          <input id="email" name="email" type="email" autocomplete="email" required>
        </div>
      </div>'''
IT_NUOVO = '''      <div class="campo">
        <label for="nome">Nome e cognome</label>
        <input id="nome" name="nome" type="text" autocomplete="name" required>
      </div>'''

EN = '''      <div class="riga-modulo">
        <div class="campo">
          <label for="nome">Full name</label>
          <input id="nome" name="nome" type="text" autocomplete="name" required>
        </div>
        <div class="campo">
          <label for="email">Your email</label>
          <input id="email" name="email" type="email" autocomplete="email" required>
        </div>
      </div>'''
EN_NUOVO = '''      <div class="campo">
        <label for="nome">Full name</label>
        <input id="nome" name="nome" type="text" autocomplete="name" required>
      </div>'''

CSS_GRIGLIA = '''.riga-modulo{display:grid;gap:18px}
@media (min-width:720px){.riga-modulo{grid-template-columns:1fr 1fr}}
'''
CSS_VECCHIE = '''.esca{position:absolute;left:-9999px;width:1px;height:1px;opacity:0}
.stato-modulo{margin:14px 0 0;font-weight:600;font-size:16px;min-height:1px}
.stato-modulo.errore{color:#B0443B}
:root[data-theme="dark"] .stato-modulo.errore{color:#E0B96B}
.modulo[aria-busy="true"] button{opacity:.6;pointer-events:none}
'''
CSS_STATO = '''.stato-modulo{margin:14px 0 0;font-weight:600;font-size:16px;min-height:1px}
'''

CAMBI = [
    ("contatti.html", IT, IT_NUOVO),
    ("en/contatti.html", EN, EN_NUOVO),
    ("js/contatti.js",
     '''      righe: function (nome, email, tipo, messaggio) {
        return "Nome: " + nome + "\\nEmail: " + email + "\\nTipo di richiesta: " + tipo + "\\n\\n" + messaggio;
      }''',
     '''      righe: function (nome, tipo, messaggio) {
        return "Nome: " + nome + "\\nTipo di richiesta: " + tipo + "\\n\\n" + messaggio;
      }'''),
    ("js/contatti.js",
     '''      righe: function (nome, email, tipo, messaggio) {
        return "Name: " + nome + "\\nEmail: " + email + "\\nRequest: " + tipo + "\\n\\n" + messaggio;
      }''',
     '''      righe: function (nome, tipo, messaggio) {
        return "Name: " + nome + "\\nRequest: " + tipo + "\\n\\n" + messaggio;
      }'''),
    ("js/contatti.js",
     '''      var nome = modulo.elements.nome.value.trim();
      var email = modulo.elements.email.value.trim();
      var tipo''',
     '''      var nome = modulo.elements.nome.value.trim();
      var tipo'''),
    ("js/contatti.js",
     "      var corpo = testo.righe(nome, email, tipo, messaggio);",
     "      var corpo = testo.righe(nome, tipo, messaggio);"),
    ("css/style.css", CSS_GRIGLIA, ""),
    ("css/style.css", CSS_VECCHIE, CSS_STATO),
]


def main():
    for nome, vecchio, nuovo in CAMBI:
        p = RADICE / nome
        s = p.read_text(encoding="utf-8")
        if s.count(vecchio) != 1:
            raise SystemExit("testo non trovato una volta: " + nome)
        p.write_text(s.replace(vecchio, nuovo, 1), encoding="utf-8")
    print("fatto")


if __name__ == "__main__":
    main()
