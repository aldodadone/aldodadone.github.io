"""Altri esercizi di fisica: un centinaio in più per argomento.

Stessi criteri dei moduli storici: valori calcolati, distrattori che sono
errori tipici (formula invertita, unità sbagliata, fattore due) e la quinta
opzione che nei gruppi numerici è davvero la risposta in un caso su cinque.
"""

from comune import numero_it


def q(arg, i, domanda, valore, unita, distrattori, spiegazione, passaggi):
    arg.quantita(
        domanda, valore, unita, distrattori, spiegazione, passaggi,
        'completamento' if i % 3 == 0 else 'scelta',
    )


def aggiungi(b):
    # ---------------- misure e unità ----------------
    arg = b.argomento_esistente('misure')

    conversioni = [
        ('3,5 km in metri', 3500, 'm', [350, 35, 35000]), ('250 cm in metri', 2.5, 'm', [25, 0.25, 2500]),
        ('40 mm in centimetri', 4, 'cm', [0.4, 400, 40]), ('2,5 kg in grammi', 2500, 'g', [250, 25000, 25]),
        ('750 mg in grammi', 0.75, 'g', [7.5, 75, 0.075]), ('3 L in millilitri', 3000, 'mL', [300, 30, 30000]),
        ('0,5 h in minuti', 30, 'min', [50, 5, 300]), ('2,5 min in secondi', 150, 's', [25, 250, 15]),
        ('36 km/h in m/s', 10, 'm/s', [36, 3.6, 100]), ('72 km/h in m/s', 20, 'm/s', [7.2, 72, 200]),
        ('15 m/s in km/h', 54, 'km/h', [15, 4.2, 150]), ('500 g in chilogrammi', 0.5, 'kg', [5, 50, 0.05]),
        ('1200 m in chilometri', 1.2, 'km', [12, 0.12, 120]), ('4 cm² in mm²', 400, 'mm²', [40, 4000, 4]),
        ('2 m³ in litri', 2000, 'L', [200, 20, 20000]), ('0,25 kg in grammi', 250, 'g', [25, 2500, 2.5]),
        ('90 min in ore', 1.5, 'h', [0.9, 9, 15]), ('3000 mA in ampere', 3, 'A', [30, 0.3, 300]),
        ('0,05 m in centimetri', 5, 'cm', [0.5, 50, 500]), ('2,5 · 10³ m in chilometri', 2.5, 'km', [25, 0.25, 250]),
    ]
    for i, (cosa, valore, unita, distr) in enumerate(conversioni):
        q(arg, i, f'Quanto fanno {cosa}?', valore, unita, distr,
          f'Si converte moltiplicando o dividendo per il fattore di conversione: il risultato è {numero_it(valore)} {unita}.',
          ['Si individua il fattore di conversione fra le due unità.', f'Il valore diventa {numero_it(valore)}.', f'Il risultato è {numero_it(valore)} {unita}.'])

    for i, (misura, errore) in enumerate([(20, 0.5), (50, 1), (80, 2), (25, 0.25), (100, 5), (40, 0.4),
                                          (60, 3), (150, 1.5), (12, 0.6), (200, 4), (75, 1.5), (30, 0.9),
                                          (45, 0.45), (90, 4.5), (250, 5)]):
        relativo = round(errore / misura * 100, 2)
        q(arg, i, f'Una misura vale {numero_it(misura)} cm e ha un errore assoluto di {numero_it(errore)} cm. Qual è l\'errore relativo percentuale?',
          relativo, '%', [round(misura / errore * 100, 2), round(errore / misura, 4), round(relativo * 2, 2), round(errore * misura, 2)],
          f'L\'errore relativo è errore diviso misura: {numero_it(errore)} : {numero_it(misura)} = {numero_it(round(errore / misura, 4))}, cioè {numero_it(relativo)}%.',
          ['L\'errore relativo è il rapporto fra errore assoluto e valore.', f'{numero_it(errore)} : {numero_it(misura)} = {numero_it(round(errore / misura, 4))}.', f'In percentuale è {numero_it(relativo)}%.'])

    cifre = [('0,0450 m', '3'), ('1200 m', '4 se il numero è esatto, 2 se 1200 è arrotondato'), ('3,50 kg', '3'),
             ('0,002 m', '1'), ('12,0 s', '3'), ('500 g', '1'), ('2,030 cm', '4'), ('0,10 L', '2'),
             ('7,0 · 10² m', '2'), ('80,0 kg', '3')]
    for i, (misura, giusta) in enumerate(cifre):
        arg.scelta(
            f'Quante cifre significative ha la misura {misura}?',
            [giusta] + [x for x in ('1', '2', '3', '4') if x != giusta][:3],
            giusta,
            f'Nella misura {misura} si contano tutte le cifre a partire dalla prima diversa da zero, compresi gli zeri finali dopo la virgola.',
            ['Si comincia a contare dalla prima cifra diversa da zero.', 'Gli zeri dopo la virgola, in fondo, sono significativi.', f'Le cifre significative sono {giusta}.'],
        )

    for i, (valore, scritto, sbagliati) in enumerate([(0.0035, '3,5 · 10⁻³', ['35 · 10⁻³', '3,5 · 10⁻²', '3,5 · 10³']),
                                                     (150000, '1,5 · 10⁵', ['15 · 10⁵', '1,5 · 10⁶', '1,5 · 10⁴']),
                                                     (0.000042, '4,2 · 10⁻⁵', ['42 · 10⁻⁵', '4,2 · 10⁻⁴', '4,2 · 10⁵']),
                                                     (2700, '2,7 · 10³', ['27 · 10³', '2,7 · 10²', '2,7 · 10⁴']),
                                                     (0.08, '8 · 10⁻²', ['8 · 10²', '0,8 · 10⁻²', '8 · 10⁻³']),
                                                     (630000, '6,3 · 10⁵', ['63 · 10⁵', '6,3 · 10⁴', '6,3 · 10⁶']),
                                                     (0.0000007, '7 · 10⁻⁷', ['7 · 10⁷', '0,7 · 10⁻⁷', '7 · 10⁻⁶']),
                                                     (41000, '4,1 · 10⁴', ['41 · 10⁴', '4,1 · 10³', '4,1 · 10⁵'])]):
        arg.scelta(
            f'Come si scrive {numero_it(valore)} in notazione scientifica?',
            [scritto] + sbagliati,
            scritto,
            f'Si sposta la virgola fino ad avere una cifra sola prima: {scritto}.',
            ['In notazione scientifica la mantissa sta fra 1 e 10.', f'Spostando la virgola si ottiene {scritto}.', 'L\'esponente conta gli spostamenti della virgola.'],
        )

    # ---------------- cinematica ----------------
    arg = b.argomento_esistente('cinematica')

    for i, (spazio, tempo) in enumerate([(100, 20), (150, 30), (240, 40), (60, 12), (300, 60), (80, 16),
                                         (450, 90), (36, 9), (500, 100), (120, 24), (75, 15), (210, 30),
                                         (180, 45), (90, 18), (400, 80), (144, 36), (55, 11), (320, 40),
                                         (600, 120), (250, 25)]):
        q(arg, i, f'Un ciclista percorre {numero_it(spazio)} m in {numero_it(tempo)} s. Qual è la sua velocità media?',
          round(spazio / tempo, 2), 'm/s', [round(tempo / spazio, 4), round(spazio * tempo, 2), round(spazio / tempo * 3.6, 2), round(spazio / (tempo * 2), 2)],
          f'La velocità media è spazio diviso tempo: {numero_it(spazio)} : {numero_it(tempo)} = {numero_it(round(spazio / tempo, 2))} m/s.',
          ['v = s / t.', f'{numero_it(spazio)} : {numero_it(tempo)}.', f'La velocità è {numero_it(round(spazio / tempo, 2))} m/s.'])

    for i, (v, t) in enumerate([(12, 5), (20, 3), (15, 4), (25, 6), (8, 10), (30, 2), (18, 5), (40, 3),
                                (9, 7), (50, 4), (22, 5), (16, 8), (11, 9), (35, 2), (60, 1)]):
        q(arg, i, f'Un\'auto viaggia a {numero_it(v)} m/s per {numero_it(t)} s. Quanto spazio percorre?',
          v * t, 'm', [round(v / t, 2), v + t, v * t * 2, round(v * t / 2, 2)],
          f'Lo spazio è velocità per tempo: {numero_it(v)} · {numero_it(t)} = {numero_it(v * t)} m.',
          ['s = v · t.', f'{numero_it(v)} · {numero_it(t)}.', f'Lo spazio è {numero_it(v * t)} m.'])

    for i, (v1, v2, t) in enumerate([(0, 20, 4), (5, 25, 5), (10, 30, 4), (0, 12, 3), (2, 18, 8),
                                     (15, 45, 6), (0, 30, 10), (8, 20, 4), (4, 16, 6), (25, 5, 5),
                                     (0, 50, 5), (12, 36, 6), (20, 40, 5), (7, 21, 7), (30, 10, 4)]):
        q(arg, i, f'Un corpo passa da {numero_it(v1)} m/s a {numero_it(v2)} m/s in {numero_it(t)} s. Qual è la sua accelerazione media?',
          round((v2 - v1) / t, 2), 'm/s²', [round((v2 + v1) / t, 2), round((v2 - v1) * t, 2), round(v2 / t, 2), round((v2 - v1) / (2 * t), 2)],
          f'L\'accelerazione è la variazione di velocità diviso il tempo: ({numero_it(v2)} − {numero_it(v1)}) : {numero_it(t)} = {numero_it(round((v2 - v1) / t, 2))} m/s².',
          ['a = Δv / t.', f'Δv = {numero_it(v2 - v1)} m/s.', f'a = {numero_it(round((v2 - v1) / t, 2))} m/s².'])

    for i, (a, t) in enumerate([(2, 5), (3, 4), (5, 2), (4, 3), (10, 2), (1, 10), (6, 3), (8, 2),
                                (2, 10), (3, 6), (5, 4), (4, 5)]):
        q(arg, i, f'Un corpo parte da fermo con accelerazione costante di {numero_it(a)} m/s². Quanto spazio percorre in {numero_it(t)} s?',
          round(a * t * t / 2, 2), 'm', [round(a * t, 2), round(a * t * t, 2), round(a * t * t / 4, 2), round(2 * a * t, 2)],
          f'Con velocità iniziale nulla s = ½at² = ½ · {numero_it(a)} · {numero_it(t)}² = {numero_it(round(a * t * t / 2, 2))} m.',
          ['s = ½ a t² quando si parte da fermo.', f'{numero_it(a)} · {numero_it(t * t)} = {numero_it(a * t * t)}.', f'Dividendo per 2 si ottiene {numero_it(round(a * t * t / 2, 2))} m.'])

    # ---------------- forze e dinamica ----------------
    arg = b.argomento_esistente('dinamica')

    for i, (massa, accelerazione) in enumerate([(5, 2), (10, 3), (4, 5), (8, 4), (2, 10), (20, 1.5),
                                                (6, 7), (12, 2), (15, 3), (3, 8), (25, 2), (50, 1),
                                                (7, 6), (9, 4), (30, 2.5)]):
        q(arg, i, f'Quale forza serve per dare a un corpo di {numero_it(massa)} kg un\'accelerazione di {numero_it(accelerazione)} m/s²?',
          massa * accelerazione, 'N', [round(massa / accelerazione, 2), massa + accelerazione, round(massa * accelerazione / 2, 2), round(massa * accelerazione * 2, 2)],
          f'Per il secondo principio F = m · a = {numero_it(massa)} · {numero_it(accelerazione)} = {numero_it(massa * accelerazione)} N.',
          ['F = m a.', f'{numero_it(massa)} · {numero_it(accelerazione)}.', f'La forza è {numero_it(massa * accelerazione)} N.'])

    for i, massa in enumerate([1, 2, 5, 10, 20, 50, 0.5, 3, 8, 12, 25, 60, 4, 15, 100]):
        q(arg, i, f'Quanto pesa un corpo di massa {numero_it(massa)} kg? (g = 9,8 m/s²)',
          round(massa * 9.8, 2), 'N', [round(massa / 9.8, 3), massa, round(massa * 9.8 * 2, 2), round(massa * 98, 2)],
          f'Il peso è massa per accelerazione di gravità: {numero_it(massa)} · 9,8 = {numero_it(round(massa * 9.8, 2))} N.',
          ['P = m g.', f'{numero_it(massa)} · 9,8.', f'Il peso è {numero_it(round(massa * 9.8, 2))} N.'])

    for i, (massa, mu) in enumerate([(10, 0.3), (20, 0.2), (5, 0.4), (50, 0.1), (8, 0.5), (25, 0.2),
                                      (12, 0.35), (30, 0.15), (4, 0.6), (15, 0.25), (40, 0.1), (60, 0.05)]):
        normale = round(massa * 9.8, 2)
        attrito = round(mu * normale, 2)
        q(arg, i, f'Un blocco di {numero_it(massa)} kg è appoggiato su un piano orizzontale con coefficiente di attrito {numero_it(mu)}. Quanto vale la forza di attrito massima? (g = 9,8 m/s²)',
          attrito, 'N', [normale, round(massa * mu, 2), round(attrito / 9.8, 2), round(mu * massa * 9.8 * 2, 2)],
          f'La normale vale {numero_it(normale)} N e l\'attrito è μN = {numero_it(mu)} · {numero_it(normale)} = {numero_it(attrito)} N.',
          ['Sul piano orizzontale la normale è il peso.', f'N = {numero_it(normale)} N.', f'L\'attrito massimo è {numero_it(attrito)} N.'])

    for i, (forza, braccio) in enumerate([(10, 2), (20, 1.5), (50, 0.4), (15, 3), (8, 5), (25, 2),
                                          (12, 4), (40, 0.5), (6, 10), (30, 1.2), (18, 2.5), (60, 0.2)]):
        q(arg, i, f'Quanto vale il momento di una forza di {numero_it(forza)} N applicata a {numero_it(braccio)} m dal perno?',
          round(forza * braccio, 2), 'N·m', [round(forza / braccio, 2), forza + braccio, round(forza * braccio / 2, 2), round(forza * braccio * 2, 2)],
          f'Il momento è forza per braccio: {numero_it(forza)} · {numero_it(braccio)} = {numero_it(round(forza * braccio, 2))} N·m.',
          ['M = F · b.', f'{numero_it(forza)} · {numero_it(braccio)}.', f'Il momento è {numero_it(round(forza * braccio, 2))} N·m.'])

    # ---------------- lavoro ed energia ----------------
    arg = b.argomento_esistente('energia')

    for i, (massa, velocita) in enumerate([(2, 10), (5, 4), (10, 6), (4, 15), (8, 5), (1, 20), (20, 3),
                                           (6, 8), (12, 5), (3, 12), (50, 2), (2.5, 4), (7, 6), (9, 10), (15, 4)]):
        q(arg, i, f'Quanta energia cinetica ha un corpo di {numero_it(massa)} kg che si muove a {numero_it(velocita)} m/s?',
          round(massa * velocita ** 2 / 2, 2), 'J', [round(massa * velocita, 2), round(massa * velocita ** 2, 2), round(massa * velocita ** 2 / 4, 2), round(2 * massa * velocita ** 2, 2)],
          f'L\'energia cinetica è ½mv² = ½ · {numero_it(massa)} · {numero_it(velocita)}² = {numero_it(round(massa * velocita ** 2 / 2, 2))} J.',
          ['Ec = ½ m v².', f'v² = {numero_it(velocita ** 2)}.', f'Ec = {numero_it(round(massa * velocita ** 2 / 2, 2))} J.'])

    for i, (massa, altezza) in enumerate([(2, 10), (5, 4), (10, 2), (4, 5), (50, 1.5), (1, 20), (8, 3),
                                         (3, 12), (6, 8), (20, 2.5), (15, 4), (2.5, 6), (12, 5), (7, 10), (9, 3)]):
        q(arg, i, f'Quanta energia potenziale gravitazionale ha un corpo di {numero_it(massa)} kg a {numero_it(altezza)} m di altezza? (g = 9,8 m/s²)',
          round(massa * 9.8 * altezza, 2), 'J', [round(massa * altezza, 2), round(massa * 9.8 * altezza / 2, 2), round(massa * 9.8, 2), round(massa * 9.8 * altezza * 2, 2)],
          f'Ep = mgh = {numero_it(massa)} · 9,8 · {numero_it(altezza)} = {numero_it(round(massa * 9.8 * altezza, 2))} J.',
          ['Ep = m g h.', f'{numero_it(massa)} · 9,8 · {numero_it(altezza)}.', f'L\'energia è {numero_it(round(massa * 9.8 * altezza, 2))} J.'])

    for i, (forza, spazio) in enumerate([(10, 5), (20, 3), (50, 2), (8, 10), (100, 4), (15, 6),
                                         (25, 8), (40, 2.5), (60, 1.5), (12, 7), (5, 20), (30, 4)]):
        q(arg, i, f'Quanto lavoro compie una forza di {numero_it(forza)} N che sposta un corpo di {numero_it(spazio)} m nella sua stessa direzione?',
          forza * spazio, 'J', [round(forza / spazio, 2), forza + spazio, round(forza * spazio / 2, 2), round(forza * spazio * 2, 2)],
          f'Il lavoro è forza per spostamento: {numero_it(forza)} · {numero_it(spazio)} = {numero_it(forza * spazio)} J.',
          ['L = F · s quando forza e spostamento hanno la stessa direzione.', f'{numero_it(forza)} · {numero_it(spazio)}.', f'Il lavoro è {numero_it(forza * spazio)} J.'])

    for i, (lavoro, tempo) in enumerate([(1000, 10), (600, 3), (450, 15), (2400, 8), (300, 5), (5000, 20),
                                         (750, 25), (1200, 4), (900, 30), (3600, 12), (250, 2), (800, 16)]):
        q(arg, i, f'Una macchina compie un lavoro di {numero_it(lavoro)} J in {numero_it(tempo)} s. Quanta potenza sviluppa?',
          round(lavoro / tempo, 2), 'W', [round(lavoro * tempo, 2), round(tempo / lavoro, 3), round(lavoro / tempo / 2, 2), round(lavoro / (tempo * 60), 2)],
          f'La potenza è lavoro diviso tempo: {numero_it(lavoro)} : {numero_it(tempo)} = {numero_it(round(lavoro / tempo, 2))} W.',
          ['P = L / t.', f'{numero_it(lavoro)} : {numero_it(tempo)}.', f'La potenza è {numero_it(round(lavoro / tempo, 2))} W.'])

    # ---------------- fluidi ----------------
    arg = b.argomento_esistente('fluidi')

    for i, (forza, superficie) in enumerate([(100, 0.5), (200, 2), (50, 0.1), (500, 0.25), (80, 0.4),
                                             (300, 1.5), (120, 0.6), (600, 3), (40, 0.2), (900, 0.9),
                                             (250, 0.5), (1000, 2)]):
        q(arg, i, f'Una forza di {numero_it(forza)} N agisce su una superficie di {numero_it(superficie)} m². Quanto vale la pressione?',
          round(forza / superficie, 2), 'Pa', [round(superficie / forza, 3), round(forza * superficie, 2), round(forza / superficie / 2, 2), round(forza / (superficie * 1000), 4)],
          f'La pressione è forza diviso superficie: {numero_it(forza)} : {numero_it(superficie)} = {numero_it(round(forza / superficie, 2))} Pa.',
          ['p = F / S.', f'{numero_it(forza)} : {numero_it(superficie)}.', f'La pressione è {numero_it(round(forza / superficie, 2))} Pa.'])

    for i, (densita, profondita) in enumerate([(1000, 5), (1000, 10), (1000, 2), (1030, 4), (1000, 20),
                                               (800, 5), (1000, 15), (13600, 0.1), (1000, 1), (1025, 8),
                                               (900, 2), (1000, 50)]):
        q(arg, i, f'Quanto vale la pressione idrostatica a {numero_it(profondita)} m di profondità in un liquido di densità {numero_it(densita)} kg/m³? (g = 9,8 m/s²)',
          round(densita * 9.8 * profondita, 2), 'Pa', [round(densita * profondita, 2), round(densita * 9.8 * profondita / 2, 2), round(densita * 9.8, 2), round(densita * 9.8 * profondita * 2, 2)],
          f'La legge di Stevino dà p = ρgh = {numero_it(densita)} · 9,8 · {numero_it(profondita)} = {numero_it(round(densita * 9.8 * profondita, 2))} Pa.',
          ['p = ρ g h.', f'{numero_it(densita)} · 9,8 · {numero_it(profondita)}.', f'La pressione è {numero_it(round(densita * 9.8 * profondita, 2))} Pa.'])

    for i, (densita, volume) in enumerate([(1000, 0.002), (1000, 0.5), (1000, 0.01), (1030, 0.2),
                                           (1000, 0.05), (800, 0.1), (1000, 0.001), (1025, 0.04),
                                           (1000, 2), (900, 0.5), (1000, 0.25), (1030, 0.1)]):
        q(arg, i, f'Quanto vale la spinta di Archimede su un corpo che sposta {numero_it(volume)} m³ di liquido di densità {numero_it(densita)} kg/m³? (g = 9,8 m/s²)',
          round(densita * volume * 9.8, 2), 'N', [round(densita * volume, 2), round(volume * 9.8, 2), round(densita * volume * 9.8 / 2, 2), round(densita * volume * 98, 2)],
          f'La spinta è il peso del liquido spostato: ρVg = {numero_it(densita)} · {numero_it(volume)} · 9,8 = {numero_it(round(densita * volume * 9.8, 2))} N.',
          ['La spinta di Archimede vale ρ V g.', f'ρV = {numero_it(round(densita * volume, 2))} kg.', f'La spinta è {numero_it(round(densita * volume * 9.8, 2))} N.'])

    for i, (sezione, velocita) in enumerate([(0.02, 2), (0.01, 5), (0.5, 0.4), (0.05, 3), (0.2, 1.5),
                                             (0.1, 4), (0.25, 2), (0.04, 10), (0.008, 25), (0.3, 1.2),
                                             (0.6, 0.5), (0.15, 8)]):
        q(arg, i, f'Un liquido scorre in un tubo di sezione {numero_it(sezione)} m² alla velocità di {numero_it(velocita)} m/s. Qual è la portata?',
          round(sezione * velocita, 3), 'm³/s', [round(velocita / sezione, 2), round(sezione / velocita, 3), round(sezione * velocita / 2, 3), round(sezione * velocita * 1000, 2)],
          f'La portata è sezione per velocità: {numero_it(sezione)} · {numero_it(velocita)} = {numero_it(round(sezione * velocita, 3))} m³/s.',
          ['Q = A · v.', f'{numero_it(sezione)} · {numero_it(velocita)}.', f'La portata è {numero_it(round(sezione * velocita, 3))} m³/s.'])

    for i, (f1, a1, a2) in enumerate([(100, 0.5, 2), (200, 0.1, 0.4), (50, 0.2, 1), (500, 0.5, 0.25),
                                      (80, 0.4, 1.6), (300, 0.3, 0.9), (60, 0.15, 0.6), (120, 0.2, 0.5),
                                      (400, 0.8, 0.2), (150, 0.25, 0.5), (250, 0.5, 1.5), (90, 0.3, 0.1)]):
        q(arg, i, f'Un pistone con sezione {numero_it(a1)} m² riceve una forza di {numero_it(f1)} N. Quale forza si ottiene sul pistone di sezione {numero_it(a2)} m²? (legge di Pascal)',
          round(f1 * a2 / a1, 2), 'N', [round(f1 * a1 / a2, 2), f1, round(f1 * a2 / a1 / 2, 2), round(f1 + a2 - a1, 2)],
          f'La pressione è la stessa: F₂ = F₁ · A₂/A₁ = {numero_it(f1)} · {numero_it(a2)}/{numero_it(a1)} = {numero_it(round(f1 * a2 / a1, 2))} N.',
          ['La pressione si trasmette uguale in tutte le direzioni.', f'F₂ = F₁ · A₂ / A₁.', f'La forza è {numero_it(round(f1 * a2 / a1, 2))} N.'])

    # ---------------- termodinamica ----------------
    arg = b.argomento_esistente('termodinamica')

    for i, (massa, dt, calore) in enumerate([(2, 10, 4186), (1, 20, 4186), (0.5, 40, 4186), (5, 2, 4186),
                                             (3, 5, 4186), (10, 1, 4186), (0.2, 50, 4186), (4, 15, 4186),
                                             (2, 25, 4186), (1.5, 10, 4186), (6, 2, 4186), (8, 5, 4186)]):
        q(arg, i, f'Quanto calore serve per scaldare {numero_it(massa)} kg di acqua di {numero_it(dt)} °C? (c = 4186 J/(kg·°C))',
          round(massa * calore * dt, 2), 'J', [round(massa * dt, 2), round(calore * dt, 2), round(massa * calore, 2), round(massa * calore * dt / 2, 2)],
          f'Q = m c ΔT = {numero_it(massa)} · 4186 · {numero_it(dt)} = {numero_it(round(massa * calore * dt, 2))} J.',
          ['Q = m c ΔT.', f'{numero_it(massa)} · 4186 · {numero_it(dt)}.', f'Servono {numero_it(round(massa * calore * dt, 2))} J.'])

    for i, (lunghezza, dt, alfa) in enumerate([(10, 50, 0.000012), (20, 30, 0.000012), (5, 100, 0.000017),
                                               (50, 20, 0.000023), (2, 200, 0.000012), (100, 10, 0.000017),
                                               (8, 60, 0.000023), (15, 40, 0.000012), (25, 25, 0.000023),
                                               (12, 80, 0.000012), (30, 15, 0.000017), (40, 35, 0.000012)]):
        q(arg, i, f'Una sbarra lunga {numero_it(lunghezza)} m si scalda di {numero_it(dt)} °C (α = {alfa}). Quanto si allunga?',
          round(lunghezza * alfa * dt, 4), 'm', [round(lunghezza * dt, 2), round(alfa * dt, 6), round(lunghezza * alfa, 6), round(lunghezza * alfa * dt * 2, 4)],
          f'La dilatazione lineare è ΔL = L·α·ΔT = {numero_it(lunghezza)} · {alfa} · {numero_it(dt)} = {numero_it(round(lunghezza * alfa * dt, 4))} m.',
          ['ΔL = L α ΔT.', f'{numero_it(lunghezza)} · {alfa} · {numero_it(dt)}.', f'L\'allungamento è {numero_it(round(lunghezza * alfa * dt, 4))} m.'])

    for i, (massa, latente) in enumerate([(1, 334000), (2, 334000), (0.5, 334000), (1, 2260000),
                                          (0.2, 2260000), (5, 334000), (3, 334000), (0.5, 2260000),
                                          (10, 334000), (1.5, 334000), (4, 2260000), (0.1, 2260000)]):
        q(arg, i, f'Quanto calore serve per fondere {numero_it(massa)} kg di ghiaccio? (calore latente di fusione 3,34 · 10⁵ J/kg)' if latente == 334000 else f'Quanto calore serve per far evaporare {numero_it(massa)} kg di acqua? (calore latente di vaporizzazione 2,26 · 10⁶ J/kg)',
          round(massa * latente, 2), 'J', [round(massa * 4186, 2), round(latente / massa, 2), round(massa * latente / 2, 2), round(massa * latente * 2, 2)],
          f'Q = m · L = {numero_it(massa)} · {numero_it(latente)} = {numero_it(round(massa * latente, 2))} J.',
          ['Durante il cambiamento di fase la temperatura non cambia.', 'Si usa Q = m L.', f'Servono {numero_it(round(massa * latente, 2))} J.'])

    for i, (caldo, freddo) in enumerate([(500, 400), (800, 600), (300, 200), (1000, 700), (600, 450),
                                         (900, 300), (450, 350), (1200, 900), (400, 250), (750, 600)]):
        rendimento = round((caldo - freddo) / caldo * 100, 2)
        q(arg, i, f'Una macchina termica assorbe {numero_it(caldo)} J dalla sorgente calda e ne cede {numero_it(freddo)} J a quella fredda. Qual è il rendimento?',
          rendimento, '%', [round(freddo / caldo * 100, 2), round(caldo / freddo * 100, 2), round(rendimento / 2, 2), round((caldo - freddo) / freddo * 100, 2)],
          f'Il lavoro utile è {numero_it(caldo - freddo)} J e il rendimento è {numero_it(caldo - freddo)}/{numero_it(caldo)} · 100 = {numero_it(rendimento)}%.',
          ['η = (Q assorbito − Q ceduto) / Q assorbito.', f'Lavoro utile = {numero_it(caldo - freddo)} J.', f'Il rendimento è {numero_it(rendimento)}%.'])

    # ---------------- elettricità e circuiti ----------------
    arg = b.argomento_esistente('elettricita')

    for i, (resistenza, corrente) in enumerate([(10, 2), (5, 4), (20, 0.5), (100, 0.1), (50, 0.2), (2, 5),
                                                (15, 3), (8, 2.5), (30, 0.5), (12, 1), (60, 0.3), (4, 2),
                                                (25, 0.4), (40, 0.25), (6, 5)]):
        q(arg, i, f'In un resistore di {numero_it(resistenza)} Ω passa una corrente di {numero_it(corrente)} A. Qual è la caduta di tensione?',
          round(resistenza * corrente, 2), 'V', [round(resistenza / corrente, 2), resistenza + corrente, round(resistenza * corrente / 2, 2), round(resistenza * corrente * 2, 2)],
          f'Per la legge di Ohm V = RI = {numero_it(resistenza)} · {numero_it(corrente)} = {numero_it(round(resistenza * corrente, 2))} V.',
          ['V = R I.', f'{numero_it(resistenza)} · {numero_it(corrente)}.', f'La tensione è {numero_it(round(resistenza * corrente, 2))} V.'])

    for i, (r1, r2) in enumerate([(10, 10), (5, 15), (20, 20), (6, 3), (12, 4), (100, 100), (8, 8),
                                   (30, 60), (4, 12), (25, 25), (9, 18), (15, 30)]):
        q(arg, i, f'Due resistenze da {numero_it(r1)} Ω e {numero_it(r2)} Ω sono in serie. Quanto vale la resistenza equivalente?',
          r1 + r2, 'Ω', [round(1 / (1 / r1 + 1 / r2), 2), round(r1 * r2 / (r1 + r2), 2), round(r1 + r2) / 2, r1 * r2],
          f'In serie le resistenze si sommano: {numero_it(r1)} + {numero_it(r2)} = {numero_it(r1 + r2)} Ω.',
          ['In serie la corrente è la stessa e le resistenze si sommano.', f'{numero_it(r1)} + {numero_it(r2)}.', f'La resistenza equivalente è {numero_it(r1 + r2)} Ω.'])

    for i, (r1, r2) in enumerate([(10, 10), (6, 3), (20, 20), (12, 4), (8, 8), (30, 60), (4, 12),
                                   (25, 100), (9, 18), (15, 30), (2, 2), (5, 20)]):
        q(arg, i, f'Due resistenze da {numero_it(r1)} Ω e {numero_it(r2)} Ω sono in parallelo. Quanto vale la resistenza equivalente?',
          round(r1 * r2 / (r1 + r2), 2), 'Ω', [r1 + r2, round(1 / (1 / r1 + 1 / r2), 2), round((r1 + r2) / 2, 2), round(r1 * r2, 2)],
          f'In parallelo 1/R = 1/R₁ + 1/R₂, cioè R = R₁R₂/(R₁ + R₂) = {numero_it(round(r1 * r2 / (r1 + r2), 2))} Ω.',
          ['In parallelo le tensioni sono uguali e le conduttanze si sommano.', f'R = {numero_it(r1)} · {numero_it(r2)} / {numero_it(r1 + r2)}.', f'La resistenza equivalente è {numero_it(round(r1 * r2 / (r1 + r2), 2))} Ω.'])

    for i, (tensione, corrente) in enumerate([(12, 2), (220, 0.5), (9, 1), (24, 3), (6, 0.5), (220, 2),
                                              (12, 0.25), (5, 0.1), (48, 4), (110, 1), (3, 0.5), (36, 2)]):
        q(arg, i, f'Un dispositivo funziona a {numero_it(tensione)} V con una corrente di {numero_it(corrente)} A. Quanta potenza assorbe?',
          round(tensione * corrente, 2), 'W', [round(tensione / corrente, 2), tensione + corrente, round(tensione * corrente / 2, 2), round(tensione * corrente * 2, 2)],
          f'La potenza è tensione per corrente: {numero_it(tensione)} · {numero_it(corrente)} = {numero_it(round(tensione * corrente, 2))} W.',
          ['P = V I.', f'{numero_it(tensione)} · {numero_it(corrente)}.', f'La potenza è {numero_it(round(tensione * corrente, 2))} W.'])

    for i, (potenza, ore) in enumerate([(2000, 3), (1000, 5), (1500, 2), (500, 10), (2500, 4), (100, 20),
                                        (800, 6), (60, 24), (3000, 1), (1200, 2.5), (400, 15), (750, 8)]):
        q(arg, i, f'Un elettrodomestico da {numero_it(potenza)} W resta acceso {numero_it(ore)} ore. Quanta energia consuma in kWh?',
          round(potenza * ore / 1000, 2), 'kWh', [round(potenza * ore, 2), round(potenza / (1000 * ore), 4), round(potenza * ore / 1000 / 2, 2), round(potenza * ore / 3600, 2)],
          f'L\'energia è potenza per tempo: {numero_it(potenza)} W · {numero_it(ore)} h = {numero_it(round(potenza * ore, 2))} Wh = {numero_it(round(potenza * ore / 1000, 2))} kWh.',
          ['1 kWh = 1000 W per un\'ora.', f'{numero_it(potenza)} · {numero_it(ore)} = {numero_it(round(potenza * ore, 2))} Wh.', f'Sono {numero_it(round(potenza * ore / 1000, 2))} kWh.'])

    # ---------------- magnetismo ----------------
    arg = b.argomento_esistente('magnetismo')

    for i, (campo, corrente, lunghezza) in enumerate([(0.5, 2, 1), (1, 3, 0.5), (0.2, 5, 2), (2, 1, 0.4),
                                                      (0.1, 10, 0.5), (0.4, 2, 1.5), (0.8, 0.5, 2),
                                                      (1.5, 2, 0.2), (0.3, 4, 1), (0.6, 1, 3),
                                                      (2.5, 2, 0.5), (0.25, 8, 0.4)]):
        q(arg, i, f'Un filo lungo {numero_it(lunghezza)} m percorso da {numero_it(corrente)} A si trova in un campo magnetico di {numero_it(campo)} T perpendicolare. Qual è la forza?',
          round(campo * corrente * lunghezza, 3), 'N', [round(campo * corrente / lunghezza, 3), round(campo * lunghezza, 3), round(campo + corrente + lunghezza, 3), round(campo * corrente * lunghezza / 2, 3)],
          f'La forza è F = B I L = {numero_it(campo)} · {numero_it(corrente)} · {numero_it(lunghezza)} = {numero_it(round(campo * corrente * lunghezza, 3))} N.',
          ['F = B I L con filo perpendicolare al campo.', f'{numero_it(campo)} · {numero_it(corrente)} · {numero_it(lunghezza)}.', f'La forza è {numero_it(round(campo * corrente * lunghezza, 3))} N.'])

    for i, (corrente, distanza) in enumerate([(10, 0.1), (2, 0.05), (5, 0.2), (20, 0.1), (1, 0.01),
                                              (50, 0.5), (4, 0.2), (8, 0.4), (15, 0.3), (100, 1)]):
        campo = round(2e-7 * corrente / distanza, 8)
        q(arg, i, f'Qual è il campo magnetico a {numero_it(distanza)} m da un filo percorso da {numero_it(corrente)} A? (μ₀ = 4π · 10⁻⁷)',
          campo, 'T', [round(2e-7 * corrente * distanza, 8), round(2e-7 * distanza / corrente, 8), round(campo * 2, 8), round(4 * campo, 8)],
          f'Il campo di un filo rettilineo è B = μ₀I/(2πr) = 2 · 10⁻⁷ · I/r = {numero_it(round(campo, 8))} T.',
          ['B = μ₀ I / (2π r) = 2 · 10⁻⁷ · I/r.', f'2 · 10⁻⁷ · {numero_it(corrente)} / {numero_it(distanza)}.', f'Il campo vale {numero_it(round(campo, 8))} T.'])

    for i, (campo, area) in enumerate([(0.5, 2), (1, 0.5), (0.2, 5), (2, 0.1), (0.4, 2.5), (0.8, 1),
                                       (1.5, 0.4), (0.6, 3), (0.3, 4), (2.5, 0.2), (0.1, 10), (1.2, 0.5)]):
        q(arg, i, f'Qual è il flusso di un campo magnetico di {numero_it(campo)} T attraverso una superficie di {numero_it(area)} m² perpendicolare?',
          round(campo * area, 3), 'Wb', [round(campo / area, 3), round(area / campo, 3), round(campo + area, 3), round(campo * area / 2, 3)],
          f'Il flusso è Φ = B · A = {numero_it(campo)} · {numero_it(area)} = {numero_it(round(campo * area, 3))} Wb.',
          ['Φ = B A quando il campo è perpendicolare alla superficie.', f'{numero_it(campo)} · {numero_it(area)}.', f'Il flusso è {numero_it(round(campo * area, 3))} Wb.'])

    for i, (v1, n1, n2) in enumerate([(220, 100, 10), (220, 1000, 100), (12, 50, 100), (220, 500, 50),
                                      (24, 100, 200), (230, 1000, 200), (12, 20, 60), (220, 200, 400),
                                      (36, 300, 100), (110, 200, 50), (9, 20, 100), (240, 400, 100)]):
        q(arg, i, f'Un trasformatore ha {numero_it(n1)} spire al primario e {numero_it(n2)} al secondario. Con {numero_it(v1)} V al primario, quanti volt ci sono al secondario?',
          round(v1 * n2 / n1, 2), 'V', [round(v1 * n1 / n2, 2), v1, round(v1 * n2 / (n1 * 2), 2), round(v1 + n2 - n1, 2)],
          f'Il rapporto delle tensioni è quello delle spire: V₂ = V₁ · N₂/N₁ = {numero_it(v1)} · {numero_it(n2)}/{numero_it(n1)} = {numero_it(round(v1 * n2 / n1, 2))} V.',
          ['V₁/V₂ = N₁/N₂.', f'V₂ = {numero_it(v1)} · {numero_it(n2)}/{numero_it(n1)}.', f'Si ottengono {numero_it(round(v1 * n2 / n1, 2))} V.'])

    # ---------------- onde e suono ----------------
    arg = b.argomento_esistente('onde')

    for i, (frequenza, lunghezza) in enumerate([(2, 3), (5, 4), (10, 2), (50, 0.5), (100, 3.4), (4, 25),
                                                (20, 17), (200, 1.7), (8, 42.5), (25, 13.6), (500, 0.68),
                                                (1, 340), (12, 28), (40, 8.5), (250, 1.36)]):
        q(arg, i, f'Un\'onda ha frequenza {numero_it(frequenza)} Hz e lunghezza d\'onda {numero_it(lunghezza)} m. Quanto vale la sua velocità?',
          round(frequenza * lunghezza, 2), 'm/s', [round(frequenza / lunghezza, 3), frequenza + lunghezza, round(frequenza * lunghezza / 2, 2), round(frequenza * lunghezza * 2, 2)],
          f'La velocità dell\'onda è v = f · λ = {numero_it(frequenza)} · {numero_it(lunghezza)} = {numero_it(round(frequenza * lunghezza, 2))} m/s.',
          ['v = f λ.', f'{numero_it(frequenza)} · {numero_it(lunghezza)}.', f'La velocità è {numero_it(round(frequenza * lunghezza, 2))} m/s.'])

    for i, frequenza in enumerate([2, 4, 5, 10, 20, 25, 50, 100, 0.5, 8, 125, 250, 1000, 16, 40]):
        q(arg, i, f'Qual è il periodo di un\'onda con frequenza {numero_it(frequenza)} Hz?',
          round(1 / frequenza, 4), 's', [frequenza, round(2 / frequenza, 4), round(frequenza / 2, 3), round(1 / (2 * frequenza), 4)],
          f'Il periodo è l\'inverso della frequenza: T = 1/f = 1/{numero_it(frequenza)} = {numero_it(round(1 / frequenza, 4))} s.',
          ['T = 1 / f.', f'1 : {numero_it(frequenza)}.', f'Il periodo è {numero_it(round(1 / frequenza, 4))} s.'])

    for i, esponente in enumerate([2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]):
        livello = 120 - 10 * esponente
        arg.quantita(
            f'Un suono ha intensità 1 · 10⁻{esponente} W/m². Quanti decibel sono, rispetto a 10⁻¹² W/m²?',
            livello, 'dB',
            [round(livello + 10, 2), round(120 + esponente, 2), round(livello / 2, 2), round(10 * esponente, 2)],
            f'Il rapporto I/I₀ è 10⁻{esponente} : 10⁻¹² = 10¹²⁻{esponente}, quindi L = 10 · (12 − {esponente}) = {livello} dB.',
            ['L = 10 log(I/I₀).', f'I/I₀ = 10¹²⁻{esponente}.', f'Il livello è {livello} dB.'],
            'completamento' if i % 3 == 0 else 'scelta',
        )

    for i, (velocita, tempo) in enumerate([(340, 2), (340, 5), (1500, 2), (340, 0.5), (340, 10),
                                           (1500, 4), (340, 1.5), (5000, 0.2), (340, 3), (1500, 0.5),
                                           (340, 0.1), (1500, 3)]):
        q(arg, i, f'Un suono viaggia a {numero_it(velocita)} m/s. Quanta distanza percorre in {numero_it(tempo)} s?',
          velocita * tempo, 'm', [round(velocita / tempo, 2), velocita + tempo, round(velocita * tempo / 2, 2), round(velocita * tempo * 2, 2)],
          f'Lo spazio è velocità per tempo: {numero_it(velocita)} · {numero_it(tempo)} = {numero_it(velocita * tempo)} m.',
          ['s = v · t.', f'{numero_it(velocita)} · {numero_it(tempo)}.', f'La distanza è {numero_it(velocita * tempo)} m.'])

    # ---------------- ottica ----------------
    arg = b.argomento_esistente('ottica')

    for i, (focale, distanza) in enumerate([(10, 20), (10, 30), (20, 40), (5, 15), (15, 30), (10, 15),
                                            (25, 50), (8, 16), (12, 24), (20, 30), (10, 12.5), (5, 7.5),
                                            (15, 20), (30, 45), (6, 9)]):
        q(arg, i, f'Un oggetto è posto a {numero_it(distanza)} cm da una lente convergente con distanza focale {numero_it(focale)} cm. A che distanza si forma l\'immagine?',
          round(focale * distanza / (distanza - focale), 2), 'cm', [round(distanza - focale, 2), round(distanza + focale, 2), round(focale * distanza / (distanza + focale), 2), round(focale * distanza / (distanza - focale) * 2, 2)],
          f'Con la formula delle lenti 1/f = 1/p + 1/q si ottiene q = fp/(p − f) = {numero_it(focale)} · {numero_it(distanza)} : {numero_it(distanza - focale)} = {numero_it(round(focale * distanza / (distanza - focale), 2))} cm.',
          ['1/f = 1/p + 1/q.', f'1/q = 1/{numero_it(focale)} − 1/{numero_it(distanza)}.', f'q = {numero_it(round(focale * distanza / (distanza - focale), 2))} cm.'])

    for i, (distanza, q_) in enumerate([(10, 20), (15, 30), (20, 40), (10, 15), (25, 50), (6, 12),
                                        (8, 16), (12, 24), (5, 10), (30, 60), (16, 32), (20, 30)]):
        q(arg, i, f'Un\'immagine si forma a {numero_it(q_)} cm da una lente e l\'oggetto è a {numero_it(distanza)} cm. Qual è l\'ingrandimento?',
          round(q_ / distanza, 2), '', [round(distanza / q_, 2), round(q_ + distanza, 2), round(q_ / distanza * 2, 2), round((q_ - distanza) / distanza, 2)],
          f'L\'ingrandimento è G = q/p = {numero_it(q_)} : {numero_it(distanza)} = {numero_it(round(q_ / distanza, 2))}.',
          ['G = q / p.', f'{numero_it(q_)} : {numero_it(distanza)}.', f'L\'ingrandimento è {numero_it(round(q_ / distanza, 2))}.'])

    for i, (indice, mezzo) in enumerate([(1.5, 'vetro'), (1.33, 'acqua'), (2.42, 'diamante'), (1.6, 'plexiglass'),
                                         (1.36, 'alcol'), (1.33, 'acqua'), (1.5, 'vetro'), (1.47, 'glicerina')]):
        q(arg, i, f'Quanto vale la velocità della luce nel {mezzo}, con indice di rifrazione {numero_it(indice)}? (c = 3 · 10⁸ m/s)',
          round(3e8 / indice, -5), 'm/s', [round(3e8 * indice, -5), round(3e8 / indice / 2, -5), round(3e8 / (indice ** 2), -5), round(indice / 3e8, 12)],
          f'La luce rallenta nel mezzo: v = c/n = 3 · 10⁸ : {numero_it(indice)} = {numero_it(round(3e8 / indice, -5))} m/s.',
          ['v = c / n.', f'3 · 10⁸ : {numero_it(indice)}.', f'La velocità è {numero_it(round(3e8 / indice, -5))} m/s.'])

    affermazioni = [
        ('In uno specchio piano l\'immagine è:', 'virtuale, diritta e della stessa dimensione', ['reale e capovolta', 'reale e più grande', 'virtuale e più piccola'], 'Lo specchio piano non ingrandisce e l\'immagine sta dietro lo specchio.'),
        ('Una lente convergente forma un\'immagine reale quando:', 'l\'oggetto è oltre il fuoco', ['l\'oggetto è dentro il fuoco', 'l\'oggetto è nel fuoco', 'l\'oggetto è a metà focale'], 'Oltre il fuoco i raggi convergenti si incontrano davvero.'),
        ('Una lente divergente forma immagini:', 'sempre virtuali e rimpicciolite', ['sempre reali', 'reali e più grandi', 'un\'immagine all\'infinito'], 'La lente divergente allarga il fascio di luce.'),
        ('La riflessione della luce su uno specchio segue:', 'l\'angolo di incidenza uguale a quello di riflessione', ['la legge di Snell', 'il principio di Archimede', 'la legge di Ohm'], 'Gli angoli si misurano rispetto alla normale.'),
        ('La dispersione della luce in un prisma avviene perché:', 'l\'indice di rifrazione dipende dal colore', ['la luce riflette sul prisma', 'la luce cambia velocità nel vuoto', 'il prisma assorbe la luce'], 'Il rosso e il violetto si rifrangono in modo diverso.'),
    ]
    for i, (domanda, giusta, sbagliate, nota) in enumerate(affermazioni):
        arg.scelta(domanda, [giusta] + sbagliate, giusta, nota,
                   ['Si parte dalle leggi della riflessione e della rifrazione.', 'La posizione dell\'oggetto rispetto al fuoco decide il tipo di immagine.', f'La risposta è: {giusta}.'])
