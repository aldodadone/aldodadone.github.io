"""Equazioni e disequazioni: circa 250 esercizi in più (biennio)."""

from matematica_comune import apice


def aggiungi(m):
    arg = m.argomento(
        'equazioni',
        'Equazioni e disequazioni',
        'Biennio',
        'Equazioni di primo e secondo grado, disequazioni, valore assoluto, sistemi.',
    )

    # 1. equazioni di primo grado
    k = 0
    for a in (2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12):
        for x, b in ((3, 2), (5, -4), (-2, 7)):
            c = a * x + b
            arg.numero(
                f'Risolvi {a}x {"+" if b >= 0 else "−"} {abs(b)} = {c}. Quanto vale x?',
                x,
                spiegazione=f'Si porta {abs(b)} dall\'altra parte: {a}x = {c - b}, poi si divide per {a}: x = {x}.',
                passaggi=[f'{a}x = {c} {"−" if b >= 0 else "+"} {abs(b)} = {c - b}.', f'x = {c - b} : {a}.', f'x = {x}.'],
            )
            k += 1
            if k >= 30:
                break
        if k >= 30:
            break

    # 2. equazioni con la x da entrambe le parti
    coppie = [(5, 2, 4, 1), (7, 3, 2, 8), (6, 1, 4, 9), (9, 4, 5, 3), (8, 2, 3, 11), (10, 5, 6, 4),
              (4, 3, 1, 12), (12, 7, 8, 2), (11, 6, 3, 9), (7, 5, 2, 3), (6, 4, 3, 5), (9, 2, 4, 13),
              (5, 6, 2, 4), (8, 9, 6, 1), (10, 3, 7, 6), (13, 4, 9, 5), (14, 2, 5, 8), (15, 7, 10, 3),
              (16, 5, 6, 9), (12, 1, 9, 7)]
    for a, b, c, x in coppie:
        d = (a - c) * x + b
        arg.numero(
            f'Risolvi {a}x + {b} = {c}x + {d}. Quanto vale x?',
            x,
            spiegazione=f'Si portano le x a sinistra e i numeri a destra: {a - c}x = {d - b}, quindi x = {x}.',
            passaggi=[f'{a}x − {c}x = {d} − {b}.', f'{a - c}x = {d - b}.', f'x = {d - b} : {a - c} = {x}.'],
        )

    # 3. equazioni di secondo grado con radici intere
    radici = [(1, 2), (1, 3), (2, 3), (1, 4), (2, 4), (3, 4), (1, 5), (2, 5), (3, 5), (1, 6),
              (2, 6), (4, 6), (-1, 3), (-2, 1), (-3, 2), (-1, 5), (-4, -1), (-2, -3), (0, 4), (0, 7)]
    for p, q in radici:
        if p == q:
            continue
        somma = p + q
        prodotto = p * q
        maggiore = max(p, q)
        segno = '+' if somma >= 0 else '−'
        arg.numero(
            f'Risolvi x² {segno} {abs(somma)}x {"+" if prodotto >= 0 else "−"} {abs(prodotto)} = 0 e scrivi la soluzione maggiore.',
            maggiore,
            spiegazione=f'Le soluzioni sono i due numeri la cui somma è {somma} e il cui prodotto è {prodotto}: {p} e {q}. La maggiore è {maggiore}.',
            passaggi=[f'La somma delle radici vale {somma}, il prodotto vale {prodotto}.', f'Si scompone in (x − {p})(x − {q}) = 0.', f'Le soluzioni sono {p} e {q}: la maggiore è {maggiore}.'],
        )

    # 4. numero di soluzioni reali
    terne = [(1, -5, 6, 'Due distinte'), (1, 4, 4, 'Una'), (1, 0, 3, 'Nessuna'), (2, 3, -2, 'Due distinte'),
             (1, -2, 1, 'Una'), (3, 1, 2, 'Nessuna'), (1, 7, 10, 'Due distinte'), (4, -4, 1, 'Una'),
             (1, 1, 1, 'Nessuna'), (5, -6, 1, 'Due distinte'), (2, -8, 8, 'Una'), (1, 2, 5, 'Nessuna'),
             (1, -9, 14, 'Due distinte'), (9, 6, 1, 'Una'), (2, 5, 4, 'Nessuna'), (1, -1, -6, 'Due distinte'),
             (3, 0, -12, 'Due distinte'), (1, 6, 9, 'Una')]
    for a, b, c, quante in terne:
        delta = b * b - 4 * a * c
        arg.scelta(
            f'Quante soluzioni reali ha l\'equazione {a}x² {"+" if b >= 0 else "−"} {abs(b)}x {"+" if c >= 0 else "−"} {abs(c)} = 0?',
            ['Nessuna', 'Una', 'Due distinte', 'Infinite'],
            quante,
            f'Il discriminante vale {b}² − 4 · {a} · {c} = {delta}: ' + ('essendo positivo le soluzioni sono due distinte.' if delta > 0 else 'essendo nullo la soluzione è una sola (doppia).' if delta == 0 else 'essendo negativo non ci sono soluzioni reali.'),
            [f'Δ = b² − 4ac = {b}² − 4 · {a} · {c} = {delta}.', 'Se Δ > 0 due soluzioni, se Δ = 0 una doppia, se Δ < 0 nessuna reale.', f'Qui Δ = {delta}.'],
        )

    # 5. disequazioni di primo grado
    for coefficiente in (2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, -2, -3, -4, -5, -6, -8, -10):
        x = 4
        noto = -coefficiente * x
        verso = '>' if coefficiente > 0 else '<'
        opposto = '<' if verso == '>' else '>'
        giusta = f'x {verso} {x}'
        arg.scelta(
            f'Le soluzioni della disequazione {coefficiente}x {"+" if noto >= 0 else "−"} {abs(noto)} > 0 sono:',
            [giusta, f'x {opposto} {x}', f'x {verso} {x + 2}', f'x {opposto} {x - 2}'],
            giusta,
            f'Si porta il termine noto a destra: {coefficiente}x > {abs(noto) if noto < 0 else -abs(noto)}. Dividendo per {coefficiente}, che è ' + ('positivo, il verso resta' if coefficiente > 0 else 'negativo, il verso si ribalta') + f': {giusta}.',
            ['Si isola la x come in un\'equazione.', f'Dividendo per {coefficiente} si ottiene {giusta}.', 'Con un divisore negativo il verso della disequazione si ribalta.'],
        )

    # 6. disequazioni di secondo grado scomposte
    for p, q in [(1, 3), (2, 5), (-1, 4), (0, 6), (-3, 2), (1, 6), (-2, 3), (3, 7), (-4, 1), (2, 8), (-5, -1), (4, 6)]:
        minore, maggiore = min(p, q), max(p, q)
        giusta = f'{minore} < x < {maggiore}'
        arg.scelta(
            f'Le soluzioni della disequazione (x − {p})(x − {q}) < 0 sono:',
            [giusta, f'x < {minore} o x > {maggiore}', f'x < {maggiore}', f'x > {minore}'],
            giusta,
            f'Il prodotto è negativo fra le due radici: {giusta}.',
            ['Si studia il segno dei due fattori.', f'Il prodotto cambia segno nelle radici {p} e {q}.', f'È negativo nell\'intervallo interno: {giusta}.'],
        )

    # 7. valore assoluto
    for a, b in [(2, 5), (1, 3), (4, 2), (-1, 6), (3, 4), (0, 7), (5, 1), (-2, 9), (6, 3), (2, 8),
                 (-3, 4), (7, 2), (1, 10), (4, 5)]:
        arg.numero(
            f'Risolvi |x − {a}| = {b} e scrivi la soluzione maggiore.',
            a + b,
            spiegazione=f'L\'equazione vale se x − {a} = {b} oppure x − {a} = −{b}: le soluzioni sono {a + b} e {a - b}, la maggiore è {a + b}.',
            passaggi=[f'x − {a} = {b} dà x = {a + b}.', f'x − {a} = −{b} dà x = {a - b}.', f'La soluzione maggiore è {a + b}.'],
        )

    # 8. sistemi di due equazioni
    for somma, differenza in [(10, 2), (12, 4), (15, 5), (8, 6), (20, 10), (9, 1), (14, 2), (11, 7),
                              (18, 6), (16, 4), (13, 3), (25, 5), (7, 3), (22, 8), (17, 1), (30, 10)]:
        x = (somma + differenza) // 2
        arg.numero(
            f'Nel sistema x + y = {somma} e x − y = {differenza}, quanto vale x?',
            x,
            spiegazione=f'Sommando le due equazioni si ottiene 2x = {somma + differenza}, quindi x = {x}.',
            passaggi=[f'Somma membro a membro: 2x = {somma} + {differenza} = {somma + differenza}.', f'x = {somma + differenza} : 2 = {x}.', f'Sostituendo si trova y = {somma - x}.'],
        )

    # 9. equazioni esponenziali
    for base in (2, 3, 5, 10):
        for e in (1, 2, 3, 4, 5):
            valore = base ** e
            if valore > 10 ** 6:
                continue
            arg.numero(
                f'Risolvi {base}ˣ = {valore}. Quanto vale x?',
                e,
                spiegazione=f'{valore} è {base} elevato a {e}: {base}{apice(e)} = {valore}, quindi x = {e}.',
                passaggi=[f'Si scrive {valore} come potenza di {base}.', f'{base}{apice(e)} = {valore}.', f'x = {e}.'],
            )

    # 10. equazioni logaritmiche
    for base, e in [(2, 3), (2, 4), (3, 2), (3, 3), (5, 2), (10, 2), (10, 3), (4, 2), (6, 2), (7, 2),
                    (2, 5), (3, 4), (5, 3), (10, 4), (8, 2)]:
        arg.numero(
            f'Risolvi log in base {base} di x = {e}. Quanto vale x?',
            base ** e,
            spiegazione=f'Per definizione di logaritmo x = {base}{apice(e)} = {base ** e}.',
            passaggi=['Il logaritmo è l\'esponente da dare alla base.', f'x = {base}{apice(e)}.', f'x = {base ** e}.'],
        )

    # 11. equazioni fratte
    for a, b, c in [(1, 2, 3), (3, 1, 2), (2, 4, 5), (5, 2, 4), (4, 3, 2), (7, 1, 3), (0, 5, 2),
                    (6, 2, 3), (1, 4, 6), (8, 3, 5), (2, 6, 4), (9, 1, 2)]:
        numeratore = a + c * b
        denominatore = c - 1
        if denominatore == 0 or numeratore % denominatore != 0:
            continue
        x = numeratore // denominatore
        if x == b:
            continue
        arg.numero(
            f'Risolvi (x + {a})/(x − {b}) = {c}, con x ≠ {b}. Quanto vale x?',
            x,
            spiegazione=f'Moltiplicando per x − {b}: x + {a} = {c}(x − {b}), da cui {c - 1}x = {a + c * b} e x = {x}.',
            passaggi=[f'x + {a} = {c}x − {c * b}.', f'{c - 1}x = {a + c * b}.', f'x = {x}, diverso dal valore escluso {b}.'],
        )

    # 12. formule inverse
    formule = [
        ('A = b · h : 2', 'h', '2A/b', ['A/(2b)', '2b/A', 'A · b/2'], 'Dividendo per b e moltiplicando per 2 si isola h: h = 2A/b.'),
        ('A = b · h', 'b', 'A/h', ['A · h', 'h/A', 'A − h'], 'Si divide per h: b = A/h.'),
        ('v = s/t', 't', 's/v', ['v/s', 's · v', 'v − s'], 'Si moltiplica per t e si divide per v: t = s/v.'),
        ('F = m · a', 'a', 'F/m', ['m/F', 'F · m', 'F − m'], 'Si divide per m: a = F/m.'),
        ('p = F/S', 'S', 'F/p', ['p/F', 'F · p', 'p − F'], 'Si moltiplica per S e si divide per p: S = F/p.'),
        ('C = 2πr', 'r', 'C/(2π)', ['2πC', 'C/π', 'C − 2π'], 'Si divide per 2π: r = C/(2π).'),
        ('a² + b² = c²', 'b', '√(c² − a²)', ['c² − a²', '√(c² + a²)', 'c − a'], 'Si isola b² = c² − a² e si estrae la radice.'),
        ('P = 2(a + b)', 'b', 'P/2 − a', ['P/2 + a', 'P − 2a', 'P/(2a)'], 'Si divide per 2 e si toglie a: b = P/2 − a.'),
    ]
    for formula, incognita, giusta, sbagliate, nota in formule:
        arg.scelta(
            f'Dalla formula {formula}, quanto vale {incognita}?',
            [giusta] + sbagliate,
            giusta,
            nota,
            ['Si trattano le altre lettere come numeri noti.', f'Si compiono su entrambi i membri le stesse operazioni.', f'Si ottiene {giusta}.'],
        )

    # 13. proporzioni
    for a, b, c in [(2, 3, 8), (3, 4, 9), (5, 2, 15), (4, 7, 12), (6, 5, 18), (7, 3, 21), (8, 5, 24),
                    (9, 4, 27), (10, 3, 40), (12, 5, 36), (2, 7, 6), (15, 4, 45), (6, 11, 24),
                    (14, 3, 42), (5, 8, 20)]:
        x = b * c // a
        if b * c % a != 0:
            continue
        arg.numero(
            f'Completa la proporzione {a} : {b} = {c} : x. Quanto vale x?',
            x,
            spiegazione=f'In una proporzione il prodotto dei medi è uguale a quello degli estremi: {b} · {c} = {a} · x, quindi x = {b * c} : {a} = {x}.',
            passaggi=[f'{b} · {c} = {b * c}.', f'x = {b * c} : {a}.', f'x = {x}.'],
        )
