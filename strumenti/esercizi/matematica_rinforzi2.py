"""Altri esercizi di matematica per equazioni e funzioni."""

import math

from matematica_comune import apice


def aggiungi(m):
    def argomento(id):
        for a in m.argomenti:
            if a.id == id:
                return a
        raise KeyError(id)

    # ---------- equazioni ----------
    arg = argomento('equazioni')

    # sistemi 2x2 risolti per y
    for a, b, c, d, e, f in [(1, 2, 5, 3, -1, 4), (2, 1, 7, 1, -1, 1), (1, 3, 10, 2, 1, 5),
                             (3, 2, 12, 1, -1, 1), (1, 1, 6, 2, -1, 3), (2, 3, 13, 1, 1, 6),
                             (1, 4, 9, 2, -1, 1), (4, 1, 9, 1, -1, 0), (1, 2, 8, 3, 2, 18),
                             (2, 5, 16, 1, -1, 1), (3, 1, 7, 2, -1, 0), (1, 2, 4, 2, 3, 10),
                             (1, 3, 11, 4, -1, 9), (2, 1, 8, 5, -2, 14), (3, 4, 18, 1, 2, 10)]:
        y = (c * d - a * f) / (b * d - a * e)
        if y == int(y):
            y = int(y)
            arg.numero(
                f'Risolvi il sistema {{ {a}x + {b}y = {c}; {d}x + {e}y = {f} }}. Quanto vale y?',
                y,
                spiegazione=f'Ricavando x dalla seconda equazione e sostituendo nella prima si ottiene y = {y}.',
                passaggi=[f'Si isola una variabile da un\'equazione.', f'Si sostituisce nell\'altra.', f'Si trova y = {y}.'],
            )

    # disequazioni doppie
    for a, b, c in [(1, 2, 9), (2, -1, 5), (3, 1, 10), (1, -3, 4), (2, 3, 11), (4, -1, 7),
                    (1, 5, 8), (3, -2, 13), (2, 1, 9), (1, -4, 6)]:
        interi = [k for k in range(-20, 21) if b < a * k <= c]
        if not interi:
            continue
        elenco = ', '.join(str(k) for k in interi)
        arg.numero(
            f'Quanti numeri interi soddisfano la disequazione {b} < {a}x ≤ {c}?',
            len(interi),
            spiegazione=f'Dividendo per {a} si ottiene {_numero(round(b / a, 2))} < x ≤ {_numero(round(c / a, 2))}; gli interi compresi sono {elenco}.',
            passaggi=[f'Si divide tutto per {a}.', f'Restano gli interi {elenco}.', f'Sono {len(interi)}.'],
        )

    # equazioni con frazioni
    for a, b, c in [(2, 3, 4), (3, 2, 5), (4, 1, 3), (5, 2, 7), (2, 5, 9), (3, 4, 2),
                    (6, 1, 2), (4, 3, 5), (5, 1, 6), (2, 7, 3)]:
        x = c * a / b
        if x == int(x):
            x = int(x)
            arg.numero(
                f'Risolvi l\'equazione {b}x/{a} = {c}. Quanto vale x?',
                x,
                spiegazione=f'Si moltiplicano entrambi i membri per {a} e si divide per {b}: x = {c} · {a}/{b} = {x}.',
                passaggi=[f'Si moltiplica per {a}.', f'Si divide per {b}.', f'x = {x}.'],
            )

    # ---------- funzioni ----------
    arg = argomento('funzioni')

    # logaritmi: dal valore del logaritmo all'argomento
    for base, esponente in [(2, 3), (2, 5), (3, 2), (3, 4), (10, 3), (5, 2), (2, 7), (4, 2),
                            (10, 4), (2, 10)]:
        valore = base ** esponente
        arg.numero(
            f'Si sa che log{_pedice(base)}(x) = {esponente}. Quanto vale x?',
            valore,
            spiegazione=f'Per definizione di logaritmo x = {base}{apice(esponente)} = {valore}.',
            passaggi=[f'log{_pedice(base)}(x) = {esponente} significa {base}{apice(esponente)} = x.', f'x = {valore}.'],
        )

    # rette: intersezione con l'asse y
    for m_val, q_val in [(2, 3), (-1, 4), (3, -2), (0.5, 1), (-2, 5), (4, 0), (1, -6), (-3, 2),
                         (5, -1), (2, 7)]:
        arg.numero(
            f'La retta y = {_numero(m_val)}x {_segno(q_val)} ha quale ordinata all\'origine?',
            q_val,
            spiegazione=f'L\'ordinata all\'origine è il valore di y quando x = 0, cioè {q_val}.',
            passaggi=['Si pone x = 0.', f'y = {q_val}.'],
        )

    # valore assoluto
    for k, x in [(2, 3), (1, 5), (4, 2), (3, 4), (2, 6), (5, 1), (1, 8), (6, 2), (3, 7), (4, 5)]:
        arg.numero(
            f'Quanto vale f({x}) se f(x) = |x − {k}| + 2?',
            abs(x - k) + 2,
            spiegazione=f'L\'espressione diventa |{x} − {k}| + 2 = {abs(x - k)} + 2 = {abs(x - k) + 2}.',
            passaggi=[f'{x} − {k} = {x - k}.', f'Il valore assoluto è {abs(x - k)}.', f'Sommando 2 si ottiene {abs(x - k) + 2}.'],
        )

    # esponenziali inverse
    for base, esponente in [(2, 5), (2, 6), (3, 3), (3, 4), (5, 3), (4, 3), (10, 3),
                            (2, 7), (6, 2), (7, 2)]:
        valore = base ** esponente
        arg.numero(
            f'Quale esponente x rende vera l\'uguaglianza {base}^x = {valore}?',
            esponente,
            spiegazione=f'Si cerca l\'esponente da dare a {base} per ottenere {valore}: {base}{apice(esponente)} = {valore}, quindi x = {esponente}.',
            passaggi=[f'{base}{apice(esponente)} = {valore}.', f'x = {esponente}.'],
        )


def _numero(v):
    if v == int(v):
        return str(int(v))
    return str(v).replace('.', ',')


def _segno(v):
    return f'+ {_numero(v)}' if v >= 0 else f'− {_numero(abs(v))}'


def _pedice(n):
    cifre = '₀₁₂₃₄₅₆₇₈₉'
    return ''.join(cifre[int(c)] for c in str(n))
