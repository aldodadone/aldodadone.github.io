"""Moli e reazioni: circa 195 esercizi (13 a scelta + 7 a completamento per generatore)."""

from comune import numero_it


SOSTANZE = [
    ('H₂O', 18, 'acqua', '2 idrogeni e 1 ossigeno'),
    ('CO₂', 44, 'anidride carbonica', '1 carbonio e 2 ossigeni'),
    ('NaCl', 58.5, 'cloruro di sodio', '1 sodio e 1 cloro'),
    ('O₂', 32, 'ossigeno', '2 ossigeni'),
    ('N₂', 28, 'azoto', '2 azoti'),
    ('CH₄', 16, 'metano', '1 carbonio e 4 idrogeni'),
    ('NH₃', 17, 'ammoniaca', '1 azoto e 3 idrogeni'),
    ('H₂SO₄', 98, 'acido solforico', '2 idrogeni, 1 zolfo e 4 ossigeni'),
    ('CaCO₃', 100, 'carbonato di calcio', '1 calcio, 1 carbonio e 3 ossigeni'),
    ('NaOH', 40, 'idrossido di sodio', '1 sodio, 1 ossigeno e 1 idrogeno'),
    ('HCl', 36.5, 'acido cloridrico', '1 idrogeno e 1 cloro'),
    ('C₆H₁₂O₆', 180, 'glucosio', '6 carboni, 12 idrogeni e 6 ossigeni'),
    ('KMnO₄', 158, 'permanganato di potassio', '1 potassio, 1 manganese e 4 ossigeni'),
    ('Al₂O₃', 102, 'ossido di alluminio', '2 allumini e 3 ossigeni'),
    ('Fe₂O₃', 160, 'ossido di ferro(III)', '2 ferri e 3 ossigeni'),
    ('CuSO₄', 160, 'solfato di rame(II)', '1 rame, 1 zolfo e 4 ossigeni'),
    ('SO₂', 64, 'anidride solforosa', '1 zolfo e 2 ossigeni'),
    ('C₂H₅OH', 46, 'etanolo', '2 carboni, 6 idrogeni e 1 ossigeno'),
    ('KCl', 74.5, 'cloruro di potassio', '1 potassio e 1 cloro'),
    ('Na₂CO₃', 106, 'carbonato di sodio', '2 sodio, 1 carbonio e 3 ossigeni'),
    ('ZnCl₂', 136, 'cloruro di zinco', '1 zinco e 2 clori'),
    ('AgNO₃', 170, 'nitrato di argento', '1 argento, 1 azoto e 3 ossigeni'),
]

REAZIONI = [
    ('2 H₂ + O₂ → 2 H₂O', {'H₂': 2, 'O₂': 1, 'H₂O': 2}),
    ('N₂ + 3 H₂ → 2 NH₃', {'N₂': 1, 'H₂': 3, 'NH₃': 2}),
    ('CH₄ + 2 O₂ → CO₂ + 2 H₂O', {'CH₄': 1, 'O₂': 2, 'CO₂': 1, 'H₂O': 2}),
    ('2 Na + Cl₂ → 2 NaCl', {'Na': 2, 'Cl₂': 1, 'NaCl': 2}),
    ('CaCO₃ → CaO + CO₂', {'CaCO₃': 1, 'CaO': 1, 'CO₂': 1}),
    ('2 KClO₃ → 2 KCl + 3 O₂', {'KClO₃': 2, 'KCl': 2, 'O₂': 3}),
    ('C₃H₈ + 5 O₂ → 3 CO₂ + 4 H₂O', {'C₃H₈': 1, 'O₂': 5, 'CO₂': 3, 'H₂O': 4}),
    ('Fe + S → FeS', {'Fe': 1, 'S': 1, 'FeS': 1}),
    ('2 Al + 3 Cl₂ → 2 AlCl₃', {'Al': 2, 'Cl₂': 3, 'AlCl₃': 2}),
    ('Zn + 2 HCl → ZnCl₂ + H₂', {'Zn': 1, 'HCl': 2, 'ZnCl₂': 1, 'H₂': 1}),
    ('2 H₂O₂ → 2 H₂O + O₂', {'H₂O₂': 2, 'H₂O': 2, 'O₂': 1}),
    ('N₂ + 2 O₂ → 2 NO₂', {'N₂': 1, 'O₂': 2, 'NO₂': 2}),
    ('2 Mg + O₂ → 2 MgO', {'Mg': 2, 'O₂': 1, 'MgO': 2}),
    ('C + O₂ → CO₂', {'C': 1, 'O₂': 1, 'CO₂': 1}),
]


