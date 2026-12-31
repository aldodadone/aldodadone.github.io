"""Mette insieme, materia per materia, le domande degli allenamenti, del semestre
filtro e delle università private: assegna a ognuna uno degli argomenti che il sito
ha già e scrive quante ce ne sono per livello in `studenti/dati/indice.json`.

    python3 strumenti/esercizi/raduna.py     (dopo le banche, prove.py e private.py)

L'argomento finisce nei file delle prove come `a`. Una volta scelto resta in
`argomenti.json`: i progressi di chi studia sono salvati argomento per argomento,
quindi non deve cambiare. Le domande nuove dicono da sole il loro argomento, con
una riga `@ argomento`; per le altre lo si riconosce dalle parole.
"""
import collections
import html
import json
import math
import re
import sys
from pathlib import Path

QUI = Path(__file__).resolve().parent
sys.path.insert(0, str(QUI.parent / 'simulazioni'))
DATI = QUI.parents[1] / 'studenti' / 'dati'
SCELTI = QUI / 'argomenti.json'
PROVE = ('', '-2', '-3', '-4', '-schede', '-ragionamento', '-teoria')

# Gli argomenti possibili per ogni unità del semestre filtro.
UNITA = {
    'fisica': {1: ['misure'], 2: ['cinematica', 'dinamica', 'energia'], 3: ['fluidi'], 4: ['onde'], 5: ['termodinamica'],
               6: ['elettricita', 'magnetismo'], 7: ['ottica']},
    'chimica': {1: ['materia', 'atomo', 'legami', 'moli', 'gas', 'termochimica'], 2: ['soluzioni'], 3: ['moli', 'equilibrio'],
                4: ['acidi', 'redox'], 5: ['organica'], 6: ['organica'], 7: ['organica']},
    'biologia': {1: ['biomolecole', 'cellula', 'microbi'], 2: ['genetica'], 3: ['genetica'], 4: ['genetica', 'ereditarieta'],
                 5: ['cellula', 'membrana', 'metabolismo'], 6: ['cellula'], 7: ['cellula']},
}
# Dove le parole ingannano: (materia, unità o 'p' per le private, che cosa si legge, argomento).
REGOLE = [
    ('fisica', 2, r'urt[ao]|quantità di moto|impuls', 'dinamica'),
    ('fisica', 2, r'potenza e la resist|leva|baricentro|molla', 'dinamica'),
    ('fisica', 2, r'^Quale moto|moto circolare|accelerazione media|velocità media|cade da fermo da', 'cinematica'),
    ('fisica', 2, r'Il lavoro$|La potenza$|energia', 'energia'),
    ('fisica', 6, r'Coulomb$|Il campo elettrico$|intensità di corrente$|polarizzazione$|N/C$|campo elettr', 'elettricita'),
    ('fisica', 'p', r'rimbalza|molla', 'dinamica'),
    ('fisica', 'p', r'velocità media', 'cinematica'),
    ('fisica', 'p', r'radioattiv', 'ottica'),
    ('chimica', 1, r'moli |massa molecolare', 'moli'),
    ('chimica', 1, r'^Quale formula|^Quale composto', 'legami'),
    ('chimica', 1, r'tensione', 'materia'),
    ('chimica', 1, r'^Quale grandezza termodinamica|spontanea|ΔH', 'termochimica'),
    ('chimica', 'p', r'ΔH > 0 e ΔS', 'termochimica'),
    ('chimica', 'p', r'^Quale di questi è un ossido', 'acidi'),
    ('biologia', 1, r'batter|virus|fag[oi]|virale', 'microbi'),
    ('biologia', 4, r'^Quale alterazione dei cromosomi|imprinting|trisomi', 'ereditarieta'),
    ('biologia', 5, r'respira|ATP sintasi|glicoli|catena di trasporto|Krebs|fotosint|clorofill', 'metabolismo'),
    ('biologia', 5, r'diffusione|osmo|pompa|canal[ei]|simport|antiport|colesterolo|doppio strato|fosfolipid|fluidità|giunzion|ipotonic|ipertonic|aquapor|gradiente|CFTR|desmosom', 'membrana'),
    ('biologia', 5, r'', 'cellula'),
    ('biologia', 'p', r'bile\?|trasporta la maggior parte dell’ossigeno|sinapsi|neurone|reticolo sarcoplasmatico|assorbimento dei nutrienti|fecondazione umana', 'animali'),
    ('biologia', 'p', r'batteriofago', 'microbi'),
    ('biologia', 'p', r'è un produttore', 'ecologia'),
    ('biologia', 'p', r'46 cromosomi', 'cellula'),
]
# Le schede in inglese, nell'ordine in cui stanno nei file.
SCHEDE_EN = {
    'fisica': 'misure dinamica dinamica cinematica dinamica fluidi termodinamica termodinamica elettricita elettricita '
              'magnetismo onde onde ottica ottica onde ottica energia dinamica',
    'chimica': 'atomo atomo atomo atomo atomo legami legami legami materia materia materia gas moli soluzioni moli equilibrio '
               'termochimica acidi acidi redox organica organica organica organica legami materia',
    'biologia': 'cellula cellula membrana biomolecole biomolecole metabolismo metabolismo cellula cellula ereditarieta genetica '
                'genetica genetica ereditarieta evoluzione evoluzione animali ecologia ecologia animali animali animali animali '
                'animali animali animali animali animali animali animali animali animali microbi animali microbi piante',
}
# I calcoli in inglese, per nome.
CALCOLI_EN = {
    'fisica': {'cinematica': 'average speed|km/h to m/s|acceleration|distance from rest|free fall speed|free fall height|centripetal acceleration',
               'dinamica': 'second law|resultant with friction|weight|spring|perpendicular forces|momentum|collision|lever',
               'energia': 'kinetic energy|potential energy|energy conservation|work|power',
               'fluidi': 'pressure|hydrostatic pressure|hydraulic press|buoyancy|continuity',
               'termodinamica': 'heating water|melting|mixing water|gas law|first law|efficiency|kelvin',
               'elettricita': 'Ohm|series|parallel|electric power|electric energy|charge|capacitor',
               'onde': 'wave speed|period|echo', 'ottica': 'refractive index|lens power|nuclear half-life'},
    'chimica': {'moli': 'mass to moles|moles to mass|molar mass|stoichiometry of water|stoichiometry of ammonia|mass from an equation|'
                        'percentage yield|percentage composition|hydrogen atoms|Avogadro',
                'soluzioni': 'molarity|moles in a volume|dilution|percentage by mass',
                'acidi': 'pH of a strong acid|pH of a strong base|titration', 'atomo': 'neutrons|electrons in ions|half-life',
                'redox': 'oxidation number', 'gas': 'Boyle|Charles|molar volume', 'materia': 'density'},
    'biologia': {'genetica': 'complementary bases|codons', 'cellula': 'cell divisions|chromosome numbers|magnification|real size',
                 'animali': 'cardiac output', 'biomolecole': 'energy in food', 'ereditarieta': 'one gene|two genes'},
}


