"""Le due forme usate dai moduli «_nuovi» di fisica, chimica e biologia."""

import math
import random
import re
from pathlib import Path

from comune import numero_it


def strumenti(b, gia_dette=()):
    """Restituisce serie (un tipo di problema su più dati) e quiz (domande di ragionamento).

    gia_dette: unità che si capiscono dalla domanda, senza scrivere «Rispondi in…».
    """

    def serie(arg, casi, f):
        a = b.argomento_esistente(arg)
        for i, caso in enumerate(casi):
            domanda, valore, unita, errori, spiega, passaggi = f(*caso)
            valore = round(valore, 9)
            completa = i % 3 == 0
            if completa and unita.startswith('·'):
                domanda += f' Scrivi solo il numero davanti a {unita.split()[1]}.'
            elif completa and unita and not unita.startswith(gia_dette):
                domanda += f' Rispondi in {unita}.'
            a.quantita(domanda, valore, unita, [round(e, 9) for e in errori if e > 0 or valore < 0], spiega, passaggi,
                       'completamento' if completa else 'scelta')

    def quiz(arg, voci):
        # quattro opzioni sbagliate scritte a mano: niente «Nessuna delle precedenti»
        a = b.argomento_esistente(arg)
        for domanda, giusta, sbagliate, spiega in voci:
            if len({giusta, *sbagliate}) != 5:
                raise ValueError(f'{arg}: servono cinque opzioni diverse: {domanda[:60]}')
            prima = len(a.esercizi)
            a._consegna(domanda, [giusta, *sbagliate], giusta, spiega, [], giusta)
            for e in a.esercizi[prima:]:
                e['r'] = 2  # ragionamento, ma più semplice di quello d'esame (1)

    return serie, quiz


# ------------------------------------------------------- quiz scritti a parole
#
# I file in «testi/» si leggono e si correggono senza toccare il codice:
#
#   # argomento
#   D domanda            una domanda di ragionamento
#   = risposta giusta
#   - quattro // opzioni // sbagliate // qui
#   S spiegazione
#
#   T unità | a b c | 1 2 3; 4 5 6      un problema su più dati
#   Q domanda con {a} e {b}
#   = a * b                              il conto
#   X a + b // a / b // b                gli errori tipici
#   S spiegazione con {r}
#   P passaggio // passaggio
#
#   V frase vera
#   F frase falsa | perché è falsa
#
# Fra graffe si può scrivere un conto: il risultato esce già all'italiana.
# Si aggiunge sempre in coda all'argomento: gli id dipendono dalla posizione.


def _pot(e):
    return '10' + str(e).translate(str.maketrans('-0123456789', '⁻⁰¹²³⁴⁵⁶⁷⁸⁹'))


_FUNZIONI = {'pot': _pot, 'log10': math.log10, 'sqrt': math.sqrt, 'mcm': math.lcm, 'mcd': math.gcd, 'round': round, 'abs': abs, 'min': min, 'max': max}


def _dato(testo):
    try:
        return int(testo)
    except ValueError:
        try:
            return float(testo)
        except ValueError:
            return testo.replace('_', ' ')


def _calcola(testo, valori):
    # solo i conti scritti nei nostri testi; ~ è la divisione intera, perché // separa le voci
    return eval(testo.replace('~', '//').strip(), {'__builtins__': {}}, {**_FUNZIONI, **valori})


_UNA = {'particelle': 'particella', 'diluizioni': 'diluizione'}


def _riempi(testo, valori):
    def conto(m):
        v = _calcola(m[1], valori)
        return numero_it(round(v, 9)) if isinstance(v, (int, float)) else str(v)
    testo = re.sub(r'\{([^{}]+)\}', conto, testo)
    return re.sub(r'(?<![\d,] )(?<![\d,.])1 (particelle|diluizioni)\b', lambda m: '1 ' + _UNA[m[1]], testo)


