"""Costruisce le domande per i test delle università private in `studenti/dati/private/`.

Uso: python3 strumenti/simulazioni/private.py

Le domande nuove si scrivono in `private/*.txt`, un blocco per domanda separato da
una riga vuota: `?` domanda, `=` risposta giusta, `-` sbagliate, `!` spiegazione.
Dopo `~` c'è la stessa domanda in inglese; se mancano le opzioni valgono quelle
italiane, con il punto al posto della virgola. Un blocco che comincia con `~` è
solo in inglese. In `letture.txt` ogni brano comincia con `## lingua tipo | titolo`.
Le domande di logica con le figure sono in `figure.py`. La maggior parte di quelle
di scienze in inglese nasce in `inglese.py`.

A biologia, chimica e fisica si aggiungono quelle della prova finale e del
«Simulatore Medicina» che stanno al livello delle superiori (`TENUTE`).
"""
import html
import csv
import json
import random
import re
from pathlib import Path

import figure
import inglese
import teoria
from motore import codice
from seconda_prova import DATI

QUI = Path(__file__).parent / 'private'
FUORI = DATI.parent / 'private'
MATERIE = ('logica', 'biologia', 'botanica', 'chimica', 'fisica', 'matematica', 'religione', 'umanitaria', 'cultura', 'scientifico')

# Il semestre filtro ha domande da università: gli argomenti coincidono in parte con
# quelli delle private, la difficoltà no. Si tengono solo quelle scelte a una a una
# perché bastano le superiori.
TENUTE = set('''
bio-01 bio-03 bio-11 bio-12 bio-13 bio-15 bio-16 bio-17 bio-19 bio-20 bio2-01 bio2-03 bio2-06 bio2-11 bio2-12 bio2-13
bio2-16 bio2-24 bio2-28 bio3-01 bio3-07 bio3-11 bio3-12 bio3-13 bio3-20 bio3-28 bio4-01 bio4-03 bio4-04 bio4-06 bio4-07
bio4-11 bio4-13 bio4-18 bio4-28 bio4-29
bio-r-ef1d39cf bio-r-f2374345 bio-r-9823f249 bio-r-7727e27e bio-r-b4d474ae bio-r-0f937f86 bio-r-4ce7487d bio-r-6e1afe28
bio-r-18feac8d bio-r-92389927 bio-r-3a986ef1 bio-r-af331b1b bio-r-9c242290 bio-r-47895be8 bio-r-5384c357 bio-r-7d1fcb0b
bio-r-82ce9272 bio-r-21705ce6 bio-r-85d8549f bio-r-82ae1c34
chi-01 chi-02 chi-03 chi-06 chi-11 chi-12 chi-14 chi-16 chi-19 chi-20 chi-22 chi-23 chi-25 chi-27 chi-28 chi-29
chi2-01 chi2-02 chi2-03 chi2-06 chi2-08 chi2-11 chi2-12 chi2-14 chi2-15 chi2-19 chi2-22 chi2-23 chi2-24 chi2-25
chi3-01 chi3-02 chi3-03 chi3-06 chi3-14 chi3-15 chi3-19 chi3-27 chi3-28
chi4-01 chi4-02 chi4-03 chi4-08 chi4-11 chi4-12 chi4-14 chi4-15 chi4-16 chi4-19 chi4-22 chi4-27 chi4-29
chi-r-3ec8fa43 chi-r-65c75065 chi-r-e86ddc0b chi-r-d9d41040 chi-r-1b76be27 chi-r-2d8e2c5d chi-r-44a2e9ff chi-r-272be31e
chi-r-41f0c863 chi-r-b3ab88bd chi-r-6aa81282 chi-r-c913167d chi-r-6bffdbc0 chi-r-23f96a6b chi-r-65323548 chi-r-71bdb1e7
chi-r-23b0df65 chi-r-279cd72c chi-r-00987c07
fis-01 fis-02 fis-03 fis-04 fis-05 fis-09 fis-10 fis-11 fis-15 fis-16 fis-17 fis-18 fis-19 fis-22 fis-23 fis-24 fis-25
fis-29 fis-30 fis2-01 fis2-02 fis2-03 fis2-04 fis2-05 fis2-10 fis2-11 fis2-15 fis2-17 fis2-18 fis2-19 fis2-22 fis2-23
fis2-24 fis2-25 fis2-28 fis2-29 fis2-30 fis3-01 fis3-02 fis3-03 fis3-04 fis3-05 fis3-09 fis3-10 fis3-12 fis3-15 fis3-16
fis3-17 fis3-18 fis3-19 fis3-22 fis3-23 fis3-24 fis3-25 fis3-28 fis3-29 fis3-30 fis4-01 fis4-02 fis4-03 fis4-04 fis4-05
fis4-09 fis4-11 fis4-15 fis4-16 fis4-17 fis4-18 fis4-19 fis4-22 fis4-23 fis4-24 fis4-25 fis4-28 fis4-29 fis4-30
fis-r-cda5bcf9 fis-r-944c2ea8 fis-r-e7117386 fis-r-087ada7a fis-r-e383954f fis-r-3690cd36 fis-r-bde11a00 fis-r-39aaf1dd
fis-r-7b2e79b5 fis-r-4fe06ea2 fis-r-f85c14be fis-r-d5199e31 fis-r-69fd82f6 fis-r-20b9b0ce fis-r-55508e29 fis-r-37145a26
fis-r-7df0cc72 fis-r-5d535836 fis-r-afc7d204 fis-r-c2a5f6f3 fis-r-a5cedf3a fis-r-14537f5b fis-r-efc142bb fis-r-48e6b029
fis-r-eda9acb9 fis-r-36467c4e fis-r-96663e73 fis-r-24e9f800 fis-r-e519646d fis-r-9dcba2be fis-r-7f267c0c fis-r-75400a1f
Q-0003 Q-0004 Q-0008 Q-0013 Q-0014 Q-0015 Q-0017 Q-0030 Q-0032
Q-0034 Q-0035 Q-0036 Q-0041 Q-0044 Q-0045 Q-0051 Q-0055 Q-0056 Q-0061 Q-0062
Q-0065 Q-0067 Q-0068 Q-0069 Q-0071 Q-0072 Q-0074 Q-0076 Q-0077 Q-0078 Q-0083 Q-0084 Q-0086 Q-0087 Q-0089 Q-0090 Q-0092
Q-0093 Q-0094
'''.split())


