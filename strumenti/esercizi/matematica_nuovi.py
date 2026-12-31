"""Problemi di tipo nuovo per ogni argomento di matematica.

Ogni funzione descrive un tipo di problema e si prova su più dati. Restituisce
la domanda, la risposta, l'idea che la spiega e i passaggi con i numeri veri.
"""

import math
import re
from fractions import Fraction
from itertools import combinations

from matematica_comune import apice


def n(x, d=4):
    """Numero all'italiana, con il segno meno vero."""
    t = f'{round(x, d):.{d}f}'.rstrip('0').rstrip('.') if not isinstance(x, int) else str(x)
    return ('0' if t in ('-0', '') else t).replace('.', ',').replace('-', '−')


def par(x):
    """Un numero negativo dentro un conto vuole le parentesi."""
    return f'({n(x)})' if x < 0 else n(x)


def poli(*c):
    """poli(2, -3, 1) → 2x² − 3x + 1."""
    grado = len(c) - 1
    pezzi = []
    for k, a in enumerate(c):
        if a == 0:
            continue
        e = grado - k
        lettera = '' if e == 0 else 'x' if e == 1 else 'x' + apice(e)
        modulo = n(abs(a)) if abs(a) != 1 or e == 0 else ''
        pezzi.append((' + ' if a > 0 else ' − ') + modulo + lettera if pezzi else ('−' if a < 0 else '') + modulo + lettera)
    return ''.join(pezzi) or '0'


def val(c, x):
    v = 0
    for a in c:
        v = v * x + a
    return v


def pulisci(t):
    """Toglie gli 1 che a mano non si scrivono: 1k → k, 4/1 → 4, √(9) → √9."""
    t = re.sub(r'(?<![\d,/])1([kx])', r'\1', t)
    t = re.sub(r'(\d)/1(?![\d,])', r'\1', t)
    t = re.sub(r'√\((\d+)\)', r'√\1', t)
    return t.replace('/(1x)', '/x').replace('/(x)', '/x').replace('8¹', '8').replace('4¹', '4')


def den(b):
    """Il denominatore: x oppure (3x)."""
    return 'x' if b == 1 else f'({b}x)'


