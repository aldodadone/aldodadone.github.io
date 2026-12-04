"""Fluidi: 200 esercizi (13 a scelta + 7 a completamento per generatore)."""

from comune import forme_numeriche, numero_it


def aggiungi(b):
    rng = b.rng
    arg = b.argomento(
        'fluidi',
        'Fluidi',
        'Triennio',
        'Pressione, legge di Stevino, spinta di Archimede, portata.',
    )

    def forma(i):
        return 'scelta' if i < 13 else 'completamento'

    # 1. pressione p = F / A
    for i, (f, area) in enumerate(b.campione([(f, a) for f in (100, 200, 300, 400, 500, 600, 800, 1000, 1200) for a in (0.02, 0.05, 0.1, 0.2, 0.25, 0.5)], 20)):
        p = round(f / area, 0)
        arg.quantita(
            f"Una forza di {numero_it(f)} N agisce su una superficie di {numero_it(area)} m². Quanto vale la pressione?",
            p, 'Pa',
            [round(f * area, 1), round(p * 2, 0), round(p / 2, 0), round(area / f, 5)],
            f"p = F / A = {numero_it(f)} : {numero_it(area)} = {numero_it(p)} Pa.",
            ['La pressione è la forza per unità di superficie: p = F / A.', f'p = {numero_it(f)} : {numero_it(area)}.', f'p = {numero_it(p)} Pa.'],
            forma(i),
        )

    # 2. legge di Stevino
    for i, h in enumerate(b.campione([0.5, 1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10], 20)):
        p = round(1000 * 9.8 * h, 0)
        arg.quantita(
            f"Quanto vale la pressione dell'acqua a una profondità di {numero_it(h)} m (ρ = 1000 kg/m³, g = 9,8 m/s²)?",
            p, 'Pa',
            [round(1000 * h, 1), round(1000 * 9.8, 1), round(p * 2, 0), round(p / 2, 0)],
            f"Legge di Stevino: p = ρ g h = 1000 · 9,8 · {numero_it(h)} = {numero_it(p)} Pa.",
            ['Nei liquidi la pressione cresce con la profondità: p = ρ g h.', f'p = 1000 · 9,8 · {numero_it(h)}.', f'p = {numero_it(p)} Pa.'],
            forma(i),
        )

    # 3. forza da pressione
    for i, (p, area) in enumerate(b.campione([(p, a) for p in (1000, 2000, 5000, 10000, 20000, 50000) for a in (0.01, 0.02, 0.05, 0.1, 0.2)], 20)):
        f = round(p * area, 1)
        arg.quantita(
            f"Su una superficie di {numero_it(area)} m² agisce una pressione di {numero_it(p)} Pa. Quanto vale la forza?",
            f, 'N',
            [round(p / area, 0), round(f * 2, 1), round(f / 2, 2), round(p * area * 10, 1)],
            f"Da p = F / A ricavo F = p · A = {numero_it(p)} · {numero_it(area)} = {numero_it(f)} N.",
            ['La pressione è forza per unità di area: p = F / A.', f'F = {numero_it(p)} · {numero_it(area)}.', f'F = {numero_it(f)} N.'],
            forma(i),
        )

    # 4. spinta di Archimede
    for i, (volume, densita) in enumerate(b.campione([(v, d) for v in (0.001, 0.002, 0.005, 0.01, 0.02, 0.05) for d in (1000, 800, 900, 1200)], 20)):
        spinta = round(densita * volume * 9.8, 2)
        arg.quantita(
            f"Un corpo di volume {numero_it(volume)} m³ è immerso in un liquido di densità {numero_it(densita)} kg/m³. Quanto vale la spinta di Archimede (g = 9,8 m/s²)?",
            spinta, 'N',
            [round(densita * volume, 2), round(spinta * 2, 2), round(spinta / 2, 2), round(volume / densita, 5)],
            f"La spinta è il peso del liquido spostato: S = ρ V g = {numero_it(densita)} · {numero_it(volume)} · 9,8 ≈ {numero_it(spinta)} N.",
            ['La spinta di Archimede è il peso del fluido spostato: S = ρ V g.', f'S = {numero_it(densita)} · {numero_it(volume)} · 9,8.', f'S ≈ {numero_it(spinta)} N.'],
            forma(i),
        )

    # 5. portata Q = V / t
    for i, (volume, t) in enumerate(b.campione([(v, t) for v in (1, 2, 3, 4, 5, 6, 8, 10) for t in (2, 4, 5, 10, 20)], 20)):
        portata = round(volume / t, 3)
        arg.quantita(
            f"Da un tubo escono {numero_it(volume)} m³ di acqua in {numero_it(t)} s. Quanto vale la portata?",
            portata, 'm³/s',
            [round(volume * t, 1), round(portata * 1000, 2), round(portata / 2, 3), round(t / volume, 3)],
            f"Portata: Q = V / t = {numero_it(volume)} : {numero_it(t)} = {numero_it(portata)} m³/s.",
            ['La portata è il volume di fluido che passa in un secondo: Q = V / t.', f'Q = {numero_it(volume)} : {numero_it(t)}.', f'Q = {numero_it(portata)} m³/s.'],
            forma(i),
        )

    # 6. portata Q = A v
    for i, (area, v) in enumerate(b.campione([(a, v) for a in (0.001, 0.002, 0.005, 0.01, 0.02, 0.05, 0.1) for v in (1, 2, 3, 4, 5, 10)], 20)):
        portata = round(area * v, 3)
        arg.quantita(
            f"L'acqua scorre a {numero_it(v)} m/s in un tubo di sezione {numero_it(area)} m². Quanto vale la portata?",
            portata, 'm³/s',
            [round(area / v, 3), round(area * v * 10, 2), round(portata / 10, 4), round(area + v, 2)],
            f"Q = A · v = {numero_it(area)} · {numero_it(v)} = {numero_it(portata)} m³/s.",
            ['La portata è sezione per velocità: Q = A · v.', f'Q = {numero_it(area)} · {numero_it(v)}.', f'Q = {numero_it(portata)} m³/s.'],
            forma(i),
        )

    # 7. barometro di mercurio
    for i, p_kpa in enumerate(b.campione(range(10, 210, 10), 20)):
        h_cm = round(p_kpa * 1000 / (13600 * 9.8) * 100, 1)
        arg.quantita(
            f"Un barometro a mercurio (ρ = 13 600 kg/m³) misura una pressione di {numero_it(p_kpa)} kPa. Quanto è alta la colonna di mercurio (g = 9,8 m/s²)? Rispondi in centimetri.",
            h_cm, 'cm',
            [round(p_kpa * 1000 / 13600 * 100, 1), round(p_kpa / (13600 * 9.8) * 100, 4), round(h_cm * 10, 1), round(h_cm / 10, 1)],
            f"La pressione è p = ρ g h, quindi h = p : (ρ g) = {numero_it(p_kpa * 1000, 0)} : 133 280 ≈ {numero_it(h_cm)} cm.",
            ['Da p = ρ g h ricavo l\'altezza: h = p / (ρ g).', f'p = {numero_it(p_kpa)} kPa = {numero_it(p_kpa * 1000, 0)} Pa.', f'h = {numero_it(p_kpa * 1000, 0)} : 133 280 ≈ {numero_it(h_cm)} cm.'],
            forma(i),
        )

    arg.completamento(
        "A quanti centimetri di mercurio corrisponde la pressione atmosferica standard di 101,3 kPa (ρ del mercurio = 13 600 kg/m³, g = 9,8 m/s²)?",
        forme_numeriche(76, 'cm'),
        "h = p : (ρ g) = 101 300 : 133 280 ≈ 0,76 m = 76 cm, cioè 760 mm di mercurio.",
        ['h = p / (ρ g), con la pressione in pascal.', '101 300 : 133 280 ≈ 0,76 m.', 'In centimetri: 76 cm, cioè 760 mm Hg.'],
    )

    # 8. pressione in atmosfere
    for i, p in enumerate(b.campione([101325, 202650, 50662, 10132, 1013250], 20)):
        atm = round(p / 101325, 2)
        arg.quantita(
            f"Una pressione di {numero_it(p)} Pa a quante atmosfere corrisponde (1 atm = 1,0×10⁵ Pa)?",
            atm, 'atm',
            [round(p / 1000, 2), round(atm * 10, 2), round(p * 100 / 101325, 2), round(101325 / p, 5)],
            f"1 atm ≈ 1,0×10⁵ Pa, quindi {numero_it(p)} : 101325 ≈ {numero_it(atm)} atm.",
            ['La pressione atmosferica vale circa 101 000 Pa.', f'p / 101325 = {numero_it(p)} : 101325.', f'≈ {numero_it(atm)} atm.'],
            forma(i),
        )

    # 9. concettuali
    casi = [
        ('Un palombaro immerso più in profondità sente una pressione:',
         'Maggiore, perché l\'acqua sopra di lui pesa di più',
         ['Minore, perché è più vicino al fondo', 'Uguale, la pressione non cambia', 'Nulla, l\'acqua lo protegge'],
         'La pressione idrostatica cresce con la profondità: p = ρ g h.'),
        ('Un corpo più denso dell\'acqua affonda perché:',
         'La spinta di Archimede è minore del suo peso',
         ['L\'acqua lo respinge verso il fondo', 'La sua massa aumenta in acqua', 'Non subisce nessuna forza'],
         'Se ρ del corpo è maggiore di quella del liquido, il peso supera la spinta e il corpo scende.'),
        ('Perché le navi di acciaio galleggiano?',
         'Perché il volume immerso sposta molta acqua e la spinta uguaglia il peso',
         ['Perché l\'acciaio è più leggero dell\'acqua', 'Perché il motore le tiene su', 'Perché sono ferme'],
         'La spinta di Archimede dipende dal volume immerso, non solo dal materiale: la nave cava sposta molta acqua.'),
        ('La pressione atmosferica a livello del mare vale circa:',
         '1,0×10⁵ Pa',
         ['1,0×10³ Pa', '1,0×10⁷ Pa', '1,0 Pa'],
         'L\'atmosfera produce una pressione di circa 101 000 Pa, pari a poco più di un bar.'),
        ('La pressione in un liquido fermo dipende da:',
         'Profondità e densità del liquido',
         ['Forma del recipiente', 'Quantità totale di liquido', 'Velocità di versamento'],
         'Per la legge di Stevino p = ρ g h dipende solo da densità e profondità.'),
        ('Se la sezione di un tubo raddoppia, con la stessa portata la velocità del fluido:',
         'Dimezza',
         ['Raddoppia', 'Resta uguale', 'Quadruplica'],
         'Q = A v: a portata costante, raddoppiando la sezione la velocità si dimezza.'),
        ('La pressione si misura in:',
         'Pascal (Pa)',
         ['Newton (N)', 'Joule (J)', 'Bar per metro'],
         '1 Pa = 1 N/m²: è la forza per unità di superficie.'),
        ('Un corpo galleggia quando:',
         'La sua densità media è minore di quella del liquido',
         ['La sua massa è maggiore del liquido', 'Il suo volume è nullo', 'La gravità è nulla'],
         'Galleggia se il peso del volume immerso eguaglia il peso del corpo: serve densità media minore.'),
        ('Perché la pressione sul fondo di un lago non dipende dalla forma del fondo?',
         'Perché dipende solo dalla profondità e dalla densità del liquido',
         ['Perché il fondo è sempre piano', 'Perché l\'acqua è incomprimibile', 'Perché la pressione è la stessa ovunque'],
         'La legge di Stevino p = ρ g h riguarda solo profondità e densità.'),
        ('Un fluido ideale in un tubo orizzontale con sezione minore:',
         'Scorre più veloce, per la stessa portata',
         ['Scorre più piano', 'Si ferma', 'Aumenta di pressione fino a fermarsi'],
         'Per la conservazione della portata Q = A v: sezione minore significa velocità maggiore.'),
    ]
    for domanda, giusta, sbagliate, spiegazione in casi:
        arg.scelta(
            domanda,
            [giusta] + sbagliate,
            giusta,
            spiegazione,
            ['Rileggi la legge di Stevino e il principio di Archimede.', 'Controlla le grandezze che compaiono nelle formule.', 'La pressione è forza per unità di area.'],
        )

    # 10. pressione assoluta a una certa profondità
    for i, (densita, h) in enumerate(b.campione([(d, h) for d in (1000, 1030) for h in (1, 2, 5, 10, 20)], 20)):
        p = round((101325 + densita * 9.8 * h) / 1000, 1)
        arg.quantita(
            f"Quanto vale la pressione assoluta a {numero_it(h)} m di profondità in un liquido di densità {numero_it(densita)} kg/m³ (p atmosferica = 1,0×10⁵ Pa, g = 9,8 m/s²)? Rispondi in kPa.",
            p, 'kPa',
            [round(densita * 9.8 * h / 1000, 1), round(101325 / 1000, 1), round(p * 2, 1), round(p / 10, 2)],
            f"p = p₀ + ρ g h = 101 325 + {numero_it(densita)} · 9,8 · {numero_it(h)} ≈ {numero_it(p)} kPa.",
            ['La pressione assoluta somma quella atmosferica e quella del liquido.', f'ρ g h = {numero_it(round(densita * 9.8 * h, 0), 0)} Pa.', f'p ≈ {numero_it(p)} kPa.'],
            forma(i),
        )

    # 11. forza dell'acqua su una superficie immersa
    for i, (densita, profondita, area) in enumerate(b.campione([
        (d, h, a) for d in (1000, 1030) for h in (5, 10, 20, 30) for a in (0.02, 0.05, 0.1)
    ], 16)):
        pressione = round(densita * 9.8 * profondita, 0)
        forza = round(pressione * area, 0)
        arg.quantita(
            f"Un oblò di {numero_it(area)} m² si trova a {numero_it(profondita)} m di profondità in un liquido di densità {numero_it(densita)} kg/m³. Quanto vale la forza che preme su di esso (g = 9,8 m/s²)?",
            forza, 'N',
            [pressione, round(densita * profondita * area, 1), round(forza / 2, 0), round(forza * 2, 0)],
            f"Prima la pressione: p = ρ g h = {numero_it(densita)} · 9,8 · {numero_it(profondita)} = {numero_it(pressione, 0)} Pa. Poi F = p · A = {numero_it(pressione, 0)} · {numero_it(area)} = {numero_it(forza, 0)} N.",
            ['La forza su una superficie è pressione per area.', f'p = ρ g h = {numero_it(pressione, 0)} Pa.', f'F = {numero_it(pressione, 0)} · {numero_it(area)} = {numero_it(forza, 0)} N.'],
            forma(i),
        )

    # 12. densità di un corpo che galleggia
    for i, (frazione, densita_liquido) in enumerate(b.campione([
        (0.88, 1030), (0.90, 1000), (0.92, 1000), (0.80, 1000), (0.75, 1030),
        (0.60, 1000), (0.50, 900), (0.95, 1030), (0.85, 1260), (0.70, 800),
        (0.65, 1030), (0.55, 900), (0.93, 1000), (0.45, 1260), (0.35, 900),
        (0.25, 800),
    ], 16)):
        densita = round(frazione * densita_liquido, 0)
        arg.quantita(
            f"Un corpo galleggia in un liquido di densità {numero_it(densita_liquido)} kg/m³ con il {numero_it(round(frazione * 100, 0), 0)}% del volume immerso. Quanto vale la sua densità?",
            densita, 'kg/m³',
            [round(densita_liquido / frazione, 0), round(densita_liquido * (1 - frazione), 0), round(densita * 2, 0), round(densita / 2, 0)],
            f"In equilibrio la spinta uguaglia il peso: ρ corpo · V = ρ liquido · V immerso, quindi ρ corpo = {numero_it(frazione)} · {numero_it(densita_liquido)} = {numero_it(densita, 0)} kg/m³.",
            ['Galleggiando, il peso uguaglia la spinta sul volume immerso.', f'ρ corpo = frazione immersa · ρ liquido = {numero_it(frazione)} · {numero_it(densita_liquido)}.', f'ρ = {numero_it(densita, 0)} kg/m³.'],
            forma(i),
        )

    # 13. massa di liquido spostata
    for i, (volume, densita) in enumerate(b.campione([(v, d) for v in (0.001, 0.002, 0.005, 0.01, 0.02) for d in (800, 1000, 1030)], 10)):
        massa = round(densita * volume, 2)
        arg.quantita(
            f"Un corpo immerso sposta {numero_it(volume)} m³ di liquido di densità {numero_it(densita)} kg/m³. Quanta massa di liquido sposta?",
            massa, 'kg',
            [round(densita / volume, 0), round(massa * 2, 2), round(massa / 2, 2), round(volume / densita, 6)],
            f"m = ρ · V = {numero_it(densita)} · {numero_it(volume)} = {numero_it(massa)} kg: la spinta vale poi {numero_it(round(massa * 9.8, 1))} N.",
            ['La massa spostata è densità per volume: m = ρ V.', f'm = {numero_it(densita)} · {numero_it(volume)}.', f'm = {numero_it(massa)} kg.'],
            forma(i),
        )

    # 14. teorema di Torricelli
    for i, h in enumerate(b.campione([0.5, 1, 2, 5, 10, 20], 6)):
        v = round((2 * 9.8 * h) ** 0.5, 2)
        arg.quantita(
            f"Da un foro posto {numero_it(h)} m sotto il livello dell'acqua esce un getto. Con quale velocità esce (g = 9,8 m/s²)?",
            v, 'm/s',
            [round(9.8 * h, 2), round((9.8 * h) ** 0.5, 2), round(v * 2, 2), round(v / 2, 2)],
            f"Teorema di Torricelli: v = √(2 g h) = √(2 · 9,8 · {numero_it(h)}) ≈ {numero_it(v)} m/s.",
            ['L\'acqua acquista la stessa energia che avrebbe cadendo di h.', 'v = √(2 g h).', f'v ≈ {numero_it(v)} m/s.'],
            forma(i),
        )

    # 15. portata in litri al secondo
    for i, (area, velocita) in enumerate(b.campione([(a, v) for a in (0.001, 0.002, 0.005, 0.01, 0.02, 0.05) for v in (1, 2, 3, 5)], 10)):
        portata = round(area * velocita * 1000, 1)
        arg.quantita(
            f"L'acqua scorre a {numero_it(velocita)} m/s in un tubo di sezione {numero_it(area)} m². Quanto vale la portata in litri al secondo (1 m³ = 1000 L)?",
            portata, 'L/s',
            [round(area * velocita, 3), round(portata / 1000, 4), round(portata * 2, 1), round(portata / 10, 2)],
            f"Q = A v = {numero_it(area)} · {numero_it(velocita)} = {numero_it(round(area * velocita, 3))} m³/s = {numero_it(portata)} L/s.",
            ['Prima calcola la portata in m³/s: Q = A v.', f'Q = {numero_it(round(area * velocita, 3))} m³/s.', f'Ogni metro cubo vale 1000 L: {numero_it(portata)} L/s.'],
            forma(i),
        )

    # 16. corpo immerso: accelerazione iniziale
    for i, (m, litri) in enumerate(b.campione([
        (2, 1.5), (3, 2), (4, 2.5), (5, 3), (1, 0.6), (6, 4), (8, 5),
        (2.5, 1.8), (0.5, 0.3), (10, 6),
    ], 10)):
        volume = round(litri / 1000, 4)
        peso = round(m * 9.8, 1)
        spinta = round(1000 * volume * 9.8, 1)
        risultante = round(peso - spinta, 1)
        a = round(risultante / m, 2)
        arg.quantita(
            f"Un corpo di {numero_it(m)} kg e volume {numero_it(litri)} L è immerso completamente in acqua e lasciato andare. Quanto vale la sua accelerazione iniziale (g = 9,8 m/s²)?",
            a, 'm/s²',
            [9.8, round((spinta - peso) / m, 2), round(peso / m, 2), round(a * 2, 2)],
            f"Peso {numero_it(peso)} N, spinta 1000 · {numero_it(volume)} · 9,8 = {numero_it(spinta)} N: la risultante è {numero_it(risultante)} N verso il basso, quindi a = {numero_it(risultante)} : {numero_it(m)} = {numero_it(a)} m/s².",
            ['La risultante è il peso meno la spinta di Archimede.', f'P = {numero_it(peso)} N; S = {numero_it(spinta)} N.', f'a = ({numero_it(peso)} − {numero_it(spinta)}) : {numero_it(m)} = {numero_it(a)} m/s².'],
            forma(i),
        )

    # 17. concettuali aggiuntive
    altri = [
        ('Due recipienti hanno la stessa profondità ma forme diverse e contengono acqua: la pressione sul fondo:',
         'È la stessa, perché dipende solo dalla profondità',
         ['È maggiore nel recipiente più largo', 'È maggiore in quello più stretto', 'Dipende dal volume totale'],
         'La legge di Stevino p = ρ g h non contiene né la forma né la quantità di liquido.'),
        ('La pressione atmosferica diminuisce salendo in montagna perché:',
         'C\'è meno aria sopra di noi',
         ['L\'aria diventa più densa', 'La gravità diminuisce molto', 'La temperatura scende'],
         'La colonna d\'aria sopra il punto è più corta, quindi il suo peso è minore.'),
        ('Un corpo immerso in acqua subisce una spinta verso l\'alto pari a:',
         'Al peso del liquido spostato',
         ['Al peso del corpo', 'Alla metà del peso del corpo', 'Al volume del corpo'],
         'È l\'enunciato del principio di Archimede: S = ρ liquido · V immerso · g.'),
        ('L\'acqua in un tubo che si restringe accelera perché:',
         'La portata deve restare costante',
         ['La pressione aumenta sempre', 'L\'acqua diventa più densa', 'La gravità la tira'],
         'Se la sezione diminuisce, per mantenere Q = A v costante la velocità deve aumentare.'),
        ('I fluidi si dicono incomprimibili quando:',
         'Il loro volume cambia molto poco al variare della pressione',
         ['Hanno densità nulla', 'Non scorrono', 'Hanno massa nulla'],
         'Liquidi e solidi sono quasi incomprimibili; i gas no.'),
        ('Un corpo con densità uguale a quella dell\'acqua, immerso completamente:',
         'Resta in equilibrio in qualunque punto',
         ['Affonda', 'Galleggia con metà volume fuori', 'Sale a galla'],
         'Se ρ corpo = ρ liquido, peso e spinta si equivalgono: il corpo è indifferente all\'immersione.'),
        ('La pressione misura:',
         'La forza esercitata per unità di superficie',
         ['La massa del fluido', 'Il volume del recipiente', 'L\'energia del fluido'],
         'p = F / A, si misura in pascal: 1 Pa = 1 N/m².'),
        ('In un liquido in quiete la pressione in un punto:',
         'Agisce in tutte le direzioni con lo stesso valore',
         ['Agisce solo verso il basso', 'Agisce solo sulle pareti', 'Dipende dalla direzione'],
         'La pressione è uno scalare: in un punto fissato è la stessa in ogni direzione.'),
    ]
    for domanda, giusta, sbagliate, spiegazione in altri:
        arg.scelta(
            domanda,
            [giusta] + sbagliate,
            giusta,
            spiegazione,
            ['Rileggi Stevino, Archimede e la definizione di portata.', 'Distingui pressione, forza e peso.', 'Controlla se il problema parla di pressione relativa o assoluta.'],
        )

    return arg
