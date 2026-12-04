"""Insiemi e algebra: circa 270 esercizi in più (biennio)."""

import math

from matematica_comune import apice


def aggiungi(m):
    arg = m.argomento(
        'insiemi',
        'Insiemi e algebra',
        'Biennio',
        'Insiemi, potenze, prodotti notevoli, valore assoluto, frazioni.',
    )

    # 1. numero di sottoinsiemi
    for n in range(2, 14):
        arg.numero(
            f'Quanti sottoinsiemi ha un insieme di {n} elementi?',
            2 ** n,
            spiegazione=f'Per ogni elemento si sceglie se includerlo o no: 2{apice(n)} = {2 ** n}.',
            passaggi=[
                'Ogni sottoinsieme si costruisce decidendo, elemento per elemento, se farlo entrare.',
                f'Le decisioni indipendenti sono {n}, ognuna con due esiti.',
                f'2{apice(n)} = {2 ** n}, contando anche l\'insieme vuoto e l\'insieme stesso.',
            ],
        )

    # 2. potenze con la stessa base
    combinazioni = [(3, 2, 1), (4, 2, 3), (5, 3, 2), (2, 5, 4), (6, 2, 3), (4, 4, 2), (3, 5, 6), (2, 3, 1), (5, 2, 4), (6, 4, 5)]
    for base in (2, 3, 5, 10):
        for a, b, c in combinazioni:
            esponente = a + b - c
            valore = base ** esponente
            if esponente < 0 or valore > 10 ** 6:
                continue
            arg.numero(
                f'Calcola {base}{apice(a)} · {base}{apice(b)} : {base}{apice(c)}.',
                valore,
                spiegazione=f'Con la stessa base gli esponenti si sommano nel prodotto e si sottraggono nella divisione: {a} + {b} − {c} = {esponente}, quindi il risultato è {base}{apice(esponente)} = {valore}.',
                passaggi=[
                    f'Nel prodotto gli esponenti si sommano: {a} + {b} = {a + b}.',
                    f'Nella divisione si sottraggono: {a + b} − {c} = {esponente}.',
                    f'{base}{apice(esponente)} = {valore}.',
                ],
            )

    # 3. esponenti negativi e frazionari
    for base in (2, 3, 4, 5, 10):
        for e in (1, 2, 3):
            arg.numero(
                f'Quanto vale {base}{apice(-e)}?',
                round(base ** -e, 6),
                tolleranza=0.0005,
                spiegazione=f'Un esponente negativo rovescia la potenza: {base}{apice(-e)} = 1 : {base}{apice(e)} = {round(base ** -e, 6)}.',
                passaggi=['La potenza con esponente negativo è il reciproco della potenza positiva.', f'{base}{apice(e)} = {base ** e}.', f'1 : {base ** e} vale circa {round(base ** -e, 6)}.'],
            )
    for base in (4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144, 169):
        radice = math.isqrt(base)
        arg.numero(
            f'Quanto vale {base}{apice(0)} elevato a 1/2, cioè la radice quadrata di {base}?',
            radice,
            spiegazione=f'{radice} · {radice} = {base}, quindi la radice quadrata è {radice}.',
            passaggi=['Elevare a 1/2 significa estrarre la radice quadrata.', f'Si cerca il numero che moltiplicato per sé dà {base}.', f'È {radice}.'],
        )

    # 4. quadrato di un binomio
    for a in range(1, 19):
        giusta = f'x² + {2 * a}x + {a * a}'
        opzioni = [
            giusta,
            f'x² + {a * a}',
            f'x² − {2 * a}x + {a * a}',
            f'x² + {a}x + {a * a}',
        ]
        arg.scelta(
            f'Quale espressione è uguale a (x + {a})²?',
            opzioni,
            giusta,
            f'Il quadrato del binomio è il quadrato del primo termine, più il doppio prodotto, più il quadrato del secondo: x² + 2 · {a} · x + {a * a}.',
            ['(x + a)² = x² + 2ax + a².', f'Il doppio prodotto vale 2 · {a} = {2 * a}.', f'Il quadrato del secondo termine è {a * a}.'],
        )

    # 5. differenza di quadrati
    for a in range(1, 19):
        giusta = f'(x − {a})(x + {a})'
        arg.scelta(
            f'Come si scompone x² − {a * a}?',
            [giusta, f'(x − {a})²', f'(x + {a})²', 'Non si scompone'],
            giusta,
            f'Una differenza di quadrati si scompone nel prodotto di somma e differenza: x² − {a * a} = (x − {a})(x + {a}).',
            [f'Si riconosce la forma a² − b².', f'Qui b² = {a * a}, quindi b = {a}.', 'a² − b² = (a − b)(a + b).'],
        )

    # 6. valore assoluto
    casi = [(7, 3, 9), (4, 1, 8), (12, 5, 5), (9, 2, 6), (15, 4, 11), (6, 8, 1), (21, 7, 3), (8, 9, 2),
            (14, 6, 10), (11, 3, 4), (5, 7, 12), (18, 2, 9), (13, 5, 8), (10, 6, 1), (16, 9, 4), (3, 10, 7)]
    for a, b, c in casi:
        valore = a + abs(b - c)
        arg.numero(
            f'Quanto vale |−{a}| + |{b} − {c}|?',
            valore,
            spiegazione=f'|−{a}| = {a} e |{b} − {c}| = |{b - c}| = {abs(b - c)}: la somma è {a} + {abs(b - c)} = {valore}.',
            passaggi=[f'Il valore assoluto di −{a} è {a}.', f'{b} − {c} = {b - c}, il cui valore assoluto è {abs(b - c)}.', f'{a} + {abs(b - c)} = {valore}.'],
        )

    # 7. cardinalità dell'unione
    terne = [(10, 12, 4), (8, 9, 3), (15, 20, 7), (6, 6, 2), (18, 14, 5), (12, 15, 9), (25, 30, 10),
             (7, 11, 0), (20, 20, 12), (9, 13, 6), (14, 16, 8), (30, 40, 15), (5, 8, 1), (22, 18, 10),
             (11, 7, 3), (16, 24, 6), (9, 9, 4), (13, 17, 5), (35, 15, 10), (28, 21, 14)]
    for a, b, c in terne:
        valore = a + b - c
        arg.numero(
            f'Due insiemi A e B hanno {a} e {b} elementi e {c} elementi in comune. Quanti elementi ha A ∪ B?',
            valore,
            spiegazione=f'Gli elementi comuni si contano una volta sola: {a} + {b} − {c} = {valore}.',
            passaggi=['Vale |A ∪ B| = |A| + |B| − |A ∩ B|.', f'{a} + {b} = {a + b}.', f'{a + b} − {c} = {valore}.'],
        )

    # 8. differenza simmetrica
    for a, b, c in [(10, 8, 3), (15, 12, 6), (20, 25, 10), (9, 7, 2), (14, 18, 8), (30, 20, 15),
                    (6, 11, 4), (16, 16, 6), (12, 9, 5), (24, 18, 12), (7, 13, 3), (28, 14, 10)]:
        valore = a + b - 2 * c
        arg.numero(
            f'Due insiemi A e B hanno {a} e {b} elementi e {c} in comune. Quanti elementi ha la differenza simmetrica A △ B?',
            valore,
            spiegazione=f'La differenza simmetrica tiene gli elementi che stanno in uno solo dei due insiemi: {a} + {b} − 2 · {c} = {valore}.',
            passaggi=['A △ B = (A ∪ B) privato di (A ∩ B).', f'L\'unione ha {a} + {b} − {c} = {a + b - c} elementi.', f'Togliendo i {c} comuni restano {valore}.'],
        )

    # 9. logaritmi esatti
    coppie = [(2, 1), (2, 2), (2, 3), (2, 4), (2, 5), (2, 6), (3, 1), (3, 2), (3, 3), (3, 4),
              (5, 1), (5, 2), (5, 3), (10, 1), (10, 2), (10, 3), (10, 4), (4, 2), (4, 3), (9, 2)]
    for base, esponente in coppie:
        arg.numero(
            f'Quanto vale il logaritmo in base {base} di {base ** esponente}?',
            esponente,
            spiegazione=f'Il logaritmo è l\'esponente da dare alla base per ottenere l\'argomento: {base}{apice(esponente)} = {base ** esponente}, quindi vale {esponente}.',
            passaggi=[f'Si cerca k tale che {base}ᵏ = {base ** esponente}.', f'{base}{apice(esponente)} = {base ** esponente}.', f'Quindi k = {esponente}.'],
        )

    # 10. radici quadrate esatte
    for n in range(4, 401, 22):
        radice = math.isqrt(n)
        if radice * radice != n:
            continue
        arg.numero(
            f'Quanto vale √{n}?',
            radice,
            spiegazione=f'{radice} · {radice} = {n}, quindi la radice quadrata è {radice}.',
            passaggi=[f'Si cerca il numero positivo il cui quadrato è {n}.', f'{radice}² = {n}.', f'√{n} = {radice}.'],
        )

    # 11. percentuali e sconti
    for prezzo, sconto in [(80, 10), (120, 25), (60, 15), (200, 30), (150, 20), (90, 40), (250, 12),
                           (45, 20), (300, 5), (75, 8), (64, 25), (180, 35), (42, 50), (500, 18),
                           (36, 25), (110, 10), (240, 15), (70, 30), (55, 20), (96, 25)]:
        pagato = round(prezzo * (100 - sconto) / 100, 2)
        arg.numero(
            f'Un articolo costa {prezzo} euro e viene scontato del {sconto}%. Quanto si paga?',
            pagato,
            unita='euro',
            spiegazione=f'Lo sconto è {prezzo} · {sconto}/100 = {round(prezzo * sconto / 100, 2)} euro, quindi si pagano {prezzo} − {round(prezzo * sconto / 100, 2)} = {pagato} euro.',
            passaggi=[f'Si calcola il {sconto}% di {prezzo}.', f'Lo sconto vale {round(prezzo * sconto / 100, 2)} euro.', f'Il prezzo scontato è {pagato} euro.'],
        )

    # 12. intervalli
    def testo(x):
        return str(x).replace('-', '\u2212')

    for a, b, chiusa_a, chiusa_b in [(2, 5, True, False), (-1, 3, True, False), (0, 4, False, True),
                                     (3, 8, False, False), (-2, 1, True, True), (5, 9, True, False),
                                     (1, 6, False, False), (4, 10, True, True), (-3, -1, False, False),
                                     (7, 12, True, False), (0, 2, False, True), (6, 11, False, False)]:
        forma = ('[' if chiusa_a else '(') + f'{testo(a)}, {testo(b)}' + (']' if chiusa_b else ')')
        condizione = f'{testo(a)} {"≤" if chiusa_a else "<"} x {"≤" if chiusa_b else "<"} {testo(b)}'
        varianti = [
            ('[', ']'),
            ('(', ')'),
            ('[', ')'),
            ('(', ']'),
        ]
        sbagliate = []
        for apri, chiudi in varianti:
            altra = apri + f'{testo(a)}, {testo(b)}' + chiudi
            if altra != forma:
                sbagliate.append(altra)
        arg.scelta(
            f'Come si scrive con gli intervalli l\'insieme dei numeri che soddisfano {condizione}?',
            [forma] + sbagliate[:3],
            forma,
            f'La parentesi quadra include l\'estremo, quella tonda lo esclude: {condizione} si scrive {forma}.',
            ['La quadra vuol dire «compreso», la tonda «escluso».', f'Qui l\'estremo {testo(a)} è {"compreso" if chiusa_a else "escluso"} e {testo(b)} è {"compreso" if chiusa_b else "escluso"}.', f'La scrittura giusta è {forma}.'],
        )

    # 13. somma di frazioni
    casi_frazioni = [(1, 2, 1, 3), (3, 4, 1, 6), (2, 3, 1, 4), (1, 5, 1, 2), (5, 6, 1, 3), (3, 8, 1, 4),
                     (2, 5, 3, 10), (7, 12, 1, 4), (1, 3, 1, 6), (5, 8, 1, 2), (4, 9, 1, 3), (3, 10, 2, 5),
                     (1, 4, 5, 8), (2, 7, 1, 14), (5, 12, 1, 6)]
    for a, b, c, d in casi_frazioni:
        num = a * d + c * b
        den = b * d
        g = math.gcd(num, den)
        num, den = num // g, den // g
        giusta = f'{num}/{den}' if den != 1 else str(num)
        grezza = f'{a * d + c * b}/{b * d}'
        errata_somma = f'{a + c}/{b + d}'
        errata_prodotto = f'{a * c}/{b * d}'
        doppia = f'{2 * num}/{den}'
        opzioni = [giusta]
        for o in (errata_somma, errata_prodotto, doppia, grezza, f'{num}/{den * 2}'):
            if o not in opzioni and len(opzioni) < 4:
                opzioni.append(o)
        if len(opzioni) < 4:
            continue
        arg.scelta(
            f'Quanto vale {a}/{b} + {c}/{d}?',
            opzioni,
            giusta,
            f'Si porta tutto al denominatore comune {b * d}: {a * d}/{b * d} + {c * b}/{b * d} = {a * d + c * b}/{b * d}, che ridotto fa {giusta}.',
            ['Si cerca il denominatore comune.', f'{a}/{b} = {a * d}/{b * d} e {c}/{d} = {c * b}/{b * d}.', f'Sommando i numeratori si ottiene {giusta}.'],
        )

    # 14. numeri primi
    primi = [(17, ['21', '27', '33']), (23, ['29', '35', '39']), (31, ['37', '49', '51']),
             (13, ['15', '19', '25']), (41, ['43', '45', '47']), (53, ['57', '59', '61']),
             (67, ['69', '71', '73']), (83, ['85', '87', '89']), (97, ['91', '93', '95']),
             (11, ['9', '14', '16']), (29, ['31', '34', '36']), (61, ['63', '65', '67'])]
    for primo, altri in primi:
        # gli altri numeri non devono essere primi: si tengono solo i composti
        composti = [x for x in altri if not _primo(int(x))]
        if len(composti) < 3:
            continue
        arg.scelta(
            f'Fra i numeri {complessi(primo, composti)}, quale è primo?',
            [str(primo)] + composti[:3],
            str(primo),
            f'{primo} non è divisibile per nessun numero primo minore della sua radice quadrata: è primo. Gli altri numeri hanno divisori propri.',
            ['Un numero è primo se ha solo due divisori: 1 e sé stesso.', f'√{primo} è circa {math.isqrt(primo)}: si prova a dividere per i primi fino lì.', f'{primo} non è divisibile per 2, 3, 5, 7: è primo.'],
        )

    # 15. MCD e mcm
    coppie_mcd = [(12, 18), (15, 25), (24, 36), (18, 27), (20, 30), (14, 21), (16, 40), (45, 60),
                  (28, 42), (36, 54), (50, 75), (21, 35), (48, 72), (33, 55), (39, 65)]
    for a, b in coppie_mcd:
        g = math.gcd(a, b)
        arg.numero(
            f'Quanto vale il massimo comune divisore di {a} e {b}?',
            g,
            spiegazione=f'I divisori comuni più grandi sono {g}: {a} = {a // g} · {g} e {b} = {b // g} · {g}.',
            passaggi=['Si scompongono i due numeri in fattori primi.', 'Si prendono i fattori comuni con l\'esponente più piccolo.', f'Il MCD è {g}.'],
        )
        arg.numero(
            f'Quanto vale il minimo comune multiplo di {a} e {b}?',
            a * b // g,
            spiegazione=f'Il mcm è il prodotto diviso il MCD: {a} · {b} : {g} = {a * b // g}.',
            passaggi=[f'Si scompongono {a} e {b} in fattori primi.', 'Si prendono tutti i fattori con l\'esponente più grande.', f'Il mcm è {a * b // g}.'],
        )


def complessi(primo, altri):
    """I quattro numeri della domanda, in ordine crescente."""
    return ', '.join(str(x) for x in sorted([primo] + [int(x) for x in altri[:3]]))


def _primo(n):
    if n < 2:
        return False
    for d in range(2, math.isqrt(n) + 1):
        if n % d == 0:
            return False
    return True
