"""Soluzioni e concentrazioni: circa 190 esercizi (13 a scelta + 7 a completamento per generatore)."""

from comune import numero_it


SOLUTI = [
    ('NaCl', 58.5), ('KCl', 74.5), ('glucosio C₆H₁₂O₆', 180), ('NaOH', 40), ('HCl', 36.5),
    ('H₂SO₄', 98), ('CuSO₄', 160), ('Na₂CO₃', 106), ('KNO₃', 101), ('CaCl₂', 111),
    ('AgNO₃', 170), ('CH₃COOH', 60),
]


def aggiungi(b):
    arg = b.argomento(
        'soluzioni',
        'Soluzioni e concentrazioni',
        'Triennio',
        'Soluto e solvente, percentuale in massa, molarità, diluizione, solubilità.',
    )

    def forma(i):
        return 'completamento' if i % 3 == 0 else 'scelta'

    # 1. molarità di una soluzione preparata pesando il soluto
    soluti = [("cloruro di sodio", 58.5), ("idrossido di sodio", 40), ("nitrato di potassio", 101),
              ("solfato di rame(II)", 160), ("glucosio", 180), ("cloruro di calcio", 111),
              ("carbonato di sodio", 106)]
    casi = [(nome, mm, round(k * mm, 2), v) for nome, mm in soluti
            for k in (0.1, 0.25, 0.5, 1) for v in (0.25, 0.5, 1, 2)]
    for i, (nome, mm, massa, v) in enumerate(b.campione(casi, 20)):
        m = round(massa / mm / v, 3)
        arg.quantita(
            f"Si sciolgono {numero_it(massa)} g di {nome} (massa molare {numero_it(mm)} g/mol) in acqua fino a ottenere {numero_it(v)} L di soluzione. Qual è la molarità?",
            m, 'mol/L',
            [round(massa / mm, 3), round(massa / v, 3), round(v / (massa / mm), 3), round(m * 2, 3)],
            f"Le moli di soluto sono {numero_it(massa)} : {numero_it(mm)} = {numero_it(round(massa / mm, 3))}. Dividendo per il volume della soluzione: {numero_it(round(massa / mm, 3))} : {numero_it(v)} = {numero_it(m)} mol/L.",
            ['Bisogna convertire i grammi in moli prima di dividere per il volume.', f"n = {numero_it(massa)} : {numero_it(mm)} = {numero_it(round(massa / mm, 3))} mol.", f"M = {numero_it(round(massa / mm, 3))} : {numero_it(v)} = {numero_it(m)} mol/L."],
            forma(i),
        )
    # 2. grammi di soluto per una soluzione a molarità nota
    preparazioni = [(nome, mm, v, c) for nome, mm in soluti
                    for v in (0.25, 0.5, 1, 2) for c in (0.1, 0.5, 1)]
    for i, (nome, mm, v, c) in enumerate(b.campione(preparazioni, 18)):
        massa = round(c * v * mm, 2)
        arg.quantita(
            f"Quanti grammi di {nome} (massa molare {numero_it(mm)} g/mol) servono per preparare {numero_it(v)} L di soluzione {numero_it(c)} mol/L?",
            massa, 'g',
            [round(c * v, 3), round(mm * v, 2), round(c * mm, 2), round(massa / 2, 2)],
            f"Servono {numero_it(c)} · {numero_it(v)} = {numero_it(round(c * v, 3))} mol; moltiplicando per la massa molare: {numero_it(round(c * v, 3))} · {numero_it(mm)} = {numero_it(massa)} g.",
            ['Prima n = M · V, poi m = n · M.', f"n = {numero_it(round(c * v, 3))} mol.", f"m = {numero_it(round(c * v, 3))} · {numero_it(mm)} = {numero_it(massa)} g."],
            forma(i),
        )
    # 3. diluizione
    diluizioni = [(m1, v1, v2, round(m1 * v1 / v2, 3))
                  for m1 in (0.5, 1, 2, 3, 4) for v1 in (0.1, 0.2, 0.25, 0.5)
                  for v2 in (0.5, 1, 2) if v2 > v1]
    for i, (m1, v1, v2, m2) in enumerate(b.campione(diluizioni, 20)):
        arg.quantita(
            f'Si diluiscono {numero_it(v1)} L di soluzione {numero_it(m1)} M fino a {numero_it(v2)} L. Qual è la nuova molarità?',
            m2, 'mol/L',
            [round(m2 * 2, 3), round(m2 / 2, 3), round(m1, 3), round(m1 * v2 / v1, 3)],
            f'Nella diluizione le moli non cambiano: M₁V₁ = M₂V₂, quindi M₂ = {numero_it(m1)} · {numero_it(v1)} : {numero_it(v2)} = {numero_it(m2)} mol/L.',
            ['Le moli di soluto restano le stesse: cambia solo il volume.', f'Moli = {numero_it(m1)} · {numero_it(v1)} = {numero_it(round(m1 * v1, 3))} mol.', f'M₂ = {numero_it(round(m1 * v1, 3))} : {numero_it(v2)} = {numero_it(m2)} mol/L.'],
            forma(i),
        )

    # 4. percentuale in massa
    percentuali = [(5, 50), (10, 80), (15, 200), (20, 250), (25, 100), (30, 150), (40, 500),
                   (12, 60), (18, 90), (6, 40), (35, 140), (45, 300), (8, 32), (22, 110), (50, 200), (9, 45)]
    for i, (soluto, soluzione) in enumerate(b.campione(percentuali, 16)):
        p = round(soluto / soluzione * 100, 2)
        arg.quantita(
            f'In {numero_it(soluzione)} g di soluzione ci sono {numero_it(soluto)} g di soluto. Qual è la percentuale in massa?',
            p, '%',
            [round(soluto / (soluzione - soluto) * 100, 2), round(p * 2, 2), round(p / 2, 2), round(p + 5, 2)],
            f'Percentuale in massa = soluto : soluzione · 100 = {numero_it(soluto)} : {numero_it(soluzione)} · 100 = {numero_it(p)}%.',
            ['Il denominatore è la massa della soluzione, non del solvente.', f'{numero_it(soluto)} : {numero_it(soluzione)} = {numero_it(round(soluto / soluzione, 4))}.', f'Moltiplicando per 100: {numero_it(p)}%.'],
            forma(i),
        )

    # 5. massa di soluto da molarità
    for i, (formula, mm) in enumerate(b.campione(SOLUTI, 16)):
        m = [0.1, 0.2, 0.25, 0.5][i % 4]
        v = [0.25, 0.5, 1][(i // 4) % 3]
        grammi = round(m * v * mm, 2)
        arg.quantita(
            f'Quanti grammi di {formula} (massa molare {numero_it(mm)} g/mol) servono per {numero_it(v)} L di soluzione {numero_it(m)} M?',
            grammi, 'g',
            [round(grammi / 2, 2), round(grammi * 2, 2), round(m * v, 2), round(grammi / 10, 2)],
            f'Le moli sono {numero_it(m)} · {numero_it(v)} = {numero_it(round(m * v, 2))} mol, quindi la massa è {numero_it(round(m * v, 2))} · {numero_it(mm)} = {numero_it(grammi)} g.',
            ['Prima si calcolano le moli con n = M · V.', f'n = {numero_it(m)} · {numero_it(v)} = {numero_it(round(m * v, 2))} mol.', f'm = {numero_it(round(m * v, 2))} · {numero_it(mm)} = {numero_it(grammi)} g.'],
            forma(i),
        )

    # 6. molalità
    molalita = [(n, kg, round(n / kg, 2)) for n in (0.5, 1, 1.5, 2, 3) for kg in (0.5, 1, 2, 2.5)]
    for i, (n, kg, m) in enumerate(b.campione(molalita, 14)):
        arg.quantita(
            f'Si sciolgono {numero_it(n)} mol di soluto in {numero_it(kg)} kg di acqua. Qual è la molalità della soluzione?',
            m, 'mol/kg',
            [round(m * 2, 2), round(m / 2, 2), round(n * kg, 2), round(n + kg, 2)],
            f'La molalità è moli di soluto per chilogrammo di solvente: {numero_it(n)} : {numero_it(kg)} = {numero_it(m)} mol/kg.',
            ['La molalità usa i kg di solvente, la molarità i litri di soluzione.', f'm = {numero_it(n)} : {numero_it(kg)}.', f'm = {numero_it(m)} mol/kg.'],
            forma(i),
        )

    # 7. ppm
    ppm = [(5, 2), (10, 5), (2, 1), (50, 10), (8, 4), (15, 3), (20, 4), (6, 2), (30, 6), (12, 3), (4, 1), (25, 5)]
    for i, (mg, litri) in enumerate(b.campione(ppm, 12)):
        valore = round(mg / litri, 2)
        arg.quantita(
            f'In {numero_it(litri)} L di acqua ci sono {numero_it(mg)} mg di ione nitrato. Quanti ppm (mg/L) sono?',
            valore, 'ppm',
            [round(valore * 2, 2), round(valore / 2, 2), round(mg * litri, 2), round(valore * 10, 2)],
            f'I ppm in acqua corrispondono a mg per litro: {numero_it(mg)} : {numero_it(litri)} = {numero_it(valore)} ppm.',
            ['1 ppm in acqua equivale a 1 mg/L.', f'{numero_it(mg)} mg : {numero_it(litri)} L.', f'La concentrazione è {numero_it(valore)} ppm.'],
            forma(i),
        )

    # 8. frazione molare
    frazioni = [(1, 1), (1, 2), (2, 3), (1, 3), (3, 1), (2, 2), (1, 4), (4, 1), (2, 5), (3, 6), (1, 5), (5, 5)]
    for i, (n1, n2) in enumerate(b.campione(frazioni, 12)):
        x = round(n1 / (n1 + n2), 2)
        arg.quantita(
            f'Una soluzione contiene {numero_it(n1)} mol di soluto e {numero_it(n2)} mol di solvente. Qual è la frazione molare del soluto?',
            x, '',
            [round(n2 / (n1 + n2), 2), round(n1 / n2, 2), round(1 - x, 2) if abs(1 - 2 * x) > 1e-9 else 0.25, round(n1 * n2, 2)],
            f'La frazione molare è moli di soluto diviso moli totali: {numero_it(n1)} : {numero_it(n1 + n2)} = {numero_it(x)}.',
            ['La frazione molare è un numero puro, senza unità.', f'Moli totali = {numero_it(n1)} + {numero_it(n2)} = {numero_it(n1 + n2)}.', f'x = {numero_it(n1)} : {numero_it(n1 + n2)} = {numero_it(x)}.'],
            forma(i),
        )

    # 9. da grammi per litro a molarità
    for i, (formula, mm) in enumerate(b.campione(SOLUTI, 12)):
        c = [5, 10, 20, 36.5, 58.5, 12][i % 6]
        m = round(c / mm, 3)
        arg.quantita(
            f'Una soluzione contiene {numero_it(c)} g/L di {formula} (massa molare {numero_it(mm)} g/mol). Qual è la molarità?',
            m, 'mol/L',
            [round(c * mm, 2), round(m * 2, 3), round(m / 2, 3), round(mm / c, 3)],
            f'Si divide la concentrazione in g/L per la massa molare: {numero_it(c)} : {numero_it(mm)} = {numero_it(m)} mol/L.',
            ['g/L diviso g/mol dà mol/L.', f'M = {numero_it(c)} : {numero_it(mm)}.', f'M = {numero_it(m)} mol/L.'],
            forma(i),
        )

    # 10. quanta acqua aggiungere per diluire
    for i, (m1, v1, m2) in enumerate(b.campione([(2, 0.1, 0.5), (4, 0.25, 1), (1, 0.2, 0.4), (3, 0.1, 0.3),
                                                  (2, 0.5, 0.5), (5, 0.2, 1), (1.5, 0.2, 0.3), (6, 0.1, 0.6),
                                                  (2, 0.25, 0.25), (4, 0.5, 2), (3, 0.2, 0.6), (2, 0.1, 0.2)], 12)):
        v2 = round(m1 * v1 / m2, 3)
        acqua = round(v2 - v1, 3)
        arg.quantita(
            f'Quanta acqua bisogna aggiungere a {numero_it(v1)} L di soluzione {numero_it(m1)} M per ottenere una soluzione {numero_it(m2)} M?',
            acqua, 'L',
            [round(v2, 3), round(v1, 3), round(acqua * 2, 3), round(acqua / 2, 3)],
            f'Il volume finale è V₂ = M₁V₁ : M₂ = {numero_it(round(m1 * v1, 3))} : {numero_it(m2)} = {numero_it(v2)} L, quindi si aggiungono {numero_it(v2)} − {numero_it(v1)} = {numero_it(acqua)} L.',
            ['Le moli restano le stesse: M₁V₁ = M₂V₂.', f'V₂ = {numero_it(round(m1 * v1, 3))} : {numero_it(m2)} = {numero_it(v2)} L.', f'Acqua da aggiungere = {numero_it(v2)} − {numero_it(v1)} = {numero_it(acqua)} L.'],
            forma(i),
        )

    # 11. molarità da percentuale e densità
    for i, (formula, mm, p, d) in enumerate(b.campione([
        ('H₂SO₄', 98, 98, 1.84), ('H₂SO₄', 98, 20, 1.14), ('HCl', 36.5, 37, 1.19),
        ('HCl', 36.5, 10, 1.05), ('NaOH', 40, 20, 1.22), ('NaOH', 40, 10, 1.11),
        ('NH₃', 17, 28, 0.9), ('CH₃COOH', 60, 5, 1.0), ('HNO₃', 63, 65, 1.4), ('HNO₃', 63, 10, 1.05),
    ], 10)):
        m = round(p * d * 10 / mm, 2)
        arg.quantita(
            f'Una soluzione di {formula} al {numero_it(p)}% in massa ha densità {numero_it(d)} g/mL. Qual è la molarità? (massa molare {numero_it(mm)} g/mol)',
            m, 'mol/L',
            [round(m / 2, 2), round(m * 2, 2), round(p / mm, 2), round(p * d / mm, 2)],
            f'In un litro ci sono {numero_it(round(p * d * 10, 1))} g di soluto, quindi M = {numero_it(round(p * d * 10, 1))} : {numero_it(mm)} = {numero_it(m)} mol/L.',
            ['Un litro di soluzione pesa 1000·d grammi.', f'Il soluto è il {numero_it(p)}% di quella massa.', f'M = {numero_it(m)} mol/L.'],
            forma(i),
        )

    # 12. molarità di un campione misurato in millilitri
    campioni = [(nome, mm, round(k * mm, 2), ml) for nome, mm in soluti
                for k in (0.05, 0.1, 0.2) for ml in (100, 200, 250, 500)]
    for i, (nome, mm, massa, ml) in enumerate(b.campione(campioni, 12)):
        m = round(massa / mm / (ml / 1000), 3)
        arg.quantita(
            f"Un campione da {numero_it(ml)} mL di soluzione contiene {numero_it(massa)} g di {nome} (massa molare {numero_it(mm)} g/mol). Qual è la molarità?",
            m, 'mol/L',
            [round(massa / mm, 4), round(massa / ml, 4), round(ml / 1000, 3), round(m * 2, 3)],
            f"Il volume è {numero_it(ml)} mL = {numero_it(round(ml / 1000, 3))} L e le moli sono {numero_it(massa)} : {numero_it(mm)} = {numero_it(round(massa / mm, 4))}; la molarità è {numero_it(round(massa / mm, 4))} : {numero_it(round(ml / 1000, 3))} = {numero_it(m)} mol/L.",
            ['Il volume va espresso in litri, non in millilitri.', f"{numero_it(ml)} mL = {numero_it(round(ml / 1000, 3))} L.", f"M = {numero_it(round(massa / mm, 4))} : {numero_it(round(ml / 1000, 3))} = {numero_it(m)} mol/L."],
            forma(i),
        )
    # 13. concettuali
    concetti = [
        ('Che cosa distingue molarità e molalità?',
         'La molarità usa i litri di soluzione, la molalità i kg di solvente',
         ['Sono la stessa cosa', 'La molarità usa i grammi, la molalità le moli', 'La molalità usa i litri, la molarità i kg'],
         'M = mol/L di soluzione, m = mol/kg di solvente: la molalità non dipende dalla temperatura.'),
        ('Una soluzione satura:',
         'Contiene la massima quantità di soluto che si scioglie a quella temperatura',
         ['Contiene più solvente che soluto', 'Non contiene soluto', 'Ha sempre pH neutro'],
         'Se se ne aggiunge altro, il soluto in eccesso resta indisciolto.'),
        ('Scaldando la maggior parte dei solidi in acqua, la solubilità:',
         'Aumenta',
         ['Diminuisce', 'Resta uguale', 'Diventa zero'],
         'Le particelle si muovono di più e il solvente riesce a separarne un numero maggiore.'),
        ('Per i gas disciolti in acqua, la solubilità aumenta:',
         'Abbassando la temperatura e aumentando la pressione',
         ['Alzando la temperatura e abbassando la pressione', 'Solo alzando la temperatura', 'Solo diminuendo il volume del solvente'],
         'Un gas è più solubile a freddo e sotto pressione: è il principio delle bibite gassate.'),
        ('La molarità di una soluzione cambia se la si scalda perché:',
         'Il volume della soluzione aumenta',
         ['Le moli di soluto diminuiscono', 'La massa molare cambia', 'Il soluto evapora sempre'],
         'Con le moli invariate e il volume maggiore, M diminuisce: per questo si usa anche la molalità.'),
        ('Una soluzione 0,5 M contiene:',
         '0,5 mol di soluto per litro di soluzione',
         ['0,5 mol per kg di solvente', '0,5 g per litro', '0,5 mol in tutto'],
         'La molarità è una concentrazione: moli di soluto in un litro di soluzione.'),
        ('Diluendo una soluzione con acqua:',
         'La molarità diminuisce e le moli restano uguali',
         ['La molarità aumenta', 'Le moli diminuiscono', 'La massa di soluto diminuisce'],
         'Aggiungendo solvente aumenta il volume, quindi la concentrazione cala.'),
        ('Che cosa succede mescolando due soluzioni dello stesso soluto?',
         'Le moli si sommano e il volume finale è circa la somma dei volumi',
         ['La molarità resta sempre uguale', 'Le moli si moltiplicano', 'Il soluto precipita'],
         'Con M₁V₁ + M₂V₂ moli totali in V₁ + V₂ litri si ottiene la nuova molarità.'),
        ('La percentuale in volume si usa soprattutto per:',
         'Miscele di liquidi, come l\'alcol nelle bevande',
         ['Solidi in polvere', 'Gas nobili', 'Sali in acqua'],
         'Per esempio una soluzione al 5% in volume contiene 5 mL di soluto in 100 mL di soluzione.'),
        ('Una soluzione insatura:',
         'Può ancora sciogliere altro soluto a quella temperatura',
         ['Non può sciogliere altro soluto', 'Non contiene solvente', 'È sempre diluita'],
         'È al di sotto del limite di solubilità: altro soluto si scioglie ancora.'),
        ('La concentrazione in ppm corrisponde a:',
         'Un milligrammo di soluto per litro di soluzione (in acqua)',
         ['Un grammo per litro', 'Una mole per litro', 'Un milligrammo per mole'],
         'Un ppm è una parte su un milione: in acqua, 1 mg/L.'),
        ('Per preparare una soluzione a concentrazione nota in laboratorio si usa:',
         'Un matraccio tarato e si porta a volume con il solvente',
         ['Un becher senza misura', 'Una spatola e basta', 'Un tubo da saggio'],
         'Il matraccio ha una tacca calibrata: si scioglie il soluto e poi si porta esattamente a volume.'),
        ('La solubilità di un solido in acqua dipende da:',
         'Temperatura e natura del soluto e del solvente',
         ['Solo dalla massa del soluto', 'Solo dalla forma del recipiente', 'Dalla pressione atmosferica'],
         '«Simile scioglie simile» e la temperatura spostano l\'equilibrio di dissoluzione.'),
        ('Se in 250 mL di soluzione ci sono 0,05 mol di soluto, la molarità è:',
         '0,2 M',
         ['0,05 M', '0,5 M', '1,25 M'],
         'M = 0,05 : 0,25 = 0,2 mol/L.'),
    ]
    for domanda, giusta, sbagliate, spiegazione in concetti:
        arg.scelta(
            domanda,
            [giusta] + sbagliate,
            giusta,
            spiegazione,
            ['Distingui solvente e soluzione.', 'M = mol/L di soluzione; m = mol/kg di solvente.', 'La diluizione non cambia il numero di moli.'],
        )

    return arg
