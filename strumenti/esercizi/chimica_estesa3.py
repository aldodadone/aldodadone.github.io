"""Completa la crescita delle banche di chimica: legami, redox, equilibrio,
acidi e organica."""

from comune import numero_it


def q(arg, i, domanda, valore, unita, distrattori, spiegazione, passaggi):
    arg.quantita(
        domanda, valore, unita, distrattori, spiegazione, passaggi,
        'completamento' if i % 3 == 0 else 'scelta',
    )


def aggiungi(b):
    # ---------------- legami ----------------
    arg = b.argomento_esistente('legami')

    gruppi = [('idrogeno', 1), ('elio', 18), ('litio', 1), ('berillio', 2), ('boro', 13), ('carbonio', 14),
              ('azoto', 15), ('ossigeno', 16), ('fluoro', 17), ('sodio', 1), ('magnesio', 2),
              ('alluminio', 13), ('silicio', 14), ('fosforo', 15), ('zolfo', 16), ('cloro', 17),
              ('potassio', 1), ('calcio', 2)]
    for i, (elemento, gruppo) in enumerate(gruppi):
        q(arg, i, f'Quanti elettroni di valenza ha un atomo di {elemento}, che sta nel gruppo {gruppo}?',
          gruppo if gruppo <= 2 else gruppo - 10, 'elettroni',
          [gruppo, gruppo - 8, (gruppo - 10) * 2],
          f'Per gli elementi dei gruppi principali gli elettroni di valenza sono quelli del gruppo: {gruppo if gruppo <= 2 else gruppo - 10}.',
          ['Gli elettroni di valenza sono quelli dello strato più esterno.', f'Il gruppo {gruppo} indica quanti sono.', f'Sono {gruppo if gruppo <= 2 else gruppo - 10}.'])

    for i, (formula, legami_pi) in enumerate([('C₂H₄', 1), ('C₂H₂', 2), ('CH₄', 0), ('CO₂', 2), ('C₆H₆', 3),
                                               ('HCN', 2), ('C₃H₆', 1), ('N₂', 2), ('O₂', 1), ('C₂H₆', 0),
                                               ('H₂O', 0), ('NH₃', 0), ('C₄H₆', 2), ('SO₂', 2)]):
        q(arg, i, f'Quanti legami π ci sono in una molecola di {formula}?',
          legami_pi, 'legami', [legami_pi + 1, legami_pi + 2, max(legami_pi - 1, 1)],
          f'In {formula} i legami doppi o tripli contengono {legami_pi} legami π: ogni legame doppio ne ha uno, ogni triplo due.',
          ['Il legame doppio è fatto di un legame σ e uno π.', 'Il legame triplo ha un σ e due π.', f'In {formula} ci sono {legami_pi} legami π.'])

    for i, (formula, legami) in enumerate([('H₂O', 2), ('NH₃', 3), ('CH₄', 4), ('CO₂', 4), ('C₂H₆', 7),
                                           ('C₃H₈', 10), ('H₂S', 2), ('PH₃', 3), ('HCN', 4), ('C₂H₄', 6),
                                           ('C₂H₂', 5), ('C₆H₆', 12)]):
        q(arg, i, f'Quanti elettroni sono condivisi nei legami di una molecola di {formula}?',
          2 * legami, 'elettroni', [legami, legami * 4, 4 * legami + 2],
          f'Ogni legame covalente mette in comune due elettroni: {legami} · 2 = {2 * legami} elettroni.',
          ['Ogni legame è una coppia di elettroni.', f'In {formula} ci sono {legami} legami.', f'Gli elettroni condivisi sono {2 * legami}.'])

    for i, (formula, idrogeni, moli) in enumerate([('H₂O', 2, 3), ('CH₄', 4, 2), ('NH₃', 3, 5), ('C₂H₆', 6, 1),
                                                   ('H₂SO₄', 2, 4), ('C₆H₁₂O₆', 12, 0.5), ('C₃H₈', 8, 2),
                                                   ('CH₃COOH', 4, 3)]):
        q(arg, i, f'Quante moli di atomi di idrogeno ci sono in {numero_it(moli)} mol di {formula}?',
          round(idrogeni * moli, 2), 'mol', [round(idrogeni + moli, 2), round(moli / idrogeni, 3), round(idrogeni * moli * 2, 2)],
          f'In ogni molecola di {formula} ci sono {idrogeni} atomi di idrogeno: {numero_it(moli)} · {numero_it(idrogeni)} = {numero_it(round(idrogeni * moli, 2))} mol.',
          [f'Una molecola di {formula} ha {idrogeni} atomi di idrogeno.', f'{numero_it(moli)} · {numero_it(idrogeni)}.', f'Ci sono {numero_it(round(idrogeni * moli, 2))} mol di idrogeno.'])

    # ---------------- redox ----------------
    arg = b.argomento_esistente('redox')

    for i, (ione, n, moli) in enumerate([('Cu²⁺', 2, 3), ('Ag⁺', 1, 2), ('Al³⁺', 3, 2), ('Fe³⁺', 3, 1.5),
                                         ('Zn²⁺', 2, 5), ('Na⁺', 1, 4), ('Mg²⁺', 2, 2.5), ('Pb²⁺', 2, 1),
                                         ('Cr³⁺', 3, 4), ('Fe²⁺', 2, 0.5)]):
        q(arg, i, f'Quante moli di elettroni servono per ridurre {numero_it(moli)} mol di {ione} a metallo?',
          round(n * moli, 2), 'mol', [round(n + moli, 2), round(moli / n, 3), round(n * moli * 2, 2)],
          f'Ogni ione {ione} acquista {n} elettroni: {numero_it(moli)} · {numero_it(n)} = {numero_it(round(n * moli, 2))} mol di elettroni.',
          ['Si guarda la carica dello ione.', f'{n} elettroni per ione.', f'Servono {numero_it(round(n * moli, 2))} mol di elettroni.'])

    for i, (moli, n) in enumerate([(1, 1), (2, 1), (1, 2), (3, 2), (0.5, 1), (4, 3), (2, 2), (0.25, 2),
                                   (5, 1), (1.5, 3)]):
        carica = round(moli * n * 96500, 2)
        q(arg, i, f'Quanta carica elettrica trasportano {numero_it(moli)} mol di elettroni? (F = 96500 C/mol)',
          carica, 'C', [round(moli * 96500, 2), round(n * 96500, 2), round(carica / 2, 2)],
          f'La carica è moli per la costante di Faraday: {numero_it(moli)} · 96500 = {numero_it(carica)} C.',
          ['Una mole di elettroni porta 96500 C.', f'{numero_it(moli)} · 96500.', f'La carica è {numero_it(carica)} C.'])

    for i, (metallo, mm, n, corrente, tempo) in enumerate([('rame', 64, 2, 2, 1930), ('argento', 108, 1, 1, 9650),
                                                          ('zinco', 65, 2, 5, 965), ('alluminio', 27, 3, 3, 9650),
                                                          ('nichel', 59, 2, 1, 4825), ('ferro', 56, 2, 4, 2412)]):
        massa = round(mm * corrente * tempo / (n * 96500), 2)
        q(arg, i, f'Elettrolizzando una soluzione di {metallo} con una corrente di {numero_it(corrente)} A per {numero_it(tempo)} s si depositano quanti grammi? (M = {numero_it(mm)} g/mol, n = {numero_it(n)})',
          massa, 'g', [round(massa * 2, 2), round(mm * corrente * tempo / 96500, 2), round(massa / n, 2)],
          f'La massa depositata è m = M·I·t/(n·F) = {numero_it(mm)} · {numero_it(corrente)} · {numero_it(tempo)} / ({numero_it(n)} · 96500) = {numero_it(massa)} g.',
          ['Si usa la legge di Faraday: m = M I t / (n F).', f'La carica è {numero_it(round(corrente * tempo, 2))} C.', f'Si depositano {numero_it(massa)} g.'])

    for i, (formula, elemento, valore) in enumerate([('Fe₃O₄', 'Fe', 8 / 3), ('MnO₂', 'Mn', 4), ('Cr₂O₇²⁻', 'Cr', 6),
                                                      ('S₂O₃²⁻', 'S', 2), ('ClO₃⁻', 'Cl', 5), ('NO₃⁻', 'N', 5),
                                                      ('H₂O₂', 'O', -1), ('Fe₂O₃', 'Fe', 3)]):
        q(arg, i, f'Qual è il numero di ossidazione medio di {elemento} in {formula}?',
          round(valore, 2), '', [round(valore * 2, 2), round(-valore, 2), round(valore / 2, 2)],
          f'Impostando la somma dei numeri di ossidazione si trova {numero_it(round(valore, 2))} per atomo di {elemento}.',
          ['L\'ossigeno vale −2 e l\'idrogeno +1.', 'Si imposta la somma uguale alla carica dello ione.', f'Il valore medio è {numero_it(round(valore, 2))}.'])

    # ---------------- equilibrio ----------------
    arg = b.argomento_esistente('equilibrio')

    for i, k in enumerate([2, 4, 5, 10, 0.5, 0.2, 25, 50, 8, 0.25, 100, 16]):
        q(arg, i, f'Per la reazione A ⇌ B si ha K = {numero_it(k)}. Quanto vale la costante della reazione inversa B ⇌ A?',
          round(1 / k, 4), '', [k, round(k * 2, 4), round(1 / (k * 2), 4)],
          f'Invertendo la reazione la costante diventa il reciproco: 1 : {numero_it(k)} = {numero_it(round(1 / k, 4))}.',
          ['La costante inversa è 1/K.', f'1 : {numero_it(k)}.', f'K\' = {numero_it(round(1 / k, 4))}.'])

    for i, (k1, k2) in enumerate([(2, 3), (4, 5), (10, 2), (0.5, 4), (3, 3), (6, 2), (8, 0.5), (1.5, 4),
                                  (5, 5), (2, 10), (0.25, 8), (12, 2)]):
        q(arg, i, f'Sommando due reazioni con K₁ = {numero_it(k1)} e K₂ = {numero_it(k2)}, quanto vale la costante della reazione complessiva?',
          round(k1 * k2, 4), '', [round(k1 + k2, 4), round(k1 / k2, 4), round(k2 / k1, 4)],
          f'Sommando le reazioni le costanti si moltiplicano: {numero_it(k1)} · {numero_it(k2)} = {numero_it(round(k1 * k2, 4))}.',
          ['Quando si sommano due reazioni si moltiplicano le costanti.', f'{numero_it(k1)} · {numero_it(k2)}.', f'K = {numero_it(round(k1 * k2, 4))}.'])

    for i, (k, c0) in enumerate([(1, 4), (4, 4), (9, 4), (16, 4), (25, 4), (36, 4), (49, 4), (1, 1),
                                 (4, 1), (9, 1), (16, 1), (25, 1)]):
        # A ⇌ B con K = x/(c0 - x)
        x = round(k * c0 / (1 + k), 4)
        q(arg, i, f'Per l\'equilibrio A ⇌ B con K = {numero_it(k)} e concentrazione iniziale di A pari a {numero_it(c0)} mol/L, quanto vale [B] all\'equilibrio?',
          x, 'mol/L', [round(c0 - x, 4), round(c0 / 2, 4), round(x * 2, 4)],
          f'Detta x la concentrazione di B, K = x/({numero_it(c0)} − x) = {numero_it(k)} dà x = {numero_it(x)} mol/L.',
          ['All\'equilibrio [B] = x e [A] = c₀ − x.', f'{numero_it(k)} = x/({numero_it(c0)} − x).', f'x = {numero_it(x)} mol/L.'])

    for i, (c0, x) in enumerate([(1, 0.2), (1, 0.5), (2, 0.5), (2, 1), (0.5, 0.1), (4, 1), (5, 0.5),
                                 (0.2, 0.05), (10, 2), (0.8, 0.2), (3, 0.6), (1.5, 0.3)]):
        alfa = round(x / c0 * 100, 2)
        q(arg, i, f'Un acido debole ha concentrazione iniziale {numero_it(c0)} mol/L e all\'equilibrio si dissocia per {numero_it(x)} mol/L. Qual è il grado di dissociazione percentuale?',
          alfa, '%', [round(c0 / x * 100, 2), round(x / c0, 4), round(alfa / 2, 2)],
          f'Il grado di dissociazione è la parte dissociata diviso quella iniziale: {numero_it(x)} : {numero_it(c0)} · 100 = {numero_it(alfa)}%.',
          ['α = dissociato / iniziale.', f'{numero_it(x)} : {numero_it(c0)} = {numero_it(round(x / c0, 4))}.', f'In percentuale è {numero_it(alfa)}%.'])

    # ---------------- acidi ----------------
    arg = b.argomento_esistente('acidi')

    for i, (ka, pka) in enumerate([(0.00001, 5), (0.0001, 4), (0.001, 3), (0.01, 2), (0.000001, 6),
                                   (0.0000001, 7), (0.0001, 4), (0.001, 3), (0.00001, 5)]):
        q(arg, i, f'Un acido ha Ka = {numero_it(ka)}. Quanto vale il suo pKa?',
          pka, '', [round(14 - pka, 2), ka, round(pka * 2, 2)],
          f'pKa = −log Ka = −log({numero_it(ka)}) = {pka}.',
          ['pKa = −log Ka.', f'Ka = 10⁻{pka}', f'Il pKa è {pka}.'])

    for i, (base, c) in enumerate([('NaOH', 0.01), ('KOH', 0.001), ('NaOH', 0.1), ('LiOH', 0.01),
                                    ('KOH', 0.05), ('NaOH', 0.002), ('NaOH', 0.05), ('NaOH', 0.02)]):
        pOH = round(-__import__('math').log10(c), 2)
        ph = round(14 - pOH, 2)
        q(arg, i, f'Qual è il pH di una soluzione {numero_it(c)} mol/L di {base}, base forte completamente dissociata?',
          ph, '', [pOH, round(14 + pOH, 2), round(ph / 2, 2)],
          f'[OH⁻] = {numero_it(c)} mol/L, pOH = −log({numero_it(c)}) = {numero_it(pOH)}, quindi pH = 14 − {numero_it(pOH)} = {numero_it(ph)}.',
          ['La base forte è dissociata completamente.', f'pOH = {numero_it(pOH)}.', f'pH = 14 − pOH = {numero_it(ph)}.'])

    for i, (ph, valore) in enumerate([(1, 0.1), (2, 0.01), (3, 0.001), (4, 0.0001), (5, 0.00001), (6, 0.000001)]):
        oh = round(10 ** -(14 - ph) * 1, 12)
        q(arg, i, f'Una soluzione ha pH {numero_it(ph)}. Qual è la concentrazione di ioni OH⁻?',
          oh, 'mol/L', [round(10 ** -ph, 12), round(14 - ph, 2), round(oh * 10, 12)],
          f'Il pOH è {14 - ph}, quindi [OH⁻] = 10⁻{14 - ph} = {numero_it(oh)} mol/L.',
          ['pOH = 14 − pH.', f'pOH = {14 - ph}.', f'[OH⁻] = {numero_it(oh)} mol/L.'])

    sali = [
        ('NaCl', 'neutra', ['acida', 'basica', 'non si può dire'], 'Deriva da un acido forte e da una base forte.'),
        ('CH₃COONa', 'basica', ['acida', 'neutra', 'non si può dire'], 'Lo ione acetato è la base coniugata di un acido debole.'),
        ('NH₄Cl', 'acida', ['basica', 'neutra', 'non si può dire'], 'Lo ione ammonio è l\'acido coniugato di una base debole.'),
        ('KNO₃', 'neutra', ['acida', 'basica', 'non si può dire'], 'K⁺ e NO₃⁻ non modificano il pH.'),
        ('Na₂CO₃', 'basica', ['acida', 'neutra', 'non si può dire'], 'Il carbonato è una base piuttosto forte.'),
        ('NaHCO₃', 'basica', ['acida', 'neutra', 'non si può dire'], 'Lo ione bicarbonato è leggermente basico.'),
        ('FeCl₃', 'acida', ['basica', 'neutra', 'non si può dire'], 'Lo ione Fe³⁺ si comporta da acido di Lewis.'),
    ]
    for i, (sale, giusta, sbagliate, nota) in enumerate(sali):
        arg.scelta(
            f'Una soluzione di {sale} in acqua è:',
            [giusta] + sbagliate,
            giusta, nota,
            ['Si guarda da quale acido e da quale base deriva il sale.', 'Gli ioni possono comportarsi da acidi o basi di Brønsted.', f'La soluzione è {giusta}.'],
        )

    # ---------------- organica ----------------
    arg = b.argomento_esistente('organica')

    for i, (formula, ossigeno, moli) in enumerate([('CH₄', 2, 2), ('C₂H₆', 3.5, 1), ('C₃H₈', 5, 2),
                                                    ('C₄H₁₀', 6.5, 0.5), ('C₂H₅OH', 3, 3), ('C₆H₁₂O₆', 6, 0.5)]):
        q(arg, i, f'Quante moli di ossigeno servono per bruciare completamente {numero_it(moli)} mol di {formula}?',
          round(ossigeno * moli, 2), 'mol', [round(ossigeno, 2), round(ossigeno * moli / 2, 2), round(ossigeno * moli * 2, 2)],
          f'La combustione di {formula} consuma {numero_it(ossigeno)} mol di O₂ per mole: {numero_it(moli)} · {numero_it(ossigeno)} = {numero_it(round(ossigeno * moli, 2))} mol.',
          ['Si bilancia la reazione di combustione con O₂.', f'Per una mole di {formula} servono {numero_it(ossigeno)} mol di O₂.', f'Per {numero_it(moli)} mol servono {numero_it(round(ossigeno * moli, 2))} mol.'])

    for i, (formula, mm, moli) in enumerate([('CH₄', 16, 1), ('C₂H₆', 30, 2), ('C₃H₈', 44, 1), ('C₄H₁₀', 58, 0.5),
                                             ('C₂H₅OH', 46, 2), ('C₆H₁₂O₆', 180, 1)]):
        carboni = sum(1 for _ in [0])
        q(arg, i, f'Quanto pesano {numero_it(moli)} mol di {formula}?',
          round(mm * moli, 2), 'g', [round(mm / moli, 2), round(mm * moli * 2, 2), round(mm + moli, 2)],
          f'La massa è moli per massa molare: {numero_it(moli)} · {numero_it(mm)} = {numero_it(round(mm * moli, 2))} g.',
          ['m = n M.', f'{numero_it(moli)} · {numero_it(mm)}.', f'La massa è {numero_it(round(mm * moli, 2))} g.'])

    nomi = [
        ('CH₃−CH₂−OH', 'etanolo', ['metanolo', 'acido etanoico', 'etano'], 'La catena ha due carboni e un gruppo ossidrile.'),
        ('CH₃−COOH', 'acido etanoico', ['etanolo', 'metanale', 'etilene'], 'Il gruppo carbossilico è legato a un metile.'),
        ('CH₃−CH₃', 'etano', ['etene', 'etino', 'metano'], 'Due atomi di carbonio legati da un legame semplice.'),
        ('CH₂=CH₂', 'etene', ['etano', 'etino', 'etilene glicole'], 'Un doppio legame fra due atomi di carbonio.'),
        ('CH≡CH', 'etino', ['etano', 'etene', 'metano'], 'Un triplo legame fra due atomi di carbonio.'),
        ('CH₃−CHO', 'etanale', ['etanolo', 'acetone', 'acido etanoico'], 'Il gruppo aldeidico sta in fondo alla catena.'),
        ('CH₃−CO−CH₃', 'propanone', ['propanale', 'etanolo', 'propano'], 'Il carbonile è fra due metili.'),
        ('C₆H₆', 'benzene', ['esano', 'cicloesano', 'fenolo'], 'È un idrocarburo aromatico.'),
    ]
    for i, (formula, giusta, sbagliate, nota) in enumerate(nomi):
        arg.scelta(
            f'Come si chiama il composto {formula}?',
            [giusta] + sbagliate,
            giusta, nota,
            ['Si individua il gruppo funzionale.', 'Si conta il numero di atomi di carbonio della catena.', f'Il nome è {giusta}.'],
        )

    for i, (formula, carboni, moli) in enumerate([('CH₄', 1, 3), ('C₂H₆', 2, 2), ('C₃H₈', 3, 1), ('C₄H₁₀', 4, 2),
                                                  ('C₆H₁₂O₆', 6, 0.5), ('C₂H₅OH', 2, 4)]):
        q(arg, i, f'Quante moli di atomi di carbonio ci sono in {numero_it(moli)} mol di {formula}?',
          round(carboni * moli, 2), 'mol', [round(carboni + moli, 2), round(moli / carboni, 3), round(carboni * moli * 2, 2)],
          f'Ogni molecola ha {carboni} atomi di carbonio: {numero_it(moli)} · {numero_it(carboni)} = {numero_it(round(carboni * moli, 2))} mol.',
          ['Si conta il numero di carboni nella formula.', f'{numero_it(moli)} · {numero_it(carboni)}.', f'Ci sono {numero_it(round(carboni * moli, 2))} mol di carbonio.'])