def in_inglese(t):
    return re.sub(r'(?<=\d),(?=\d)', '.', t)


def numero(t):
    """Il valore di un'opzione fatta di un numero ed eventualmente un'unità, altrimenti None."""
    m = re.fullmatch(r'([−+]?)([\d ]+(?:[.,]\d+)?)(?:/(\d+))?( ?[^\d]*)', t)
    if not m:
        return None
    n = float(m[2].replace(' ', '').replace(',', '.')) / float(m[3] or 1)
    return (-n if m[1] == '−' else n), m[4].strip()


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


def con_figure():
    """Le domande disegnate in `figure.py`: `figura` sta sopra le risposte, `figure` sono le risposte."""
    fuori = {'it': [], 'en': []}
    tutte = figure.domande()
    for (nome, *versioni), posto in zip(tutte, posti('figure', len(tutte))):
        for lingua, d in zip(('it', 'en'), versioni):
            pronta = prepara(d, f'f-{nome}', posto)
            if 'figura' in d:
                pronta['figura'] = d['figura']
            if 'disegni' in d:
                pronta['figure'] = [d['disegni'][o] for o in pronta['opzioni']]
            fuori[lingua].append(pronta)
    return fuori


def altre_inglesi(materia):
    """Le domande solo inglesi di `inglese.py`; quelle nate dalla stessa scheda hanno la stessa chiave."""
    testo = (inglese.QUI / f'ragionamento-{materia}.txt').read_text(encoding='utf-8')
    scritte = [leggi(b.split('\n')) for b in testo.strip().split('\n\n')]
    tutte = [(d['domanda'], d, {}) for d in scritte] + [(k, d, {'serie': True}) for k, d in inglese.domande(materia)]
    return [{**prepara(d, f'e-{materia[:3]}-{codice(k)[:6]}', posto), **segno}
            for (k, d, segno), posto in zip(tutte, posti(f'en-{materia}', len(tutte)))]


