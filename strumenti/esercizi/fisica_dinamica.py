"""Forze e dinamica: 200 esercizi (13 a scelta + 7 a completamento per generatore)."""

import math

from comune import numero_it


def aggiungi(b):
    rng = b.rng
    arg = b.argomento(
        'dinamica',
        'Forze e dinamica',
        'Biennio',
        'Seconda legge di Newton, peso, attrito, composizione di forze, piano inclinato, principi.',
    )

    def forma(i):
        return 'scelta' if i < 13 else 'completamento'

    # 1. F = m a
    for i, (m, a) in enumerate(b.campione([(m, a) for m in (2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 25, 50) for a in (2, 3, 4, 5, 6, 8, 10)], 20)):
        f = m * a
        arg.quantita(
            f"Un carrello di {numero_it(m)} kg accelera di {numero_it(a)} m/s². Quanto vale la forza risultante su di esso?",
            f, 'N',
            [m + a, round(m / a, 2), m * a * 2, round(a / m, 3)],
            f"Seconda legge di Newton: F = m · a = {m} · {a} = {numero_it(f)} N.",
            ['F = m · a.', f'F = {m} kg · {a} m/s².', f'F = {numero_it(f)} N.'],
            forma(i),
        )

    # 2. a = F / m
    for i, (m, f) in enumerate(b.campione([(m, a * m) for m in (2, 3, 4, 5, 6, 8, 10, 12, 15, 20) for a in (2, 3, 4, 5, 8)], 20)):
        a = round(f / m, 2)
        arg.quantita(
            f"Una forza risultante di {numero_it(f)} N agisce su un corpo di {numero_it(m)} kg. Qual è la sua accelerazione?",
            a, 'm/s²',
            [f * m, round(f / (m * 2), 2), round(m / f, 3), round(a * 2, 2)],
            f"Dalla F = m a si ricava a = F / m = {f} : {m} = {numero_it(a)} m/s².",
            ['F = m · a, quindi a = F / m.', f'a = {numero_it(f)} : {numero_it(m)}.', f'a = {numero_it(a)} m/s².'],
            forma(i),
        )

    # 3. peso apparente in ascensore
    for i, (m, a, verso) in enumerate(b.campione([
        (m, a, verso) for m in (50, 60, 70, 80) for a in (1, 2, 3, 4) for verso in ('sale', 'scende')
    ], 20)):
        segno = 1 if verso == 'sale' else -1
        segno_txt = '+' if segno == 1 else '−'
        n = round(m * (9.8 + segno * a), 1)
        arg.quantita(
            f"Un ascensore {verso} con accelerazione di {numero_it(a)} m/s². Una persona di {numero_it(m)} kg è su una bilancia: quanto segna la bilancia (g = 9,8 m/s²)?",
            n, 'N',
            [round(m * 9.8, 1), round(m * a, 1), round(m * (9.8 - segno * a), 1), round(m * (9.8 + segno * a) * 2, 1)],
            f"La bilancia misura la forza normale del pavimento: N = m (g {segno_txt} a) = {numero_it(m)} · {numero_it(round(9.8 + segno * a, 1))} = {numero_it(n)} N.",
            ['La bilancia non misura il peso vero, ma la forza normale del pavimento.', f'N = m · (g {segno_txt} a).', f'N = {numero_it(m)} · {numero_it(round(9.8 + segno * a, 1))} = {numero_it(n)} N.'],
            forma(i),
        )

    # 4. peso sulla Terra
    for i, m in enumerate(b.campione([2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 25, 30, 40, 50, 60, 70, 80, 100], 20)):
        p = round(m * 9.8, 1)
        arg.quantita(
            f"Quanto pesa un corpo di {numero_it(m)} kg sulla Terra (g = 9,8 m/s²)?",
            p, 'N',
            [m, round(m * 1.6, 1), round(m * 9.8 * 2, 1), round(m * 98, 1)],
            f"Il peso è P = m g = {m} · 9,8 = {numero_it(p)} N: la massa invece resta {numero_it(m)} kg.",
            ['Peso e massa non sono la stessa cosa: la massa è in kg, il peso in newton.', f'P = m · g = {m} · 9,8.', f'P = {numero_it(p)} N.'],
            forma(i),
        )

    # 5. accelerazione di gravità da peso e massa
    for i, (m, g) in enumerate(b.campione([
        (m, g) for m in (2, 3, 4, 5, 6, 8, 10, 12) for g in (1.6, 3.7, 8.9, 9.8, 24.8)
    ], 20)):
        peso = round(m * g, 1)
        arg.quantita(
            f"Su un pianeta un corpo di {numero_it(m)} kg pesa {numero_it(peso)} N. Quanto vale l'accelerazione di gravità su quel pianeta?",
            g, 'm/s²',
            [round(m / peso, 3), round(peso * m, 1), round(peso / (m * 2), 2), round(peso / m / 10, 3)],
            f"Il peso è P = m g, quindi g = P : m = {numero_it(peso)} : {numero_it(m)} = {numero_it(g)} m/s².",
            ['Il peso è P = m g, quindi g = P / m.', f'g = {numero_it(peso)} : {numero_it(m)}.', f'g = {numero_it(g)} m/s².'],
            forma(i),
        )

    # 6. attrito radente
    for i, (m, mu) in enumerate(b.campione([(m, mu) for m in (2, 4, 5, 8, 10, 20, 25, 40, 50) for mu in (0.2, 0.3, 0.4, 0.5, 0.6)], 20)):
        n = round(m * 9.8, 1)
        f = round(mu * n, 1)
        arg.quantita(
            f"Un blocco di {numero_it(m)} kg striscia su un piano orizzontale con coefficiente d'attrito {numero_it(mu)}. Quanto vale la forza d'attrito (g = 9,8 m/s²)?",
            f, 'N',
            [n, round(mu * m, 1), round(f * 2, 1), round(f / 2, 1)],
            f"Sul piano orizzontale N = m g = {numero_it(n)} N, quindi F = μ N = {numero_it(mu)} · {numero_it(n)} = {numero_it(f)} N.",
            ['La forza d\'attrito radente è F = μ · N.', f'Sul piano orizzontale N = m g = {numero_it(n)} N.', f'F = {numero_it(mu)} · {numero_it(n)} = {numero_it(f)} N.'],
            forma(i),
        )

    # 7. coefficiente d'attrito
    for i, (n, mu) in enumerate(b.campione([(n, mu) for n in (20, 30, 40, 50, 60, 80, 100, 120) for mu in (0.2, 0.25, 0.3, 0.4, 0.5)], 20)):
        f = round(n * mu, 1)
        arg.quantita(
            f"Per far scorrere un corpo serve una forza di {numero_it(f)} N, mentre la reazione normale vale {numero_it(n)} N. Quanto vale il coefficiente d'attrito?",
            round(f / n, 2), '',
            [round(n * f, 1), round(f / n * 2, 2), round(n / f, 2), round(f / (n * 10), 3)],
            f"μ = F / N = {numero_it(f)} : {numero_it(n)} = {numero_it(round(f / n, 2))}, un numero puro senza unità.",
            ['La forza d\'attrito è F = μ · N.', f'Ricavo μ = F / N = {numero_it(f)} : {numero_it(n)}.', f'μ = {numero_it(round(f / n, 2))}.'],
            forma(i),
        )

    # 8. forze opposte: risultante e accelerazione
    for i, (m, f1, f2) in enumerate(b.campione([
        (m, f1, f2) for m in (2, 3, 4, 5, 6, 8, 10) for f1, f2 in ((20, 8), (30, 10), (24, 6), (40, 15), (18, 4), (50, 20))
    ], 20)):
        a = round((f1 - f2) / m, 2)
        arg.quantita(
            f"Su un corpo di {numero_it(m)} kg agiscono due forze opposte di {numero_it(f1)} N e {numero_it(f2)} N. Qual è la sua accelerazione?",
            a, 'm/s²',
            [round((f1 + f2) / m, 2), round(f1 - f2, 1), round((f1 - f2) / (m * 2), 2), round(f1 / m, 2)],
            f"La risultante è {numero_it(f1)} − {numero_it(f2)} = {numero_it(f1 - f2)} N, quindi a = R : m = {numero_it(f1 - f2)} : {numero_it(m)} = {numero_it(a)} m/s².",
            ['Le forze opposte si sottraggono, non si sommano.', f'R = {numero_it(f1)} − {numero_it(f2)} = {numero_it(f1 - f2)} N.', f'a = {numero_it(f1 - f2)} : {numero_it(m)} = {numero_it(a)} m/s².'],
            forma(i),
        )

    # 9. forze perpendicolari
    for i, (f1, f2) in enumerate(b.campione([(f1, f2) for f1 in (3, 4, 6, 8, 5, 12, 9, 15, 7, 20) for f2 in (4, 3, 8, 6, 12, 5, 12, 8, 24, 15)], 17)):
        r = round(math.sqrt(f1 * f1 + f2 * f2), 2)
        arg.quantita(
            f"Due forze di {numero_it(f1)} N e {numero_it(f2)} N sono perpendicolari fra loro. Quanto vale la loro risultante?",
            r, 'N',
            [f1 + f2, abs(f1 - f2), round(r / 2, 2), round(r * 2, 2)],
            f"Con forze perpendicolari si usa Pitagora: √({f1}² + {f2}²) = √{f1 * f1 + f2 * f2} = {numero_it(r)} N.",
            ['Le due forze formano un angolo di 90°, quindi non si sommano direttamente.', f'R = √({f1}² + {f2}²).', f'R = √{f1 * f1 + f2 * f2} = {numero_it(r)} N.'],
            forma(i),
        )

    # 10. concettuali sui principi
    casi = [
        ('Un corpo si muove a velocità costante. Che cosa puoi dire della forza risultante?',
         'È nulla',
         ['È costante e diretta come il moto', 'Non agisce nessuna forza', 'È uguale alla massa del corpo'],
         'Velocità costante significa accelerazione nulla, quindi per F = m a la risultante è nulla: le forze possono esserci, ma si equilibrano.'),
        ('Nel terzo principio della dinamica, azione e reazione:',
         'Hanno lo stesso modulo, versi opposti e agiscono su corpi diversi',
         ['Si annullano sempre perché sono opposte', 'Agiscono sullo stesso corpo', 'Hanno moduli sempre diversi'],
         'Le due forze sono uguali in modulo e opposte, ma stanno su corpi diversi: per questo non si annullano.'),
        ('Un corpo fermo su un tavolo ha una risultante nulla. Che cosa significa?',
         'Le forze che agiscono su di lui si equilibrano',
         ['Non agisce nessuna forza', 'Il peso è nullo', 'La massa è nulla'],
         'La risultante nulla non vuol dire assenza di forze: peso e reazione del tavolo si compensano.'),
        ('Che cosa misura la massa di un corpo?',
         'La quantità di materia, e non cambia con il luogo',
         ['La forza di gravità che lo attira', 'Il suo peso in newton', 'La sua velocità di caduta'],
         'La massa si misura in kg ed è una proprietà del corpo; il peso è la forza P = m g e cambia con g.'),
        ('Un libro resta fermo su un autobus che frena bruscamente: il libro scivola in avanti. Perché?',
         'Per inerzia il libro tende a mantenere la sua velocità',
         ['Perché il libro è più pesante dell\'autobus', 'Perché l\'autobus lo spinge in avanti', 'Perché la massa del libro diminuisce'],
         'Il primo principio dice che un corpo mantiene il suo stato di moto se la risultante è nulla: l\'autobus rallenta, il libro continua.'),
        ('Quando un corpo è in equilibrio?',
         'Quando la forza risultante su di lui è nulla',
         ['Quando non agisce nessuna forza', 'Quando la sua massa è piccola', 'Quando la sua velocità è massima'],
         'L\'equilibrio è la condizione di risultante nulla, che il corpo sia fermo o si muova di moto rettilineo uniforme.'),
        ('Il peso di un corpo cambia se lo porti sulla Luna perché:',
         'Cambia g, l\'accelerazione di gravità del luogo',
         ['Cambia la massa del corpo', 'Il corpo perde materia', 'La Luna non ha gravità'],
         'P = m g: la massa resta la stessa, cambia g, che sulla Luna è circa un sesto di quello terrestre.'),
        ('Se dimezzi la forza che agisce su un corpo di massa costante, la sua accelerazione:',
         'Diventa la metà',
         ['Raddoppia', 'Resta uguale', 'Diventa un quarto'],
         'a = F / m: l\'accelerazione è proporzionale alla forza, quindi dimezzando F si dimezza a.'),
        ('Due forze di 10 N e 4 N agiscono sullo stesso corpo nella stessa direzione e verso. La risultante vale:',
         '14 N',
         ['6 N', '40 N', '2,5 N'],
         'Forze con lo stesso verso si sommano: 10 + 4 = 14 N.'),
        ('Due forze uguali in modulo ma opposte in verso agiscono sullo stesso corpo. La risultante è:',
         'Nulla',
         ['Doppia', 'La metà di una delle due', 'Diretta come la forza maggiore'],
         'Due forze opposte sullo stesso corpo si annullano: la risultante è nulla e il corpo resta in equilibrio.'),
    ]
    for domanda, giusta, sbagliate, spiegazione in casi:
        arg.scelta(
            domanda,
            [giusta] + sbagliate,
            giusta,
            spiegazione,
            ['Rileggi la definizione e la seconda legge di Newton.', 'Controlla se le forze agiscono sullo stesso corpo o su corpi diversi.', 'La risultante è la somma vettoriale delle forze.'],
        )

    return arg
