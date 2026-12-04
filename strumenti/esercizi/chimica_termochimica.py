"""Termochimica: circa 176 esercizi (13 a scelta + 7 a completamento per generatore)."""

from comune import numero_it


CALORI_SPECIFICI = [
    ('acqua', 4180), ('alluminio', 900), ('ferro', 450), ('rame', 390),
    ('vetro', 840), ('ghiaccio', 2090), ('piombo', 130), ('argento', 235),
    ('etanolo', 2400), ('olio d\'oliva', 2000),
]

CALORI_LATENTI = [
    ('fusione del ghiaccio', 334, 'J/g'), ('vaporizzazione dell\'acqua', 2260, 'J/g'),
    ('fusione del piombo', 23, 'J/g'), ('fusione dell\'alluminio', 397, 'J/g'),
    ('fusione del rame', 205, 'J/g'), ('fusione del ferro', 247, 'J/g'),
]

ENTALPIE_FORMAZIONE = {
    'CH₄': -74.8, 'CO₂': -393.5, 'H₂O(l)': -285.8, 'C₂H₅OH': -277.6,
    'CaCO₃': -1206.9, 'CaO': -635.1, 'NH₃': -46.1, 'HCl': -92.3,
    'NO': 90.3, 'SO₂': -296.8, 'SO₃': -395.7, 'H₂O(g)': -241.8,
}

REAZIONI_ENTALPIA = [
    ('CH₄ + 2 O₂ → CO₂ + 2 H₂O(l)', {'CO₂': 1, 'H₂O(l)': 2}, {'CH₄': 1}),
    ('C₂H₅OH + 3 O₂ → 2 CO₂ + 3 H₂O(l)', {'CO₂': 2, 'H₂O(l)': 3}, {'C₂H₅OH': 1}),
    ('CaCO₃ → CaO + CO₂', {'CaO': 1, 'CO₂': 1}, {'CaCO₃': 1}),
    ('N₂ + 3 H₂ → 2 NH₃', {'NH₃': 2}, {}),
    ('2 H₂ + O₂ → 2 H₂O(l)', {'H₂O(l)': 2}, {}),
    ('C + O₂ → CO₂', {'CO₂': 1}, {}),
    ('H₂ + Cl₂ → 2 HCl', {'HCl': 2}, {}),
    ('2 NO → N₂ + O₂', {}, {'NO': 2}),
    ('SO₂ + ½ O₂ → SO₃', {'SO₃': 1}, {'SO₂': 1}),
    ('2 SO₂ + O₂ → 2 SO₃', {'SO₃': 2}, {'SO₂': 2}),
    ('CH₄ + 2 O₂ → CO₂ + 2 H₂O(g)', {'CO₂': 1, 'H₂O(g)': 2}, {'CH₄': 1}),
    ('2 NH₃ → N₂ + 3 H₂', {}, {'NH₃': 2}),
]


