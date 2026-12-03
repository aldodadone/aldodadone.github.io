"""Ottica: 200 esercizi (13 a scelta + 7 a completamento per generatore)."""

import math

from comune import numero_it


def aggiungi(b):
    rng = b.rng
    arg = b.argomento(
        'ottica',
        'Ottica',
        'Triennio',
        'Riflessione, rifrazione, lenti e specchi, dispersione, velocità della luce.',
    )

    def forma(i):
        return 'scelta' if i < 13 else 'completamento'

    # 1. legge della riflessione
    for i, incidenza in enumerate(b.campione([10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70], 20)):
        arg.quantita(
            f"Un raggio di luce colpisce uno specchio piano con un angolo di incidenza di {numero_it(incidenza)}°. Quanto vale l'angolo di riflessione?",
            incidenza, '°',
            [90 - incidenza, incidenza * 2, round(incidenza / 2, 1), 180 - incidenza],
            f"La legge della riflessione dice che l'angolo di riflessione è uguale a quello di incidenza: {numero_it(incidenza)}°.",
            ['Gli angoli si misurano rispetto alla perpendicolare allo specchio, la normale.', 'Per la legge della riflessione i = r.', f'Anche il raggio riflesso esce a {numero_it(incidenza)}°.'],
            forma(i),
        )

    # 2. indice di rifrazione
    for i, (velocita, n) in enumerate(b.campione([(2.0, 1.5), (2.0, 1.33), (1.5, 2.0), (1.25, 2.4), (2.5, 1.2), (2.26, 1.33), (1.8, 1.67)], 20)):
        arg.quantita(
            f"In un mezzo la luce viaggia a {numero_it(velocita)}×10⁸ m/s. Quanto vale l'indice di rifrazione (c = 3,0×10⁸ m/s)?",
            n, '',
            [round(velocita / 3, 2), round(n * 2, 2), round(3 / velocita, 3), round(n / 10, 3)],
            f"n = c / v = 3,0×10⁸ : {numero_it(velocita)}×10⁸ = {numero_it(n)}: è un numero puro, come il vetro.",
            ['L\'indice di rifrazione è il rapporto fra la velocità nel vuoto e quella nel mezzo.', f'n = 3,0 : {numero_it(velocita)}.', f'n = {numero_it(n)}.'],
            forma(i),
        )

    # 3. equazione dei punti coniugati
    for i, (focale, p, q) in enumerate(b.campione([(10, 30, 15), (10, 20, 20), (15, 30, 30), (5, 20, 6.67), (20, 40, 40), (12, 24, 24), (8, 16, 16), (25, 50, 50)], 20)):
        arg.quantita(
            f"Un oggetto è a {numero_it(p)} cm da una lente convergente con distanza focale {numero_it(focale)} cm. A che distanza si forma l'immagine?",
            q, 'cm',
            [p + focale, round(p * focale / (p + focale), 2), round(p - focale, 2), round(focale / 2, 2)],
            f"1/f = 1/p + 1/q dà 1/q = 1/{numero_it(focale)} − 1/{numero_it(p)}, quindi q = {numero_it(q, 2)} cm.",
            ['Uso l\'equazione dei punti coniugati: 1/f = 1/p + 1/q.', f'1/q = 1/{numero_it(focale)} − 1/{numero_it(p)}.', f'q = {numero_it(q, 2)} cm, dalla parte opposta alla lente.'],
            forma(i),
        )

    # 4. ingrandimento
    for i, (p, q) in enumerate(b.campione([(30, 15), (20, 40), (15, 45), (10, 30), (25, 50), (40, 20), (12, 36), (50, 25)], 20)):
        arg.quantita(
            f"Un oggetto è a {numero_it(p)} cm dalla lente e l'immagine si forma a {numero_it(q)} cm. Quanto vale l'ingrandimento?",
            round(q / p, 2), '',
            [round(p / q, 2), round(q / p * 2, 2), round(q + p, 1), round(q / p / 2, 2)],
            f"G = q / p = {numero_it(q)} : {numero_it(p)} = {numero_it(round(q / p, 2))}.",
            ['L\'ingrandimento è il rapporto fra distanza dell\'immagine e dell\'oggetto: G = q / p.', f'G = {numero_it(q)} : {numero_it(p)}.', f'G = {numero_it(round(q / p, 2))}.'],
            forma(i),
        )

    # 5. angolo limite acqua-aria
    for i, (n1, n2) in enumerate(b.campione([(1.33, 1.0), (1.5, 1.0), (1.33, 1.0), (1.5, 1.0), (1.33, 1.0)], 20)):
        angolo = round(math.degrees(math.asin(n2 / n1)), 1)
        nome = {1.33: 'acqua', 1.5: 'vetro'}[n1]
        arg.quantita(
            f"Qual è l'angolo limite per la riflessione totale dal {nome} all'aria (n = {numero_it(n1)})?",
            angolo, '°',
            [round(90 - angolo, 1), round(angolo * 2, 1), round(math.degrees(math.asin(min(n1 / n2, 1))) if n1 < n2 else 90, 1), round(angolo / 2, 1)],
            f"sin θ = n₂ / n₁ = 1,00 : {numero_it(n1)} = {numero_it(round(n2 / n1, 2))}, quindi θ ≈ {numero_it(angolo)}°.",
            ['L\'angolo limite si ha quando il raggio rifratto esce radente alla superficie.', f'sin θ = 1,00 : {numero_it(n1)}.', f'θ ≈ {numero_it(angolo)}°.'],
            forma(i),
        )

    # 6. specchio sferico
    for i, raggio in enumerate(b.campione([10, 20, 30, 40, 50, 60, 80, 100], 20)):
        arg.quantita(
            f"Uno specchio concavo ha un raggio di curvatura di {numero_it(raggio)} cm. Quanto vale la sua distanza focale?",
            raggio / 2, 'cm',
            [raggio * 2, raggio, round(raggio / 4, 1), round(raggio / 2 * 2, 1)],
            f"Per uno specchio sferico f = R / 2 = {numero_it(raggio)} : 2 = {numero_it(raggio / 2)} cm.",
            ['Il fuoco sta a metà strada fra il vertice e il centro di curvatura.', 'f = R / 2.', f'f = {numero_it(raggio)} : 2 = {numero_it(raggio / 2)} cm.'],
            forma(i),
        )

    # 7-13. concettuali
    casi = [
        ('Ti guardi in uno specchio piano a 1,0 m di distanza. Dove vedi la tua immagine?',
         'A 1,0 m dietro lo specchio: è virtuale, dritta e della stessa dimensione',
         ['A 2,0 m dietro lo specchio: è reale e rimpicciolita', 'Sulla superficie dello specchio', 'Davanti allo specchio, alla stessa altezza degli occhi'],
         'Lo specchio piano forma un\'immagine virtuale simmetrica, alla stessa distanza dietro lo specchio e della stessa dimensione.'),
        ('Una lente divergente di un oggetto reale dà un\'immagine:',
         'Virtuale, dritta e rimpicciolita',
         ['Reale, capovolta e più grande', 'Reale, dritta e più grande', 'Nessuna immagine'],
         'La lente divergente allarga i raggi: i prolungamenti si incontrano davanti alla lente, dove si forma un\'immagine virtuale.'),
        ('Un fascio di raggi paralleli all\'asse che attraversa una lente convergente:',
         'Converge nel fuoco dalla parte opposta',
         ['Esce ancora parallelo', 'Diverge come da una sorgente davanti alla lente', 'Torna indietro'],
         'Per definizione il fuoco è il punto in cui si riuniscono i raggi paralleli all\'asse dopo la lente convergente.'),
        ('La luce bianca che attraversa un prisma si separa perché:',
         'Ogni colore ha un indice di rifrazione diverso',
         ['Il prisma colora la luce', 'I colori hanno tutti la stessa frequenza', 'La luce bianca ha un solo colore'],
         'La dispersione dipende dal fatto che l\'indice di rifrazione cambia con il colore: il rosso devia meno, il viola di più.'),
        ('Perché in un giorno di sole vediamo i tuoi occhi neri?',
         'La pupilla si allarga e assorbe più luce',
         ['La luce entra tutta dall\'iride', 'La pupilla è la lente dell\'occhio', 'Gli occhi si difendono dai raggi'],
         'L\'iride regola la quantità di luce: con poca luce la pupilla si allarga.'),
        ('Un oggetto immerso in acqua sembra più vicino perché:',
         'La luce cambia direzione passando dall\'acqua all\'aria',
         ['L\'acqua ingrandisce gli oggetti', 'La luce viaggia più veloce in acqua', 'Gli occhi si abituano all\'acqua'],
         'La rifrazione fa deviare i raggi che escono dall\'acqua e l\'immagine appare più vicina.'),
        ('La lunghezza d\'onda della luce rossa rispetto a quella blu è:',
         'Maggiore',
         ['Minore', 'Uguale', 'Sempre nulla'],
         'Il rosso ha lunghezza d\'onda maggiore (circa 700 nm) del blu (circa 450 nm); la frequenza è invece minore.'),
        ('Perché il cielo è azzurro?',
         'Perché l\'atmosfera diffonde più la luce blu che la rossa',
         ['Perché lo spazio è azzurro', 'Perché il Sole emette solo luce blu', 'Perché l\'acqua del mare si riflette'],
         'La diffusione di Rayleigh favorisce le lunghezze d\'onda corte, come il blu.'),
        ('Uno specchio convesso da un\'immagine:',
         'Virtuale, dritta e rimpicciolita',
         ['Reale, capovolta e ingrandita', 'Reale, dritta e ingrandita', 'Della stessa dimensione'],
         'Lo specchio convesso allarga il campo visivo e forma immagini virtuali, dritte e più piccole.'),
        ('Le lenti degli occhiali da miopia sono:',
         'Divergenti',
         ['Convergenti', 'Specchi', 'Prismi'],
         'Un miope vede nitidi gli oggetti vicini: una lente divergente sposta l\'immagine sulla retina.'),
        ('La luce nel vuoto viaggia a:',
         '3,0×10⁸ m/s',
         ['340 m/s', '3,0×10⁶ m/s', 'Infinita'],
         'La velocità della luce nel vuoto è c ≈ 3,0×10⁸ m/s, la massima possibile.'),
        ('Un raggio di luce che passa da un mezzo più denso a uno meno denso:',
         'Si allontana dalla normale',
         ['Si avvicina alla normale', 'Non cambia direzione', 'Torna indietro sempre'],
         'Passando a un mezzo meno denso la luce accelera e il raggio si allontana dalla normale; oltre l\'angolo limite avviene la riflessione totale.'),
    ]
    for domanda, giusta, sbagliate, spiegazione in casi:
        arg.scelta(
            domanda,
            [giusta] + sbagliate,
            giusta,
            spiegazione,
            ['Rileggi le leggi della riflessione e della rifrazione.', 'Disegna la normale alla superficie e gli angoli rispetto a essa.', 'Ricorda che la luce cambia velocità passando da un mezzo all\'altro.'],
        )

    return arg
