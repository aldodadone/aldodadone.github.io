"""Costruisce le domande per i test delle università private in `studenti/dati/private/`.

Uso: python3 strumenti/simulazioni/private.py

Le domande nuove si scrivono in `private/*.txt`, un blocco per domanda separato da
una riga vuota: `?` domanda, `=` risposta giusta, `-` sbagliate, `!` spiegazione.
Dopo `~` c'è la stessa domanda in inglese; se mancano le opzioni valgono quelle
italiane, con il punto al posto della virgola. Un blocco che comincia con `~` è
solo in inglese. In `letture.txt` ogni brano comincia con `## lingua tipo | titolo`.

A biologia, chimica e fisica si aggiungono domande già presenti nella prova finale,
senza gli argomenti che le private non chiedono, e quelle del «Simulatore Medicina».
"""
import json
import random
import re
from pathlib import Path

from motore import codice
from seconda_prova import DATI

QUI = Path(__file__).parent / 'private'
FUORI = DATI.parent / 'private'
MATERIE = ('logica', 'biologia', 'chimica', 'fisica', 'matematica', 'religione', 'umanitaria', 'cultura', 'scientifico')

# temi da corso universitario, lontani dai programmi delle private
ESCLUSE = set('''
bio-18 bio-26 bio-28 bio2-17 bio2-18 bio2-20 bio2-25 bio2-26 bio2-29 bio2-30 bio3-04 bio3-15 bio3-16 bio3-17 bio3-18
bio3-26 bio4-15 bio4-16 bio4-17 bio4-20 bio4-26 bio4-30
bio-r-cd043955 bio-r-137ba14a bio-r-310b8f9a bio-r-8fc8f77a bio-r-dcfb9909 bio-r-6fabdfcd bio-r-2b7db09f
bio-r-b48ebf75 bio-r-8fb14623 bio-r-49158ef1 bio-r-5804ce8d
chi-21 chi2-20 chi2-21 chi3-24 chi3-25 chi4-20 chi4-23 chi4-24 chi4-25 chi4-28 chi-r-fcb51bbe chi-r-e863ab2b
chi-r-b08ab30f chi-r-a5210f19 chi-r-c0a4086a chi-r-1d5614e2
fis-12 fis-28 fis2-09 fis2-12 fis3-11 fis4-10 fis4-12 fis-r-055d0893 fis-r-90e76a64 fis-r-25ef8035 fis-r-943bd0f6
fis-r-341a2780 fis-r-01b84229
Q-0018 Q-0020 Q-0022 Q-0024 Q-0027 Q-0028 Q-0031 Q-0052 Q-0095
'''.split())


def in_inglese(t):
    return re.sub(r'(?<=\d),(?=\d)', '.', t)


def numero(t):
    """Il valore di un'opzione fatta di un numero ed eventualmente un'unità, altrimenti None."""
    m = re.fullmatch(r'([−+]?)([\d ]+(?:[.,]\d+)?)(?:/(\d+))?( ?[^\d]*)', t)
    if not m:
        return None
    n = float(m[2].replace(' ', '').replace(',', '.')) / float(m[3] or 1)
    return (-n if m[1] == '−' else n), m[4]


def leggi(righe):
    """Le righe di una domanda in una lingua."""
    d = {'sbagliate': []}
    for r in righe:
        segno, testo = r[0], r[2:].strip()
        assert r[1] == ' ' and testo, r
        if segno == '-':
            d['sbagliate'].append(testo)
        else:
            chiave = {'?': 'domanda', '=': 'giusta', '!': 'spiegazione'}[segno]
            assert chiave not in d, r
            d[chiave] = testo
    return d


def prepara(d, chiave, posto):
    opzioni = [d['giusta'], *d['sbagliate']]
    assert len(opzioni) == len(set(opzioni)) == 5, (d['domanda'], opzioni)
    valori = [numero(o) for o in opzioni]
    if all(valori) and len({u for _, u in valori}) == 1:
        # i numeri vanno in ordine crescente
        opzioni = [o for _, o in sorted(zip([v for v, _ in valori], opzioni))]
    else:
        altre = opzioni[1:]
        random.Random(chiave).shuffle(altre)
        opzioni = altre[:posto] + [d['giusta']] + altre[posto:]
    return {'id': f"{chiave}-{codice(d['domanda'])[:4]}", 'chiave': chiave, 'domanda': d['domanda'], 'opzioni': opzioni,
            'risposta': opzioni.index(d['giusta']), 'spiegazione': d['spiegazione']}


