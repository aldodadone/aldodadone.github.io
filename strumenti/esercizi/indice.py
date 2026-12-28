"""Dopo aver ricostruito le banche, aggiorna i conteggi mostrati nel sito:
`studenti/dati/indice.json` e i numeri scritti nelle pagine, che si leggono
anche prima che parta il JavaScript.

    python3 indice.py
"""

import json
import re
from pathlib import Path

STUDENTI = Path(__file__).resolve().parents[2] / 'studenti'


def main():
    percorso = STUDENTI / 'dati' / 'indice.json'
    indice = json.loads(percorso.read_text(encoding='utf-8'))
    casa = STUDENTI / 'index.html'
    testo_casa = casa.read_text(encoding='utf-8')
    for materia in indice['materie']:
        banca = json.loads((STUDENTI / 'dati' / f"{materia['id']}.json").read_text(encoding='utf-8'))
        quanti = {a['id']: len(a['esercizi']) for a in banca['argomenti']}
        for argomento in materia['argomenti']:
            argomento['n'] = quanti[argomento['id']]
        totale = sum(quanti.values())
        print(f"{materia['nome']}: {totale}")
        testo_casa = re.sub(rf'(data-conta="{materia["id"]}">)\d+', rf'\g<1>{totale}', testo_casa)
        pagina = STUDENTI / materia['cartella'] / 'index.html'
        testo = pagina.read_text(encoding='utf-8')
        pagina.write_text(re.sub(r'(class="dati-materia">)\d+', rf'\g<1>{totale}', testo), encoding='utf-8')
    casa.write_text(testo_casa, encoding='utf-8')
    percorso.write_text(json.dumps(indice, ensure_ascii=False, separators=(',', ':')), encoding='utf-8')


if __name__ == '__main__':
    main()