def aggiungi(b):
    arg = b.argomento(
        'moli',
        'Moli e reazioni',
        'Triennio',
        'Massa molare, numero di moli, bilanciamento, rapporti stechiometrici, reagente limitante.',
    )

    def forma(i):
        return 'completamento' if i % 3 == 0 else 'scelta'

    # 1. moli di atomi di un elemento contenute in un composto
    coppie = [(formula, m, n) for formula, m, nome, _ in SOSTANZE
              for n in (0.1, 0.2, 0.25, 0.5, 0.75, 1, 1.5, 2, 2.5, 3, 4, 5)]
    COMPOSTI_ATOMI = [
        ("H₂O", 18, "H", 2), ("CO₂", 44, "O", 2), ("C₆H₁₂O₆", 180, "O", 6),
        ("NH₃", 17, "H", 3), ("H₂SO₄", 98, "O", 4), ("CaCO₃", 100, "O", 3),
        ("CH₄", 16, "H", 4), ("C₂H₅OH", 46, "H", 6), ("NaHCO₃", 84, "O", 3),
        ("KNO₃", 101, "O", 3), ("Fe₂O₃", 160, "Fe", 2), ("Al₂(SO₄)₃", 342, "O", 12),
    ]
    quantita = [(formula, m, elemento, atomi, k) for formula, m, elemento, atomi in COMPOSTI_ATOMI
                for k in (0.5, 1, 2, 3)]
    for i, (formula, m, elemento, atomi, k) in enumerate(b.campione(quantita, 20)):
        massa = round(k * m, 2)
        moli = round(k * atomi, 2)
        arg.quantita(
            f"Quante moli di atomi di {elemento} ci sono in {numero_it(massa)} g di {formula} (massa molare {numero_it(m)} g/mol)?",
            moli, 'mol',
            [round(k, 2), float(atomi), round(massa / m, 2), round(massa / m * atomi * 2, 2)],
            f"Le moli di {formula} sono {numero_it(massa)} : {numero_it(m)} = {numero_it(round(k, 2))}. Ogni mole ne contiene {numero_it(atomi)} atomi di {elemento}, quindi {numero_it(round(k, 2))} · {numero_it(atomi)} = {numero_it(moli)} mol di atomi.",
            ['Prima si calcolano le moli del composto, poi si contano gli atomi dell\'elemento.', f"{numero_it(massa)} : {numero_it(m)} = {numero_it(round(k, 2))} mol di {formula}.", f"{numero_it(round(k, 2))} · {numero_it(atomi)} = {numero_it(moli)} mol di atomi di {elemento}."],
            forma(i),
        )
    # 2. massa di soluto per preparare una soluzione a molarità nota
    sostanze_molari = [
        ("cloruro di sodio NaCl", 58.5), ("idrossido di sodio NaOH", 40), ("nitrato di potassio KNO₃", 101),
        ("solfato di rame CuSO₄", 160), ("glucosio C₆H₁₂O₆", 180), ("cloruro di calcio CaCl₂", 111),
        ("carbonato di sodio Na₂CO₃", 106), ("permanganato di potassio KMnO₄", 158),
    ]
    soluzioni = [(sostanza, mm, v, c) for sostanza, mm in sostanze_molari
                 for v in (0.25, 0.5, 1, 2) for c in (0.1, 0.5, 1, 2)]
    for i, (sostanza, mm, v, c) in enumerate(b.campione(soluzioni, 20)):
        massa = round(c * v * mm, 2)
        arg.quantita(
            f"Quanti grammi di {sostanza} (massa molare {numero_it(mm)} g/mol) servono per preparare {numero_it(v)} L di soluzione {numero_it(c)} mol/L?",
            massa, 'g',
            [round(c * v, 2), round(mm * v, 2), round(c * mm, 2), round(massa / 2, 2)],
            f"Servono {numero_it(c)} · {numero_it(v)} = {numero_it(round(c * v, 2))} mol di soluto; moltiplicando per la massa molare: {numero_it(round(c * v, 2))} · {numero_it(mm)} = {numero_it(massa)} g.",
            ['Prima si trovano le moli con n = M · V, poi la massa con m = n · M.', f"n = {numero_it(c)} · {numero_it(v)} = {numero_it(round(c * v, 2))} mol.", f"m = {numero_it(round(c * v, 2))} · {numero_it(mm)} = {numero_it(massa)} g."],
            forma(i),
        )
    # 3. massa molare dalla formula
    for i, (formula, m, nome, composizione) in enumerate(b.campione(SOSTANZE, 20)):
        arg.quantita(
            f'Qual è la massa molare di {formula} ({composizione})? Usa H = 1, C = 12, N = 14, O = 16, Na = 23, S = 32, Cl = 35,5, K = 39, Ca = 40, Fe = 56, Cu = 64, Zn = 65, Ag = 108 g/mol.',
            m, 'g/mol',
            [round(m / 2, 1), round(m * 2, 1), round(m + 16, 1), round(m - 2, 1)],
            f'Sommando le masse atomiche di {composizione} si ottiene {numero_it(m)} g/mol: è la massa di una mole di {nome}.',
            ['La massa molare è la somma delle masse atomiche degli atomi della formula.', f'Per {formula} la somma dà {numero_it(m)} g/mol.', 'Una mole contiene sempre 6,02×10²³ particelle.'],
            forma(i),
        )

    # 4. numero di molecole da moli
    for i, (formula, m, n) in enumerate(b.campione(coppie, 16)):
        molecole = round(n * 6.02, 2)
        arg.quantita(
            f'Quante molecole ci sono in {numero_it(n)} mol di {formula}? Scrivi il risultato in unità di 10²³ (numero di Avogadro = 6,02×10²³).',
            molecole, '×10²³',
            [round(n * 6.02 * 2, 2), round(n * 6.02 / 2, 2), round(n, 2), round(n * 3, 2)],
            f'Una mole contiene 6,02×10²³ particelle, quindi {numero_it(n)} · 6,02 = {numero_it(molecole)}×10²³ molecole.',
            ['Una mole contiene il numero di Avogadro di particelle.', f'{numero_it(n)} mol · 6,02×10²³ = {numero_it(molecole)}×10²³.', 'Il numero di molecole non dipende dalla sostanza.'],
            forma(i),
        )

    # 5. molecole contenute in una massa nota
    for i, (formula, m, elemento, atomi, k) in enumerate(b.campione(quantita, 14)):
        massa = round(k * m, 2)
        molecole = round(k * 6.02, 2)
        arg.quantita(
            f"Quante molecole ci sono in {numero_it(massa)} g di {formula} (massa molare {numero_it(m)} g/mol)? Indica il risultato in unità di 10²³.",
            molecole, '×10²³',
            [round(k * 2, 2), round(k * 6.02 * 2, 2), round(massa, 2), round(k * atomi * 6.02, 2)],
            f"Le moli sono {numero_it(massa)} : {numero_it(m)} = {numero_it(round(k, 2))}; una mole contiene 6,02×10²³ molecole, quindi {numero_it(round(k, 2))} · 6,02 = {numero_it(molecole)}×10²³.",
            ['Prima si converte la massa in moli.', f"n = {numero_it(massa)} : {numero_it(m)} = {numero_it(round(k, 2))} mol.", f"{numero_it(round(k, 2))} · 6,02×10²³ = {numero_it(molecole)}×10²³ molecole."],
            forma(i),
        )
    # 6. rapporti stechiometrici
    for i, (equazione, coeff) in enumerate(b.campione(REAZIONI, 20)):
        specie = list(coeff)
        reagente = specie[0]
        prodotto = specie[-1]
        moli = [1, 2, 0.5, 3][i % 4]
        risposta = round(moli * coeff[prodotto] / coeff[reagente], 2)
        arg.quantita(
            f'Nella reazione {equazione}, quante moli di {prodotto} si formano da {numero_it(moli)} mol di {reagente}?',
            risposta, 'mol',
            [round(moli, 2), round(risposta * 2, 2), round(risposta / 2, 2), round(moli + coeff[prodotto], 2)],
            f'I coefficienti danno il rapporto fra le moli: {coeff[reagente]} mol di {reagente} danno {coeff[prodotto]} mol di {prodotto}, quindi {numero_it(moli)} mol ne danno {numero_it(risposta)} mol.',
            ['I coefficienti di reazione sono rapporti fra moli, non fra masse.', f'Rapporto {reagente} : {prodotto} = {coeff[reagente]} : {coeff[prodotto]}.', f'Da {numero_it(moli)} mol si ottengono {numero_it(risposta)} mol di {prodotto}.'],
            forma(i),
        )

    # 7. massa di prodotto da massa di reagente
    casi = [
        ('2 H₂ + O₂ → 2 H₂O', 'H₂', 2, 2, 'H₂O', 18, 1, 20),
        ('2 H₂ + O₂ → 2 H₂O', 'H₂', 2, 4, 'H₂O', 18, 2, 20),
        ('CaCO₃ → CaO + CO₂', 'CaCO₃', 100, 1, 'CO₂', 44, 1, 100),
        ('CaCO₃ → CaO + CO₂', 'CaCO₃', 100, 2, 'CO₂', 44, 2, 200),
        ('C + O₂ → CO₂', 'C', 12, 1, 'CO₂', 44, 1, 12),
        ('C + O₂ → CO₂', 'C', 12, 3, 'CO₂', 44, 3, 36),
        ('2 Mg + O₂ → 2 MgO', 'Mg', 24, 2, 'MgO', 40, 2, 48),
        ('2 Mg + O₂ → 2 MgO', 'Mg', 24, 4, 'MgO', 40, 4, 96),
        ('2 Na + Cl₂ → 2 NaCl', 'Na', 23, 2, 'NaCl', 58.5, 2, 46),
        ('Zn + 2 HCl → ZnCl₂ + H₂', 'Zn', 65, 1, 'H₂', 2, 1, 65),
        ('Fe + S → FeS', 'Fe', 56, 1, 'FeS', 88, 1, 56),
        ('2 Al + 3 Cl₂ → 2 AlCl₃', 'Al', 27, 2, 'AlCl₃', 133.5, 2, 54),
        ('2 KClO₃ → 2 KCl + 3 O₂', 'KClO₃', 122.5, 2, 'O₂', 32, 3, 245),
        ('N₂ + 3 H₂ → 2 NH₃', 'N₂', 28, 1, 'NH₃', 17, 2, 28),
        ('2 H₂O₂ → 2 H₂O + O₂', 'H₂O₂', 34, 2, 'O₂', 32, 1, 68),
        ('C₃H₈ + 5 O₂ → 3 CO₂ + 4 H₂O', 'C₃H₈', 44, 1, 'CO₂', 44, 3, 44),
        ('2 KClO₃ → 2 KCl + 3 O₂', 'KClO₃', 122.5, 2, 'O₂', 32, 3, 490),
        ('Zn + 2 HCl → ZnCl₂ + H₂', 'Zn', 65, 2, 'H₂', 2, 2, 130),
    ]
    for i, (equazione, reag, mr, coeff_r, prod, mp, coeff_p, massa_reag) in enumerate(b.campione(casi, 18)):
        n_reag = massa_reag / mr
        risposta = round(n_reag * coeff_p / coeff_r * mp, 2)
        arg.quantita(
            f'Nella reazione {equazione}, quanti grammi di {prod} si ottengono da {numero_it(massa_reag)} g di {reag}? (masse molari: {reag} {numero_it(mr)} g/mol, {prod} {numero_it(mp)} g/mol)',
            risposta, 'g',
            [round(risposta / 2, 2), round(risposta * 2, 2), round(massa_reag, 2), round(risposta * 10, 2)],
            f'Si converte la massa in moli ({numero_it(massa_reag)} : {numero_it(mr)} = {numero_it(round(n_reag, 2))} mol), si applica il rapporto dei coefficienti e si torna ai grammi: {numero_it(risposta)} g.',
            ['Si passa sempre per le moli.', f'n({reag}) = {numero_it(massa_reag)} : {numero_it(mr)} = {numero_it(round(n_reag, 2))} mol.', f'Il rapporto {coeff_r} : {coeff_p} porta a {numero_it(risposta)} g di {prod}.'],
            forma(i),
        )

    # 8. reagente limitante
    limitanti = [
        ('N₂ + 3 H₂ → 2 NH₃', 'N₂', 1, 2, 'H₂', 3, 3),
        ('N₂ + 3 H₂ → 2 NH₃', 'N₂', 1, 1, 'H₂', 3, 5),
        ('2 H₂ + O₂ → 2 H₂O', 'H₂', 2, 4, 'O₂', 1, 3),
        ('2 H₂ + O₂ → 2 H₂O', 'H₂', 2, 2, 'O₂', 1, 3),
        ('CH₄ + 2 O₂ → CO₂ + 2 H₂O', 'CH₄', 1, 1, 'O₂', 2, 3),
        ('CH₄ + 2 O₂ → CO₂ + 2 H₂O', 'CH₄', 1, 3, 'O₂', 2, 4),
        ('2 Na + Cl₂ → 2 NaCl', 'Na', 2, 4, 'Cl₂', 1, 2),
        ('2 Na + Cl₂ → 2 NaCl', 'Na', 2, 3, 'Cl₂', 1, 2),
        ('2 Al + 3 Cl₂ → 2 AlCl₃', 'Al', 2, 4, 'Cl₂', 3, 20),
        ('2 Al + 3 Cl₂ → 2 AlCl₃', 'Al', 2, 6, 'Cl₂', 3, 6),
        ('C₃H₈ + 5 O₂ → 3 CO₂ + 4 H₂O', 'C₃H₈', 1, 2, 'O₂', 5, 5),
        ('C₃H₈ + 5 O₂ → 3 CO₂ + 4 H₂O', 'C₃H₈', 1, 1, 'O₂', 5, 20),
    ]
    for i, (equazione, a, ca, mol_a, c, cc, mol_c) in enumerate(b.campione(limitanti, 12)):
        rapporto_a = mol_a / ca
        rapporto_c = mol_c / cc
        limitante, altro = (a, c) if rapporto_a < rapporto_c else (c, a)
        arg.scelta(
            f'Si fanno reagire {numero_it(mol_a)} mol di {a} con {numero_it(mol_c)} mol di {c} secondo la reazione {equazione}. Qual è il reagente limitante?',
            [limitante, altro, 'Si esauriscono contemporaneamente', 'Nessuno dei due: la reazione è completa'],
            limitante,
            f'Si divide ogni quantità per il proprio coefficiente: {a} dà {numero_it(round(rapporto_a, 2))}, {c} dà {numero_it(round(rapporto_c, 2))}. Si esaurisce prima il {limitante}.',
            ['Il reagente limitante non è il più abbondante, ma quello che finisce prima.', f'{a}: {numero_it(mol_a)} : {ca} = {numero_it(round(rapporto_a, 2))}; {c}: {numero_it(mol_c)} : {cc} = {numero_it(round(rapporto_c, 2))}.', f'Il limitante è {limitante}.'],
        )

    # 9. bilanciamento
    bilanciamenti = [
        ('Qual è l\'equazione bilanciata della combustione completa del metano?',
         'CH₄ + 2 O₂ → CO₂ + 2 H₂O',
         ['CH₄ + O₂ → CO₂ + H₂O', 'CH₄ + 2 O₂ → CO + 2 H₂O', '2 CH₄ + O₂ → 2 CO + 2 H₂O'],
         'Servono 2 molecole di ossigeno per ogni molecola di metano; a sinistra e a destra ci sono 1 C, 4 H e 4 O.'),
        ('Qual è l\'equazione bilanciata della sintesi dell\'ammoniaca?',
         'N₂ + 3 H₂ → 2 NH₃',
         ['N₂ + H₂ → 2 NH₃', 'N₂ + 2 H₂ → 2 NH₃', '2 N₂ + 3 H₂ → 2 NH₃'],
         'Ogni azoto ha tre legami con l\'idrogeno: servono 3 H₂ per ogni N₂.'),
        ('Qual è l\'equazione bilanciata della combustione del propano?',
         'C₃H₈ + 5 O₂ → 3 CO₂ + 4 H₂O',
         ['C₃H₈ + 3 O₂ → 3 CO₂ + 4 H₂O', 'C₃H₈ + 4 O₂ → 3 CO₂ + 4 H₂O', 'C₃H₈ + 5 O₂ → 3 CO₂ + 8 H₂O'],
         '3 carboni e 8 idrogeni richiedono 5 O₂ per dare 3 CO₂ e 4 H₂O.'),
        ('Qual è l\'equazione bilanciata della decomposizione del carbonato di calcio?',
         'CaCO₃ → CaO + CO₂',
         ['2 CaCO₃ → 2 CaO + CO₂', 'CaCO₃ → CaO₂ + CO', 'CaCO₃ → Ca + CO₂'],
         'Un carbonato si decompone in ossido e anidride: 1 Ca, 1 C e 3 O da entrambe le parti.'),
        ('Qual è l\'equazione bilanciata della reazione fra alluminio e cloro?',
         '2 Al + 3 Cl₂ → 2 AlCl₃',
         ['Al + Cl₂ → AlCl₃', '2 Al + Cl₂ → 2 AlCl₃', 'Al + 3 Cl₂ → AlCl₃'],
         'Servono 2 Al e 6 Cl, cioè 3 molecole di Cl₂, per formare 2 AlCl₃.'),
        ('Qual è l\'equazione bilanciata della reazione fra zinco e acido cloridrico?',
         'Zn + 2 HCl → ZnCl₂ + H₂',
         ['Zn + HCl → ZnCl + H', 'Zn + 2 HCl → ZnCl₂ + 2 H₂', '2 Zn + HCl → ZnCl₂ + H₂'],
         'Per ogni zinco servono due HCl e si liberano una molecola di idrogeno e una di ZnCl₂.'),
        ('Qual è l\'equazione bilanciata della sintesi dell\'acqua?',
         '2 H₂ + O₂ → 2 H₂O',
         ['H₂ + O₂ → H₂O', '2 H₂ + O₂ → H₂O', 'H₂ + 2 O₂ → 2 H₂O'],
         'Quattro idrogeni e due ossigeni da entrambe le parti: 2 H₂ + O₂ → 2 H₂O.'),
        ('Qual è l\'equazione bilanciata della formazione del cloruro di sodio?',
         '2 Na + Cl₂ → 2 NaCl',
         ['Na + Cl₂ → NaCl', 'Na + Cl₂ → NaCl₂', '2 Na + 2 Cl₂ → 2 NaCl'],
         'Il cloro è biatomico: servono 2 Na per ogni Cl₂.'),
        ('Qual è l\'equazione bilanciata dell\'ossidazione del ferro con l\'ossigeno?',
         '4 Fe + 3 O₂ → 2 Fe₂O₃',
         ['Fe + O₂ → FeO', '2 Fe + O₂ → Fe₂O₃', '2 Fe + 3 O₂ → Fe₂O₃'],
         'Servono 4 Fe e 6 O, cioè 3 O₂, per formare 2 molecole di Fe₂O₃.'),
        ('Qual è l\'equazione bilanciata dell\'ossidazione del magnesio?',
         '2 Mg + O₂ → 2 MgO',
         ['Mg + O₂ → MgO', 'Mg + O₂ → MgO₂', '2 Mg + 2 O₂ → 2 MgO'],
         'Due atomi di magnesio legano l\'ossigeno biatomico: 2 Mg + O₂ → 2 MgO.'),
        ('Qual è l\'equazione bilanciata della combustione dell\'idrogeno?',
         '2 H₂ + O₂ → 2 H₂O',
         ['H₂ + O → H₂O', 'H₂ + 2 O₂ → 2 H₂O', '4 H₂ + O₂ → 2 H₂O'],
         'Quattro atomi di idrogeno e due di ossigeno a sinistra e a destra.'),
        ('Qual è l\'equazione bilanciata della decomposizione del clorato di potassio?',
         '2 KClO₃ → 2 KCl + 3 O₂',
         ['KClO₃ → KCl + O₂', 'KClO₃ → KCl + 3 O₂', '2 KClO₃ → 2 KCl + 2 O₂'],
         'Da 2 KClO₃ si ottengono 2 KCl e 3 molecole di ossigeno, per 6 atomi di ossigeno in tutto.'),
        ('Qual è l\'equazione bilanciata fra azoto e ossigeno?',
         'N₂ + 2 O₂ → 2 NO₂',
         ['N₂ + O₂ → NO₂', 'N₂ + O₂ → 2 NO₂', 'N₂ + 4 O₂ → 2 NO₂'],
         'Servono 4 atomi di ossigeno per i 2 NO₂: N₂ + 2 O₂ → 2 NO₂.'),
        ('Qual è l\'equazione bilanciata della reazione fra idrogeno e cloro?',
         'H₂ + Cl₂ → 2 HCl',
         ['H₂ + Cl₂ → HCl', 'H₂ + Cl₂ → H₂Cl', 'H₂ + 2 Cl₂ → 2 HCl'],
         'Due atomi di idrogeno e due di cloro: si formano 2 molecole di HCl.'),
    ]
    for domanda, giusta, sbagliate, spiegazione in bilanciamenti:
        arg.scelta(
            domanda,
            [giusta] + sbagliate,
            giusta,
            spiegazione,
            ['Conta gli atomi di ogni elemento a sinistra e a destra.', 'I coefficienti moltiplicano tutti gli atomi della specie.', 'Il numero di atomi non cambia in una reazione chimica.'],
        )

    # 10. volume molare applicato a miscele e masse
    for i, litri in enumerate(b.campione([4.48, 5.6, 11.2, 22.4, 33.6, 44.8, 2.24, 67.2, 8.96, 112], 10)):
        molecole = round(litri / 22.4 * 6.02, 2)
        arg.quantita(
            f"Quante molecole contiene un recipiente da {numero_it(litri)} L riempito di gas in condizioni standard? Indica il risultato in unità di 10²³ (volume molare 22,4 L/mol, NA = 6,02×10²³).",
            molecole, '×10²³',
            [round(litri, 2), round(litri / 22.4, 3), round(litri * 22.4, 2), round(molecole / 2, 2)],
            f"Le moli sono {numero_it(litri)} : 22,4 = {numero_it(round(litri / 22.4, 3))}; moltiplicando per 6,02×10²³ si ottengono {numero_it(molecole)}×10²³ molecole.",
            ['In condizioni standard una mole occupa 22,4 L.', f"n = {numero_it(litri)} : 22,4 = {numero_it(round(litri / 22.4, 3))} mol.", f"{numero_it(round(litri / 22.4, 3))} · 6,02×10²³ = {numero_it(molecole)}×10²³."],
            forma(i),
        )
    gas = [("ossigeno O₂", 32), ("azoto N₂", 28), ("anidride carbonica CO₂", 44), ("metano CH₄", 16),
           ("elio He", 4), ("ammoniaca NH₃", 17), ("anidride solforosa SO₂", 64), ("cloro Cl₂", 71)]
    volumi = [2.24, 5.6, 11.2, 22.4, 33.6, 44.8, 1.12, 67.2]
    for i, ((nome, mm), litri) in enumerate(zip(gas, volumi)):
        massa = round(litri / 22.4 * mm, 2)
        arg.quantita(
            f"Quanto pesano {numero_it(litri)} L di {nome} in condizioni standard? (volume molare 22,4 L/mol, massa molare {numero_it(mm)} g/mol)",
            massa, 'g',
            [round(litri, 2), round(mm, 2), round(litri / 22.4, 3), round(massa * 2, 2)],
            f"Le moli sono {numero_it(litri)} : 22,4 = {numero_it(round(litri / 22.4, 3))}; moltiplicando per la massa molare: {numero_it(round(litri / 22.4, 3))} · {numero_it(mm)} = {numero_it(massa)} g.",
            ['Dal volume si passa alle moli, poi alla massa.', f"n = {numero_it(litri)} : 22,4 = {numero_it(round(litri / 22.4, 3))} mol.", f"m = {numero_it(round(litri / 22.4, 3))} · {numero_it(mm)} = {numero_it(massa)} g."],
            forma(i),
        )
    # 11. resa percentuale
    rese = [(20, 16), (50, 40), (100, 85), (80, 72), (25, 20), (60, 45), (150, 120), (40, 32),
            (10, 8.5), (200, 170), (75, 60), (120, 96)]
    for i, (teorica, reale) in enumerate(b.campione(rese, 12)):
        resa = round(reale / teorica * 100, 2)
        arg.quantita(
            f'Da una reazione si attendevano {numero_it(teorica)} g di prodotto, ma se ne ottengono {numero_it(reale)} g. Qual è la resa percentuale?',
            resa, '%',
            [round(teorica / reale * 100, 2), round(resa / 2, 2), round(100 - resa, 2), round(resa * 2, 2)],
            f'La resa è il rapporto fra prodotto ottenuto e atteso: {numero_it(reale)} : {numero_it(teorica)} · 100 = {numero_it(resa)}%.',
            ['Resa = massa ottenuta / massa teorica · 100.', f'{numero_it(reale)} : {numero_it(teorica)} = {numero_it(round(reale / teorica, 4))}.', f'La resa è {numero_it(resa)}%.'],
            forma(i),
        )

    # 12. concettuali
    concetti = [
        ('Che cosa rappresenta il numero di Avogadro?',
         'Il numero di particelle contenute in una mole',
         ['Il numero di atomi in un grammo', 'La massa di una molecola', 'Il numero di elementi della tavola periodica'],
         'Una mole contiene 6,02×10²³ particelle, qualunque sia la sostanza.'),
        ('Una mole di una sostanza contiene sempre:',
         '6,02×10²³ particelle',
         ['Lo stesso numero di atomi', 'Un grammo di materia', '22,4 L'],
         'Il valore è fisso, mentre massa e volume dipendono dalla sostanza.'),
        ('La massa molare dell\'acqua è 18 g/mol. Quanto pesa una mole d\'acqua?',
         '18 g',
         ['1,8 g', '180 g', '6,02 g'],
         'Per definizione la massa molare è la massa di una mole, espressa in g/mol.'),
        ('Che cosa distingue massa molecolare e massa molare?',
         'La massa molecolare è in u, la massa molare in g/mol',
         ['Sono la stessa cosa', 'La massa molare è sempre più piccola', 'La massa molecolare dipende dalla temperatura'],
         'Il valore numerico è lo stesso, cambia l\'unità: 18 u corrispondono a 18 g/mol.'),
        ('Che cosa dice il principio di conservazione della massa nelle reazioni?',
         'La massa dei reagenti è uguale a quella dei prodotti',
         ['La massa dei prodotti è sempre maggiore', 'La massa cambia con le moli', 'La massa si trasforma in energia'],
         'Gli atomi si riorganizzano, ma il loro numero e la loro massa restano gli stessi.'),
        ('Perché i coefficienti di reazione si leggono come rapporti fra moli?',
         'Perché contano il numero di particelle, non la massa',
         ['Perché le masse sono sempre uguali', 'Perché i gas occupano lo stesso volume', 'Perché le moli sono più piccole'],
         '2 H₂ + O₂ → 2 H₂O significa 2 molecole di idrogeno per una di ossigeno, cioè 2 mol per 1 mol.'),
        ('Il reagente in eccesso è:',
         'Quello che avanza quando l\'altro si è esaurito',
         ['Quello che si esaurisce per primo', 'Quello che determina il prodotto', 'Il prodotto della reazione'],
         'Dopo che il limitante è finito, dell\'altro reagente ne resta una parte.'),
        ('La resa teorica di una reazione è:',
         'La quantità di prodotto calcolata dalla stechiometria',
         ['La quantità realmente ottenuta', 'La quantità di reagente in eccesso', 'La massa del catalizzatore'],
         'Si calcola dalle moli dei reagenti; la resa reale è sempre minore o uguale.'),
        ('Bilanciare un\'equazione chimica significa:',
         'Sistemare i coefficienti perché ogni elemento abbia lo stesso numero di atomi',
         ['Cambiare le formule delle sostanze', 'Aggiungere atomi mancanti', 'Togliere i prodotti'],
         'Non si possono cambiare le formule: si agisce solo sui coefficienti davanti alle specie.'),
        ('Quante moli di atomi contiene una mole di H₂O?',
         '3 mol di atomi',
         ['1 mol', '2 mol', '6,02 mol'],
         'Ogni molecola ha 3 atomi, quindi una mole di molecole contiene 3 mol di atomi in tutto.'),
        ('Perché una mole di gas occupa sempre 22,4 L in condizioni standard?',
         'Perché il volume dipende dal numero di particelle, non dalla loro massa',
         ['Perché i gas pesano tutti uguale', 'Perché i gas sono tutti biatomici', 'Perché la temperatura è alta'],
         'La legge di Avogadro dice che volumi uguali di gas contengono lo stesso numero di molecole.'),
        ('Che cosa indica il pedice in una formula come H₂O?',
         'Il numero di atomi di quell\'elemento nella molecola',
         ['Il numero di moli', 'La carica dello ione', 'Il numero di ossidazione'],
         'Due atomi di idrogeno e uno di ossigeno formano una molecola d\'acqua.'),
        ('Da che cosa dipende la massa di una mole di sostanza?',
         'Dalla sua massa molare',
         ['Dalla temperatura', 'Dal volume occupato', 'Dal numero di legami'],
         'Una mole pesa tanti grammi quanti la massa molare: 18 g per l\'acqua, 44 g per la CO₂.'),
        ('La stechiometria di una reazione permette di calcolare:',
         'Quanto prodotto si forma da una data quantità di reagente',
         ['La velocità della reazione', 'Il colore dei prodotti', 'La temperatura finale'],
         'Con i rapporti fra moli si passa dalle quantità dei reagenti a quelle dei prodotti.'),
    ]
    for domanda, giusta, sbagliate, spiegazione in concetti:
        arg.scelta(
            domanda,
            [giusta] + sbagliate,
            giusta,
            spiegazione,
            ['Ricorda che una mole contiene sempre 6,02×10²³ particelle.', 'I coefficienti valgono per le moli, non per i grammi.', 'Il reagente limitante decide la quantità di prodotto.'],
        )

    return arg
