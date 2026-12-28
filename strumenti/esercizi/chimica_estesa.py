"""Altri esercizi di chimica: materia, atomo, legami, moli, gas, soluzioni.

Le banche nate dai moduli storici arrivavano a circa 2000 esercizi in tutto:
questo modulo e il successivo ne aggiungono altri novanta per argomento, con
gli stessi criteri (domande e distrattori calcolati, quinta opzione come nei
gruppi numerici, spiegazione con i passaggi).
"""

from comune import numero_it


# apice scrivibile per le potenze di dieci
APICI = {0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹'}


def apice_esponente(n):
    return ''.join(APICI[int(c)] for c in str(n))


def q(arg, i, domanda, valore, unita, distrattori, spiegazione, passaggi):
    arg.quantita(
        domanda,
        valore,
        unita,
        distrattori,
        spiegazione,
        passaggi,
        'completamento' if i % 3 == 0 else 'scelta',
    )


def aggiungi(b):
    # ---------------- materia e trasformazioni ----------------
    arg = b.argomento_esistente('materia')

    # densità
    for i, (massa, volume) in enumerate([(400, 50), (250, 100), (120, 40), (80, 20), (500, 200),
                                         (36, 12), (190, 50), (64, 16), (900, 300), (75, 25),
                                         (450, 150), (28, 7), (144, 18), (105, 35), (300, 60),
                                         (240, 80), (56, 14), (168, 21), (990, 110), (325, 65),
                                         (1900, 500), (630, 90), (72, 9), (840, 120), (275, 55),
                                         (460, 92), (1500, 250), (88, 11), (975, 125), (320, 40)]):
        d = round(massa / volume, 3)
        q(arg, i, f'Un campione ha massa di {numero_it(massa)} g e volume di {numero_it(volume)} cm³. Qual è la sua densità?',
          d, 'g/cm³', [round(volume / massa, 3), round(d * 2, 3), round(d / 2, 3), round(massa * volume, 3)],
          f'La densità è massa diviso volume: {numero_it(massa)} : {numero_it(volume)} = {numero_it(d)} g/cm³.',
          ['La densità si calcola con d = m/V.', f'{numero_it(massa)} g : {numero_it(volume)} cm³.', f'Il risultato è {numero_it(d)} g/cm³.'])

    # massa dalla densità
    for i, (d, volume) in enumerate([(2.7, 40), (8.9, 25), (1.05, 200), (13.6, 10), (0.92, 500),
                                     (7.8, 60), (2.3, 150), (11.3, 20), (1.6, 75), (0.8, 250),
                                     (4.5, 30), (19.3, 5), (2.7, 90), (8.9, 40), (1.05, 120),
                                     (7.8, 25), (2.3, 80), (0.92, 750), (11.3, 12), (13.6, 25)]):
        massa = round(d * volume, 2)
        q(arg, i, f'Quanto pesa un volume di {numero_it(volume)} cm³ di un materiale con densità {numero_it(d)} g/cm³?',
          massa, 'g', [round(volume / d, 2), round(massa * 2, 2), round(massa / 2, 2), round(d + volume, 2)],
          f'La massa è densità per volume: {numero_it(d)} · {numero_it(volume)} = {numero_it(massa)} g.',
          ['Da d = m/V si ricava m = d · V.', f'{numero_it(d)} · {numero_it(volume)}.', f'La massa è {numero_it(massa)} g.'])

    # volume dalla densità
    for i, (massa, d) in enumerate([(540, 2.7), (178, 8.9), (210, 1.05), (136, 13.6), (460, 0.92),
                                    (390, 7.8), (345, 2.3), (226, 11.3), (120, 1.6), (200, 0.8),
                                    (135, 4.5), (96.5, 19.3), (243, 2.7), (356, 8.9), (252, 1.05),
                                    (195, 7.8), (184, 2.3), (690, 0.92), (113, 11.3), (68, 13.6)]):
        volume = round(massa / d, 2)
        q(arg, i, f'Quale volume occupano {numero_it(massa)} g di una sostanza con densità {numero_it(d)} g/cm³?',
          volume, 'cm³', [round(massa * d, 2), round(volume * 2, 2), round(volume / 2, 2), round(d / massa, 3)],
          f'Il volume è massa diviso densità: {numero_it(massa)} : {numero_it(d)} = {numero_it(volume)} cm³.',
          ['Da d = m/V si ricava V = m/d.', f'{numero_it(massa)} : {numero_it(d)}.', f'Il volume è {numero_it(volume)} cm³.'])

    # conversioni di temperatura
    for i, c in enumerate([-40, -20, 0, 10, 25, 37, 50, 60, 75, 100, 120, 150, 200, 250, 300, -10, 15, 45, 80, 95]):
        q(arg, i, f'A quanti kelvin corrispondono {numero_it(c)} °C?', c + 273.15, 'K',
          [c - 273.15, c + 100, 273.15 - c, c * 2 + 273.15],
          f'Si aggiunge 273,15: {numero_it(c)} + 273,15 = {numero_it(round(c + 273.15, 2))} K.',
          ['T(K) = t(°C) + 273,15.', f'{numero_it(c)} + 273,15.', f'Si ottengono {numero_it(round(c + 273.15, 2))} K.'])

    # percentuale in massa di un componente
    for i, (parte, totale) in enumerate([(12, 80), (25, 200), (7, 35), (18, 90), (45, 150), (9, 60),
                                         (33, 110), (16, 64), (5, 25), (72, 240), (14, 56), (21, 84),
                                         (30, 120), (8, 40), (27, 108)]):
        p = round(parte / totale * 100, 2)
        q(arg, i, f'In {numero_it(totale)} g di miscela ci sono {numero_it(parte)} g di sale. Qual è la percentuale in massa del sale?',
          p, '%', [round(parte / (totale - parte) * 100, 2), round(p * 2, 2), round(p / 2, 2), round(totale / parte * 100, 2)],
          f'La percentuale in massa è parte diviso totale per 100: {numero_it(parte)} : {numero_it(totale)} · 100 = {numero_it(p)}%.',
          ['Il denominatore è la massa totale della miscela.', f'{numero_it(parte)} : {numero_it(totale)} = {numero_it(round(parte / totale, 4))}.', f'Moltiplicando per 100 si ottiene {numero_it(p)}%.'])

    # ---------------- atomo ----------------
    arg = b.argomento_esistente('atomo')

    isotopi = [('carbonio', 6, 12), ('carbonio', 6, 14), ('ossigeno', 8, 16), ('ossigeno', 8, 18),
               ('azoto', 7, 14), ('sodio', 11, 23), ('cloro', 17, 35), ('cloro', 17, 37),
               ('potassio', 19, 39), ('calcio', 20, 40), ('ferro', 26, 56), ('rame', 29, 63),
               ('rame', 29, 65), ('zinco', 30, 65), ('bromo', 35, 79), ('bromo', 35, 81),
               ('argento', 47, 108), ('iodio', 53, 127), ('bario', 56, 137), ('piombo', 82, 207),
               ('alluminio', 13, 27), ('fosforo', 15, 31), ('zolfo', 16, 32), ('magnesio', 12, 24),
               ('silicio', 14, 28), ('fluoro', 9, 19), ('elio', 2, 4), ('litio', 3, 7)]
    for i, (nome, z, a) in enumerate(isotopi):
        q(arg, i, f'Un atomo di {nome} ha numero di massa {a} e numero atomico {z}. Quanti neutroni contiene?',
          a - z, 'neutroni', [a, z, a + z, z - a],
          f'I neutroni sono la differenza fra numero di massa e numero atomico: {a} − {z} = {a - z}.',
          ['Il numero atomico conta i protoni.', 'Il numero di massa conta protoni e neutroni.', f'{a} − {z} = {a - z} neutroni.'])

    ioni = [('Na⁺', 11, 10), ('Cl⁻', 17, 18), ('Mg²⁺', 12, 10), ('O²⁻', 8, 10), ('Ca²⁺', 20, 18),
            ('Al³⁺', 13, 10), ('S²⁻', 16, 18), ('K⁺', 19, 18), ('F⁻', 9, 10), ('Fe²⁺', 26, 24),
            ('Fe³⁺', 26, 23), ('N³⁻', 7, 10), ('Zn²⁺', 30, 28), ('Br⁻', 35, 36), ('Li⁺', 3, 2)]
    for i, (ione, z, elettroni) in enumerate(ioni):
        q(arg, i, f"Quanti elettroni ha lo ione {ione}, che deriva dall'atomo con numero atomico {z}?",
          elettroni, 'elettroni', [z, z + 1, z - 1 if z > 1 else z + 2, elettroni + 2],
          f"Lo ione {ione} ha {elettroni} elettroni: la carica dice quanti se ne sono persi o acquistati rispetto a {z}.",
          ['Un catione perde elettroni, un anione li acquista.', f"Partendo da {z} elettroni dell'atomo neutro.", f"Si arriva a {elettroni} elettroni."])

    # massa atomica media
    for i, (a1, p1, a2, p2) in enumerate([(35, 75, 37, 25), (63, 69, 65, 31), (79, 51, 81, 49),
                                          (10, 20, 11, 80), (6, 98.9, 7, 1.1), (14, 99.6, 15, 0.4),
                                          (16, 99.8, 18, 0.2), (12, 98.9, 13, 1.1), (1, 99.98, 2, 0.02),
                                          (20, 97, 22, 3), (28, 92, 29, 5), (39, 93, 41, 7)]):
        media = round((a1 * p1 + a2 * p2) / 100, 2)
        q(arg, i, f"Un elemento ha due isotopi: uno di massa {numero_it(a1)} presente al {numero_it(p1)}% e uno di massa {numero_it(a2)} al {numero_it(p2)}%. Qual è la massa atomica media?",
          media, 'u', [round((a1 + a2) / 2, 2), a1, a2, round(media * 2, 2)],
          f"La media è pesata sulle abbondanze: ({numero_it(a1)} · {numero_it(p1)} + {numero_it(a2)} · {numero_it(p2)}) : 100 = {numero_it(media)} u.",
          ['Ogni isotopo pesa in proporzione alla sua abbondanza.', f"{numero_it(a1)} · {numero_it(p1)} + {numero_it(a2)} · {numero_it(p2)} = {numero_it(round(a1 * p1 + a2 * p2, 2))}.", f"Dividendo per 100 si ottiene {numero_it(media)} u."])

    # moli da un numero di particelle
    for i, (molte, esponente, moli) in enumerate([(1.204, 24, 2), (6.022, 23, 1), (3.011, 23, 0.5),
                                                  (1.8066, 24, 3), (2.4088, 23, 0.4), (1.2044, 22, 0.02),
                                                  (6.022, 24, 10), (3.011, 24, 5), (1.2044, 23, 0.2),
                                                  (9.033, 23, 1.5), (4.8176, 24, 8), (6.022, 22, 0.1)]):
        arg.quantita(
            f'Quante moli sono {numero_it(molte)} · 10{apice_esponente(esponente)} molecole?',
            moli, 'mol',
            [round(moli * 2, 3), round(moli / 2, 3), round(molte, 3), round(moli * 10, 3)],
            f'Si divide per il numero di Avogadro (6,022 · 10²³): il risultato è {numero_it(moli)} mol.',
            ['Una mole contiene 6,022 · 10²³ molecole.', f'{numero_it(molte)} · 10{apice_esponente(esponente)} : 6,022 · 10²³.', f'Si ottengono {numero_it(moli)} mol.'],
            'completamento' if i % 3 == 0 else 'scelta',
        )

    # protoni ed elettroni in ioni
    for i, (simbolo, z, carica) in enumerate([('Ca²⁺', 20, 2), ('Al³⁺', 13, 3), ('S²⁻', 16, -2),
                                              ('Mg²⁺', 12, 2), ('Cl⁻', 17, -1), ('K⁺', 19, 1),
                                              ('O²⁻', 8, -2), ('Fe³⁺', 26, 3), ('Na⁺', 11, 1),
                                              ('N³⁻', 7, -3), ('Zn²⁺', 30, 2), ('Br⁻', 35, -1)]):
        q(arg, i, f'Quanti protoni ha lo ione {simbolo}?', z, 'protoni', [z + carica, z - carica, z + 4, z - 4],
          f'La carica cambia gli elettroni, non i protoni: {simbolo} ha {z} protoni.',
          ['Il numero atomico non cambia quando si forma uno ione.', f'Z = {z}.', f'Lo ione ha {z} protoni.'])

    # ---------------- legami ----------------
    arg = b.argomento_esistente('legami')

    composti = [('H₂O', 18), ('CO₂', 44), ('NaCl', 58.5), ('NH₃', 17), ('CH₄', 16), ('H₂SO₄', 98),
                ('CaCO₃', 100), ('KOH', 56), ('C₆H₁₂O₆', 180), ('Fe₂O₃', 160), ('Al₂O₃', 102),
                ('CuSO₄', 160), ('MgO', 40), ('HCl', 36.5), ('HNO₃', 63), ('KNO₃', 101),
                ('Ca(OH)₂', 74), ('Na₂CO₃', 106), ('SO₂', 64), ('P₂O₅', 142)]
    for i, (formula, mm) in enumerate(composti):
        q(arg, i, f'Qual è la massa molare di {formula}?', mm, 'g/mol',
          [round(mm / 2, 2), round(mm * 2, 2), round(mm + 10, 2), round(mm / 10, 2)],
          f'Sommando le masse atomiche degli elementi di {formula} si ottiene {numero_it(mm)} g/mol.',
          ['Si moltiplica la massa atomica di ogni elemento per il suo indice.', f'La somma per {formula} è {numero_it(mm)}.', f'La massa molare è {numero_it(mm)} g/mol.'])

    # tipo di legame dall'elettronegatività
    legami = [('Na', 0.9, 'Cl', 3.0), ('H', 2.1, 'Cl', 3.0), ('C', 2.5, 'H', 2.1), ('O', 3.5, 'H', 2.1),
              ('K', 0.8, 'F', 4.0), ('C', 2.5, 'O', 3.5), ('N', 3.0, 'H', 2.1), ('Mg', 1.2, 'O', 3.5),
              ('Cl', 3.0, 'Cl', 3.0), ('Ca', 1.0, 'Cl', 3.0), ('S', 2.5, 'H', 2.1), ('Li', 1.0, 'F', 4.0)]
    for i, (a, ea, c, ec) in enumerate(legami):
        differenza = round(abs(ea - ec), 1)
        tipo = 'ionico' if differenza >= 1.7 else ('covalente polare' if differenza > 0.4 else 'covalente puro')
        arg.scelta(
            f'Che tipo di legame si forma fra {a} e {c}, con elettronegatività {numero_it(ea)} e {numero_it(ec)}?',
            [tipo] + [t for t in ('ionico', 'covalente polare', 'covalente puro', 'metallico') if t != tipo],
            tipo,
            f'La differenza di elettronegatività è {numero_it(differenza)}: sopra 1,7 il legame è ionico, fra 0,4 e 1,7 è covalente polare, sotto è covalente puro.',
            ['Si calcola la differenza di elettronegatività.', f'|{numero_it(ea)} − {numero_it(ec)}| = {numero_it(differenza)}.', f'Il legame è {tipo}.'],
        )

    # grammi di elemento in un composto
    for i, (formula, mm, massa, quota, elemento) in enumerate([('H₂O', 18, 90, 2 / 18, "l'idrogeno"), ('CO₂', 44, 88, 12 / 44, 'il carbonio'),
                                                     ('H₂SO₄', 98, 196, 2 / 98, "l'idrogeno"), ('CaCO₃', 100, 200, 40 / 100, 'il calcio'),
                                                     ('CH₄', 16, 64, 4 / 16, "l'idrogeno"), ('NH₃', 17, 34, 3 / 17, "l'idrogeno"),
                                                     ('C₆H₁₂O₆', 180, 90, 72 / 180, 'il carbonio'), ('Fe₂O₃', 160, 320, 112 / 160, 'il ferro'),
                                                     ('CuSO₄', 160, 80, 64 / 160, 'il rame'), ('MgO', 40, 120, 24 / 40, 'il magnesio')]):
        grammi = round(massa * quota, 2)
        q(arg, i, f'Quanti grammi di {elemento.removeprefix("l'").removeprefix("il ")} si trovano in {numero_it(massa)} g di {formula} (massa molare {numero_it(mm)} g/mol)?',
          grammi, 'g', [round(massa - grammi, 2), round(grammi / 2, 2), round(grammi * 2, 2), round(massa / mm, 2)],
          f'La frazione in massa dell\'elemento è {numero_it(round(quota, 3))}: {numero_it(massa)} · {numero_it(round(quota, 3))} = {numero_it(grammi)} g.',
          ['Si rapporta la massa dell\'elemento alla massa molare del composto.', f'La frazione vale {numero_it(round(quota, 3))}.', f'In {numero_it(massa)} g ci sono {numero_it(grammi)} g dell\'elemento.'])

    # legami in una molecola
    molecole = [('H₂O', 2), ('CO₂', 4), ('CH₄', 4), ('NH₃', 3), ('O₂', 2), ('N₂', 3), ('H₂', 1),
                ('HCl', 1), ('H₂S', 2), ('SO₂', 4), ('C₂H₆', 7), ('C₂H₄', 6)]
    for i, (formula, legami_n) in enumerate(molecole):
        q(arg, i, f'Quanti legami covalenti ci sono in una molecola di {formula}?', legami_n, 'legami',
          [legami_n + 1, legami_n - 1 if legami_n > 1 else 2, legami_n * 2, legami_n + 3],
          f'In {formula} ogni atomo mette in comune gli elettroni necessari: si contano {legami_n} legami.',
          ['Si contano le coppie di elettroni condivise.', f'La struttura di {formula} ne prevede {legami_n}.', f'I legami sono {legami_n}.'])

    # ---------------- moli e reazioni ----------------
    arg = b.argomento_esistente('moli')

    sostanze = [('acqua', 18), ('anidride carbonica', 44), ('cloruro di sodio', 58.5), ('ammoniaca', 17),
                ('metano', 16), ('glucosio', 180), ('acido solforico', 98), ('idrossido di sodio', 40),
                ('calcare', 100), ('ossido di ferro(III)', 160)]

    for i, (nome, mm) in enumerate([(n, m) for n, m in sostanze for _ in range(4)]):
        massa = round(mm * (i % 5 + 1) / 2, 2)
        moli = round(massa / mm, 3)
        q(arg, i, f'Quante moli ci sono in {numero_it(massa)} g di {nome} (massa molare {numero_it(mm)} g/mol)?',
          moli, 'mol', [round(mm / massa, 3), round(massa * mm, 3), round(moli * 2, 3), round(moli / 2, 3)],
          f'Si divide la massa per la massa molare: {numero_it(massa)} : {numero_it(mm)} = {numero_it(moli)} mol.',
          ['n = m / M.', f'{numero_it(massa)} : {numero_it(mm)}.', f'Si ottengono {numero_it(moli)} mol.'])

    for i, (nome, mm) in enumerate([(n, m) for n, m in sostanze for _ in range(4)]):
        moli = round(0.25 + i * 0.25, 2)
        massa = round(moli * mm, 2)
        q(arg, i, f'Quanti grammi pesano {numero_it(moli)} mol di {nome} (massa molare {numero_it(mm)} g/mol)?',
          massa, 'g', [round(moli / mm, 3), round(massa * 2, 2), round(massa / 2, 2), round(mm / moli, 2)],
          f'La massa è moli per massa molare: {numero_it(moli)} · {numero_it(mm)} = {numero_it(massa)} g.',
          ['m = n · M.', f'{numero_it(moli)} · {numero_it(mm)}.', f'La massa è {numero_it(massa)} g.'])

    # moli di atomi in un composto
    for i, (formula, mm, atomi_per_molecola, elemento) in enumerate([('H₂O', 18, 3, 'atomi'), ('CO₂', 44, 3, 'atomi'),
                                                                     ('NH₃', 17, 4, 'atomi'), ('CH₄', 16, 5, 'atomi'),
                                                                     ('H₂SO₄', 98, 7, 'atomi'), ('C₆H₁₂O₆', 180, 24, 'atomi'),
                                                                     ('CaCO₃', 100, 5, 'atomi'), ('Al₂O₃', 102, 5, 'atomi')]):
        q(arg, i, f'Quante moli di atomi in tutto contengono 2 mol di {formula}?',
          2 * atomi_per_molecola, 'mol',
          [atomi_per_molecola, 2 + atomi_per_molecola, 2 * atomi_per_molecola * 2, atomi_per_molecola / 2],
          f'Ogni molecola di {formula} ha {atomi_per_molecola} atomi, quindi 2 mol ne contengono {2 * atomi_per_molecola} mol.',
          [f'Una molecola di {formula} ha {atomi_per_molecola} atomi.', f'2 mol per {atomi_per_molecola} atomi.', f'Si ottengono {2 * atomi_per_molecola} mol di atomi.'])

    # reagente limitante
    for i, (n_a, n_b) in enumerate([(3, 2), (5, 3), (4, 1), (6, 4), (2, 5), (7, 3), (8, 2), (9, 6),
                                    (10, 4), (12, 5), (15, 7), (20, 9)]):
        q(arg, i, f'Nella reazione A + 2B → C si fanno reagire {numero_it(n_a)} mol di A e {numero_it(n_b)} mol di B. Quante moli di C si formano al massimo?',
          min(n_a, n_b / 2), 'mol', [n_a, n_b, n_a + n_b, round(min(n_a, n_b / 2) * 2, 2)],
          f'Ogni mole di C consuma 2 mol di B: con {numero_it(n_b)} mol di B se ne possono formare {numero_it(n_b / 2)}, e A non è il limite se ne bastano {numero_it(n_a)}. Il massimo è {numero_it(min(n_a, n_b / 2))} mol.',
          ['Si confronta il rapporto fra moli disponibili e coefficienti.', f'B può dare al massimo {numero_it(n_b / 2)} mol di C.', f'Il limite dà {numero_it(min(n_a, n_b / 2))} mol.'])

    # volume a condizioni standard
    for i, n in enumerate([0.5, 1, 2, 0.25, 3, 1.5, 0.75, 4, 0.1, 5, 0.2, 6]):
        q(arg, i, f'Che volume occupano {numero_it(n)} mol di gas a condizioni standard (22,4 L/mol)?',
          round(n * 22.4, 1), 'L', [round(n / 22.4, 3), round(n * 11.2, 1), round(n * 44.8, 1), round(n * 22.4 * 2, 1)],
          f'Una mole di gas occupa 22,4 L a condizioni standard: {numero_it(n)} · 22,4 = {numero_it(round(n * 22.4, 1))} L.',
          ['A STP il volume molare è 22,4 L/mol.', f'{numero_it(n)} · 22,4.', f'Il volume è {numero_it(round(n * 22.4, 1))} L.'])

    # ---------------- gas ----------------
    arg = b.argomento_esistente('gas')

    for i, (p1, v1, p2) in enumerate([(2, 3, 1), (1, 4, 2), (3, 2, 6), (4, 3, 2), (1.5, 4, 3),
                                      (2.5, 6, 5), (4, 2, 8), (5, 3, 1), (6, 2, 4), (1, 10, 5),
                                      (2, 8, 4), (3, 6, 9), (4, 5, 2), (8, 2, 4), (1, 6, 3),
                                      (5, 4, 2), (2, 9, 3), (7, 2, 1), (3, 8, 4), (6, 5, 2)]):
        q(arg, i, f'Un gas occupa {numero_it(v1)} L a {numero_it(p1)} atm. A temperatura costante, che volume occupa a {numero_it(p2)} atm?',
          round(p1 * v1 / p2, 2), 'L', [round(p1 * v1 * p2, 2), round(v1 / p2, 2), round(p2 * v1 / p1, 2), round(v1 + p1, 2)],
          f'Con Boyle P₁V₁ = P₂V₂: V₂ = {numero_it(p1)} · {numero_it(v1)} : {numero_it(p2)} = {numero_it(round(p1 * v1 / p2, 2))} L.',
          ['La temperatura resta la stessa: P₁V₁ = P₂V₂.', f'{numero_it(p1)} · {numero_it(v1)} = {numero_it(round(p1 * v1, 2))}.', f'Dividendo per {numero_it(p2)} si ottiene {numero_it(round(p1 * v1 / p2, 2))} L.'])

    for i, (v1, t1, t2) in enumerate([(2, 300, 450), (1, 273, 546), (3, 200, 400), (4, 250, 500),
                                      (5, 300, 600), (2, 350, 700), (1.5, 300, 200), (6, 400, 200),
                                      (2, 250, 300), (3, 350, 700), (8, 300, 450), (4, 350, 250)]):
        q(arg, i, f'Un gas occupa {numero_it(v1)} L a {numero_it(t1)} K. A pressione costante, che volume occupa a {numero_it(t2)} K?',
          round(v1 * t2 / t1, 2), 'L', [round(v1 * t1 / t2, 2), round(v1 + t2 - t1, 2), round(v1 * t2 / t1 * 2, 2), round(t2 / v1, 2)],
          f'Con la legge di Charles V₁/T₁ = V₂/T₂: V₂ = {numero_it(v1)} · {numero_it(t2)} : {numero_it(t1)} = {numero_it(round(v1 * t2 / t1, 2))} L.',
          ['A pressione costante il volume è proporzionale alla temperatura assoluta.', f'{numero_it(v1)} · {numero_it(t2)} : {numero_it(t1)}.', f'Il volume è {numero_it(round(v1 * t2 / t1, 2))} L.'])

    for i, (p1, t1, t2) in enumerate([(2, 300, 450), (1, 273, 546), (3, 200, 300), (4, 250, 500),
                                      (1.5, 300, 400), (2, 350, 700), (5, 300, 600), (6, 400, 200),
                                      (2, 300, 150), (3, 250, 750), (8, 300, 450), (1, 350, 700)]):
        q(arg, i, f'Un gas ha una pressione di {numero_it(p1)} atm a {numero_it(t1)} K. A volume costante, che pressione ha a {numero_it(t2)} K?',
          round(p1 * t2 / t1, 2), 'atm', [round(p1 * t1 / t2, 2), round(p1 + t2 - t1, 2), round(p1 * t2 / t1 * 2, 2), round(t2 / p1, 2)],
          f'A volume costante la pressione è proporzionale alla temperatura: P₂ = {numero_it(p1)} · {numero_it(t2)} : {numero_it(t1)} = {numero_it(round(p1 * t2 / t1, 2))} atm.',
          ['Si usa P₁/T₁ = P₂/T₂.', f'{numero_it(p1)} · {numero_it(t2)} : {numero_it(t1)}.', f'La pressione è {numero_it(round(p1 * t2 / t1, 2))} atm.'])

    for i, (n, t, v) in enumerate([(1, 273, 22.4), (2, 273, 22.4), (1, 546, 22.4), (2, 546, 22.4),
                                   (0.5, 273, 11.2), (1, 300, 24.6), (2, 300, 24.6), (3, 273, 22.4),
                                   (1, 373, 30.6), (2, 373, 30.6), (0.5, 300, 12.3), (4, 273, 22.4)]):
        pressione = round(n * 0.0821 * t / v, 2)
        q(arg, i, f'Quante atmosfere esercitano {numero_it(n)} mol di gas in {numero_it(v)} L a {numero_it(t)} K? (R = 0,0821)',
          pressione, 'atm', [round(n * t / v, 2), round(n * 0.0821 * t, 2), round(v / (n * 0.0821 * t), 2), round(pressione * 2, 2)],
          f'Dalla PV = nRT si ricava P = nRT/V = {numero_it(n)} · 0,0821 · {numero_it(t)} : {numero_it(v)} = {numero_it(pressione)} atm.',
          ['PV = nRT, con P in atmosfere e V in litri.', f'nRT = {numero_it(round(n * 0.0821 * t, 2))}.', f'Dividendo per {numero_it(v)} L si ottiene {numero_it(pressione)} atm.'])

    for i, (mm, t, p) in enumerate([(32, 273, 1), (28, 273, 1), (44, 273, 1), (16, 273, 1), (2, 273, 1),
                                    (64, 273, 1), (30, 273, 1), (46, 273, 1), (32, 300, 1), (28, 300, 1)]):
        densita = round(mm / 22.4, 3)
        q(arg, i, f'Qual è la densità di un gas con massa molare {numero_it(mm)} g/mol a condizioni standard?',
          densita, 'g/L', [round(mm / 11.2, 3), round(mm / 44.8, 3), round(22.4 / mm, 3), round(densita * 2, 3)],
          f'A condizioni standard una mole occupa 22,4 L: d = {numero_it(mm)} : 22,4 = {numero_it(densita)} g/L.',
          ['La densità è massa molare diviso volume molare.', f'{numero_it(mm)} : 22,4.', f'Si ottiene {numero_it(densita)} g/L.'])

    # ---------------- soluzioni ----------------
    arg = b.argomento_esistente('soluzioni')

    for i, (n, v) in enumerate([(0.5, 2), (1, 1), (0.25, 0.5), (2, 4), (0.1, 0.2), (3, 1.5),
                                (0.5, 0.25), (4, 2), (0.75, 1.5), (1.5, 3), (0.2, 0.1), (2.5, 5),
                                (0.4, 0.8), (6, 3), (0.05, 0.1)]):
        q(arg, i, f'In {numero_it(v)} L di soluzione ci sono {numero_it(n)} mol di soluto. Qual è la molarità?',
          round(n / v, 3), 'mol/L', [round(v / n, 3), round(n * v, 3), round(n / v * 2, 3), round(n / v / 2, 3)],
          f'La molarità è moli diviso litri: {numero_it(n)} : {numero_it(v)} = {numero_it(round(n / v, 3))} mol/L.',
          ['M = n / V, con V in litri.', f'{numero_it(n)} : {numero_it(v)}.', f'La molarità è {numero_it(round(n / v, 3))} mol/L.'])

    for i, (m, v) in enumerate([(0.5, 2), (1, 0.5), (0.2, 0.1), (2, 1), (0.25, 0.25), (3, 2),
                                (0.1, 0.5), (1.5, 3), (0.75, 1.5), (4, 2), (0.4, 0.2), (2.5, 1)]):
        q(arg, i, f'Quante moli di soluto ci sono in {numero_it(v)} L di una soluzione {numero_it(m)} mol/L?',
          round(m * v, 3), 'mol', [round(v / m, 3), round(m + v, 3), round(m * v * 2, 3), round(m / v, 3)],
          f'Le moli sono molarità per volume: {numero_it(m)} · {numero_it(v)} = {numero_it(round(m * v, 3))} mol.',
          ['n = M · V.', f'{numero_it(m)} · {numero_it(v)}.', f'Si ottengono {numero_it(round(m * v, 3))} mol.'])

    for i, (m1, v1, v2) in enumerate([(2, 0.5, 1), (1, 0.25, 0.5), (4, 0.5, 2), (3, 0.2, 0.6),
                                      (2.5, 0.4, 1), (6, 0.5, 3), (1.5, 0.2, 0.6), (5, 0.1, 0.5),
                                      (8, 0.25, 1), (2, 0.1, 0.4), (9, 0.5, 1.5), (4, 0.25, 2)]):
        q(arg, i, f'Si diluiscono {numero_it(v1)} L di soluzione {numero_it(m1)} mol/L fino a {numero_it(v2)} L. Qual è la molarità finale?',
          round(m1 * v1 / v2, 3), 'mol/L', [round(m1 * v2 / v1, 3), round(m1, 3), round(m1 * v1 / v2 * 2, 3), round(m1 * v1 / v2 / 2, 3)],
          f'Le moli restano {numero_it(round(m1 * v1, 3))}: la nuova molarità è {numero_it(round(m1 * v1, 3))} : {numero_it(v2)} = {numero_it(round(m1 * v1 / v2, 3))} mol/L.',
          ['Nella diluizione M₁V₁ = M₂V₂.', f'Moli = {numero_it(round(m1 * v1, 3))}.', f'M₂ = {numero_it(round(m1 * v1 / v2, 3))} mol/L.'])

    for i, (soluto, soluzione) in enumerate([(8, 40), (15, 60), (25, 100), (12, 48), (30, 200),
                                            (5, 20), (18, 90), (40, 160), (7, 35), (22, 88),
                                            (35, 140), (9, 45), (50, 250), (16, 64), (24, 96)]):
        q(arg, i, f'{numero_it(soluto)} g di soluto sono disciolti in {numero_it(soluzione)} g di soluzione. Qual è la percentuale in massa?',
          round(soluto / soluzione * 100, 2), '%', [round(soluto / (soluzione - soluto) * 100, 2), round(soluto / soluzione * 100 * 2, 2), round(soluzione / soluto * 100, 2), round(soluto / soluzione * 10, 2)],
          f'La percentuale è {numero_it(soluto)} : {numero_it(soluzione)} · 100 = {numero_it(round(soluto / soluzione * 100, 2))}%.',
          ['Il denominatore è la massa della soluzione.', f'{numero_it(soluto)} : {numero_it(soluzione)} = {numero_it(round(soluto / soluzione, 3))}.', f'La percentuale è {numero_it(round(soluto / soluzione * 100, 2))}%.'])

    for i, (mg, litri) in enumerate([(4, 2), (10, 5), (6, 3), (25, 5), (8, 4), (15, 3), (12, 6),
                                    (30, 10), (5, 1), (45, 15), (18, 9), (60, 20), (7, 7), (9, 3), (24, 8)]):
        q(arg, i, f'In {numero_it(litri)} L di acqua ci sono {numero_it(mg)} mg di una sostanza. Quanti ppm sono?',
          round(mg / litri, 2), 'ppm', [round(litri / mg, 2), round(mg * litri, 2), round(mg / litri * 10, 2), round(mg / litri / 2, 2)],
          f'In acqua 1 ppm corrisponde a 1 mg/L: {numero_it(mg)} : {numero_it(litri)} = {numero_it(round(mg / litri, 2))} ppm.',
          ['1 ppm in acqua equivale a 1 mg per litro.', f'{numero_it(mg)} mg : {numero_it(litri)} L.', f'La concentrazione è {numero_it(round(mg / litri, 2))} ppm.'])