def riprese(materia):
    """Domande a scelta già scritte a mano per la prova finale."""
    for coda in ('', '-2', '-3', '-4', '-ragionamento'):
        for d in json.loads((DATI / f'{materia}{coda}.json').read_text(encoding='utf-8'))['domande']:
            if d['tipo'] == 'scelta' and d['id'] in TENUTE:
                yield {'chiave': d['id'], **{c: d[c] for c in ('id', 'domanda', 'opzioni', 'risposta', 'spiegazione')}}


def simulatore(materia):
    """Domande del «Simulatore Medicina» di Aldo."""
    for d in json.loads((QUI / 'simulatore.json').read_text(encoding='utf-8'))[materia]:
        if d['id'] in TENUTE:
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


def brani_humanitas():
    """La banca di brani di Aldo (Academic Literacy): 100 testi con 5 domande l'uno.

    Metà sono riduzioni di articoli di eLife con licenza CC BY: autori e fonte vanno
    sempre mostrati. Dieci file da dieci, così ogni prova ne scarica uno solo.
    """
    pulisci = lambda t: re.sub(r'_(\w+)_', r'\1', html.unescape(re.sub(r'<[^>]+>', '', t))).strip()
    brani = []
    with open(QUI / 'en' / 'brani-humanitas.csv', encoding='utf-8-sig', newline='') as f:
        for r in csv.DictReader(f):
            if r['passageText']:
                testo, _, piede = r['passageText'].partition('<p style')
                b = {'lingua': 'en', 'tipo': 'lungo', 'titolo': r['passageTitle'], 'testo': [pulisci(p) for p in re.findall(r'<p>(.*?)</p>', testo, re.S)], 'domande': []}
                if piede:
                    b['fonte'] = dict(zip(('testo', 'link', 'url', 'licenza'), re.fullmatch(
                        r'[^>]*>(Adapted from .+?, eLife \(\d+\)), <a href="([^"]+)">.*?Licence: <a href="([^"]+)">([^<]+)</a>.*', piede, re.S).groups()))
                brani.append((r['passageId'], b))
            assert brani[-1][0] == r['passageId'], r['id']
            brani[-1][1]['domande'].append({
                'domanda': pulisci(r['stem']), 'opzioni': [pulisci(r[x]) for x in 'ABCDE'],
                'risposta': 'ABCDE'.index(r['answer']), 'spiegazione': pulisci(r['explanation'])})
    # i due gruppi, articoli e testi originali, si alternano in ogni file
    file = [[] for _ in range(10)]
    for k, (_, b) in enumerate(brani):
        quale = file[k % 10]
        quale.append({'id': f'al-{k % 10}-{len(quale)}', **b})
        for j, d in enumerate(b['domande']):
            d['id'] = d['chiave'] = f"{quale[-1]['id']}-{j + 1}"
    return file


def scrivi(nome, dati):
    (FUORI / f'{nome}.json').write_text(json.dumps(dati, ensure_ascii=False, separators=(',', ':')), encoding='utf-8')


if __name__ == '__main__':
    FUORI.mkdir(exist_ok=True)
    for materia in MATERIE:
        gruppi = nuove(materia)
        if materia in ('biologia', 'chimica', 'fisica'):
            gruppi['it'] += [*riprese(materia), *simulatore(materia)]
            gruppi['en'] += altre_inglesi(materia)
        gruppi['it'] += [*teoria.private(materia), *teoria.private(materia, 'calcoli')]
        gruppi['en'] += teoria.private(materia, 'en')
        if materia == 'logica':
            for lingua, disegnate in con_figure().items():
                gruppi[lingua] += disegnate
        for lingua, domande in gruppi.items():
            assert len({d['id'] for d in domande}) == len(domande), materia
            if domande:
                scrivi(materia + ('-en' if lingua == 'en' else ''), {'domande': domande})
                print(materia, lingua, len(domande))
    brani = letture()
    scrivi('letture', {'brani': brani})
    for k, dieci in enumerate(brani_humanitas()):
        scrivi(f'letture-humanitas-{k}', {'brani': dieci})
        brani += dieci
    for b in brani:
        print(b['lingua'], b['tipo'], b['titolo'], len(b['domande']), 'domande', sum(len(p.split()) for p in b['testo']), 'parole')
