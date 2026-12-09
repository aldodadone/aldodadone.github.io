"""Aggiunge due materiali didattici alla pagina Progetti (IT e EN)."""
from pathlib import Path

RADICE = Path.cwd()
NL = chr(10)

IT = '''      <article class="scheda larga"><p class="quando">Materiali didattici</p><h3>Due materiali per la classe</h3><p>Rispondono a due bisogni concreti: imparare il coreano e reagire al linguaggio discriminatorio in classe.</p>
        <div class="coppia">
          <div class="voce"><h4>한 걸음 더</h4><p>Manuale di coreano dal livello A2 al B2, con eserciziario. L’ho scritto io.</p></div>
          <div class="voce"><h4>«Cosa dici nei primi 30 secondi?»</h4><p>Guida per insegnanti su come reagire al linguaggio discriminatorio in classe.</p></div>
        </div></article>
'''

EN = '''      <article class="scheda larga"><p class="quando">Teaching materials</p><h3>Two materials for the classroom</h3><p>They answer two concrete needs: learning Korean and reacting to discriminatory language in class.</p>
        <div class="coppia">
          <div class="voce"><h4>한 걸음 더</h4><p>A Korean manual from A2 to B2, with a workbook. I wrote it.</p></div>
          <div class="voce"><h4>“What do you say in the first 30 seconds?”</h4><p>A guide for teachers on how to react to discriminatory language in class.</p></div>
        </div></article>
'''

ANCORA = {
    "progetti.html": ('    </div>' + NL + '    <p class="credito">', IT),
    "en/progetti.html": ('    </div>' + NL + '    <p class="credito">', EN),
}


def main():
    for nome, (ago, blocco) in ANCORA.items():
        p = RADICE / nome
        s = p.read_text(encoding="utf-8")
        if "한 걸음 더" in s:
            raise SystemExit("materiali già presenti: " + nome)
        if s.count(ago) != 1:
            raise SystemExit("punto di inserimento ambiguo: " + nome)
        s = s.replace(ago, blocco + ago, 1)
        p.write_text(s, encoding="utf-8")
    print("fatto")


if __name__ == "__main__":
    main()