def aggiungi(b):
    arg = b.argomento(
        'termochimica',
        'Termochimica',
        'Triennio',
        'Calore specifico, calore latente, entalpia di reazione, legge di Hess, esotermico ed endotermico.',
    )

    def forma(i):
        return 'completamento' if i % 3 == 0 else 'scelta'

    # 1. tempo per portare l'acqua a ebollizione
    combinazioni = [(0.5, 10), (1, 10), (1, 20), (2, 20), (0.25, 40), (0.75, 10),
                    (1.5, 30), (3, 10), (0.2, 50), (2.5, 20), (0.1, 80), (4, 10),
                    (5, 20), (0.5, 60), (1.2, 25), (0.8, 15)]
    scaldatori = [(potenza, massa, t1) for potenza in (800, 1000, 1500, 2000, 2400)
                  for massa in (0.25, 0.5, 1) for t1 in (15, 20)]
    for i, (potenza, massa, t1) in enumerate(b.campione(scaldatori, 10)):
        secondi = round(massa * 4180 * (100 - t1) / potenza, 1)
        arg.quantita(
            f"Un bollitore elettrico da {numero_it(potenza)} W scalda {numero_it(massa)} kg d'acqua da {numero_it(t1)} °C fino all'ebollizione, senza dispersioni. Quanto tempo impiega? (calore specifico 4180 J/(kg·°C))",
            secondi, 's',
            [round(massa * 4180 * (100 - t1), 0), round(secondi / 60, 2), round(massa * (100 - t1) / potenza, 4), round(secondi * 2, 1)],
            f"Servono Q = m c ΔT = {numero_it(massa)} · 4180 · {numero_it(100 - t1)} = {numero_it(round(massa * 4180 * (100 - t1), 0))} J; con P = Q/t il tempo è {numero_it(round(massa * 4180 * (100 - t1), 0))} : {numero_it(potenza)} = {numero_it(secondi)} s.",
            ['Prima si calcola il calore con Q = m c ΔT, poi il tempo con t = Q/P.', f"Q = {numero_it(massa)} · 4180 · {numero_it(100 - t1)} = {numero_it(round(massa * 4180 * (100 - t1), 0))} J.", f"t = {numero_it(round(massa * 4180 * (100 - t1), 0))} : {numero_it(potenza)} = {numero_it(secondi)} s."],
            forma(i),
        )
    # 2. ghiaccio fuso da una potenza nota
    fonderie = [(potenza, minuti) for potenza in (200, 500, 1000, 2000) for minuti in (2, 5, 10, 30)]
    for i, (potenza, minuti) in enumerate(b.campione(fonderie, 6)):
        secondi = minuti * 60
        ghiaccio = round(potenza * secondi / 334, 1)
        arg.quantita(
            f"Un fornello fornisce {numero_it(potenza)} W a un blocco di ghiaccio a 0 °C. Quanti grammi di ghiaccio fondono in {numero_it(minuti)} minuti? (calore latente di fusione 334 J/g)",
            ghiaccio, 'g',
            [round(potenza * secondi, 0), round(potenza * minuti / 334, 2), round(ghiaccio / 60, 2), round(ghiaccio * 2, 1)],
            f"L'energia fornita è Q = P · t = {numero_it(potenza)} · {numero_it(secondi)} = {numero_it(round(potenza * secondi, 0))} J; ogni grammo ne richiede 334, quindi fondono {numero_it(round(potenza * secondi, 0))} : 334 = {numero_it(ghiaccio)} g.",
            ['Durante la fusione la temperatura non cambia: Q = m · L.', f"Q = {numero_it(potenza)} · {numero_it(secondi)} = {numero_it(round(potenza * secondi, 0))} J.", f"m = {numero_it(round(potenza * secondi, 0))} : 334 = {numero_it(ghiaccio)} g."],
            forma(i),
        )
    # 3. legge di Hess
    passaggi = [
        ([-393.5, -285.8], 2, 'C + O₂ → CO₂ e H₂ + ½ O₂ → H₂O'),
        ([-890.3, 44.0], 1, 'CH₄ + 2 O₂ → CO₂ + 2 H₂O e CO₂ → C + O₂'),
        ([-571.6, 285.8], 2, '2 H₂ + O₂ → 2 H₂O e H₂O → H₂ + ½ O₂'),
        ([-184.6, 92.3], 2, 'H₂ + Cl₂ → 2 HCl e HCl → ½ H₂ + ½ Cl₂'),
        ([-393.5, 283.0], 1, 'C + O₂ → CO₂ e CO + ½ O₂ → CO₂'),
        ([-802.3, 393.5], 1, 'CH₄ + 2 O₂ → CO₂ + 2 H₂O e CO₂ → C + O₂'),
    ]
    for i, (entalpie, fattore, descrizione) in enumerate(b.campione(passaggi, 6)):
        risposta = round(sum(entalpie) * fattore, 1)
        arg.quantita(
            f'Due reazioni hanno ΔH = {numero_it(entalpie[0])} kJ e ΔH = {numero_it(entalpie[1])} kJ. Sommandole (moltiplicando per {numero_it(fattore)} i coefficienti della seconda), quanto vale il ΔH totale?',
            risposta, 'kJ',
            [round(risposta / 2, 1), round(-risposta, 1), round(entalpie[0] - entalpie[1], 1), round(risposta * 2, 1)],
            f'Per la legge di Hess i ΔH si sommano: ({numero_it(entalpie[0])} + {numero_it(entalpie[1])}) · {numero_it(fattore)} = {numero_it(risposta)} kJ.',
            ['La legge di Hess somma le entalpie dei passaggi.', f'({numero_it(entalpie[0])} + {numero_it(entalpie[1])}) · {numero_it(fattore)}.', f'ΔH = {numero_it(risposta)} kJ.'],
            forma(i),
        )

    # 4. entalpia di reazione dalle entalpie di formazione
    for i, (reazione, prodotti, reagenti) in enumerate(REAZIONI_ENTALPIA):
        dh = round(sum(ENTALPIE_FORMAZIONE[s] * n for s, n in prodotti.items())
                   - sum(ENTALPIE_FORMAZIONE[s] * n for s, n in reagenti.items()), 1)
        descrizione = ' + '.join(f'{n}·({numero_it(ENTALPIE_FORMAZIONE[s])})' for s, n in prodotti.items()) or '0'
        arg.quantita(
            f'Calcola il ΔH della reazione {reazione} usando le entalpie di formazione: '
            + ', '.join(f'{s} {numero_it(v)} kJ/mol' for s, v in ENTALPIE_FORMAZIONE.items() if s in prodotti or s in reagenti)
            + '.',
            dh, 'kJ',
            [round(dh / 2, 1), round(-dh, 1), round(dh * 2, 1), round(dh + 100, 1)],
            f'ΔH = Σ ΔHf(prodotti) − Σ ΔHf(reagenti) = {numero_it(dh)} kJ.',
            ['ΔH di reazione = somma delle entalpie di formazione dei prodotti meno quella dei reagenti.', f'ΔH = {numero_it(dh)} kJ.', 'Le entalpie di formazione degli elementi puri sono zero.'],
            forma(i),
        )

    # 5. calore specifico da Q, m e ΔT
    for i, (materiale, c) in enumerate(b.campione(CALORI_SPECIFICI, 12)):
        massa, dt = combinazioni[(i + 3) % len(combinazioni)]
        calore = round(massa * c * dt, 0)
        arg.quantita(
            f'Per scaldare {numero_it(massa)} kg di {materiale} di {numero_it(dt)} °C servono {numero_it(calore)} J. Quanto vale il suo calore specifico?',
            c, 'J/(kg·°C)',
            [round(c / 2, 0), round(c * 2, 0), round(calore / dt, 0), round(calore / massa, 0)],
            f'Da Q = m c ΔT ricavo c = Q/(m·ΔT) = {numero_it(calore)} : ({numero_it(massa)} · {numero_it(dt)}) = {numero_it(c)} J/(kg·°C).',
            ['c = Q / (m · ΔT).', f'c = {numero_it(calore)} : ({numero_it(massa)} · {numero_it(dt)}).', f'c = {numero_it(c)} J/(kg·°C).'],
            forma(i),
        )

    # 6. temperatura di equilibrio fra un metallo caldo e l'acqua
    solidi = ('alluminio', 'ferro', 'rame', 'vetro', 'piombo', 'argento')
    metalli = [(nome, c) for nome, c in CALORI_SPECIFICI if nome in solidi]
    casi = [(nome, c, massa, t1) for nome, c in metalli for massa in (0.2, 0.5, 1) for t1 in (80, 120)]
    for i, (nome, c, massa, t1) in enumerate(b.campione(casi, 12)):
        teq = round((massa * c * t1 + 4180 * 20) / (massa * c + 4180), 2)
        arg.quantita(
            f"Un blocco di {nome} da {numero_it(massa)} kg (calore specifico {numero_it(c)} J/(kg·°C)) a {numero_it(t1)} °C viene immerso in 1 kg d'acqua a 20 °C. Qual è la temperatura finale, senza dispersioni?",
            teq, '°C',
            [round((t1 + 20) / 2, 2), round(t1, 2), round(20 + (t1 - 20) / 2, 2), round(teq + 5, 2)],
            f"Il calore ceduto dal metallo scalda l'acqua: {numero_it(massa)} · {numero_it(c)} · ({numero_it(t1)} − T) = 4180 · (T − 20), da cui T = ({numero_it(massa)} · {numero_it(c)} · {numero_it(t1)} + 4180 · 20) : ({numero_it(massa)} · {numero_it(c)} + 4180) = {numero_it(teq)} °C.",
            ['Q ceduto = Q assorbito: m₁c₁(T₁ − T) = m₂c₂(T − T₂).', f"Q del metallo: {numero_it(massa)} · {numero_it(c)} · ({numero_it(t1)} − T).", f"Q dell'acqua: 4180 · (T − 20); risolvendo, T = {numero_it(teq)} °C."],
            forma(i),
        )
    # 7. combustibile necessario per scaldare l'acqua
    combustibili = [("metano", 50), ("propano", 46), ("benzina", 44), ("gasolio", 43),
                    ("cherosene", 43), ("carbone", 30), ("legna secca", 15), ("etanolo", 27),
                    ("metanolo", 20), ("idrogeno", 120)]
    for i, (nome, potere) in enumerate(b.campione(combustibili, 8)):
        litri = [10, 20, 5, 50, 15, 25, 8, 40, 12, 30][i % 10]
        t1, t2 = [(20, 80), (15, 60), (20, 100), (15, 80), (20, 60)][i % 5]
        massa = round(litri * 4.18 * (t2 - t1) / potere, 2)
        arg.quantita(
            f"Quanti grammi di {nome} (potere calorifico {numero_it(potere)} kJ/g) servono per scaldare {numero_it(litri)} L d'acqua da {numero_it(t1)} °C a {numero_it(t2)} °C, senza dispersioni? (calore specifico 4,18 J/(g·°C))",
            massa, 'g',
            [round(litri * 4.18 * (t2 - t1), 0), round(litri * (t2 - t1) / potere, 2), round(litri * 4.18 / potere, 2), round(massa / 2, 2)],
            f"L'acqua assorbe Q = m c ΔT = {numero_it(litri)} · 4,18 · {numero_it(t2 - t1)} = {numero_it(round(litri * 4.18 * (t2 - t1), 0))} kJ; ogni grammo di {nome} ne libera {numero_it(potere)}, quindi servono {numero_it(round(litri * 4.18 * (t2 - t1), 0))} : {numero_it(potere)} = {numero_it(massa)} g.",
            ['1 L d\'acqua pesa 1000 g, ma qui basta usare 4,18 J per grammo e per grado.', f"Q = {numero_it(litri)} · 4,18 · {numero_it(t2 - t1)} = {numero_it(round(litri * 4.18 * (t2 - t1), 0))} kJ.", f"massa = {numero_it(round(litri * 4.18 * (t2 - t1), 0))} : {numero_it(potere)} = {numero_it(massa)} g."],
            forma(i),
        )
    # 8. potere calorifico
    for i, (nome, potere) in enumerate(b.campione([('metano', 50), ('propano', 46), ('benzina', 44),
                                                    ('gasolio', 43), ('carbone', 30), ('legna secca', 15),
                                                    ('etanolo', 27), ('idrogeno', 120), ('metanolo', 20),
                                                    ('cherosene', 43)], 10)):
        massa = [100, 250, 500, 1000, 2000][i % 5]
        energia = round(massa * potere, 0)
        arg.quantita(
            f'Un combustibile ha potere calorifico {numero_it(potere)} kJ/g. Quanta energia liberano {numero_it(massa)} g di {nome}?',
            energia, 'kJ',
            [round(energia / 2, 0), round(energia * 2, 0), round(potere, 0), round(massa, 0)],
            f'L\'energia è potere calorifico per massa: {numero_it(potere)} · {numero_it(massa)} = {numero_it(energia)} kJ.',
            ['Il potere calorifico è l\'energia per grammo o per chilogrammo.', f'E = {numero_it(potere)} · {numero_it(massa)}.', f'E = {numero_it(energia)} kJ.'],
            forma(i),
        )

    # 9. rendimento
    for i, (utile, totale) in enumerate(b.campione([(300, 1000), (450, 900), (250, 500), (1200, 2000),
                                                      (180, 600), (700, 1000), (90, 300), (350, 700),
                                                      (1500, 3000), (400, 800), (220, 400), (60, 240)], 12)):
        resa = round(utile / totale * 100, 2)
        arg.quantita(
            f'Una centrale ricava {numero_it(utile)} kJ di energia utile da {numero_it(totale)} kJ di combustibile. Qual è il rendimento?',
            resa, '%',
            [round(totale / utile * 100, 2), round(100 - resa, 2), round(resa / 2, 2), round(resa * 2, 2)],
            f'Il rendimento è energia utile diviso energia fornita: {numero_it(utile)} : {numero_it(totale)} · 100 = {numero_it(resa)}%.',
            ['η = energia utile / energia fornita · 100.', f'{numero_it(utile)} : {numero_it(totale)} = {numero_it(round(utile / totale, 4))}.', f'Il rendimento è {numero_it(resa)}%.'],
            forma(i),
        )

    # 10. potenza termica
    for i, (energia, secondi) in enumerate(b.campione([(1000, 10), (5000, 20), (2000, 5), (12000, 60),
                                                        (600, 30), (3600, 60), (800, 4), (450, 15),
                                                        (15000, 100), (250, 5), (7200, 120), (1800, 45)], 12)):
        potenza = round(energia / secondi, 2)
        arg.quantita(
            f'Un riscaldatore fornisce {numero_it(energia)} J in {numero_it(secondi)} s. Qual è la sua potenza?',
            potenza, 'W',
            [round(potenza * 2, 2), round(potenza / 2, 2), round(energia * secondi, 0), round(potenza * 10, 2)],
            f'La potenza è energia per unità di tempo: P = Q / t = {numero_it(energia)} : {numero_it(secondi)} = {numero_it(potenza)} W.',
            ['P = Q / t.', f'P = {numero_it(energia)} : {numero_it(secondi)}.', f'P = {numero_it(potenza)} W.'],
            forma(i),
        )

    # 11. esotermico ed endotermico
    termici = [
        ('Una reazione che libera calore si dice:', 'Esotermica', ['Endotermica', 'Atermica', 'Neutra'], 'L\'entalpia dei prodotti è minore di quella dei reagenti: ΔH negativo.'),
        ('Una reazione con ΔH positivo è:', 'Endotermica', ['Esotermica', 'Atermica', 'Impossibile'], 'Assorbe calore dall\'ambiente.'),
        ('Nella combustione del metano il ΔH è:', 'Negativo', ['Positivo', 'Zero', 'Variabile'], 'La combustione libera calore: è esotermica.'),
        ('La fusione del ghiaccio è un processo:', 'Endotermico', ['Esotermico', 'Atermico', 'Neutro'], 'Serve calore per rompere il reticolo cristallino.'),
        ('La condensazione del vapore è un processo:', 'Esotermico', ['Endotermico', 'Atermico', 'Neutro'], 'Il vapore cede il calore che aveva assorbito evaporando.'),
        ('Se in una reazione ΔH = −500 kJ, significa che:', 'Libera 500 kJ per mole', ['Assorbe 500 kJ per mole', 'Non scambia calore', 'Libera 500 J'], 'Il segno negativo indica calore ceduto all\'ambiente.'),
        ('In un diagramma entalpico, una reazione esotermica ha:', 'Prodotti più in basso dei reagenti', ['Prodotti più in alto', 'Prodotti allo stesso livello', 'Nessun livello'], 'La differenza di livello è il ΔH, negativo verso il basso.'),
        ('La decomposizione del carbonato di calcio richiede calore: è:', 'Endotermica', ['Esotermica', 'Neutra', 'Reversibile solo'], 'ΔH = +178 kJ/mol: il calore è un reagente.'),
        ('Sciogliere del sale in acqua che raffredda la soluzione è un processo:', 'Endotermico', ['Esotermico', 'Neutro', 'Impossibile'], 'Il sistema assorbe calore dall\'acqua e la temperatura scende.'),
        ('La respirazione cellulare rispetto all\'ambiente:', 'Libera calore', ['Assorbe calore', 'Non scambia calore', 'Congela'], 'È una combustione lenta ed esotermica degli zuccheri.'),
        ('Una reazione chimica che avviene spontaneamente e scalda il recipiente è:', 'Esotermica', ['Endotermica', 'Atermica', 'Neutra'], 'Il calore liberato si sente sulle pareti.'),
        ('Il ΔH di una reazione inversa è:', 'Uguale e opposto a quello della diretta', ['Uguale e dello stesso segno', 'Sempre zero', 'Doppio'], 'Invertendo la reazione si scambiano reagenti e prodotti.'),
        ('Nelle reazioni endotermiche l\'ambiente:', 'Si raffredda', ['Si scalda', 'Non cambia', 'Si congela sempre'], 'Il sistema sottrae calore all\'ambiente circostante.'),
        ('La fotosintesi è un processo:', 'Endotermico', ['Esotermico', 'Atermico', 'Neutro'], 'L\'energia della luce viene immagazzinata nei legami.'),
        ('Il calore di neutralizzazione acido forte–base forte è:', 'Circa costante, −57 kJ/mol', ['Sempre variabile', 'Positivo', 'Zero'], 'Dipende solo dalla formazione dell\'acqua.'),
        ('Una reazione con ΔH = 0 è:', 'Atermica', ['Esotermica', 'Endotermica', 'Impossibile'], 'Non scambia calore con l\'ambiente, almeno idealmente.'),
    ]
    for domanda, giusta, sbagliate, spiegazione in termici:
        arg.scelta(
            domanda,
            [giusta] + sbagliate,
            giusta,
            spiegazione,
            ['ΔH negativo: esotermica; ΔH positivo: endotermica.', 'Nei passaggi di stato il calore non cambia la temperatura.', 'Guarda se il calore è tra i reagenti o tra i prodotti.'],
        )

    # 12. energia di attivazione
    attivazione = [
        ('L\'energia di attivazione è:', 'La barriera energetica da superare perché la reazione avvenga', ['Il calore liberato', 'L\'energia dei prodotti', 'L\'energia dei legami rotti soltanto'], 'Solo le molecole con energia sufficiente possono trasformarsi.'),
        ('Un catalizzatore agisce sull\'energia di attivazione:', 'La abbassa', ['La alza', 'Non la cambia', 'La annulla'], 'Offre un percorso alternativo con barriera minore.'),
        ('Aumentando la temperatura, la frazione di molecole con energia sufficiente:', 'Aumenta', ['Diminuisce', 'Resta uguale', 'Diventa zero'], 'La distribuzione di Maxwell-Boltzmann si allarga verso le alte energie.'),
        ('In una reazione esotermica, l\'energia di attivazione è:', 'Maggiore della differenza di entalpia', ['Sempre minore', 'Sempre uguale', 'Zero'], 'Serve comunque superare la barriera, anche se il bilancio finale libera calore.'),
        ('Il complesso attivato è:', 'La configurazione di massima energia lungo il percorso', ['Il prodotto finale', 'Il catalizzatore', 'Il reagente iniziale'], 'È lo stato di transizione, instabile e di breve durata.'),
        ('Una reazione con energia di attivazione molto alta a temperatura ambiente è:', 'Lenta', ['Veloce', 'Istantanea', 'Impossibile'], 'Poche molecole riescono a superare la barriera.'),
        ('L\'energia di attivazione si misura in:', 'kJ/mol', ['J', 'mol/L', '°C'], 'È un\'energia per mole di sostanza che reagisce.'),
        ('La differenza fra energia dei prodotti e dei reagenti è:', 'Il ΔH della reazione', ['L\'energia di attivazione', 'La costante di equilibrio', 'La velocità'], 'Il ΔH misura il bilancio energetico, non la barriera.'),
        ('Una reazione endotermica ha i prodotti:', 'Più in alto in energia dei reagenti', ['Più in basso', 'Allo stesso livello', 'Senza energia'], 'Il sistema assorbe energia dall\'ambiente.'),
        ('Raffreddando una reazione, l\'energia cinetica media delle molecole:', 'Diminuisce', ['Aumenta', 'Resta uguale', 'Si annulla'], 'Meno molecole superano la barriera di attivazione.'),
    ]
    for domanda, giusta, sbagliate, spiegazione in attivazione:
        arg.scelta(
            domanda,
            [giusta] + sbagliate,
            giusta,
            spiegazione,
            ['La barriera è l\'energia di attivazione.', 'Il catalizzatore abbassa la barriera, non il ΔH.', 'Il ΔH è la differenza fra reagenti e prodotti.'],
        )

    # 13. concettuali
    concetti = [
        ('L\'entalpia è una funzione di stato perché:', 'Dipende solo dallo stato iniziale e finale', ['Dipende dal percorso', 'Cambia con la velocità', 'Dipende dal catalizzatore'], 'Per questo vale la legge di Hess.'),
        ('In un calorimetro si misura:', 'Il calore scambiato in una reazione', ['La massa molare', 'Il pH', 'La pressione osmotica'], 'Si misura la variazione di temperatura di una massa d\'acqua nota.'),
        ('1 caloria corrisponde a:', '4,18 J', ['1 J', '1000 J', '0,24 J'], 'La caloria è la quantità di calore per scaldare 1 g d\'acqua di 1 °C.'),
        ('Il calore specifico dell\'acqua è alto: questo significa che:', 'Serve molto calore per scaldarla', ['Si scalda subito', 'Non assorbe calore', 'Bollee a 50 °C'], 'È 4180 J/(kg·°C), uno dei più alti fra i liquidi comuni.'),
        ('La legge di Hess dice che:', 'Il ΔH totale non dipende dal percorso', ['Il ΔH dipende dai passaggi', 'Il ΔH è sempre positivo', 'Il ΔH è zero'], 'Si possono sommare reazioni intermedie per ottenere quella voluta.'),
        ('Un processo spontaneo:', 'Avviene senza interventi esterni', ['Richiede sempre lavoro', 'Non avviene mai', 'È sempre esotermico'], 'La spontaneità dipende da entalpia ed entropia.'),
        ('L\'entropia misura:', 'Il disordine del sistema', ['Il calore scambiato', 'La massa', 'La velocità'], 'I processi spontanei tendono ad aumentare l\'entropia dell\'universo.'),
        ('Un processo con ΔH negativo e ΔS positivo è:', 'Sempre spontaneo', ['Mai spontaneo', 'Spontaneo solo a bassa temperatura', 'Spontaneo solo ad alta temperatura'], 'Entrambi i fattori favoriscono la spontaneità.'),
        ('La combustione è una reazione:', 'Esotermica e di ossidoriduzione', ['Endotermica', 'Acido-base', 'Di precipitazione'], 'Il combustibile si ossida liberando calore.'),
        ('Il potere calorifico di un combustibile indica:', 'L\'energia liberata per unità di massa', ['La sua densità', 'La sua temperatura di fusione', 'Il suo pH'], 'Si esprime in kJ/g o kJ/kg.'),
        ('In una reazione con ΔH = +200 kJ:', 'Il sistema assorbe 200 kJ', ['Li libera', 'Non scambia nulla', 'Li distrugge'], 'Il segno positivo indica assorbimento di calore.'),
        ('Il rendimento di una macchina termica è sempre:', 'Minore di 1', ['Maggiore di 1', 'Uguale a 1', 'Zero'], 'Parte dell\'energia si disperde sempre come calore.'),
        ('Il calore latente di vaporizzazione dell\'acqua è molto alto: per questo:', 'Il sudore raffredda efficacemente', ['L\'acqua bolle subito', 'Il ghiaccio fonde presto', 'L\'acqua non evapora'], 'Evaporando l\'acqua sottrae molto calore alla pelle.'),
        ('In una reazione endotermica, il calore figura:', 'Fra i reagenti', ['Fra i prodotti', 'Da entrambe le parti', 'Non figura'], 'Il calore va fornito perché la reazione avvenga.'),
        ('La temperatura di equilibrio di due masse d\'acqua miscelate dipende:', 'Dalle masse e dalle temperature iniziali', ['Solo dalla massa maggiore', 'Solo dalla temperatura più alta', 'Dal colore dei recipienti'], 'Si usa la conservazione dell\'energia.'),
        ('Il calore si trasferisce spontaneamente:', 'Dal corpo più caldo a quello più freddo', ['Dal freddo al caldo', 'Solo nei solidi', 'Solo nel vuoto'], 'È il secondo principio della termodinamica.'),
    ]
    for domanda, giusta, sbagliate, spiegazione in concetti:
        arg.scelta(
            domanda,
            [giusta] + sbagliate,
            giusta,
            spiegazione,
            ['L\'entalpia è una funzione di stato.', 'ΔH negativo: calore liberato.', 'Il calore passa dal caldo al freddo.'],
        )

    # 14. fondere il ghiaccio e poi scaldare l\'acqua
    fusioni = [(100, 20), (200, 20), (250, 50), (500, 20), (100, 100), (200, 50),
               (300, 25), (150, 40), (400, 30), (50, 60), (600, 20), (250, 80)]
    for i, (m, t) in enumerate(b.campione(fusioni, 12)):
        calore = round(m * 334 + m * 4.18 * t, 0)
        arg.quantita(
            f'Quanto calore serve per fondere {numero_it(m)} g di ghiaccio a 0 °C e scaldare l\'acqua ottenuta fino a {numero_it(t)} °C? (calore latente di fusione 334 J/g, calore specifico dell\'acqua 4,18 J/(g·°C))',
            calore, 'J',
            [round(m * 334, 0), round(m * 4.18 * t, 0), round(calore / 2, 0), round(calore * 2, 0)],
            f'Servono due contributi: m·L per fondere ({numero_it(round(m * 334, 0))} J) e m·c·ΔT per scaldare ({numero_it(round(m * 4.18 * t, 0))} J), in tutto {numero_it(calore)} J.',
            ['Prima il ghiaccio fonde a 0 °C, poi l\'acqua si scalda.', f'Fusione: {numero_it(m)} · 334 = {numero_it(round(m * 334, 0))} J.', f'Riscaldamento: {numero_it(m)} · 4,18 · {numero_it(t)} = {numero_it(round(m * 4.18 * t, 0))} J; totale {numero_it(calore)} J.'],
            forma(i),
        )

    # 15. quanto ghiaccio per raffreddare l\'acqua
    raffreddamenti = [(500, 25, 5), (1000, 30, 10), (250, 40, 0), (2000, 20, 15),
                      (400, 60, 20), (800, 35, 5), (100, 50, 10), (1500, 25, 15),
                      (600, 45, 15), (300, 30, 0)]
    for i, (m, t1, t2) in enumerate(b.campione(raffreddamenti, 10)):
        ghiaccio = round(m * 4.18 * (t1 - t2) / 334, 1)
        arg.quantita(
            f'Quanto ghiaccio a 0 °C serve per raffreddare {numero_it(m)} g d\'acqua da {numero_it(t1)} °C a {numero_it(t2)} °C? (calore latente 334 J/g, calore specifico 4,18 J/(g·°C))',
            ghiaccio, 'g',
            [round(ghiaccio * 2, 1), round(ghiaccio / 2, 1), round(m * 4.18 * (t1 - t2), 0), round(m, 1)],
            f'Il calore da sottrarre è {numero_it(round(m * 4.18 * (t1 - t2), 0))} J; ogni grammo di ghiaccio ne assorbe 334 J fondendo, quindi servono {numero_it(ghiaccio)} g.',
            ['Il ghiaccio assorbe calore fondendo, a temperatura costante.', f'Q = {numero_it(m)} · 4,18 · {numero_it(t1 - t2)} = {numero_it(round(m * 4.18 * (t1 - t2), 0))} J.', f'm(ghiaccio) = Q : 334 = {numero_it(ghiaccio)} g.'],
            forma(i),
        )

    # 16. calore da moli e ΔH
    combustionib = [('metano', 890), ('propano', 2220), ('ottano', 5470), ('etanolo', 1367),
                    ('idrogeno', 286), ('metanolo', 726), ('butano', 2877), ('acetilene', 1300)]
    for i, (nome, dh) in enumerate(b.campione(combustionib, 10)):
        moli = [0.5, 1, 2, 3, 4][i % 5]
        calore = round(moli * dh, 0)
        arg.quantita(
            f'La combustione di una mole di {nome} libera {numero_it(dh)} kJ. Quanto calore liberano {numero_it(moli)} mol?',
            calore, 'kJ',
            [round(calore / 2, 0), round(calore * 2, 0), round(dh, 0), round(calore * 10, 0)],
            f'Il calore è proporzionale alle moli: {numero_it(moli)} · {numero_it(dh)} = {numero_it(calore)} kJ.',
            ['Il ΔH è riferito a una mole di reazione.', f'Q = {numero_it(moli)} · {numero_it(dh)}.', f'Q = {numero_it(calore)} kJ.'],
            forma(i),
        )

    # 17. concettuali aggiuntive
    altri = [
        ('L\'entalpia di formazione di un elemento nel suo stato standard è:',
         'Zero', ['Sempre positiva', 'Sempre negativa', 'Uguale alla massa molare'],
         'Per convenzione l\'entalpia di formazione degli elementi puri è nulla.'),
        ('Un ΔH di formazione molto negativo indica che il composto:',
         'È particolarmente stabile', ['È instabile', 'Non si forma', 'È un gas'],
         'Si forma liberando molta energia: la sua entalpia è bassa.'),
        ('In una reazione, la rottura dei legami nei reagenti:',
         'Richiede energia', ['Libera energia', 'Non consuma energia', 'Trasforma massa'],
         'Rompere legami costa energia; formarne di nuovi la libera.'),
        ('Il bilancio energetico di una reazione dipende da:',
         'Energia spesa per rompere i legami meno quella liberata formandone di nuovi',
         ['Solo dai reagenti', 'Solo dai prodotti', 'Dalla velocità'],
         'Se si libera più di quanto si spende, la reazione è esotermica.'),
        ('Scaldando 1 kg d\'acqua di 1 °C servono circa:',
         '4,18 kJ', ['418 J', '41,8 kJ', '1 kJ'],
         'c = 4180 J/(kg·°C): per 1 kg e 1 °C servono 4180 J, cioè 4,18 kJ.'),
        ('Perché il sudore abbassa la temperatura del corpo?',
         'Evaporando sottrae calore', ['Scalda la pelle', 'Blocca la traspirazione', 'Non ha effetto'],
         'Il calore latente di vaporizzazione dell\'acqua è alto: evaporare raffredda.'),
        ('Una reazione con ΔH positivo e ΔS negativo è:',
         'Mai spontanea', ['Sempre spontanea', 'Spontanea a bassa temperatura', 'Spontanea ad alta temperatura'],
         'Entrambi i fattori sfavoriscono la spontaneità.'),
        ('In un grafico energia-avanzamento della reazione, il picco rappresenta:',
         'Lo stato di transizione', ['Il prodotto', 'Il reagente', 'Il catalizzatore'],
         'È la configurazione di massima energia lungo il percorso.'),
        ('Il calore specifico si misura in:',
         'J/(kg·°C)', ['J', 'W/m²', 'mol/L'],
         'Esprime quanta energia serve per scaldare un chilogrammo di un grado.'),
        ('Due sostanze con calore specifico diverso, a parità di massa e calore fornito:',
         'Si scaldano in modo diverso', ['Si scaldano uguale', 'Non si scaldano', 'Fondono sempre'],
         'Chi ha calore specifico maggiore si scalda meno.'),
        ('Il calore latente di fusione riguarda:',
         'Il passaggio da solido a liquido', ['Il riscaldamento del liquido', 'La combustione', 'La neutralizzazione'],
         'È l\'energia per fondere un grammo di sostanza senza cambiare temperatura.'),
        ('Una centrale termoelettrica disperde parte dell\'energia perché:',
         'Il secondo principio limita il rendimento', ['Il combustibile è bagnato', 'Manca l\'ossigeno', 'Il generatore è fermo'],
         'Nessuna macchina termica può convertire tutto il calore in lavoro.'),
    ]
    for domanda, giusta, sbagliate, spiegazione in altri:
        arg.scelta(
            domanda,
            [giusta] + sbagliate,
            giusta,
            spiegazione,
            ['Le entalpie di formazione degli elementi sono zero.', 'Rompere legami costa, formarne libera.', 'Il rendimento è sempre minore di 1.'],
        )

    return arg
