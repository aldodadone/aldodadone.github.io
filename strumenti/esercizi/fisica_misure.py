"""Misure e unità: 200 esercizi (13 a scelta + 7 a completamento per generatore)."""

from comune import numero_it


def aggiungi(b):
    rng = b.rng
    arg = b.argomento(
        'misure',
        'Misure e unità',
        'Biennio',
        'Equivalenze, notazione scientifica, densità, errore percentuale, ordini di grandezza.',
    )

    def forma(i):
        return 'scelta' if i < 13 else 'completamento'

    # 1. km/h -> m/s
    for i, kmh in enumerate(b.campione(range(18, 200, 9), 20)):
        v = round(kmh / 3.6, 2)
        arg.quantita(
            f"Un veicolo viaggia a {kmh} km/h. Quanto vale la sua velocità in metri al secondo?",
            v,
            'm/s',
            [round(v * 2, 2), round(v / 2, 2), kmh, round(v / 10, 3)],
            f"Si divide per 3,6: {kmh} : 3,6 ≈ {numero_it(v)} m/s.",
            [
                '1 km/h = 1000 m : 3600 s ≈ 0,2778 m/s.',
                'Per passare da km/h a m/s si divide per 3,6.',
                f'{kmh} : 3,6 ≈ {numero_it(v)} m/s.',
            ],
            forma(i),
        )

    # 2. cm -> m
    for i, cm in enumerate(b.campione(range(12, 500, 7), 20)):
        m = round(cm / 100, 3)
        arg.quantita(
            f"Un tavolo è lungo {cm} cm. Quanto vale la lunghezza in metri?",
            m,
            'm',
            [round(cm / 10, 3), round(cm * 100, 1), round(cm / 1000, 4), round(cm / 10000, 5)],
            f"{cm} cm = {cm} : 100 = {numero_it(m)} m.",
            [
                '1 m = 100 cm, quindi si divide per 100.',
                f'{cm} : 100 = {numero_it(m)} m.',
                'Il centimetro è un sottomultiplo del metro: 10 mm = 1 cm, 100 cm = 1 m.',
            ],
            forma(i),
        )

    # 3. g -> kg
    for i, g in enumerate(b.campione(range(120, 5000, 37), 20)):
        kg = round(g / 1000, 3)
        arg.quantita(
            f"Una confezione pesa {g} g. Quanto vale la massa in chilogrammi?",
            kg,
            'kg',
            [round(g / 100, 3), round(g * 1000, 1), round(g / 10000, 4), round(g / 10, 2)],
            f"{g} g = {g} : 1000 = {numero_it(kg)} kg.",
            [
                '1 kg = 1000 g, quindi si divide per 1000.',
                f'{g} : 1000 = {numero_it(kg)} kg.',
                'Il grammo è la millesima parte del chilogrammo.',
            ],
            forma(i),
        )

    # 4. minuti -> secondi
    for i, minuti in enumerate(b.campione(range(3, 95, 3), 20)):
        s = minuti * 60
        arg.quantita(
            f"Un esperimento dura {minuti} minuti. Quanto vale la durata in secondi?",
            s,
            's',
            [minuti * 100, minuti * 30, minuti * 3600, minuti],
            f"Ogni minuto vale 60 s: {minuti} · 60 = {s} s.",
            [
                '1 minuto = 60 secondi.',
                f'{minuti} · 60 = {s} s.',
                'Per passare da minuti a ore, invece, si divide per 60.',
            ],
            forma(i),
        )

    # 5. litri -> decimetri cubi
    for i, litri in enumerate(b.campione(range(2, 90, 4), 20)):
        dm3 = litri
        arg.quantita(
            f"Una bottiglia contiene {litri} L di acqua. A quanti decimetri cubi corrispondono?",
            dm3,
            'dm³',
            [litri * 10, round(litri / 10, 3), litri * 1000, round(litri / 1000, 5)],
            f"1 L = 1 dm³, quindi {litri} L = {litri} dm³.",
            [
                'Il litro è definito come il volume di un decimetro cubo.',
                f'Quindi {litri} L corrispondono a {litri} dm³.',
                'In metri cubi sarebbe 1 L = 0,001 m³.',
            ],
            forma(i),
        )

    # 6. notazione scientifica
    for i, n in enumerate(b.campione(range(120000, 9800000, 370000), 20)):
        esponente = len(str(n)) - 1
        mantissa = round(n / 10 ** esponente, 3)
        giusta = f'{numero_it(mantissa)}×10^{esponente}'
        arg.scelta(
            f"Qual è la scrittura corretta del numero {n:,} in notazione scientifica?".replace(',', ' '),
            [
                giusta,
                f'{numero_it(mantissa)}×10^{esponente + 1}',
                f'{numero_it(mantissa)}×10^{esponente - 1}',
                f'{numero_it(mantissa * 10, 1)}×10^{esponente}',
                f'{numero_it(mantissa)}×10^{-esponente}',
            ],
            giusta,
            f'In notazione scientifica si scrive un numero fra 1 e 10 moltiplicato per una potenza di dieci: {giusta}.',
            [
                'Si sposta la virgola fino a lasciare una sola cifra diversa da zero prima di essa.',
                f'Contando gli spostamenti si ottiene l\'esponente: {esponente}.',
                f'Il numero diventa {giusta}.',
            ],
        )

    # 7. densità
    for i, (massa, volume) in enumerate(b.campione([(m, v) for m in (120, 250, 380, 450, 600, 750, 890, 1200, 1500, 2400) for v in (40, 50, 80, 100, 120, 150, 200)], 20)):
        densita = round(massa / volume, 3)
        arg.quantita(
            f"Un campione di {massa} g occupa un volume di {volume} cm³. Qual è la sua densità?",
            densita,
            'g/cm³',
            [round(volume / massa, 3), round(massa * volume, 1), round(densita * 10, 2), round(densita / 10, 3)],
            f"ρ = m / V = {massa} : {volume} = {numero_it(densita)} g/cm³.",
            [
                'La densità è la massa per unità di volume: ρ = m / V.',
                f'ρ = {massa} : {volume}.',
                f'ρ = {numero_it(densita)} g/cm³.',
            ],
            forma(i),
        )

    # 8. massa da densità e volume
    for i, (densita, volume) in enumerate(b.campione([(d, v) for d in (0.7, 0.92, 1.0, 2.7, 7.9, 8.9, 11.3) for v in (20, 50, 100, 200, 250, 500)], 20)):
        massa = round(densita * volume, 2)
        arg.quantita(
            f"Un corpo di densità {numero_it(densita)} g/cm³ ha un volume di {volume} cm³. Quanto vale la sua massa?",
            massa,
            'g',
            [round(volume / densita, 2), round(densita + volume, 2), round(massa * 10, 2), round(massa / 10, 3)],
            f"m = ρ · V = {numero_it(densita)} · {volume} = {numero_it(massa)} g.",
            [
                'Dalla definizione di densità ρ = m / V si ricava m = ρ · V.',
                f'm = {numero_it(densita)} · {volume}.',
                f'm = {numero_it(massa)} g.',
            ],
            forma(i),
        )

    # 9. errore percentuale
    for i, (misurato, vero) in enumerate(b.campione([(m, v) for m in (19, 21, 48, 51, 95, 103, 198, 205, 490, 515) for v in (20, 50, 100, 200, 500)], 20)):
        errore = round(abs(misurato - vero) / vero * 100, 2)
        arg.quantita(
            f"Una misura dà {misurato} cm al posto del valore vero di {vero} cm. Qual è l'errore percentuale?",
            errore,
            '%',
            [round(abs(misurato - vero), 2), round(abs(misurato - vero) / misurato * 100, 2), round(errore * 10, 2), round(errore / 10, 3)],
            f"Errore assoluto {abs(misurato - vero)} cm su {vero}: {abs(misurato - vero)} : {vero} · 100 = {numero_it(errore)}%.",
            [
                'L\'errore assoluto è la differenza fra valore misurato e valore vero.',
                f'Qui vale |{misurato} − {vero}| = {abs(misurato - vero)} cm.',
                f'In percentuale: {abs(misurato - vero)} : {vero} · 100 = {numero_it(errore)}%.',
            ],
            forma(i),
        )

    # 10. ordine di grandezza, concettuale
    casi = [
        ('un granello di sabbia', '10⁻³ m', ['10⁻⁶ m', '10⁻¹ m', '1 m', '10³ m']),
        ('un campo da calcio', '10² m', ['10⁰ m', '10⁴ m', '10⁻² m', '10⁶ m']),
        ('l\'altezza di una persona', '10⁰ m', ['10⁻² m', '10² m', '10⁻⁴ m', '10⁴ m']),
        ('il diametro di un atomo', '10⁻¹⁰ m', ['10⁻⁵ m', '10⁻¹⁵ m', '10⁻²⁰ m', '10⁰ m']),
        ('la distanza Terra-Sole', '10¹¹ m', ['10⁸ m', '10¹⁵ m', '10⁵ m', '10²⁰ m']),
        ('lo spessore di un capello', '10⁻⁴ m', ['10⁻¹ m', '10⁻⁷ m', '10² m', '10⁻² m']),
        ("la lunghezza di un'automobile", '10⁰ m', ['10⁻¹ m', '10¹ m', '10³ m', '10⁻³ m']),
        ('il raggio della Terra', '10⁷ m', ['10⁴ m', '10¹⁰ m', '10² m', '10¹³ m']),
        ('una molecola d\'acqua', '10⁻⁹ m', ['10⁻³ m', '10⁻¹⁵ m', '10⁰ m', '10⁻⁶ m']),
    ]
    for oggetto, giusta, sbagliate in casi:
        arg.scelta(
            f"Qual è l'ordine di grandezza di {oggetto}?",
            [giusta] + sbagliate,
            giusta,
            f"L'ordine di grandezza di {oggetto} è {giusta}.",
            [
                'L\'ordine di grandezza è la potenza di dieci più vicina alla misura.',
                f'Per {oggetto} si usa {giusta}.',
                'Serve a confrontare grandezze molto diverse senza guardare le cifre.',
            ],
        )

    # 11. equivalenze con i prefissi del SI
    for i in range(11):
        if i < 6:
            valore = [2, 5, 12, 20, 45, 75][i]
            giusta = f'{numero_it(valore * 1000)} W'
            arg.scelta(
                f"A quanti watt corrispondono {valore} kW?",
                [giusta, f'{numero_it(valore / 1000, 4)} W', f'{numero_it(valore * 100)} W', f'{numero_it(valore)} W', f'{numero_it(valore * 10000)} W'],
                giusta,
                f"Il prefisso kilo vale 1000: {valore} kW = {numero_it(valore * 1000)} W.",
                [
                    'kilo (k) significa mille, quindi 1 kW = 1000 W.',
                    f'{valore} kW = {valore} · 1000 W.',
                    f'Il risultato è {numero_it(valore * 1000)} W.',
                ],
            )
        else:
            valore = [3, 8, 15, 24, 60][i - 6]
            giusta = f'{numero_it(valore / 10, 3)} cm'
            arg.scelta(
                f"A quanti centimetri corrispondono {valore} mm?",
                [giusta, f'{numero_it(valore * 10)} cm', f'{numero_it(valore)} cm', f'{numero_it(valore / 100, 4)} cm', f'{numero_it(valore * 100)} cm'],
                giusta,
                f"Il millimetro è la decima parte del centimetro: {valore} mm = {numero_it(valore / 10, 3)} cm.",
                [
                    '10 mm formano 1 cm.',
                    f'Quindi si divide per 10: {valore} : 10 = {numero_it(valore / 10, 3)}.',
                    f'{valore} mm = {numero_it(valore / 10, 3)} cm.',
                ],
            )

    return arg
