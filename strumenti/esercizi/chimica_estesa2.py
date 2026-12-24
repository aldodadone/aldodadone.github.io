"""Altri esercizi di chimica: acidi, redox, equilibrio, termochimica, organica."""

from comune import numero_it

APICI = {0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹'}


def apice(n):
    return ''.join(APICI[int(c)] for c in str(n))


def q(arg, i, domanda, valore, unita, distrattori, spiegazione, passaggi):
    arg.quantita(
        domanda, valore, unita, distrattori, spiegazione, passaggi,
        'completamento' if i % 3 == 0 else 'scelta',
    )


def aggiungi(b):
    # ---------------- acidi, basi e pH ----------------
    arg = b.argomento_esistente('acidi')

    for i, e in enumerate([1, 2, 3, 4, 5, 6, 7, 8, 2, 3, 4, 5, 6, 1, 7, 8]):
        arg.quantita(
            f'Una soluzione ha una concentrazione di ioni H⁺ pari a 1 · 10⁻{apice(e)} mol/L. Qual è il suo pH?',
            e, '',
            [round(14 - e, 2), round(e * 2, 2), round(e / 2, 2), round(e - 1, 2)],
            f'Il pH è l\'opposto del logaritmo decimale della concentrazione: −log(10⁻{apice(e)}) = {e}.',
            ['pH = −log[H⁺].', f'[H⁺] = 10⁻{apice(e)}.', f'Il pH vale {e}.'],
            'completamento' if i % 3 == 0 else 'scelta',
        )

    for i, ph in enumerate([1, 2, 3, 4, 5, 6, 7, 8, 5, 6, 4, 3, 2, 7, 8, 1]):
        valore = round(10 ** -ph, 12)
        arg.quantita(
            f'Una soluzione ha pH {numero_it(ph)}. Qual è la concentrazione di ioni H⁺ in mol/L?',
            valore, 'mol/L',
            [round(10 ** -ph * 10, 12), round(14 - ph, 2), round(10 ** -ph / 10, 12), round(10 ** (ph - 14), 12)],
            f'Dalla definizione pH = −log[H⁺] si ricava [H⁺] = 10⁻ᵖᴴ = 10⁻{apice(ph)} mol/L.',
            ['Si inverte la definizione di pH.', f'[H⁺] = 10⁻{apice(ph)}.', f'La concentrazione è {numero_it(valore)} mol/L.'],
            'completamento' if i % 3 == 0 else 'scelta',
        )

    for i, poh in enumerate([2, 3, 4, 5, 6, 8, 9, 10, 11, 12, 1, 7, 4, 9, 6]):
        arg.quantita(
            f'Una soluzione ha pOH {numero_it(poh)}. Qual è il suo pH?',
            14 - poh, '',
            [poh, round(14 + poh, 2), round(14 - poh + 2, 2), round(14 - poh - 2, 2)],
            f'A 25 °C pH + pOH = 14, quindi pH = 14 − {numero_it(poh)} = {14 - poh}.',
            ['pH e pOH sommano a 14 a 25 °C.', f'pH = 14 − {numero_it(poh)}.', f'Il pH è {14 - poh}.'],
            'completamento' if i % 3 == 0 else 'scelta',
        )

    for i, (acido, c) in enumerate([('HCl', 0.01), ('HCl', 0.001), ('HNO₃', 0.1), ('HNO₃', 0.01),
                                    ('HCl', 0.0001), ('HBr', 0.1), ('HBr', 0.001), ('HClO₄', 0.01),
                                    ('HCl', 0.005), ('HNO₃', 0.05), ('HCl', 0.002), ('HBr', 0.02)]):
        ph = round(-__import__('math').log10(c), 2)
        arg.quantita(
            f'Calcola il pH di una soluzione {numero_it(c)} mol/L di {acido}, acido forte completamente dissociato.',
            ph, '',
            [round(-__import__('math').log10(c) * 2, 2), round(14 + __import__('math').log10(c), 2), round(-__import__('math').log10(c) / 2, 2), round(-__import__('math').log10(c) + 1, 2)],
            f'In un acido forte [H⁺] coincide con la concentrazione: pH = −log({numero_it(c)}) = {numero_it(ph)}.',
            ['L\'acido forte è dissociato completamente.', f'[H⁺] = {numero_it(c)} mol/L.', f'pH = −log({numero_it(c)}) = {numero_it(ph)}.'],
            'completamento' if i % 3 == 0 else 'scelta',
        )

    for i, (ca, va, cb) in enumerate([(0.1, 20, 0.2), (0.2, 10, 0.1), (0.5, 20, 0.25), (0.1, 50, 0.5),
                                      (0.05, 40, 0.1), (0.2, 25, 0.5), (0.1, 10, 0.05), (0.3, 20, 0.2),
                                      (0.4, 25, 0.5), (0.1, 30, 0.15), (0.25, 40, 0.2), (0.6, 25, 0.3)]):
        vb = round(ca * va / cb, 2)
        arg.quantita(
            f'Quanti millilitri di base {numero_it(cb)} mol/L neutralizzano {numero_it(va)} mL di acido {numero_it(ca)} mol/L (reazione 1:1)?',
            vb, 'mL',
            [round(cb * va / ca, 2), round(ca * va * cb, 2), round(ca * va / cb * 2, 2), round(va / cb, 2)],
            f'Le moli di acido sono {numero_it(round(ca * va / 1000, 4))}; servono le stesse moli di base: {numero_it(round(ca * va / 1000, 4))} : {numero_it(cb)} = {numero_it(round(vb / 1000, 4))} L = {numero_it(vb)} mL.',
            ['Si calcolano le moli di acido: n = C · V.', f'n = {numero_it(round(ca * va / 1000, 4))} mol.', f'Il volume di base è {numero_it(vb)} mL.'],
            'completamento' if i % 3 == 0 else 'scelta',
        )

    for i, (ph, volte) in enumerate([(2, 10), (3, 10), (4, 10), (5, 10), (2, 100), (3, 100), (1, 10),
                                     (6, 10), (4, 100), (5, 100), (2, 1000), (3, 1000)]):
        nuovo = round(ph + __import__('math').log10(volte), 2)
        arg.quantita(
            f'Una soluzione a pH {numero_it(ph)} viene diluita {numero_it(volte)} volte. Qual è il nuovo pH?',
            nuovo, '',
            [ph, round(ph - __import__('math').log10(volte), 2), round(14 - ph, 2), round(ph * 2, 2)],
            f'Diluendo {numero_it(volte)} volte la concentrazione si divide per {numero_it(volte)}: il pH aumenta di log {numero_it(volte)} = {numero_it(round(__import__('math').log10(volte), 2))}.',
            ['La concentrazione di H⁺ si divide per il fattore di diluizione.', f'Il pH cresce di {numero_it(round(__import__('math').log10(volte), 2))}.', f'Il nuovo pH è {numero_it(nuovo)}.'],
            'completamento' if i % 3 == 0 else 'scelta',
        )

    # ---------------- ossidoriduzioni ed elettrochimica ----------------
    arg = b.argomento_esistente('redox')

    ossidazioni = [
        ('H₂SO₄', 'S', 6), ('KMnO₄', 'Mn', 7), ('K₂Cr₂O₇', 'Cr', 6), ('HNO₃', 'N', 5),
        ('NaClO', 'Cl', 1), ('H₂O₂', 'O', -1), ('Fe₂O₃', 'Fe', 3), ('CuSO₄', 'Cu', 2),
        ('NH₃', 'N', -3), ('CH₄', 'C', -4), ('CO₂', 'C', 4), ('KClO₃', 'Cl', 5),
        ('Na₂SO₃', 'S', 4), ('MnO₂', 'Mn', 4), ('HClO₄', 'Cl', 7), ('P₂O₅', 'P', 5),
        ('NaH', 'H', -1), ('OF₂', 'O', 2), ('CrCl₃', 'Cr', 3), ('ZnO', 'Zn', 2),
    ]
    for i, (formula, elemento, no) in enumerate(ossidazioni):
        valori = sorted({no, -no, no + 2, no - 2, 0})
        opzioni = [str(valori[k % len(valori)]) for k in range(4)]
        giusta = str(no)
        if giusta not in opzioni:
            opzioni[0] = giusta
        opzioni = list(dict.fromkeys(opzioni))
        if giusta not in opzioni or len(opzioni) < 4:
            continue
        arg.scelta(
            f'Qual è il numero di ossidazione di {elemento} in {formula}?',
            opzioni[:4], giusta,
            f'In {formula} la somma dei numeri di ossidazione è zero e {elemento} vale {giusta}.',
            ['L\'ossigeno vale di solito −2 e l\'idrogeno +1.', f'Si imposta la somma dei numeri di ossidazione uguale a zero.', f'{elemento} vale {giusta}.'],
        )

    for i, (formula, elemento, primo, secondo) in enumerate([('Fe', 'Fe', 2, 3), ('Cu', 'Cu', 1, 2),
                                                              ('Mn', 'Mn', 2, 7), ('Cr', 'Cr', 3, 6),
                                                              ('Cl', 'Cl', -1, 0), ('N', 'N', 5, 2),
                                                              ('S', 'S', 6, 4), ('O', 'O', 0, -2),
                                                              ('H', 'H', 0, 1), ('C', 'C', -4, 4)]):
        arg.quantita(
            f'{elemento} passa dal numero di ossidazione {numero_it(primo)} a {numero_it(secondo)}. Quanti elettroni scambia per atomo?',
            abs(secondo - primo), 'elettroni',
            [abs(secondo + primo), abs(secondo - primo) * 2, abs(secondo - primo) + 1, abs(primo)],
            f'La differenza è {abs(secondo - primo)}: tanti elettroni quanti ne servono per arrivare al nuovo stato.',
            ['Gli elettroni persi o acquistati sono la differenza dei numeri di ossidazione.', f'|{numero_it(secondo)} − {numero_it(primo)}| = {abs(secondo - primo)}.', f'Servono {abs(secondo - primo)} elettroni.'],
            'completamento' if i % 3 == 0 else 'scelta',
        )

    pile = [(0.34, -0.76), (0.80, 0.34), (0.80, -0.76), (-0.44, -0.76), (0.34, -0.44),
            (1.36, 0.80), (-0.13, -0.76), (0.34, -0.13), (0.80, -0.44), (1.36, 0.34),
            (-0.25, -0.76), (0.52, -0.44), (0.77, -0.14), (0.15, -0.76), (1.09, 0.34)]
    for i, (catodo, anodo) in enumerate(pile):
        arg.quantita(
            f'Una pila ha il catodo con E° = {numero_it(catodo)} V e l\'anodo con E° = {numero_it(anodo)} V. Quanto vale la forza elettromotrice?',
            round(catodo - anodo, 2), 'V',
            [round(catodo + anodo, 2), round(anodo - catodo, 2), round((catodo - anodo) / 2, 2), round(catodo - anodo + 1, 2)],
            f'La f.e.m. è la differenza fra i potenziali: {numero_it(catodo)} − ({numero_it(anodo)}) = {numero_it(round(catodo - anodo, 2))} V.',
            ['La f.e.m. è E°catodo − E°anodo.', f'{numero_it(catodo)} − ({numero_it(anodo)}).', f'Si ottengono {numero_it(round(catodo - anodo, 2))} V.'],
            'completamento' if i % 3 == 0 else 'scelta',
        )

    for i, (metallo, mm, n, elettroni) in enumerate([('argento', 108, 1, 1), ('rame', 64, 2, 2),
                                                      ('zinco', 65, 2, 1), ('alluminio', 27, 3, 3),
                                                      ('ferro', 56, 3, 2), ('nichel', 59, 2, 1),
                                                      ('piombo', 207, 2, 1), ('cromo', 52, 3, 1),
                                                      ('oro', 197, 3, 2), ('stagno', 119, 2, 3)]):
        grammi = round(mm * elettroni / n, 2)
        arg.quantita(
            f'Quanti grammi di {metallo} (massa molare {numero_it(mm)} g/mol, n = {numero_it(n)}) si depositano facendo passare {numero_it(elettroni)} mol di elettroni?',
            grammi, 'g',
            [round(mm * n / elettroni, 2), round(mm, 2), round(grammi / 2, 2), round(grammi * 2, 2)],
            f'Servono {numero_it(n)} elettroni per depositare una mole di {metallo}: {numero_it(elettroni)} : {numero_it(n)} · {numero_it(mm)} = {numero_it(grammi)} g.',
            ['Una mole di elettroni deposita una mole diviso n di metallo.', f'Moli di metallo = {numero_it(round(elettroni / n, 2))}.', f'La massa è {numero_it(grammi)} g.'],
            'completamento' if i % 3 == 0 else 'scelta',
        )

    reazioni = [
        ('4Al + 3O₂ → 2Al₂O₃', 4, 2), ('2H₂ + O₂ → 2H₂O', 2, 2), ('N₂ + 3H₂ → 2NH₃', 3, 2),
        ('2Na + Cl₂ → 2NaCl', 2, 2), ('CH₄ + 2O₂ → CO₂ + 2H₂O', 2, 1), ('CaCO₃ → CaO + CO₂', 1, 1),
        ('2KClO₃ → 2KCl + 3O₂', 2, 3), ('Fe₂O₃ + 3CO → 2Fe + 3CO₂', 3, 2),
        ('2Mg + O₂ → 2MgO', 2, 2), ('C₃H₈ + 5O₂ → 3CO₂ + 4H₂O', 3, 1),
        ('2H₂O₂ → 2H₂O + O₂', 2, 1), ('Zn + 2HCl → ZnCl₂ + H₂', 2, 1),
    ]
    for i, (reazione, reagente, prodotto) in enumerate(reazioni):
        moli_reagente = 2 * reagente
        moli_prodotto = round(moli_reagente * prodotto / reagente, 2)
        arg.quantita(
            f'Nella reazione {reazione}, quante moli del prodotto principale si ottengono da {numero_it(moli_reagente)} mol del primo reagente?',
            moli_prodotto, 'mol',
            [moli_reagente, round(moli_reagente / reagente, 2), round(moli_prodotto * 2, 2), reagente],
            f'Il rapporto stechiometrico è {reagente} : {prodotto}: {numero_it(moli_reagente)} · {prodotto}/{reagente} = {numero_it(moli_prodotto)} mol.',
            ['Si guardano i coefficienti della reazione bilanciata.', f'Da {reagente} mol di reagente si ottengono {prodotto} mol di prodotto.', f'Da {numero_it(moli_reagente)} mol si ottengono {numero_it(moli_prodotto)} mol.'],
            'completamento' if i % 3 == 0 else 'scelta',
        )

    # ---------------- equilibrio e cinetica ----------------
    arg = b.argomento_esistente('equilibrio')

    for i, (c_p, c_r, k) in enumerate([(2, 1, 4), (3, 1, 9), (4, 2, 4), (5, 1, 25), (1, 0.5, 4),
                                       (2, 2, 1), (6, 3, 4), (0.5, 0.1, 25), (4, 4, 1), (5, 5, 1),
                                       (8, 2, 16), (3, 0.5, 36), (10, 2, 25), (6, 1, 36), (2, 0.5, 16)]):
        arg.quantita(
            f'Per la reazione A ⇌ B la concentrazione di B all\'equilibrio è {numero_it(c_p)} mol/L e quella di A è {numero_it(c_r)} mol/L. Quanto vale Kc?',
            round(c_p / c_r, 2), '',
            [round(c_r / c_p, 2), round(c_p * c_r, 2), round(c_p + c_r, 2), round((c_p / c_r) * 2, 2)],
            f'Kc = [B]/[A] = {numero_it(c_p)} : {numero_it(c_r)} = {numero_it(round(c_p / c_r, 2))}.',
            ['Per la reazione A ⇌ B, Kc = [B]/[A].', f'{numero_it(c_p)} : {numero_it(c_r)}.', f'Kc vale {numero_it(round(c_p / c_r, 2))}.'],
            'completamento' if i % 3 == 0 else 'scelta',
        )

    for i, (k, c) in enumerate([(4, 1), (9, 1), (16, 1), (25, 1), (4, 4), (9, 4), (16, 0.25), (1, 1),
                                (36, 1), (49, 1), (64, 4), (81, 1), (100, 1), (4, 0.25), (9, 9)]):
        x = round(k ** 0.5, 4)
        arg.quantita(
            f'Per la reazione A ⇌ B + C, Kc = {numero_it(k)} e all\'equilibrio [A] = {numero_it(c)} mol/L. Quanto valgono [B] e [C]?',
            round((k * c) ** 0.5, 4), 'mol/L',
            [round(k * c, 4), round(k / c, 4), round((k * c) ** 0.5 * 2, 4), round(k, 4)],
            f'Poiché [B] = [C], Kc = x²/[A] dà x² = {numero_it(k)} · {numero_it(c)} = {numero_it(round(k * c, 4))} e x = {numero_it(round((k * c) ** 0.5, 4))} mol/L.',
            ['Le concentrazioni di B e C sono uguali.', f'x² = Kc · [A] = {numero_it(round(k * c, 4))}.', f'x = {numero_it(round((k * c) ** 0.5, 4))} mol/L.'],
            'completamento' if i % 3 == 0 else 'scelta',
        )

    for i, (qc, k) in enumerate([(10, 5), (2, 8), (4, 4), (9, 3), (1, 6), (12, 12), (0.5, 2),
                                 (15, 5), (3, 9), (7, 14), (20, 4), (6, 6), (25, 5), (8, 4), (2, 10)]):
        if qc > k:
            giusta = 'la reazione procede verso i reagenti'
        elif qc < k:
            giusta = 'la reazione procede verso i prodotti'
        else:
            giusta = 'il sistema è già all\'equilibrio'
        arg.scelta(
            f'Per una reazione all\'equilibrio con K = {numero_it(k)}, il quoziente di reazione vale Q = {numero_it(qc)}. Che cosa succede?',
            [giusta] + [s for s in ('la reazione procede verso i reagenti', 'la reazione procede verso i prodotti', 'il sistema è già all\'equilibrio', 'non si può dire senza le concentrazioni') if s != giusta],
            giusta,
            f'Confrontando Q = {numero_it(qc)} con K = {numero_it(k)} si capisce da che parte si sposta il sistema.',
            ['Q < K: mancano prodotti, la reazione va avanti.', 'Q > K: ci sono troppi prodotti, la reazione torna indietro.', f'Qui Q = {numero_it(qc)} e K = {numero_it(k)}, quindi {giusta}.'],
        )

    effetti = [
        ('Se si aumenta la pressione su un equilibrio gassoso con meno moli di gas nei prodotti, la reazione:', 'si sposta verso i prodotti', ['si sposta verso i reagenti', 'non si sposta', 'si ferma'], 'Il sistema reagisce diminuendo il numero di moli di gas.'),
        ('Se si aumenta la temperatura di una reazione esotermica, l\'equilibrio:', 'si sposta verso i reagenti', ['si sposta verso i prodotti', 'non cambia', 'si ferma'], 'Il calore è un prodotto: scaldando il sistema lo consuma spostandosi indietro.'),
        ('Se si aumenta la temperatura di una reazione endotermica, l\'equilibrio:', 'si sposta verso i prodotti', ['si sposta verso i reagenti', 'non cambia', 'si ferma'], 'Il calore è un reagente: scaldando se ne formano più prodotti.'),
        ('Aggiungendo un catalizzatore a una reazione all\'equilibrio:', 'la velocità aumenta ma la posizione dell\'equilibrio non cambia', ['l\'equilibrio si sposta verso i prodotti', 'l\'equilibrio si sposta verso i reagenti', 'la reazione si ferma'], 'Il catalizzatore abbassa l\'energia di attivazione.'),
        ('Rimuovendo un prodotto da un sistema all\'equilibrio, la reazione:', 'si sposta verso i prodotti', ['si sposta verso i reagenti', 'non si sposta', 'si ferma'], 'Il sistema compensa la sottrazione formando altro prodotto.'),
        ('Per una reazione con K molto grande:', 'all\'equilibrio prevalgono i prodotti', ['all\'equilibrio prevalgono i reagenti', 'la reazione non avviene', 'la reazione è istantanea'], 'K grande significa che il rapporto fra prodotti e reagenti è favorevole ai prodotti.'),
        ('Per una reazione con K molto piccola:', 'all\'equilibrio prevalgono i reagenti', ['all\'equilibrio prevalgono i prodotti', 'la reazione è completa', 'la reazione non esiste'], 'Poco prodotto rispetto ai reagenti.'),
        ('L\'equilibrio chimico è dinamico perché:', 'le reazioni diretta e inversa continuano con la stessa velocità', ['le reazioni si fermano', 'le concentrazioni cambiano sempre', 'il catalizzatore si consuma'], 'A livello microscopico le due reazioni non si fermano mai.'),
    ]
    for i, (domanda, giusta, sbagliate, nota) in enumerate(effetti):
        arg.scelta(domanda, [giusta] + sbagliate, giusta, nota,
                   ['Il principio di Le Châtelier dice che il sistema reagisce al disturbo.', 'Si guardano moli di gas, calore e concentrazioni.', f'La risposta è: {giusta}.'])

    for i, (k, dn, t) in enumerate([(2, 1, 300), (4, 2, 300), (1, 3, 300), (5, 1, 298), (3, 2, 298),
                                    (6, 0, 300), (8, 1, 250), (10, 2, 300), (7, 3, 300), (12, 1, 350)]):
        kp = round(k * (0.0821 * t) ** dn, 2)
        arg.quantita(
            f'Per una reazione gassosa con Δn = {numero_it(dn)} a {numero_it(t)} K si ha Kc = {numero_it(k)}. Quanto vale Kp? (R = 0,0821)',
            kp, '',
            [round(k / (0.0821 * t) ** dn, 2), round(k * (0.0821 * t), 2), round(k + dn, 2), round(kp * 2, 2)],
            f'Kp = Kc(RT)^Δn = {numero_it(k)} · (0,0821 · {numero_it(t)})^{numero_it(dn)} = {numero_it(kp)}.',
            ['Kp = Kc(RT)^Δn.', f'RT = {numero_it(round(0.0821 * t, 2))}.', f'Kp vale {numero_it(kp)}.'],
            'completamento' if i % 3 == 0 else 'scelta',
        )

    # ---------------- termochimica ----------------
    arg = b.argomento_esistente('termochimica')

    for i, (massa, calore, dt) in enumerate([(100, 4.18, 20), (200, 4.18, 10), (50, 4.18, 40), (500, 4.18, 5),
                                            (250, 4.18, 8), (80, 4.18, 25), (300, 4.18, 15), (150, 4.18, 30),
                                            (1000, 4.18, 2), (60, 4.18, 50), (400, 4.18, 5), (120, 4.18, 35),
                                            (180, 4.18, 20), (220, 4.18, 10), (75, 4.18, 40)]):
        q_ = round(massa * calore * dt, 2)
        arg.quantita(
            f'Quanto calore serve per riscaldare {numero_it(massa)} g di acqua di {numero_it(dt)} °C? (c = 4,18 J/(g·°C))',
            q_, 'J',
            [round(massa * calore, 2), round(massa * dt, 2), round(calore * dt, 2), round(q_ / 2, 2)],
            f'Q = m · c · ΔT = {numero_it(massa)} · 4,18 · {numero_it(dt)} = {numero_it(q_)} J.',
            ['Si usa Q = m c ΔT.', f'{numero_it(massa)} · 4,18 · {numero_it(dt)}.', f'Servono {numero_it(q_)} J.'],
            'completamento' if i % 3 == 0 else 'scelta',
        )

    for i, (prodotti, reagenti) in enumerate([(-393.5, -110.5), (-890, -394), (-241.8, 0), (-285.8, -393.5),
                                               (-1200, -800), (-45.9, 0), (-74.8, -393.5), (-601, -167),
                                               (-1560, -1200), (-92.3, -283), (-46.2, -241.8), (-1640, -1100)]):
        dh = round(prodotti - reagenti, 2)
        arg.quantita(
            f'La somma delle entalpie di formazione dei prodotti è {numero_it(prodotti)} kJ/mol e quella dei reagenti è {numero_it(reagenti)} kJ/mol. Quanto vale ΔH della reazione?',
            dh, 'kJ/mol',
            [round(reagenti - prodotti, 2), round(prodotti + reagenti, 2), round(dh * 2, 2), round((prodotti - reagenti) / 2, 2)],
            f'ΔH = Σ prodotti − Σ reagenti = {numero_it(prodotti)} − ({numero_it(reagenti)}) = {numero_it(dh)} kJ/mol.',
            ['Si sottraggono le entalpie dei reagenti da quelle dei prodotti.', f'{numero_it(prodotti)} − ({numero_it(reagenti)}).', f'ΔH = {numero_it(dh)} kJ/mol.'],
            'completamento' if i % 3 == 0 else 'scelta',
        )

    for i, (kj, moli) in enumerate([(890, 2), (2200, 4), (-572, 2), (393.5, 1), (285.8, 1), (1560, 3),
                                    (-890, 1), (98, 1), (1760, 5), (-241.8, 1), (400, 4), (670, 2)]):
        arg.quantita(
            f'Una reazione libera o assorbe {numero_it(kj)} kJ per {numero_it(moli)} mol. Quanto vale per mole?',
            round(kj / moli, 2), 'kJ/mol',
            [round(kj * moli, 2), round(kj, 2), round(kj / moli / 2, 2), round(kj + moli, 2)],
            f'Il valore molare è l\'energia diviso le moli: {numero_it(kj)} : {numero_it(moli)} = {numero_it(round(kj / moli, 2))} kJ/mol.',
            ['L\'entalpia molare si riferisce a una mole.', f'{numero_it(kj)} : {numero_it(moli)}.', f'Si ottiene {numero_it(round(kj / moli, 2))} kJ/mol.'],
            'completamento' if i % 3 == 0 else 'scelta',
        )

    for i, (massa, latente) in enumerate([(100, 334), (50, 334), (200, 334), (25, 334), (500, 334),
                                          (100, 2260), (50, 2260), (20, 2260), (300, 334), (10, 2260),
                                          (75, 334), (250, 334)]):
        q_ = round(massa * latente, 2)
        arg.quantita(
            (f'Quanto calore serve per fondere {numero_it(massa)} g di ghiaccio a 0 °C? (calore latente di fusione 334 J/g)'
             if latente == 334 else
             f'Quanto calore serve per far bollire {numero_it(massa)} g di acqua a 100 °C? (calore latente di vaporizzazione 2260 J/g)'),
            q_, 'J',
            [round(massa * 4.18, 2), round(latente / massa, 2), round(q_ / 2, 2), round(q_ * 2, 2)],
            f'Q = m · L = {numero_it(massa)} · {numero_it(latente)} = {numero_it(q_)} J.',
            ['Per cambiare fase la temperatura non cambia.', f'Si usa Q = m · L.', f'Servono {numero_it(q_)} J.'],
            'completamento' if i % 3 == 0 else 'scelta',
        )

    for i, (resa, teorico) in enumerate([(80, 500), (50, 200), (75, 400), (90, 300), (60, 250),
                                         (25, 800), (70, 450), (85, 600), (40, 150), (95, 200),
                                         (65, 320), (55, 360)]):
        arg.quantita(
            f'Una reazione produce {numero_it(teorico)} kJ di energia teorica e la resa è del {numero_it(resa)}%. Quanta energia si ottiene?',
            round(teorico * resa / 100, 2), 'kJ',
            [round(teorico * (100 - resa) / 100, 2), round(teorico / resa, 2), round(teorico - resa, 2), round(teorico * resa / 100 * 2, 2)],
            f'L\'energia ottenuta è il {numero_it(resa)}% di {numero_it(teorico)}: {numero_it(round(teorico * resa / 100, 2))} kJ.',
            ['La resa è la parte di prodotto ottenuta rispetto al massimo teorico.', f'{numero_it(teorico)} · {numero_it(resa)}/100.', f'Si ottengono {numero_it(round(teorico * resa / 100, 2))} kJ.'],
            'completamento' if i % 3 == 0 else 'scelta',
        )

    # ---------------- chimica organica ----------------
    arg = b.argomento_esistente('organica')

    for i, (nome, formula, mm) in enumerate([('metano', 'CH₄', 16), ('etano', 'C₂H₆', 30), ('propano', 'C₃H₈', 44),
                                             ('butano', 'C₄H₁₀', 58), ('pentano', 'C₅H₁₂', 72), ('etene', 'C₂H₄', 28),
                                             ('propene', 'C₃H₆', 42), ('etino', 'C₂H₂', 26), ('metanolo', 'CH₃OH', 32),
                                             ('etanolo', 'C₂H₅OH', 46), ('acido acetico', 'CH₃COOH', 60),
                                             ('glucosio', 'C₆H₁₂O₆', 180), ('benzene', 'C₆H₆', 78),
                                             ('formaldeide', 'HCHO', 30), ('acetone', 'C₃H₆O', 58),
                                             ('glicerina', 'C₃H₈O₃', 92), ('saccarosio', 'C₁₂H₂₂O₁₁', 342),
                                             ('acido butirrico', 'C₃H₇COOH', 88)]):
        arg.quantita(
            f'Qual è la massa molare di {nome} ({formula})?', mm, 'g/mol',
            [round(mm / 2, 2), round(mm * 2, 2), round(mm + 12, 2), round(mm - 8, 2)],
            f'Sommando le masse atomiche di {formula} si ottiene {numero_it(mm)} g/mol.',
            ['Si contano gli atomi di ogni elemento nella formula.', f'La somma per {formula} vale {numero_it(mm)}.', f'La massa molare è {numero_it(mm)} g/mol.'],
            'completamento' if i % 3 == 0 else 'scelta',
        )

    for i, (formula, idrogeni) in enumerate([('CH₄', 4), ('C₂H₆', 6), ('C₃H₈', 8), ('C₄H₁₀', 10),
                                             ('C₂H₄', 4), ('C₂H₂', 2), ('C₆H₆', 6), ('CH₃OH', 4),
                                             ('C₂H₅OH', 6), ('CH₃COOH', 4), ('C₆H₁₂O₆', 12), ('C₃H₈O₃', 8)]):
        arg.quantita(
            f'Quanti atomi di idrogeno ci sono in una molecola di {formula}?', idrogeni, 'atomi',
            [idrogeni - 2 if idrogeni > 2 else idrogeni + 2, idrogeni + 2, idrogeni * 2, idrogeni + 4],
            f'Si sommano tutti gli atomi di idrogeno scritti nella formula {formula}: in tutto sono {idrogeni}.',
            ['Il numero in basso dopo H dice quanti sono gli idrogeni di quel gruppo; se non c\'è, vale 1.', 'Se H compare in più punti della formula, si sommano.', f'Ci sono {idrogeni} atomi di idrogeno.'],
            'completamento' if i % 3 == 0 else 'scelta',
        )

    for i, (formula, carboni) in enumerate([('CH₄', 1), ('C₂H₆', 2), ('C₃H₈', 3), ('C₄H₁₀', 4),
                                            ('C₅H₁₂', 5), ('C₂H₄', 2), ('C₆H₁₂O₆', 6), ('C₆H₆', 6)]):
        arg.quantita(
            f'Quante moli di CO₂ si formano dalla combustione completa di 2 mol di {formula}, che ha {numero_it(carboni)} atomi di carbonio?',
            2 * carboni, 'mol',
            [carboni, 2 * carboni * 2, 2 + carboni, carboni / 2],
            f'Ogni atomo di carbonio diventa una molecola di CO₂: 2 · {numero_it(carboni)} = {2 * carboni} mol.',
            ['Tutto il carbonio finisce nella CO₂.', f'2 mol per {numero_it(carboni)} atomi.', f'Si formano {2 * carboni} mol di CO₂.'],
            'completamento' if i % 3 == 0 else 'scelta',
        )

    isomerie = [
        ('Due composti con la stessa formula molecolare ma struttura diversa sono:', 'isomeri', ['isotopi', 'polimeri', 'ioni'], 'Si chiamano isomeri costituzionali quando cambia il modo in cui gli atomi sono legati.'),
        ('La formula generale degli alcani è:', 'CnH2n+2', ['CnH2n', 'CnH2n−2', 'CnHn'], 'Sono idrocarburi saturi con tutti legami singoli.'),
        ('La formula generale degli alcheni è:', 'CnH2n', ['CnH2n+2', 'CnH2n−2', 'CnH2n+1'], 'Hanno un doppio legame carbonio-carbonio.'),
        ('La formula generale degli alchini è:', 'CnH2n−2', ['CnH2n', 'CnH2n+2', 'CnH2n−1'], 'Hanno un triplo legame.'),
        ('Il gruppo funzionale degli alcoli è:', '−OH', ['−COOH', '−CHO', '−NH₂'], 'L\'ossidrile legato a una catena carboniosa.'),
        ('Il gruppo funzionale degli acidi carbossilici è:', '−COOH', ['−OH', '−CO−', '−NH₂'], 'Il carbossile contiene sia il gruppo carbonilico sia l\'ossidrile.'),
        ('Il benzene è un idrocarburo:', 'aromatico', ['alifatico saturo', 'alifatico insaturo', 'alogenato'], 'Ha un anello con elettroni delocalizzati.'),
        ('Il gruppo funzionale dei chetoni è:', '−CO− fra due carboni', ['−OH', '−COOH', '−NH₂'], 'Il carbonile è legato a due atomi di carbonio.'),
        ('Una reazione di polimerizzazione unisce:', 'molte molecole piccole in una catena lunga', ['due isomeri', 'un acido e una base', 'due isotopi'], 'È il processo che forma plastica e proteine.'),
        ('Gli idrocarburi saturi:', 'hanno solo legami semplici', ['hanno doppi legami', 'hanno tripli legami', 'hanno anelli aromatici'], 'Nei composti saturi il carbonio è legato al massimo numero di atomi possibile.'),
    ]
    for i, (domanda, giusta, sbagliate, nota) in enumerate(isomerie):
        arg.scelta(domanda, [giusta] + sbagliate, giusta, nota,
                   ['Si riconosce il gruppo funzionale.', 'Contano i legami fra gli atomi di carbonio.', f'La risposta è: {giusta}.'])
