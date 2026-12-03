"""Onde e suono: 200 esercizi (13 a scelta + 7 a completamento per generatore)."""

from comune import numero_it


def aggiungi(b):
    rng = b.rng
    arg = b.argomento(
        'onde',
        'Onde e suono',
        'Triennio',
        'Lunghezza d\'onda, frequenza, periodo, velocità del suono, echi.',
    )

    def forma(i):
        return 'scelta' if i < 13 else 'completamento'

    # 1. v = λ f
    for i, (lam, f) in enumerate(b.campione([(l, f) for l in (0.25, 0.5, 0.75, 1.0, 1.5, 2.0, 4.0) for f in (85, 170, 340, 680, 1700)], 20)):
        v = round(lam * f, 1)
        arg.quantita(
            f"Un'onda ha lunghezza d'onda {numero_it(lam)} m e frequenza {numero_it(f)} Hz. Quanto vale la sua velocità?",
            v, 'm/s',
            [round(lam / f, 4), round(f / lam, 1), round(v * 2, 1), round(v / 2, 1)],
            f"v = λ · f = {numero_it(lam)} · {numero_it(f)} = {numero_it(v)} m/s.",
            ['In un periodo l\'onda avanza di una lunghezza d\'onda: v = λ / T.', 'Poiché f = 1/T si usa v = λ · f.', f'v = {numero_it(lam)} · {numero_it(f)} = {numero_it(v)} m/s.'],
            forma(i),
        )

    # 2. f = v / λ
    for i, (lam, f) in enumerate(b.campione([(l, f) for l in (0.25, 0.5, 0.85, 1.0, 2.0) for f in (85, 170, 340, 400, 680, 1000)], 20)):
        v = round(lam * f, 1)
        arg.quantita(
            f"Un'onda viaggia a {numero_it(v)} m/s con lunghezza d'onda {numero_it(lam)} m. Quanto vale la sua frequenza?",
            f, 'Hz',
            [round(v * lam, 1), round(lam / v, 4), round(f * 2, 1), round(f / 2, 1)],
            f"Da v = λ f ricavo f = v / λ = {numero_it(v)} : {numero_it(lam)} = {numero_it(f)} Hz.",
            ['Da v = λ f ricavo f = v / λ.', f'f = {numero_it(v)} : {numero_it(lam)}.', f'f = {numero_it(f)} Hz.'],
            forma(i),
        )

    # 3. λ = v / f
    for i, (lam, f) in enumerate(b.campione([(l, f) for l in (0.5, 0.85, 1.0, 2.0, 3.4) for f in (50, 100, 200, 340, 400, 500)], 20)):
        v = round(lam * f, 1)
        arg.quantita(
            f"Un suono viaggia a {numero_it(v)} m/s con frequenza {numero_it(f)} Hz. Quanto vale la lunghezza d'onda?",
            lam, 'm',
            [round(v * f, 1), round(f / v, 4), round(lam * 2, 2), round(lam / 2, 3)],
            f"Da v = λ f ricavo λ = v / f = {numero_it(v)} : {numero_it(f)} = {numero_it(lam)} m.",
            ['λ = v / f, la distanza fra due creste consecutive.', f'λ = {numero_it(v)} : {numero_it(f)}.', f'λ = {numero_it(lam)} m.'],
            forma(i),
        )

    # 4. periodo
    for i, (f, t) in enumerate(b.campione([(4, 0.25), (2, 0.5), (5, 0.2), (10, 0.1), (8, 0.125), (20, 0.05), (50, 0.02), (0.5, 2), (1, 1), (25, 0.04), (40, 0.025), (100, 0.01)], 20)):
        arg.quantita(
            f"Un'onda ha frequenza {numero_it(f)} Hz. Quanto vale il suo periodo?",
            t, 's',
            [f, round(1 / (f * 2), 4), round(f / 10, 2), round(t * 10, 3)],
            f"Periodo e frequenza sono inversi: T = 1 / f = 1 / {numero_it(f)} = {numero_it(t, 3)} s.",
            ['T = 1 / f.', f'T = 1 / {numero_it(f)}.', f'T = {numero_it(t, 3)} s.'],
            forma(i),
        )

    # 5. frequenza dal periodo
    for i, (t, f) in enumerate(b.campione([(0.25, 4), (0.5, 2), (0.1, 10), (0.05, 20), (0.02, 50), (2, 0.5), (1, 1), (0.04, 25), (0.01, 100), (0.2, 5), (0.125, 8)], 20)):
        arg.quantita(
            f"Un'onda ha periodo {numero_it(t, 3)} s. Quanto vale la sua frequenza?",
            f, 'Hz',
            [t, round(1 / (t * 2), 2), round(t * 10, 2), round(f * 10, 1)],
            f"La frequenza è il numero di oscillazioni in un secondo: f = 1 / T = 1 / {numero_it(t, 3)} = {numero_it(f)} Hz.",
            ['f = 1 / T.', f'f = 1 / {numero_it(t, 3)}.', f'f = {numero_it(f)} Hz.'],
            forma(i),
        )

    # 6. distanza dal tempo del suono
    for i, t in enumerate(b.campione([0.5, 1, 1.5, 2, 2.5, 3, 4, 5, 6, 8], 20)):
        s = round(340 * t, 0)
        arg.quantita(
            f"Un suono viaggia a 340 m/s. Quanti metri percorre in {numero_it(t, 3)} s?",
            s, 'm',
            [round(340 / t, 0), round(s / 2, 0), round(s * 2, 0), round(34 * t, 0)],
            f"A velocità costante s = v · t = 340 · {numero_it(t, 3)} = {numero_it(s, 0)} m.",
            ['s = v · t.', f's = 340 · {numero_it(t, 3)}.', f's = {numero_it(s, 0)} m.'],
            forma(i),
        )

    # 7. eco
    for i, t in enumerate(b.campione([1.0, 1.2, 1.5, 2.0, 2.4, 3.0, 0.4, 0.6, 0.8, 1.8], 20)):
        distanza = round(340 * t / 2, 0)
        arg.quantita(
            f"Lanci un grido verso una parete e senti l'eco dopo {numero_it(t, 2)} s (v = 340 m/s). A che distanza si trova la parete?",
            distanza, 'm',
            [round(340 * t, 0), round(170 * t * 2, 0), round(340 / t, 1), round(340 * t / 4, 0)],
            f"Il suono fa andata e ritorno: 340 · {numero_it(t, 2)} = {numero_it(round(340 * t, 0), 0)} m è il percorso totale, quindi la parete è a {numero_it(distanza, 0)} m.",
            ['Il tempo misurato comprende andata e ritorno.', f'Spazio totale: s = 340 · {numero_it(t, 2)}.', f'Distanza della parete: {numero_it(distanza, 0)} m.'],
            forma(i),
        )

    # 8. distanza del fulmine
    for i, t in enumerate(b.campione([0.5, 1.0, 2.0, 3.0, 4.0, 5.0, 6.0, 7.5, 1.5, 2.5], 20)):
        distanza = round(340 * t, 0)
        arg.quantita(
            f"Vedi un lampo e senti il tuono {numero_it(t, 2)} s dopo (v = 340 m/s). A che distanza è caduto il fulmine?",
            distanza, 'm',
            [round(340 * t / 2, 0), round(340 / t, 1), round(170 * t, 0), round(34 * t, 0)],
            f"La luce arriva quasi subito, il suono viaggia: s = v · t = 340 · {numero_it(t, 2)} ≈ {numero_it(distanza, 0)} m.",
            ['La luce percorre 300 000 km/s, quindi il lampo arriva all\'istante.', f'Il ritardo è tutto del suono: s = 340 · {numero_it(t, 2)}.', f's ≈ {numero_it(distanza, 0)} m.'],
            forma(i),
        )

    # 9-12. scelte concettuali
    casi = [
        ('Come si chiamano i suoni con frequenza superiore a 20 000 Hz?',
         'Ultrasuoni',
         ['Infrasoni', 'Onde radio', 'Armoniche'],
         'Sopra i 20 000 Hz il suono è un ultrasuono e non è udibile; sotto i 20 Hz si parla di infrasuoni.'),
        ('Perché il suono non si propaga nel vuoto?',
         'Perché nel vuoto non ci sono particelle che possano vibrare',
         ['Perché nel vuoto la gravità è troppo bassa', 'Perché la luce lo disturba', 'Perché la frequenza diventa zero'],
         'Il suono è un\'onda meccanica: ha bisogno di un mezzo materiale che vibri.'),
        ('In un\'onda longitudinale le particelle del mezzo:',
         'Oscillano nella stessa direzione della propagazione',
         ['Oscillano perpendicolarmente alla propagazione', 'Restano ferme', 'Si spostano con l\'onda per tutta la sua lunghezza'],
         'Nel suono la vibrazione è parallela alla direzione di propagazione; in quelle trasversali, come la luce, è perpendicolare.'),
        ('Aumentando l\'ampiezza di un suono, che cosa cambia per chi ascolta?',
         'Il volume, cioè l\'intensità del suono',
         ['L\'altezza, cioè la nota', 'La velocità del suono', 'Il timbro dello strumento'],
         'L\'ampiezza misura l\'energia trasportata: più ampiezza significa più intensità. L\'altezza dipende dalla frequenza.'),
        ('Se un suono passa dall\'aria all\'acqua:',
         'La frequenza resta la stessa, la velocità aumenta',
         ['Aumentano entrambe', 'La frequenza aumenta, la velocità resta uguale', 'Diminuiscono entrambe'],
         'La frequenza è fissata dalla sorgente; la velocità dipende dal mezzo e in acqua è circa quattro volte maggiore.'),
        ('La lunghezza d\'onda di un\'onda sonora aumenta se:',
         'Aumenta la velocità o diminuisce la frequenza',
         ['Aumenta la frequenza', 'Diminuisce la velocità', 'Aumenta l\'ampiezza'],
         'λ = v / f: cresce con v e diminuisce con f.'),
        ('Due onde hanno stessa frequenza ma ampiezze diverse: cambia:',
         'L\'intensità, non l\'altezza della nota',
         ['L\'altezza della nota', 'La velocità di propagazione', 'Il periodo'],
         'L\'altezza dipende dalla frequenza; l\'ampiezza cambia l\'intensità.'),
        ('Il periodo di un\'onda raddoppia se:',
         'La frequenza dimezza',
         ['La frequenza raddoppia', 'La lunghezza d\'onda dimezza', 'La velocità raddoppia'],
         'T = 1/f: periodo e frequenza sono inversamente proporzionali.'),
        ('Un\'onda trasversale ha la vibrazione:',
         'Perpendicolare alla direzione di propagazione',
         ['Parallela alla propagazione', 'Nulla', 'Sempre verticale'],
         'Nelle onde trasversali, come la luce, l\'oscillazione è perpendicolare al moto dell\'onda.'),
        ('L\'eco si sente dopo un certo ritardo perché:',
         'Il suono deve andare e tornare dalla parete',
         ['Il suono è più lento al ritorno', 'La parete assorbe una parte del suono', 'La luce arriva prima del suono'],
         'Lo spazio percorso è il doppio della distanza della parete, quindi il tempo è doppio.'),
    ]
    for domanda, giusta, sbagliate, spiegazione in casi:
        arg.scelta(
            domanda,
            [giusta] + sbagliate,
            giusta,
            spiegazione,
            ['Rileggi la relazione v = λ f e T = 1/f.', 'Controlla la differenza fra ampiezza e frequenza.', 'Pensa al percorso andata e ritorno dell\'eco.'],
        )

    return arg
