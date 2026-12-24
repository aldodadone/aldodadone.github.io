"""Funzioni e grafici: circa 230 esercizi in più (triennio)."""

from matematica_comune import apice


def aggiungi(m):
    arg = m.argomento(
        'funzioni',
        'Funzioni e grafici',
        'Triennio',
        'Dominio, parità, traslazioni, esponenziali, logaritmi, radici.',
    )

    # 1. valore di una funzione lineare
    for a, b, k in [(2, 1, 3), (3, -2, 4), (4, 5, -1), (-2, 7, 2), (5, 0, 3), (6, -1, 2), (7, 3, 1),
                    (8, -5, 2), (9, 4, -2), (10, 1, 3), (2, -3, 5), (3, 8, -4), (-4, 6, 3), (5, -7, 2),
                    (12, 2, 1), (15, -10, 2), (6, 11, -3), (7, -9, 4), (8, 13, -1), (9, -12, 5),
                    (11, 0, 6), (13, 5, -2), (14, -6, 3), (16, 7, 2), (20, -15, 4)]:
        valore = a * k + b
        arg.numero(
            f'Data f(x) = {a}x {"+" if b >= 0 else "−"} {abs(b)}, quanto vale f({k})?',
            valore,
            spiegazione=f'Si sostituisce x = {k}: {a} · ({k}) {"+" if b >= 0 else "−"} {abs(b)} = {valore}.',
            passaggi=[f'f({k}) = {a} · {k} {"+" if b >= 0 else "−"} {abs(b)}.', f'{a} · {k} = {a * k}.', f'Il risultato è {valore}.'],
        )

    # 2. valore di una funzione di secondo grado
    for b, c, k in [(3, 2, 2), (-2, 1, 3), (4, -5, 1), (1, 0, 4), (-3, 7, 2), (2, -8, 3), (5, 6, -1),
                    (-1, 2, 5), (0, -9, 3), (6, 1, 2), (-4, 3, 2), (7, -2, 1), (2, 5, -2), (-5, 4, 3),
                    (3, -3, 4), (8, 0, -1), (1, -1, 6), (-6, 9, 2), (4, 4, 3), (2, 10, -3)]:
        valore = k * k + b * k + c
        arg.numero(
            f'Data f(x) = x² {"+" if b >= 0 else "−"} {abs(b)}x {"+" if c >= 0 else "−"} {abs(c)}, quanto vale f({k})?',
            valore,
            spiegazione=f'f({k}) = {k}² {"+" if b >= 0 else "−"} {abs(b)} · ({k}) {"+" if c >= 0 else "−"} {abs(c)} = {k * k} {"+" if b * k >= 0 else "−"} {abs(b * k)} {"+" if c >= 0 else "−"} {abs(c)} = {valore}.',
            passaggi=[f'Il quadrato vale {k * k}.', f'Il termine lineare vale {b * k}.', f'Sommando anche {c} si ottiene {valore}.'],
        )

    # 3. dominio di una funzione fratta
    for a in (3, -2, 5, 7, -4, 1, -6, 9, 2, -8, 4):
        arg.scelta(
            f'Qual è il dominio di f(x) = 1/(x {"+" if -a >= 0 else "−"} {abs(a)})?',
            ['Tutti i numeri reali', f'Tutti i reali tranne {a}', f'I numeri maggiori di {a}', f'Tutti i reali tranne {-a}'],
            f'Tutti i reali tranne {a}',
            f'Il denominatore si annulla per x = {a}, che va escluso dal dominio.',
            ['Il denominatore non può essere zero.', f'x {"+" if -a >= 0 else "−"} {abs(a)} = 0 dà x = {a}.', f'Il dominio è R privato di {a}.'],
        )

    # 4. dominio di una radice quadrata
    for a in (2, -3, 4, 0, 5, -1, 6, 1, 7, -2):
        arg.scelta(
            f'Qual è il dominio di f(x) = √(x {"+" if -a >= 0 else "−"} {abs(a)})?',
            ['Tutti i numeri reali', f'x ≥ {a}', f'x > {a}', f'x ≠ {a}'],
            f'x ≥ {a}',
            f'Sotto radice quadrata serve un numero non negativo: x {"+" if -a >= 0 else "−"} {abs(a)} ≥ 0, cioè x ≥ {a}.',
            ['La radice di un numero negativo non è reale.', f'x {"+" if -a >= 0 else "−"} {abs(a)} ≥ 0.', f'Il dominio è x ≥ {a}.'],
        )

    # 5. dominio di un logaritmo
    for a in (1, 2, -1, 3, 0, -2, 4, 5, -3, 6):
        arg.scelta(
            f'Qual è il dominio di f(x) = ln(x {"+" if -a >= 0 else "−"} {abs(a)})?',
            ['Tutti i numeri reali', f'x > {a}', f'x ≥ {a}', f'x ≠ {a}'],
            f'x > {a}',
            f'L\'argomento del logaritmo deve essere positivo: x {"+" if -a >= 0 else "−"} {abs(a)} > 0, cioè x > {a}.',
            ['Il logaritmo esiste solo per argomenti positivi.', f'x {"+" if -a >= 0 else "−"} {abs(a)} > 0.', f'Il dominio è x > {a}.'],
        )

    # 6. parità
    pari = [
        ('x²', 'pari', ['dispari', 'né pari né dispari', 'periodica'], 'f(−x) = (−x)² = x² = f(x).'),
        ('x⁴', 'pari', ['dispari', 'né pari né dispari', 'periodica'], 'L\'esponente è pari: il segno di x non conta.'),
        ('x³', 'dispari', ['pari', 'né pari né dispari', 'periodica'], 'f(−x) = −x³ = −f(x).'),
        ('x⁵ + x', 'dispari', ['pari', 'né pari né dispari', 'periodica'], 'Entrambi gli esponenti sono dispari: cambiando il segno di x cambia quello di tutta la funzione.'),
        ('x² + 1', 'pari', ['dispari', 'né pari né dispari', 'periodica'], 'La costante non cambia il segno: f(−x) = f(x).'),
        ('x³ + 1', 'né pari né dispari', ['pari', 'dispari', 'periodica'], 'La costante rompe la simmetria: f(−x) ≠ f(x) e f(−x) ≠ −f(x).'),
        ('sin x', 'dispari', ['pari', 'né pari né dispari', 'periodica'], 'sin(−x) = −sin x.'),
        ('cos x', 'pari', ['dispari', 'né pari né dispari', 'periodica'], 'cos(−x) = cos x.'),
        ('tan x', 'dispari', ['pari', 'né pari né dispari', 'periodica'], 'tan(−x) = −tan x.'),
        ('eˣ', 'né pari né dispari', ['pari', 'dispari', 'periodica'], 'e⁻ˣ = 1/eˣ, che non è né eˣ né −eˣ.'),
        ('|x|', 'pari', ['dispari', 'né pari né dispari', 'periodica'], 'Il valore assoluto toglie il segno: |−x| = |x|.'),
        ('x² + x', 'né pari né dispari', ['pari', 'dispari', 'periodica'], 'f(−x) = x² − x, diverso sia da f(x) sia da −f(x).'),
    ]
    for funzione, giusta, sbagliate, nota in pari:
        arg.scelta(
            f'La funzione f(x) = {funzione} è:',
            [giusta] + sbagliate,
            giusta,
            nota,
            ['Si calcola f(−x) e si confronta con f(x) e con −f(x).', 'Pari: f(−x) = f(x). Dispari: f(−x) = −f(x).', f'Per {funzione} vale: {giusta}.'],
        )

    # 7. traslazioni
    for passo in (-4, -3, -2, -1, 1, 2, 3, 4):
        segno = '+' if passo > 0 else '−'
        verso = 'sinistra' if passo > 0 else 'destra'
        opposto = 'destra' if passo > 0 else 'sinistra'
        arg.scelta(
            f'Il grafico di y = f(x {segno} {abs(passo)}), rispetto a quello di y = f(x), è traslato:',
            [f'di {abs(passo)} verso {verso}', f'di {abs(passo)} verso {opposto}', f"di {abs(passo)} verso l'alto", f"di {abs(passo)} verso il basso"],
            f'di {abs(passo)} verso {verso}',
            f'Dentro la funzione il segno agisce sulle x: y = f(x {segno} {abs(passo)}) trasla il grafico di {abs(passo)} verso {verso}.',
            ['Le traslazioni orizzontali cambiano il segno dell\'argomento.', f'Per x {"+ " + str(abs(passo)) if passo > 0 else "− " + str(abs(passo))} lo spostamento è verso {verso}.', 'Per gli spostamenti verticali si somma fuori dalla funzione.'],
        )

    # 8. logaritmi con argomento esatto
    for base, valore in [(2, 8), (2, 16), (2, 32), (2, 64), (2, 128), (3, 9), (3, 27), (3, 81),
                          (5, 25), (5, 125), (10, 100), (10, 1000), (10, 10000), (4, 16), (4, 64),
                          (6, 36), (7, 49), (9, 81)]:
        e = round(__import__('math').log(valore, base))
        arg.numero(
            f'Quanto vale log in base {base} di {valore}?',
            e,
            spiegazione=f'{base}{apice(e)} = {valore}, quindi il logaritmo in base {base} vale {e}.',
            passaggi=[f'Si cerca l\'esponente da dare a {base}.', f'{base}{apice(e)} = {valore}.', f'Il logaritmo vale {e}.'],
        )

    # 9. esponenziali: per quale x si ha un certo valore
    for base, e in [(2, 5), (2, 6), (3, 4), (3, 5), (5, 2), (5, 3), (10, 2), (10, 3), (4, 3), (2, 7),
                    (6, 2), (7, 2), (2, 8), (3, 6), (8, 2)]:
        valore = base ** e
        arg.numero(
            f'Data f(x) = {base}ˣ, per quale x si ha f(x) = {valore}?',
            e,
            spiegazione=f'{base}ˣ = {valore} = {base}{apice(e)}, quindi x = {e}.',
            passaggi=[f'Si scrive {valore} come potenza di {base}.', f'{base}{apice(e)} = {valore}.', f'x = {e}.'],
        )

    # 10. composizione di funzioni
    for a, b, c, d, k in [(2, 1, 3, -2, 4), (3, 2, 1, 5, 2), (5, -1, 2, 3, 1), (4, 3, 2, -1, 5), (1, 4, 3, 2, -2),
                          (6, -2, 2, 1, 3), (7, 0, 1, 3, 2), (2, 5, 4, -3, 1), (3, -4, 2, 2, 4), (8, 1, 2, 0, 3),
                          (5, 2, 3, -5, 2), (9, -3, 1, 7, 2), (4, 2, 5, 1, -1), (2, -7, 6, 2, 3), (10, 1, 2, -4, 2),
                          (3, 3, 4, 5, 1), (12, -6, 1, 2, 4), (2, 0, 7, -1, 2), (5, 4, 2, 2, -3), (6, 5, 3, -2, 1)]:
        valore = a * (c * k + d) + b
        arg.numero(
            f'Date f(x) = {a}x {"+" if b >= 0 else "−"} {abs(b)} e g(x) = {c}x {"+" if d >= 0 else "−"} {abs(d)}, quanto vale f(g({k}))?',
            valore,
            spiegazione=f'Prima g({k}) = {c} · {k} {"+" if d >= 0 else "−"} {abs(d)} = {c * k + d}, poi f applicata a quel valore dà {a} · {c * k + d} {"+" if b >= 0 else "−"} {abs(b)} = {valore}.',
            passaggi=[f'g({k}) = {c * k + d}.', f'f({c * k + d}) = {a} · {c * k + d} {"+" if b >= 0 else "−"} {abs(b)}.', f'Il risultato è {valore}.'],
        )

    # 11. funzione inversa
    for a, b, y in [(2, 1, 9), (3, -2, 10), (4, 5, 21), (5, 0, 20), (2, 7, 15), (6, -1, 17), (3, 4, 19),
                    (7, 2, 30), (8, -3, 29), (9, 1, 46), (10, 5, 45), (4, -6, 10), (2, 3, 11), (5, -4, 16),
                    (3, 8, 26), (6, 2, 32), (7, -5, 23), (8, 4, 36)]:
        x = (y - b) // a
        arg.numero(
            f'Data f(x) = {a}x {"+" if b >= 0 else "−"} {abs(b)}, quanto vale f⁻¹({y})?',
            x,
            spiegazione=f'Si risolve {a}x {"+" if b >= 0 else "−"} {abs(b)} = {y}: x = ({y} {"+" if -b >= 0 else "−"} {abs(b)}) : {a} = {x}.',
            passaggi=[f'La funzione inversa si trova scambiando x e y.', f'{a}x = {y - b}.', f'x = {x}.'],
        )

    # 12. pendenza di una retta per due punti
    for x1, y1, x2, y2 in [(1, 2, 3, 8), (0, 1, 4, 9), (2, 3, 5, 9), (-1, 4, 2, 10), (1, 5, 4, 14),
                           (3, 2, 7, 10), (0, 0, 5, 15), (2, 7, 6, 15), (-2, 1, 2, 9), (1, 0, 6, 20),
                           (4, 3, 8, 11), (5, 2, 9, 14), (-3, 5, 1, 13), (2, -1, 6, 11), (7, 3, 10, 12)]:
        pendenza = (y2 - y1) // (x2 - x1)
        arg.numero(
            f'Quanto vale il coefficiente angolare della retta che passa per ({x1}; {y1}) e ({x2}; {y2})?',
            pendenza,
            spiegazione=f'Il coefficiente angolare è (y₂ − y₁)/(x₂ − x₁) = ({y2} − {y1})/({x2} − {x1}) = {pendenza}.',
            passaggi=[f'Differenza delle ordinate: {y2} − {y1} = {y2 - y1}.', f'Differenza delle ascisse: {x2} − {x1} = {x2 - x1}.', f'Il rapporto è {pendenza}.'],
        )

    # 13. vertice della parabola
    for a, xv in [(1, 2), (1, -3), (2, 1), (1, 4), (3, -1), (1, 0), (2, 3), (1, -5), (4, 2), (1, 6),
                  (2, -2), (3, 2), (5, 1), (1, 7), (6, -1)]:
        b = -2 * a * xv
        c = 0
        arg.numero(
            f'Qual è l\'ascissa del vertice della parabola y = {a}x² {"+" if b >= 0 else "−"} {abs(b)}x?',
            xv,
            spiegazione=f'L\'ascissa del vertice è −b/(2a) = {f"−{b}" if b > 0 else abs(b)}/(2 · {a}) = {xv}.',
            passaggi=['Per una parabola y = ax² + bx + c l\'ascissa del vertice è −b/(2a).', f'Qui b = {b} e a = {a}.', f'−({b})/(2 · {a}) = {xv}.'],
        )

    # 14. monotonia
    for xv in (3, -2, 4, 1, 2, -3, 5):
        giusta = f'x > {xv}'
        sbagliate = [f'x < {xv}', f'x > {-xv}', 'tutto il dominio']
        arg.scelta(
            f'La funzione f(x) = x² {"+" if -2 * xv >= 0 else "−"} {abs(2 * xv)}x è crescente per:',
            [giusta] + sbagliate,
            giusta,
            f'L\'ascissa del vertice è {xv}; la parabola volge la concavità verso l\'alto, quindi cresce dopo il vertice: {giusta}.',
            ['Una parabola con il coefficiente di x² positivo decresce prima del vertice e cresce dopo.', f'Il vertice ha ascissa {xv}.', f'È crescente per {giusta}.'],
        )

    # 15. valore assoluto
    for a, k in [(2, 5), (3, 1), (1, 4), (4, 0), (5, 2), (2, 7), (6, 3), (0, 3), (7, 5), (3, 8)]:
        valore = abs(k - a)
        arg.numero(
            f'Data f(x) = |x − {a}|, quanto vale f({k})?',
            valore,
            spiegazione=f'f({k}) = |{k} − {a}| = |{k - a}| = {valore}.',
            passaggi=[f'{k} − {a} = {k - a}.', f'Il valore assoluto di {k - a} è {valore}.', f'f({k}) = {valore}.'],
        )

    # 16. distanza fra due punti
    for x1, y1, x2, y2, d in [(0, 0, 3, 4, 5), (1, 1, 4, 5, 5), (0, 0, 6, 8, 10), (2, 3, 2, 9, 6),
                              (1, 2, 13, 7, 13), (-1, -1, 2, 3, 5), (3, 4, 0, 0, 5), (5, 0, 10, 12, 13),
                              (0, 5, 12, 0, 13), (2, 2, 8, 10, 10), (4, 1, 4, 7, 6), (-2, 3, 1, 7, 5),
                              (1, 0, 9, 6, 10), (6, 2, 15, 14, 15), (0, 0, 8, 15, 17)]:
        arg.numero(
            f'Quanto distano i punti ({x1}; {y1}) e ({x2}; {y2})?',
            d,
            spiegazione=f'Distanza = √(({x2} − ({x1}))² + ({y2} − ({y1}))²) = √({(x2 - x1) ** 2} + {(y2 - y1) ** 2}) = {d}.',
            passaggi=[f'Differenza delle ascisse: {x2 - x1}.', f'Differenza delle ordinate: {y2 - y1}.', f'La radice di {((x2 - x1) ** 2) + ((y2 - y1) ** 2)} è {d}.'],
        )
