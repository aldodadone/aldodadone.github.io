"""Biomolecole: circa 190 esercizi (13 a scelta + 7 a completamento per generatore)."""

from comune import numero_it


def aggiungi(b):
    arg = b.argomento(
        'biomolecole',
        'Biomolecole',
        'Biennio',
        'Carboidrati, lipidi, proteine, acidi nucleici: struttura, funzioni ed energia.',
    )

    def forma(i):
        return 'completamento' if i % 3 == 0 else 'scelta'

    # 1. numero di atomi in una molecola
    molecole = [
        ('glucosio', 'C₆H₁₂O₆', 24), ('saccarosio', 'C₁₂H₂₂O₁₁', 45), ('ribosio', 'C₅H₁₀O₅', 20),
        ('acido lattico', 'C₃H₆O₃', 12), ('acido acetico', 'C₂H₄O₂', 8), ('metanolo', 'CH₄O', 6),
        ('glicerina', 'C₃H₈O₃', 14), ('acido succinico', 'C₄H₈O₄', 16), ('fenolo', 'C₆H₆O', 13),
        ('etanolo', 'C₂H₆O', 9), ('acido ascorbico', 'C₆H₈O₆', 20), ('caffeina', 'C₈H₁₀N₄O₂', 24),
    ]
    for i, (nome, formula, atomi) in enumerate(b.campione(molecole, 12)):
        arg.quantita(
            f'Quanti atomi ci sono in tutto in una molecola di {nome} ({formula})?',
            atomi, 'atomi',
            [atomi + 1, atomi - 1, atomi * 2, atomi + 3],
            f'Sommando i pedici di {formula} si ottengono {numero_it(atomi)} atomi.',
            ['I pedici indicano quanti atomi di ogni elemento ci sono.', f'Per {formula} la somma è {numero_it(atomi)}.', 'Il numero di atomi non è la massa molare.'],
            forma(i),
        )

    # 2. legami peptidici
    for i, n in enumerate(b.campione([5, 8, 10, 12, 15, 20, 25, 30, 35, 40, 45, 50, 60, 75, 90, 100], 16)):
        arg.quantita(
            f'Una catena proteica è formata da {numero_it(n)} amminoacidi. Quanti legami peptidici ci sono?',
            n - 1, 'legami',
            [n, n + 1, n - 2, n * 2],
            f'Ogni legame peptidico unisce due amminoacidi: con {numero_it(n)} amminoacidi i legami sono {numero_it(n - 1)}.',
            ['Una catena di n amminoacidi ha n − 1 legami peptidici.', f'{numero_it(n)} − 1 = {numero_it(n - 1)}.', 'Il primo amminoacido ha il gruppo amminico libero.'],
            forma(i),
        )

    # 3. energia fornita da un nutriente
    nutrienti = [('carboidrati', 17), ('proteine', 17), ('lipidi', 38)]
    for i, (nutriente, kj) in enumerate(b.campione([(n, k) for n, k in nutrienti for _ in range(8)], 16)):
        massa = [10, 20, 25, 30, 40, 50, 80, 100, 150, 200][i % 10]
        energia = massa * kj
        arg.quantita(
            f'Quanta energia forniscono {numero_it(massa)} g di {nutriente}? (1 g di {nutriente} fornisce {numero_it(kj)} kJ)',
            energia, 'kJ',
            [energia / 2, energia * 2, massa * 4, kj * 10],
            f'L\'energia è la massa per il potere energetico: {numero_it(massa)} · {numero_it(kj)} = {numero_it(energia)} kJ.',
            [f'1 g di {nutriente} vale {numero_it(kj)} kJ.', f'{numero_it(massa)} · {numero_it(kj)}.', f'Si ottengono {numero_it(energia)} kJ.'],
            forma(i),
        )

    # 4. percentuale di energia dai lipidi
    diete = [(800, 400, 300), (1000, 600, 400), (600, 300, 300), (1200, 500, 300),
             (900, 700, 400), (1500, 800, 700), (500, 200, 300), (1100, 400, 500),
             (700, 600, 200), (1300, 900, 800), (400, 400, 200), (1600, 600, 800)]
    for i, (carb, lip, prot) in enumerate(b.campione(diete, 12)):
        totale = carb + lip + prot
        p = round(lip / totale * 100, 1)
        arg.quantita(
            f'Una dieta fornisce ogni giorno {numero_it(carb)} kJ dai carboidrati, {numero_it(lip)} kJ dai lipidi e {numero_it(prot)} kJ dalle proteine. Qual è la percentuale di energia che viene dai lipidi?',
            p, '%',
            [round(carb / totale * 100, 1), round(prot / totale * 100, 1), round(p * 2, 1), round(lip / carb * 100, 1)],
            f'L\'energia totale è {numero_it(totale)} kJ; i lipidi sono {numero_it(lip)} : {numero_it(totale)} · 100 = {numero_it(p)}%.',
            ['Si somma l\'energia di tutti i nutrienti.', f'{numero_it(carb)} + {numero_it(lip)} + {numero_it(prot)} = {numero_it(totale)} kJ.', f'{numero_it(lip)} : {numero_it(totale)} · 100 = {numero_it(p)}%.'],
            forma(i),
        )

    # 5. idrogeni in un monosaccaride
    for i, n in enumerate(b.campione([3, 4, 5, 6, 7, 8, 9, 10], 8)):
        arg.quantita(
            f'Un monosaccaride ha formula CₙH₂ₙOₙ. Quanti atomi di idrogeno ha la molecola con {numero_it(n)} atomi di carbonio?',
            2 * n, 'idrogeni',
            [n, n + 2, 2 * n + 1, n * 3],
            f'Con n = {numero_it(n)} gli idrogeni sono 2·{numero_it(n)} = {numero_it(2 * n)}.',
            ['Negli zuccheri idrogeno e ossigeno stanno nel rapporto 2 : 1.', 'Il numero di idrogeni è 2n.', f'2 · {numero_it(n)} = {numero_it(2 * n)}.'],
            forma(i),
        )

    # 6. quoziente respiratorio
    respirazione = [(10, 7), (20, 20), (10, 8), (20, 17), (10, 9), (20, 15),
                    (30, 30), (15, 10.5), (40, 32), (25, 17.5)]
    for i, (o2, co2) in enumerate(b.campione(respirazione, 10)):
        quoziente = round(co2 / o2, 2)
        if quoziente >= 0.98:
            substrato = "carboidrati"
        elif quoziente <= 0.75:
            substrato = "lipidi"
        else:
            substrato = "una miscela di carboidrati e lipidi"
        arg.quantita(
            f"In un esperimento un animale consuma {numero_it(o2)} mol di O₂ e libera {numero_it(co2)} mol di CO₂. Qual è il suo quoziente respiratorio (CO₂/O₂)?",
            quoziente, "",
            [round(o2 / co2, 2), round(quoziente * 2, 2), round(2 * quoziente - 1, 2), round(1 - quoziente, 2)],
            f"Il quoziente respiratorio è il rapporto fra CO₂ prodotto e O₂ consumato: {numero_it(co2)} : {numero_it(o2)} = {numero_it(quoziente)}. Un valore così indica {substrato}.",
            ["Si rapportano le moli di CO₂ e di O₂.", f"QR = {numero_it(co2)} : {numero_it(o2)}.", f"QR = {numero_it(quoziente)}, tipico di {substrato}."],
            forma(i),
        )

    # 7. massa di una proteina
    for i, n in enumerate(b.campione([40, 60, 80, 100, 120, 150, 200, 250, 300, 400], 10)):
        massa = n * 110
        arg.quantita(
            f'Una proteina è formata da {numero_it(n)} amminoacidi. Quanto vale la sua massa molecolare, se un amminoacido pesa in media 110 u?',
            massa, 'u',
            [massa / 2, massa * 2, n * 100, n * 120],
            f'La massa è {numero_it(n)} · 110 = {numero_it(massa)} u, cioè circa {numero_it(round(massa / 1000, 1))} kDa.',
            ['Si moltiplica il numero di amminoacidi per la massa media.', f'{numero_it(n)} · 110.', f'{numero_it(massa)} u.'],
            forma(i),
        )

    # 8. moli di ATP
    for i, energia in enumerate(b.campione([60, 90, 120, 150, 300, 450, 600, 900, 30, 750], 10)):
        moli = round(energia / 30, 1)
        arg.quantita(
            f'L\'idrolisi di una mole di ATP libera circa 30 kJ. Quante moli di ATP servono per fornire {numero_it(energia)} kJ?',
            moli, 'mol',
            [round(moli * 2, 1), round(moli / 2, 1), energia, round(energia / 60, 1)],
            f'Si divide l\'energia per quella di una mole: {numero_it(energia)} : 30 = {numero_it(moli)} mol.',
            ['Ogni mole di ATP libera circa 30 kJ.', f'{numero_it(energia)} : 30.', f'Servono {numero_it(moli)} mol.'],
            forma(i),
        )

    # 9. lipidi per una certa energia
    for i, energia in enumerate(b.campione([190, 380, 570, 760, 950, 1140, 1520, 1900, 285, 95], 10)):
        grammi = round(energia / 38, 1)
        arg.quantita(
            f'Quanti grammi di lipidi servono per fornire {numero_it(energia)} kJ? (1 g di lipidi fornisce 38 kJ)',
            grammi, 'g',
            [round(grammi * 2, 1), round(grammi / 2, 1), round(energia / 17, 1), energia],
            f'Si divide l\'energia per 38: {numero_it(energia)} : 38 = {numero_it(grammi)} g.',
            ['I lipidi forniscono 38 kJ per grammo.', f'{numero_it(energia)} : 38.', f'Servono {numero_it(grammi)} g.'],
            forma(i),
        )

    # 10. percentuale di carbonio in un composto organico
    composti = [('glucosio C₆H₁₂O₆', 72, 180), ('saccarosio C₁₂H₂₂O₁₁', 144, 342),
                ('acido acetico C₂H₄O₂', 24, 60), ('etanolo C₂H₆O', 24, 46),
                ('glicerina C₃H₈O₃', 36, 92), ('acido lattico C₃H₆O₃', 36, 90),
                ('ribosio C₅H₁₀O₅', 60, 150), ('metanolo CH₄O', 12, 32),
                ('acido succinico C₄H₈O₄', 48, 118), ('fenolo C₆H₆O', 72, 94)]
    for i, (nome, carbonio, massa) in enumerate(b.campione(composti, 10)):
        p = round(carbonio / massa * 100, 1)
        arg.quantita(
            f'Qual è la percentuale in massa di carbonio nel {nome}? (C = 12 g/mol)',
            p, '%',
            [round(100 - p, 1), round(p * 2, 1), round(p / 2, 1), round(p + 10, 1)],
            f'Il carbonio pesa {numero_it(carbonio)} g su {numero_it(massa)} g: {numero_it(carbonio)} : {numero_it(massa)} · 100 = {numero_it(p)}%.',
            ['Si divide la massa del carbonio per la massa molare.', f'{numero_it(carbonio)} : {numero_it(massa)} = {numero_it(round(carbonio / massa, 3))}.', f'In percentuale: {numero_it(p)}%.'],
            forma(i),
        )

    # 11. carboidrati
    carboidrati = [
        ('Che cosa sono i carboidrati?', 'Zuccheri e loro polimeri, formati da carbonio, idrogeno e ossigeno',
         ['Catene di amminoacidi', 'Lipidi con gruppi fosfato', 'Acidi nucleici a doppia elica'],
         'La formula generale è (CH₂O)ₙ: da qui il nome «idrati di carbonio».'),
        ('Il glucosio è:', 'Un monosaccaride', ['Un disaccaride', 'Un polisaccaride', 'Un lipide'],
         'È uno zucchero semplice a sei atomi di carbonio, la principale fonte di energia delle cellule.'),
        ('Il saccarosio è formato da:', 'Glucosio e fruttosio', ['Glucosio e galattosio', 'Due molecole di glucosio', 'Glucosio e ribosio'],
         'È un disaccaride: il comune zucchero da tavola.'),
        ('Il legame che unisce due monosaccaridi si chiama:', 'Legame glicosidico', ['Legame peptidico', 'Legame fosfodiesterico', 'Legame a idrogeno'],
         'Si forma per condensazione, con eliminazione di una molecola d\'acqua.'),
        ('L\'amido e il glicogeno sono:', 'Polisaccaridi di riserva', ['Proteine strutturali', 'Lipidi di membrana', 'Acidi nucleici'],
         'L\'amido è la riserva delle piante, il glicogeno quella degli animali.'),
        ('La cellulosa è:', 'Un polisaccaride strutturale delle piante', ['Una proteina', 'Un lipide', 'Un monosaccaride'],
         'Forma le pareti cellulari; l\'uomo non ha l\'enzima per digerirla.'),
        ('Perché l\'amido è digeribile e la cellulosa no, pur essendo entrambi polimeri di glucosio?',
         'Perché cambia il tipo di legame fra le unità di glucosio',
         ['Perché la cellulosa ha più atomi', 'Perché l\'amido è un lipide', 'Perché la cellulosa non contiene glucosio'],
         'I legami β-1,4 della cellulosa non sono scissi dagli enzimi digestivi umani.'),
        ('Quale funzione hanno i carboidrati nelle membrane cellulari?', 'Formano glicoproteine e glicolipidi di riconoscimento',
         ['Trasportano ossigeno', 'Costituiscono il DNA', 'Catalizzano le reazioni'],
         'Gli zuccheri di superficie servono al riconoscimento fra cellule.'),
        ('La fibra alimentare è costituita soprattutto da:', 'Cellulosa e altri polisaccaridi non digeribili',
         ['Proteine animali', 'Grassi saturi', 'Amido cotto'],
         'Non viene assorbita ma favorisce il transito intestinale.'),
        ('Il glicogeno si accumula soprattutto in:', 'Fegato e muscoli', ['Polmoni e reni', 'Sangue e ossa', 'Cervello e pelle'],
         'Nel fegato regola la glicemia, nei muscoli fornisce energia locale.'),
        ('Da che cosa dipende il sapore dolce degli zuccheri?', 'Dalla struttura chimica che si lega ai recettori del gusto',
         ['Dal numero di atomi di carbonio soltanto', 'Dal colore', 'Dalla temperatura'],
         'Zuccheri diversi hanno potere dolcificante diverso, come il fruttosio rispetto al glucosio.'),
        ('Il lattosio è il disaccaride formato da:', 'Glucosio e galattosio', ['Glucosio e fruttosio', 'Due glucosi', 'Ribosio e desossiribosio'],
         'È lo zucchero del latte; chi non ha la lattasi non lo digerisce.'),
    ]
    for domanda, giusta, sbagliate, spiegazione in carboidrati:
        arg.scelta(
            domanda,
            [giusta] + sbagliate,
            giusta,
            spiegazione,
            ['I carboidrati sono zuccheri e polimeri degli zuccheri.', 'Monosaccaridi, disaccaridi, polisaccaridi.', 'La funzione dipende dalla struttura.'],
        )

    # 12. lipidi
    lipidi = [
        ('Che cosa distingue i lipidi dagli altri nutrienti?', 'Sono insolubili in acqua e solubili in solventi organici',
         ['Sono sempre solidi', 'Contengono azoto', 'Sono polimeri di glucosio'],
         'Sono molecole apolari, per questo non si sciolgono nell\'acqua.'),
        ('I trigliceridi sono formati da:', 'Glicerolo e tre acidi grassi', ['Glicerolo e tre amminoacidi', 'Due zuccheri e un fosfato', 'Una base azotata e uno zucchero'],
         'Si formano per esterificazione fra il glicerolo e gli acidi grassi.'),
        ('Un acido grasso saturo:', 'Non ha doppi legami nella catena', ['Ha almeno un doppio legame', 'Contiene azoto', 'È sempre liquido'],
         'La catena è lineare, le molecole si impacchettano e il grasso è solido.'),
        ('Un acido grasso insaturo:', 'Ha uno o più doppi legami nella catena', ['Non ha doppi legami', 'Non contiene carbonio', 'È sempre solido'],
         'I doppi legami creano pieghe e il grasso resta liquido (olio).'),
        ('I fosfolipidi sono importanti perché:', 'Formano il doppio strato delle membrane', ['Trasportano ossigeno', 'Costituiscono il DNA', 'Digestiscono le proteine'],
         'Hanno una testa idrofila e code idrofobe: in acqua si dispongono a doppio strato.'),
        ('Il colesterolo è:', 'Un lipide con funzione strutturale nelle membrane', ['Un carboidrato', 'Una proteina', 'Un acido nucleico'],
         'Rende la membrana meno fluida e serve da precursore di ormoni steroidei.'),
        ('Quale alimento è ricco di grassi saturi?', 'Burro', ['Olio d\'oliva', 'Salmone', 'Noci'],
         'I grassi animali sono in genere saturi, quelli vegetali e del pesce insaturi.'),
        ('I lipidi forniscono più energia dei carboidrati perché:', 'Hanno catene di carbonio più ridotte, ricche di idrogeno',
         ['Contengono ossigeno in più', 'Sono più piccoli', 'Si sciolgono in acqua'],
         'Con 38 kJ/g contro 17 kJ/g sono la riserva energetica più concentrata.'),
        ('Quale funzione NON è tipica dei lipidi?', 'Trasporto dell\'ossigeno nel sangue', ['Riserva energetica', 'Isolamento termico', 'Componente delle membrane'],
         'L\'ossigeno è trasportato dall\'emoglobina, una proteina.'),
        ('Gli steroidi derivano da:', 'Una struttura a quattro anelli di carbonio', ['Catene lineari di glucosio', 'Amminoacidi', 'Nucleotidi'],
         'Colesterolo, testosterone ed estrogeni hanno tutti lo scheletro steroideo.'),
    ]
    for domanda, giusta, sbagliate, spiegazione in lipidi:
        arg.scelta(
            domanda,
            [giusta] + sbagliate,
            giusta,
            spiegazione,
            ['I lipidi sono apolari.', 'Saturi: senza doppi legami; insaturi: con doppi legami.', 'I fosfolipidi costruiscono le membrane.'],
        )

    # 13. proteine
    proteine = [
        ('Le proteine sono polimeri di:', 'Amminoacidi', ['Monosaccaridi', 'Nucleotidi', 'Acidi grassi'],
         'Gli amminoacidi si uniscono con legami peptidici.'),
        ('Quanti amminoacidi diversi formano le proteine?', '20', ['4', '8', '64'],
         'Sono venti i mattoni delle proteine; le combinazioni possibili sono enormi.'),
        ('Un amminoacido contiene sempre:', 'Un gruppo amminico e un gruppo carbossilico', ['Due gruppi carbossilici', 'Un gruppo fosfato', 'Un anello aromatico'],
         'La parte variabile è la catena laterale R.'),
        ('Il legame peptidico si forma fra:', 'Il gruppo carbossilico di un amminoacido e il gruppo amminico del successivo',
         ['Due gruppi amminici', 'Due gruppi carbossilici', 'Due catene laterali'],
         'Con l\'eliminazione di una molecola d\'acqua.'),
        ('La struttura primaria di una proteina è:', 'La sequenza degli amminoacidi', ['La forma globulare', 'Il ripiegamento ad alfa elica', 'L\'unione di più catene'],
         'Dalla sequenza dipendono tutte le strutture successive.'),
        ('L\'alfa elica e il foglietto beta sono esempi di:', 'Struttura secondaria', ['Struttura primaria', 'Struttura terziaria', 'Struttura quaternaria'],
         'Sono ripiegamenti locali stabilizzati da legami a idrogeno.'),
        ('La denaturazione di una proteina:', 'Distrugge la struttura senza rompere i legami peptidici',
         ['Rompe tutti i legami peptidici', 'Aumenta l\'attività enzimatica', 'Trasforma la proteina in zucchero'],
         'Calore o pH estremi cambiano la forma e la proteina perde funzione.'),
        ('Gli enzimi sono proteine che:', 'Catalizzano le reazioni biologiche', ['Trasportano ossigeno', 'Formano le membrane', 'Conservano l\'informazione genetica'],
         'Abbassano l\'energia di attivazione e sono specifici per il substrato.'),
        ('L\'emoglobina è una proteina con struttura:', 'Quaternaria', ['Primaria', 'Secondaria', 'Terziaria soltanto'],
         'È formata da quattro catene, ciascuna con un gruppo eme.'),
        ('Un amminoacido essenziale è:', 'Un amminoacido che l\'organismo non sa produrre', ['Un amminoacido presente solo nelle piante', 'Un amminoacido senza azoto', 'Un amminoacido che non forma legami'],
         'Va introdotto con la dieta: sono nove per l\'uomo adulto.'),
        ('Quale legame tiene insieme le due catene dell\'insulina?', 'Ponti disolfuro', ['Legami peptidici', 'Legami glicosidici', 'Legami fosfodiesterici'],
         'I ponti fra cisteine stabilizzano la struttura della proteina.'),
        ('Una proteina che perde la sua forma:', 'Perde anche la sua funzione', ['Funziona meglio', 'Cambia il numero di amminoacidi', 'Diventa un lipide'],
         'La funzione dipende dalla forma: è il caso della denaturazione.'),
    ]
    for domanda, giusta, sbagliate, spiegazione in proteine:
        arg.scelta(
            domanda,
            [giusta] + sbagliate,
            giusta,
            spiegazione,
            ['Venti amminoacidi, legami peptidici.', 'Le strutture sono primaria, secondaria, terziaria, quaternaria.', 'La forma determina la funzione.'],
        )

    # 14. acidi nucleici
    nucleici = [
        ('I nucleotidi sono formati da:', 'Zucchero, base azotata e gruppo fosfato', ['Amminoacido e zucchero', 'Glicerolo e acidi grassi', 'Due zuccheri e un fosfato'],
         'Sono le unità del DNA e dell\'RNA.'),
        ('Nel DNA lo zucchero è:', 'Desossiribosio', ['Ribosio', 'Glucosio', 'Fruttosio'],
         'Nel DNA manca un ossigeno rispetto al ribosio dell\'RNA.'),
        ('Le basi azotate del DNA sono:', 'A, T, G, C', ['A, U, G, C', 'A, T, G, U', 'A, C, P, T'],
         'La timina è sostituita dall\'uracile nell\'RNA.'),
        ('Nel DNA l\'adenina si appaia con:', 'La timina', ['La guanina', 'La citosina', 'L\'uracile'],
         'A–T e G–C sono le coppie complementari, tenute insieme da legami a idrogeno.'),
        ('Una molecola di DNA è:', 'Una doppia elica antiparallela', ['Una singola catena lineare', 'Una proteina', 'Un polisaccaride'],
         'Le due catene sono complementari e corrono in direzioni opposte.'),
        ('La struttura del DNA fu scoperta con i dati di:', 'Rosalind Franklin e Wilkins', ['Mendel', 'Darwin', 'Pasteur'],
         'Le immagini di diffrazione a raggi X mostrarono l\'elica; Watson e Crick ne ricavarono il modello.'),
        ('L\'RNA differisce dal DNA perché:', 'Ha il ribosio e l\'uracile', ['Ha il desossiribosio e la timina', 'È sempre a doppia elica', 'Non contiene fosfato'],
         'L\'RNA è per lo più a singolo filamento e contiene uracile.'),
        ('Quali basi sono purine?', 'Adenina e guanina', ['Timina e citosina', 'Adenina e timina', 'Guanina e uracile'],
         'Le purine hanno due anelli, le pirimidine uno.'),
        ('Il legame che unisce i nucleotidi in una catena è:', 'Fosfodiesterico', ['Peptidico', 'Glicosidico', 'Idrogeno'],
         'Si forma fra il fosfato di un nucleotide e lo zucchero del successivo.'),
        ('A che cosa serve l\'ATP?', 'A trasferire energia nelle reazioni cellulari', ['A conservare l\'informazione genetica', 'A formare le membrane', 'A costruire le proteine'],
         'È il nucleotide trifosfato che alimenta il metabolismo.'),
    ]
    for domanda, giusta, sbagliate, spiegazione in nucleici:
        arg.scelta(
            domanda,
            [giusta] + sbagliate,
            giusta,
            spiegazione,
            ['DNA: desossiribosio, A-T-G-C. RNA: ribosio, A-U-G-C.', 'Le basi complementari sono A-T e G-C.', 'L\'ATP è la moneta energetica della cellula.'],
        )

    # 15. enzimi
    enzimi = [
        ('Un enzima accelera una reazione perché:', 'Abbassa l\'energia di attivazione', ['Aumenta la temperatura', 'Cambia i prodotti', 'Consuma il substrato'],
         'Offre un percorso con barriera energetica più bassa.'),
        ('Il sito attivo di un enzima è:', 'La zona dove si lega il substrato', ['La parte zuccherina', 'Il gruppo fosfato', 'La membrana della cellula'],
         'La forma del sito attivo è complementare al substrato.'),
        ('Un enzima è specifico perché:', 'Riconosce solo il substrato con la forma adatta', ['Funziona a qualsiasi pH', 'Non ha bisogno di acqua', 'Si consuma nella reazione'],
         'È il modello chiave-serratura, poi raffinato nel modello dell\'adattamento indotto.'),
        ('La temperatura ottimale di un enzima umano è circa:', '37 °C', ['0 °C', '100 °C', '60 °C'],
         'Oltre i 40-45 °C la proteina si denatura e perde attività.'),
        ('Un pH molto diverso da quello ottimale:', 'Riduce l\'attività dell\'enzima', ['La aumenta', 'Non ha effetto', 'Trasforma l\'enzima in zucchero'],
         'Il pH altera le cariche e la forma della proteina.'),
        ('Un cofattore enzimatico è:', 'Una molecola non proteica necessaria all\'enzima', ['Una proteina di trasporto', 'Un carboidrato di riserva', 'Un acido nucleico'],
         'Per esempio ioni metallici o vitamine; l\'insieme con l\'enzima si chiama oloenzima.'),
        ('Un inibitore competitivo:', 'Si lega al sito attivo al posto del substrato', ['Si lega lontano dal sito attivo', 'Aumenta l\'attività', 'Distrugge l\'enzima'],
         'La sua azione è vinta aumentando la concentrazione di substrato.'),
        ('Un inibitore non competitivo:', 'Si lega in un altro punto e cambia la forma dell\'enzima',          ['Occupa il sito attivo', 'Aumenta la velocità', 'È un substrato'],
         'Modifica la struttura e quindi l\'efficacia catalitica.'),
        ('La saturazione enzimatica si ha quando:', 'Tutti i siti attivi sono occupati', ['L\'enzima si è esaurito', 'Il substrato è finito', 'Non c\'è acqua'],
         'Oltre quel punto aumentare il substrato non aumenta la velocità.'),
        ('Perché gli enzimi si chiamano catalizzatori biologici?', 'Perché accelerano le reazioni senza essere consumati', ['Perché forniscono energia', 'Perché sono zuccheri', 'Perché si trovano solo nel fegato'],
         'Si rigenerano alla fine di ogni ciclo catalitico.'),
    ]
    for domanda, giusta, sbagliate, spiegazione in enzimi:
        arg.scelta(
            domanda,
            [giusta] + sbagliate,
            giusta,
            spiegazione,
            ['L\'enzima abbassa l\'energia di attivazione.', 'Temperatura e pH cambiano la forma della proteina.', 'L\'inibitore competitivo occupa il sito attivo.'],
        )

    # 16. acqua, sali e vitamine
    acqua = [
        ('Perché l\'acqua è un buon solvente per le sostanze ioniche?', 'È una molecola polare che circonda gli ioni',
         ['È apolare', 'Ha massa molecolare alta', 'È acida'],
         'Le sue cariche parziali separano e circondano cationi e anioni.'),
        ('L\'acqua ha un alto calore specifico: questo significa che:', 'Assorbe molto calore cambiando poco la sua temperatura',
         ['Si scalda subito', 'Non assorbe calore', 'Bollee a 50 °C'],
         'Aiuta a mantenere costante la temperatura del corpo.'),
        ('Quale proprietà dell\'acqua permette la risalita nelle piante?', 'La coesione fra le molecole', ['La sua acidità', 'Il suo colore', 'La sua densità'],
         'Le molecole si tengono con legami a idrogeno e formano una colonna continua.'),
        ('Il ghiaccio galleggia perché:', 'La sua densità è minore di quella dell\'acqua liquida', ['È più freddo', 'Contiene aria', 'Non ha legami a idrogeno'],
         'Nel ghiaccio le molecole formano un reticolo aperto.'),
        ('I sali minerali nell\'organismo:', 'Partecipano a molti processi, come la contrazione muscolare', ['Forniscono energia', 'Costituiscono il DNA', 'Sono vitamine'],
         'Calcio, potassio, sodio e ferro hanno ruoli essenziali.'),
        ('Il ferro è necessario perché:', 'Fa parte dell\'emoglobina', ['Forma le ossa', 'È un carboidrato', 'Produce energia direttamente'],
         'Senza ferro l\'ossigeno non viene trasportato bene: anemia.'),
        ('Il calcio è importante per:', 'Ossa, denti e contrazione muscolare', ['Trasporto dell\'ossigeno', 'Sintesi del DNA', 'Visione notturna'],
         'È anche coinvolto nella coagulazione del sangue.'),
        ('Le vitamine sono:', 'Sostanze organiche necessarie in piccole quantità', ['Sali minerali', 'Carboidrati di riserva', 'Proteine strutturali'],
         'Molte funzionano come coenzimi.'),
        ('La vitamina C è idrosolubile: questo significa che:', 'Va assunta regolarmente perché non si accumula', ['Si accumula nel fegato', 'Si scioglie nei grassi', 'È un minerale'],
         'Si elimina con le urine, quindi serve un apporto quotidiano.'),
        ('Le vitamine liposolubili sono:', 'A, D, E, K', ['B e C', 'C e B12', 'A e C'],
         'Si accumulano nei tessuti grassi e possono diventare tossiche in eccesso.'),
    ]
    for domanda, giusta, sbagliate, spiegazione in acqua:
        arg.scelta(
            domanda,
            [giusta] + sbagliate,
            giusta,
            spiegazione,
            ['L\'acqua è polare e forma legami a idrogeno.', 'I sali minerali non forniscono energia.', 'Vitamine idrosolubili e liposolubili si comportano diversamente.'],
        )

    return arg
