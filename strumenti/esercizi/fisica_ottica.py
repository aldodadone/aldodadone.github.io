"""Ottica: 200 esercizi (13 a scelta + 7 a completamento per generatore)."""

import math

from comune import numero_it


def aggiungi(b):
    rng = b.rng
    arg = b.argomento(
        'ottica',
        'Ottica e radiazioni',
        'Triennio',
        'Riflessione, rifrazione, lenti e specchi, dispersione, velocità della luce.',
    )

    def forma(i):
        return 'scelta' if i < 13 else 'completamento'

    # 1. immagine in uno specchio piano
    for i, (distanza, spostamento) in enumerate(b.campione([
        (2.4, 0.4), (1.8, 0.3), (3.0, 0.5), (2.0, 0.2), (1.5, 0.5), (4.0, 1.0),
        (2.5, 0.5), (3.2, 0.8), (1.2, 0.2), (5.0, 1.5), (2.8, 0.6), (1.6, 0.4),
        (3.5, 0.5),
    ], 13)):
        vicino = round(distanza - spostamento, 2)
        distanza_immagine = round(2 * vicino, 2)
        arg.quantita(
            f"Ti trovi a {numero_it(distanza)} m da uno specchio piano e ti avvicini di {numero_it(spostamento)} m. Quanto vale ora la distanza fra te e la tua immagine?",
            distanza_immagine, 'm',
            [vicino, round(2 * distanza, 2), round(distanza, 2), round(2 * distanza - spostamento, 2)],
            f"L'immagine è simmetrica, alla stessa distanza dietro lo specchio: ora sei a {numero_it(vicino)} m, quindi la distanza vale il doppio, {numero_it(distanza_immagine)} m.",
            ['Nello specchio piano l\'immagine sta alla stessa distanza dietro lo specchio.', f'Nuova distanza dallo specchio: {numero_it(distanza)} − {numero_it(spostamento)} = {numero_it(vicino)} m.', f'Distanza dall\'immagine: 2 · {numero_it(vicino)} = {numero_it(distanza_immagine)} m.'],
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

    # 5. angolo limite in una fibra ottica
    for i, (nucleo, guaina) in enumerate(b.campione([
        (1.50, 1.45), (1.52, 1.48), (1.48, 1.46), (1.50, 1.40), (1.60, 1.50),
    ], 5)):
        angolo = round(math.degrees(math.asin(guaina / nucleo)), 1)
        arg.quantita(
            f"Una fibra ottica ha il nucleo con indice di rifrazione {numero_it(nucleo)} e la guaina con indice {numero_it(guaina)}. Quanto vale l'angolo limite per la riflessione totale, misurato rispetto alla normale?",
            angolo, '°',
            [round(90 - angolo, 1), round(angolo * 2, 1), round(angolo / 2, 1), round(90 - angolo / 2, 1)],
            f"sin θ = n₂ : n₁ = {numero_it(guaina)} : {numero_it(nucleo)} = {numero_it(round(guaina / nucleo, 3))}, quindi θ ≈ {numero_it(angolo)}°.",
            ['L\'angolo limite si ha quando il raggio rifratto sfiora la superficie di separazione.', f'sin θ = {numero_it(guaina)} : {numero_it(nucleo)}.', f'θ ≈ {numero_it(angolo)}°.'],
            forma(i),
        )

    # 6. distanza focale dall'ingrandimento
    for i, (p, ingrandimento) in enumerate(b.campione([
        (30, 0.5), (20, 1.0), (25, 0.25), (40, 0.5), (15, 2.0), (50, 0.25),
        (18, 0.5), (24, 1.0),
    ], 8)):
        q = round(p * ingrandimento, 2)
        focale = round(p * q / (p + q), 2)
        arg.quantita(
            f"Una lente convergente forma di un oggetto posto a {numero_it(p)} cm un'immagine con ingrandimento {numero_it(ingrandimento)}. Quanto vale la sua distanza focale?",
            focale, 'cm',
            [q, round(p + q, 2), round(focale * 2, 2), round(2 * p, 2)],
            f"Da G = q / p si ha q = G · p = {numero_it(q)} cm; poi 1/f = 1/p + 1/q dà f = p q : (p + q) = {numero_it(focale)} cm.",
            ['L\'ingrandimento è G = q / p, quindi q = G · p.', f'q = {numero_it(ingrandimento)} · {numero_it(p)} = {numero_it(q)} cm.', f'f = {numero_it(p)} · {numero_it(q)} : {numero_it(round(p + q, 2))} = {numero_it(focale)} cm.'],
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
        ('Perché la pupilla ci appare nera?',
         'La luce che vi entra viene quasi tutta assorbita',
         ['È coperta da una pellicola nera', 'Emette luce che non vediamo', 'Riflette tutta la luce che riceve'],
         'La pupilla è un foro: la luce entra, viene assorbita dentro l\'occhio e quasi niente torna verso chi guarda.'),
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
        ('Uno specchio convesso dà un\'immagine:',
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

    # 8. rifrazione dalla legge di Snell
    for i, (n, incidenza) in enumerate(b.campione([(n, a) for n in (1.33, 1.5, 1.6, 1.7, 1.8, 2.4) for a in (20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70)], 25)):
        rifratto = round(math.degrees(math.asin(math.sin(math.radians(incidenza)) / n)), 1)
        nome = {1.33: 'acqua', 1.5: 'vetro', 1.6: 'vetro flint', 1.7: 'vetro denso', 1.8: 'zircone', 2.4: 'diamante'}[n]
        arg.quantita(
            f"Un raggio di luce entra dall'aria nel {nome} (n = {numero_it(n)}) con un angolo di incidenza di {numero_it(incidenza)}°. Quanto vale l'angolo di rifrazione?",
            rifratto, '°',
            [round(90 - rifratto, 1), round(incidenza * n, 1), round(incidenza / n, 1), round(incidenza - rifratto, 1)],
            f"Legge di Snell: sin θ₂ = sin θ₁ : n = sin {numero_it(incidenza)}° : {numero_it(n)} = {numero_it(round(math.sin(math.radians(incidenza)) / n, 3))}, quindi θ₂ ≈ {numero_it(rifratto)}°.",
            ['La legge di Snell è n₁ sin θ₁ = n₂ sin θ₂, con n₁ = 1 nell\'aria.', f'sin θ₂ = sin {numero_it(incidenza)}° : {numero_it(n)}.', f'θ₂ ≈ {numero_it(rifratto)}°: entrando in un mezzo più denso il raggio si avvicina alla normale.'],
            forma(i),
        )

    # 9. distanza focale dalla coppia p, q
    for i, (p, q) in enumerate(b.campione([(p, q) for p in (10, 15, 20, 25, 30, 40, 50) for q in (10, 15, 20, 30, 40, 60)], 24)):
        focale = round(p * q / (p + q), 2)
        arg.quantita(
            f"Una lente convergente forma l'immagine di un oggetto posto a {numero_it(p)} cm a una distanza di {numero_it(q)} cm. Quanto vale la sua distanza focale?",
            focale, 'cm',
            [round(p + q, 1), round(p * q / (q - p), 2) if q != p else round(p / 2, 2), round(abs(p - q), 1), round(focale * 2, 2)],
            f"Da 1/f = 1/p + 1/q ricavo f = p q / (p + q) = {numero_it(p)} · {numero_it(q)} : {numero_it(p + q)} = {numero_it(focale)} cm.",
            ['Uso l\'equazione dei punti coniugati: 1/f = 1/p + 1/q.', f'La somma degli inversi vale 1/{numero_it(p)} + 1/{numero_it(q)}.', f'f = {numero_it(focale)} cm.'],
            forma(i),
        )

    # 10. immagine di uno specchio concavo
    for i, (focale, p) in enumerate(b.campione([(f, p) for f in (10, 15, 20, 25, 30) for p in (15, 20, 25, 30, 40, 50, 60) if p > f], 24)):
        q = round(p * focale / (p - focale), 1)
        arg.quantita(
            f"Un oggetto è a {numero_it(p)} cm da uno specchio concavo con distanza focale {numero_it(focale)} cm. A che distanza si forma l'immagine?",
            q, 'cm',
            [round(p - focale, 1), round(p * focale / (p + focale), 2), round(p + focale, 1), round(focale / 2, 1)],
            f"Per lo specchio 1/f = 1/p + 1/q: 1/q = 1/{numero_it(focale)} − 1/{numero_it(p)}, quindi q = {numero_it(q)} cm davanti allo specchio.",
            ['Per gli specchi vale 1/f = 1/p + 1/q.', f'1/q = 1/{numero_it(focale)} − 1/{numero_it(p)}.', f'q = {numero_it(q)} cm.'],
            forma(i),
        )

    # 11. due lenti sottili a contatto
    for i, (p1, p2) in enumerate(b.campione([
        (2.0, 1.5), (3.0, -1.0), (4.0, 2.0), (-2.0, -1.0), (1.5, 1.0), (5.0, -2.0),
        (2.5, -1.5), (6.0, 2.0), (-3.0, -1.5), (1.0, 2.0), (3.0, 1.0), (-1.0, -2.5),
        (1.5, 2.5), (4.0, -3.0),
    ], 14)):
        potenza = round(p1 + p2, 2)
        focale = round(100 / potenza, 2)
        arg.quantita(
            f"Due lenti sottili a contatto hanno poteri di {numero_it(p1)} e {numero_it(p2)} diottrie. Quanto vale la distanza focale del sistema, in centimetri?",
            focale, 'cm',
            [round(100 / p1, 2), round(100 / p2, 2), round(100 / (p1 - p2), 2), round(focale * 2, 2)],
            f"I poteri diottrici si sommano: P = {numero_it(p1)} + ({numero_it(p2)}) = {numero_it(potenza)} diottrie, quindi f = 1/P = {numero_it(round(1 / potenza, 3))} m = {numero_it(focale)} cm.",
            ['Per lenti sottili a contatto i poteri diottrici si sommano.', f'P = {numero_it(potenza)} diottrie.', f'f = 100 : {numero_it(potenza)} = {numero_it(focale)} cm.'],
            forma(i),
        )

    # 12. frequenza e lunghezza d'onda della luce
    for i, f_thz in enumerate(b.campione([300, 375, 400, 430, 500, 545, 600, 650, 750, 1000], 20)):
        lam = round(3e5 / f_thz, 0)
        arg.quantita(
            f"Una luce ha frequenza di {numero_it(f_thz)} THz. Quanto vale la sua lunghezza d'onda nel vuoto (c = 3,0×10⁸ m/s)?",
            lam, 'nm',
            [round(f_thz, 1), round(3e5 * f_thz, 0), round(lam / 2, 0), round(lam * 2, 0)],
            f"λ = c / f = 3,0×10⁸ : ({numero_it(f_thz)}×10¹²) = {numero_it(round(3e5 / f_thz, 0))}×10⁻⁹ m = {numero_it(lam, 0)} nm.",
            ['La frequenza in THz è 10¹² Hz.', 'λ = c / f.', f'λ ≈ {numero_it(lam, 0)} nm.'],
            forma(i),
        )
    for i, lam_nm in enumerate(b.campione([350, 400, 450, 500, 550, 600, 650, 700, 750, 800], 20)):
        f_thz = round(3e5 / lam_nm, 0)
        arg.quantita(
            f"Una luce ha lunghezza d'onda di {numero_it(lam_nm)} nm. Quanto vale la sua frequenza (c = 3,0×10⁸ m/s)? Rispondi in THz.",
            f_thz, 'THz',
            [round(lam_nm, 1), round(3e5 / lam_nm * 2, 0), round(3e5 / lam_nm / 2, 0), round(lam_nm / 1000, 3)],
            f"f = c / λ = 3,0×10⁸ : ({numero_it(lam_nm)}×10⁻⁹) ≈ {numero_it(f_thz, 0)}×10¹² Hz = {numero_it(f_thz, 0)} THz.",
            ['La lunghezza d\'onda in nm è 10⁻⁹ m.', 'f = c / λ.', f'f ≈ {numero_it(f_thz, 0)} THz.'],
            forma(i),
        )

    # 13. distanza dell'oggetto dalla coppia f, q
    for i, (focale, q) in enumerate(b.campione([(f, q) for f in (10, 15, 20, 25, 30) for q in (15, 20, 25, 30, 40, 50, 60) if q > f], 20)):
        p = round(q * focale / (q - focale), 1)
        arg.quantita(
            f"Una lente convergente con distanza focale {numero_it(focale)} cm forma un'immagine a {numero_it(q)} cm. A che distanza si trova l'oggetto?",
            p, 'cm',
            [round(q - focale, 1), round(q * focale / (q + focale), 2), round(q + focale, 1), round(focale / 2, 1)],
            f"Da 1/f = 1/p + 1/q ricavo 1/p = 1/{numero_it(focale)} − 1/{numero_it(q)}, quindi p = {numero_it(p)} cm.",
            ['1/f = 1/p + 1/q.', f'1/p = 1/{numero_it(focale)} − 1/{numero_it(q)}.', f'p = {numero_it(p)} cm davanti alla lente.'],
            forma(i),
        )

    # 14. concettuali aggiuntive
    altri = [
        ('Che cosa succede a un raggio che colpisce la superficie di separazione con un angolo maggiore dell\'angolo limite?',
         'Viene riflesso totalmente nel mezzo di partenza',
         ['Passa tutto nel secondo mezzo', 'Si ferma sulla superficie', 'Si sdoppia in due raggi'],
         'Oltre l\'angolo limite non c\'è più raggio rifratto: la luce resta nel mezzo più denso. È il principio della fibra ottica.'),
        ('Una lente convergente forma di un oggetto molto lontano un\'immagine:',
         'Reale, capovolta e nel piano focale',
         ['Virtuale, dritta e ingrandita', 'Reale e dritta', 'All\'infinito'],
         'I raggi che arrivano paralleli convergono nel fuoco: l\'immagine è reale, capovolta e posta a distanza focale.'),
        ('La fibra ottica trasporta la luce grazie a:',
         'Riflessioni totali successive sulle pareti',
         ['Lenti disposte in serie', 'Specchi alle due estremità', 'Diffusione della luce'],
         'La luce resta nel nucleo perché colpisce la guaina con un angolo maggiore di quello limite.'),
        ('In un prisma il colore che devia di più è:',
         'Il viola',
         ['Il rosso', 'Il giallo', 'Tutti deviano allo stesso modo'],
         'L\'indice di rifrazione cresce verso il viola, che quindi subisce la deviazione maggiore.'),
        ('Un oggetto posto oltre il doppio della focale di una lente convergente dà un\'immagine:',
         'Reale, capovolta e rimpicciolita',
         ['Virtuale, dritta e ingrandita', 'Reale, dritta e ingrandita', 'Reale e della stessa dimensione'],
         'Fra f e 2f si forma un\'immagine reale, capovolta e più piccola dell\'oggetto.'),
        ('Che cosa misura il potere diottrico di una lente?',
         'L\'inverso della distanza focale in metri',
         ['Il diametro della lente', 'L\'ingrandimento massimo', 'La lunghezza d\'onda che trasmette'],
         'P = 1/f con f in metri: più la lente è curva, più corta è la focale e maggiore è il potere in diottrie.'),
        ('Un microscopio composto usa:',
         'Due lenti convergenti, obiettivo e oculare',
         ['Una lente divergente e uno specchio', 'Due specchi piani', 'Un prisma e una lente divergente'],
         'L\'obiettivo forma un\'immagine reale ingrandita, che l\'oculare usa come oggetto e ingrandisce ancora.'),
        ('La luce che passa dall\'acqua all\'aria, rispetto alla normale:',
         'Si allontana dalla normale',
         ['Si avvicina alla normale', 'Non cambia direzione', 'Viene sempre riflessa'],
         'Passando a un mezzo meno denso la luce accelera e il raggio rifratto si allontana dalla normale.'),
    ]
    for domanda, giusta, sbagliate, spiegazione in altri:
        arg.scelta(
            domanda,
            [giusta] + sbagliate,
            giusta,
            spiegazione,
            ['Disegna la normale alla superficie e gli angoli rispetto a essa.', 'Ricorda che l\'indice di rifrazione cambia con il colore e con il mezzo.', 'Controlla se l\'immagine è reale o virtuale.'],
        )

    return arg
