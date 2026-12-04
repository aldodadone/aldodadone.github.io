"""Altri esercizi per gli argomenti di matematica che restavano più corti.

Gli argomenti sono già stati creati dai moduli principali: qui si aggiungono
esercizi a insiemi, limiti e integrali, dove i primi giri di generatori
lasciavano meno esercizi.
"""

import math

from matematica_comune import apice


def aggiungi(m):
    def argomento(id):
        for a in m.argomenti:
            if a.id == id:
                return a
        raise KeyError(id)

    # ---------- insiemi ----------
    arg = argomento('insiemi')

    # potenza di potenza
    for base, esponente, fuori in [(2, 2, 3), (2, 3, 2), (2, 2, 4), (3, 2, 2), (3, 2, 3), (2, 4, 2),
                                   (4, 2, 2), (5, 2, 2), (2, 3, 3), (10, 2, 2), (3, 3, 2), (2, 5, 2),
                                   (5, 2, 3), (4, 3, 2), (2, 2, 5), (6, 2, 2), (7, 2, 2), (2, 6, 2),
                                   (3, 2, 4), (10, 3, 2)]:
        arg.numero(
            f'Quanto vale ({base}{apice(esponente)}){apice(fuori)}?',
            base ** (esponente * fuori),
            spiegazione=f'Nella potenza di potenza gli esponenti si moltiplicano: {esponente} · {fuori} = {esponente * fuori}, quindi il risultato è {base}{apice(esponente * fuori)} = {base ** (esponente * fuori)}.',
            passaggi=[f'({base}{apice(esponente)}){apice(fuori)} = {base}{apice(esponente)}·{apice(fuori)}.', f'L\'esponente diventa {esponente * fuori}.', f'{base}{apice(esponente * fuori)} = {base ** (esponente * fuori)}.'],
        )

    # notazione scientifica
    for valore, esponente in [(4500, 3), (0.045, -2), (0.00045, -4), (120000, 5), (0.0007, -4),
                              (38000, 4), (0.0032, -3), (760000, 5), (0.15, -1), (9000, 3),
                              (0.0025, -3), (640000, 5)]:
        mantissa = valore / (10 ** esponente)
        giusta = f'{_numero(mantissa)} · 10{apice(esponente)}'
        sbagliate = [
            f'{_numero(mantissa)} · 10{apice(esponente + 1)}',
            f'{_numero(mantissa)} · 10{apice(esponente - 1)}',
            f'{_numero(mantissa * 10)} · 10{apice(esponente - 1)}',
        ]
        arg.scelta(
            f'Come si scrive {_numero(valore)} in notazione scientifica?',
            [giusta] + sbagliate,
            giusta,
            f'La mantissa deve stare fra 1 e 10: {_numero(mantissa)} · 10{apice(esponente)} = {_numero(valore)}.',
            ['In notazione scientifica il numero si scrive come a · 10ⁿ con 1 ≤ a < 10.', f'Spostando la virgola di {abs(esponente)} posizioni si trova la mantissa {_numero(mantissa)}.', f'La scrittura giusta è {giusta}.'],
        )

    # raccoglimento a fattor comune
    for a, b, potenza in [(6, 9, 3), (4, 10, 2), (8, 12, 2), (9, 15, 3), (10, 25, 2), (12, 18, 3),
                          (14, 21, 2), (15, 20, 3), (16, 24, 2), (18, 30, 3), (20, 35, 2), (21, 28, 3)]:
        comune = math.gcd(a, b)
        giusta = f'{comune}x{apice(potenza)}({a // comune}x + {b // comune})'
        sbagliate = [
            f'x{apice(potenza)}({a}x + {b})',
            f'{comune}x{apice(potenza - 1)}({a // comune}x + {b // comune})',
            f'{comune}({a // comune}x{apice(potenza)} + {b // comune}x)',
        ]
        arg.scelta(
            f'Come si scompone {a}x{apice(potenza)} + {b}x{apice(potenza - 1)}?',
            [giusta] + sbagliate,
            giusta,
            f'Il fattore comune è {comune}x{apice(potenza - 1)}: {a}x{apice(potenza)} + {b}x{apice(potenza - 1)} = {giusta}.',
            [f'I coefficienti hanno in comune il fattore {comune}.', f'La potenza più bassa di x è x{apice(potenza - 1)}.', f'Raccogliendo si ottiene {giusta}.'],
        )

    # disequazioni con valore assoluto
    for a in (2, 3, 4, 5, 6, 8, 10, 12):
        giusta = f'−{a} < x < {a}'
        arg.scelta(
            f'Quali numeri soddisfano |x| < {a}?',
            [giusta, f'x < {a}', f'x > {a}', f'x < −{a} o x > {a}'],
            giusta,
            f'|x| < {a} significa che la distanza da zero è minore di {a}: {giusta}.',
            ['Il valore assoluto è la distanza da zero.', f'La distanza deve restare sotto {a}.', f'La soluzione è {giusta}.'],
        )

    # percentuale inversa
    for prezzo, sconto in [(90, 10), (75, 25), (144, 20), (85, 15), (210, 30), (60, 25), (180, 40),
                           (104, 20), (45, 10), (240, 20), (72, 10), (150, 25), (340, 15), (96, 20), (63, 30)]:
        iniziale = round(prezzo / (1 - sconto / 100), 2)
        arg.numero(
            f'Dopo uno sconto del {sconto}% un articolo costa {prezzo} euro. Quanto costava prima dello sconto?',
            iniziale,
            unita='euro',
            spiegazione=f'Il prezzo pagato è il {100 - sconto}% di quello iniziale: {prezzo} : {round((100 - sconto) / 100, 2)} = {iniziale} euro.',
            passaggi=[f'Il prezzo scontato corrisponde al {100 - sconto}% dell\'originale.', f'Si divide: {prezzo} : {round((100 - sconto) / 100, 2)}.', f'Il prezzo iniziale era {iniziale} euro.'],
        )

    # ---------- limiti ----------
    arg = argomento('limiti')

    # seno di multipli
    for k in (2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 1, 25):
        arg.numero(
            f'Quanto vale il limite per x → 0 di sin({k}x)/sin(x)?',
            k,
            spiegazione=f'Vicino a zero sin({k}x) ≈ {k}x e sin x ≈ x: il rapporto tende a {k}.',
            passaggi=['Si usa il limite notevole sin u / u → 1.', f'sin({k}x)/({k}x) → 1 e sin x / x → 1.', f'Il rapporto tende a {k}.'],
        )

    # tangente
    for k in (1, 2, 3, 4, 5, 6, 8, 10, 12, 15):
        arg.numero(
            f'Quanto vale il limite per x → 0 di tan({k}x)/x?',
            k,
            spiegazione=f'tan({k}x) ≈ {k}x vicino a zero, quindi il rapporto tende a {k}.',
            passaggi=['tan u ≈ u per angoli piccoli.', f'tan({k}x) ≈ {k}x.', f'Il limite è {k}.'],
        )

    # polinomi di terzo grado all'infinito
    for a, b, c, d in [(2, 1, 5, 3), (3, 2, 4, 1), (6, 5, 2, 0), (8, 1, 4, 2), (9, 0, 3, 1),
                       (10, 4, 5, 2), (12, 3, 6, 1), (15, 2, 5, 0), (14, 1, 7, 3), (18, 6, 9, 2),
                       (21, 5, 7, 4), (24, 3, 8, 1), (30, 7, 10, 5), (16, 2, 4, 2), (25, 4, 5, 1)]:
        arg.numero(
            f'Quanto vale il limite per x → +∞ di ({a}x³ {"+" if b >= 0 else "−"} {abs(b)})/({c}x³ {"+" if d >= 0 else "−"} {abs(d)})?',
            round(a / c, 4),
            tolleranza=0.0005,
            spiegazione=f'Numeratore e denominatore hanno lo stesso grado: il limite è il rapporto fra i coefficienti, {a} : {c} = {round(a / c, 4)}.',
            passaggi=['Si raccoglie x³ sopra e sotto.', f'Restano i coefficienti {a} e {c}.', f'Il limite è {round(a / c, 4)}.'],
        )

    # asintoto da destra
    for a in (1, 2, 3, 4, 5, 6, 8, 10):
        arg.scelta(
            f'Quanto vale il limite per x → {a}⁺ di 1/(x − {a})?',
            ['+∞', '−∞', '0', '1'],
            '+∞',
            f'Avvicinandosi a {a} da destra il denominatore è positivo e piccolissimo: il rapporto tende a +∞.',
            ['Il denominatore tende a zero.', f'Da destra x − {a} > 0.', 'Il quoziente tende a +∞.'],
        )

    # radice meno x
    for k in (2, 4, 6, 8, 10, 12, 16, 20):
        arg.numero(
            f'Quanto vale il limite per x → +∞ di (√(x² + {k}x) − x)?',
            k / 2,
            tolleranza=0.0005,
            spiegazione=f'Razionalizzando si ottiene {k}x/(√(x² + {k}x) + x), che tende a {k}/2 = {k / 2}.',
            passaggi=['Si moltiplica e divide per la somma √(x² + kx) + x.', f'Il numeratore diventa {k}x.', 'Il denominatore vale circa 2x: il limite è k/2.', f'Qui vale {k / 2}.'],
        )

    # ---------- integrali ----------
    arg = argomento('integrali')

    # integrale di x
    for a, b in [(0, 2), (0, 4), (0, 6), (1, 3), (2, 4), (3, 5), (0, 8), (-2, 2), (1, 5), (2, 6),
                 (0, 10), (-4, 0), (3, 7), (4, 6), (5, 9)]:
        valore = round((b * b - a * a) / 2, 4)
        arg.numero(
            f'Quanto vale l\'integrale definito da {a} a {b} di x dx?',
            valore,
            tolleranza=0.001,
            spiegazione=f'La primitiva è x²/2: ({b}² − ({a})²)/2 = {valore}.',
            passaggi=['La primitiva di x è x²/2.', f'Si valuta fra {a} e {b}.', f'Il risultato è {valore}.'],
        )

    # integrale di 3x²
    for b in (1, 2, 3, 4, 5, 6, 8, 10, 12):
        arg.numero(
            f'Quanto vale l\'integrale definito da 0 a {b} di 3x² dx?',
            b ** 3,
            spiegazione=f'La primitiva di 3x² è x³, quindi l\'integrale vale {b}³ = {b ** 3}.',
            passaggi=['La primitiva di 3x² è x³.', f'Si valuta fra 0 e {b}.', f'Il risultato è {b ** 3}.'],
        )

    # integrale di un binomio su [0, 1]
    for a, b in [(2, 1), (4, -1), (6, 2), (8, 3), (10, -2), (12, 5), (14, 1), (16, -3), (18, 4),
                 (20, 2), (22, -5), (24, 7), (26, 3), (28, -1), (30, 6)]:
        arg.numero(
            f'Quanto vale l\'integrale definito da 0 a 1 di ({a}x {"+" if b >= 0 else "−"} {abs(b)}) dx?',
            round(a / 2 + b, 4),
            tolleranza=0.001,
            spiegazione=f'La primitiva è {a}x²/2 {"+" if b >= 0 else "−"} {abs(b)}x, che in x = 1 vale {round(a / 2 + b, 4)}.',
            passaggi=['Si integra termine per termine.', 'In 0 la primitiva si annulla.', f'Il risultato è {round(a / 2 + b, 4)}.'],
        )

    # integrale di 1/x²
    for b in (2, 4, 5, 10, 20):
        valore = round(1 - 1 / b, 4)
        arg.numero(
            f'Quanto vale l\'integrale definito da 1 a {b} di 1/x² dx?',
            valore,
            tolleranza=0.001,
            spiegazione=f'La primitiva di x⁻² è −1/x: (−1/{b}) − (−1) = {valore}.',
            passaggi=['1/x² = x⁻², la cui primitiva è −1/x.', f'Si valuta fra 1 e {b}.', f'Il risultato è {valore}.'],
        )

    # integrale di k sin x su mezzo periodo
    for k in (1, 2, 3, 4, 5, 6, 8, 10, 12, 15):
        arg.numero(
            f'Quanto vale l\'integrale definito da 0 a π di {k} sin x dx?',
            2 * k,
            spiegazione=f'La primitiva è −{k} cos x; da 0 a π vale −{k}(−1) + {k}(1) = {2 * k}.',
            passaggi=['La primitiva di sin x è −cos x.', 'cos π = −1 e cos 0 = 1.', f'Il risultato è {2 * k}.'],
        )

    # valor medio di x²
    for b in (3, 6, 9, 12):
        arg.numero(
            f'Quanto vale il valor medio di f(x) = x² sull\'intervallo [0; {b}]?',
            round(b * b / 3, 4),
            tolleranza=0.01,
            spiegazione=f'Il valor medio è (1/{b}) · integrale di x² da 0 a {b} = ({b}³/3)/{b} = {b}²/3 = {round(b * b / 3, 4)}.',
            passaggi=['Il valor medio è l\'integrale diviso la lunghezza dell\'intervallo.', f'L\'integrale vale {b}³/3 = {round(b ** 3 / 3, 2)}.', f'Dividendo per {b} si ottiene {round(b * b / 3, 4)}.'],
        )

    # integrale di k cos x su un quarto di periodo
    for k in (1, 2, 3, 4, 5, 6, 8, 10):
        arg.numero(
            f'Quanto vale l\'integrale definito da 0 a π/2 di {k} cos x dx?',
            k,
            spiegazione=f'La primitiva è {k} sin x; da 0 a π/2 vale {k} · 1 − 0 = {k}.',
            passaggi=['La primitiva di cos x è sin x.', 'sin(π/2) = 1.', f'Il risultato è {k}.'],
        )

    # primitiva di un polinomio
    primitive = [
        ('3x² + 2x', 'x³ + x² + c', ['3x³ + 2x² + c', 'x³ + x²', 'x² + x + c'], 'Si integra termine per termine: 3x² dà x³ e 2x dà x².'),
        ('4x³ − 2x', 'x⁴ − x² + c', ['12x² − 2 + c', 'x⁴ − 2x² + c', '4x⁴ − x² + c'], 'La primitiva di 4x³ è x⁴, quella di −2x è −x².'),
        ('6x² + 6x + 1', '2x³ + 3x² + x + c', ['12x + 6 + c', '2x³ + 3x² + c', '6x³ + 6x² + x + c'], 'Ogni termine si integra con la regola della potenza.'),
        ('2x + 3', 'x² + 3x + c', ['2 + c', 'x² + 3 + c', '2x² + 3x + c'], 'La primitiva di 2x è x², quella di 3 è 3x.'),
        ('5x⁴', 'x⁵ + c', ['20x³ + c', '5x⁵ + c', 'x⁵/5 + c'], 'Si alza l\'esponente di uno e si divide per il nuovo esponente.'),
        ('−2x', '−x² + c', ['−2 + c', '−x²/2 + c', '−2x² + c'], 'La costante −2 esce e la primitiva di x è x²/2.'),
    ]
    for funzione, giusta, sbagliate, nota in primitive:
        arg.scelta(
            f'Quanto vale l\'integrale indefinito di {funzione}?',
            [giusta] + [o for o in sbagliate if o != giusta][:3],
            giusta,
            nota,
            ['Si integra un termine alla volta.', 'La primitiva di xⁿ è xⁿ⁺¹/(n+1).', f'Il risultato è {giusta}.'],
        )


def _numero(x):
    """Numero all'italiana, con la virgola e senza zeri inutili."""
    if abs(x - round(x)) < 1e-9:
        return str(int(round(x)))
    return f'{x:.6f}'.rstrip('0').rstrip('.').replace('.', ',')