def leggi(nome):
    percorso = DATI / f'{nome}.json'
    return json.loads(percorso.read_text(encoding='utf-8')) if percorso.exists() else None


def scrivi(nome, dati):
    (DATI / f'{nome}.json').write_text(json.dumps(dati, ensure_ascii=False, separators=(',', ':')), encoding='utf-8')


def testo(d):
    giusta = d['opzioni'][d['risposta']] if d.get('opzioni') else ' '.join(map(str, d.get('risposte', [])))
    return f"{d['domanda']} {giusta} {giusta} {d.get('spiegazione', '')}"


def parole(t):
    t = html.unescape(re.sub('<[^>]+>', ' ', t)).lower()
    return {p[:7] for p in re.findall(r'[a-zà-ù]{3,}', t)}


class Riconosci:
    """Le parole dicono l'argomento: si impara da domande che ce l'hanno già."""

    def __init__(self, esempi):
        self.conti = collections.defaultdict(collections.Counter)
        self.quanti = collections.Counter()
        for t, argomento in esempi:
            self.conti[argomento].update(parole(t))
            self.quanti[argomento] += 1

    def __call__(self, t, fra=None):
        note = [p for p in parole(t) if any(p in c for c in self.conti.values())]
        peso = lambda a: sum(math.log((self.conti[a][p] + .3) / (self.quanti[a] + .6)) for p in note)
        return max([a for a in (fra or self.conti) if self.quanti[a]], key=peso)


def regola(materia, dove, d):
    frase = f"{d['domanda']} {d['opzioni'][d['risposta']] if d.get('opzioni') else d['risposte'][0]}"
    return next((a for m, u, cerca, a in REGOLE if m == materia and u == dove and re.search(cerca, frase)), None)