_GIA_DETTE = ('volte', 'molecole', 'subunità', 'nucleosomi', 'milioni', 'miliardi', 'ATP', 'amminoacidi', 'frammenti', 'mRNA',
              'genotipi', 'cromosomi', 'tonnellate', 'alberi', 'individui', 'casi', 'virus', 'elettroni', 'ioni', 'atomi',
              'gocce', 'palloncini', 'minuti', 'giorni')


def _blocchi(percorso):
    arg = None
    blocco = None
    for riga in percorso.read_text(encoding='utf-8').splitlines():
        if not riga.strip():
            continue
        segno, _, resto = riga.partition(' ')
        if segno == '#':
            if blocco:
                yield arg, blocco
            arg, blocco = resto.strip(), None
        elif segno in 'DTVF':
            if blocco:
                yield arg, blocco
            blocco = [(segno, resto.strip())]
        else:
            blocco.append((segno, resto.strip()))
    yield arg, blocco


_QUALI = {
    '': 'Nessuna', '1': 'Solo la 1', '2': 'Solo la 2', '3': 'Solo la 3', '12': 'Solo la 1 e la 2',
    '13': 'Solo la 1 e la 3', '23': 'Solo la 2 e la 3', '123': 'Tutte e tre',
}


def _terne(a, frasi, caso):
    """Ogni frase entra in due domande, ogni volta con compagne diverse."""
    gruppi = []
    viste = set()
    while len(gruppi) < 2 * len(frasi) // 3:
        ordine = caso.sample(range(len(frasi)), len(frasi))
        prova = [ordine[i:i + 3] for i in range(0, len(ordine), 3)]
        coppie = {frozenset(c) for g in prova for c in ((g[0], g[1]), (g[0], g[2]), (g[1], g[2]))}
        if any(len(g) < 3 for g in prova) or coppie & viste:
            continue
        viste |= coppie
        gruppi += prova
    for g in gruppi:
        terna = [frasi[i] for i in g]
        giusta = ''.join(str(i) for i, (vera, _, _) in enumerate(terna, 1) if vera)
        # gli errori più vicini: una frase giudicata male, poi due
        altre = [k for k in _QUALI if k != giusta]
        caso.shuffle(altre)
        altre.sort(key=lambda k: len(set(k) ^ set(giusta)))
        false = [f'La {i} è falsa: {perche}' for i, (vera, _, perche) in enumerate(terna, 1) if not vera]
        a._consegna('Quali di queste frasi sono vere? ' + ' '.join(f'({i}) {t}' for i, (_, t, _) in enumerate(terna, 1)),
                    [_QUALI[giusta], *(_QUALI[k] for k in altre[:4])], _QUALI[giusta],
                    ' '.join(false) if false else 'Sono vere tutte e tre.', [], _QUALI[giusta])


def da_testo(b, nome):
    serie, quiz = strumenti(b, _GIA_DETTE)
    frasi = {}
    for arg, blocco in _blocchi(Path(__file__).parent / 'testi' / f'{nome}.txt'):
        tipo, testa = blocco[0]
        voci = dict(blocco[1:])
        if tipo == 'D':
            quiz(arg, [(testa, voci['='], [x.strip() for x in voci['-'].split('//')], voci['S'])])
        elif tipo == 'T':
            unita, nomi, casi = (x.strip() for x in testa.split('|'))
            nomi = nomi.split()

            def f(*caso, voci=voci, nomi=nomi, unita=unita):
                valori = dict(zip(nomi, caso, strict=True))
                valori['r'] = round(_calcola(voci['='], valori), 9)
                return (_riempi(voci['Q'], valori), valori['r'], unita, [_calcola(x, valori) for x in voci['X'].split('//')],
                        _riempi(voci['S'], valori), [_riempi(p.strip(), valori) for p in voci['P'].split('//')])
            serie(arg, [tuple(_dato(x) for x in c.split()) for c in casi.split(';')], f)
        else:
            testo, _, perche = testa.partition(' | ')
            frasi.setdefault(arg, []).append((tipo == 'V', testo, perche))
    caso = random.Random(20261230)
    for arg, elenco in frasi.items():
        _terne(b.argomento_esistente(arg), elenco, caso)