def posti(nome, quanti):
    p = [k % 5 for k in range(quanti)]
    random.Random(nome).shuffle(p)
    return p


def nuove(materia):
    blocchi = [b.split('\n') for b in (QUI / f'{materia}.txt').read_text(encoding='utf-8').strip().split('\n\n')]
    fuori = {'it': [], 'en': []}
    for righe, posto in zip(blocchi, posti(materia, len(blocchi))):
        taglio = righe.index('~') if '~' in righe else len(righe)
        it = leggi(righe[:taglio]) if taglio else None
        en = leggi(righe[taglio + 1:]) if taglio < len(righe) else None
        # la stessa domanda nelle due lingue ha la stessa chiave: in una prova ne entra una
        chiave = f"p-{materia[:3]}-{codice((it or en)['domanda'])}"
        if en and it and 'giusta' not in en:
            en.update(giusta=in_inglese(it['giusta']), sbagliate=[in_inglese(o) for o in it['sbagliate']])
        for lingua, d in (('it', it), ('en', en)):
            if d:
                fuori[lingua].append(prepara(d, chiave, posto))
    return fuori


def riprese(materia):
    """Domande a scelta già scritte a mano per la prova finale."""
    for coda in ('', '-2', '-3', '-4', '-ragionamento'):
        for d in json.loads((DATI / f'{materia}{coda}.json').read_text(encoding='utf-8'))['domande']:
            if d['tipo'] == 'scelta' and d['id'] not in ESCLUSE:
                yield {'chiave': d['id'], **{c: d[c] for c in ('id', 'domanda', 'opzioni', 'risposta', 'spiegazione')}}


def simulatore(materia):
    """Domande del «Simulatore Medicina» di Aldo."""
    for d in json.loads((QUI / 'simulatore.json').read_text(encoding='utf-8'))[materia]:
        if d['id'] not in ESCLUSE:
            yield {'chiave': d['id'], **d}


def letture():
    fuori = []
    pezzi = re.split(r'^## ', (QUI / 'letture.txt').read_text(encoding='utf-8'), flags=re.M)[1:]
    for pezzo in pezzi:
        testata, resto = pezzo.split('\n', 1)
        lingua, tipo, titolo = re.fullmatch(r'(it|en) (breve|lungo) \| (.+)', testata).groups()
        blocchi = resto.strip().split('\n\n')
        domande = [b.split('\n') for b in blocchi if b.startswith('? ')]
        chiave = f'brano-{codice(titolo)[:6]}'
        fuori.append({
            'id': chiave, 'lingua': lingua, 'tipo': tipo, 'titolo': titolo,
            'testo': [b for b in blocchi if not b.startswith('? ')],
            'domande': [prepara(leggi(r), f'{chiave}-{k + 1}', p) for k, (r, p) in enumerate(zip(domande, posti(titolo, len(domande))))],
        })
    return fuori


def scrivi(nome, dati):
    (FUORI / f'{nome}.json').write_text(json.dumps(dati, ensure_ascii=False, separators=(',', ':')), encoding='utf-8')


if __name__ == '__main__':
    FUORI.mkdir(exist_ok=True)
    for materia in MATERIE:
        gruppi = nuove(materia)
        if materia in ('biologia', 'chimica', 'fisica'):
            gruppi['it'] += [*riprese(materia), *simulatore(materia)]
        for lingua, domande in gruppi.items():
            assert len({d['id'] for d in domande}) == len(domande), materia
            if domande:
                scrivi(materia + ('-en' if lingua == 'en' else ''), {'domande': domande})
                print(materia, lingua, len(domande))
    brani = letture()
    scrivi('letture', {'brani': brani})
    for b in brani:
        print(b['lingua'], b['tipo'], b['titolo'], len(b['domande']), 'domande', sum(len(p.split()) for p in b['testo']), 'parole')
