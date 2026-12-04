"""Gas e leggi dei gas: circa 180 esercizi (13 a scelta + 7 a completamento per generatore)."""

from comune import numero_it


R = 0.0821


def aggiungi(b):
    arg = b.argomento(
        'gas',
        'Gas e leggi dei gas',
        'Triennio',
        'Legge di Boyle, Charles e Gay-Lussac, equazione di stato, pressioni parziali, volume molare.',
    )

    def forma(i):
        return 'completamento' if i % 3 == 0 else 'scelta'

    # 1. legge di Boyle
    boyle = []
    for p1 in (1, 2, 3, 4):
        for v1 in (2, 4, 6, 8, 10):
            for p2 in (1, 2, 3, 4, 6, 8):
                if p2 == p1:
                    continue
                v2 = p1 * v1 / p2
                if abs(v2 - round(v2, 1)) < 1e-9:
                    boyle.append((p1, v1, p2, round(v2, 2)))
    for i, (p1, v1, p2, v2) in enumerate(b.campione(boyle, 20)):
        arg.quantita(
            f'Un gas occupa {numero_it(v1)} L a {numero_it(p1)} atm. Se la temperatura resta costante e la pressione diventa {numero_it(p2)} atm, quale volume occupa?',
            v2, 'L',
            [round(v2 / 2, 2), round(v2 * 2, 2), round(v1, 2), round(v1 + v2, 2)],
            f'Legge di Boyle: p₁V₁ = p₂V₂, quindi V₂ = {numero_it(p1)} · {numero_it(v1)} : {numero_it(p2)} = {numero_it(v2)} L.',
            ['A temperatura costante pressione e volume sono inversamente proporzionali.', f'p₁V₁ = {numero_it(p1)} · {numero_it(v1)} = {numero_it(p1 * v1)} atm·L.', f'V₂ = {numero_it(p1 * v1)} : {numero_it(p2)} = {numero_it(v2)} L.'],
            forma(i),
        )

    # 2. volume e temperatura in gradi Celsius
    charles = [(t1c, round((t1c + 273) * f) - 273, v1, round(v1 * f, 2))
               for t1c in (27, 127, 227, 47) for f in (2, 3, 1.5, 0.5, 4) for v1 in (2, 3, 4, 5)]
    for i, (t1, t2, v1, v2) in enumerate(b.campione(charles, 20)):
        arg.quantita(
            f"Un pallone elastico contiene {numero_it(v1)} L di gas a {numero_it(t1)} °C. A pressione costante, quale volume occupa a {numero_it(t2)} °C?",
            v2, 'L',
            [round(v1 * abs(t2) / t1, 2), round((v1 + v2) / 2, 2), round(v2 / 2, 2), round(abs(t2 - t1), 2)],
            f"Le temperature vanno portate in kelvin: {numero_it(t1)} °C = {numero_it(t1 + 273)} K e {numero_it(t2)} °C = {numero_it(t2 + 273)} K. V₂ = {numero_it(v1)} · {numero_it(t2 + 273)} : {numero_it(t1 + 273)} = {numero_it(v2)} L.",
            ['V₁/T₁ = V₂/T₂ vale solo con temperature assolute.', f"{numero_it(t1)} °C = {numero_it(t1 + 273)} K; {numero_it(t2)} °C = {numero_it(t2 + 273)} K.", f"V₂ = {numero_it(v2)} L."],
            forma(i),
        )
    # 3. pressione e temperatura in gradi Celsius
    gay = [(t1c, round((t1c + 273) * f) - 273, p1, round(p1 * f, 2))
           for t1c in (27, 127, 227, 7) for f in (2, 3, 1.5, 0.5) for p1 in (1, 2, 3)]
    for i, (t1, t2, p1, p2) in enumerate(b.campione(gay, 16)):
        arg.quantita(
            f"Una bombola sigillata contiene gas a {numero_it(p1)} atm e {numero_it(t1)} °C. Viene lasciata al sole fino a {numero_it(t2)} °C: quale pressione si misura?",
            p2, 'atm',
            [round(p1 * abs(t2) / t1, 2), round((p1 + p2) / 2, 2), round(p2 / 2, 2), round(p1 + 1, 2)],
            f"Le temperature vanno portate in kelvin: {numero_it(t1)} °C = {numero_it(t1 + 273)} K e {numero_it(t2)} °C = {numero_it(t2 + 273)} K. p₂ = {numero_it(p1)} · {numero_it(t2 + 273)} : {numero_it(t1 + 273)} = {numero_it(p2)} atm.",
            ['p₁/T₁ = p₂/T₂ vale solo con temperature assolute.', f"{numero_it(t1)} °C = {numero_it(t1 + 273)} K; {numero_it(t2)} °C = {numero_it(t2 + 273)} K.", f"p₂ = {numero_it(p2)} atm."],
            forma(i),
        )
    # 4. legge combinata dei gas
    combinata = []
    for p1 in (1, 2):
        for v1 in (2, 4, 6, 10):
            for t1 in (300, 400):
                for p2 in (1, 2, 4):
                    for t2 in (300, 600):
                        v2 = p1 * v1 * t2 / (t1 * p2)
                        if abs(v2 - round(v2, 2)) < 1e-9 and v2 != v1:
                            combinata.append((p1, v1, t1, p2, t2, round(v2, 2)))
    for i, (p1, v1, t1, p2, t2, v2) in enumerate(b.campione(combinata, 16)):
        arg.quantita(
            f'Un gas occupa {numero_it(v1)} L a {numero_it(p1)} atm e {numero_it(t1)} K. Quale volume occupa a {numero_it(p2)} atm e {numero_it(t2)} K?',
            v2, 'L',
            [round(v2 / 2, 2), round(v2 * 2, 2), round(v1 * t2 / t1, 2), round(v1 * p2 / p1, 2)],
            f'Legge combinata: p₁V₁/T₁ = p₂V₂/T₂, quindi V₂ = {numero_it(p1)} · {numero_it(v1)} · {numero_it(t2)} : ({numero_it(t1)} · {numero_it(p2)}) = {numero_it(v2)} L.',
            ['p₁V₁/T₁ = p₂V₂/T₂ vale per una massa fissa di gas.', f'V₂ = {numero_it(p1)} · {numero_it(v1)} · {numero_it(t2)} : ({numero_it(t1)} · {numero_it(p2)}).', f'V₂ = {numero_it(v2)} L.'],
            forma(i),
        )

    # 5. numero di moli dall'equazione di stato
    moli = [
        (1, 22.4, 273, 1), (2, 22.4, 273, 2), (1, 11.2, 273, 0.5), (1, 44.8, 273, 2),
        (1, 24.6, 300, 1), (1.5, 22.4, 273, 1.5), (0.5, 22.4, 273, 0.5), (1, 5.6, 273, 0.25),
        (2, 24.6, 300, 2), (3, 22.4, 273, 3),
    ]
    for i, (p, v, t, n) in enumerate(b.campione(moli, 10)):
        arg.quantita(
            f'Quante moli di gas ci sono in {numero_it(v)} L a {numero_it(p)} atm e {numero_it(t)} K? (R = 0,0821 L·atm/(mol·K))',
            n, 'mol',
            [round(n * 2, 2), round(n / 2, 2), round(v / 22.4, 2), round(n * 10, 2)],
            f'Da pV = nRT ricavo n = pV/(RT) = {numero_it(p)} · {numero_it(v)} : (0,0821 · {numero_it(t)}) = {numero_it(n)} mol.',
            ['L\'equazione di stato è pV = nRT.', 'La temperatura va in kelvin.', f'n = {numero_it(round(p * v, 2))} : {numero_it(round(R * t, 2))} = {numero_it(n)} mol.'],
            forma(i),
        )

    # 6. volume dall'equazione di stato
    volumi = [
        (1, 273, 1, 22.4), (2, 273, 1, 44.8), (1, 273, 2, 11.2), (0.5, 273, 1, 11.2),
        (1, 300, 1, 24.6), (2, 300, 2, 24.6), (0.25, 273, 1, 5.6), (3, 273, 1, 67.2),
        (1, 546, 1, 44.8), (4, 273, 2, 44.8),
    ]
    for i, (n, t, p, v) in enumerate(b.campione(volumi, 10)):
        arg.quantita(
            f'Quale volume occupano {numero_it(n)} mol di gas a {numero_it(t)} K e {numero_it(p)} atm? (R = 0,0821 L·atm/(mol·K))',
            v, 'L',
            [round(v / 2, 2), round(v * 2, 2), round(n * 22.4, 2), round(v / 10, 2)],
            f'Da pV = nRT ricavo V = nRT/p = {numero_it(n)} · 0,0821 · {numero_it(t)} : {numero_it(p)} = {numero_it(v)} L.',
            ['V = nRT/p.', f'V = {numero_it(n)} · 0,0821 · {numero_it(t)} : {numero_it(p)}.', f'V = {numero_it(v)} L.'],
            forma(i),
        )

    # 7. densità di un gas
    densita = [
        ('ossigeno O₂', 32, 273, 1, 1.43), ('azoto N₂', 28, 273, 1, 1.25),
        ('anidride carbonica CO₂', 44, 273, 1, 1.96), ('idrogeno H₂', 2, 273, 1, 0.09),
        ('elio He', 4, 273, 1, 0.18), ('metano CH₄', 16, 273, 1, 0.71),
        ('ammoniaca NH₃', 17, 273, 1, 0.76), ('argon Ar', 40, 273, 1, 1.78),
        ('cloro Cl₂', 71, 273, 1, 3.17), ('anidride solforosa SO₂', 64, 273, 1, 2.86),
        ('ossigeno O₂', 32, 300, 1, 1.30), ('azoto N₂', 28, 300, 1, 1.14),
    ]
    for i, (nome, mm, t, p, d) in enumerate(b.campione(densita, 12)):
        arg.quantita(
            f'Quanto vale la densità di {nome} (massa molare {numero_it(mm)} g/mol) a {numero_it(t)} K e {numero_it(p)} atm? (R = 0,0821 L·atm/(mol·K))',
            d, 'g/L',
            [round(d * 2, 2), round(d / 2, 2), round(d * 10, 2), round(mm / 22.4, 2)],
            f'Dall\'equazione di stato, d = pM/(RT) = {numero_it(mm)} : (0,0821 · {numero_it(t)}) = {numero_it(d)} g/L.',
            ['La densità di un gas si ricava da pV = nRT sostituendo n = m/M.', f'd = pM/(RT) con p = {numero_it(p)}.', f'd = {numero_it(d)} g/L.'],
            forma(i),
        )

    # 8. pressioni parziali (legge di Dalton)
    parziali = [(0.8, 0.2), (0.6, 0.4), (0.75, 0.25), (0.5, 0.5), (1.2, 0.8), (0.9, 0.3),
                (1.5, 0.5), (0.4, 0.6), (2, 1), (0.7, 0.3), (1.1, 0.9), (0.35, 0.65)]
    for i, (a, c) in enumerate(b.campione(parziali, 12)):
        totale = round(a + c, 2)
        arg.quantita(
            f'Una miscela gassosa contiene azoto a {numero_it(a)} atm e ossigeno a {numero_it(c)} atm. Qual è la pressione totale?',
            totale, 'atm',
            [round(abs(a - c), 2), round(totale * 2, 2), round(totale / 2, 2), round(a * c, 2)],
            f'La legge di Dalton dice che la pressione totale è la somma delle pressioni parziali: {numero_it(a)} + {numero_it(c)} = {numero_it(totale)} atm.',
            ['Ogni gas contribuisce con la sua pressione parziale.', f'p(tot) = {numero_it(a)} + {numero_it(c)}.', f'La pressione totale è {numero_it(totale)} atm.'],
            forma(i),
        )

    # 9. volume molare applicato a masse e masse molari
    gas_stp = [("ossigeno O₂", 32, 16), ("azoto N₂", 28, 28), ("anidride carbonica CO₂", 44, 11),
               ("metano CH₄", 16, 4.8), ("elio He", 4, 1), ("ammoniaca NH₃", 17, 8.5),
               ("anidride solforosa SO₂", 64, 96), ("cloro Cl₂", 71, 142)]
    for i, (nome_gas, mm, massa) in enumerate(gas_stp):
        litri = round(massa / mm * 22.4, 2)
        arg.quantita(
            f"Che volume occupano {numero_it(massa)} g di {nome_gas} (massa molare {numero_it(mm)} g/mol) in condizioni standard (22,4 L/mol)?",
            litri, 'L',
            [round(massa * 22.4, 2), round(massa / mm, 3), round(mm * 22.4, 2), round(litri * 2, 2)],
            f"Le moli sono {numero_it(massa)} : {numero_it(mm)} = {numero_it(round(massa / mm, 3))}; ogni mole occupa 22,4 L, quindi {numero_it(round(massa / mm, 3))} · 22,4 = {numero_it(litri)} L.",
            ['Prima i grammi diventano moli, poi le moli diventano litri.', f"n = {numero_it(massa)} : {numero_it(mm)} = {numero_it(round(massa / mm, 3))} mol.", f"V = {numero_it(round(massa / mm, 3))} · 22,4 = {numero_it(litri)} L."],
            forma(i),
        )
    for i, (nome_gas, litri, massa) in enumerate(b.campione([
            ("ossigeno O₂", 5.6, 8), ("azoto N₂", 11.2, 14), ("anidride carbonica CO₂", 22.4, 44),
            ("metano CH₄", 11.2, 8), ("elio He", 22.4, 4), ("ammoniaca NH₃", 11.2, 8.5),
            ("cloro Cl₂", 22.4, 71), ("anidride solforosa SO₂", 11.2, 32)], 8)):
        mm = round(massa / (litri / 22.4), 1)
        arg.quantita(
            f"Un pallone da {numero_it(litri)} L contiene {numero_it(massa)} g di {nome_gas} in condizioni standard. Quanto vale la massa molare del gas?",
            mm, 'g/mol',
            [round(massa / litri, 2), round(litri / 22.4, 2), round(mm * 2, 1), round(massa / 22.4, 2)],
            f"In condizioni standard le moli sono {numero_it(litri)} : 22,4 = {numero_it(round(litri / 22.4, 2))}; la massa molare è {numero_it(massa)} : {numero_it(round(litri / 22.4, 2))} = {numero_it(mm)} g/mol.",
            ['M = m / n, dove n si ricava dal volume molare.', f"n = {numero_it(litri)} : 22,4 = {numero_it(round(litri / 22.4, 2))} mol.", f"M = {numero_it(massa)} : {numero_it(round(litri / 22.4, 2))} = {numero_it(mm)} g/mol."],
            forma(i),
        )
    # 10. temperature da raggiungere per raddoppiare volume o triplicare pressione
    for i, t1 in enumerate(b.campione([27, 127, 227, 47, -73, 177, 7, 327], 8)):
        t2 = 2 * (t1 + 273) - 273
        arg.quantita(
            f"Un gas occupa un certo volume a {numero_it(t1)} °C, a pressione costante. Fino a quale temperatura (°C) bisogna scaldarlo perché il volume raddoppi?",
            t2, '°C',
            [round(2 * t1, 2), t1 + 273, round(2 * t1 + 100, 2), round(t1 + 100, 2)],
            f"Il volume raddoppia quando raddoppia la temperatura assoluta: T₂ = 2 · {numero_it(t1 + 273)} = {numero_it(2 * (t1 + 273))} K, cioè {numero_it(t2)} °C.",
            ['A pressione costante V/T resta costante: per raddoppiare V bisogna raddoppiare T in kelvin.', f"{numero_it(t1)} °C = {numero_it(t1 + 273)} K; il doppio è {numero_it(2 * (t1 + 273))} K.", f"{numero_it(2 * (t1 + 273))} K = {numero_it(t2)} °C."],
            forma(i),
        )
    for i, t1 in enumerate(b.campione([27, 127, 227, 47, -73, 177, 7, 87], 8)):
        t2 = 3 * (t1 + 273) - 273
        arg.quantita(
            f"Una bombola chiusa contiene gas a {numero_it(t1)} °C. Fino a quale temperatura (°C) va riscaldata perché la pressione triplichi?",
            t2, '°C',
            [round(3 * t1, 2), t1 + 273, round(3 * t1 + 273, 2), round(t1 + 200, 2)],
            f"A volume costante la pressione è proporzionale a T: p triplica quando T triplica, cioè T₂ = 3 · {numero_it(t1 + 273)} = {numero_it(3 * (t1 + 273))} K = {numero_it(t2)} °C.",
            ['A volume costante p/T resta costante.', f"{numero_it(t1)} °C = {numero_it(t1 + 273)} K; il triplo è {numero_it(3 * (t1 + 273))} K.", f"{numero_it(3 * (t1 + 273))} K = {numero_it(t2)} °C."],
            forma(i),
        )
    # 11. massa molare dalla densità
    for i, (nome, mm, t, p, d) in enumerate(b.campione(densita, 10)):
        arg.quantita(
            f'Un gas ha una densità di {numero_it(d)} g/L a 273 K e 1 atm. Quanto vale la sua massa molare?',
            mm, 'g/mol',
            [round(mm / 2, 1), round(mm * 2, 1), round(d * 10, 1), round(mm + 10, 1)],
            f'Da d = M/22,4 si ricava M = d · 22,4 = {numero_it(d)} · 22,4 ≈ {numero_it(mm)} g/mol.',
            ['In condizioni standard una mole occupa 22,4 L.', 'M = d · 22,4.', f'M ≈ {numero_it(mm)} g/mol.'],
            forma(i),
        )

    # 12. concettuali sulle leggi dei gas
    concetti = [
        ('La legge di Boyle afferma che, a temperatura costante:',
         'Pressione e volume sono inversamente proporzionali',
         ['Pressione e volume sono direttamente proporzionali', 'Il volume non cambia', 'La pressione raddoppia sempre'],
         'Comprimendo un gas a temperatura costante il volume diminuisce e la pressione cresce.'),
        ('La legge di Charles afferma che, a pressione costante:',
         'Il volume è proporzionale alla temperatura assoluta',
         ['Il volume è proporzionale alla temperatura in gradi Celsius', 'Il volume resta costante', 'Il volume dimezza sempre'],
         'Riscaldando un gas a pressione costante il volume cresce linearmente con T in kelvin.'),
        ('Perché nelle leggi dei gas si usa la temperatura in kelvin?',
         'Perché lo zero della scala Kelvin è lo zero assoluto',
         ['Perché i numeri sono più grandi', 'Perché i gradi Celsius sono negativi', 'Perché il kelvin è una forza'],
         'Con i kelvin le proporzioni funzionano: a 0 K volume e pressione tendono a zero.'),
        ('Che cosa dice la legge di Avogadro?',
         'Volumi uguali di gas nelle stesse condizioni contengono lo stesso numero di molecole',
         ['Masse uguali contengono lo stesso numero di molecole', 'Il volume dipende dalla massa', 'I gas non hanno molecole'],
         'Da qui nasce il volume molare di 22,4 L a condizioni standard.'),
        ('Un gas ideale è un modello in cui:',
         'Le particelle non hanno volume e non si attraggono',
         ['Le particelle sono ferme', 'Le particelle si attraggono molto', 'Il gas è sempre liquido'],
         'Il modello funziona bene a pressioni basse e temperature alte.'),
        ('La legge di Dalton sulle pressioni parziali vale:',
         'Per le miscele di gas che non reagiscono',
         ['Solo per un gas puro', 'Solo per i liquidi', 'Solo a 0 K'],
         'Ogni gas si comporta come se occupasse da solo tutto il volume.'),
        ('Se raddoppi la temperatura assoluta di un gas a volume costante:',
         'La pressione raddoppia',
         ['La pressione dimezza', 'La pressione non cambia', 'Il gas si liquefa'],
         'p/T è costante: raddoppiando T raddoppia p.'),
        ('Che cosa succede a un palloncino che sale in quota?',
         'Si espande, perché la pressione esterna diminuisce',
         ['Si sgonfia, perché la pressione aumenta', 'Resta uguale', 'Si scioglie'],
         'A temperatura costante, se la pressione cala il volume cresce (legge di Boyle).'),
        ('In condizioni standard (0 °C e 1 atm) una mole di qualsiasi gas occupa:',
         '22,4 L',
         ['1 L', '24,5 L', '100 L'],
         'Il volume molare è lo stesso per tutti i gas che si comportano idealmente.'),
        ('L\'equazione di stato dei gas ideali è:',
         'pV = nRT',
         ['pV = nT', 'p/V = nRT', 'pV = RT/n'],
         'R vale 0,0821 L·atm/(mol·K) quando la pressione è in atmosfere e il volume in litri.'),
        ('Raffreddando un gas a pressione costante fino a 0 K, il volume:',
         'Tenderebbe a zero',
         ['Diventerebbe infinito', 'Resterebbe uguale', 'Diventerebbe negativo'],
         'Il volume è proporzionale a T: a 0 K il modello prevede volume nullo.'),
        ('Perché i gas reali si discostano dal comportamento ideale ad alta pressione?',
         'Perché le molecole hanno volume proprio e si attraggono',
         ['Perché smettono di muoversi', 'Perché cambiano massa', 'Perché non hanno temperatura'],
         'Quando le molecole sono vicine, volume e forze intermolecolari non sono più trascurabili.'),
    ]
    for domanda, giusta, sbagliate, spiegazione in concetti:
        arg.scelta(
            domanda,
            [giusta] + sbagliate,
            giusta,
            spiegazione,
            ['Rileggi quale grandezza resta costante in ogni legge.', 'Usa sempre la temperatura assoluta in kelvin.', 'In condizioni standard una mole occupa 22,4 L.'],
        )

    # 13. confronti con la legge di Avogadro
    avogadro = [
        ('Due recipienti da 1 L contengono, nelle stesse condizioni, ossigeno e azoto. Che cosa hanno in comune?',
         'Lo stesso numero di molecole',
         ['La stessa massa', 'La stessa densità', 'Lo stesso numero di atomi'],
         'Volumi uguali di gas nelle stesse condizioni contengono lo stesso numero di molecole, ma masse diverse.'),
        ('Un litro di idrogeno e un litro di ossigeno nelle stesse condizioni:',
         'Contengono lo stesso numero di molecole ma masse diverse',
         ['Hanno la stessa massa', 'Contengono più molecole di ossigeno', 'Non contengono molecole'],
         'L\'idrogeno pesa meno perché le sue molecole sono più leggere.'),
        ('Se 2 L di un gas contengono 0,1 mol, quanti litri ne contengono 0,2 mol nelle stesse condizioni?',
         '4 L', ['2 L', '1 L', '0,4 L'],
         'Il volume è proporzionale al numero di moli: raddoppiando le moli raddoppia il volume.'),
        ('La densità di un gas rispetto a un altro, nelle stesse condizioni, dipende:',
         'Dal rapporto fra le masse molari',
         ['Dal volume dei recipienti', 'Dal numero di moli', 'Dalla forma del recipiente'],
         'A parità di volume e moli, la massa e quindi la densità crescono con la massa molare.'),
        ('Perché 22,4 L di ossigeno e 22,4 L di elio hanno lo stesso numero di particelle?',
         'Per la legge di Avogadro',
         ['Perché hanno la stessa massa', 'Perché sono entrambi gas nobili', 'Perché hanno la stessa densità'],
         'Il volume molare non dipende dalla specie del gas.'),
        ('Nelle stesse condizioni, un gas con massa molare doppia rispetto a un altro ha:',
         'Densità doppia',
         ['Volume doppio', 'Numero di moli doppio', 'Pressione doppia'],
         'Con lo stesso volume e le stesse moli, raddoppiando M raddoppia la massa e quindi la densità.'),
        ('Quante molecole contiene 44,8 L di gas in condizioni standard?',
         '2 · 6,02×10²³',
         ['6,02×10²³', '22,4 · 6,02×10²³', '4 · 6,02×10²³'],
         '44,8 L sono 2 mol, quindi 2 volte il numero di Avogadro.'),
        ('Se un palloncino contiene 1 mol di elio, quante moli di azoto servono per occupare lo stesso volume nelle stesse condizioni?',
         '1 mol', ['2 mol', '0,5 mol', '28 mol'],
         'Il volume dipende dal numero di moli, non dalla massa molare.'),
        ('Un gas più denso dell\'aria:',
         'Ha massa molare maggiore di circa 29 g/mol',
         ['Ha massa molare minore di 29 g/mol', 'Ha sempre volume maggiore', 'Non può esistere'],
         'L\'aria ha massa molare media circa 29 g/mol: i gas più pesanti si raccolgono in basso.'),
        ('Perché il volume molare a 25 °C è maggiore di 22,4 L?',
         'Perché la temperatura è più alta',
         ['Perché la pressione è più alta', 'Perché le molecole sono più grandi', 'Perché cambia R'],
         'A temperatura maggiore, a parità di pressione, il volume cresce.'),
    ]
    for domanda, giusta, sbagliate, spiegazione in avogadro:
        arg.scelta(
            domanda,
            [giusta] + sbagliate,
            giusta,
            spiegazione,
            ['La legge di Avogadro riguarda il numero di particelle, non la massa.', 'Volume e numero di moli sono proporzionali.', 'Confronta le masse molari per capire le densità.'],
        )

    return arg
