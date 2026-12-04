"""La cellula: circa 190 esercizi (13 a scelta + 7 a completamento per generatore)."""

from comune import numero_it


def aggiungi(b):
    arg = b.argomento(
        'cellula',
        'La cellula',
        'Biennio',
        'Cellule procarioti ed eucarioti, organuli, membrana, mitosi e meiosi, microscopia.',
    )

    def forma(i):
        return 'completamento' if i % 3 == 0 else 'scelta'

    # 1. ingrandimento del microscopio
    for i, (oculare, obiettivo) in enumerate(b.campione([(10, 10), (10, 40), (10, 100), (15, 40),
                                                          (15, 100), (10, 20), (10, 4), (5, 40),
                                                          (20, 40), (15, 10), (5, 10), (20, 100)], 12)):
        ingrandimento = oculare * obiettivo
        arg.quantita(
            f'Un microscopio ottico ha un oculare {numero_it(oculare)}× e un obiettivo {numero_it(obiettivo)}×. Quanto vale l\'ingrandimento totale?',
            ingrandimento, '×',
            [oculare + obiettivo, ingrandimento * 2, ingrandimento / 2, ingrandimento * 10],
            f'Gli ingrandimenti si moltiplicano: {numero_it(oculare)} · {numero_it(obiettivo)} = {numero_it(ingrandimento)}×.',
            ['L\'oculare e l\'obiettivo ingrandiscono uno dopo l\'altro.', f'{numero_it(oculare)} · {numero_it(obiettivo)}.', f'Ingrandimento totale {numero_it(ingrandimento)}×.'],
            forma(i),
        )

    # 2. cellule dopo n divisioni
    for i, n in enumerate(b.campione([2, 3, 4, 5, 6, 7, 8, 9, 10, 11], 10)):
        arg.quantita(
            f'Una cellula si divide per mitosi {numero_it(n)} volte. Quante cellule si ottengono?',
            2 ** n, 'cellule',
            [n * 2, 2 ** (n - 1) if n > 1 else 3, 2 ** n * 2, n * n],
            f'A ogni divisione il numero raddoppia: 2^{numero_it(n)} = {numero_it(2 ** n)} cellule.',
            ['Ogni mitosi raddoppia il numero di cellule.', 'Dopo n divisioni le cellule sono 2ⁿ.', f'2^{numero_it(n)} = {numero_it(2 ** n)}.'],
            forma(i),
        )

    # 3. cromosomi dopo la mitosi
    for i, n in enumerate(b.campione([4, 6, 8, 10, 12, 14, 16, 20, 24, 46], 10)):
        arg.quantita(
            f'Una cellula con {numero_it(n)} cromosomi si divide per mitosi. Quanti cromosomi ha ciascuna cellula figlia?',
            n, 'cromosomi',
            [n // 2, n * 2, n + 2, n - 2],
            f'La mitosi produce due cellule con lo stesso numero di cromosomi della cellula madre: {numero_it(n)}.',
            ['La mitosi è una divisione equazionale.', 'Il patrimonio genetico resta identico.', f'Le cellule figlie hanno {numero_it(n)} cromosomi.'],
            forma(i),
        )

    # 4. cromosomi dopo la meiosi
    for i, n in enumerate(b.campione([4, 6, 8, 10, 12, 16, 20, 24, 46, 48], 10)):
        arg.quantita(
            f'Una cellula con {numero_it(n)} cromosomi va incontro a meiosi. Quanti cromosomi ha ciascuna delle quattro cellule figlie?',
            n // 2, 'cromosomi',
            [n, n * 2, n // 4, n - 2],
            f'La meiosi dimezza il numero di cromosomi: {numero_it(n)} : 2 = {numero_it(n // 2)}.',
            ['La meiosi è una divisione riduzionale.', 'Si ottengono quattro cellule aploidi.', f'Ogni cellula figlia ha {numero_it(n // 2)} cromosomi.'],
            forma(i),
        )

    # 5. rapporto superficie/volume
    for i, lato in enumerate(b.campione([1, 2, 3, 4, 5, 6, 10, 12], 8)):
        rapporto = round(6 / lato, 2)
        arg.quantita(
            f'Una cellula a forma di cubo ha il lato di {numero_it(lato)} µm. Quanto vale il rapporto superficie/volume (in µm⁻¹)?',
            rapporto, 'µm⁻¹',
            [round(lato / 6, 2), round(rapporto * 2, 2), round(rapporto / 2, 2), round(6 * lato, 2)],
            f'Superficie 6·l² e volume l³: il rapporto è 6/l = 6 : {numero_it(lato)} = {numero_it(rapporto)} µm⁻¹.',
            ['Superficie = 6 · lato², volume = lato³.', 'Il rapporto vale 6 / lato.', f'6 : {numero_it(lato)} = {numero_it(rapporto)}.'],
            forma(i),
        )

    # 6. cellule in un volume di coltura
    for i, (milioni, microlitri) in enumerate(b.campione([(5, 200), (10, 50), (2, 500), (20, 100),
                                                          (4, 250), (8, 125), (1, 1000)], 7)):
        cellule = round(milioni * 1e6 * microlitri / 1000, 0)
        quante = "1 milione" if milioni == 1 else f"{numero_it(milioni)} milioni"
        arg.quantita(
            f"Una coltura contiene {quante} di cellule per mL. Quante cellule ci sono in {numero_it(microlitri)} µL?",
            cellule, "cellule",
            [round(cellule / 10, 0), round(cellule * 10, 0), round(milioni * 1e6, 0), round(milioni * microlitri, 0)],
            f"1 mL vale 1000 µL, quindi {numero_it(microlitri)} µL sono {numero_it(round(microlitri / 1000, 3))} mL: {numero_it(milioni)} · 10⁶ · {numero_it(round(microlitri / 1000, 3))} = {numero_it(cellule)} cellule.",
            ["Si converte il volume in millilitri.", f"{numero_it(milioni)} · 10⁶ cellule/mL per {numero_it(round(microlitri / 1000, 3))} mL.", f"Si ottengono {numero_it(cellule)} cellule."],
            forma(i),
        )

    # 7. crescita batterica con tempo di generazione
    for i, (minuti, generazione) in enumerate(b.campione([(20, 20), (40, 20), (60, 20), (120, 20),
                                                           (90, 30), (180, 30), (240, 40), (300, 30),
                                                           (100, 25), (150, 50)], 10)):
        divisioni = minuti // generazione
        cellule = 2 ** divisioni
        arg.quantita(
            f'Un batterio si divide ogni {numero_it(generazione)} minuti. Quante cellule si ottengono da una sola cellula dopo {numero_it(minuti)} minuti?',
            cellule, 'cellule',
            [divisioni * 2, cellule * 2, round(cellule / 3, 1), minuti // generazione + 2, cellule * 3],
            f'In {numero_it(minuti)} minuti ci sono {numero_it(divisioni)} generazioni, quindi 2^{numero_it(divisioni)} = {numero_it(cellule)} cellule.',
            [f'Numero di generazioni = {numero_it(minuti)} : {numero_it(generazione)} = {numero_it(divisioni)}.', 'Ogni generazione raddoppia il numero di cellule.', f'2^{numero_it(divisioni)} = {numero_it(cellule)}.'],
            forma(i),
        )

    # 8. lato di una cellula cubica dal rapporto superficie/volume
    for i, rapporto in enumerate(b.campione([0.5, 0.75, 1, 1.2, 1.5, 2, 2.4, 3, 4, 6], 10)):
        lato = round(6 / rapporto, 2)
        arg.quantita(
            f"Una cellula a forma di cubo ha un rapporto superficie/volume di {numero_it(rapporto)} µm⁻¹. Quanto misura il suo lato?",
            lato, "µm",
            [round(6 * rapporto, 2), round(rapporto / 6, 3), round(2 / rapporto, 2), round(1 / rapporto, 2)],
            f"Il rapporto vale 6/lato, quindi il lato è 6 : {numero_it(rapporto)} = {numero_it(lato)} µm.",
            ["Con superficie 6·l² e volume l³ il rapporto è 6/lato.", f"Si inverta la formula: lato = 6 : {numero_it(rapporto)}.", f"Il lato misura {numero_it(lato)} µm."],
            forma(i),
        )

    # 9. superficie e volume di cellule sferiche di dimensioni diverse
    for i, (volte, misura) in enumerate(b.campione([(2, "superficie"), (2, "volume"), (3, "superficie"),
                                                     (3, "volume"), (4, "superficie"), (4, "volume"),
                                                     (5, "superficie"), (5, "volume")], 8)):
        esponente = 2 if misura == "superficie" else 3
        fattore = volte ** esponente
        oggetto = "la superficie" if misura == "superficie" else "il volume"
        arg.quantita(
            f"Due cellule sono sferiche e una ha il diametro {numero_it(volte)} volte maggiore dell'altra. Quante volte è maggiore {oggetto} della cellula più grande?",
            fattore, "volte",
            [volte, volte ** (5 - esponente), fattore * 2, round(fattore / 2, 2)],
            f"La superficie cresce con il quadrato del diametro, il volume con il cubo: {oggetto} aumenta di {numero_it(volte)}^{esponente} = {numero_it(fattore)} volte.",
            ["Le dimensioni lineari crescono in proporzione al diametro.", "La superficie va con il quadrato, il volume con il cubo.", f"Qui cambia di {numero_it(fattore)} volte."],
            forma(i),
        )

    # 10. cromatidi dopo la replicazione
    for i, n in enumerate(b.campione([4, 6, 8, 10, 12, 16, 20, 24, 46], 9)):
        arg.quantita(
            f'Una cellula con {numero_it(n)} cromosomi duplica il DNA prima di dividersi. Quanti cromatidi ci sono in tutto?',
            2 * n, 'cromatidi',
            [n, n * 4, n + 2, n // 2],
            f'Ogni cromosoma replicato ha due cromatidi fratelli: {numero_it(n)} · 2 = {numero_it(2 * n)}.',
            ['Dopo la replicazione ogni cromosoma ha due cromatidi.', f'{numero_it(n)} · 2.', f'{numero_it(2 * n)} cromatidi.'],
            forma(i),
        )

    # 11. procarioti ed eucarioti
    procarioti = [
        ('Che cosa distingue una cellula procariote?', 'Non ha un nucleo delimitato da membrana',
         ['Ha molti organuli membranosi', 'Ha sempre cloroplasti', 'Ha un nucleo con doppia membrana'],
         'Il DNA dei procarioti è libero nel citoplasma, in una regione detta nucleoide.'),
        ('I batteri sono:', 'Procarioti', ['Eucarioti', 'Virus', 'Funghi'],
         'Sono organismi unicellulari senza nucleo né organuli membranosi.'),
        ('Quale struttura è tipica delle cellule vegetali e assente in quelle animali?', 'La parete di cellulosa',
         ['La membrana plasmatica', 'I mitocondri', 'Il nucleo'],
         'La parete rigida dà sostegno alla cellula vegetale.'),
        ('I cloroplasti si trovano:', 'Nelle cellule vegetali', ['In tutte le cellule animali', 'Nei batteri', 'Nei virus'],
         'Contengono clorofilla e svolgono la fotosintesi.'),
        ('I ribosomi servono a:', 'Sintetizzare le proteine', ['Produrre ATP', 'Conservare il DNA', 'Digerire i nutrienti'],
         'Si trovano liberi nel citoplasma o legati al reticolo endoplasmatico.'),
        ('Il nucleolo produce:', 'I ribosomi', ['L\'ATP', 'I lisosomi', 'La cellulosa'],
         'È la regione del nucleo dove si assemblano le subunità ribosomiali.'),
        ('Quale organulo contiene gli enzimi della respirazione cellulare?', 'Il mitocondrio',
         ['Il lisosoma', 'Il cloroplasto', 'Il reticolo endoplasmatico'],
         'La membrana interna dei mitocondri ospita la catena di trasporto degli elettroni.'),
        ('I lisosomi contengono:', 'Enzimi digestivi', ['Clorofilla', 'DNA', 'Cellulosa'],
         'Demoliscono sostanze estranee e organuli vecchi.'),
        ('L\'apparato di Golgi serve a:', 'Modificare e smistare le proteine', ['Produrre energia', 'Duplicare il DNA', 'Fare la fotosintesi'],
         'Riceve proteine dal reticolo e le prepara per la secrezione.'),
        ('Il reticolo endoplasmatico rugoso è ricoperto di:', 'Ribosomi', ['Clorofilla', 'Ciglia', 'Enzimi lisosomiali'],
         'È la sede della sintesi delle proteine destinate alla secrezione.'),
        ('Quale cellula ha il rapporto superficie/volume più favorevole?', 'Una cellula piccola',
         ['Una cellula grande', 'Una cellula sferica molto grande', 'Una cellula allungata e grossa'],
         'Più piccola è la cellula, maggiore è la superficie rispetto al volume, quindi più efficienti gli scambi.'),
        ('I pili e i flagelli servono a:', 'Muoversi o aderire', ['Fotosintesi', 'Divisione cellulare', 'Sintesi dei lipidi'],
         'Il flagello permette il movimento, i pili l\'adesione e lo scambio di materiale.'),
    ]
    for domanda, giusta, sbagliate, spiegazione in procarioti:
        arg.scelta(
            domanda,
            [giusta] + sbagliate,
            giusta,
            spiegazione,
            ['Procarioti: senza nucleo; eucarioti: con nucleo e organuli.', 'Piante: parete e cloroplasti.', 'Ogni organulo ha una funzione precisa.'],
        )

    # 12. organuli
    organuli = [
        ('Che cosa produce i mitocondri?', 'ATP attraverso la respirazione cellulare',
         ['Proteine', 'Clorofilla', 'DNA nucleare'],
         'Sono la centrale energetica della cellula.'),
        ('La membrana plasmatica è formata da:', 'Un doppio strato di fosfolipidi con proteine',
         ['Cellulosa e lignina', 'Proteine e DNA', 'Un solo strato di fosfolipidi'],
         'È il modello a mosaico fluido.'),
        ('Il citoplasma è:', 'La parte della cellula fra la membrana e il nucleo',
         ['Il nucleo', 'La parete cellulare', 'Il vacuolo'],
         'Contiene gli organuli e il citosol.'),
        ('Il vacuolo delle cellule vegetali serve a:', 'Conservare acqua e sostanze, dare turgore',
         ['Produrre ATP', 'Sintetizzare proteine', 'Digerire i batteri'],
         'Può occupare gran parte del volume cellulare.'),
        ('Il citoscheletro:', 'Sostiene la cellula e permette i movimenti interni',
         ['Contiene il DNA', 'Produce gli zuccheri', 'Forma la parete'],
         'È fatto di microtubuli, microfilamenti e filamenti intermedi.'),
        ('Quale organulo contiene il proprio DNA?', 'Il mitocondrio',
         ['Il lisosoma', 'Il vacuolo', 'Il ribosoma'],
         'Mitocondri e cloroplasti hanno DNA proprio, di origine endosimbiotica.'),
        ('La teoria endosimbiotica spiega:', 'L\'origine di mitocondri e cloroplasti da batteri inglobati',
         ['L\'origine del nucleo', 'La formazione dei ribosomi', 'La divisione cellulare'],
         'Una cellula ancestrale avrebbe inglobato batteri con cui visse in simbiosi.'),
        ('I centrioli partecipano a:', 'La divisione cellulare', ['La fotosintesi', 'La digestione', 'La sintesi dei lipidi'],
         'Formano il fuso mitotico nelle cellule animali.'),
        ('La cromatina è:', 'DNA associato a proteine nel nucleo', ['Un organulo', 'Una proteina di membrana', 'Un tipo di zucchero'],
         'Quando la cellula si divide si condensa in cromosomi.'),
        ('Perché la cellula si divide quando cresce troppo?', 'Gli scambi attraverso la membrana non bastano più',
         ['Il DNA scompare', 'La membrana si scioglie', 'I ribosomi si esauriscono'],
         'Con l\'aumentare del volume la superficie cresce meno del volume.'),
        ('Quale struttura manca nella cellula animale?', 'La parete cellulare', ['La membrana', 'Il nucleo', 'I mitocondri'],
         'La cellula animale ha solo la membrana, non la parete rigida.'),
        ('I microvilli aumentano:', 'La superficie di assorbimento', ['Il volume cellulare', 'Il numero di nuclei', 'La produzione di ATP'],
         'Si trovano per esempio nell\'intestino e nei tubuli renali.'),
        ('Le cellule staminali sono:', 'Cellule indifferenziate capaci di dividersi e specializzarsi',
         ['Cellule senza nucleo', 'Cellule morte', 'Batteri modificati'],
         'Possono dare origine a diversi tipi cellulari.'),
        ('Il differenziamento cellulare dipende da:', 'Quali geni vengono espressi', ['Dalla perdita di DNA', 'Dal numero di mitocondri', 'Dalla forma della membrana'],
         'Tutte le cellule hanno lo stesso DNA, ma ne usano parti diverse.'),
    ]
    for domanda, giusta, sbagliate, spiegazione in organuli:
        arg.scelta(
            domanda,
            [giusta] + sbagliate,
            giusta,
            spiegazione,
            ['Ogni organulo svolge una funzione specifica.', 'Mitocondri: energia; cloroplasti: fotosintesi.', 'Il differenziamento è espressione genica diversa.'],
        )

    # 13. mitosi
    mitosi = [
        ('Quante cellule si formano con una mitosi?', 'Due', ['Quattro', 'Una', 'Otto'],
         'La mitosi produce due cellule figlie identiche alla madre.'),
        ('In quale fase della mitosi i cromosomi si allineano al centro?', 'Metafase',
         ['Profase', 'Anafase', 'Telofase'],
         'Nella metafase i cromosomi sono sul piano equatoriale della cellula.'),
        ('Durante l\'anafase:', 'I cromatidi fratelli si separano e migrano ai poli',
         ['La membrana nucleare si riforma', 'Il DNA si duplica', 'I cromosomi si condensano'],
         'Le fibre del fuso tirano i cromatidi verso i poli opposti.'),
        ('La duplicazione del DNA avviene:', 'Prima della mitosi, nella fase S', ['Durante l\'anafase', 'Dopo la citodieresi', 'In telofase'],
         'Nel ciclo cellulare la fase S segue la G1 e precede la G2.'),
        ('La citodieresi è:', 'La divisione del citoplasma', ['La separazione dei cromosomi', 'La duplicazione del DNA', 'La condensazione della cromatina'],
         'Completa la divisione cellulare dopo la mitosi.'),
        ('La mitosi serve a:', 'Accrescere l\'organismo e riparare i tessuti', ['Produrre i gameti', 'Dimezzare i cromosomi', 'Aumentare la variabilità'],
         'Nei gameti si usa invece la meiosi.'),
        ('Quante divisioni cellulari comprende la meiosi?', 'Due', ['Una', 'Tre', 'Quattro'],
         'Meiosi I e meiosi II, con una sola replicazione del DNA.'),
        ('Quale evento rende la meiosi una fonte di variabilità?', 'Il crossing-over e l\'assortimento indipendente',
         ['La duplicazione del DNA', 'La citodieresi', 'La condensazione dei cromosomi'],
         'I cromosomi omologhi si scambiano pezzi e si distribuiscono a caso.'),
        ('Le cellule aploidi hanno:', 'Un solo cromosoma per ogni coppia', ['Due copie di ogni cromosoma', 'Nessun cromosoma', 'Solo cromosomi sessuali'],
         'Nei gameti umani ci sono 23 cromosomi, non 46.'),
        ('Dopo la fecondazione lo zigote è:', 'Diploide', ['Aploide', 'Triploide', 'Senza nucleo'],
         'Unisce i 23 cromosomi del gamete maschile e i 23 del femminile.'),
        ('La mitosi nelle cellule umane produce cellule con:', '46 cromosomi', ['23 cromosomi', '92 cromosomi', '12 cromosomi'],
         'Il numero diploide resta 46 in tutte le cellule somatiche.'),
        ('L\'apoptosi è:', 'La morte cellulare programmata', ['Una divisione cellulare', 'Una mutazione', 'Una forma di mitosi'],
         'Serve a eliminare cellule inutili o danneggiate senza infiammazione.'),
    ]
    for domanda, giusta, sbagliate, spiegazione in mitosi:
        arg.scelta(
            domanda,
            [giusta] + sbagliate,
            giusta,
            spiegazione,
            ['Mitosi: due cellule identiche, 46 cromosomi nell\'uomo.', 'Meiosi: quattro cellule aploidi.', 'Profase, metafase, anafase, telofase.'],
        )

    # 14. meiosi e riproduzione
    meiosi = [
        ('La meiosi produce:', 'Quattro cellule aploidi diverse', ['Due cellule diploidi identiche', 'Una sola cellula', 'Otto cellule diploidi'],
         'È il processo che forma i gameti negli organismi a riproduzione sessuata.'),
        ('Il crossing-over avviene:', 'In profase I, fra cromosomi omologhi', ['In metafase II', 'In anafase', 'In telofase'],
         'I cromosomi omologhi si scambiano segmenti di DNA.'),
        ('L\'assortimento indipendente riguarda:', 'La distribuzione casuale dei cromosomi omologhi ai poli',
         ['La duplicazione del DNA', 'La formazione della membrana', 'La citodieresi'],
         'Con 23 coppie le combinazioni possibili sono 2²³.'),
        ('Che cosa sono i cromosomi omologhi?', 'Due cromosomi con gli stessi geni, uno di origine materna e uno paterna',
         ['Due copie identiche dello stesso cromosoma', 'I cromosomi sessuali soltanto', 'Cromosomi di specie diverse'],
         'Portano gli stessi loci ma possono avere alleli diversi.'),
        ('La variabilità genetica dei figli dipende da:', 'Meiosi, crossing-over e fecondazione casuale',
         ['Solo dalla mitosi', 'Dalla duplicazione del DNA', 'Dalla citodieresi'],
         'Sono tre fonti di rimescolamento dei caratteri.'),
        ('Nei maschi la meiosi produce:', 'Quattro spermatozoi', ['Un solo spermatozoo', 'Due spermatozoi e due cellule di riserva', 'Quattro cellule uovo'],
         'Nelle femmine si forma una cellula uovo e tre globuli polari.'),
        ('Una cellula umana con 46 cromosomi entra in meiosi. Quante cellule e con quanti cromosomi?',
         'Quattro cellule con 23 cromosomi', ['Due cellule con 46', 'Quattro cellule con 46', 'Due cellule con 23'],
         'La meiosi riduce il numero di cromosomi alla metà.'),
        ('La fecondazione ripristina:', 'Il numero diploide di cromosomi', ['Il numero aploide', 'Un numero triploide', 'Nessun cromosoma'],
         'I due patrimoni aploidi si uniscono in uno zigote diploide.'),
        ('Che cosa distingue la meiosi II dalla mitosi?', 'Le cellule di partenza sono aploidi', ['Non separa i cromatidi', 'Non ha fuso', 'Duplica il DNA'],
         'È simile a una mitosi, ma su cellule con un solo set di cromosomi.'),
        ('La sindrome di Down è dovuta a:', 'Una trisomia del cromosoma 21', ['Una mancanza del cromosoma X', 'Una mutazione del DNA mitocondriale', 'Un\'infezione virale'],
         'La non disgiunzione in meiosi porta a tre copie del cromosoma 21.'),
        ('Nella meiosi I si separano:', 'I cromosomi omologhi', ['I cromatidi fratelli', 'I nucleoli', 'Le membrane'],
         'Nella meiosi II si separano poi i cromatidi fratelli.'),
        ('I gameti hanno un numero di cromosomi:', 'Aploide', ['Diploide', 'Triploide', 'Variabile a caso'],
         'È la metà del numero delle cellule somatiche.'),
    ]
    for domanda, giusta, sbagliate, spiegazione in meiosi:
        arg.scelta(
            domanda,
            [giusta] + sbagliate,
            giusta,
            spiegazione,
            ['La meiosi riduce i cromosomi a metà.', 'Crossing-over in profase I.', 'La fecondazione riporta il numero a diploide.'],
        )

    # 15. virus
    virus = [
        ('Un virus è:', 'Un\'entità infettiva formata da acido nucleico e proteine', ['Una cellula procariote', 'Un fungo unicellulare', 'Un organulo cellulare'],
         'Non è una cellula: per riprodursi deve usare una cellula ospite.'),
        ('Perché un virus non è considerato un essere vivente a tutti gli effetti?', 'Non ha un metabolismo proprio',
         ['Non contiene acido nucleico', 'È troppo grande', 'Non infetta le cellule'],
         'Fuori dalla cellula ospite è inerte come una particella.'),
        ('Il capside virale è:', 'L\'involucro proteico', ['Una membrana di cellulosa', 'Il materiale genetico', 'Un enzima'],
         'Protegge l\'acido nucleico e riconosce le cellule bersaglio.'),
        ('Il ciclo litico di un batteriofago:', 'Distrugge la cellula ospite liberando nuovi virus',
         ['Integra il DNA senza uccidere la cellula', 'Non produce nuovi virus', 'Trasforma la cellula in un organulo'],
         'La cellula si lisa e rilascia le nuove particelle virali.'),
        ('Nel ciclo lisogeno:', 'Il DNA virale si integra in quello della cellula ospite',
         ['Il virus distrugge subito la cellula', 'Il virus non entra mai', 'La cellula diventa più grande'],
         'Il profago resta quiescente e si replica con la cellula.'),
        ('Gli antibiotici sono efficaci contro:', 'I batteri', ['I virus', 'Tutti i microrganismi', 'Nessuno dei due'],
         'Un\'infezione virale non risponde agli antibiotici.'),
        ('I virus si riproducono:', 'Solo dentro una cellula ospite', ['Nel terreno di coltura da soli', 'Nell\'aria', 'Nell\'acqua distillata'],
         'Sfruttano ribosomi ed enzimi della cellula che infettano.'),
        ('Quale malattia è causata da un virus?', 'Il morbillo', ['La tubercolosi', 'Il colera', 'La salmonellosi'],
         'Morbillo, influenza e COVID-19 sono virali; tubercolosi e colera batteriche.'),
        ('I vaccini contengono:', 'Antigeni che stimolano la memoria immunitaria', ['Antibiotici', 'Anticorpi pronti', 'Virus sempre attivi e virulenti'],
         'Il sistema immunitario impara a riconoscere il patogeno senza ammalarsi.'),
        ('I batteriofagi sono virus che infettano:', 'I batteri', ['Le piante', 'Gli animali', 'I funghi'],
         'Sono stati usati anche per studiare la genetica molecolare.'),
    ]
    for domanda, giusta, sbagliate, spiegazione in virus:
        arg.scelta(
            domanda,
            [giusta] + sbagliate,
            giusta,
            spiegazione,
            ['Un virus non è una cellula.', 'Ha bisogno di un ospite per riprodursi.', 'Gli antibiotici non funzionano contro i virus.'],
        )

    # 16. teoria cellulare e microscopia
    teoria = [
        ('La teoria cellulare afferma che:', 'Tutti gli organismi sono formati da cellule', ['Le cellule nascono spontaneamente', 'Solo gli animali hanno cellule', 'Le cellule sono più grandi degli organi'],
         'Ogni cellula deriva da una cellula preesistente.'),
        ('Chi osservò per primo le cellule?', 'Robert Hooke', ['Charles Darwin', 'Gregor Mendel', 'Louis Pasteur'],
         'Nel 1665 osservò al microscopio le celle del sughero.'),
        ('Il microscopio ottico ha un limite di risoluzione di circa:', '0,2 µm', ['0,2 mm', '2 nm', '2 cm'],
         'Sotto questa misura non si distinguono due punti separati.'),
        ('Il microscopio elettronico permette di osservare:', 'Strutture molto più piccole, come gli organuli', ['Solo cellule vive', 'Solo organismi interi', 'Solo tessuti colorati'],
         'Usa elettroni invece di fotoni e raggiunge risoluzioni nanometriche.'),
        ('La colorazione di un preparato serve a:', 'Aumentare il contrasto delle strutture', ['Uccidere le cellule', 'Ingrandire l\'immagine', 'Modificare il DNA'],
         'Senza colorazione molti organuli sarebbero trasparenti.'),
        ('Le cellule si osservano al microscopio ottico perché:', 'Hanno dimensioni dell\'ordine dei micrometri', ['Sono visibili a occhio nudo', 'Sono più piccole degli atomi', 'Emettono luce'],
         'Un globulo rosso è circa 7 µm: servono almeno 400 ingrandimenti.'),
        ('La risoluzione è:', 'La capacità di distinguere due punti vicini', ['L\'ingrandimento massimo', 'La luminosità', 'Il diametro della lente'],
         'Conta più dell\'ingrandimento: oltre un limite l\'immagine diventa sfocata.'),
        ('Quale strumento separa gli organuli cellulari?', 'La centrifugazione differenziale', ['Il microscopio ottico', 'La filtrazione su carta', 'Il termociclore'],
         'Organuli più densi si depositano prima ad alta velocità.'),
        ('Le cellule di una foglia si osservano meglio:', 'Al microscopio ottico dopo colorazione', ['A occhio nudo', 'Al telescopio', 'Senza luce'],
         'I cloroplasti sono già verdi e ben visibili.'),
        ('Un preparato a fresco si usa per:', 'Osservare cellule vive', ['Conservare il preparato per anni', 'Uccidere i microrganismi', 'Misurare il pH'],
         'Non è fissato: le cellule restano vive per poco.'),
    ]
    for domanda, giusta, sbagliate, spiegazione in teoria:
        arg.scelta(
            domanda,
            [giusta] + sbagliate,
            giusta,
            spiegazione,
            ['La teoria cellulare è dell\'Ottocento.', 'Il limite di risoluzione dell\'ottico è circa 0,2 µm.', 'Ingrandimento e risoluzione non sono la stessa cosa.'],
        )

    # 17. cellula animale e vegetale
    confronti = [
        ('Quale struttura è presente nella cellula vegetale ma non in quella animale?',
         'Il cloroplasto', ['Il mitocondrio', 'Il ribosoma', 'Il nucleo'],
         'Il cloroplasto permette la fotosintesi.'),
        ('Il vacuolo centrale è tipico di:', 'Cellule vegetali', ['Cellule animali', 'Batteri', 'Virus'],
         'Può occupare fino all\'80% del volume della cellula.'),
        ('La parete cellulare delle piante è fatta di:', 'Cellulosa', ['Chitina', 'Peptidoglicano', 'Fosfolipidi'],
         'La chitina è nei funghi, il peptidoglicano nei batteri.'),
        ('Le cellule animali usano per la divisione:', 'I centrioli', ['I cloroplasti', 'La parete cellulare', 'Il vacuolo'],
         'Formano il fuso mitotico; le cellule vegetali usano altre strutture.'),
        ('Quale struttura è comune a cellule animali e vegetali?', 'I mitocondri',
         ['I cloroplasti', 'Il vacuolo centrale', 'La parete di cellulosa'],
         'Entrambe le cellule eucariotiche respirano con i mitocondri.'),
        ('La cellula vegetale ha una forma più regolare grazie a:', 'La parete cellulare', ['Il nucleolo', 'I ribosomi', 'Il citoscheletro soltanto'],
         'La parete rigida impedisce deformazioni.'),
        ('Le cellule dei funghi hanno una parete di:', 'Chitina', ['Cellulosa', 'Peptidoglicano', 'Nessuna parete'],
         'La chitina è lo stesso materiale dell\'esoscheletro degli insetti.'),
        ('Quale cellula contiene più cloroplasti?', 'Una cellula del palizzato di una foglia',
         ['Un globulo rosso', 'Una cellula nervosa', 'Una cellula epiteliale della pelle'],
         'Il tessuto palizzato è specializzato nella fotosintesi.'),
        ('Il vacuolo nelle cellule vegetali contribuisce a:', 'Mantenere il turgore', ['Trasportare ossigeno', 'Sintetizzare il DNA', 'Digestione dei batteri'],
         'La pressione interna tiene la pianta eretta.'),
        ('I plastidi sono organuli:', 'Tipici delle cellule vegetali', ['Presenti in tutti gli animali', 'Dei batteri', 'Dei virus'],
         'Comprendono cloroplasti, cromoplasti e leucoplasti.'),
    ]
    for domanda, giusta, sbagliate, spiegazione in confronti:
        arg.scelta(
            domanda,
            [giusta] + sbagliate,
            giusta,
            spiegazione,
            ['Piante: parete di cellulosa, cloroplasti, vacuolo.', 'Funghi: chitina; batteri: peptidoglicano.', 'I mitocondri ci sono in entrambe.'],
        )

    return arg