def scegli(materia, scelti, banca):
    """Un argomento per ogni domanda delle prove che ancora non ce l'ha."""
    riconosci = Riconosci((testo(e), a['id']) for a in banca['argomenti'] for e in a['esercizi'])
    gruppi = collections.defaultdict(list)
    for coda in PROVE:
        for d in (leggi(f'simulazione/{materia}{coda}') or {'domande': []})['domande']:
            gruppi[d.get('tema', d['id'])].append(d)
    for gruppo in gruppi.values():
        for d in gruppo:
            if d['id'] not in scelti:
                scelti[d['id']] = d.get('a') or regola(materia, d['unita'], d) or riconosci(' '.join(map(testo, gruppo)), UNITA[materia][d['unita']])
    chiavi = {}
    for d in leggi(f'private/{materia}')['domande']:
        if d['id'] not in scelti:
            scelti[d['id']] = d.get('a') or regola(materia, 'p', d) or riconosci(testo(d))
        chiavi[d['chiave']] = scelti[d['id']]

    import inglese
    da_scheda = {}
    from motore import codice
    blocchi = (inglese.QUI / f'schede-{materia}.txt').read_text(encoding='utf-8').strip().split('\n\n')
    argomenti = SCHEDE_EN[materia].split()
    assert len(blocchi) == len(argomenti), (materia, len(blocchi), len(argomenti))
    quali = {b.split('\n')[0][2:].split(' | ')[0]: a for b, a in zip(blocchi, argomenti)}
    quali.update({f'calcolo|{c}': a for a, nomi in CALCOLI_EN[materia].items() for c in nomi.split('|')})
    for chiave, _ in inglese.domande(materia):
        quale = chiave if chiave in quali else chiave.split('|')[0]
        da_scheda[f'e-{materia[:3]}-{codice(chiave)[:6]}'] = quali[quale]
    inglesi = leggi(f'private/{materia}-en')['domande']
    note = lambda d: d.get('a') or chiavi.get(d['chiave']) or da_scheda.get(d['chiave'])
    in_inglese = Riconosci((testo(d), note(d)) for d in inglesi if note(d))
    for d in inglesi:
        if d['id'] not in scelti:
            scelti[d['id']] = note(d) or in_inglese(testo(d))


NUMERO = re.compile(r'^[−-]?\d[\d.,]*(?:\s*[·×]\s*10[⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+)?(?:\s*[^\s\d]{1,8}(?:[/·\s][^\s\d]{1,6}){0,2})?$')
DA_CONTARE = re.compile(r'\d|volte|moltiplica|probabilità|numero di ossidazione')


def segna_calcolo(d):
    """c: 1 se la risposta è un numero che si ricava dai dati e la domanda non è di ragionamento."""
    d.pop('c', None)
    giusta = str(d['opzioni'][d['risposta']] if 'opzioni' in d else (d.get('risposte') or [d.get('risposta')])[0])
    if not d.get('r') and NUMERO.match(giusta.strip()) and DA_CONTARE.search(d['domanda']):
        d['c'] = 1


def main():
    scelti = json.loads(SCELTI.read_text(encoding='utf-8')) if SCELTI.exists() else {}
    indice = leggi('indice')
    for voce in indice['materie']:
        materia = voce['id']
        banca = leggi(materia)
        if materia == 'matematica':
            scelti.update({d['id']: d['a'] for nome in ('matematica', 'matematica-en') for d in leggi(f'private/{nome}')['domande'] if 'a' in d})
        else:
            scegli(materia, scelti, banca)
        # l = [base, private, semestre filtro, private in inglese]; le domande che stanno
        # sia nel semestre filtro sia nelle private portano `u`, l'unità: sono le stesse
        conti = {a['id']: [len(a['esercizi']), 0, 0, 0, 0] for a in banca['argomenti']}
        unita = {}
        for coda in PROVE:
            dati = leggi(f'simulazione/{materia}{coda}')
            if not dati:
                continue
            for d in dati['domande']:
                d['a'] = scelti[d['id']]
                if '-r-' in d['id']:
                    d['r'] = 1  # ragionamento, scritte una per una
                segna_calcolo(d)
                unita[d['id']] = d['unita']
                conti[d['a']][2] += 1
            scrivi(f'simulazione/{materia}{coda}', dati)
        nomi = [(materia, 1), (f'{materia}-en', 3)] + ([('botanica', 1), ('botanica-en', 3)] if materia == 'biologia' else [])
        for nome, livello in nomi:
            dati = leggi(f'private/{nome}')
            if not dati:
                continue
            for d in dati['domande']:
                d['a'] = 'piante' if nome.startswith('botanica') else scelti[d['id']]
                if '-r-' in d['id'] or (d['id'].startswith('e-') and not d.get('serie')):
                    d['r'] = 1
                if materia != 'matematica':  # lì si calcola sempre: distinguerle le terrebbe fuori dalle prove
                    segna_calcolo(d)
                conti[d['a']][livello] += 1
                if d['id'] in unita:
                    d['u'] = unita[d['id']]
                    conti[d['a']][4] += 1
            scrivi(f'private/{nome}', dati)
        for a in voce['argomenti']:
            base, private, filtro, inglese_, comuni = conti[a['id']]
            a['l'] = [base, private, filtro, inglese_, comuni]
            a['n'] = base + private + filtro + inglese_ - comuni
            print(materia, a['id'], a['l'], a['n'])
    for nome in ('logica', 'logica-en'):
        dati = leggi(f'private/{nome}')
        for d in dati['domande']:
            segna_calcolo(d)
        scrivi(f'private/{nome}', dati)
    scrivi('indice', indice)
    SCELTI.write_text(json.dumps(dict(sorted(scelti.items())), ensure_ascii=False, indent=0), encoding='utf-8')


if __name__ == '__main__':
    main()
