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

    # 1. velocità media con unità da convertire
    for i, (km, minuti) in enumerate(b.campione([
        (1.5, 5), (3, 10), (6, 12), (9, 15), (12, 20), (18, 30), (2.4, 8), (4.5, 9),
        (7.2, 12), (15, 18), (24, 20), (30, 25), (0.9, 3), (5.4, 6), (10.8, 9),
        (36, 40), (45, 50), (54, 60), (21, 14), (8.1, 6),
    ], 20)):
        v = round(km * 1000 / (minuti * 60), 2)
        arg.quantita(
            f"Un'auto percorre {numero_it(km)} km in {numero_it(minuti)} min. Qual è la sua velocità media in metri al secondo?",
            v, 'm/s',
            [round(km / minuti, 3), round(km * 1000 / minuti, 2), round(minuti * 60 / (km * 1000), 4), round(km / (minuti * 60), 4)],
            f"{numero_it(km)} km sono {numero_it(km * 1000, 0)} m e {numero_it(minuti)} min sono {numero_it(minuti * 60, 0)} s: v = {numero_it(km * 1000, 0)} : {numero_it(minuti * 60, 0)} ≈ {numero_it(v)} m/s.",
            ['Porta spazio e tempo nella stessa unità prima di dividere.', f'{numero_it(km)} km = {numero_it(km * 1000, 0)} m e {numero_it(minuti)} min = {numero_it(minuti * 60, 0)} s.', f'v = {numero_it(km * 1000, 0)} : {numero_it(minuti * 60, 0)} ≈ {numero_it(v)} m/s.'],
            forma(i),
        )

    # 2. superficie in metri quadri da lati in centimetri
    for i, (lato1, lato2) in enumerate(b.campione([
        (120, 80), (150, 90), (60, 45), (200, 100), (80, 60), (240, 120), (90, 50),
        (110, 70), (300, 200), (45, 20), (180, 90), (250, 80), (70, 40), (160, 120),
        (220, 110), (100, 75), (55, 40), (140, 60), (320, 150), (85, 60),
    ], 20)):
        primo = round(lato1 / 100, 3)
        secondo = round(lato2 / 100, 3)
        area = round(primo * secondo, 3)
        arg.quantita(
            f"Un tavolo rettangolare misura {numero_it(lato1)} cm per {numero_it(lato2)} cm. Quanto vale la sua superficie in metri quadri?",
            area, 'm²',
            [round(lato1 * lato2, 0), round(lato1 * lato2 / 1000, 2), round((lato1 + lato2) / 100, 3), round(lato1 * lato2 / 100, 2)],
            f"Ogni lato va portato in metri: {numero_it(primo)} m · {numero_it(secondo)} m = {numero_it(area)} m².",
            ['1 m = 100 cm, ma 1 m² = 10 000 cm²: con l\'area non si divide per 100.', f'{numero_it(lato1)} cm = {numero_it(primo)} m e {numero_it(lato2)} cm = {numero_it(secondo)} m.', f'A = {numero_it(primo)} · {numero_it(secondo)} = {numero_it(area)} m².'],
            forma(i),
        )

    # 3. densità in unità del SI
    for i, (massa_g, volume_cm3) in enumerate(b.campione([
        (540, 200), (790, 100), (2260, 200), (500, 200), (250, 250), (180, 200),
        (230, 250), (1050, 100), (890, 100), (48, 200), (150, 300), (810, 300),
        (1560, 200), (425, 50), (1360, 100), (2150, 100), (6, 200), (140, 200),
        (460, 200), (355, 50),
    ], 20)):
        densita_gcm = round(massa_g / volume_cm3, 2)
        densita = round(densita_gcm * 1000, 0)
        arg.quantita(
            f"Un campione di {numero_it(massa_g)} g occupa un volume di {numero_it(volume_cm3)} cm³. Quanto vale la sua densità in kg/m³?",
            densita, 'kg/m³',
            [densita_gcm, round(densita_gcm / 1000, 4), round(densita_gcm * 100, 1), round(volume_cm3 / massa_g * 1000, 1)],
            f"ρ = {numero_it(massa_g)} : {numero_it(volume_cm3)} = {numero_it(densita_gcm)} g/cm³; poiché 1 g/cm³ vale 1000 kg/m³, ρ = {numero_it(densita, 0)} kg/m³.",
            ['Prima la densità in g/cm³, poi la conversione.', f'{numero_it(massa_g)} g : {numero_it(volume_cm3)} cm³ = {numero_it(densita_gcm)} g/cm³.', f'Moltiplicando per 1000: {numero_it(densita, 0)} kg/m³.'],
            forma(i),
        )

    # 4. durata di un fenomeno in secondi
    for i, (ora1, min1, ora2, min2) in enumerate(b.campione([
        (9, 40, 11, 5), (8, 15, 9, 45), (14, 20, 16, 10), (7, 50, 9, 20),
        (10, 5, 11, 35), (13, 30, 15, 0), (6, 45, 8, 15), (16, 10, 17, 55),
        (11, 25, 12, 40), (9, 0, 10, 30), (15, 40, 17, 25), (8, 55, 10, 10),
        (12, 15, 13, 45), (17, 20, 18, 50), (7, 5, 8, 35), (18, 45, 20, 15),
        (10, 50, 12, 20), (13, 5, 14, 35), (6, 30, 8, 0), (19, 15, 21, 0),
    ], 20)):
        durata = (ora2 * 3600 + min2 * 60) - (ora1 * 3600 + min1 * 60)
        arg.quantita(
            f"Un esperimento inizia alle {ora1}:{min1:02d} e finisce alle {ora2}:{min2:02d}. Quanto è durato, in secondi?",
            durata, 's',
            [durata // 60, (ora2 - ora1) * 3600, durata // 3600, durata * 60],
            f"La durata in minuti è {numero_it(durata // 60)} min, cioè {numero_it(durata // 60)} · 60 = {numero_it(durata)} s.",
            ['Conviene passare ai minuti e poi ai secondi.', f'Da {ora1}:{min1:02d} a {ora2}:{min2:02d} passano {numero_it(durata // 60)} minuti.', f'{numero_it(durata // 60)} · 60 = {numero_it(durata)} s.'],
            forma(i),
        )

    # 5. volume in litri da misure in metri
    for i, (lato1, lato2, altezza) in enumerate(b.campione([
        (25, 10, 2), (50, 20, 1.5), (20, 8, 1.2), (12, 5, 2), (4, 3, 2.5),
        (10, 6, 1.5), (2, 1.5, 0.8), (30, 15, 2), (6, 4, 1.5), (8, 5, 2),
        (3, 2, 1.5), (40, 20, 1.6), (15, 10, 1.8), (5, 4, 2.2), (1.2, 0.8, 0.5),
        (7, 5, 1.4), (18, 9, 2.5), (2.5, 2, 1), (9, 6, 1.2), (35, 12, 2),
    ], 20)):
        volume = round(lato1 * lato2 * altezza, 3)
        litri = round(volume * 1000, 0)
        arg.quantita(
            f"Una vasca misura {numero_it(lato1)} m per {numero_it(lato2)} m e contiene acqua fino a {numero_it(altezza)} m di altezza. Quanti litri contiene?",
            litri, 'L',
            [volume, round(volume * 100, 0), round(volume * 10, 1), round(volume / 1000, 5)],
            f"Volume: {numero_it(lato1)} · {numero_it(lato2)} · {numero_it(altezza)} = {numero_it(volume)} m³; ogni metro cubo vale 1000 L, quindi {numero_it(litri, 0)} L.",
            ['1 m³ = 1000 L, non 100.', f'V = {numero_it(lato1)} · {numero_it(lato2)} · {numero_it(altezza)} = {numero_it(volume)} m³.', f'{numero_it(volume)} · 1000 = {numero_it(litri, 0)} L.'],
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

    # 11. cifre significative e precisione delle misure
    casi_p = [
        ('Quante cifre significative ha la misura 0,0450 m?', 'Tre',
         ['Due', 'Quattro', 'Cinque'],
         'Gli zeri iniziali non contano, lo zero finale dopo la virgola sì: restano 4, 5 e 0.'),
        ('Quante cifre significative ha la misura 1,200 kg?', 'Quattro',
         ['Due', 'Tre', 'Sei'],
         'Anche gli zeri finali dopo la virgola sono significativi: dichiarano la precisione della bilancia.'),
        ('Qual è l\'arrotondamento di 3,14159 a tre cifre significative?', '3,14',
         ['3,1', '3,142', '3,1416'],
         'Servono tre cifre in tutto, 3, 1 e 4; la cifra successiva vale 1, quindi il valore resta 3,14.'),
        ('Una bilancia con sensibilità 0,1 g misura 24,3 g. Qual è l\'incertezza assoluta della misura?', '0,1 g',
         ['1 g', '0,01 g', '24,3 g'],
         'L\'incertezza di lettura è dello stesso ordine della sensibilità dello strumento, cioè 0,1 g.'),
        ('Una misura ripetuta dà 20,1 cm, 20,2 cm e 19,9 cm. Qual è il valore medio?', '20,07 cm',
         ['20,0 cm', '20,1 cm', '20,2 cm'],
         'La media è (20,1 + 20,2 + 19,9) : 3 = 60,2 : 3 ≈ 20,07 cm.'),
        ('Sommi 1,2 m e 0,345 m. Come va scritto il risultato con le cifre significative corrette?', '1,5 m',
         ['1,545 m', '1,54 m', '1,55 m'],
         'Nell\'addizione conta il numero di decimali: 1,2 ne ha uno solo, quindi il risultato si arrotonda ai decimi.'),
        ('Moltiplichi 2,5 cm per 3,20 cm. Quante cifre significative ha il risultato?', 'Due',
         ['Tre', 'Cinque', 'Una'],
         'Nella moltiplicazione vale il fattore con meno cifre significative: 2,5 ne ha due.'),
        ('Quale scrittura è in notazione scientifica corretta?', '6,02×10²³',
         ['60,2×10²²', '0,602×10²⁴', '602×10²¹'],
         'In notazione scientifica la mantissa è un numero fra 1 e 10: 6,02 va bene, 60,2 e 0,602 no.'),
        ('Un errore relativo vale 0,02. Quanto vale in percentuale?', '2%',
         ['0,02%', '20%', '200%'],
         'Si moltiplica per 100: 0,02 · 100 = 2%.'),
        ('Uno strumento misura 12,50 mm: che cosa indica lo zero finale?', 'Che la misura è precisa al centesimo di millimetro',
         ['Che la misura è sbagliata', 'Che il valore è esattamente 12,5 mm senza incertezza', 'Che lo strumento ha solo tre cifre'],
         'Le cifre significative dichiarano la precisione: 12,50 mm è più preciso di 12,5 mm.'),
        ('Arrotondando 0,007849 m a due cifre significative si ottiene:', '0,0078 m',
         ['0,0079 m', '0,008 m', '0,00785 m'],
         'Le cifre significative sono 7 e 8; la cifra successiva vale 4, quindi non si arrotonda per eccesso.'),
    ]
    for domanda, giusta, sbagliate, spiegazione in casi_p:
        arg.scelta(
            domanda,
            [giusta] + sbagliate,
            giusta,
            spiegazione,
            ['Le cifre significative dicono quanto è precisa la misura.', 'Gli zeri iniziali non contano mai; quelli finali dopo la virgola sì.', 'Nelle somme contano i decimali, nei prodotti le cifre significative.'],
        )

    return arg
