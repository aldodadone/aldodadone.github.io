"""Fluidi: 200 esercizi (13 a scelta + 7 a completamento per generatore)."""

from comune import numero_it


def aggiungi(b):
    rng = b.rng
    arg = b.argomento(
        'fluidi',
        'Fluidi',
        'Triennio',
        'Pressione, legge di Stevino, spinta di Archimede, portata.',
    )

    def forma(i):
        return 'scelta' if i < 13 else 'completamento'

    # 1. pressione p = F / A
    for i, (f, area) in enumerate(b.campione([(f, a) for f in (100, 200, 300, 400, 500, 600, 800, 1000, 1200) for a in (0.02, 0.05, 0.1, 0.2, 0.25, 0.5)], 20)):
        p = round(f / area, 0)
        arg.quantita(
            f"Una forza di {numero_it(f)} N agisce su una superficie di {numero_it(area)} m². Quanto vale la pressione?",
            p, 'Pa',
            [round(f * area, 1), round(p * 2, 0), round(p / 2, 0), round(area / f, 5)],
            f"p = F / A = {numero_it(f)} : {numero_it(area)} = {numero_it(p)} Pa.",
            ['La pressione è la forza per unità di superficie: p = F / A.', f'p = {numero_it(f)} : {numero_it(area)}.', f'p = {numero_it(p)} Pa.'],
            forma(i),
        )

    # 2. legge di Stevino
    for i, h in enumerate(b.campione([0.5, 1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10], 20)):
        p = round(1000 * 9.8 * h, 0)
        arg.quantita(
            f"Quanto vale la pressione dell'acqua a una profondità di {numero_it(h)} m (ρ = 1000 kg/m³, g = 9,8 m/s²)?",
            p, 'Pa',
            [round(1000 * h, 1), round(1000 * 9.8, 1), round(p * 2, 0), round(p / 2, 0)],
            f"Legge di Stevino: p = ρ g h = 1000 · 9,8 · {numero_it(h)} = {numero_it(p)} Pa.",
            ['Nei liquidi la pressione cresce con la profondità: p = ρ g h.', f'p = 1000 · 9,8 · {numero_it(h)}.', f'p = {numero_it(p)} Pa.'],
            forma(i),
        )

    # 3. forza da pressione
    for i, (p, area) in enumerate(b.campione([(p, a) for p in (1000, 2000, 5000, 10000, 20000, 50000) for a in (0.01, 0.02, 0.05, 0.1, 0.2)], 20)):
        f = round(p * area, 1)
        arg.quantita(
            f"Su una superficie di {numero_it(area)} m² agisce una pressione di {numero_it(p)} Pa. Quanto vale la forza?",
            f, 'N',
            [round(p / area, 0), round(f * 2, 1), round(f / 2, 2), round(p * area * 10, 1)],
            f"Da p = F / A ricavo F = p · A = {numero_it(p)} · {numero_it(area)} = {numero_it(f)} N.",
            ['La pressione è forza per unità di area: p = F / A.', f'F = {numero_it(p)} · {numero_it(area)}.', f'F = {numero_it(f)} N.'],
            forma(i),
        )

    # 4. spinta di Archimede
    for i, (volume, densita) in enumerate(b.campione([(v, d) for v in (0.001, 0.002, 0.005, 0.01, 0.02, 0.05) for d in (1000, 800, 900, 1200)], 20)):
        spinta = round(densita * volume * 9.8, 2)
        arg.quantita(
            f"Un corpo di volume {numero_it(volume)} m³ è immerso in un liquido di densità {numero_it(densita)} kg/m³. Quanto vale la spinta di Archimede (g = 9,8 m/s²)?",
            spinta, 'N',
            [round(densita * volume, 2), round(spinta * 2, 2), round(spinta / 2, 2), round(volume / densita, 5)],
            f"La spinta è il peso del liquido spostato: S = ρ V g = {numero_it(densita)} · {numero_it(volume)} · 9,8 ≈ {numero_it(spinta)} N.",
            ['La spinta di Archimede è il peso del fluido spostato: S = ρ V g.', f'S = {numero_it(densita)} · {numero_it(volume)} · 9,8.', f'S ≈ {numero_it(spinta)} N.'],
            forma(i),
        )

    # 5. portata Q = V / t
    for i, (volume, t) in enumerate(b.campione([(v, t) for v in (1, 2, 3, 4, 5, 6, 8, 10) for t in (2, 4, 5, 10, 20)], 20)):
        portata = round(volume / t, 3)
        arg.quantita(
            f"Da un tubo escono {numero_it(volume)} m³ di acqua in {numero_it(t)} s. Quanto vale la portata?",
            portata, 'm³/s',
            [round(volume * t, 1), round(portata * 1000, 2), round(portata / 2, 3), round(t / volume, 3)],
            f"Portata: Q = V / t = {numero_it(volume)} : {numero_it(t)} = {numero_it(portata)} m³/s.",
            ['La portata è il volume di fluido che passa in un secondo: Q = V / t.', f'Q = {numero_it(volume)} : {numero_it(t)}.', f'Q = {numero_it(portata)} m³/s.'],
            forma(i),
        )

    # 6. portata Q = A v
    for i, (area, v) in enumerate(b.campione([(a, v) for a in (0.001, 0.002, 0.005, 0.01, 0.02, 0.05, 0.1) for v in (1, 2, 3, 4, 5, 10)], 20)):
        portata = round(area * v, 3)
        arg.quantita(
            f"L'acqua scorre a {numero_it(v)} m/s in un tubo di sezione {numero_it(area)} m². Quanto vale la portata?",
            portata, 'm³/s',
            [round(area / v, 3), round(area * v * 10, 2), round(portata / 10, 4), round(area + v, 2)],
            f"Q = A · v = {numero_it(area)} · {numero_it(v)} = {numero_it(portata)} m³/s.",
            ['La portata è sezione per velocità: Q = A · v.', f'Q = {numero_it(area)} · {numero_it(v)}.', f'Q = {numero_it(portata)} m³/s.'],
            forma(i),
        )

    # 7. Stevino con mercurio
    for i, (densita, h) in enumerate(b.campione([(d, h) for d in (1000, 800, 920, 13600) for h in (0.1, 0.2, 0.5, 1, 1.5)], 20)):
        p = round(densita * 9.8 * h, 0)
        nome = {1000: 'acqua', 800: 'alcol', 920: 'olio', 13600: 'mercurio'}[densita]
        arg.quantita(
            f"Quanto vale la pressione sul fondo di un recipiente alto {numero_it(h)} m pieno di {nome} (ρ = {numero_it(densita)} kg/m³, g = 9,8 m/s²)?",
            p, 'Pa',
            [round(densita * h, 1), round(densita * 9.8, 1), round(p * 2, 0), round(p / 10, 1)],
            f"p = ρ g h = {numero_it(densita)} · 9,8 · {numero_it(h)} = {numero_it(p)} Pa.",
            ['La pressione sul fondo non dipende dalla forma del recipiente.', f'p = {numero_it(densita)} · 9,8 · {numero_it(h)}.', f'p = {numero_it(p)} Pa.'],
            forma(i),
        )

    # 8. pressione in atmosfere
    for i, p in enumerate(b.campione([101325, 202650, 50662, 10132, 1013250], 20)):
        atm = round(p / 101325, 2)
        arg.quantita(
            f"Una pressione di {numero_it(p)} Pa a quante atmosfere corrisponde (1 atm = 1,0×10⁵ Pa)?",
            atm, 'atm',
            [round(p / 1000, 2), round(atm * 10, 2), round(p * 100 / 101325, 2), round(101325 / p, 5)],
            f"1 atm ≈ 1,0×10⁵ Pa, quindi {numero_it(p)} : 101325 ≈ {numero_it(atm)} atm.",
            ['La pressione atmosferica vale circa 101 000 Pa.', f'p / 101325 = {numero_it(p)} : 101325.', f'≈ {numero_it(atm)} atm.'],
            forma(i),
        )

    # 9. concettuali
    casi = [
        ('Un palombaro immerso più in profondità sente una pressione:',
         'Maggiore, perché l\'acqua sopra di lui pesa di più',
         ['Minore, perché è più vicino al fondo', 'Uguale, la pressione non cambia', 'Nulla, l\'acqua lo protegge'],
         'La pressione idrostatica cresce con la profondità: p = ρ g h.'),
        ('Un corpo più denso dell\'acqua affonda perché:',
         'La spinta di Archimede è minore del suo peso',
         ['L\'acqua lo respinge verso il fondo', 'La sua massa aumenta in acqua', 'Non subisce nessuna forza'],
         'Se ρ del corpo è maggiore di quella del liquido, il peso supera la spinta e il corpo scende.'),
        ('Perché le navi di acciaio galleggiano?',
         'Perché il volume immerso sposta molta acqua e la spinta uguaglia il peso',
         ['Perché l\'acciaio è più leggero dell\'acqua', 'Perché il motore le tiene su', 'Perché sono ferme'],
         'La spinta di Archimede dipende dal volume immerso, non solo dal materiale: la nave cava sposta molta acqua.'),
        ('La pressione atmosferica a livello del mare vale circa:',
         '1,0×10⁵ Pa',
         ['1,0×10³ Pa', '1,0×10⁷ Pa', '1,0 Pa'],
         'L\'atmosfera produce una pressione di circa 101 000 Pa, pari a poco più di un bar.'),
        ('La pressione in un liquido fermo dipende da:',
         'Profondità e densità del liquido',
         ['Forma del recipiente', 'Quantità totale di liquido', 'Velocità di versamento'],
         'Per la legge di Stevino p = ρ g h dipende solo da densità e profondità.'),
        ('Se la sezione di un tubo raddoppia, con la stessa portata la velocità del fluido:',
         'Dimezza',
         ['Raddoppia', 'Resta uguale', 'Quadruplica'],
         'Q = A v: a portata costante, raddoppiando la sezione la velocità si dimezza.'),
        ('La pressione si misura in:',
         'Pascal (Pa)',
         ['Newton (N)', 'Joule (J)', 'Bar per metro'],
         '1 Pa = 1 N/m²: è la forza per unità di superficie.'),
        ('Un corpo galleggia quando:',
         'La sua densità media è minore di quella del liquido',
         ['La sua massa è maggiore del liquido', 'Il suo volume è nullo', 'La gravità è nulla'],
         'Galleggia se il peso del volume immerso eguaglia il peso del corpo: serve densità media minore.'),
        ('Perché la pressione sul fondo di un lago non dipende dalla forma del fondo?',
         'Perché dipende solo dalla profondità e dalla densità del liquido',
         ['Perché il fondo è sempre piano', 'Perché l\'acqua è incomprimibile', 'Perché la pressione è la stessa ovunque'],
         'La legge di Stevino p = ρ g h riguarda solo profondità e densità.'),
        ('Un fluido ideale in un tubo orizzontale con sezione minore:',
         'Scorre più veloce, per la stessa portata',
         ['Scorre più piano', 'Si ferma', 'Aumenta di pressione fino a fermarsi'],
         'Per la conservazione della portata Q = A v: sezione minore significa velocità maggiore.'),
    ]
    for domanda, giusta, sbagliate, spiegazione in casi:
        arg.scelta(
            domanda,
            [giusta] + sbagliate,
            giusta,
            spiegazione,
            ['Rileggi la legge di Stevino e il principio di Archimede.', 'Controlla le grandezze che compaiono nelle formule.', 'La pressione è forza per unità di area.'],
        )

    return arg
