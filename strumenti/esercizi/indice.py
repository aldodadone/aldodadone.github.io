"""Dopo aver ricostruito le banche o le prove, riunisce le domande (`raduna.py`) e
aggiorna i conteggi mostrati nel sito: `studenti/dati/indice.json` e i numeri scritti nelle pagine, che si leggono
anche prima che parta il JavaScript.

    python3 indice.py
"""

import json
import re
from pathlib import Path

import raduna

STUDENTI = Path(__file__).resolve().parents[2] / 'studenti'


def main():
    raduna.main()
    percorso = STUDENTI / 'dati' / 'indice.json'
    indice = json.loads(percorso.read_text(encoding='utf-8'))
    casa = STUDENTI / 'index.html'
    testo_casa = casa.read_text(encoding='utf-8')
    for materia in indice['materie']:
        totale = sum(a['n'] for a in materia['argomenti'])
        print(f"{materia['nome']}: {totale}")
        testo_casa = re.sub(rf'(data-conta="{materia["id"]}">)\d+', rf'\g<1>{totale}', testo_casa)
        pagina = STUDENTI / materia['cartella'] / 'index.html'
        testo = pagina.read_text(encoding='utf-8')
        pagina.write_text(re.sub(r'(class="dati-materia">)\d+', rf'\g<1>{totale}', testo), encoding='utf-8')
    casa.write_text(testo_casa, encoding='utf-8')


if __name__ == '__main__':
    main()
