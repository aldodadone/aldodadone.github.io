"""Limiti e continuità: circa 220 esercizi in più (triennio)."""


def aggiungi(m):
    arg = m.argomento(
        'limiti',
        'Limiti e continuità',
        'Triennio',
        'Limiti notevoli, forme indeterminate, comportamento all\'infinito, continuità.',
    )

    # 1. limite di un polinomio in un punto
    for a, b, c, punto in [(2, 3, 1, 2), (3, -1, 4, 1), (1, 4, -2, 3), (5, 2, 0, -1), (4, -3, 5, 2),
                           (2, 6, 1, 0), (3, 0, -7, 2), (6, -2, 3, 1), (1, -5, 2, 4), (-2, 3, 1, 3),
                           (4, 1, -1, 2), (7, -4, 2, 1), (2, -2, 8, 3), (5, 3, -6, -2), (3, 5, 2, 0),
                           (8, -1, 4, 1), (1, 2, -3, 5), (2, 4, 7, -3), (6, 1, -2, 2), (9, -3, 5, 1),
                           (4, 5, 0, 3), (3, -6, 1, 2), (5, 0, 9, -1), (2, 7, -4, 4), (10, -2, 3, 1)]:
        valore = a * punto * punto + b * punto + c
        arg.numero(
            f'Quanto vale il limite per x → {punto} di ({a}x² {"+" if b >= 0 else "−"} {abs(b)}x {"+" if c >= 0 else "−"} {abs(c)})?',
            valore,
            spiegazione=f'Il polinomio è continuo, quindi basta sostituire: {a} · ({punto})² {"+" if b * punto >= 0 else "−"} {abs(b * punto)} {"+" if c >= 0 else "−"} {abs(c)} = {valore}.',
            passaggi=['Per le funzioni continue il limite è il valore della funzione nel punto.', f'e({punto}) = {a} · {punto * punto} {"+" if b * punto >= 0 else "−"} {abs(b * punto)} {"+" if c >= 0 else "−"} {abs(c)}.', f'Il limite vale {valore}.'],
        )

    # 2. forma indeterminata con una differenza di quadrati
    for a in (1, 2, 3, 4, 5, 6, 7, 8, 9, 10, -1, -2, -3, -4, 12, 15, 20, -5, 25, 30):
        arg.numero(
            f'Quanto vale il limite per x → {a} di (x² − {a * a})/(x − {a})?',
            a * 2,
            spiegazione=f'x² − {a * a} = (x − {a})(x + {a}); semplificando resta x + {a}, che per x → {a} vale {a * 2}.',
            passaggi=[f'Si scompone il numeratore: (x − {a})(x + {a}).', 'Si semplifica il fattore (x − a).', f'Il limite di x + {a} per x → {a} è {a * 2}.'],
        )

    # 3. razionale all'infinito con lo stesso grado
    for p, q in [(4, 2), (6, 3), (8, 4), (9, 3), (10, 5), (12, 4), (15, 5), (14, 7), (18, 6), (20, 4),
                 (6, 2), (24, 8), (3, 3), (16, 2)]:
        arg.numero(
            f'Quanto vale il limite per x → +∞ di ({p}x² + 1)/({q}x² − 3)?',
            p / q,
            tolleranza=0.0005,
            spiegazione=f'A numeratore e denominatore conta il termine di grado massimo: il limite è {p}/{q} = {p / q}.',
            passaggi=['Si raccoglie x² sopra e sotto.', f'Il rapporto fra i coefficienti è {p} : {q}.', f'Il limite vale {round(p / q, 4)}.'],
        )

    # 4. numeratore di grado inferiore
    for p, q in [(3, 2), (5, 4), (7, 3), (2, 5), (9, 6), (4, 7), (8, 3), (6, 9), (1, 2), (10, 3),
                 (12, 5), (15, 7), (20, 9), (11, 4), (13, 6)]:
        arg.numero(
            f'Quanto vale il limite per x → +∞ di ({p}x + 1)/({q}x² + 2)?',
            '0' if False else 0,
            spiegazione='Il denominatore cresce come x², il numeratore come x: il rapporto tende a zero.',
            passaggi=[f'Si raccoglie x² al denominatore e x al numeratore.', 'Resta un termine con 1/x, che tende a zero.', 'Il limite è 0.'],
        )

    # 5. numeratore di grado superiore
    for p, q in [(2, 3), (5, 2), (4, 7), (3, 5), (6, 2), (8, 3), (10, 4), (7, 2), (9, 5), (12, 3)]:
        for segno in (1, -1):
            giusta = '+∞' if segno > 0 else '−∞'
            arg.scelta(
                f'Quanto vale il limite per x → +∞ di ({"−" if segno < 0 else ""}{p}x³ + 1)/({q}x² + 2)?',
                [giusta, '0' if segno > 0 else '+∞', f'{p}/{q}', '1'],
                giusta,
                f'Il grado del numeratore è maggiore di quello del denominatore: il rapporto cresce come x e tende a {giusta}.',
                ['Si confrontano i gradi dei due polinomi.', 'Qui il numeratore cresce più in fretta.', f'Il limite è {giusta}.'],
            )

    # 6. limite notevole del seno
    for k in (2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 15, 20, 1, 25, 30):
        arg.numero(
            f'Quanto vale il limite per x → 0 di sin({k}x)/x?',
            k,
            spiegazione=f'Con il limite notevole sin u / u → 1 si scrive sin({k}x)/x = {k} · sin({k}x)/({k}x), che tende a {k}.',
            passaggi=['Si moltiplica e divide per lo stesso fattore.', f'sin({k}x)/({k}x) tende a 1.', f'Il limite è {k}.'],
        )

    # 7-10. limiti notevoli
    notevoli = [
        ('(1 − cos x)/x²', '1/2', ['0', '1', '+∞'], 'Vale 1/2: si usa cos x ≈ 1 − x²/2 vicino a zero.'),
        ('(eˣ − 1)/x', '1', ['0', 'e', '+∞'], 'È il limite che definisce la derivata di eˣ in zero, cioè 1.'),
        ('ln(1 + x)/x', '1', ['0', 'e', '−∞'], 'Anche qui il limite vale 1: è la derivata di ln(1 + x) in zero.'),
        ('(1 + 1/x)ˣ per x → +∞', 'e', ['1', '+∞', '0'], 'È una delle definizioni del numero di Nepero.'),
        ('sin x/x per x → 0', '1', ['0', '+∞', '−1'], 'Il seno e l\'arco sono quasi uguali per angoli piccoli.'),
        ('(1 − cos x)/x per x → 0', '0', ['1', '1/2', '+∞'], 'Il numeratore va a zero come x², il denominatore come x: il rapporto tende a zero.'),
        ('x·sin(1/x) per x → 0', '0', ['1', '+∞', 'non esiste'], 'Il seno resta fra −1 e 1, quindi il prodotto tende a zero.'),
        ('(e^(2x) − 1)/x per x → 0', '2', ['1', '0', 'e²'], 'Si porta il 2 fuori: 2 · (e^(2x) − 1)/(2x) → 2.'),
    ]
    for testo, giusta, sbagliate, nota in notevoli:
        arg.scelta(
            f'Quanto vale il limite di {testo}?',
            [giusta] + sbagliate,
            giusta,
            nota,
            ['Si riconosce un limite notevole.', 'Si può moltiplicare e dividere per il fattore che serve.', f'Il risultato è {giusta}.'],
        )

    # 11. rapporto fra i coefficienti all'infinito
    for a, b, c, d in [(4, 1, 2, 3), (6, -2, 3, 1), (8, 5, 4, 0), (9, 1, 3, 2), (10, 4, 5, 1),
                       (12, -1, 6, 3), (15, 2, 5, 0), (14, 3, 7, 1), (18, 0, 6, 2), (20, 5, 4, 1),
                       (21, 1, 7, 3), (24, -3, 8, 2), (30, 2, 10, 5), (16, 1, 4, 2), (25, 4, 5, 1)]:
        valore = a / c
        arg.numero(
            f'Quanto vale il limite per x → +∞ di ({a}x {"+" if b >= 0 else "−"} {abs(b)})/({c}x {"+" if d >= 0 else "−"} {abs(d)})?',
            valore,
            tolleranza=0.0005,
            spiegazione=f'A numeratore e denominatore conta il coefficiente di x: il limite è {a} : {c} = {valore}.',
            passaggi=['Si raccoglie x sopra e sotto.', f'Resta il rapporto {a}/{c}.', f'Il limite vale {round(valore, 4)}.'],
        )

    # 12. continuità
    affermazioni = [
        ('Una funzione è continua in un punto se:', 'il limite coincide con il valore della funzione', ['la derivata è positiva', 'il limite è infinito', 'la funzione è crescente'], 'Servono limite finito uguale al valore nel punto.'),
        ('Una funzione continua in un intervallo chiuso e limitato:', 'assume massimo e minimo', ['è sempre costante', 'non può avere zeri', 'è sempre derivabile'], 'È il teorema di Weierstrass.'),
        ('Un punto di discontinuità a salto si ha quando:', 'i limiti da destra e da sinistra sono finiti ma diversi', ['il limite è infinito', 'la funzione vale zero', 'la derivata è nulla'], 'Il grafico si interrompe con un salto di quota.'),
        ('La funzione f(x) = 1/x in x = 0:', 'ha una discontinuità infinita', ['è continua', 'ha una discontinuità eliminabile', 'non è definita ma è continua'], 'Non è definita in zero e i limiti sono infiniti.'),
        ('Se i limiti da destra e da sinistra coincidono, allora:', 'il limite esiste', ['la funzione è derivabile', 'la funzione vale zero', 'la funzione è costante'], 'È la condizione per l\'esistenza del limite.'),
        ('Il teorema degli zeri richiede che la funzione:', 'sia continua e cambi segno agli estremi', ['sia derivabile', 'sia crescente', 'sia positiva'], 'Allora esiste almeno un punto in cui si annulla.'),
        ('La funzione f(x) = x² è continua:', 'su tutta la retta reale', ['solo per x > 0', 'solo per x interi', 'solo in zero'], 'I polinomi sono continui ovunque.'),
        ('Una discontinuità eliminabile si riconosce perché:', 'il limite esiste ma non coincide col valore della funzione', ['i limiti laterali sono diversi', 'il limite è infinito', 'la funzione è costante'], 'Basterebbe ridefinire il valore nel punto.'),
    ]
    for domanda, giusta, sbagliate, nota in affermazioni:
        arg.scelta(domanda, [giusta] + sbagliate, giusta, nota, ['Si parte dalla definizione di limite.', 'La continuità confronta limite e valore della funzione.', f'La risposta è: {giusta}.'])

    # 13. asintoto verticale
    for a in (1, 2, 3, 4, 5, -1, -2, -3, 6, 7, 8, 10):
        arg.scelta(
            f'Quale asintoto verticale ha il grafico di f(x) = 1/(x {"+" if -a >= 0 else "−"} {abs(a)})?',
            [f'x = {a}', f'x = {-a}', 'y = 0', 'y = 1'],
            f'x = {a}',
            f'Il denominatore si annulla per x = {a}: lì la funzione tende all\'infinito.',
            ['Gli asintoti verticali si cercano dove la funzione non è definita.', f'x {"+" if -a >= 0 else "−"} {abs(a)} = 0 dà x = {a}.', f'L\'asintoto è x = {a}.'],
        )

    # 14. limite della radice
    for n in (4, 9, 16, 25, 36, 49, 64, 81, 100, 121):
        arg.numero(
            f'Quanto vale il limite per x → {n} di √x?',
            int(n ** 0.5),
            spiegazione=f'La radice quadrata è continua nel suo dominio: √{n} = {int(n ** 0.5)}.',
            passaggi=['La funzione è continua per x ≥ 0.', f'Si sostituisce: √{n}.', f'Il limite vale {int(n ** 0.5)}.'],
        )

    # 15. limite all'infinito negativo
    for p, q in [(4, 2), (6, 3), (9, 3), (10, 5), (8, 4), (12, 4), (15, 5), (14, 7), (18, 6), (20, 4),
                 (6, 2), (24, 8), (16, 2), (21, 7), (27, 9)]:
        arg.numero(
            f'Quanto vale il limite per x → −∞ di ({p}x² + 2)/({q}x² − 5)?',
            p / q,
            tolleranza=0.0005,
            spiegazione=f'Anche per x → −∞ conta il rapporto fra i coefficienti di x²: {p} : {q} = {round(p / q, 4)}.',
            passaggi=['Si raccoglie x² sopra e sotto.', 'Il segno di x non conta perché compare al quadrato.', f'Il limite vale {round(p / q, 4)}.'],
        )

    # 16. differenza di cubi
    for a in (1, 2, 3, 4, 5, -1, -2, 6, 7, 8, 10, -3, 12, 15, 20):
        arg.numero(
            f'Quanto vale il limite per x → {a} di (x³ − {a ** 3})/(x − {a})?',
            3 * a * a,
            spiegazione=f'x³ − {a ** 3} = (x − {a})(x² + {a}x + {a * a}); semplificando resta x² + {a}x + {a * a}, che in x = {a} vale {3 * a * a}.',
            passaggi=[f'Si scompone la differenza di cubi.', f'Si semplifica il fattore (x − {a}).', f'Il limite è {3 * a * a}.'],
        )
