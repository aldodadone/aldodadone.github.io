"""Materia e trasformazioni: circa 200 esercizi (13 a scelta + 7 a completamento per generatore)."""

from comune import numero_it


def distrattori_interi(valore, candidati):
    """Quattro distrattori interi e positivi: niente «0,2 flaconi» o «0,3 giorni».

    Si scartano i candidati non interi, nulli o uguali alla risposta e, se
    servono altre opzioni, si completa con multipli e vicini interi del valore.
    """
    uscita = []
    extra = [valore * k for k in (2, 3, 10)] + [valore + k for k in (1, 2, 3, 5, 10)]
    for c in list(candidati) + extra:
        c = int(round(c))
        if c > 0 and c != int(round(valore)) and c not in uscita:
            uscita.append(c)
        if len(uscita) == 4:
            break
    return uscita


def aggiungi(b):
    arg = b.argomento(
        'materia',
        'Materia e trasformazioni',
        'Biennio',
        'Stati di aggregazione, passaggi di stato, sostanze pure e miscugli, densità, leggi ponderali.',
    )

    def forma(i):
        return 'completamento' if i % 3 == 0 else 'scelta'

    # 1. quante dosi si ricavano da una confezione
    confezioni = [
        ("soda caustica", 2.5, 250), ("cloruro di sodio", 1.2, 150), ("zucchero", 5, 125),
        ("bicarbonato di sodio", 0.75, 25), ("solfato di rame", 3, 60), ("carbonato di calcio", 4, 80),
        ("permanganato di potassio", 10, 200), ("acido citrico", 1.5, 50), ("urea", 6, 40),
        ("ioduro di potassio", 0.5, 20), ("nitrato di ammonio", 8, 100), ("gesso", 2, 400),
        ("solfato di magnesio", 12, 300), ("gel di silice", 0.4, 80), ("allume", 7.5, 150),
    ]
    for i, (prodotto, kg, dose) in enumerate(b.campione(confezioni, 15)):
        grammi = round(kg * 1000, 2)
        dosi = round(grammi / dose, 2)
        arg.quantita(
            f"Una confezione di {prodotto} contiene {numero_it(kg)} kg. Ogni prova di laboratorio richiede {numero_it(dose)} g di prodotto. Quante prove si possono preparare?",
            dosi, '',
            distrattori_interi(dosi, [grammi, dose, dosi * 2, dosi * 10]),
            f"Prima la massa va portata in grammi: {numero_it(kg)} kg = {numero_it(grammi)} g. Poi si divide per la dose: {numero_it(grammi)} : {numero_it(dose)} = {numero_it(dosi)} prove.",
            ['1 kg = 1000 g.', f"{numero_it(kg)} kg = {numero_it(grammi)} g.", f"{numero_it(grammi)} : {numero_it(dose)} = {numero_it(dosi)}."],
            forma(i),
        )
    # 2. quante compresse per una dose prescritta
    farmaci = [
        ("paracetamolo", 500, 1.5), ("ibuprofene", 200, 0.8), ("acido acetilsalicilico", 100, 0.3),
        ("amoxicillina", 250, 0.5), ("vitamina C", 500, 2), ("ferro", 125, 0.5),
        ("magnesio", 400, 1.2), ("potassio", 600, 1.8), ("calcio", 500, 2),
        ("zinco", 50, 0.2), ("metformina", 500, 1.5), ("levotiroxina", 100, 0.5),
        ("caffeina", 200, 1), ("teobromina", 250, 1.25), ("sodio", 400, 2),
    ]
    for i, (farmaco, mg, dose_g) in enumerate(b.campione(farmaci, 15)):
        dose_mg = round(dose_g * 1000, 1)
        compresse = round(dose_mg / mg, 2)
        arg.quantita(
            f"Ogni compressa di {farmaco} contiene {numero_it(mg)} mg di principio attivo. Il medico prescrive una dose da {numero_it(dose_g)} g. Quante compresse servono?",
            compresse, '',
            distrattori_interi(compresse, [dose_mg, mg, compresse * 2, compresse * 10]),
            f"La dose in milligrammi è {numero_it(dose_g)} g = {numero_it(dose_mg)} mg; dividendo per il contenuto di una compressa: {numero_it(dose_mg)} : {numero_it(mg)} = {numero_it(compresse)} compresse.",
            ['1 g = 1000 mg.', f"{numero_it(dose_g)} g = {numero_it(dose_mg)} mg.", f"{numero_it(dose_mg)} : {numero_it(mg)} = {numero_it(compresse)}."],
            forma(i),
        )
    # 3. quanti flaconi riempie una tanica
    taniche = [
        ("soluzione fisiologica", 2, 500), ("disinfettante", 1.5, 250), ("sciroppo", 0.75, 150),
        ("acqua distillata", 5, 250), ("soluzione salina", 1, 125), ("tintura di iodio", 3, 200),
        ("alcol etilico", 0.5, 100), ("glicerina", 4, 250), ("acqua ossigenata", 2.5, 500),
        ("aceto", 10, 200), ("olio lubrificante", 0.25, 50), ("soluzione di rame", 1.2, 300),
        ("siero", 6, 150), ("emulsione", 0.8, 400), ("detergente", 1.5, 500),
    ]
    for i, (liquido, litri, ml) in enumerate(b.campione(taniche, 15)):
        millilitri = round(litri * 1000, 1)
        flaconi = round(millilitri / ml, 2)
        arg.quantita(
            f"Una tanica contiene {numero_it(litri)} L di {liquido}. Quanti flaconi da {numero_it(ml)} mL si possono riempire?",
            flaconi, '',
            distrattori_interi(flaconi, [millilitri, ml, flaconi * 2, flaconi * 10]),
            f"Il volume in millilitri è {numero_it(litri)} L = {numero_it(millilitri)} mL; dividendo per la capacità del flacone: {numero_it(millilitri)} : {numero_it(ml)} = {numero_it(flaconi)} flaconi.",
            ['1 L = 1000 mL.', f"{numero_it(litri)} L = {numero_it(millilitri)} mL.", f"{numero_it(millilitri)} : {numero_it(ml)} = {numero_it(flaconi)}."],
            forma(i),
        )
    # 4. per quanti giorni basta una cisterna
    cisterne = [
        (0.5, 250), (1, 200), (2, 400), (0.2, 100), (3, 300), (0.1, 50),
        (4, 500), (0.05, 25), (2.5, 250), (0.01, 10), (1.5, 150), (0.02, 10),
    ]
    for i, (m3, consumo) in enumerate(b.campione(cisterne, 10)):
        litri = round(m3 * 1000, 2)
        giorni = round(litri / consumo, 2)
        arg.quantita(
            f"Una cisterna contiene {numero_it(m3)} m³ d'acqua. Ogni giorno se ne consumano {numero_it(consumo)} L. Per quanti giorni basta l'acqua?",
            giorni, '',
            distrattori_interi(giorni, [litri, consumo, giorni * 2, giorni * 10]),
            f"Il volume in litri è {numero_it(m3)} m³ = {numero_it(litri)} L; dividendo per il consumo quotidiano: {numero_it(litri)} : {numero_it(consumo)} = {numero_it(giorni)} {'giorno' if giorni == 1 else 'giorni'}.",
            ['1 m³ = 1000 L.', f"{numero_it(m3)} m³ = {numero_it(litri)} L.", f"{numero_it(litri)} : {numero_it(consumo)} = {numero_it(giorni)}."],
            forma(i),
        )
    # 5. densità da massa e volume
    materiali = [
        ('alluminio', 2.7), ('ferro', 7.9), ('rame', 8.9), ('argento', 10.5),
        ('piombo', 11.3), ('oro', 19.3), ('ghiaccio', 0.92), ('sughero', 0.24),
        ('legno di pino', 0.6), ('vetro', 2.5), ('marmo', 2.7), ('ottone', 8.5),
    ]
    coppie = [(nome, d, v) for nome, d in materiali for v in (20, 25, 50, 100, 200, 250)]
    for i, (nome, d, v) in enumerate(b.campione(coppie, 20)):
        m = round(d * v, 2)
        arg.quantita(
            f'Un oggetto di {nome} ha una massa di {numero_it(m)} g e un volume di {numero_it(v)} cm³. Quanto vale la sua densità?',
            d, 'g/cm³',
            [round(v / m, 3), round(d * 2, 2), round(d / 2, 2), round(d * 10, 2)],
            f'La densità è la massa divisa per il volume: {numero_it(m)} : {numero_it(v)} = {numero_it(d)} g/cm³.',
            ['d = m / V.', f'd = {numero_it(m)} g : {numero_it(v)} cm³.', f'd = {numero_it(d)} g/cm³: ogni centimetro cubo pesa {numero_it(d)} g.'],
            forma(i),
        )

    # 6. massa da densità e volume
    for i, (nome, d, v) in enumerate(b.campione(coppie, 16)):
        m = round(d * v, 2)
        arg.quantita(
            f'Quanto pesa un blocco di {nome} (densità {numero_it(d)} g/cm³) che occupa {numero_it(v)} cm³?',
            m, 'g',
            [round(m / 2, 2), round(m * 2, 2), round(m / 10, 2), round(d + v, 2)],
            f'La massa è densità per volume: m = d · V = {numero_it(d)} · {numero_it(v)} = {numero_it(m)} g.',
            ['Dalla definizione di densità: m = d · V.', f'm = {numero_it(d)} g/cm³ · {numero_it(v)} cm³.', f'm = {numero_it(m)} g.'],
            forma(i),
        )

    # 7. volume da massa e densità
    for i, (nome, d, v) in enumerate(b.campione(coppie, 16)):
        m = round(d * v, 2)
        arg.quantita(
            f'Quanto volume occupano {numero_it(m)} g di {nome} (densità {numero_it(d)} g/cm³)?',
            v, 'cm³',
            [round(v / 2, 2), round(v * 2, 2), round(m / (d * 10), 2), round(m + d, 2)],
            f'Il volume è la massa divisa per la densità: V = m / d = {numero_it(m)} : {numero_it(d)} = {numero_it(v)} cm³.',
            ['Dalla definizione di densità: V = m / d.', f'V = {numero_it(m)} g : {numero_it(d)} g/cm³.', f'V = {numero_it(v)} cm³.'],
            forma(i),
        )

    # 8. percentuale in massa
    percentuali = [(5, 50), (10, 80), (15, 200), (20, 250), (25, 100), (30, 150), (40, 500), (12, 60),
                   (18, 90), (6, 40), (35, 140), (45, 300), (8, 32), (22, 110), (50, 200), (9, 45)]
    for i, (soluto, soluzione) in enumerate(b.campione(percentuali, 16)):
        p = round(soluto / soluzione * 100, 2)
        arg.quantita(
            f'In {numero_it(soluzione)} g di soluzione ci sono {numero_it(soluto)} g di sale. Qual è la percentuale in massa del sale?',
            p, '%',
            [round(soluto / (soluzione - soluto) * 100, 2), round(p * 2, 2), round(p / 2, 2), round(p + 5, 2)],
            f'Percentuale in massa = soluto : soluzione · 100 = {numero_it(soluto)} : {numero_it(soluzione)} · 100 = {numero_it(p)}%.',
            ['La percentuale in massa rapporta il soluto alla soluzione intera, non al solvente.', f'{numero_it(soluto)} : {numero_it(soluzione)} = {numero_it(round(soluto / soluzione, 4))}.', f'Moltiplicando per 100 si ottiene {numero_it(p)}%.'],
            forma(i),
        )

    # 9. conservazione della massa
    reagenti = [(8, 8), (12, 32), (4, 16), (10, 15), (6, 24), (14, 8), (20, 5), (9, 21),
                (16, 24), (30, 10), (7, 18), (25, 15), (11, 9), (18, 6), (22, 28)]
    for i, (a, c) in enumerate(b.campione(reagenti, 15)):
        totale = a + c
        arg.quantita(
            f'In una reazione {numero_it(a)} g di zolfo si combinano completamente con {numero_it(c)} g di ossigeno. Quanti grammi di prodotto si formano?',
            totale, 'g',
            [abs(a - c), a, c, totale * 2],
            f'La legge di conservazione della massa dice che la massa dei reagenti è uguale a quella dei prodotti: {numero_it(a)} + {numero_it(c)} = {numero_it(totale)} g.',
            ['In una trasformazione chimica gli atomi si riorganizzano, non si creano né si distruggono.', 'La massa dei prodotti è la somma delle masse dei reagenti.', f'{numero_it(a)} + {numero_it(c)} = {numero_it(totale)} g.'],
            forma(i),
        )

    # 10. temperature di sostanze e apparecchi
    fredde = [
        ("L'azoto liquido", 77), ("L'ossigeno liquido", 90), ("L'anidride carbonica solida", 195),
        ("Il ghiaccio fondente", 273), ("L'acqua in ebollizione", 373), ("L'aria di una stanza estiva", 300),
        ("Il forno domestico", 473), ("La salamoia refrigerante", 255),
    ]
    for i, (sostanza, kelvin) in enumerate(b.campione(fredde, 8)):
        c = kelvin - 273
        arg.quantita(
            f"{sostanza} ha una temperatura caratteristica di {numero_it(kelvin)} K. A quanti gradi Celsius corrisponde?",
            c, '°C',
            [kelvin, kelvin - 100, kelvin + 273, round(kelvin / 2, 1)],
            f"Dalla relazione T(K) = t(°C) + 273 si ricava t = {numero_it(kelvin)} − 273 = {numero_it(c)} °C.",
            ['Lo zero assoluto è 0 K, cioè −273 °C.', 't(°C) = T(K) − 273.', f"t = {numero_it(kelvin)} − 273 = {numero_it(c)} °C."],
            forma(i),
        )
    for i, (apparecchio, c) in enumerate(b.campione([
            ("un congelatore", -18), ("un forno per dolci", 180), ("un bagno di fusione", 0),
            ("un bagno termostatico", 37), ("un serbatoio di azoto liquido", -196), ("una cantina", 12),
            ("un boiler", 60), ("un motore surriscaldato", 110)], 8)):
        kelvin = c + 273
        arg.quantita(
            f"La temperatura di {apparecchio} è {numero_it(c)} °C. Quanti kelvin sono?",
            kelvin, 'K',
            [round(273 - c, 1), kelvin * 2, abs(c) + 100, kelvin + 100],
            f"Si aggiunge 273: T = {numero_it(c)} + 273 = {numero_it(kelvin)} K.",
            ['Lo zero assoluto corrisponde a −273 °C.', 'T(K) = t(°C) + 273.', f"T = {numero_it(c)} + 273 = {numero_it(kelvin)} K."],
            forma(i),
        )
    # 11. legge delle proporzioni definite
    casi = [(a, round(a * k, 2)) for a in (2, 4, 6, 8, 10, 12, 15, 20) for k in (1.5, 2, 2.5)]
    for i, (a, c) in enumerate(b.campione(casi, 14)):
        doppio = i % 2 == 0
        quantita_nota = a * 2 if doppio else a / 2
        risposta = c * 2 if doppio else c / 2
        arg.quantita(
            f'In un composto {numero_it(a)} g di un elemento si combinano con {numero_it(c)} g di un altro. Quanti grammi del secondo elemento si combinano con {numero_it(quantita_nota)} g del primo?',
            risposta, 'g',
            [risposta * 2, risposta / 2, a + c, abs(c - a)],
            f'La legge delle proporzioni definite dice che il rapporto fra le masse è costante: {numero_it(a)} : {numero_it(c)} = {numero_it(quantita_nota)} : x, quindi x = {numero_it(risposta)} g.',
            ['In un composto lo stesso rapporto di massa vale per ogni campione.', f'Rapporto = {numero_it(a)} : {numero_it(c)}.', f'x = {numero_it(risposta)} g.'],
            forma(i),
        )

    # 12. passaggi di stato
    stati = [
        ('Che cosa succede durante la fusione?',
         'Un solido passa allo stato liquido',
         ['Un liquido passa allo stato aeriforme', 'Un aeriforme passa allo stato liquido', 'Un solido passa direttamente allo stato aeriforme'],
         'La fusione è il passaggio da solido a liquido: avviene, per l\'acqua, a 0 °C.'),
        ('Il passaggio diretto dallo stato solido allo stato aeriforme si chiama:',
         'Sublimazione',
         ['Evaporazione', 'Condensazione', 'Solidificazione'],
         'La sublimazione salta lo stato liquido: la si osserva, per esempio, nel ghiaccio secco.'),
        ('La condensazione è il passaggio da:',
         'Aeriforme a liquido',
         ['Liquido ad aeriforme', 'Solido a liquido', 'Liquido a solido'],
         'Condensando il vapore si torna al liquido: è quello che succede sul vetro freddo.'),
        ('La solidificazione è il passaggio da:',
         'Liquido a solido',
         ['Solido a liquido', 'Liquido ad aeriforme', 'Aeriforme a solido'],
         'Solidificando, un liquido diventa solido: l\'acqua congela a 0 °C.'),
        ('Durante l\'ebollizione di un liquido puro la temperatura:',
         'Resta costante finché dura il passaggio',
         ['Sale gradualmente', 'Scende fino a 0 °C', 'Oscilla fra due valori'],
         'Il calore fornito serve a rompere i legami fra le molecole, non ad aumentare la temperatura.'),
        ('Quale passaggio di stato libera calore nell\'ambiente?',
         'La condensazione',
         ['La fusione', 'L\'evaporazione', 'La sublimazione'],
         'Condensazione e solidificazione liberano il calore che fusione e vaporizzazione avevano assorbito.'),
        ('Il brinamento è il passaggio da:',
         'Aeriforme a solido',
         ['Solido ad aeriforme', 'Liquido a solido', 'Solido a liquido'],
         'Il vapore acqueo che diventa ghiaccio sulle superfici fredde è un brinamento.'),
        ('L\'evaporazione di un liquido avviene:',
         'A qualsiasi temperatura, dalla superficie',
         ['Solo a 100 °C, in tutta la massa', 'Solo sotto i 0 °C', 'Solo nel vuoto'],
         'L\'evaporazione riguarda le molecole più veloci in superficie e avviene a ogni temperatura.'),
        ('Che cosa distingue l\'ebollizione dall\'evaporazione?',
         'Nell\'ebollizione il passaggio avviene in tutta la massa',
         ['L\'ebollizione avviene solo in superficie', 'L\'evaporazione richiede 100 °C', 'Sono lo stesso fenomeno con nomi diversi'],
         'Nell\'ebollizione si formano bolle di vapore in tutto il liquido, a una temperatura determinata dalla pressione.'),
        ('Se la pressione esterna aumenta, il punto di ebollizione dell\'acqua:',
         'Aumenta',
         ['Diminuisce', 'Resta 100 °C', 'Dipende solo dal volume'],
         'In pentola a pressione l\'acqua bolle sopra i 100 °C; in montagna, con meno pressione, bolle prima.'),
    ]
    for domanda, giusta, sbagliate, spiegazione in stati:
        arg.scelta(
            domanda,
            [giusta] + sbagliate,
            giusta,
            spiegazione,
            ['Rileggi la definizione dei passaggi di stato.', 'Ricorda che fusione e vaporizzazione assorbono calore, condensazione e solidificazione lo liberano.', 'Controlla se il passaggio salta lo stato liquido.'],
        )

    # 13. sostanze pure e miscugli
    purezza = [
        ('Che cosa caratterizza un miscuglio eterogeneo?',
         'Mostra parti con proprietà diverse anche a occhio nudo',
         ['Ha una composizione uniforme in ogni punto', 'È sempre trasparente', 'È formato da un solo elemento chimico'],
         'In un miscuglio eterogeneo le componenti restano distinguibili, come sabbia e acqua.'),
        ('L\'acqua distillata è:',
         'Una sostanza pura',
         ['Un miscuglio omogeneo', 'Un miscuglio eterogeneo', 'Un elemento'],
         'L\'acqua distillata contiene solo molecole di H₂O: è un composto, quindi una sostanza pura.'),
        ('L\'aria che respiriamo è:',
         'Un miscuglio omogeneo di gas',
         ['Una sostanza pura', 'Un miscuglio eterogeneo', 'Un composto chimico'],
         'Azoto, ossigeno e altri gas si mescolano in modo uniforme: è una soluzione gassosa.'),
        ('Un composto chimico ha:',
         'Composizione fissa e proprietà diverse da quelle degli elementi che lo formano',
         ['Composizione variabile', 'Le stesse proprietà dei suoi elementi', 'Sempre due soli atomi'],
         'Nell\'acqua l\'idrogeno e l\'ossigeno sono sempre nel rapporto 2 : 1, e il composto ha proprietà nuove.'),
        ('Che cosa distingue un elemento da un composto?',
         'L\'elemento è fatto di un solo tipo di atomi',
         ['Il composto è fatto di un solo tipo di atomi', 'L\'elemento si può separare con la filtrazione', 'Non c\'è differenza'],
         'Un elemento non si scompone con mezzi chimici; un composto sì, nei suoi elementi.'),
        ('Una soluzione è:',
         'Un miscuglio omogeneo di soluto e solvente',
         ['Un miscuglio eterogeneo', 'Una sostanza pura', 'Un composto ionico'],
         'Nella soluzione le particelle di soluto sono disperse in modo uniforme nel solvente.'),
        ('Il latte intero è:',
         'Un miscuglio eterogeneo',
         ['Una sostanza pura', 'Un elemento', 'Un composto'],
         'Goccioline di grasso restano sospese nell\'acqua: a livello microscopico le fasi sono due.'),
        ('Acqua e olio in un bicchiere formano:',
         'Un miscuglio eterogeneo con due fasi',
         ['Una soluzione', 'Un composto', 'Una sostanza pura'],
         'I due liquidi non si mescolano e restano separati in due strati.'),
        ('Quale grandezza NON basta per riconoscere una sostanza pura?',
         'Il volume del campione',
         ['La densità', 'La temperatura di fusione', 'La temperatura di ebollizione'],
         'Densità e temperature di fusione ed ebollizione sono proprietà caratteristiche; il volume dipende da quanto materiale c\'è.'),
        ('L\'acciaio è:',
         'Un miscuglio omogeneo di ferro e carbonio',
         ['Un elemento', 'Un composto chimico', 'Un miscuglio eterogeneo'],
         'Nell\'acciaio il carbonio è disperso nel ferro in modo uniforme: è una lega, cioè un miscuglio omogeneo.'),
    ]
    for domanda, giusta, sbagliate, spiegazione in purezza:
        arg.scelta(
            domanda,
            [giusta] + sbagliate,
            giusta,
            spiegazione,
            ['Distingui sostanza pura, miscuglio omogeneo e miscuglio eterogeneo.', 'Un composto ha composizione fissa; un miscuglio no.', 'Pensa a quante fasi si distinguono a occhio.'],
        )

    # 14. separazione dei miscugli
    separazioni = [
        ('Come separi la sabbia dall\'acqua?',
         'Per filtrazione',
         ['Per distillazione', 'Per cromatografia', 'Per evaporazione del sale'],
         'La sabbia è insolubile: resta sul filtro mentre l\'acqua passa.'),
        ('Come separi il sale dall\'acqua di mare?',
         'Per evaporazione o distillazione',
         ['Per filtrazione', 'Per decantazione', 'Con una calamita'],
         'Il sale è disciolto: la filtrazione non lo trattiene, bisogna far evaporare l\'acqua o distillarla.'),
        ('Come separi due liquidi miscibili con punti di ebollizione diversi?',
         'Per distillazione frazionata',
         ['Per filtrazione', 'Per setacciatura', 'Per decantazione'],
         'Il liquido più volatile evapora prima e viene raccolto nel condensatore.'),
        ('Come separi la limatura di ferro dalla sabbia?',
         'Con una calamita',
         ['Per distillazione', 'Per cromatografia', 'Sciogliendola in acqua'],
         'Il ferro è magnetico: la calamita lo attira e lo separa dalla sabbia.'),
        ('La centrifugazione serve a separare:',
         'Un solido sospeso da un liquido',
         ['Due gas', 'Due liquidi miscibili', 'Un elemento da un composto'],
         'La forza centrifuga fa depositare più in fretta le particelle sospese.'),
        ('La cromatografia su carta separa i componenti di un miscuglio grazie a:',
         'Diverse velocità di migrazione sul supporto',
         ['Diverse densità', 'Diversa magnetizzazione', 'Diverse temperature di fusione'],
         'Ogni sostanza si muove con velocità diversa sulla carta: si separano in macchie distinte.'),
        ('La decantazione sfrutta:',
         'La differenza di densità fra le fasi',
         ['La differenza di temperatura', 'Il magnetismo', 'La solubilità'],
         'Lasciando riposare, la fase più densa si deposita sul fondo.'),
        ('La setacciatura separa:',
         'Particelle solide di dimensioni diverse',
         ['Un soluto da un solvente', 'Due gas', 'Due liquidi'],
         'Il setaccio trattiene i grani più grossi e lascia passare quelli fini.'),
    ]
    for domanda, giusta, sbagliate, spiegazione in separazioni:
        arg.scelta(
            domanda,
            [giusta] + sbagliate,
            giusta,
            spiegazione,
            ['Chiediti se la sostanza da separare è disciolta o no.', 'La filtrazione trattiene i solidi insolubili.', 'La distillazione sfrutta le diverse temperature di ebollizione.'],
        )

    # 15. densità e galleggiamento
    galleggia = [
        ('Un corpo con densità 0,80 g/cm³ immerso in acqua:',
         'Galleggia, perché è meno denso dell\'acqua',
         ['Affonda, perché è meno denso dell\'acqua', 'Resta sospeso a metà', 'Sale sul fondo se è grande'],
         'Un corpo galleggia quando la sua densità è minore di quella del liquido, cioè 1,0 g/cm³ per l\'acqua.'),
        ('Un sasso con densità 2,6 g/cm³ messo in acqua:',
         'Affonda',
         ['Galleggia', 'Resta sospeso', 'Si scioglie'],
         'Con densità maggiore di quella dell\'acqua il peso supera la spinta di Archimede e il corpo affonda.'),
        ('Perché l\'olio resta sopra l\'acqua?',
         'Perché ha densità minore',
         ['Perché è più caldo', 'Perché è più viscoso', 'Perché non si mescola'],
         'L\'olio ha densità circa 0,92 g/cm³ contro 1,0 g/cm³ dell\'acqua: la fase meno densa sta sopra.'),
        ('Quanto pesa 1,0 L di acqua?',
         '1,0 kg',
         ['100 g', '10 kg', '0,1 kg'],
         'Con densità 1,0 kg/L, un litro d\'acqua ha massa 1,0 kg.'),
        ('Un cubo di ghiaccio in acqua:',
         'Galleggia con una piccola parte emersa',
         ['Affonda completamente', 'Galleggia con metà del volume emerso', 'Resta sospeso'],
         'Il ghiaccio ha densità 0,92 g/cm³: circa il 92% del volume resta immerso.'),
        ('La densità relativa di un corpo rispetto all\'acqua si ottiene:',
         'Dividendo la sua densità per quella dell\'acqua',
         ['Moltiplicando massa e volume', 'Sommando massa e volume', 'Dividendo il volume per la massa'],
         'È un numero puro: se è minore di 1 il corpo galleggia in acqua.'),
        ('Due corpi hanno lo stesso volume ma masse diverse:',
         'Ha densità maggiore quello con massa maggiore',
         ['Hanno la stessa densità', 'Ha densità maggiore quello con massa minore', 'La densità non dipende dalla massa'],
         'A parità di volume, la densità cresce con la massa.'),
        ('Un liquido con densità 13,6 g/cm³ è:',
         'Il mercurio',
         ['L\'acqua', 'L\'etanolo', 'L\'olio d\'oliva'],
         'Il mercurio è il liquido più denso a temperatura ambiente: 13,6 g/cm³.'),
    ]
    for domanda, giusta, sbagliate, spiegazione in galleggia:
        arg.scelta(
            domanda,
            [giusta] + sbagliate,
            giusta,
            spiegazione,
            ['Confronta la densità del corpo con quella del liquido.', 'Sotto 1,0 g/cm³ il corpo galleggia in acqua.', 'Ricorda che 1 L d\'acqua pesa 1 kg.'],
        )

    return arg
