"""Cinematica: 200 esercizi (13 a scelta + 7 a completamento per generatore)."""

import math

from comune import numero_it


def aggiungi(b):
    rng = b.rng
    arg = b.argomento(
        'cinematica',
        'Cinematica',
        'Biennio',
        'Velocità, accelerazione, moto uniforme e uniformemente accelerato, caduta libera.',
    )

    def forma(i):
        return 'scelta' if i < 13 else 'completamento'

    # 1. moto uniforme: s = v t
    for i, (v, t) in enumerate(b.campione([(v, t) for v in range(5, 45, 5) for t in (2, 3, 4, 5, 6, 8, 10, 12, 15, 20)], 20)):
        s = v * t
        arg.quantita(
            f"Un ciclista procede a velocità costante di {v} m/s per {numero_it(t)} s. Quanti metri percorre?",
            s, 'm',
            [v * t * 2, round(v / t, 2), v + t, s / 2],
            f"Nel moto uniforme s = v · t = {v} · {numero_it(t)} = {numero_it(s)} m.",
            ['Velocità costante significa accelerazione nulla.', 's = v · t.', f's = {v} · {numero_it(t)} = {numero_it(s)} m.'],
            forma(i),
        )

    # 2. moto uniforme: t = s / v
    for i, (v, t) in enumerate(b.campione([(v, t) for v in (2, 4, 5, 8, 10, 12, 15, 20, 25, 30) for t in (3, 4, 5, 6, 8, 10, 12, 15, 20, 25)], 20)):
        s = v * t
        arg.quantita(
            f"Un treno viaggia a {v} m/s e deve percorrere {numero_it(s)} m. Quanto tempo impiega?",
            t, 's',
            [s * v, round(s / (v * 2), 2), round(v / s, 3), s - v],
            f"Da s = v t ricavo t = s / v = {numero_it(s)} : {v} = {numero_it(t)} s.",
            ['Il tempo è lo spazio diviso la velocità.', f't = {numero_it(s)} : {v}.', f't = {numero_it(t)} s.'],
            forma(i),
        )

    # 3. frenata uniforme: tempo di arresto
    for i, (kmh, metri) in enumerate(b.campione([
        (90, 50), (72, 40), (108, 60), (54, 30), (36, 25), (126, 70), (90, 75),
        (72, 60), (108, 90), (54, 45), (36, 20), (126, 105), (90, 100), (72, 30),
        (108, 45), (54, 20), (36, 15), (126, 50), (90, 40), (72, 50),
    ], 20)):
        v = round(kmh / 3.6, 2)
        t = round(2 * metri / v, 2)
        arg.quantita(
            f"Un'auto che viaggia a {numero_it(kmh)} km/h frena con decelerazione costante e si ferma in {numero_it(metri)} m. Quanto tempo impiega a fermarsi?",
            t, 's',
            [round(metri / v, 2), round(v / metri, 3), round(2 * metri / kmh, 3), round(metri / kmh, 3)],
            f"{numero_it(kmh)} km/h = {numero_it(v)} m/s. In frenata uniforme la velocità media è metà di quella iniziale: t = s : (v/2) = 2 · {numero_it(metri)} : {numero_it(v)} ≈ {numero_it(t)} s.",
            ['Prima porta la velocità in m/s: si divide per 3,6.', f'v = {numero_it(v)} m/s, quindi la velocità media in frenata è {numero_it(round(v / 2, 2))} m/s.', f't = {numero_it(metri)} : {numero_it(round(v / 2, 2))} ≈ {numero_it(t)} s.'],
            forma(i),
        )

    # 4. accelerazione media
    for i, (v0, v, t) in enumerate(b.campione([(v0, v, t) for v0 in (0, 5, 10, 15, 20) for v in (10, 20, 25, 30, 40) for t in (2, 4, 5, 8, 10) if v > v0], 20)):
        a = round((v - v0) / t, 2)
        arg.quantita(
            f"Un'auto passa da {v0} m/s a {v} m/s in {numero_it(t)} s. Qual è la sua accelerazione media?",
            a, 'm/s²',
            [round((v + v0) / t, 2), v - v0, round((v - v0) * t, 2), round(a * 2, 2)],
            f"a = Δv / Δt = ({v} − {v0}) : {numero_it(t)} = {numero_it(a)} m/s².",
            ['L\'accelerazione è la variazione di velocità divisa per il tempo.', f'Δv = {v} − {v0} = {v - v0} m/s.', f'a = {v - v0} : {numero_it(t)} = {numero_it(a)} m/s².'],
            forma(i),
        )

    # 5. decollo: tempo per raggiungere la velocità di stacco
    for i, (a, v) in enumerate(b.campione([
        (2.5, 75), (3, 72), (2, 60), (4, 80), (2.5, 50), (1.5, 60), (5, 75), (3, 90),
        (4, 60), (2, 90), (1.5, 45), (5, 100), (2, 80), (3, 60), (4, 100), (2.5, 100),
        (1.5, 90), (5, 60), (2, 70), (3, 75),
    ], 20)):
        t = round(v / a, 2)
        arg.quantita(
            f"Un aereo parte da fermo con accelerazione costante di {numero_it(a)} m/s² e deve raggiungere {numero_it(v)} m/s per staccarsi. Quanto tempo resta a terra?",
            t, 's',
            [round(v * a, 1), round(a / v, 3), round(2 * v / a, 2), round(v / (2 * a), 2)],
            f"Partendo da fermo vale v = a t, quindi t = v : a = {numero_it(v)} : {numero_it(a)} = {numero_it(t)} s.",
            ['Con v₀ = 0 la velocità cresce come v = a · t.', f't = {numero_it(v)} : {numero_it(a)}.', f't = {numero_it(t)} s.'],
            forma(i),
        )

    # 6. s = v0 t + ½ a t², parte da fermo
    for i, (a, t) in enumerate(b.campione([(a, t) for a in (2, 4, 5, 6, 8, 10) for t in (2, 3, 4, 5, 6, 8, 10)], 20)):
        s = round(0.5 * a * t * t, 2)
        arg.quantita(
            f"Un corpo parte da fermo con accelerazione costante di {a} m/s² per {numero_it(t)} s. Quanto spazio percorre?",
            s, 'm',
            [a * t, round(a * t / 2, 2), round(a * t * t, 2), round(s / 2, 2)],
            f"Da fermo s = ½ a t² = 0,5 · {a} · {numero_it(t)}² = {numero_it(s)} m.",
            ['La legge oraria è s = v₀ t + ½ a t², qui v₀ = 0.', f's = ½ · {a} · {numero_it(t)}².', f's = {numero_it(s)} m.'],
            forma(i),
        )

    # 7. v² = v0² + 2 a s
    for i, (v0, a, s) in enumerate(b.campione([(10, 5, 30), (5, 3, 25), (10, 1, 150), (15, 5, 25), (20, 10, 10), (0, 8, 25), (12, 4, 40), (10, 2, 75), (25, 5, 25), (5, 8, 15), (30, 5, 30)], 11)):
        v = round(math.sqrt(v0 * v0 + 2 * a * s), 2)
        arg.quantita(
            f"Un corpo passa da {v0} m/s a una velocità v con accelerazione {a} m/s² su {numero_it(s)} m. Quanto vale v?",
            v, 'm/s',
            [round(v0 + a * s, 2), round(math.sqrt(2 * a * s), 2), round(v * 2, 2), round(v / 2, 2)],
            f"v² = v₀² + 2 a s = {v0 * v0} + {2 * a * s} = {v0 * v0 + 2 * a * s}, quindi v = {numero_it(v)} m/s.",
            ['Uso v² = v₀² + 2 a s, la legge senza il tempo.', f'v² = {v0}² + 2 · {a} · {numero_it(s)}.', f'v = √{v0 * v0 + 2 * a * s} = {numero_it(v)} m/s.'],
            forma(i),
        )

    # 8. caduta libera: tempo
    for i, (h, t) in enumerate(b.campione([(4.9, 1), (19.6, 2), (44.1, 3), (78.4, 4), (122.5, 5), (11.0, 1.5), (30.0, 2.47), (60.0, 3.5), (15.0, 1.75), (24.5, 2.24)], 20)):
        arg.quantita(
            f"Un sasso cade da fermo da {numero_it(h)} m, senza attrito (g = 9,8 m/s²). Quanto tempo impiega?",
            t, 's',
            [round(t * 2, 2), round(t / 2, 2), round(h / 9.8, 2), round(math.sqrt(h / 4.9) / 2, 2)],
            f"Da s = ½ g t² si ricava t = √(2s/g) = √({numero_it(2 * h)} : 9,8) ≈ {numero_it(t)} s.",
            ['La caduta libera da fermo segue s = ½ g t².', f't = √(2 · {numero_it(h)} : 9,8).', f't ≈ {numero_it(t)} s.'],
            forma(i),
        )

    # 9. caduta libera: altezza dalla velocità d'impatto
    for i, v in enumerate(b.campione([10, 14, 20, 24.5, 30, 7, 12, 16, 18, 22, 28, 35], 20)):
        h = round(v * v / (2 * 9.8), 1)
        arg.quantita(
            f"Un sasso arriva al suolo a {numero_it(v)} m/s, partendo da fermo (g = 9,8 m/s²). Da che altezza è caduto?",
            h, 'm',
            [round(v / 9.8, 2), round(v * v / 9.8, 1), round(v * 9.8, 1), round(v * v / (4 * 9.8), 1)],
            f"Da v² = 2 g h ricavo h = v² : (2g) = {numero_it(v * v)} : 19,6 ≈ {numero_it(h)} m.",
            ['Nella caduta libera v² = 2 g h.', f'h = {numero_it(v * v)} : 19,6.', f'h ≈ {numero_it(h)} m.'],
            forma(i),
        )

    # 10. velocità media su due tappe
    for i, (s1, t1, s2, t2) in enumerate(b.campione([(60, 1, 40, 0.5), (30, 1, 60, 2), (20, 0.5, 40, 1), (90, 2, 30, 1), (50, 1, 50, 0.25), (40, 0.5, 60, 1.5), (120, 2, 60, 1), (10, 0.25, 30, 0.75)], 20)):
        v = round((s1 + s2) / (t1 + t2), 2)
        arg.quantita(
            f"Un ciclista percorre {s1} km in {numero_it(t1)} h e poi {s2} km in {numero_it(t2)} h. Qual è la velocità media sull'intero percorso?",
            v, 'km/h',
            [round((s1 / t1 + s2 / t2) / 2, 2), round((s1 + s2) / max(t1, t2), 2), round(s1 / t1, 2), round((s2 - s1) / (t1 + t2), 2)],
            f"La media è spazio totale diviso tempo totale: ({s1} + {s2}) : ({numero_it(t1)} + {numero_it(t2)}) = {numero_it(v)} km/h.",
            ['Non è la media delle due velocità: conta lo spazio totale sul tempo totale.', f'Spazio: {s1} + {s2} = {s1 + s2} km; tempo: {numero_it(t1 + t2)} h.', f'v = {s1 + s2} : {numero_it(t1 + t2)} ≈ {numero_it(v)} km/h.'],
            forma(i),
        )

    return arg