def aggiungi(m):
    argomenti = {a.id: a for a in m.argomenti}

    def serie(arg, casi, f):
        for caso in casi:
            domanda, valore, spiega, passaggi = f(*caso)
            if isinstance(valore, Fraction):
                valore = int(valore) if valore.denominator == 1 else float(valore)
            if isinstance(valore, float):
                valore = int(round(valore)) if abs(valore - round(valore)) < 1e-9 else round(valore, 6)
                if abs(round(valore, 2) - valore) > 1e-9:
                    domanda += ' Arrotonda a due decimali.'
            argomenti[arg].numero(domanda, valore, spiegazione=pulisci(spiega), passaggi=[pulisci(p) for p in passaggi])

    def quiz(arg, voci):
        for domanda, giusta, sbagliate, spiega in voci:
            prima = len(argomenti[arg].esercizi)
            argomenti[arg].scelta(domanda, [giusta, *sbagliate], giusta, spiega, [])
            for e in argomenti[arg].esercizi[prima:]:
                e['r'] = 2  # ragionamento, ma più semplice di quello d'esame (1)

    # ================================================================ insiemi
    A = 'insiemi'

    def f(a, b, c, ab, ac, bc, abc):
        r = a + b + c - ab - ac - bc + abc
        return (f'In una scuola {a} persone studiano inglese, {b} francese e {c} spagnolo. {ab} studiano inglese e francese, {ac} inglese e spagnolo, {bc} francese e spagnolo, {abc} tutte e tre le lingue. Quante persone studiano almeno una lingua?',
                r, f'Si sommano i tre gruppi, si tolgono le coppie contate due volte e si rimette chi studia tutto: il totale è {r}.',
                [f'{a} + {b} + {c} = {a + b + c}.', f'Si tolgono le coppie: {a + b + c} − {ab + ac + bc} = {a + b + c - ab - ac - bc}.', f'Chi studia tutte e tre le lingue è stato tolto una volta di troppo: + {abc} = {r}.'])
    serie(A, [(40, 30, 20, 12, 8, 6, 3), (50, 35, 25, 15, 10, 8, 4), (28, 22, 18, 9, 7, 5, 2), (60, 45, 30, 20, 12, 10, 5), (36, 24, 16, 10, 6, 4, 1), (70, 50, 40, 25, 18, 14, 8), (33, 27, 21, 11, 9, 7, 5), (80, 60, 45, 30, 20, 15, 10)], f)

    def f(tot, a, b, ab):
        r = tot - (a + b - ab)
        return (f'In un gruppo di {tot} persone {a} suonano uno strumento, {b} cantano e {ab} fanno tutte e due le cose. Quante persone non fanno né l’una né l’altra?',
                r, f'Chi fa almeno una cosa è {a} + {b} − {ab} = {a + b - ab}; gli altri sono {r}.',
                [f'Chi suona o canta: {a} + {b} − {ab} = {a + b - ab}.', f'{tot} − {a + b - ab} = {r}.'])
    serie(A, [(50, 20, 25, 8), (30, 12, 15, 5), (100, 45, 38, 17), (80, 30, 42, 12), (64, 28, 31, 11), (120, 55, 60, 25), (45, 18, 22, 9), (90, 41, 36, 14), (75, 33, 29, 13), (200, 95, 80, 40)], f)

    def f(a, b, ab):
        r = a + b - 2 * ab
        return (f'L’insieme A ha {a} elementi, B ne ha {b} e {ab} sono in comune. Quanti elementi stanno in uno solo dei due insiemi?',
                r, f'Da ciascun insieme si tolgono gli elementi comuni: {a - ab} + {b - ab} = {r}.',
                [f'Solo in A: {a} − {ab} = {a - ab}.', f'Solo in B: {b} − {ab} = {b - ab}.', f'In tutto {r}.'])
    serie(A, [(12, 9, 4), (20, 15, 6), (18, 18, 7), (25, 14, 9), (30, 22, 10), (11, 16, 3), (40, 28, 13), (9, 8, 8)], f)

    def f(a, b):
        return (f'L’insieme A ha {a} elementi e l’insieme B ne ha {b}. Quante coppie ordinate contiene il prodotto cartesiano A × B?',
                a * b, f'Ogni elemento di A si accoppia con tutti quelli di B: {a} · {b} = {a * b}.',
                [f'Un elemento di A forma {b} coppie.', f'Gli elementi di A sono {a}: {a} · {b} = {a * b}.'])
    serie(A, [(3, 4), (5, 6), (7, 3), (8, 5), (12, 4), (9, 9), (15, 2), (6, 11)], f)

    def f(p, su, giu):
        r = p * (100 + su) * (100 - giu) / 10000
        return (f'Un prezzo di {p} euro aumenta del {su}% e poi viene scontato del {giu}%. Quanto diventa, in euro?',
                r, f'Le due percentuali si applicano una dopo l’altra, su valori diversi: il prezzo finale è {n(r)} euro.',
                [f'Dopo l’aumento: {p} · {n(1 + su / 100)} = {n(p * (100 + su) / 100)}.', f'Dopo lo sconto: {n(p * (100 + su) / 100)} · {n(1 - giu / 100)} = {n(r)}.'])
    serie(A, [(100, 20, 20), (200, 10, 10), (50, 40, 20), (80, 25, 20), (150, 20, 50), (400, 5, 10), (120, 50, 25), (60, 30, 10), (250, 20, 15), (500, 8, 25)], f)

    def f(a, b):
        r = a * 100 / b
        return (f'{a} è quale percentuale di {b}?', r, f'Si divide {a} per {b} e si moltiplica per 100: {n(r)}%.',
                [f'{a} : {b} = {n(a / b)}.', f'{n(a / b)} · 100 = {n(r)}%.'])
    serie(A, [(12, 48), (18, 60), (45, 150), (7, 35), (30, 40), (66, 120), (9, 72), (27, 180), (150, 120), (84, 240)], f)

    def f(prima, dopo):
        r = (dopo - prima) * 100 / prima
        verbo = 'aumentato' if r > 0 else 'diminuito'
        return (f'Un valore passa da {prima} a {dopo}. Di quanto è {verbo}, in percentuale? Scrivi solo il numero, senza segno.',
                abs(r), f'La variazione si confronta con il valore di partenza: {abs(dopo - prima)} su {prima}, cioè {n(abs(r))}%.',
                [f'Variazione: {abs(dopo - prima)}.', f'{abs(dopo - prima)} : {prima} · 100 = {n(abs(r))}%.'])
    serie(A, [(50, 65), (80, 60), (120, 150), (200, 170), (40, 70), (250, 200), (16, 20), (500, 460), (64, 80), (90, 63)], f)

    def f(k):
        d = [i for i in range(1, k + 1) if k % i == 0]
        return (f'Quanti divisori positivi ha il numero {k}, contando anche 1 e {k}?', len(d),
                f'I divisori di {k} sono {", ".join(map(str, d))}: {len(d)} in tutto.',
                ['I divisori vanno a coppie: se a divide il numero, anche il quoziente lo divide.', f'Coppie: {"; ".join(f"{i} · {k // i}" for i in d if i * i <= k)}.'])
    serie(A, [(12,), (18,), (24,), (36,), (28,), (40,), (60,), (48,), (49,), (64,), (72,), (90,)], f)

    def f(a, b):
        return (f'Qual è il resto della divisione di {a} per {b}?', a % b, f'{a} = {b} · {a // b} + {a % b}, quindi il resto è {a % b}.',
                [f'Il multiplo di {b} più vicino, senza superare {a}, è {b} · {a // b} = {b * (a // b)}.', f'{a} − {b * (a // b)} = {a % b}.'])
    serie(A, [(47, 6), (100, 7), (85, 9), (123, 11), (250, 12), (199, 15), (76, 13), (310, 8), (500, 17), (1000, 9)], f)

    def f(base, e):
        ciclo = []
        for k in range(1, 5):
            c = base ** k % 10
            if c in ciclo:
                break
            ciclo.append(c)
        r = base ** e % 10
        return (f'Con quale cifra finisce {base}{apice(e)}?', r,
                f'Le ultime cifre delle potenze di {base} si ripetono: {", ".join(map(str, ciclo))}. All’esponente {e} corrisponde {r}.',
                [f'Il ciclo delle ultime cifre è lungo {len(ciclo)}.', f'{e} diviso {len(ciclo)} dà resto {e % len(ciclo)}: si legge la cifra corrispondente (con resto 0 è l’ultima del ciclo).', f'La cifra è {r}.'])
    serie(A, [(2, 10), (3, 15), (7, 20), (2, 33), (3, 42), (7, 11), (8, 14), (4, 25), (9, 18), (8, 31)], f)

    def f(a, b, cosa):
        r = a * b // math.gcd(a, b)
        return (f'{cosa[0]} ogni {a} minuti e {cosa[1]} ogni {b} minuti. Partono insieme adesso: fra quanti minuti ripartiranno insieme?',
                r, f'Serve il più piccolo multiplo comune di {a} e {b}, cioè {r}.',
                [f'Multipli di {max(a, b)}: {", ".join(str(max(a, b) * k) for k in range(1, r // max(a, b) + 1))}.', f'Il primo divisibile anche per {min(a, b)} è {r}.'])
    bus = ('Un autobus parte', 'un tram')
    treno = ('Una navetta parte', 'un treno')
    serie(A, [(12, 18, bus), (15, 20, treno), (8, 14, bus), (10, 25, treno), (9, 12, bus), (16, 24, treno), (14, 21, bus), (20, 30, treno)], f)

    def f(a, b, cosa):
        r = math.gcd(a, b)
        return (f'Vuoi dividere {a} {cosa[0]} e {b} {cosa[1]} in pacchetti tutti uguali, senza avanzi. Qual è il numero massimo di pacchetti?',
                r, f'Il numero dei pacchetti deve dividere sia {a} sia {b}: il più grande è il massimo comune divisore, {r}.',
                [f'Massimo comune divisore di {a} e {b}: {r}.', f'In ogni pacchetto vanno {a // r} {cosa[0]} e {b // r} {cosa[1]}.'])
    serie(A, [(24, 36, ('matite', 'penne')), (45, 60, ('biscotti', 'caramelle')), (48, 80, ('quaderni', 'gomme')), (72, 54, ('mele', 'pere')), (90, 126, ('garze', 'cerotti')), (64, 96, ('libri', 'segnalibri')), (75, 105, ('tazze', 'piattini')), (84, 140, ('fogli', 'buste'))], f)

    def f(voti, obiettivo):
        k = len(voti) + 1
        r = obiettivo * k - sum(voti)
        return (f'Hai preso {", ".join(n(v) for v in voti)}. Quale voto ti serve alla prossima prova per avere la media di {n(obiettivo)}?',
                r, f'Con {k} voti e media {n(obiettivo)} la somma deve essere {n(obiettivo * k)}: manca {n(r)}.',
                [f'Somma da raggiungere: {n(obiettivo)} · {k} = {n(obiettivo * k)}.', f'Somma attuale: {n(sum(voti))}.', f'{n(obiettivo * k)} − {n(sum(voti))} = {n(r)}.'])
    serie(A, [((6, 7), 7), ((5, 6, 7), 6.5), ((24, 27, 22), 25), ((8, 6, 7, 6), 7), ((18, 25), 23), ((26, 28, 24), 27), ((5, 5, 8), 6), ((20, 24, 27, 25), 25), ((7, 9), 8), ((22, 30, 26), 26.5)], f)

    def f(v1, c1, v2, c2):
        r = Fraction(v1 * c1 + v2 * c2, c1 + c2)
        return (f'Un esame da {c1} crediti è finito con {v1} e uno da {c2} crediti con {v2}. Qual è la media pesata sui crediti?',
                r, f'Ogni voto conta quanto i suoi crediti: la media è {n(float(r), 2)}.',
                [f'{v1} · {c1} + {v2} · {c2} = {v1 * c1 + v2 * c2}.', f'Crediti: {c1} + {c2} = {c1 + c2}.', f'{v1 * c1 + v2 * c2} : {c1 + c2} ≈ {n(float(r), 2)}.' if float(r) != round(float(r), 2) else f'{v1 * c1 + v2 * c2} : {c1 + c2} = {n(float(r), 2)}.'])
    serie(A, [(24, 6, 30, 12), (18, 8, 26, 8), (28, 5, 22, 10), (30, 9, 21, 3), (25, 6, 27, 6), (20, 12, 29, 6), (23, 10, 28, 5), (27, 7, 24, 14)], f)

    def f(valori):
        o = sorted(valori)
        k = len(o)
        r = o[k // 2] if k % 2 else (o[k // 2 - 1] + o[k // 2]) / 2
        return (f'Qual è la mediana dei valori {"; ".join(map(str, valori))}?', r,
                f'Messi in ordine sono {"; ".join(map(str, o))}: ' + (f'quello centrale è {r}.' if k % 2 else f'i due centrali sono {o[k // 2 - 1]} e {o[k // 2]} e la loro media è {n(r)}.'),
                [f'Ordine crescente: {"; ".join(map(str, o))}.', 'Si prende il valore al centro.' if k % 2 else 'Con un numero pari di valori si fa la media dei due al centro.'])
    serie(A, [((7, 3, 9, 5, 1),), ((12, 4, 8, 20),), ((15, 11, 18, 11, 13, 20, 9),), ((2, 9, 4, 7, 5, 6),), ((30, 21, 25),), ((8, 8, 3, 10, 6),), ((14, 2, 10, 5),), ((100, 1, 3, 2, 4),)], f)

    def f(tot, a, b):
        r = tot * a // (a + b)
        return (f'{tot} euro si dividono fra due persone in parti proporzionali a {a} e {b}. Quanti euro riceve chi ha la parte da {a}?',
                r, f'Le parti sono in tutto {a + b} e ognuna vale {tot // (a + b)} euro.',
                [f'{tot} : ({a} + {b}) = {tot // (a + b)} euro per parte.', f'{tot // (a + b)} · {a} = {r} euro.'])
    serie(A, [(100, 2, 3), (240, 5, 3), (180, 4, 5), (350, 3, 4), (720, 7, 5), (90, 1, 8), (660, 6, 5), (420, 2, 5)], f)

    def f(p1, g1, p2):
        r = Fraction(p1 * g1, p2)
        return (f'{p1} persone finiscono un lavoro in {g1} giorni. Con lo stesso ritmo, quanti giorni servono a {p2} persone?',
                r, f'Il lavoro totale è lo stesso, {p1 * g1} giornate, diviso fra più o meno persone.',
                [f'{p1} · {g1} = {p1 * g1} giornate di lavoro.', f'{p1 * g1} : {p2} = {n(float(r))} giorni.'])
    serie(A, [(6, 10, 4), (8, 15, 12), (5, 12, 10), (9, 8, 6), (4, 21, 7), (12, 5, 15), (3, 20, 8), (10, 18, 9)], f)

    def f(a, b, c):
        # 2^a · 4^b : 8^c
        r = a + 2 * b - 3 * c
        return (f'Se 2{apice(a)} · 4{apice(b)} : 8{apice(c)} = 2ᵏ, quanto vale k?', r,
                f'Si scrive tutto in base 2: 4 = 2² e 8 = 2³, quindi k = {a} + {2 * b} − {3 * c} = {r}.',
                [f'4{apice(b)} = 2{apice(2 * b)} e 8{apice(c)} = 2{apice(3 * c)}.', f'{a} + {2 * b} − {3 * c} = {r}.'])
    serie(A, [(5, 2, 1), (3, 4, 2), (7, 1, 2), (10, 3, 4), (4, 5, 3), (6, 6, 5), (2, 7, 2), (9, 2, 3)], f)

    def f(k, r):
        return (f'√{k * k * r} si può scrivere come k√{r}. Quanto vale k?', k, f'{k * k * r} = {k * k} · {r} e √{k * k} = {k}, che esce dalla radice.',
                [f'Si cerca un quadrato che divide {k * k * r}: {k * k} · {r}.', f'√{k * k} = {k}.'])
    serie(A, [(6, 2), (5, 3), (4, 5), (3, 7), (7, 2), (2, 11), (10, 3), (8, 2), (9, 5), (12, 3)], f)

    def f(k):
        r = math.factorial(k)
        return (f'In quanti modi diversi {k} persone possono mettersi in fila?', r,
                f'Per il primo posto ci sono {k} scelte, per il secondo {k - 1} e così via: {k}! = {r}.',
                ['A ogni posto le scelte diminuiscono di una.', f'{" · ".join(str(i) for i in range(k, 0, -1))} = {r}.'])
    serie(A, [(3,), (4,), (5,), (6,), (7,)], f)

    def f(k, p):
        r = math.comb(k, p)
        num = ' · '.join(str(k - i) for i in range(p))
        den = ' · '.join(str(i) for i in range(p, 0, -1))
        return (f'In quanti modi si possono scegliere {p} persone da un gruppo di {k}, se l’ordine non conta?', r,
                f'Si contano le scelte in ordine e si divide per i modi di riordinare le {p} persone: {r}.',
                [f'Scelte in ordine: {num} = {math.perm(k, p)}.', f'Ogni gruppo è stato contato {den} = {math.factorial(p)} volte.', f'{math.perm(k, p)} : {math.factorial(p)} = {r}.'])
    serie(A, [(5, 2), (6, 2), (8, 2), (10, 2), (6, 3), (7, 3), (9, 3), (10, 3), (12, 2), (8, 4)], f)

    def f(somma):
        casi = [(i, somma - i) for i in range(1, 7) if 1 <= somma - i <= 6]
        return (f'Lanciando due dadi, in quanti dei 36 casi possibili la somma è {somma}?', len(casi),
                f'I casi sono {", ".join(f"({a}; {b})" for a, b in casi)}: {len(casi)}.',
                ['I due dadi si distinguono: (1; 2) e (2; 1) sono casi diversi.', f'Si contano {len(casi)} coppie.'])
    serie(A, [(5,), (6,), (7,), (8,), (9,), (10,), (4,), (11,)], f)

    def f(r1, b1, v):
        tot = r1 + b1 + v
        return (f'In un sacchetto ci sono {r1} palline rosse, {b1} blu e {v} verdi. Qual è la probabilità, in percentuale, di pescarne una che non sia rossa?',
                Fraction((b1 + v) * 100, tot), f'Le palline non rosse sono {b1 + v} su {tot}.',
                [f'Non rosse: {b1} + {v} = {b1 + v}.', f'{b1 + v} : {tot} · 100 = {n((b1 + v) * 100 / tot)}%.'])
    serie(A, [(4, 3, 3), (5, 10, 5), (2, 4, 2), (12, 6, 7), (6, 5, 9), (8, 20, 12), (15, 3, 2), (10, 10, 5)], f)

    def f(scala, cm):
        r = scala * cm / 100000
        return (f'Su una cartina in scala 1 : {scala} due luoghi distano {n(cm)} cm. Quanti chilometri li separano davvero?', r,
                f'Ogni centimetro ne vale {scala}: {n(cm)} cm diventano {n(r)} km.',
                [f'{n(cm)} · {scala} = {n(scala * cm)} cm.', f'In un chilometro ci sono 100000 cm: {n(r)} km.'])
    serie(A, [(50000, 6), (25000, 8), (100000, 3.5), (200000, 4), (10000, 15), (500000, 2.4), (25000, 12), (50000, 9)], f)

    def f(k):
        return (f'Quanto vale la somma dei numeri interi da 1 a {k}?', k * (k + 1) // 2,
                f'Accoppiando il primo con l’ultimo ogni coppia fa {k + 1}: la somma è {k} · {k + 1} : 2 = {k * (k + 1) // 2}.',
                [f'La somma è n(n + 1) : 2 con n = {k}.', f'{k * (k + 1)} : 2 = {k * (k + 1) // 2}.'])
    serie(A, [(10,), (20,), (30,), (50,), (100,), (15,), (40,), (25,)], f)

    quiz(A, [
        ('Qual è la negazione di «Tutti gli studenti hanno superato l’esame»?', 'Almeno uno studente non ha superato l’esame', ['Nessuno studente ha superato l’esame', 'Tutti gli studenti hanno fallito l’esame', 'Pochi studenti hanno superato l’esame'], 'Per smentire «tutti» basta un solo caso contrario, non serve che lo siano tutti.'),
        ('Qual è la negazione di «Nessun numero della lista è pari»?', 'Almeno un numero della lista è pari', ['Tutti i numeri della lista sono pari', 'Tutti i numeri della lista sono dispari', 'La lista non contiene numeri'], '«Nessuno» si smentisce trovandone almeno uno.'),
        ('Se «Se piove, la strada è bagnata» è vera, quale frase è sicuramente vera?', 'Se la strada non è bagnata, non piove', ['Se la strada è bagnata, piove', 'Se non piove, la strada non è bagnata', 'La strada è bagnata solo se piove'], 'La strada può bagnarsi anche in altri modi; invece se fosse piovuto sarebbe bagnata per forza.'),
        ('Un prezzo aumenta del 10% e poi cala del 10%. Rispetto all’inizio è:', 'Più basso dell’1%', ['Uguale', 'Più alto dell’1%', 'Più basso del 10%'], 'Lo sconto si calcola sul prezzo già aumentato: 1,1 · 0,9 = 0,99.'),
        ('Quale numero è irrazionale?', '√5', ['√9', '0,333…', '22/7'], '√5 non è il quadrato di nessuna frazione; gli altri si scrivono tutti come frazione.'),
        ('Se a è pari e b è dispari, quale espressione è sempre dispari?', 'a + b', ['a · b', 'a + 2b', '2a + 2b'], 'Pari più dispari fa sempre dispari; gli altri risultati sono tutti divisibili per 2.'),
        ('Quale frazione è più grande?', '7/8', ['5/6', '3/4', '6/7'], 'A tutte manca un solo pezzo per arrivare a 1, e a 7/8 manca il pezzo più piccolo, 1/8.'),
        ('Se 0 < x < 1, quale numero è il più grande?', '1/x', ['x', 'x²', '√x'], 'Per un numero fra 0 e 1 il quadrato rimpicciolisce, la radice ingrandisce ma resta sotto 1, il reciproco supera 1.'),
        ('Quale uguaglianza è falsa per alcuni valori di a e b?', '(a + b)² = a² + b²', ['(ab)² = a²b²', '(a − b)² = (b − a)²', '(a + b)(a − b) = a² − b²'], 'Manca il doppio prodotto 2ab: con a = b = 1 si avrebbe 4 = 2.'),
        ('Se A ∩ B = A, che cosa si può dire?', 'A è contenuto in B', ['B è contenuto in A', 'A e B non hanno elementi comuni', 'A è vuoto'], 'Se la parte comune è tutto A, ogni elemento di A sta anche in B.'),
        ('Quale numero è divisibile sia per 3 sia per 4?', '132', ['114', '128', '142'], '1 + 3 + 2 = 6 è multiplo di 3 e 32 è multiplo di 4.'),
        ('Raddoppiando il lato di un quadrato, l’area:', 'Diventa quattro volte più grande', ['Raddoppia', 'Diventa otto volte più grande', 'Aumenta di 2'], 'L’area dipende dal quadrato del lato: 2² = 4.'),
        ('Se aumentano tutti i valori di una lista di 5, la media:', 'Aumenta di 5', ['Resta uguale', 'Aumenta di 5 diviso il numero dei valori', 'Si moltiplica per 5'], 'La somma cresce di 5 per ogni valore, e dividendo per il loro numero resta 5.'),
        ('Un valore molto più grande degli altri cambia soprattutto:', 'La media', ['La mediana', 'La moda', 'Il numero dei dati'], 'La media usa la grandezza di tutti i valori, la mediana solo la loro posizione.'),
    ])

    # ============================================================== equazioni
    A = 'equazioni'

    def f(x, diff, tra):
        somma = 2 * (x + tra) + diff
        return (f'Fra {tra} anni l’età di Noor e quella di Sam, che ha {diff} anni in più, faranno insieme {somma}. Quanti anni ha oggi Noor?', x,
                f'Se Noor ha x anni, Sam ne ha x + {diff}: fra {tra} anni la somma è 2x + {diff + 2 * tra} = {somma}.',
                [f'(x + {tra}) + (x + {diff + tra}) = {somma}.', f'2x = {somma - diff - 2 * tra}, quindi x = {x}.'])
    serie(A, [(12, 4, 3), (15, 6, 5), (20, 3, 10), (9, 5, 2), (30, 8, 4), (18, 10, 6), (25, 2, 7), (7, 11, 1)], f)

    def f(b, k):
        p = 2 * (b + b + k)
        return (f'Un rettangolo ha il perimetro di {p} cm e la base supera l’altezza di {k} cm. Quanto misura l’altezza, in cm?', b,
                f'Detta h l’altezza, la base è h + {k} e il perimetro 4h + {2 * k} = {p}.',
                [f'2(h + h + {k}) = {p}.', f'4h = {p - 2 * k}, quindi h = {b} cm.'])
    serie(A, [(5, 3), (8, 4), (12, 5), (7, 6), (10, 2), (15, 7), (9, 9), (6, 11)], f)

    def f(x):
        return (f'La somma di tre numeri interi consecutivi è {3 * x + 3}. Qual è il più piccolo?', x,
                f'I numeri sono x, x + 1 e x + 2: 3x + 3 = {3 * x + 3}.', [f'3x = {3 * x}.', f'x = {x}; i numeri sono {x}, {x + 1} e {x + 2}.'])
    serie(A, [(4,), (11,), (20,), (32,), (47,), (15,), (60,), (99,)], f)

    def f(a, pa, b, pb):
        return (f'Al cinema {a + b} persone pagano in tutto {a * pa + b * pb} euro. L’intero costa {pa} euro e il ridotto {pb}. Quanti sono i biglietti interi?', a,
                f'Se fossero tutti ridotti l’incasso sarebbe {(a + b) * pb} euro; ogni intero aggiunge {pa - pb} euro.',
                [f'{a * pa + b * pb} − {(a + b) * pb} = {a * (pa - pb)} euro in più.', f'{a * (pa - pb)} : {pa - pb} = {a} interi.'])
    serie(A, [(20, 9, 30, 6), (15, 10, 25, 7), (40, 8, 10, 5), (12, 12, 18, 8), (35, 9, 45, 5), (8, 11, 12, 6), (50, 7, 30, 4), (22, 10, 28, 6)], f)

    def f(x1, x2):
        s, p = x1 + x2, x1 * x2
        return (f'Le soluzioni di {poli(1, -s, p)} = 0 sono due numeri reali. Quanto vale la loro somma?', s,
                f'In x² + bx + c = 0 la somma delle soluzioni è −b, cioè {n(s)}.',
                [f'b = {n(-s)}, quindi la somma è {n(s)}.', f'Controprova: le soluzioni sono {n(x1)} e {n(x2)}.'])
    serie(A, [(3, 8), (-2, 7), (5, 9), (-4, -6), (1, 12), (-9, 3), (6, 11), (-5, 10), (4, 13), (-7, 2)], f)

    def f(x1, x2):
        s, p = x1 + x2, x1 * x2
        return (f'Senza risolverla, quanto vale il prodotto delle soluzioni di {poli(2, -2 * s, 2 * p)} = 0?', p,
                f'In ax² + bx + c = 0 il prodotto delle soluzioni è c : a = {n(2 * p)} : 2 = {n(p)}.',
                [f'a = 2 e c = {n(2 * p)}.', f'c : a = {n(p)}.'])
    serie(A, [(2, 5), (-3, 4), (6, 7), (-2, -8), (1, 9), (-6, 5), (3, 10), (-1, 12)], f)

    def f(k):
        return (f'Per quale valore positivo di k l’equazione x² + kx + {k * k // 4} = 0 ha una sola soluzione?', k,
                f'Serve il discriminante nullo: k² − 4 · {k * k // 4} = 0.',
                [f'k² = {k * k}.', f'Il valore positivo è k = {k}; la soluzione doppia è x = {n(-k // 2)}.'])
    serie(A, [(4,), (6,), (8,), (10,), (12,), (14,), (18,), (20,)], f)

    def f(a, x0, c):
        # a x² + k x + c = 0 con soluzione x0
        k = Fraction(-(a * x0 * x0 + c), x0)
        return (f'x = {n(x0)} è una soluzione di {poli(a, 0, 0)} + kx {"+" if c > 0 else "−"} {abs(c)} = 0. Quanto vale k?', k,
                f'Si mette {n(x0)} al posto di x e si ricava k.',
                [f'{a} · {par(x0)}² + k · {par(x0)} {"+" if c > 0 else "−"} {abs(c)} = 0.', f'{n(a * x0 * x0 + c)} {"+" if x0 > 0 else "−"} {abs(x0)}k = 0.', f'k = {n(float(k))}.'])
    serie(A, [(1, 2, 6), (2, 1, -7), (1, -3, 12), (3, 2, -4), (1, 5, -10), (2, -1, 5), (1, 4, 8), (2, 3, -6)], f)

    def f(p, q):
        # x⁴ − (p+q)x² + pq = 0
        r = sum(2 if z > 0 else 1 if z == 0 else 0 for z in {p, q})
        return (f'Quante soluzioni reali distinte ha l’equazione {poli(1, 0, -(p + q), 0, p * q)} = 0?', r,
                f'Con t = x² si trovano t = {n(p)} e t = {n(q)}: un t positivo dà due valori di x, uno negativo nessuno.',
                [f'{poli(1, -(p + q), p * q).replace("x", "t")} = 0 ha soluzioni {n(p)} e {n(q)}.', f'Tornando a x si contano {r} soluzioni.'])
    serie(A, [(1, 4), (4, 9), (-1, 4), (-4, 9), (-1, -4), (0, 9), (1, 16), (-9, 25), (-2, -3), (0, -4)], f)

    def f(a, b):
        x = b * b - a
        return (f'Risolvi √(x {"+" if a > 0 else "−"} {abs(a)}) = {b}. Quanto vale x?', x, f'Elevando al quadrato x {"+" if a > 0 else "−"} {abs(a)} = {b * b}, quindi x = {n(x)}.',
                [f'x {"+" if a > 0 else "−"} {abs(a)} = {b}² = {b * b}.', f'x = {n(x)}; sostituendo, la radice torna {b}.'])
    serie(A, [(3, 4), (-5, 2), (7, 3), (-1, 6), (12, 5), (-8, 1), (20, 4), (-9, 7)], f)

    def f(a, b, c):
        x = Fraction(a, c - b)
        return (f'Risolvi {a}/x + {b} = {c}. Quanto vale x?', x, f'{a}/x = {n(c - b)}, quindi x = {a} : {par(c - b)} = {n(float(x))}.',
                [f'Si porta {b} dall’altra parte: {a}/x = {n(c - b)}.', f'x = {n(float(x))}, diverso da 0 come serve.'])
    serie(A, [(12, 1, 4), (10, 3, 5), (18, 2, 8), (20, 7, 2), (6, 1, 5), (24, 5, 11), (15, 9, 4), (9, 2, 6)], f)

    def f(base, a, e):
        x = e - a
        return (f'Risolvi {base}^(x {"+" if a > 0 else "−"} {abs(a)}) = {base ** e}. Quanto vale x?', x,
                f'{base ** e} = {base}{apice(e)}: gli esponenti devono essere uguali.',
                [f'x {"+" if a > 0 else "−"} {abs(a)} = {e}.', f'x = {n(x)}.'])
    serie(A, [(2, 1, 5), (3, 2, 4), (2, -3, 4), (5, 1, 3), (10, -2, 3), (2, 4, 6), (3, -1, 3), (4, 2, 3)], f)

    def f(base, p, q):
        k = base ** p // q
        return (f'Risolvi log in base {base} di x + log in base {base} di {q} = {p}. Quanto vale x?', k,
                f'La somma dei logaritmi è il logaritmo del prodotto: {q}x = {base}{apice(p)} = {base ** p}.',
                [f'{q}x = {base ** p}.', f'x = {k}.'])
    serie(A, [(2, 5, 4), (2, 6, 8), (3, 4, 9), (10, 2, 5), (10, 3, 4), (6, 2, 9), (2, 7, 16), (5, 3, 25)], f)

    def f(a, b):
        r = [k for k in range(-60, 60) if abs(k - a) < b]
        return (f'Quanti numeri interi soddisfano |x {"−" if a > 0 else "+"} {abs(a)}| < {b}?', len(r),
                f'La distanza da {n(a)} è minore di {b}: {n(a - b)} < x < {n(a + b)}, estremi esclusi.',
                [f'Il primo intero è {n(r[0])}, l’ultimo {n(r[-1])}.', f'Sono {len(r)}.'])
    serie(A, [(3, 4), (5, 2), (-2, 6), (10, 7), (-6, 3), (1, 9), (8, 5), (-4, 10)], f)

    def f(x1, x2):
        r = x2 - x1 + 1
        return (f'Quanti numeri interi soddisfano {poli(1, -(x1 + x2), x1 * x2)} ≤ 0?', r,
                f'La parabola è rivolta verso l’alto e sta sotto lo zero fra le due soluzioni, {n(x1)} e {n(x2)}, estremi compresi.',
                [f'Le soluzioni dell’equazione sono {n(x1)} e {n(x2)}.', f'Da {n(x1)} a {n(x2)} ci sono {r} interi.'])
    serie(A, [(1, 5), (-2, 3), (2, 9), (-4, 4), (-7, -1), (0, 6), (3, 4), (-5, 2)], f)

    def f(a, b, c):
        # a − b x > c : massimo intero
        lim = Fraction(a - c, b)
        r = math.ceil(lim) - 1
        return (f'Qual è il più grande numero intero che soddisfa {a} − {b}x > {n(c)}?', r,
                f'Dividendo per −{b} il verso si inverte: x < {n(float(lim), 2)}.',
                [f'−{b}x > {n(c - a)}.', f'x < {n(float(lim), 2)}: il più grande intero è {n(r)}.'])
    serie(A, [(20, 3, 2), (15, 2, 4), (7, 4, -9), (30, 7, 1), (5, 2, 11), (40, 6, 4), (12, 5, -8), (9, 4, 1)], f)

    def f(v1, v2, t):
        return (f'Due treni partono nello stesso momento da due città lontane {(v1 + v2) * t} km e si vengono incontro a {v1} e {v2} km/h. Dopo quante ore si incontrano?', t,
                f'Ogni ora si avvicinano di {v1 + v2} km.', [f'{v1} + {v2} = {v1 + v2} km all’ora.', f'{n((v1 + v2) * t)} : {v1 + v2} = {n(t)} ore.'])
    serie(A, [(80, 100, 2), (90, 70, 1.5), (120, 80, 2.5), (60, 60, 4), (110, 90, 3), (75, 85, 0.5), (140, 100, 2), (50, 70, 3.5)], f)

    def f(a, b):
        r = Fraction(a * b, a + b)
        return (f'Un rubinetto riempie una vasca in {a} ore, un altro in {b} ore. Aperti insieme, in quante ore la riempiono?', r,
                f'In un’ora riempiono 1/{a} + 1/{b} della vasca, quindi servono {n(float(r), 2)} ore.',
                [f'1/{a} + 1/{b} = {Fraction(a + b, a * b)}.', f'Il tempo è il reciproco: {r} ore.'])
    serie(A, [(3, 6), (4, 12), (6, 12), (10, 15), (2, 6), (5, 20), (4, 4), (12, 24), (20, 30), (8, 24)], f)

    def f(x, y, z):
        return (f'Tre numeri x, y e z soddisfano x + y = {x + y}, y + z = {y + z} e x + z = {x + z}. Quanto vale x?', x,
                f'Sommando le tre uguaglianze si ha 2(x + y + z) = {2 * (x + y + z)}; dal totale {x + y + z} si toglie y + z.',
                [f'x + y + z = {x + y + z}.', f'{x + y + z} − {y + z} = {n(x)}.'])
    serie(A, [(2, 5, 8), (4, 9, 1), (10, 3, 6), (7, 7, 2), (12, 15, 20), (1, 6, 11), (30, 12, 5), (8, 14, 3)], f)

    def f(ml, p1, p2):
        # aggiungere acqua a una soluzione p1% per averla p2%
        r = Fraction(ml * p1, p2) - ml
        return (f'Quanti millilitri di acqua bisogna aggiungere a {ml} mL di una soluzione al {p1}% per portarla al {p2}%?', r,
                f'La sostanza sciolta resta la stessa, cambia il volume totale: {n(float(r + ml))} mL.',
                [f'Sostanza: {ml} · {p1}% = {n(ml * p1 / 100)}.', f'Volume finale: {n(ml * p1 / 100)} : {n(p2 / 100)} = {n(float(r + ml))} mL.', f'Acqua: {n(float(r))} mL.'])
    serie(A, [(200, 10, 5), (100, 20, 8), (300, 12, 9), (500, 6, 4), (150, 30, 10), (250, 16, 5), (400, 15, 12), (80, 25, 4)], f)

    quiz(A, [
        ('Quale equazione ha come soluzioni 2 e −5?', 'x² + 3x − 10 = 0', ['x² − 3x − 10 = 0', 'x² + 7x + 10 = 0', 'x² − 3x + 10 = 0'], '(x − 2)(x + 5) = x² + 3x − 10: la somma delle soluzioni, −3, cambia segno davanti a x.'),
        ('Quale equazione ha come soluzioni 3 e 4?', 'x² − 7x + 12 = 0', ['x² + 7x + 12 = 0', 'x² − 12x + 7 = 0', 'x² − x − 12 = 0'], 'La somma è 7 e il prodotto 12: x² − 7x + 12 = 0.'),
        ('Dividendo entrambi i membri di x² = 5x per x si trova x = 5. Che cosa si è perso?', 'La soluzione x = 0', ['La soluzione x = −5', 'La soluzione x = 1', 'Niente, è l’unica soluzione'], 'Per dividere per x bisogna supporre x ≠ 0: conviene scrivere x(x − 5) = 0.'),
        ('L’equazione √x = −3 nei numeri reali:', 'Non ha soluzioni', ['Ha soluzione x = 9', 'Ha soluzione x = −9', 'Ha due soluzioni'], 'La radice quadrata reale non è mai negativa; elevando al quadrato si crea la falsa soluzione 9.'),
        ('Il sistema x + y = 4 e 2x + 2y = 8:', 'Ha infinite soluzioni', ['Non ha soluzioni', 'Ha una sola soluzione', 'Ha due soluzioni'], 'La seconda equazione è il doppio della prima: dice la stessa cosa.'),
        ('Il sistema x + y = 4 e 2x + 2y = 9:', 'Non ha soluzioni', ['Ha infinite soluzioni', 'Ha una sola soluzione', 'Ha due soluzioni'], 'Se x + y fa 4, il doppio fa 8 e non 9: le due rette sono parallele.'),
        ('La disequazione x² + 4 > 0 è vera:', 'Per ogni numero reale', ['Solo per x > 0', 'Per nessun numero reale', 'Per x < −2 e x > 2'], 'Un quadrato non è mai negativo e, sommando 4, il risultato è sempre positivo.'),
        ('Quale disequazione è equivalente a −2x > 6?', 'x < −3', ['x > −3', 'x < 3', 'x > 3'], 'Dividendo per un numero negativo il verso si inverte.'),
        ('Se il discriminante di un’equazione di secondo grado è negativo, la parabola corrispondente:', 'Non tocca l’asse delle ascisse', ['Passa per l’origine', 'È tangente all’asse delle ascisse', 'Taglia l’asse delle ascisse in due punti'], 'Le soluzioni reali sono i punti in cui la parabola incontra l’asse x: qui non ce ne sono.'),
        ('Se 3a = 2b, con a e b diversi da zero, quanto vale a/b?', '2/3', ['3/2', '6', '1/6'], 'Si divide per 3b: a/b = 2/3.'),
        ('Da 1/f = 1/p + 1/q si ricava che f vale:', 'pq/(p + q)', ['p + q', '(p + q)/pq', '(p + q)/2'], '1/f = (p + q)/pq, e rovesciando la frazione si trova f.'),
        ('Una macchina costa il 20% in più di un’altra. La seconda costa meno della prima di circa:', '16,7%', ['20%', '25%', '80%'], 'Se la seconda costa 100 la prima costa 120: 20 su 120 è circa il 16,7%.'),
    ])

    # =============================================================== funzioni
    A = 'funzioni'

    def f(x1, y1, mm, x2):
        q, y2 = y1 - mm * x1, y1 + mm * (x2 - x1)
        return (f'Una retta passa per ({n(x1)}; {n(y1)}) e ({n(x2)}; {n(y2)}). In quale punto dell’asse y taglia? Scrivi l’ordinata.', q,
                f'Il coefficiente angolare è {n(mm)}; da y = mx + q si ricava q = {n(q)}.',
                [f'm = ({n(y2)} − {par(y1)}) : ({n(x2)} − {par(x1)}) = {n(mm)}.', f'q = {n(y1)} − {par(mm)} · {par(x1)} = {n(q)}.'])
    serie(A, [(1, 5, 2, 3), (2, 1, 3, 4), (1, 4, -1, 5), (-1, 2, 4, 1), (3, 7, 1, 6), (2, -3, -2, 5), (-2, 0, 3, 2), (4, 9, 2, 1), (1, -1, 5, 2), (5, 0, -3, 3)], f)

    def f(mm):
        r = Fraction(-1) / Fraction(mm)
        return (f'Una retta ha coefficiente angolare {n(float(mm))}. Quanto vale quello di una retta perpendicolare?', r,
                'Due rette perpendicolari hanno coefficienti angolari con prodotto −1.', [f'm · {par(float(mm))} = −1.', f'm = {n(float(r))}.'])
    serie(A, [(2,), (-4,), (5,), (-0.5,), (0.25,), (-1,), (-0.2,), (8,), (-10,), (0.4,)], f)

    def f(m1, q1, m2, q2):
        x = Fraction(q2 - q1, m1 - m2)
        return (f'Le rette y = {poli(m1, q1)} e y = {poli(m2, q2)} si incontrano in un punto. Quanto vale la sua ascissa?', x,
                'Nel punto comune le due ordinate sono uguali: si uguagliano le espressioni.',
                [f'{poli(m1, q1)} = {poli(m2, q2)}.', f'{poli(m1 - m2, 0)} = {n(q2 - q1)}, quindi x = {n(float(x))}.'])
    serie(A, [(2, 1, 1, 4), (3, -2, 1, 6), (-1, 5, 1, 1), (4, 0, 2, 7), (1, 3, -2, 9), (5, -4, 3, 0), (-2, 8, 2, -4), (3, 7, -1, -5), (6, 2, 2, 10), (-3, 1, 1, -7)], f)

    def f(a, b, c):
        xv = Fraction(-b, 2 * a)
        yv = val((a, b, c), xv)
        tipo = 'minimo' if a > 0 else 'massimo'
        return (f'Qual è il valore {tipo} assunto da f(x) = {poli(a, b, c)}?', yv,
                f'La parabola è rivolta verso {"l’alto" if a > 0 else "il basso"}: il {tipo} è l’ordinata del vertice.',
                [f'Ascissa del vertice: {n(float(xv))}.', f'f({n(float(xv))}) = {n(float(yv))}.'])
    serie(A, [(1, -4, 7), (1, 6, 2), (-1, 2, 5), (2, -8, 3), (-1, 10, -9), (1, -2, -8), (-2, 4, 1), (3, 6, 0), (1, -10, 30), (-3, 12, -5)], f)

    def f(x1, x2):
        return (f'Quanto sono distanti fra loro i due punti in cui y = {poli(1, -(x1 + x2), x1 * x2)} taglia l’asse delle ascisse?', x2 - x1,
                f'I punti sono le soluzioni dell’equazione y = 0: {n(x1)} e {n(x2)}.',
                [f'(x {"−" if x1 > 0 else "+"} {abs(x1)})(x {"−" if x2 > 0 else "+"} {abs(x2)}) = 0.', f'{n(x2)} − {par(x1)} = {x2 - x1}.'])
    serie(A, [(1, 4), (-2, 5), (-6, -1), (3, 10), (-4, 8), (2, 7), (-3, 3), (-9, 2)], f)

    def f(n0, k, ore, passo):
        r = n0 * k ** (ore // passo)
        parola = {2: 'raddoppia', 3: 'triplica'}[k]
        return (f'Una coltura di {n0} batteri {parola} ogni {passo} ore. Quanti batteri ci sono dopo {ore} ore?', r,
                f'In {ore} ore ci sono {ore // passo} periodi: si moltiplica per {k}{apice(ore // passo)}.',
                [f'{ore} : {passo} = {ore // passo} periodi.', f'{n0} · {k}{apice(ore // passo)} = {r}.'])
    serie(A, [(100, 2, 6, 2), (50, 2, 12, 3), (200, 3, 8, 4), (500, 2, 10, 2), (10, 3, 12, 3), (1000, 2, 9, 3), (40, 2, 20, 4), (25, 3, 15, 5)], f)

    def f(m0, t, k):
        r = m0 / 2 ** k
        return (f'Di {m0} mg di un farmaco nel sangue ne resta la metà ogni {t} ore. Quanti milligrammi restano dopo {t * k} ore?', r,
                f'In {t * k} ore passano {k} dimezzamenti.', [f'{t * k} : {t} = {k}.', f'{m0} : 2{apice(k)} = {m0} : {2 ** k} = {n(r)} mg.'])
    serie(A, [(80, 4, 3), (200, 6, 2), (320, 3, 5), (100, 8, 2), (64, 5, 4), (500, 2, 3), (240, 12, 4), (48, 7, 3)], f)

    def f(base, a, b, segno):
        r = a + b if segno == '+' else a - b
        parola = 'xy' if segno == '+' else 'x/y'
        regola = 'del prodotto è la somma' if segno == '+' else 'del quoziente è la differenza'
        return (f'Se log{base} x = {n(a)} e log{base} y = {n(b)}, quanto vale log{base} ({parola})?', r,
                f'Il logaritmo {regola} dei logaritmi.', [f'{n(a)} {"+" if segno == "+" else "−"} {par(b)}.', f'Il risultato è {n(r)}.'])
    serie(A, [('₂', 3, 5, '+'), ('₁₀', 2, 4, '+'), ('₃', 7, 2, '-'), ('₂', -1, 6, '+'), ('₅', 4, 9, '-'), ('₁₀', 0.3, 0.5, '+'), ('₂', 10, 3, '-'), ('₁₀', 1.7, 0.4, '-')], f)

    def f(a, k):
        return (f'Se log₁₀ x = {n(a)}, quanto vale log₁₀ (x{apice(k)})?', a * k, f'L’esponente passa davanti al logaritmo: {k} · {par(a)}.',
                [f'log (x{apice(k)}) = {k} · log x.', f'{k} · {par(a)} = {n(a * k)}.'])
    serie(A, [(3, 2), (0.5, 4), (-2, 3), (1.2, 5), (0.3, 3), (4, 2), (-0.5, 2), (2.5, 4)], f)

    def f(k):
        return (f'Quanti gradi misura il periodo di y = sin({k}x), cioè dopo quanti gradi la curva ricomincia?', Fraction(360, k),
                f'Il seno si ripete ogni 360°; con {k}x l’angolo corre {k} volte più veloce.', [f'{k}x = 360°.', f'x = {n(360 / k)}°.'])
    serie(A, [(2,), (3,), (4,), (5,), (6,), (8,), (9,), (10,)], f)

    def f(a, c):
        return (f'Qual è il valore massimo di f(x) = {a} sin x {"+" if c > 0 else "−"} {abs(c)}?', a + c,
                f'Il seno arriva al massimo a 1, quindi {a} sin x arriva a {a}.', [f'Massimo di {a} sin x: {a}.', f'{a} {"+" if c > 0 else "−"} {abs(c)} = {n(a + c)}.'])
    serie(A, [(3, 2), (5, -1), (2, 7), (4, -6), (10, 3), (6, -6), (8, 1), (7, -10)], f)

    def f(g):
        r = Fraction(g, 180)
        return (f'{g}° corrispondono a kπ radianti. Quanto vale k?', r, '180° corrispondono a π radianti, quindi si divide per 180.',
                [f'{g} : 180 = {r}.', f'k = {n(float(r), 2)}.'])
    serie(A, [(90,), (45,), (270,), (36,), (135,), (72,), (18,), (225,), (108,), (540,)], f)

    def f(ip, ang):
        r = ip / 2
        cat = 'opposto all’angolo di 30°' if ang == 30 else 'adiacente all’angolo di 60°'
        return (f'Un triangolo rettangolo ha l’ipotenusa di {ip} cm. Quanto misura il cateto {cat}, in cm?', r,
                f'{"sin 30°" if ang == 30 else "cos 60°"} = 0,5: il cateto è metà dell’ipotenusa.', [f'cateto = {ip} · {"sin 30°" if ang == 30 else "cos 60°"}.', f'{ip} · 0,5 = {n(r)} cm.'])
    serie(A, [(12, 30), (7, 60), (20, 30), (9, 60), (34, 30), (5, 60)], f)

    def f(a, b, c):
        return (f'In un triangolo rettangolo i cateti misurano {a} e {b}. Quanto vale il seno dell’angolo opposto al cateto da {a}?', Fraction(a, c),
                f'L’ipotenusa è {c} e il seno è cateto opposto diviso ipotenusa.', [f'√({a}² + {b}²) = {c}.', f'{a} : {c} = {n(a / c, 2)}' + ('.' if round(a / c, 2) == a / c else ' circa.')])
    serie(A, [(3, 4, 5), (4, 3, 5), (6, 8, 10), (7, 24, 25), (5, 12, 13), (8, 15, 17), (20, 21, 29), (24, 7, 25)], f)

    def f(x1, y1, x2, y2):
        r = Fraction(x1 + x2, 2)
        return (f'Qual è l’ascissa del punto medio fra ({n(x1)}; {n(y1)}) e ({n(x2)}; {n(y2)})?', r, 'L’ascissa del punto medio è la media delle due ascisse.',
                [f'({n(x1)} + {par(x2)}) : 2.', f'{n(x1 + x2)} : 2 = {n(float(r))}.'])
    serie(A, [(2, 5, 8, 1), (-3, 4, 7, 2), (1, 0, 6, 9), (-5, -2, -1, 4), (0, 3, 11, 5), (-8, 6, 2, -6), (4, 4, 9, -1), (-7, 1, 4, 8)], f)

    def f(a, d, k):
        r = a + (k - 1) * d
        return (f'Una successione comincia con {n(a)}, {n(a + d)}, {n(a + 2 * d)} e continua sempre con lo stesso passo. Qual è il termine numero {k}?', r,
                f'Dal primo al termine {k} ci sono {k - 1} passi da {n(d)}.', [f'{n(a)} + {k - 1} · {par(d)}.', f'Il termine è {n(r)}.'])
    serie(A, [(3, 4, 10), (5, 2, 20), (100, -7, 12), (1, 6, 15), (8, 3, 31), (50, -4, 9), (-2, 5, 11), (12, 9, 7)], f)

    def f(a, q, k):
        r = a * q ** (k - 1)
        return (f'In una successione ogni termine si ottiene moltiplicando il precedente per {n(q)}. Il primo è {a}. Qual è il termine numero {k}?', r,
                f'Si moltiplica {k - 1} volte per {n(q)}.', [f'{a} · {n(q)}{apice(k - 1)}.', f'Il termine è {n(r)}.'])
    serie(A, [(3, 2, 6), (1, 3, 5), (160, 0.5, 5), (5, 2, 8), (2, 4, 4), (1000, 0.1, 4), (7, 2, 5), (4, 5, 4)], f)

    def f(a, b, c, x):
        ramo = x < a
        v = 2 * x + b if ramo else x * x + c
        return (f'f(x) vale {poli(2, b)} se x < {a}, e {poli(1, 0, c)} se x ≥ {a}. Quanto vale f({n(x)})?', v,
                f'{n(x)} è {"minore di" if ramo else "maggiore o uguale a"} {a}: si usa {"la prima" if ramo else "la seconda"} formula.',
                [f'Si sceglie {poli(2, b) if ramo else poli(1, 0, c)}.', f'f({n(x)}) = {n(v)}.'])
    serie(A, [(1, 3, -2, 1), (2, -1, 4, 0), (3, 5, 1, 3), (0, 2, -5, -4), (4, 1, -10, 5), (1, -3, 6, -2), (2, 7, -1, 2), (5, 4, 3, 4)], f)

    def f(a, b, y):
        # f(x) = a x + b, g(x)=x² : f(g(x)) = y
        x = int(math.sqrt((y - b) / a))
        return (f'Date f(x) = {poli(a, b)} e g(x) = x², per quale x positivo si ha f(g(x)) = {y}?', x,
                f'f(g(x)) = {poli(a, 0, b)}; si risolve {poli(a, 0, b)} = {y}.', [f'x² = {n((y - b) / a)}.', f'La soluzione positiva è {x}.'])
    serie(A, [(2, 1, 19), (3, -2, 10), (1, 5, 30), (4, 3, 67), (2, -7, 91), (5, 0, 45), (3, 4, 112), (2, 6, 14)], f)

    quiz(A, [
        ('Il grafico di y = −f(x), rispetto a quello di y = f(x), è:', 'Ribaltato rispetto all’asse x', ['Ribaltato rispetto all’asse y', 'Spostato in basso di 1', 'Ruotato di 90°'], 'Cambia segno l’ordinata di ogni punto e l’ascissa resta la stessa.'),
        ('Il grafico di y = f(−x), rispetto a quello di y = f(x), è:', 'Ribaltato rispetto all’asse y', ['Ribaltato rispetto all’asse x', 'Spostato a sinistra di 1', 'Identico in ogni caso'], 'Il valore che stava in x ora sta in −x: destra e sinistra si scambiano.'),
        ('Quale funzione cresce più velocemente per x molto grandi?', '2ˣ', ['x¹⁰', '1000x²', 'log₂ x'], 'L’esponenziale supera qualunque potenza, anche se all’inizio può essere più piccolo.'),
        ('Una funzione è invertibile su un intervallo se lì è:', 'Sempre crescente', ['Sempre positiva', 'Continua', 'Pari'], 'Se cresce sempre, a valori diversi di x corrispondono valori diversi di y.'),
        ('Il grafico della funzione inversa si ottiene ribaltando quello di f rispetto:', 'Alla retta y = x', ['All’asse x', 'All’asse y', 'All’origine'], 'Nell’inversa x e y si scambiano i ruoli.'),
        ('Quale retta è parallela a y = 3x − 1?', '6x − 2y + 5 = 0', ['3x + y = 1', 'y = −x/3', 'x − 3y = 2'], 'Ricavando y si ottiene y = 3x + 2,5: stesso coefficiente angolare, 3.'),
        ('Se f è pari e f(3) = 5, quanto vale f(−3)?', '5', ['−5', '0', 'Non si può sapere'], 'Una funzione pari dà lo stesso valore a x e a −x.'),
        ('Se f è dispari e f(2) = 7, quanto vale f(−2)?', '−7', ['7', '1/7', 'Non si può sapere'], 'Una funzione dispari cambia segno insieme a x.'),
        ('Se una quantità aumenta sempre del 5% all’anno, la sua crescita è:', 'Esponenziale', ['Lineare', 'Quadratica', 'Logaritmica'], 'Ogni anno si moltiplica per 1,05: l’aumento cresce insieme alla quantità.'),
        ('sin x = 1/2 e x è fra 90° e 180°. Quanto vale x?', '150°', ['120°', '135°', '30°'], 'Il seno è lo stesso per 30° e per il suo supplementare, 180° − 30°.'),
        ('Se cos x = 0, quanto può valere sin x?', '1 oppure −1', ['Solo 1', '0', 'Qualunque numero fra −1 e 1'], 'sin² x + cos² x = 1, quindi sin² x = 1.'),
        ('Quale punto sta sulla circonferenza con centro nell’origine e raggio 5?', '(3; −4)', ['(5; 5)', '(2; 3)', '(1; 4)'], '3² + (−4)² = 25 = 5².'),
        ('La funzione y = 1/x, per x positivo che cresce:', 'Decresce e si avvicina a 0', ['Decresce e diventa negativa', 'Cresce verso 1', 'Resta costante'], 'Dividendo 1 per numeri sempre più grandi si ottengono numeri sempre più piccoli ma positivi.'),
    ])

    # =============================================================== derivate
    A = 'derivate'

    def f(a, b, k, x):
        r = k * a * (a * x + b) ** (k - 1)
        return (f"Data f(x) = ({poli(a, b)}){apice(k)}, quanto vale f'({n(x)})?", r, f"Funzione composta: f'(x) = {k} · ({poli(a, b)}){apice(k - 1) if k > 2 else ''} · {par(a)}.",
                [f'Nel punto, {poli(a, b)} vale {n(a * x + b)}.', f'{k} · {par(a * x + b)}{apice(k - 1) if k > 2 else ""} · {par(a)} = {n(r)}.'])
    serie(A, [(2, 1, 3, 1), (3, -2, 2, 2), (1, 4, 4, -3), (5, -4, 3, 1), (2, -3, 5, 2), (-1, 3, 3, 1), (4, 1, 2, 0), (3, 1, 4, 0), (2, 5, 3, -2), (-2, 3, 4, 1)], f)

    def f(a, b, x):
        rad = int(math.sqrt(a * x + b))
        r = Fraction(a, 2 * rad)
        return (f"Data f(x) = √({poli(a, b)}), quanto vale f'({n(x)})?", r, f"f'(x) = {a}/(2√({poli(a, b)})).",
                [f'√({n(a * x + b)}) = {rad}.', f'{a} : (2 · {rad}) = {n(float(r))}.'])
    serie(A, [(2, 1, 4), (3, 4, 4), (4, 0, 1), (6, 1, 4), (5, -1, 2), (2, 7, 9), (8, 9, 2), (1, 5, 11)], f)

    def f(a, b, x):
        r = Fraction(a, a * x + b)
        return (f"Data f(x) = ln({poli(a, b)}), quanto vale f'({n(x)})?", r, f"f'(x) = {a}/({poli(a, b)}).",
                [f'Nel punto il denominatore vale {n(a * x + b)}.', f'{a} : {n(a * x + b)} = {n(float(r), 2)}.' if float(r) == round(float(r), 2) else f'{a} : {n(a * x + b)} ≈ {n(float(r), 2)}.'])
    serie(A, [(2, 1, 0), (3, 2, 1), (5, -5, 2), (4, 1, 1), (1, 7, 3), (6, 4, 1), (2, 6, 1), (10, -10, 3)], f)

    def f(k, x):
        # (x)/(x²+k) in x : derivata (k − x²)/(x²+k)²
        r = Fraction(k - x * x, (x * x + k) ** 2)
        return (f"Data f(x) = x/(x² + {k}), quanto vale f'({x})?", r, f"Regola del quoziente: f'(x) = ({k} − x²)/(x² + {k})².",
                [f'Numeratore: {k} − {x * x} = {n(k - x * x)}.', f'Denominatore: {x * x + k}² = {(x * x + k) ** 2}.', f'Il risultato è {r}.'.replace('-', '−')])
    serie(A, [(1, 0), (4, 0), (1, 1), (4, 1), (3, 1), (9, 1), (2, 0), (4, 2)], f)

    def f(c, x):
        d = [c[0] * 3, c[1] * 2, c[2]]
        mt = val(d, x)
        y = val(c, x)
        q = y - mt * x
        return (f'La retta tangente al grafico di f(x) = {poli(*c)} nel punto di ascissa {n(x)} ha equazione y = {n(mt)}x + q. Quanto vale q?', q,
                f"La retta passa per ({n(x)}; {n(y)}) con pendenza f'({n(x)}) = {n(mt)}.", [f'f({n(x)}) = {n(y)}.', f'q = {n(y)} − {par(mt)} · {par(x)} = {n(q)}.'])
    serie(A, [((0, 1, 0, 0), 3), ((0, 1, -2, 5), 2), ((1, 0, 0, 0), 2), ((0, 2, 1, 0), 1), ((1, 0, -4, 1), 1), ((0, -1, 6, 0), 2), ((0, 1, 4, -3), -1), ((1, -1, 0, 2), 2), ((0, 3, 0, -5), -1), ((1, 0, 1, 0), -1)], f)

    def f(p, q, k):
        # f = x³ − 3/2(p+q) x² + 3pq x + k  → usa 2x³ −3(p+q)x² + 6pq x + k
        c = (2, -3 * (p + q), 6 * p * q, k)
        return (f'In quale punto f(x) = {poli(*c)} ha un massimo relativo? Scrivi l’ascissa.', p,
                f"f'(x) = 6(x {'−' if p > 0 else '+'} {abs(p)})(x {'−' if q > 0 else '+'} {abs(q)}): passa da positiva a negativa in x = {n(p)}." if p and q else f"f'(x) = {poli(6, -6 * (p + q), 6 * p * q)}: passa da positiva a negativa in x = {n(p)}.",
                [f"f'(x) = {poli(6, -6 * (p + q), 6 * p * q)}.", f'Si annulla in {n(p)} e {n(q)}.', f'Prima di {n(p)} la funzione cresce, dopo decresce: lì c’è il massimo.'])
    serie(A, [(1, 2, 0), (-1, 1, 3), (0, 2, 1), (-2, 1, 0), (1, 4, -5), (-3, 0, 2), (2, 5, 1), (-1, 3, 4), (-4, -1, 0), (-2, 2, 7)], f)

    def f(a, b, c, d):
        r = Fraction(-b, 3 * a)
        return (f'Qual è l’ascissa del punto di flesso di f(x) = {poli(a, b, c, d)}?', r, 'Nel flesso la derivata seconda si annulla e cambia segno.',
                [f"f''(x) = {poli(6 * a, 2 * b)}.", f'Si annulla in x = {n(float(r))}.'])
    serie(A, [(1, -3, 2, 0), (1, 6, 0, 1), (2, -6, 1, 4), (1, -9, 5, 0), (-1, 3, 0, 2), (1, 12, -1, 3), (2, 3, 0, 0), (1, 0, -5, 6)], f)

    def f(a, b, c, t):
        r = 2 * a * t + b
        return (f'Un corpo si muove con la legge s(t) = {poli(a, b, c).replace("x", "t")}, in metri e secondi. Qual è la sua velocità, in m/s, all’istante t = {t} s?', r,
                'La velocità è la derivata dello spazio rispetto al tempo.', [f'v(t) = {poli(2 * a, b).replace("x", "t")}.', f'v({t}) = {n(r)} m/s.'])
    serie(A, [(3, 2, 0, 4), (5, 0, 1, 2), (-2, 20, 0, 3), (1, 8, 5, 6), (-5, 30, 0, 2), (4, -6, 2, 1), (2, 7, 3, 10), (-1, 12, 4, 5)], f)

    def f(v, a):
        r = Fraction(v, 2 * a)
        return (f'Un oggetto lanciato in alto segue la legge h(t) = {v}t − {a}t². Dopo quanti secondi raggiunge l’altezza massima?', r,
                'Nel punto più alto la velocità, cioè la derivata, è zero.', [f"h'(t) = {v} − {2 * a}t.", f't = {v} : {2 * a} = {n(float(r))} s.'])
    serie(A, [(20, 5), (30, 5), (12, 2), (15, 5), (40, 5), (24, 4), (8, 1), (50, 5)], f)

    def f(p):
        r = Fraction(p * p, 16)
        return (f'Fra tutti i rettangoli con perimetro {p} cm, qual è l’area massima, in cm²?', r,
                f'A(x) = x({p // 2} − x) ha derivata nulla in x = {n(p / 4)}: il rettangolo migliore è un quadrato.',
                [f"A'(x) = {p // 2} − 2x = 0 per x = {n(p / 4)}.", f'Area = {n(p / 4)}² = {n(p * p / 16)} cm².'])
    serie(A, [(20,), (40,), (24,), (60,), (100,), (16,), (80,), (32,)], f)

    def f(s):
        return (f'Un recinto rettangolare è appoggiato a un muro, quindi servono solo tre lati. Con {s} m di rete, qual è l’area massima in m²?', s * s / 8,
                f'Con due lati lunghi x l’area è x({s} − 2x): la derivata si annulla per x = {n(s / 4)}.',
                [f"A'(x) = {s} − 4x = 0 per x = {n(s / 4)} m.", f'Il lato lungo è {n(s / 2)} m: area {n(s * s / 8)} m².'])
    serie(A, [(40,), (20,), (100,), (60,), (80,), (24,), (12,), (200,)], f)

    def f(a, c, y):
        # f = a x² + kx + c, f'(1) = y
        k = y - 2 * a
        return (f"Se f(x) = {poli(a, 0, 0)} + kx {'+' if c > 0 else '−'} {abs(c)} e f'(1) = {n(y)}, quanto vale k?", k, f"f'(x) = {poli(2 * a, 0)} + k e in 1 deve valere {n(y)}.",
                [f'{n(2 * a)} + k = {n(y)}.', f'k = {n(k)}.'])
    serie(A, [(3, 1, 10), (2, -5, 1), (5, 4, 7), (1, 9, 12), (4, -2, 3), (-1, 6, 4), (6, 2, 20), (-3, -7, 0)], f)

    def f(b, mm):
        x = Fraction(mm - b, 2)
        return (f'In quale punto la tangente al grafico di y = {poli(1, b, 0)} è parallela alla retta y = {poli(mm, 1)}? Scrivi l’ascissa.', x,
                f'La derivata deve valere quanto la pendenza della retta, {n(mm)}.', [f'{poli(2, b)} = {n(mm)}.', f'x = {n(float(x))}.'])
    serie(A, [(0, 6), (3, 7), (-4, 2), (1, -5), (5, 11), (-2, 9), (6, 0), (-3, 4)], f)

    def f(a, k):
        return (f"Data f(x) = {a} sin({k}x), quanto vale f'(0)?", a * k, f"f'(x) = {a * k} cos({k}x) e cos 0 = 1.", [f'La derivata di sin({k}x) è {k} cos({k}x).', f'{a} · {k} = {a * k}.'])
    serie(A, [(2, 3), (5, 2), (1, 7), (4, 4), (3, 10), (6, 5), (7, 2), (10, 3)], f)

    def f(c, x):
        c = list(c)
        d = [a * (len(c) - 1 - i) for i, a in enumerate(c[:-1])]
        dd = [a * (len(d) - 1 - i) for i, a in enumerate(d[:-1])]
        return (f"Data f(x) = {poli(*c)}, quanto vale f''({n(x)})?", val(dd, x), 'Si deriva due volte e poi si sostituisce.',
                [f"f'(x) = {poli(*d)}.", f"f''(x) = {poli(*dd)}, che nel punto vale {n(val(dd, x))}."])
    serie(A, [((1, 0, -3, 0, 2), 1), ((1, 4, 0, 0, 0), -1), ((2, 0, 1, 5), 2), ((1, -2, 3, 0, 1), 2), ((1, 0, 0, 0, 0, 0), 1), ((3, 0, -1, 0, 0), -2), ((1, 5, -7, 2), 0), ((2, -4, 0, 1, 0), 1)], f)

    def f(p, q, a, b):
        c = (2, -3 * (p + q), 6 * p * q, 0)
        punti = [a, b] + [t for t in (p, q) if a < t < b]
        r = max(val(c, t) for t in punti)
        return (f'Qual è il valore massimo di f(x) = {poli(*c)} nell’intervallo [{n(a)}; {n(b)}]?', r,
                'Il massimo sta dove la derivata si annulla oppure agli estremi: si confrontano i valori.',
                [f"f'(x) si annulla in {n(p)} e {n(q)}.", '; '.join(f'f({n(t)}) = {n(val(c, t))}' for t in sorted(set(punti))) + '.', f'Il più grande è {n(r)}.'])
    serie(A, [(1, 2, 0, 3), (-1, 1, -2, 2), (0, 2, -1, 4), (-2, 1, -3, 2), (1, 3, 0, 5), (-1, 2, -2, 3), (0, 1, -1, 1), (-1, 3, -2, 4)], f)

    quiz(A, [
        ("Se f'(x) = 0 per ogni x di un intervallo, allora f lì è:", 'Costante', ['Nulla', 'Crescente', 'Lineare con pendenza 1'], 'Se la pendenza è sempre zero il valore non cambia mai, ma può essere qualunque numero.'),
        ("Per f(x) = x³ si ha f'(0) = 0. In x = 0 la funzione ha:", 'Un flesso a tangente orizzontale', ['Un massimo', 'Un minimo', 'Una discontinuità'], 'La funzione cresce sia prima sia dopo lo zero: la derivata si annulla ma non cambia segno.'),
        ('La funzione f(x) = |x| in x = 0 è:', 'Continua ma non derivabile', ['Derivabile ma non continua', 'Continua e derivabile', 'Né continua né derivabile'], 'A sinistra la pendenza è −1 e a destra 1: nel punto c’è uno spigolo.'),
        ("Se il grafico di f' sta sopra l’asse x, il grafico di f:", 'Sale', ['Sta sopra l’asse x', 'Scende', 'È una retta'], 'Una derivata positiva dice che f cresce, non che f è positiva.'),
        ('Qual è la derivata di f(x) = x · sin x?', 'sin x + x cos x', ['cos x', 'x cos x', 'sin x − x cos x'], 'Regola del prodotto: derivata del primo per il secondo, più il primo per la derivata del secondo.'),
        ('Qual è la derivata di f(x) = sin² x?', '2 sin x cos x', ['2 sin x', 'cos² x', '2 cos x'], 'Si deriva il quadrato e poi si moltiplica per la derivata del seno.'),
        ('Qual è la derivata di f(x) = e^(x²)?', '2x · e^(x²)', ['e^(x²)', 'x² · e^(x²)', 'e^(2x)'], 'L’esponenziale resta uguale e si moltiplica per la derivata dell’esponente.'),
        ('Qual è la derivata di f(x) = ln(x² + 1)?', '2x/(x² + 1)', ['1/(x² + 1)', '2x', '1/(2x)'], 'Derivata dell’argomento diviso l’argomento.'),
        ('Se la velocità di un corpo è costante, la sua accelerazione è:', 'Zero', ['Costante e positiva', 'Uguale alla velocità', 'Negativa'], 'L’accelerazione è la derivata della velocità, e la derivata di una costante è zero.'),
        ("Se f''(x) > 0 in un intervallo, il grafico di f lì:", 'Sta sopra le sue tangenti', ['Sta sopra l’asse x', 'È sempre crescente', 'Sta sotto le sue tangenti'], 'La concavità è verso l’alto; la funzione può comunque scendere, come x² per x < 0.'),
        ('Due funzioni diverse hanno la stessa derivata su un intervallo. La loro differenza è:', 'Una costante', ['Zero', 'Una retta con pendenza 1', 'Sempre positiva'], 'La differenza ha derivata nulla, quindi non cambia lungo l’intervallo.'),
        ('Il costo marginale, nei problemi di economia, è:', 'La derivata del costo totale', ['Il costo medio', 'Il costo diviso per il prezzo', 'L’integrale del costo'], 'Dice di quanto cresce il costo producendo un’unità in più.'),
    ])

    # ================================================================= limiti
    A = 'limiti'

    def f(x0, p):
        # (x² −(x0+p)x + x0 p)/(x − x0) → x0 − p
        return (f'Quanto vale il limite per x → {n(x0)} di ({poli(1, -(x0 + p), x0 * p)})/({poli(1, -x0)})?', x0 - p,
                f'Il numeratore si scompone in ({poli(1, -x0)})({poli(1, -p)}) e il fattore comune si semplifica.',
                ['Sostituendo si trova 0/0: bisogna scomporre.', f'Resta {poli(1, -p)}, che per x → {n(x0)} vale {n(x0 - p)}.'])
    serie(A, [(1, 3), (2, 5), (3, -2), (-1, 4), (4, 1), (5, -3), (-2, -6), (6, 2), (-3, 1), (2, -7)], f)

    def f(a):
        r = Fraction(1, 2 * a)
        return (f'Quanto vale il limite per x → 0 di (√(x + {a * a}) − {a})/x?', r, 'Si moltiplica sopra e sotto per la somma: la radice sparisce dal numeratore.',
                [f'(x + {a * a} − {a * a})/(x(√(x + {a * a}) + {a})) = 1/(√(x + {a * a}) + {a}).', f'Per x → 0 vale 1/{2 * a}.'])
    serie(A, [(1,), (2,), (3,), (4,), (5,), (10,)], f)

    def f(a, b, tipo):
        r = Fraction(a, b)
        testo, perche = {
            'e': (f'(e^({a}x) − 1)/' + den(b), 'Vicino a 0 il numeratore si comporta come il suo esponente'),
            'ln': (f'ln(1 + {a}x)/' + den(b), 'Vicino a 0 ln(1 + t) si comporta come t'),
            'sin': (f'sin({a}x)/' + den(b), 'Vicino a 0 sin t si comporta come t'),
        }[tipo]
        return (f'Quanto vale il limite per x → 0 di {testo}?', r, f'{perche}: il rapporto tende a {a}/{b}.', [f'Al posto del numeratore si può mettere {a}x.', f'{a}x/({b}x) = {a}/{b}.'])
    serie(A, [(a, b, t) for t in ('e', 'ln', 'sin') for a, b in [(3, 2), (4, 1), (5, 4), (1, 2), (6, 3), (7, 10)]], f)

    def f(a):
        return (f'Quanto vale il limite per x → 0 di (1 − cos({a}x))/x²?', Fraction(a * a, 2), f'(1 − cos t)/t² tende a 1/2; qui t = {a}x, quindi compare {a}².',
                [f'Si moltiplica e si divide per {a}² = {a * a}.', f'{a * a} · 1/2 = {n(a * a / 2)}.'])
    serie(A, [(2,), (3,), (4,), (5,), (6,), (10,)], f)

    def f(a, b, c, d):
        # (a x² + b x + c)/(x + d): obliquo y = a x + (b − a d)
        return (f'Il grafico di f(x) = ({poli(a, b, c)})/({poli(1, d)}) ha un asintoto obliquo y = {poli(a, 0)} + q. Quanto vale q?', b - a * d,
                f'q è il limite per x → ∞ di f(x) − {poli(a, 0)}.', [f'f(x) − {poli(a, 0)} = ({poli(b - a * d, c)})/({poli(1, d)}).', f'Per x → ∞ tende a {n(b - a * d)}.'])
    serie(A, [(1, 3, 1, 1), (2, 1, 5, -1), (1, -4, 2, 2), (3, 2, 1, -2), (1, 0, 4, 3), (2, 7, -1, 1), (1, 6, 0, -3), (4, 1, 1, 1)], f)

    def f(a, b, x0):
        # f = a x + k per x<x0 ; x² + b per x>=x0
        k = x0 * x0 + b - a * x0
        return (f'f(x) vale {poli(a, 0)} + k per x < {n(x0)} e {poli(1, 0, b)} per x ≥ {n(x0)}. Per quale k la funzione è continua?', k,
                f'I due limiti in x = {n(x0)} devono coincidere.', [f'Da sinistra: {n(a * x0)} + k. Da destra: {n(x0 * x0 + b)}.', f'k = {n(k)}.'])
    serie(A, [(2, 1, 1), (3, -2, 2), (1, 4, 3), (-1, 5, 2), (4, 0, -1), (5, 3, 1), (-2, 6, 4), (6, -1, 2)], f)

    def f(num, den):
        r = Fraction(1) / (1 - Fraction(num, den))
        return (f'Quanto vale la somma infinita 1 + {num}/{den} + ({num}/{den})² + ({num}/{den})³ + …?', r,
                'I termini rimpiccioliscono sempre con lo stesso rapporto q: la somma tende a 1/(1 − q).', [f'1 − {num}/{den} = {1 - Fraction(num, den)}.', f'Il reciproco è {n(float(r), 2)}' + ('.' if float(r) == round(float(r), 2) else ' circa.')])
    serie(A, [(1, 2), (1, 3), (1, 4), (2, 3), (3, 4), (1, 5), (4, 5), (1, 10), (9, 10), (3, 5)], f)

    def f(*radici):
        den = {1: lambda r: poli(1, -r[0]), 2: lambda r: poli(1, -(r[0] + r[1]), r[0] * r[1])}[len(radici)](radici)
        r = len(set(radici))
        return (f'Quanti asintoti verticali ha il grafico di f(x) = 1/({den})?', r, f'Il denominatore si annulla per x = {" e x = ".join(n(t) for t in sorted(set(radici)))}, mentre il numeratore no.',
                ['Si cercano gli zeri del denominatore.', f'Ce ne {"è 1" if r == 1 else f"sono {r}"}.'])
    serie(A, [(1, 3), (-2, 2), (4, 4), (0, 5), (-3, -3), (-1, 6), (7,), (-4, 1)], f)

    def f(a, b):
        # lim x→+∞ (√(x²+ax) − √(x²+bx)) = (a−b)/2
        return (f'Quanto vale il limite per x → +∞ di √(x² + {a}x) − √(x² + {b}x)?', Fraction(a - b, 2), 'È una forma ∞ − ∞: si moltiplica e si divide per la somma delle radici.',
                [f'Il numeratore diventa {n(a - b)}x, il denominatore si comporta come 2x.', f'{n(a - b)} : 2 = {n((a - b) / 2)}.'])
    serie(A, [(6, 2), (5, 1), (2, 8), (10, 4), (3, 9), (7, 1), (12, 2), (1, 4)], f)

    def f(a, b, c):
        return (f'La successione aₙ = ({a if a != 1 else ''}n + {b})/(n + {c}) a quale valore si avvicina quando n cresce?', a, 'Per n molto grande contano solo i termini con n.',
                [f'Si divide sopra e sotto per n: ({a} + {b}/n)/(1 + {c}/n).', f'Le frazioni con n al denominatore vanno a 0 e resta {a}.'])
    serie(A, [(3, 5, 1), (7, 2, 4), (1, 9, 2), (5, 1, 8), (12, 7, 3), (2, 20, 5)], f)

    def f(c, x0):
        d = [a * (len(c) - 1 - i) for i, a in enumerate(c[:-1])]
        r = val(d, x0)
        return (f'Data f(x) = {poli(*c)}, quanto vale il limite per h → 0 di (f({n(x0)} + h) − f({n(x0)}))/h?', r, f"È la definizione di derivata: si calcola f'({n(x0)}).",
                [f"f'(x) = {poli(*d)}.", f"f'({n(x0)}) = {n(r)}."])
    serie(A, [((1, 0, 0), 3), ((1, 2, 0), 1), ((1, 0, 0, 0), 2), ((3, -1, 4), 2), ((-1, 5, 0), 1), ((2, 0, 1), -2), ((1, 0, -1, 0), 1), ((4, 3, 2), 0)], f)

    quiz(A, [
        ('Quanto vale il limite per x → +∞ di x¹⁰⁰/eˣ?', '0', ['+∞', '1', '100'], 'L’esponenziale cresce più in fretta di qualunque potenza.'),
        ('Quanto vale il limite per x → +∞ di ln x/x?', '0', ['+∞', '1', 'Non esiste'], 'Il logaritmo cresce molto più lentamente di x.'),
        ('Quanto vale il limite per x → +∞ di (1 + 2/x)ˣ?', 'e²', ['1', '2e', '+∞'], '(1 + a/x)ˣ tende a eᵃ, qui con a = 2.'),
        ('Quanto vale il limite per x → +∞ di (1 − 1/x)ˣ?', '1/e', ['1', '0', '−e'], '(1 + a/x)ˣ tende a eᵃ, qui con a = −1.'),
        ('Quanto vale il limite per x → 0 di |x|/x?', 'Non esiste', ['1', '0', '−1'], 'Da destra vale 1 e da sinistra −1: i due limiti sono diversi.'),
        ('Quanto vale il limite per x → +∞ di sin x?', 'Non esiste', ['0', '1', '+∞'], 'Il seno continua a oscillare fra −1 e 1 senza avvicinarsi a un valore.'),
        ('Quanto vale il limite per x → +∞ di (sin x)/x?', '0', ['1', 'Non esiste', '+∞'], 'Il numeratore resta fra −1 e 1 mentre il denominatore cresce senza limite.'),
        ('Quanto vale il limite per x → 2 di 1/(x − 2)²?', '+∞', ['−∞', 'Non esiste', '0'], 'Il denominatore è un quadrato: si avvicina a 0 restando positivo da tutte e due le parti.'),
        ('Quanto vale il limite per x → 0⁺ di 1/x − 1/x²?', '−∞', ['0', '+∞', '1'], '1/x − 1/x² = (x − 1)/x²: il numeratore tende a −1, il denominatore a 0 restando positivo.'),
        ('Quale di queste è una forma indeterminata?', '∞ − ∞', ['∞ + ∞', '1/∞', '0 · 0'], 'Due infiniti che si sottraggono possono dare qualunque risultato; gli altri casi sono già decisi.'),
        ('Una funzione continua vale −3 in x = 1 e 5 in x = 4. Allora fra 1 e 4:', 'Si annulla almeno una volta', ['È sempre crescente', 'Si annulla una sola volta', 'Vale 1 nel punto medio'], 'Per passare da un valore negativo a uno positivo deve attraversare lo zero, ma può farlo anche più volte.'),
        ('Se il limite di f per x → 3 è 7, quanto vale f(3)?', 'Non si può sapere', ['7', '3', '0'], 'Il limite descrive i valori vicini al punto, non quello nel punto.'),
        ('Una funzione ha asintoto orizzontale y = 2. Allora:', 'Per x molto grandi si avvicina a 2', ['Non può mai valere 2', 'È sempre minore di 2', 'È definita solo per y diverso da 2'], 'L’asintoto descrive il comportamento lontano; il grafico può anche attraversarlo.'),
    ])

    # =============================================================== integrali
    A = 'integrali'

    def f(a, b, k, x1, x2):
        g = lambda x: Fraction((a * x + b) ** (k + 1), a * (k + 1))
        r = g(x2) - g(x1)
        return (f'Quanto vale l’integrale definito da {n(x1)} a {n(x2)} di ({poli(a, b)}){apice(k)} dx?', r,
                f'Una primitiva è ({poli(a, b)}){apice(k + 1)}/{a * (k + 1)}.', [f'Nell’estremo {n(x2)}: {g(x2)}; nell’estremo {n(x1)}: {g(x1)}.'.replace('-', '−'), f'La differenza è {r}.'.replace('-', '−')])
    serie(A, [(2, 1, 2, 0, 1), (1, 3, 2, 0, 3), (3, -1, 2, 0, 1), (2, -1, 3, 0, 1), (1, -2, 3, 2, 4), (4, 1, 2, 0, 1), (2, 3, 2, -1, 0), (1, 1, 4, -1, 1), (5, 0, 2, 0, 1), (2, -3, 4, 1, 2)], f)

    def f(k):
        r = Fraction(k ** 3, 6)
        return (f'Quanto vale l’area della regione compresa fra la parabola y = x² e la retta y = {k}x?', r, f'Le curve si incontrano in 0 e {k}; in mezzo la retta sta sopra.',
                [f'Si integra {k}x − x² da 0 a {k}.', f'{Fraction(k ** 3, 2)} − {Fraction(k ** 3, 3)} = {r}.'])
    serie(A, [(1,), (2,), (3,), (4,), (5,), (6,), (9,), (12,)], f)

    def f(a):
        r = Fraction(4 * a ** 3, 3)
        return (f'Quanto vale l’area fra la parabola y = {a * a} − x² e l’asse delle ascisse?', r, f'La parabola taglia l’asse in −{a} e {a}: si integra fra questi estremi.',
                [f'Per simmetria è il doppio dell’integrale da 0 a {a}.', f'2 · ({a ** 3} − {Fraction(a ** 3, 3)}) = {r}.'])
    serie(A, [(1,), (2,), (3,), (4,), (5,), (6,)], f)

    def f(a, b):
        # ∫_0^b |x − a|
        r = Fraction(a * a + (b - a) ** 2, 2)
        return (f'Quanto vale l’integrale definito da 0 a {b} di |x − {a}| dx?', r, 'Il grafico forma due triangoli sopra l’asse: si sommano le aree.',
                [f'Primo triangolo: {a} · {a} : 2 = {n(a * a / 2)}.', f'Secondo triangolo: {b - a} · {b - a} : 2 = {n((b - a) ** 2 / 2)}.', f'In tutto {n(float(r))}.'])
    serie(A, [(2, 5), (1, 4), (3, 4), (2, 8), (5, 10), (4, 6), (1, 7), (3, 9)], f)

    def f(a, b, t1, t2):
        r = Fraction(a * (t2 ** 2 - t1 ** 2), 2) + b * (t2 - t1)
        return (f'Un corpo ha velocità v(t) = {poli(a, b).replace("x", "t")}, in m/s. Di quanti metri si sposta fra t = {t1} s e t = {t2} s?', r, 'Lo spostamento è l’integrale della velocità nel tempo.',
                [f'Una primitiva è {poli(a / 2, b, 0).replace("x", "t")}.', f'La differenza fra gli estremi è {n(float(r))} m.'])
    serie(A, [(2, 3, 0, 4), (4, 1, 1, 3), (6, 5, 0, 2), (3, 2, 0, 4), (2, 7, 2, 5), (8, 1, 0, 3), (5, 4, 0, 2), (10, 6, 1, 2)], f)

    def f(a, b, c, x):
        # f'(x)= 2a x + b, f(0)=c → f(x)
        r = a * x * x + b * x + c
        return (f"Una funzione ha derivata f'(x) = {poli(2 * a, b)} e f(0) = {n(c)}. Quanto vale f({n(x)})?", r, f'Integrando si trova f(x) = {poli(a, b, 0)} + C, e f(0) dice che C = {n(c)}.',
                [f'f(x) = {poli(a, b, c)}.', f'f({n(x)}) = {n(r)}.'])
    serie(A, [(1, 3, 2, 2), (2, -1, 5, 1), (3, 4, -1, 2), (1, 0, 7, 3), (-1, 6, 0, 4), (4, 2, 1, -1), (2, 5, -3, 3), (-2, 1, 10, 2)], f)

    def f(ab, bc):
        return (f'L’integrale di f da 0 a 2 vale {n(ab)} e da 0 a 5 vale {n(ab + bc)}. Quanto vale da 2 a 5?', bc, 'Gli integrali su intervalli vicini si sommano.',
                [f'{n(ab)} + (da 2 a 5) = {n(ab + bc)}.', f'{n(ab + bc)} − {par(ab)} = {n(bc)}.'])
    serie(A, [(3, 7), (-2, 6), (5, -4), (10, 1), (-6, -3), (8, 8)], f)

    def f(p, q, a, b):
        return (f'L’integrale di f su un intervallo vale {n(p)} e quello di g sullo stesso intervallo vale {n(q)}. Quanto vale quello di {a}f(x) {"+" if b > 0 else "−"} {abs(b)}g(x)?', a * p + b * q,
                'L’integrale di una somma è la somma degli integrali, e le costanti si portano fuori.', [f'{a} · {par(p)} {"+" if b > 0 else "−"} {abs(b)} · {par(q)}.', f'Il risultato è {n(a * p + b * q)}.'])
    serie(A, [(4, 2, 3, 5), (6, 1, 2, -4), (-3, 5, 2, 1), (10, 7, 1, -2), (2, -6, 5, 3), (8, 3, 4, -7), (-1, -2, 6, 2), (5, 9, 3, -1)], f)

    def f(a, r):
        # ∫_0^k a x dx = r → k
        k = int(math.sqrt(2 * r / a))
        return (f'L’integrale definito da 0 a k di {poli(a, 0)} dx vale {r}. Quanto vale k, se è positivo?', k, f'L’integrale è {n(a / 2)}k²: si uguaglia a {r}.', [f'k² = {r} : {n(a / 2)} = {k * k}.', f'k = {k}.'])
    serie(A, [(2, 9), (4, 32), (6, 12), (2, 49), (8, 100), (10, 45), (3, 24), (1, 18)], f)

    def f(q, x2):
        r = Fraction(2, 3) * q * int(math.sqrt(x2)) ** 3
        return (f'Quanto vale l’integrale definito da 0 a {x2} di {"" if q == 1 else q}√x dx?', r, 'Una primitiva di √x è (2/3) · x√x.', [f'{x2} · √{x2} = {int(math.sqrt(x2)) ** 3}.', f'{Fraction(2, 3) * q} · {int(math.sqrt(x2)) ** 3} = {r}.'])
    serie(A, [(1, 9), (3, 4), (1, 1), (3, 16), (6, 9), (1, 36), (2, 9), (3, 25)], f)

    def f(k, h):
        # rotazione y = kx, 0..h: V = π k² h³/3
        r = Fraction(k * k * h ** 3, 3)
        return (f'La regione sotto la retta y = {poli(k, 0)}, da x = 0 a x = {h}, ruota attorno all’asse x. Il solido ha volume Vπ: quanto vale V?', r, 'Si integra π · f(x)². Il solido è un cono.',
                [f'f(x)² = {poli(k * k, 0, 0)}.', f'{k * k} · {h}³ : 3 = {n(float(r), 2)}' + ('.' if float(r) == round(float(r), 2) else ' circa.')])
    serie(A, [(1, 3), (2, 3), (1, 6), (3, 2), (2, 6), (1, 1), (4, 3), (3, 1)], f)

    def f(a, b):
        # ∫_{-a}^{a} (x³ + b) = 2ab
        return (f'Quanto vale l’integrale definito da −{a} a {a} di (x³ − 5x + {b}) dx?', 2 * a * b, 'Le parti con esponente dispari si annullano per simmetria: resta solo la costante.',
                [f'L’integrale di x³ − 5x su [−{a}; {a}] è 0.', f'{b} · {2 * a} = {2 * a * b}.'])
    serie(A, [(1, 3), (2, 4), (3, 1), (5, 2), (4, 7), (10, 3), (6, 5), (2, 9)], f)

    quiz(A, [
        ('Quanto vale l’integrale indefinito di 2x · cos(x²)?', 'sin(x²) + C', ['cos(x²) + C', 'x² sin x + C', '2 sin(x²) + C'], '2x è la derivata di x²: si riconosce la derivata di una funzione composta.'),
        ('Quanto vale l’integrale indefinito di x · eˣ?', 'eˣ(x − 1) + C', ['x · eˣ + C', '(x²/2) · eˣ + C', 'eˣ(x + 1) + C'], 'Per parti: x · eˣ meno l’integrale di eˣ. Derivando eˣ(x − 1) si torna a x · eˣ.'),
        ('Quanto vale l’integrale indefinito di ln x?', 'x ln x − x + C', ['1/x + C', '(ln x)²/2 + C', 'x ln x + C'], 'Derivando x ln x − x si ottiene ln x + 1 − 1.'),
        ('Quanto vale l’integrale indefinito di 2x/(x² + 1)?', 'ln(x² + 1) + C', ['1/(x² + 1) + C', '(x² + 1)² + C', 'ln(2x) + C'], 'Al numeratore c’è la derivata del denominatore: il risultato è un logaritmo.'),
        ('Quanto vale l’integrale indefinito di 1/(1 + x²)?', 'arctan x + C', ['ln(1 + x²) + C', '1/(2x) + C', 'arcsin x + C'], 'La derivata di arctan x è proprio 1/(1 + x²).'),
        ('Perché nell’integrale indefinito si scrive + C?', 'Perché le primitive differiscono per una costante', ['Perché il calcolo è approssimato', 'Perché C è l’estremo di integrazione', 'Perché l’area può essere negativa'], 'Aggiungendo una costante la derivata non cambia.'),
        ('Scambiando gli estremi di un integrale definito, il risultato:', 'Cambia segno', ['Resta uguale', 'Diventa zero', 'Raddoppia'], 'F(a) − F(b) è l’opposto di F(b) − F(a).'),
        ('L’integrale di sin x da 0 a 2π vale 0 perché:', 'La parte sopra e quella sotto l’asse si compensano', ['Il seno è sempre zero', 'L’area vera è zero', 'Il seno non ha primitiva'], 'Le due regioni hanno la stessa area ma segni opposti; l’area vera è 4.'),
        ('Se f(x) ≥ g(x) in [a; b], l’area fra i due grafici è l’integrale di:', 'f(x) − g(x)', ['f(x) + g(x)', 'f(x) · g(x)', 'g(x) − f(x)'], 'In ogni punto l’altezza della regione è la differenza fra la funzione sopra e quella sotto.'),
        ('Dato F(x) = integrale da 0 a x di cos t dt, quanto vale F(x)?', 'sin x', ['cos x', '−sin x', 'sin x + 1'], 'Una primitiva di cos t è sin t, e sin 0 = 0.'),
        ('Se la portata di un rubinetto cambia nel tempo, l’acqua uscita si calcola con:', 'L’integrale della portata nel tempo', ['La derivata della portata', 'La portata finale per il tempo', 'La differenza fra le portate'], 'In ogni istante esce portata per tempo: l’integrale somma tutti questi contributi.'),
    ])
