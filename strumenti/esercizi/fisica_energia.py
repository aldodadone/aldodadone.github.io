"""Lavoro ed energia: 200 esercizi (13 a scelta + 7 a completamento per generatore)."""

import math

from comune import numero_it


def aggiungi(b):
    rng = b.rng
    arg = b.argomento(
        'energia',
        'Lavoro ed energia',
        'Triennio',
        'Lavoro, potenza, energia cinetica e potenziale, conservazione, rendimento.',
    )

    def forma(i):
        return 'scelta' if i < 13 else 'completamento'

    # 1. L = F s cos α
    for i, (f, s, grado) in enumerate(b.campione([(f, s, g) for f in (20, 30, 40, 50, 60, 80, 100) for s in (2, 3, 4, 5, 6, 8, 10) for g in (0, 60)], 20)):
        coseno = 1.0 if grado == 0 else 0.5
        lavoro = round(f * s * coseno, 1)
        angolo = 'parallela allo spostamento' if grado == 0 else 'inclinata di 60° rispetto allo spostamento'
        arg.quantita(
            f"Una forza di {numero_it(f)} N, {angolo}, sposta un corpo di {numero_it(s)} m. Quanto lavoro compie?",
            lavoro, 'J',
            [round(f * s, 1), round(f * s * coseno / 2, 1), round(f * s * 2, 1), round(f / s, 2)],
            f"L = F · s · cos α = {f} · {numero_it(s)} · {numero_it(coseno)} = {numero_it(lavoro)} J.",
            [f'Con forza {angolo}, cos α = {numero_it(coseno)}.', f'L = F · s · cos α = {f} · {numero_it(s)} · {numero_it(coseno)}.', f'L = {numero_it(lavoro)} J.'],
            forma(i),
        )

    # 2. energia cinetica
    for i, (m, v) in enumerate(b.campione([(m, v) for m in (1, 2, 3, 4, 5, 6, 8, 10, 12, 20) for v in (2, 3, 4, 5, 6, 8, 10)], 20)):
        k = round(0.5 * m * v * v, 1)
        arg.quantita(
            f"Quanta energia cinetica ha un corpo di {numero_it(m)} kg che si muove a {numero_it(v)} m/s?",
            k, 'J',
            [round(m * v * v, 1), round(m * v, 1), round(0.5 * m * v, 1), round(k / 2, 1)],
            f"K = ½ m v² = 0,5 · {m} · {v}² = {numero_it(k)} J.",
            ['K = ½ m v².', f'v² = {v}² = {v * v} (m/s)².', f'K = 0,5 · {m} · {v * v} = {numero_it(k)} J.'],
            forma(i),
        )

    # 3. spazio di frenata dall'energia cinetica
    for i, (m, v, f) in enumerate(b.campione([
        (m, v, f) for m in (1000, 1200, 1500) for v in (15, 20, 25, 30) for f in (4000, 6000, 8000)
    ], 20)):
        cinetica = round(0.5 * m * v * v, 0)
        s = round(cinetica / f, 2)
        arg.quantita(
            f"Un'auto di {numero_it(m)} kg che viaggia a {numero_it(v)} m/s frena con una forza costante di {numero_it(f)} N. Quanto spazio percorre prima di fermarsi?",
            s, 'm',
            [cinetica, round(m * v * v / f, 2), round(f / m, 2), round(v * v / (2 * f), 4)],
            f"L'energia cinetica è K = ½ m v² = {numero_it(cinetica, 0)} J e il lavoro frenante F · s la annulla: s = K : F = {numero_it(cinetica, 0)} : {numero_it(f)} = {numero_it(s)} m.",
            ['Il lavoro della forza frenante deve uguagliare l\'energia cinetica.', f'K = ½ · {numero_it(m)} · {numero_it(v)}² = {numero_it(cinetica, 0)} J.', f's = {numero_it(cinetica, 0)} : {numero_it(f)} = {numero_it(s)} m.'],
            forma(i),
        )

    # 4. potenza
    for i, (lavoro, t) in enumerate(b.campione([(l, t) for l in (100, 200, 300, 400, 500, 600, 900, 1200, 1500) for t in (2, 3, 4, 5, 6, 10, 12, 15, 20)], 20)):
        p = round(lavoro / t, 1)
        arg.quantita(
            f"Una macchina compie un lavoro di {numero_it(lavoro)} J in {numero_it(t)} s. Qual è la sua potenza media?",
            p, 'W',
            [lavoro * t, round(lavoro / (t * 2), 1), round(t / lavoro, 3), round(p * 2, 1)],
            f"P = L / t = {numero_it(lavoro)} : {numero_it(t)} = {numero_it(p)} W.",
            ['La potenza è il lavoro diviso il tempo: P = L / t.', f'P = {numero_it(lavoro)} : {numero_it(t)}.', f'P = {numero_it(p)} W.'],
            forma(i),
        )

    # 5. potenza per sollevare un carico
    for i, (m, h, t) in enumerate(b.campione([
        (m, h, t) for m in (50, 100, 150, 200, 300) for h in (3, 5, 8, 10) for t in (5, 10, 20)
    ], 20)):
        lavoro = round(m * 9.8 * h, 1)
        p = round(lavoro / t, 1)
        arg.quantita(
            f"Un montacarichi solleva un carico di {numero_it(m)} kg a {numero_it(h)} m in {numero_it(t)} s. Qual è la potenza media sviluppata (g = 9,8 m/s²)?",
            p, 'W',
            [lavoro, round(m * h / t, 1), round(m * 9.8 / t, 1), round(p / 2, 1)],
            f"Il lavoro è quello del peso: L = m g h = {numero_it(m)} · 9,8 · {numero_it(h)} = {numero_it(lavoro)} J; P = L : t = {numero_it(lavoro)} : {numero_it(t)} = {numero_it(p)} W.",
            ['La potenza è lavoro diviso tempo, e qui il lavoro è m g h.', f'L = {numero_it(m)} · 9,8 · {numero_it(h)} = {numero_it(lavoro)} J.', f'P = {numero_it(lavoro)} : {numero_it(t)} = {numero_it(p)} W.'],
            forma(i),
        )

    # 6. energia potenziale
    for i, (m, h) in enumerate(b.campione([(m, h) for m in (1, 2, 3, 4, 5, 6, 8, 10, 12, 15, 20) for h in (2, 3, 4, 5, 6, 8, 10, 12)], 20)):
        u = round(m * 9.8 * h, 1)
        arg.quantita(
            f"Quanta energia potenziale gravitazionale ha un corpo di {numero_it(m)} kg sollevato di {numero_it(h)} m (g = 9,8 m/s²)?",
            u, 'J',
            [round(m * h, 1), round(m * 9.8, 1), round(u / 2, 1), round(u * 2, 1)],
            f"U = m g h = {m} · 9,8 · {numero_it(h)} = {numero_it(u)} J.",
            ['U = m g h, misurata rispetto al livello di partenza.', f'U = {m} · 9,8 · {numero_it(h)}.', f'U = {numero_it(u)} J.'],
            forma(i),
        )

    # 7. conservazione: v = √(2 g h)
    for i, h in enumerate(b.campione([5, 10, 20, 45, 80, 11.25, 7.2, 30, 60, 3.2, 16.2, 24.2], 20)):
        v = round(math.sqrt(2 * 9.8 * h), 2)
        arg.quantita(
            f"Un corpo cade da {numero_it(h)} m partendo da fermo, senza attrito (g = 9,8 m/s²). Con che velocità arriva a terra?",
            v, 'm/s',
            [round(math.sqrt(9.8 * h), 2), round(v * 2, 2), round(h / 9.8, 2), round(v / 2, 2)],
            f"Tutta l'energia potenziale diventa cinetica: v = √(2 g h) = √(19,6 · {numero_it(h)}) ≈ {numero_it(v)} m/s.",
            ['m g h = ½ m v², la massa si semplifica.', 'v = √(2 g h).', f'v = √(2 · 9,8 · {numero_it(h)}) ≈ {numero_it(v)} m/s.'],
            forma(i),
        )

    # 8. rendimento
    for i, (assorbita, utile) in enumerate(b.campione([(500, 300), (800, 240), (1200, 300), (2000, 500), (400, 100), (1000, 250), (1500, 600), (2500, 1000), (3000, 900), (600, 150)], 20)):
        rendimento = round(utile / assorbita * 100, 1)
        arg.quantita(
            f"Una macchina assorbe {numero_it(assorbita)} J e ne converte in lavoro utile {numero_it(utile)} J. Qual è il rendimento in percentuale?",
            rendimento, '%',
            [round(assorbita / utile, 2), round((assorbita - utile) / assorbita * 100, 1), round(rendimento * 2, 1), round(assorbita - utile, 1)],
            f"η = energia utile / energia assorbita = {numero_it(utile)} / {numero_it(assorbita)} = {numero_it(round(utile / assorbita, 3))}, cioè {numero_it(rendimento)}%.",
            ['Il rendimento è il rapporto fra energia utile e energia fornita.', f'η = {numero_it(utile)} / {numero_it(assorbita)}.', f'In percentuale: {numero_it(rendimento)}%.'],
            forma(i),
        )

    # 9. costo dell'energia elettrica
    for i, (kw, ore, giorni, prezzo) in enumerate(b.campione([
        (1.2, 6, 30, 0.25), (2.0, 4, 30, 0.25), (0.8, 8, 30, 0.20), (1.5, 5, 30, 0.30),
        (0.06, 5, 30, 0.25), (2.2, 3, 30, 0.25), (1.0, 10, 30, 0.20), (0.5, 12, 30, 0.25),
        (3.0, 2, 30, 0.30), (0.9, 7, 30, 0.25),
    ], 10)):
        kwh = round(kw * ore * giorni, 2)
        costo = round(kwh * prezzo, 2)
        arg.quantita(
            f"Un apparecchio da {numero_it(kw)} kW resta acceso {numero_it(ore)} h al giorno per {numero_it(giorni)} giorni. Quanto spendi, se l'energia costa {numero_it(prezzo)} €/kWh?",
            costo, '€',
            [kwh, round(costo * 2, 2), round(costo / 2, 2), round(kw * ore, 2)],
            f"Energia: {numero_it(kw)} kW · {numero_it(ore)} h · {numero_it(giorni)} giorni = {numero_it(kwh)} kWh; costo = {numero_it(kwh)} · {numero_it(prezzo)} = {numero_it(costo)} €.",
            ['Prima si calcola l\'energia in chilowattora, poi si moltiplica per il prezzo.', f'E = {numero_it(kw)} · {numero_it(ore)} · {numero_it(giorni)} = {numero_it(kwh)} kWh.', f'Costo = {numero_it(kwh)} · {numero_it(prezzo)} = {numero_it(costo)} €.'],
            forma(i),
        )

    # 10. concettuali
    casi = [
        ('Una forza agisce perpendicolarmente allo spostamento del corpo. Quanto lavoro compie?',
         'Lavoro nullo',
         ['Lavoro massimo', 'Lavoro uguale alla forza', 'Lavoro negativo uguale al peso'],
         'Con α = 90° il coseno vale 0: L = F s cos 90° = 0. È il caso della forza centripeta.'),
        ('Quando l\'energia meccanica di un corpo si conserva?',
         'Quando agiscono solo forze conservative e l\'attrito è trascurabile',
         ['Quando il corpo è fermo', 'Quando il corpo accelera', 'Sempre, in ogni caso'],
         'L\'energia meccanica resta costante solo se non compiono lavoro forze non conservative: l\'attrito la dissipa in calore.'),
        ('Un corpo sale lungo una guida liscia e poi torna indietro. Dove ha l\'energia cinetica massima?',
         'In basso, al punto di partenza',
         ['In alto, al punto più elevato', 'A metà salita', 'In nessun punto: è costante'],
         'Salendo l\'energia cinetica diventa potenziale, scendendo succede il contrario: giù la velocità è massima.'),
        ('Una forza di 10 N applicata per 2 m compie 20 J. Se lo stesso lavoro viene fatto in metà tempo, la potenza:',
         'Raddoppia',
         ['Dimezza', 'Resta uguale', 'Quadruplica'],
         'P = L / t: a parità di lavoro, dimezzando il tempo la potenza raddoppia.'),
        ('Che cosa misura il watt?',
         'La potenza, cioè l\'energia trasferita in un secondo',
         ['L\'energia totale', 'La forza applicata', 'La quantità di moto'],
         '1 W = 1 J/s: è l\'energia trasferita ogni secondo.'),
        ('Un motore con rendimento del 100% sarebbe:',
         'Impossibile per una macchina termica reale',
         ['Normale per qualsiasi motore', 'Un motore molto potente', 'Un motore molto veloce'],
         'Una parte dell\'energia si dissipa sempre in calore per attrito: il rendimento reale è sempre minore di 1.'),
        ('L\'energia cinetica di un\'auto raddoppia se la sua velocità:',
         'Aumenta di √2 volte',
         ['Raddoppia', 'Diventa un quarto', 'Resta uguale'],
         'K = ½ m v²: per raddoppiare K serve v² doppio, quindi v moltiplicata per √2.'),
        ('L\'unità di misura del lavoro nel SI è:',
         'Il joule (J)',
         ['Il watt (W)', 'Il newton (N)', 'Il pascal (Pa)'],
         '1 J = 1 N · m: il watt misura la potenza, il newton la forza.'),
        ('Un corpo cade da un\'altezza doppia, sempre da fermo. Arriva a terra con velocità:',
         '√2 volte maggiore',
         ['Doppia', 'Quadrupla', 'La stessa'],
         'v = √(2 g h): raddoppiando h, v cresce di √2.'),
        ('Se compi lo stesso lavoro in un tempo doppio, la potenza:',
         'Dimezza',
         ['Raddoppia', 'Resta uguale', 'Quadruplica'],
         'P = L / t: a parità di lavoro, raddoppiando il tempo la potenza si dimezza.'),
    ]
    for domanda, giusta, sbagliate, spiegazione in casi:
        arg.scelta(
            domanda,
            [giusta] + sbagliate,
            giusta,
            spiegazione,
            ['Rileggi la definizione di lavoro e potenza.', 'Controlla il ruolo dell\'angolo fra forza e spostamento.', 'Per la conservazione conta se le forze sono conservative.'],
        )

    return arg
