"""Onde e suono: 200 esercizi (13 a scelta + 7 a completamento per generatore)."""

import math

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

    # 11. v = λ / T
    for i, (lam, t) in enumerate(b.campione([(l, t) for l in (0.5, 1.0, 2.0, 3.0, 4.0, 5.0) for t in (0.002, 0.005, 0.01, 0.02, 0.05, 0.1)], 20)):
        v = round(lam / t, 1)
        arg.quantita(
            f"Un'onda percorre una lunghezza d'onda di {numero_it(lam)} m in un periodo di {numero_it(t, 3)} s. Quanto vale la sua velocità?",
            v, 'm/s',
            [round(lam * t, 4), round(t / lam, 4), round(v * 2, 1), round(v / 2, 1)],
            f"In un periodo l'onda avanza di una lunghezza d'onda: v = λ / T = {numero_it(lam)} : {numero_it(t, 3)} = {numero_it(v)} m/s.",
            ['In un periodo l\'onda avanza esattamente di una lunghezza d\'onda.', 'Quindi v = λ / T.', f'v = {numero_it(lam)} : {numero_it(t, 3)} = {numero_it(v)} m/s.'],
            forma(i),
        )

    # 12. numero di oscillazioni
    for i, (f, t) in enumerate(b.campione([(f, t) for f in (2, 4, 5, 10, 20, 50, 100, 250) for t in (0.5, 1, 2, 5, 10)], 20)):
        oscillazioni = round(f * t)
        arg.quantita(
            f"Una sorgente vibra a {numero_it(f)} Hz. Quante oscillazioni complete compie in {numero_it(t)} s?",
            oscillazioni, '',
            [round(f / t, 3), round(t / f, 3), round(oscillazioni * 2), round(oscillazioni / 2, 1)],
            f"Ogni secondo ci sono {numero_it(f)} oscillazioni, quindi in {numero_it(t)} s: {numero_it(f)} · {numero_it(t)} = {numero_it(oscillazioni)}.",
            ['La frequenza conta le oscillazioni in un secondo.', f'N = f · t = {numero_it(f)} · {numero_it(t)}.', f'N = {numero_it(oscillazioni)} oscillazioni.'],
            forma(i),
        )

    # 13. tempo per un numero di oscillazioni
    for i, (f, oscillazioni) in enumerate(b.campione([(f, n) for f in (2, 4, 5, 10, 20, 50, 100) for n in (10, 20, 50, 100, 200, 500)], 20)):
        t = round(oscillazioni / f, 3)
        arg.quantita(
            f"Una sorgente vibra a {numero_it(f)} Hz. Quanto tempo impiega a compiere {numero_it(oscillazioni)} oscillazioni?",
            t, 's',
            [round(f * oscillazioni, 1), round(oscillazioni / (f * 2), 3), round(t * 2, 3), round(1 / f, 4)],
            f"Il tempo è il numero di oscillazioni diviso la frequenza: t = N / f = {numero_it(oscillazioni)} : {numero_it(f)} = {numero_it(t, 3)} s.",
            ['Ogni oscillazione dura un periodo T = 1/f.', f't = N / f = {numero_it(oscillazioni)} : {numero_it(f)}.', f't = {numero_it(t, 3)} s.'],
            forma(i),
        )

    # 14. sonar in acqua
    for i, t in enumerate(b.campione([0.2, 0.4, 0.6, 0.8, 1.0, 1.5, 2.0, 3.0], 20)):
        distanza = round(1500 * t / 2, 0)
        arg.quantita(
            f"Il sonar di una nave emette un impulso e riceve l'eco dopo {numero_it(t, 2)} s. Quanto è profondo il fondale (v = 1500 m/s nell'acqua)?",
            distanza, 'm',
            [round(1500 * t, 0), round(1500 / t, 1), round(1500 * t / 4, 0), round(750 * t * 2, 0)],
            f"L'impulso fa andata e ritorno: 1500 · {numero_it(t, 2)} = {numero_it(round(1500 * t, 0), 0)} m in tutto, quindi il fondale è a {numero_it(distanza, 0)} m.",
            ['Il tempo dell\'eco comprende andata e ritorno.', f'Percorso totale: s = 1500 · {numero_it(t, 2)}.', f'Profondità: {numero_it(distanza, 0)} m.'],
            forma(i),
        )

    # 15. velocità su una corda
    for i, (forza, densita_lineare) in enumerate(b.campione([(f, m) for f in (50, 100, 200, 400, 800) for m in (0.002, 0.005, 0.01, 0.02)], 20)):
        v = round(math.sqrt(forza / densita_lineare), 1)
        arg.quantita(
            f"Una corda è tesa con una forza di {numero_it(forza)} N e ha densità lineare {numero_it(densita_lineare)} kg/m. Quanto vale la velocità delle onde sulla corda?",
            v, 'm/s',
            [round(forza / densita_lineare, 1), round(densita_lineare / forza, 4), round(v * 2, 1), round(math.sqrt(forza * densita_lineare), 2)],
            f"La velocità dipende da tensione e massa per metro: v = √(F / μ) = √({numero_it(forza)} : {numero_it(densita_lineare)}) = {numero_it(v)} m/s.",
            ['La velocità dell\'onda su una corda è v = √(F / μ).', f'F / μ = {numero_it(forza)} : {numero_it(densita_lineare)} = {numero_it(round(forza / densita_lineare, 1))}.', f'v = {numero_it(v)} m/s.'],
            forma(i),
        )

    # 16. frequenza da periodo in millisecondi
    for i, t_ms in enumerate(b.campione([2, 4, 5, 10, 20, 25, 40, 50, 100, 125, 200, 250], 20)):
        f = round(1000 / t_ms, 2)
        arg.quantita(
            f"Un'onda ha periodo di {numero_it(t_ms)} ms. Quanto vale la sua frequenza?",
            f, 'Hz',
            [round(t_ms, 1), round(1000 * t_ms, 1), round(f * 2, 2), round(f / 2, 3)],
            f"{numero_it(t_ms)} ms = {numero_it(round(t_ms / 1000, 4))} s, quindi f = 1 / T = 1 : {numero_it(round(t_ms / 1000, 4))} = {numero_it(f)} Hz.",
            ['Porta il periodo in secondi: 1 ms = 0,001 s.', f'T = {numero_it(round(t_ms / 1000, 4))} s.', f'f = 1 / T = {numero_it(f)} Hz.'],
            forma(i),
        )

    # 17. battimenti
    for i, (f1, f2) in enumerate(b.campione([(f1, f2) for f1 in (440, 442, 445, 450, 880) for f2 in (436, 440, 448, 452, 884) if f1 != f2], 20)):
        battimento = abs(f1 - f2)
        arg.quantita(
            f"Due diapason vibrano a {numero_it(f1)} Hz e {numero_it(f2)} Hz. Quante pulsazioni al secondo si sentono?",
            battimento, 'Hz',
            [f1 + f2, f1, f2, round((f1 + f2) / 2, 1)],
            f"La frequenza di battimento è la differenza fra le due frequenze: |{numero_it(f1)} − {numero_it(f2)}| = {numero_it(battimento)} Hz.",
            ['I battimenti nascono dalla sovrapposizione di due onde vicine.', f'f_battimento = |f₁ − f₂| = |{numero_it(f1)} − {numero_it(f2)}|.', f'Si sentono {numero_it(battimento)} pulsazioni al secondo.'],
            forma(i),
        )

    # 18. concettuali aggiuntive
    altri = [
        ('La velocità del suono nell\'aria a 20 °C è circa:',
         '340 m/s',
         ['3,0×10⁸ m/s', '1500 m/s', '34 m/s'],
         'Nell\'aria il suono viaggia a circa 340 m/s; in acqua sale a circa 1500 m/s.'),
        ('Il timbro di uno strumento dipende da:',
         'Dall\'insieme delle armoniche che accompagnano la nota fondamentale',
         ['Dalla sola ampiezza', 'Dalla sola frequenza fondamentale', 'Dalla velocità del suono'],
         'Due strumenti che suonano la stessa nota hanno la stessa frequenza fondamentale ma armoniche diverse.'),
        ('La frequenza di un\'onda sonora è determinata da:',
         'La sorgente che la produce',
         ['Il mezzo in cui viaggia', 'L\'ampiezza dell\'onda', 'La forma del locale'],
         'La sorgente fissa quante oscillazioni al secondo; il mezzo cambia la velocità e quindi la lunghezza d\'onda.'),
        ('La soglia di udibilità umana va da circa:',
         '20 Hz a 20 000 Hz',
         ['0 Hz a 100 Hz', '1000 Hz a 100 000 Hz', '20 000 Hz a 200 000 Hz'],
         'Sotto i 20 Hz ci sono gli infrasuoni, sopra i 20 kHz gli ultrasuoni.'),
        ('Un\'onda stazionaria si forma quando:',
         'Due onde uguali viaggiano in direzioni opposte e si sovrappongono',
         ['Una sola onda si propaga', 'Due onde hanno frequenze molto diverse', 'L\'onda esce dal mezzo'],
         'L\'interferenza fra onda incidente e riflessa crea nodi e ventri fissi.'),
        ('Se la frequenza di un\'onda raddoppia, con la stessa velocità la lunghezza d\'onda:',
         'Si dimezza',
         ['Raddoppia', 'Resta uguale', 'Quadruplica'],
         'λ = v / f: a velocità costante lunghezza d\'onda e frequenza sono inversamente proporzionali.'),
        ('Il suono si trasmette più velocemente:',
         'Nell\'acciaio',
         ['Nell\'aria', 'Nel vuoto', 'Nell\'acqua'],
         'Nei solidi le particelle sono più vicine e le vibrazioni si trasmettono prima: nell\'acciaio il suono supera i 5000 m/s.'),
        ('La riflessione di un\'onda su una parete rigida produce:',
         'Un\'onda riflessa con la stessa frequenza',
         ['Un\'onda di frequenza doppia', 'La scomparsa dell\'onda', 'Un\'onda più veloce'],
         'La frequenza dipende dalla sorgente e non cambia nella riflessione; cambiano direzione e fase.'),
    ]
    for domanda, giusta, sbagliate, spiegazione in altri:
        arg.scelta(
            domanda,
            [giusta] + sbagliate,
            giusta,
            spiegazione,
            ['Rileggi le relazioni v = λ f e T = 1/f.', 'Distingui frequenza (sorgente) e velocità (mezzo).', 'Pensa a come si sommano due onde.'],
        )

    return arg
