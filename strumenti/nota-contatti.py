from pathlib import Path
import sys

RADICE = Path.cwd()

CAMBI = {
    "contatti.html": (
        '<p class="nota-modulo">Uso i tuoi dati solo per risponderti. Non li passo a nessuno.</p>',
        '<p class="nota-modulo">Il messaggio parte dal tuo programma di posta. Questo sito non salva niente e io uso i dati solo per risponderti.</p>',
    ),
    "en/contatti.html": (
        '<p class="nota-modulo">I use your data only to reply. I do not share it.</p>',
        '<p class="nota-modulo">The message starts from your mail program. This site saves nothing and I use the data only to reply.</p>',
    ),
}

for nome, (vecchio, nuovo) in CAMBI.items():
    f = RADICE / nome
    testo = f.read_text(encoding="utf-8")
    if nuovo in testo:
        print("gia fatto:", nome)
        continue
    if testo.count(vecchio) != 1:
        sys.exit("trovato %d volte in %s" % (testo.count(vecchio), nome))
    f.write_text(testo.replace(vecchio, nuovo), encoding="utf-8")
    print("ok:", nome)
