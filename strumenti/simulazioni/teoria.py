"""Domande di teoria e ragionamento, le più difficili, scritte una per una.

Stanno in `teoria/{materia}-{filtro,private}.txt` (più `chimica-calcoli` e `matematica-en`), un blocco per domanda:
`@ argomento unità` (o `p` per le private, `c` per quelle dirette, senza ragionamento), `?` domanda, `=` giusta, `-` sbagliate,
`!` spiegazione. Quelle del semestre filtro finiscono in
`studenti/dati/simulazione/{materia}-teoria.json`, le altre le prende `private.py`.

    python3 strumenti/simulazioni/teoria.py && python3 strumenti/simulazioni/private.py
    python3 strumenti/esercizi/indice.py
"""
import json
import random
from pathlib import Path

from motore import codice
from seconda_prova import DATI

QUI = Path(__file__).parent / 'teoria'


def leggi(nome):
    percorso = QUI / f'{nome}.txt'
    if not percorso.exists():
        return
    for blocco in percorso.read_text(encoding='utf-8').strip().split('\n\n'):
        testata, *righe = blocco.split('\n')
        argomento, unita = testata.removeprefix('@ ').split()
        d = {s: [r[2:] for r in righe if r[0] == s] for s in '?=-!'}
        assert [len(d[s]) for s in '?=-!'] == [1, 1, 4, 1] and len({*d['='], *d['-']}) == 5, blocco
        yield {'a': argomento, 'unita': unita, 'domanda': d['?'][0], 'giusta': d['='][0], 'sbagliate': d['-'], 'spiegazione': d['!'][0]}


def opzioni(d):
    """Il posto della risposta giusta dipende dal testo: aggiungere domande non sposta le altre."""
    voci = [d['giusta'], *d['sbagliate']]
    random.Random(d['domanda']).shuffle(voci)
    return voci


def private(materia, coda='private'):
    for d in leggi(f'{materia}-{coda}'):
        voci = opzioni(d)
        chiave = f"t-{materia[:3]}-{codice(d['domanda'])}"
        yield {'id': chiave, 'chiave': chiave, 'domanda': d['domanda'], 'opzioni': voci, 'risposta': voci.index(d['giusta']),
               'spiegazione': d['spiegazione'], 'a': d['a'], **({'r': 1} if d['unita'] == 'p' else {})}


if __name__ == '__main__':
    for materia in ('biologia', 'chimica', 'fisica'):
        fuori = []
        for d in leggi(f'{materia}-filtro'):
            voci = opzioni(d)
            fuori.append({'id': f"{materia[:3]}-t-{codice(d['domanda'])}", 'unita': int(d['unita']), 'tipo': 'scelta', 'domanda': d['domanda'],
                          'opzioni': voci, 'risposta': voci.index(d['giusta']), 'spiegazione': d['spiegazione'], 'a': d['a'], 'r': 1})
        assert len({d['id'] for d in fuori}) == len(fuori)
        (DATI / f'{materia}-teoria.json').write_text(json.dumps({'domande': fuori}, ensure_ascii=False, separators=(',', ':')), encoding='utf-8')
        print(materia, len(fuori))
