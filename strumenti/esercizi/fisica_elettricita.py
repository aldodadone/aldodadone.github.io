"""Elettricità e circuiti: 200 esercizi (13 a scelta + 7 a completamento per generatore)."""

from comune import numero_it


def aggiungi(b):
    rng = b.rng
    arg = b.argomento(
        'elettricita',
        'Elettricità e circuiti',
        'Triennio',
        'Legge di Ohm, serie e parallelo, potenza, campo e potenziale, capacità, legge di Coulomb.',
    )

    def forma(i):
        return 'scelta' if i < 13 else 'completamento'

    # 1. V = R I
    for i, (r, corrente) in enumerate(b.campione([(r, c) for r in (2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 25, 30, 40, 50) for c in (0.5, 1, 1.5, 2, 2.5, 3, 4, 5)], 20)):
        v = r * corrente
        arg.quantita(
            f"Una resistenza di {numero_it(r)} Ω è attraversata da {numero_it(corrente)} A. Quanto vale la tensione ai suoi capi?",
            v, 'V',
            [round(r / corrente, 2), r + corrente, round(v * 2, 1), round(v / 2, 2)],
            f"Legge di Ohm: V = R I = {numero_it(r)} · {numero_it(corrente)} = {numero_it(v, 1)} V.",
            ['La legge di Ohm è V = R · I.', f'V = {numero_it(r)} · {numero_it(corrente)}.', f'V = {numero_it(v, 1)} V.'],
            forma(i),
        )

    # 2. I = V / R
    for i, (v, r) in enumerate(b.campione([(v, r) for v in (3, 6, 9, 12, 15, 18, 24, 30, 36, 40, 45, 60, 120, 230) for r in (2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 23, 30, 46, 60)], 20)):
        corrente = round(v / r, 2)
        arg.quantita(
            f"Ai capi di una resistenza di {numero_it(r)} Ω c'è una tensione di {numero_it(v)} V. Quanta corrente la attraversa?",
            corrente, 'A',
            [v * r, round(r / v, 2), round(corrente * 2, 2), round(corrente / 2, 2)],
            f"Legge di Ohm: I = V / R = {numero_it(v)} : {numero_it(r)} = {numero_it(corrente)} A.",
            ['Ricavo la corrente: I = V / R.', f'I = {numero_it(v)} : {numero_it(r)}.', f'I = {numero_it(corrente)} A.'],
            forma(i),
        )

    # 3. corrente assorbita da un utilizzatore
    for i, (potenza, tensione) in enumerate(b.campione([
        (1800, 230), (1000, 230), (60, 12), (2000, 230), (5, 5), (1200, 230),
        (900, 220), (2500, 230), (40, 12), (1500, 230), (300, 24), (750, 220),
        (100, 12), (3000, 230), (11, 11), (600, 230), (200, 24), (4500, 400),
        (36, 12), (2400, 230),
    ], 20)):
        corrente = round(potenza / tensione, 2)
        arg.quantita(
            f"Un utilizzatore assorbe {numero_it(potenza)} W quando è alimentato a {numero_it(tensione)} V. Quanta corrente lo attraversa?",
            corrente, 'A',
            [round(potenza * tensione, 1), round(tensione / potenza, 4), round(corrente / 2, 2), round(corrente * 2, 2)],
            f"Da P = V · I ricavo I = P : V = {numero_it(potenza)} : {numero_it(tensione)} ≈ {numero_it(corrente)} A.",
            ['La potenza è tensione per corrente: P = V · I.', f'I = {numero_it(potenza)} : {numero_it(tensione)}.', f'I ≈ {numero_it(corrente)} A.'],
            forma(i),
        )

    # 4. resistenze in serie
    for i, (r1, r2) in enumerate(b.campione([(a, b) for a in (2, 3, 4, 5, 6, 8, 10, 12, 15) for b in (2, 3, 4, 5, 6, 8, 10, 20, 25)], 20)):
        r = r1 + r2
        arg.quantita(
            f"Due resistenze da {numero_it(r1)} Ω e {numero_it(r2)} Ω sono collegate in serie. Quanto vale la resistenza equivalente?",
            r, 'Ω',
            [round(1 / (1 / r1 + 1 / r2), 2), r1 * r2, abs(r1 - r2), round((r1 + r2) * 2, 1)],
            f"In serie le resistenze si sommano: {numero_it(r1)} + {numero_it(r2)} = {numero_it(r)} Ω.",
            ['In serie la stessa corrente attraversa tutti i componenti.', f'R = R₁ + R₂ = {numero_it(r1)} + {numero_it(r2)}.', f'R = {numero_it(r)} Ω.'],
            forma(i),
        )

    # 5. resistenze in parallelo
    for i, (r1, r2) in enumerate(b.campione([(2, 2), (4, 4), (6, 6), (10, 10), (12, 12), (20, 20), (6, 3), (12, 6), (10, 15), (20, 5), (8, 8), (3, 6)], 20)):
        r = round(r1 * r2 / (r1 + r2), 2)
        arg.quantita(
            f"Due resistenze da {numero_it(r1)} Ω e {numero_it(r2)} Ω sono collegate in parallelo. Quanto vale la resistenza equivalente?",
            r, 'Ω',
            [r1 + r2, round(r1 * r2, 1), abs(r1 - r2), round(r * 2, 2)],
            f"In parallelo 1/R = 1/R₁ + 1/R₂, quindi R = {numero_it(r1)} · {numero_it(r2)} : ({numero_it(r1)} + {numero_it(r2)}) = {numero_it(r)} Ω, minore della più piccola delle due.",
            ['In parallelo la resistenza equivalente è minore di ciascuna delle due.', f'1/R = 1/{numero_it(r1)} + 1/{numero_it(r2)}.', f'R = {numero_it(r)} Ω.'],
            forma(i),
        )

    # 6. potenza P = V I
    for i, (v, corrente) in enumerate(b.campione([(v, c) for v in (6, 9, 12, 24, 36, 60, 120, 230) for c in (0.5, 1, 1.5, 2, 3, 4, 5)], 20)):
        p = round(v * corrente, 1)
        arg.quantita(
            f"Un utilizzatore è sottoposto a {numero_it(v)} V ed è attraversato da {numero_it(corrente)} A. Quanta potenza assorbe?",
            p, 'W',
            [round(v / corrente, 2), round(p * 2, 1), round(p / 2, 2), round(v + corrente, 1)],
            f"P = V · I = {numero_it(v)} · {numero_it(corrente)} = {numero_it(p)} W.",
            ['La potenza elettrica è P = V · I.', f'P = {numero_it(v)} · {numero_it(corrente)}.', f'P = {numero_it(p)} W.'],
            forma(i),
        )

    # 7. resistenza di un utilizzatore dalla potenza
    for i, (tensione, potenza) in enumerate(b.campione([
        (230, 1500), (230, 2000), (230, 1000), (230, 800), (230, 2500), (220, 1200),
        (220, 900), (220, 750), (24, 60), (12, 40), (230, 3000), (400, 4500),
        (230, 600), (220, 2000), (24, 100), (12, 24), (230, 1800), (220, 500),
        (400, 2000), (24, 36),
    ], 20)):
        r = round(tensione * tensione / potenza, 1)
        arg.quantita(
            f"Un utilizzatore da {numero_it(potenza)} W è alimentato a {numero_it(tensione)} V. Quanto vale la sua resistenza?",
            r, 'Ω',
            [round(potenza / tensione, 3), round(tensione / potenza, 4), round(r / 2, 1), round(r * 2, 1)],
            f"Con P = V² / R si ricava R = V² : P = {numero_it(tensione)}² : {numero_it(potenza)} = {numero_it(round(tensione * tensione, 0), 0)} : {numero_it(potenza)} ≈ {numero_it(r)} Ω.",
            ['Combinando P = V I con I = V / R si ottiene P = V² / R.', f'R = {numero_it(tensione)}² : {numero_it(potenza)}.', f'R ≈ {numero_it(r)} Ω.'],
            forma(i),
        )

    # 8. legge di Coulomb
    for i, (q1, q2, r) in enumerate(b.campione([(q1, q2, r) for q1 in (1, 2, 3, 4, 5) for q2 in (1, 2, 3, 4, 5) for r in (0.1, 0.2, 0.3, 0.5)], 19)):
        f = round(9.0e9 * q1 * 1e-6 * q2 * 1e-6 / (r * r), 2)
        arg.quantita(
            f"Due cariche di {numero_it(q1)} μC e {numero_it(q2)} μC distano {numero_it(r)} m. Quanto vale la forza di Coulomb fra loro?",
            f, 'N',
            [round(9.0e9 * q1 * q2 * 1e-6 / r, 2), round(f * 2, 2), round(f / 2, 2), round(f * r, 3)],
            f"F = k q₁ q₂ / r² = 9,0×10⁹ · ({numero_it(q1)}×10⁻⁶ · {numero_it(q2)}×10⁻⁶) / {numero_it(r)}² ≈ {numero_it(f)} N.",
            ['Le cariche si portano in coulomb: 1 μC = 1×10⁻⁶ C.', 'La forza va come 1/r²: raddoppiando la distanza diventa un quarto.', f'F ≈ {numero_it(f)} N.'],
            forma(i),
        )

    # 9. campo elettrico di una carica puntiforme
    for i, (q, r) in enumerate(b.campione([(q, r) for q in (1, 2, 3, 4, 5, 8) for r in (0.1, 0.2, 0.3, 0.5, 1)], 20)):
        campo = round(9.0e9 * q * 1e-6 / (r * r), 0)
        arg.quantita(
            f"Quanto vale il campo elettrico a {numero_it(r)} m da una carica puntiforme di {numero_it(q)} μC? Rispondi in N/C.",
            campo, 'N/C',
            [round(9.0e9 * q * 1e-6 / r, 0), round(campo * 2, 0), round(campo / 2, 0), round(campo * r, 0)],
            f"E = k q / r² = 9,0×10⁹ · {numero_it(q)}×10⁻⁶ / {numero_it(r)}² = {numero_it(campo, 0)} N/C.",
            ['Il campo di una carica puntiforme va come 1/r².', f'E = 9,0×10⁹ · {numero_it(q)}×10⁻⁶ : {numero_it(r)}².', f'E ≈ {numero_it(campo, 0)} N/C.'],
            forma(i),
        )

    # 10. carica, capacità, corrente
    for i in range(20):
        tipo = i % 4
        if tipo == 0:
            corrente, t = rng.choice([(0.5, 20), (1, 30), (1.5, 40), (2, 50), (2.5, 60), (3, 10), (4, 25), (5, 12)])
            q = round(corrente * t, 1)
            arg.quantita(
                f"Una corrente di {numero_it(corrente)} A scorre per {numero_it(t)} s. Quanta carica passa?",
                q, 'C',
                [round(corrente / t, 3), round(q * 2, 1), t, round(q / 2, 1)],
                f"Q = I · t = {numero_it(corrente)} · {numero_it(t)} = {numero_it(q)} C.",
                ['La corrente è carica che passa in un secondo: I = Q / t.', f'Q = {numero_it(corrente)} · {numero_it(t)}.', f'Q = {numero_it(q)} C.'],
                forma(i),
            )
        elif tipo == 1:
            q, v = rng.choice([(6e-6, 3), (4e-6, 2), (8e-6, 4), (10e-6, 5), (12e-6, 6), (3e-6, 1.5)])
            c = round(q / v * 1e6, 2)
            arg.quantita(
                f"Un condensatore ha una carica di {numero_it(round(q * 1e6, 0))} μC con {numero_it(v, 1)} V ai capi. Quanto vale la sua capacità?",
                c, 'μF',
                [round(q * v * 1e6, 2), round(c * 2, 2), round(c / 2, 2), round(1 / (q * 1e6), 5)],
                f"C = Q / V = {numero_it(round(q * 1e6, 0))}×10⁻⁶ : {numero_it(v, 1)} = {numero_it(c)}×10⁻⁶ F = {numero_it(c)} μF.",
                ['La capacità è la carica accumulata per ogni volt: C = Q / V.', f'C = {numero_it(round(q * 1e6, 0))} μC : {numero_it(v, 1)} V.', f'C = {numero_it(c)} μF.'],
                forma(i),
            )
        elif tipo == 2:
            c = rng.choice([2, 4, 6, 8, 10, 12, 20])
            v = rng.choice([6, 9, 12, 24, 36])
            q = round(c * v, 1)
            arg.quantita(
                f"Un condensatore da {numero_it(c)} μF è caricato a {numero_it(v)} V. Quanta carica accumula?",
                q, 'μC',
                [round(c / v, 2), round(q * 2, 1), round(q / 2, 1), round(c + v, 1)],
                f"Q = C · V = {numero_it(c)} μF · {numero_it(v)} V = {numero_it(q)} μC.",
                ['Da C = Q / V ricavo Q = C · V.', f'Q = {numero_it(c)} · {numero_it(v)}.', f'Q = {numero_it(q)} μC.'],
                forma(i),
            )
        else:
            arg.scelta(
                'Perché non si tocca un filo scoperto con le mani bagnate?',
                ['Perché l\'acqua rende la pelle conduttrice e la corrente può attraversare il corpo', 'Perché l\'acqua scalda il filo', 'Perché il filo diventa un magnete', 'Perché la corrente non passa nei metalli'],
                'Perché l\'acqua rende la pelle conduttrice e la corrente può attraversare il corpo',
                'La cute bagnata ha resistenza molto minore: la corrente può attraversare il corpo. È la legge di Ohm applicata al corpo umano.',
                ['La corrente passa se trova un percorso conduttore.', 'L\'acqua con i sali della pelle è un buon conduttore.', 'Per questo si usano prese con salvavita e interruttori differenziali.'],
            )

    # 11. concettuali
    casi = [
        ('In un circuito in serie, l\'intensità di corrente:',
         'È la stessa in tutti i punti del circuito',
         ['Si divide fra i componenti', 'È maggiore nel componente con resistenza minore', 'È nulla nei componenti più resistenti'],
         'In serie c\'è un unico percorso: la stessa corrente attraversa tutti i componenti, mentre la tensione si ripartisce.'),
        ('Nel collegamento in parallelo, la tensione ai capi dei componenti:',
         'È la stessa per tutti',
         ['Si divide fra i componenti', 'È maggiore nella resistenza maggiore', 'È nulla'],
         'In parallelo i rami partono e arrivano dagli stessi due nodi: hanno la stessa tensione.'),
        ('La resistenza di un conduttore aumenta se:',
         'Aumenta la sua lunghezza',
         ['Aumenta la sua sezione', 'Aumenta la corrente che lo attraversa', 'Diminuisce la temperatura'],
         'R = ρ L / A: cresce con la lunghezza e diminuisce con la sezione.'),
        ('Un materiale isolante:',
         'Non lascia passare facilmente la corrente',
         ['Ha resistenza nulla', 'Conduce meglio dei metalli', 'Si carica solo se riscaldato'],
         'Gli isolanti hanno resistività molto alta; i conduttori, come i metalli, bassa.'),
        ('Se in un circuito aumenti la tensione a parità di resistenza, la corrente:',
         'Aumenta',
         ['Diminuisce', 'Resta uguale', 'Diventa nulla'],
         'I = V / R: la corrente è proporzionale alla tensione.'),
        ('Due resistenze uguali in parallelo hanno resistenza equivalente:',
         'Metà di una delle due',
         ['Doppia di una delle due', 'Uguale a una delle due', 'Quattro volte una delle due'],
         '1/R = 1/R + 1/R = 2/R, quindi R_eq = R/2.'),
        ('La potenza dissipata da una resistenza si può scrivere:',
         'P = V² / R',
         ['P = V R', 'P = R / V', 'P = V / R²'],
         'P = V I e I = V / R danno P = V² / R.'),
        ('Il campo elettrico fra due piastre cariche è:',
         'Uniforme, diretto dalla piastra positiva a quella negativa',
         ['Nullo', 'Diretto dalla negativa alla positiva', 'Sempre variabile'],
         'Fra piastre parallele il campo è uniforme e va dalle cariche positive alle negative.'),
        ('Una carica elettrica si misura in:',
         'Coulomb (C)',
         ['Ampere (A)', 'Volt (V)', 'Watt (W)'],
         'Il coulomb è l\'unità della carica; l\'ampere è carica al secondo.'),
        ('Il kilowattora è un\'unità di:',
         'Energia',
         ['Potenza', 'Tensione', 'Resistenza'],
         '1 kWh = 1000 W · 3600 s = 3,6×10⁶ J: è energia, anche se il nome ricorda la potenza.'),
    ]
    for domanda, giusta, sbagliate, spiegazione in casi:
        arg.scelta(
            domanda,
            [giusta] + sbagliate,
            giusta,
            spiegazione,
            ['Rileggi la legge di Ohm e i collegamenti in serie e parallelo.', 'Controlla le unità di misura.', 'Pensa al percorso della corrente nel circuito.'],
        )

    return arg
