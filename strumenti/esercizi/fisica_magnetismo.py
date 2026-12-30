"""Magnetismo: 200 esercizi (13 a scelta + 7 a completamento per generatore)."""

import math

from comune import numero_it


def aggiungi(b):
    rng = b.rng
    arg = b.argomento(
        'magnetismo',
        'Magnetismo',
        'Triennio',
        'Campo magnetico, forza su un filo, flusso, induzione, trasformatore.',
    )

    def forma(i):
        return 'scelta' if i < 13 else 'completamento'

    # 1. F = B I L
    for i, (b_field, corrente, lunghezza) in enumerate(b.campione([(bb, c, l) for bb in (0.1, 0.2, 0.4, 0.5, 0.8, 1.0) for c in (1, 2, 3, 4, 5) for l in (0.2, 0.4, 0.5, 1.0)], 20)):
        f = round(b_field * corrente * lunghezza, 2)
        arg.quantita(
            f"Un filo lungo {numero_it(lunghezza)} m, perpendicolare a un campo di {numero_it(b_field)} T, è percorso da {numero_it(corrente)} A. Quanto vale la forza su di esso?",
            f, 'N',
            [round(b_field * corrente / lunghezza, 2), round(f * 2, 2), round(f / 2, 2), round(b_field + corrente + lunghezza, 2)],
            f"F = B I L = {numero_it(b_field)} · {numero_it(corrente)} · {numero_it(lunghezza)} = {numero_it(f)} N.",
            ['Con il filo perpendicolare al campo, F = B · I · L.', f'F = {numero_it(b_field)} · {numero_it(corrente)} · {numero_it(lunghezza)}.', f'F = {numero_it(f)} N.'],
            forma(i),
        )

    # 2. forza magnetica su una carica in moto
    for i, (carica, velocita, campo_b) in enumerate(b.campione([
        (1, 2, 0.2), (1, 5, 0.4), (2, 3, 0.5), (2, 8, 0.2), (3, 2, 0.4), (3, 5, 0.5),
        (4, 3, 0.2), (4, 8, 0.4), (5, 2, 0.5), (5, 5, 0.2), (1, 8, 0.5), (2, 2, 0.4),
    ], 12)):
        forza = round(carica * velocita * campo_b, 2)
        arg.quantita(
            f"Una carica di {numero_it(carica)} mC attraversa a {numero_it(velocita)} km/s un campo magnetico di {numero_it(campo_b)} T, perpendicolarmente alle linee di campo. Quanto vale la forza magnetica su di essa?",
            forza, 'N',
            [round(carica * velocita, 2), round(carica * campo_b, 3), round(velocita * campo_b, 1), round(velocita / carica * campo_b, 2)],
            f"In unità del SI q = {numero_it(carica)}×10⁻³ C e v = {numero_it(velocita)}×10³ m/s: F = q v B = {numero_it(carica)}×10⁻³ · {numero_it(velocita)}×10³ · {numero_it(campo_b)} = {numero_it(forza)} N.",
            ['La forza di Lorentz è F = q v B quando velocità e campo sono perpendicolari.', f'q = {numero_it(carica)}×10⁻³ C e v = {numero_it(velocita)}×10³ m/s.', f'F = {numero_it(forza)} N.'],
            forma(i),
        )

    # 3. legge di Faraday
    for i, (delta, t) in enumerate(b.campione([(d, t) for d in (0.2, 0.4, 0.6, 1.0, 2.0, 4.0) for t in (0.1, 0.2, 0.5, 1.0, 2.0)], 20)):
        fem = round(delta / t, 2)
        arg.quantita(
            f"In una spira il flusso magnetico cambia di {numero_it(delta)} Wb in {numero_it(t)} s. Quanto vale la forza elettromotrice indotta?",
            fem, 'V',
            [round(delta * t, 2), round(fem * 2, 2), round(delta + t, 2), round(t / delta, 2)],
            f"Legge di Faraday: f.e.m. = ΔΦ / Δt = {numero_it(delta)} : {numero_it(t)} = {numero_it(fem)} V.",
            ['La f.e.m. indotta è la variazione di flusso diviso il tempo.', f'ΔΦ/Δt = {numero_it(delta)} : {numero_it(t)}.', f'f.e.m. = {numero_it(fem)} V.'],
            forma(i),
        )

    # 4. trasformatore
    for i, (v1, n1, n2) in enumerate(b.campione([(v1, n1, n2) for v1 in (120, 220, 240) for n1 in (1000, 1100, 1200) for n2 in (100, 50, 200, 25)], 20)):
        v2 = round(v1 * n2 / n1, 1)
        arg.quantita(
            f"Un trasformatore ha {numero_it(n1)} spire nel primario a {numero_it(v1)} V e {numero_it(n2)} spire nel secondario. Quanto vale la tensione in uscita?",
            v2, 'V',
            [round(v1 * n1 / n2, 1), round(v1 + n2, 1), round(v2 * 2, 1), round(v2 / 2, 1)],
            f"V₂ = V₁ · N₂ / N₁ = {numero_it(v1)} · {numero_it(n2)} / {numero_it(n1)} = {numero_it(v2)} V.",
            ['Nel trasformatore ideale le tensioni stanno come le spire.', f'V₂ = {numero_it(v1)} · {numero_it(n2)} / {numero_it(n1)}.', f'V₂ = {numero_it(v2)} V.'],
            forma(i),
        )

    # 5. flusso magnetico con la spira inclinata
    for i, (campo_b, area, angolo) in enumerate(b.campione([
        (bb, a, ang) for bb in (0.2, 0.4, 0.5, 0.8, 1.0) for a in (0.1, 0.2, 0.5) for ang in (30, 45, 60)
    ], 20)):
        # l'angolo è fra il campo e il piano della spira: conta il seno (coseno dell'angolo con la normale)
        seno = math.sin(math.radians(angolo))
        flusso = round(campo_b * area * seno * 1000, 1)
        arg.quantita(
            f"Il piano di una spira di area {numero_it(area)} m² forma un angolo di {numero_it(angolo)}° con un campo magnetico di {numero_it(campo_b)} T. Quanto vale il flusso che la attraversa? Rispondi in mWb.",
            flusso, 'mWb',
            [round(campo_b * area * math.cos(math.radians(angolo)) * 1000, 1), round(campo_b * area * 1000, 1), round(flusso * 2, 1), flusso / 2],
            f"La normale alla spira forma con il campo un angolo di 90° − {numero_it(angolo)}° = {numero_it(90 - angolo)}°. Φ = B A cos {numero_it(90 - angolo)}° = {numero_it(campo_b)} · {numero_it(area)} · {numero_it(round(seno, 3))} ≈ {numero_it(flusso)} mWb.",
            ['Nella formula Φ = B A cos θ l\'angolo θ è fra il campo e la normale alla spira, non fra il campo e la spira.', f'θ = 90° − {numero_it(angolo)}° = {numero_it(90 - angolo)}° e cos {numero_it(90 - angolo)}° = {numero_it(round(seno, 3))}.', f'B A = {numero_it(campo_b)} · {numero_it(area)} = {numero_it(round(campo_b * area, 3))} Wb.', f'Poiché 1 Wb = 1000 mWb: Φ ≈ {numero_it(flusso)} mWb.'],
            forma(i),
        )

    # 6. campo di un filo rettilineo
    for i, (corrente, raggio) in enumerate(b.campione([(c, r) for c in (10, 20, 30, 40, 50) for r in (0.05, 0.1, 0.2, 0.25)], 20)):
        campo_t = round(2e-7 * corrente / raggio, 8)
        campo = round(campo_t * 1e6, 2)
        arg.quantita(
            f"Quanto vale il campo magnetico a {numero_it(raggio)} m da un filo rettilineo percorso da {numero_it(corrente)} A? Rispondi in μT.",
            campo, 'μT',
            [round(campo * 2, 2), round(campo / 2, 2), round(campo * raggio, 2), round(2e-7 * corrente * raggio * 1e6, 4)],
            f"B = μ₀ I / (2π r) = 2×10⁻⁷ · {numero_it(corrente)} / {numero_it(raggio)} = {numero_it(campo)}×10⁻⁶ T = {numero_it(campo)} μT.",
            ['μ₀ / (2π) = 2×10⁻⁷ N/A².', f'B = 2×10⁻⁷ · {numero_it(corrente)} : {numero_it(raggio)}.', f'B ≈ {numero_it(campo)} μT.'],
            forma(i),
        )

    # 7. forza fra due fili paralleli percorsi da corrente
    for i, (i1, i2, distanza) in enumerate(b.campione([
        (2, 3, 0.05), (5, 5, 0.1), (8, 10, 0.2), (10, 5, 0.05),
        (20, 15, 0.5), (2, 10, 0.2), (5, 15, 0.05), (10, 10, 0.1),
    ], 8)):
        forza = round(2e-7 * i1 * i2 / distanza * 1e6, 1)
        arg.quantita(
            f"Due fili paralleli, distanti {numero_it(distanza)} m, sono percorsi da correnti di {numero_it(i1)} A e {numero_it(i2)} A nello stesso verso. Quanto vale la forza per metro fra loro? Rispondi in μN/m.",
            forza, 'μN/m',
            [round(2e-7 * i1 * i2 / distanza * 1e9, 1), round(2e-7 * i1 * i2 * distanza * 1e6, 2), round(forza / 2, 1), round(2e-7 * (i1 + i2) / distanza * 1e6, 2)],
            f"F/L = μ₀ I₁ I₂ / (2π d) = 2×10⁻⁷ · {numero_it(i1)} · {numero_it(i2)} : {numero_it(distanza)} = {numero_it(round(2e-7 * i1 * i2 / distanza * 1e6, 2))} μN/m.",
            ['μ₀ / (2π) = 2×10⁻⁷ N/A².', f'F/L = 2×10⁻⁷ · {numero_it(i1)} · {numero_it(i2)} : {numero_it(distanza)}.', f'In μN/m: {numero_it(forza)} μN/m.'],
            forma(i),
        )

    # 8-11. scelte concettuali
    casi = [
        ('Come sono le linee del campo magnetico attorno a un filo rettilineo percorso da corrente?',
         'Circonferenze concentriche al filo, sempre più rade allontanandosi',
         ['Rette parallele al filo', 'Rette che partono dal filo come raggi', 'Non esiste campo attorno al filo'],
         'Il campo forma circonferenze attorno al filo; l\'intensità cala con la distanza secondo B = μ₀ I / (2π r).'),
        ('Spezzi un magnete a barra in due. Che cosa ottieni?',
         'Due magneti, ciascuno con un polo nord e un polo sud',
         ['Un pezzo con solo il nord e uno con solo il sud', 'Due pezzi smagnetizzati', 'Un magnete e un pezzo di ferro'],
         'Non esistono poli magnetici isolati: ogni frammento acquista un nord e un sud.'),
        ('In quale caso in una spira si genera una corrente indotta?',
         'Quando il flusso magnetico che la attraversa cambia nel tempo',
         ['Quando la spira è ferma in un campo costante', 'Quando la spira è di materiale isolante', 'Quando non c\'è campo magnetico'],
         'Serve una variazione di flusso: muovendo la spira, ruotandola o variando il campo.'),
        ('Qual è l\'unità di misura del campo magnetico nel SI?',
         'Tesla (T)',
         ['Weber (Wb)', 'Henry (H)', 'Coulomb (C)'],
         'Il campo si misura in tesla; il weber misura il flusso magnetico.'),
        ('Quale di questi materiali viene attirato con forza da un magnete?',
         'Il ferro',
         ['Il rame', 'L\'alluminio', 'La plastica'],
         'Il ferro è ferromagnetico: i suoi domini si allineano nel campo esterno.'),
        ('Perché l\'ago di una bussola si orienta verso nord?',
         'Perché si allinea con il campo magnetico terrestre',
         ['Perché è attirato dal Polo Nord come da una calamita di ferro', 'Perché ruota con la rotazione terrestre', 'Perché il nord è più freddo'],
         'La Terra si comporta come un grande magnete: l\'ago libero di ruotare si dispone lungo le sue linee di campo.'),
        ('Se raddoppi la corrente in un filo, il campo magnetico a una certa distanza:',
         'Raddoppia',
         ['Dimezza', 'Resta uguale', 'Diventa un quarto'],
         'B è proporzionale alla corrente: B = μ₀ I / (2π r).'),
        ('Se raddoppi la distanza da un filo percorso da corrente, il campo magnetico:',
         'Dimezza',
         ['Raddoppia', 'Resta uguale', 'Diventa un quarto'],
         'Il campo di un filo va come 1/r: raddoppiando r, B si dimezza.'),
        ('Una calamita spezzata in quattro pezzi dà:',
         'Quattro magneti completi, ciascuno con due poli',
         ['Quattro poli nord separati', 'Un solo magnete e tre pezzi di ferro', 'Quattro pezzi non magnetici'],
         'I poli magnetici si presentano sempre in coppia, anche nei frammenti.'),
        ('Il funzionamento del trasformatore si basa:',
         'Sull\'induzione elettromagnetica fra due avvolgimenti',
         ['Sull\'attrito fra i fili', 'Sul riscaldamento dei fili', 'Sulla legge di Coulomb fra le spire'],
         'La corrente alternata nel primario genera un flusso variabile che induce una f.e.m. nel secondario.'),
    ]
    for domanda, giusta, sbagliate, spiegazione in casi:
        arg.scelta(
            domanda,
            [giusta] + sbagliate,
            giusta,
            spiegazione,
            ['Rileggi le regole del campo magnetico e dell\'induzione.', 'Controlla come cambia il campo con la distanza e con la corrente.', 'Il campo magnetico non ha poli isolati.'],
        )

    # 8. campo al centro di una spira
    for i, (corrente, raggio) in enumerate(b.campione([(c, r) for c in (1, 2, 3, 5, 8, 10, 20) for r in (0.05, 0.1, 0.2, 0.5)], 20)):
        campo = round(0.6283 * corrente / raggio, 2)
        arg.quantita(
            f"Una spira circolare di raggio {numero_it(raggio)} m è percorsa da {numero_it(corrente)} A. Quanto vale il campo magnetico al centro? Rispondi in μT.",
            campo, 'μT',
            [round(0.6283 * corrente * raggio, 3), round(campo * 2, 2), round(campo / 2, 2), round(0.6283 * raggio / corrente, 3)],
            f"B = μ₀ I / (2 R) = 2π×10⁻⁷ · {numero_it(corrente)} : {numero_it(raggio)} = {numero_it(campo)}×10⁻⁶ T = {numero_it(campo)} μT.",
            ['Al centro di una spira B = μ₀ I / (2R).', f'2π×10⁻⁷ · {numero_it(corrente)} : {numero_it(raggio)} = {numero_it(round(2 * 3.14159265e-7 * corrente / raggio * 1e6, 2))} μT.', f'B ≈ {numero_it(campo)} μT.'],
            forma(i),
        )

    # 9. f.e.m. di una sbarra in movimento
    for i, (campo_b, lunghezza, velocita) in enumerate(b.campione([(bb, l, v) for bb in (0.2, 0.5, 1.0) for l in (0.2, 0.5, 1.0) for v in (1, 2, 4, 5, 10)], 20)):
        fem = round(campo_b * lunghezza * velocita, 2)
        arg.quantita(
            f"Una sbarra lunga {numero_it(lunghezza)} m si muove a {numero_it(velocita)} m/s perpendicolare a un campo magnetico di {numero_it(campo_b)} T. Quanto vale la f.e.m. indotta?",
            fem, 'V',
            [round(campo_b * lunghezza / velocita, 3), round(fem * 2, 2), round(fem / 2, 2), round(campo_b + lunghezza + velocita, 2)],
            f"La sbarra spazza area e taglia le linee di campo: f.e.m. = B L v = {numero_it(campo_b)} · {numero_it(lunghezza)} · {numero_it(velocita)} = {numero_it(fem)} V.",
            ['Una sbarra che si muove in un campo genera una f.e.m. pari a B L v.', f'f.e.m. = {numero_it(campo_b)} · {numero_it(lunghezza)} · {numero_it(velocita)}.', f'f.e.m. = {numero_it(fem)} V.'],
            forma(i),
        )

    # 10. corrente nel secondario del trasformatore
    for i, (corrente, n1, n2) in enumerate(b.campione([(c, n1, n2) for c in (1, 2, 4, 5, 10) for n1 in (1000, 1200) for n2 in (50, 100, 200, 400)], 20)):
        i2 = round(corrente * n1 / n2, 2)
        arg.quantita(
            f"Nel primario di un trasformatore ideale, con {numero_it(n1)} spire, passano {numero_it(corrente)} A. Quanta corrente circola nel secondario da {numero_it(n2)} spire?",
            i2, 'A',
            [round(corrente * n2 / n1, 3), round(i2 * 2, 2), round(i2 / 2, 2), round(corrente + n1 - n2, 1)],
            f"Nel trasformatore ideale la potenza resta uguale: I₂ = I₁ · N₁ / N₂ = {numero_it(corrente)} · {numero_it(n1)} : {numero_it(n2)} = {numero_it(i2)} A.",
            ['La potenza si conserva: V₁ I₁ = V₂ I₂.', f'Con le spire I₂ = I₁ · N₁ / N₂ = {numero_it(corrente)} · {numero_it(n1)} : {numero_it(n2)}.', f'I₂ = {numero_it(i2)} A.'],
            forma(i),
        )

    # 11. campo di un solenoide
    for i, (spire, lunghezza, corrente) in enumerate(b.campione([(n, l, c) for n in (500, 1000, 2000, 3000) for l in (0.5, 1.0) for c in (1, 2, 5)], 20)):
        campo = round(1.2566e-3 * (spire / lunghezza) * corrente, 2)
        arg.quantita(
            f"Un solenoide ha {numero_it(spire)} spire su una lunghezza di {numero_it(lunghezza)} m ed è percorso da {numero_it(corrente)} A. Quanto vale il campo al suo interno? Rispondi in mT.",
            campo, 'mT',
            [round(1.2566e-3 * spire * lunghezza * corrente, 2), round(campo * 2, 2), round(campo / 2, 2), round(1.2566e-3 * corrente / (spire / lunghezza), 6)],
            f"B = μ₀ n I, con n = {numero_it(spire)} : {numero_it(lunghezza)} = {numero_it(round(spire / lunghezza, 0), 0)} spire al metro: B ≈ {numero_it(campo)} mT.",
            ['Dentro un solenoide lungo B = μ₀ n I, con n spire per metro.', f'n = {numero_it(spire)} : {numero_it(lunghezza)} = {numero_it(round(spire / lunghezza, 0), 0)} spire/m.', f'B ≈ {numero_it(campo)} mT.'],
            forma(i),
        )

    # 12. forza su un filo inclinato rispetto al campo
    for i, (campo_b, corrente, lunghezza, angolo) in enumerate(b.campione([(bb, c, l, a) for bb in (0.2, 0.4, 0.5, 1.0) for c in (1, 2, 4) for l in (0.5, 1.0) for a in (30, 45, 60)], 20)):
        f = round(campo_b * corrente * lunghezza * math.sin(math.radians(angolo)), 2)
        arg.quantita(
            f"Un filo lungo {numero_it(lunghezza)} m, percorso da {numero_it(corrente)} A, forma un angolo di {numero_it(angolo)}° con un campo magnetico di {numero_it(campo_b)} T. Quanto vale la forza?",
            f, 'N',
            [round(campo_b * corrente * lunghezza, 2), round(f * 2, 2), round(f / 2, 2), round(campo_b + corrente + lunghezza, 2)],
            f"F = B I L sin θ = {numero_it(campo_b)} · {numero_it(corrente)} · {numero_it(lunghezza)} · sin {numero_it(angolo)}° ≈ {numero_it(f)} N.",
            ['Se il filo non è perpendicolare al campo vale F = B I L sin θ.', f'B I L = {numero_it(round(campo_b * corrente * lunghezza, 2))} N.', f'Moltiplicando per sin {numero_it(angolo)}° si ottiene {numero_it(f)} N.'],
            forma(i),
        )

    # 13. concettuali aggiuntive
    altri = [
        ('La regola della mano destra serve a trovare:',
         'La direzione della forza su un filo percorso da corrente',
         ['Il valore della carica elettrica', 'La resistenza del filo', 'La frequenza della corrente'],
         'Con le dita nel verso della corrente e il palmo verso il campo, il pollice indica la forza.'),
        ('Il campo magnetico dentro un solenoide lungo percorso da corrente è:',
         'Quasi uniforme e parallelo all\'asse',
         ['Nullo', 'Massimo sulle pareti', 'Radiale verso l\'esterno'],
         'Lontano dagli estremi il campo di un solenoide è uniforme, diretto lungo l\'asse.'),
        ('La forza di Lorentz su una carica ferma in un campo magnetico è:',
         'Nulla',
         ['Massima', 'Diretta lungo il campo', 'Pari al peso della carica'],
         'Serve una carica in movimento: F = q v B sin θ, e con v = 0 la forza è nulla.'),
        ('Aumentando il numero di spire di un solenoide, a parità di corrente, il campo interno:',
         'Aumenta',
         ['Diminuisce', 'Resta uguale', 'Si annulla'],
         'B = μ₀ n I: più spire per metro significano campo più intenso.'),
        ('La corrente indotta in una spira si oppone alla variazione di flusso per:',
         'La legge di Lenz',
         ['La legge di Ohm', 'La legge di Coulomb', 'La legge di Stevino'],
         'La legge di Lenz spiega il verso della corrente indotta: il suo campo si oppone alla variazione che l\'ha generata.'),
        ('Un trasformatore che alza la tensione:',
         'Ha più spire nel secondario e abbassa la corrente',
         ['Ha meno spire nel secondario e alza la corrente', 'Non cambia la corrente', 'Funziona solo in corrente continua'],
         'La potenza si conserva: se la tensione aumenta, la corrente diminuisce nello stesso rapporto.'),
        ('Il campo magnetico terrestre è prodotto:',
         'Dai movimenti di materiale conduttore nel nucleo',
         ['Dalla rotazione delle nuvole', 'Dai poli geografici', 'Dall\'attrito dell\'atmosfera'],
         'Correnti nel nucleo liquido generano il campo, come in una grande dinamo.'),
        ('Se il flusso magnetico attraverso una spira resta costante nel tempo, la f.e.m. indotta:',
         'È nulla',
         ['È massima', 'Cresce nel tempo', 'Dipende dall\'area'],
         'La f.e.m. dipende dalla variazione di flusso: senza variazione non c\'è induzione.'),
    ]
    for domanda, giusta, sbagliate, spiegazione in altri:
        arg.scelta(
            domanda,
            [giusta] + sbagliate,
            giusta,
            spiegazione,
            ['Rileggi le formule del campo magnetico e dell\'induzione.', 'Controlla il verso con la regola della mano destra.', 'Ricorda che la f.e.m. nasce da una variazione di flusso.'],
        )

    return arg
