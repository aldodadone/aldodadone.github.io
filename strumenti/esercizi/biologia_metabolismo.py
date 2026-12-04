"""Metabolismo ed energia: circa 185 esercizi (13 a scelta + 7 a completamento per generatore)."""

from comune import numero_it


def aggiungi(b):
    arg = b.argomento(
        'metabolismo',
        'Metabolismo ed energia',
        'Triennio',
        'Glicolisi, respirazione cellulare, fermentazione, fotosintesi, ATP ed enzimi.',
    )

    def forma(i):
        return 'completamento' if i % 3 == 0 else 'scelta'

    # 1. piruvato dalla glicolisi
    for i, glucosio in enumerate(b.campione([0.5, 1, 2, 3, 4, 5, 10, 0.25, 1.5, 6], 10)):
        arg.quantita(
            f'Nella glicolisi una molecola di glucosio si scinde in due molecole di piruvato. Quante moli di piruvato si formano da {numero_it(glucosio)} mol di glucosio?',
            2 * glucosio, 'mol',
            [glucosio, glucosio * 4, glucosio / 2, 2 * glucosio + 1],
            f'Ogni glucosio dà due piruvati: {numero_it(glucosio)} · 2 = {numero_it(2 * glucosio)} mol.',
            ['La glicolisi scinde lo zucchero a sei atomi in due molecole a tre.', f'{numero_it(glucosio)} · 2.', f'{numero_it(2 * glucosio)} mol di piruvato.'],
            forma(i),
        )

    # 2. ATP in più dalla respirazione rispetto alla fermentazione
    for i, glucosio in enumerate(b.campione([0.5, 1, 2, 3, 0.25, 4, 0.1, 5], 8)):
        risparmio = round(glucosio * 28, 1)
        arg.quantita(
            f"La respirazione cellulare rende circa 30 ATP per molecola di glucosio, la fermentazione 2. Quanti ATP in più fornisce la respirazione partendo da {numero_it(glucosio)} mol di glucosio?",
            risparmio, "ATP",
            [round(glucosio * 30, 1), round(glucosio * 2, 1), round(risparmio * 2, 1), round(glucosio * 32, 1)],
            f"La differenza è di 30 − 2 = 28 ATP per glucosio: {numero_it(glucosio)} · 28 = {numero_it(risparmio)} ATP in più.",
            ["Si calcola prima la differenza di resa per una molecola.", f"30 − 2 = 28 ATP per glucosio.", f"{numero_it(glucosio)} · 28 = {numero_it(risparmio)} ATP."],
            forma(i),
        )

    # 3. ATP prodotto da NADH e FADH2
    for i, (nadh, fadh2) in enumerate(b.campione([(10, 2), (6, 2), (8, 4), (12, 6), (5, 3), (20, 8), (4, 2), (15, 5)], 8)):
        atp = round(nadh * 2.5 + fadh2 * 1.5, 1)
        arg.quantita(
            f"Nella catena di trasporto degli elettroni ogni NADH rende 2,5 ATP e ogni FADH₂ 1,5 ATP. Quanti ATP rendono {numero_it(nadh)} NADH e {numero_it(fadh2)} FADH₂?",
            atp, "ATP",
            [round(nadh * 2.5, 1), round(nadh + fadh2, 1), round(atp * 2, 1), round(nadh * 1.5 + fadh2 * 2.5, 1)],
            f"Si sommano i contributi dei due trasportatori: {numero_it(nadh)} · 2,5 + {numero_it(fadh2)} · 1,5 = {numero_it(atp)} ATP.",
            ["Il NADH rende più ATP del FADH₂ perché entra prima nella catena.", f"{numero_it(round(nadh * 2.5, 1))} + {numero_it(round(fadh2 * 1.5, 1))}.", f"In tutto {numero_it(atp)} ATP."],
            forma(i),
        )

    # 4. ATP dalla respirazione
    for i, glucosio in enumerate(b.campione([0.5, 1, 2, 3, 4, 5, 10, 0.1, 0.2, 6], 10)):
        atp = round(glucosio * 30, 1)
        arg.quantita(
            f'La respirazione cellulare produce circa 30 ATP per molecola di glucosio. Quanti ATP si ottengono da {numero_it(glucosio)} mol di glucosio?',
            atp, 'ATP',
            [round(atp * 2, 1), round(atp / 2, 1), glucosio * 2, round(glucosio * 38, 1)],
            f'Si moltiplica la resa per le moli: {numero_it(glucosio)} · 30 = {numero_it(atp)} ATP.',
            ['La resa complessiva è di circa 30 ATP per glucosio.', f'{numero_it(glucosio)} · 30.', f'{numero_it(atp)} ATP.'],
            forma(i),
        )

    # 5. ATP dalla fermentazione
    for i, glucosio in enumerate(b.campione([1, 2, 3, 5, 10, 0.5, 4, 6, 0.25, 8], 10)):
        atp = 2 * glucosio
        arg.quantita(
            f'La fermentazione produce 2 ATP per molecola di glucosio. Quanti ATP si ottengono da {numero_it(glucosio)} mol di glucosio?',
            atp, 'ATP',
            [glucosio, glucosio * 30, atp * 2, atp / 2],
            f'Il guadagno è di 2 ATP per glucosio: {numero_it(glucosio)} · 2 = {numero_it(atp)} ATP.',
            ['La fermentazione è molto meno efficiente della respirazione.', f'{numero_it(glucosio)} · 2.', f'{numero_it(atp)} ATP.'],
            forma(i),
        )

    # 6. anidride carbonica nella fotosintesi
    for i, glucosio in enumerate(b.campione([0.5, 1, 2, 3, 4, 5, 0.1, 0.25, 6, 10, 8, 2.5], 12)):
        co2 = 6 * glucosio
        arg.quantita(
            f'Per produrre una molecola di glucosio la fotosintesi consuma 6 molecole di CO₂. Quante moli di CO₂ servono per {numero_it(glucosio)} mol di glucosio?',
            co2, 'mol',
            [glucosio, glucosio * 12, glucosio / 6, co2 + 6],
            f'Il rapporto è 6 : 1: {numero_it(glucosio)} · 6 = {numero_it(co2)} mol.',
            ['La reazione è 6 CO₂ + 6 H₂O → C₆H₁₂O₆ + 6 O₂.', f'{numero_it(glucosio)} · 6.', f'{numero_it(co2)} mol.'],
            forma(i),
        )

    # 7. ossigeno prodotto
    for i, glucosio in enumerate(b.campione([0.5, 1, 2, 3, 4, 5, 0.1, 0.25, 6, 10], 10)):
        o2 = 6 * glucosio
        arg.quantita(
            f'La fotosintesi libera 6 molecole di O₂ per ogni molecola di glucosio prodotta. Quante moli di O₂ si liberano da {numero_it(glucosio)} mol di glucosio?',
            o2, 'mol',
            [glucosio, glucosio * 12, o2 * 2, glucosio / 6],
            f'Per ogni glucosio si liberano 6 O₂: {numero_it(glucosio)} · 6 = {numero_it(o2)} mol.',
            ['L\'ossigeno liberato viene dall\'acqua.', f'{numero_it(glucosio)} · 6.', f'{numero_it(o2)} mol di O₂.'],
            forma(i),
        )

    # 8. massa di glucosio da CO2
    for i, co2 in enumerate(b.campione([6, 12, 3, 1, 0.6, 18, 2.4, 30, 0.3, 9], 10)):
        grammi = round(co2 / 6 * 180, 1)
        arg.quantita(
            f'Quanti grammi di glucosio (M = 180 g/mol) si formano da {numero_it(co2)} mol di CO₂ nella fotosintesi?',
            grammi, 'g',
            [round(grammi / 2, 1), round(grammi * 2, 1), round(co2 * 180, 1), round(co2 / 6, 2)],
            f'Le moli di glucosio sono {numero_it(co2)} : 6 = {numero_it(round(co2 / 6, 2))}, quindi {numero_it(round(co2 / 6, 2))} · 180 = {numero_it(grammi)} g.',
            ['Si applica il rapporto 6 : 1 fra CO₂ e glucosio.', f'{numero_it(co2)} : 6 = {numero_it(round(co2 / 6, 2))} mol di glucosio.', f'In grammi: {numero_it(grammi)} g.'],
            forma(i),
        )

    # 9. energia dalla combustione del glucosio
    for i, grammi in enumerate(b.campione([180, 90, 36, 18, 360, 10, 50, 100], 8)):
        energia = round(grammi / 180 * 2870, 1)
        arg.quantita(
            f'L\'ossidazione completa di una mole di glucosio libera circa 2870 kJ. Quanta energia liberano {numero_it(grammi)} g di glucosio?',
            energia, 'kJ',
            [round(energia / 2, 1), round(energia * 2, 1), round(grammi * 2870, 1), round(grammi / 180, 2)],
            f'Le moli sono {numero_it(grammi)} : 180 = {numero_it(round(grammi / 180, 2))}, quindi l\'energia è {numero_it(round(grammi / 180, 2))} · 2870 = {numero_it(energia)} kJ.',
            ['Si convertono i grammi in moli.', f'{numero_it(grammi)} : 180 = {numero_it(round(grammi / 180, 2))} mol.', f'{numero_it(round(grammi / 180, 2))} · 2870 = {numero_it(energia)} kJ.'],
            forma(i),
        )

    # 10. ossigeno consumato nella respirazione
    for i, glucosio in enumerate(b.campione([0.5, 1, 2, 3, 0.25, 4, 0.1, 5, 0.2, 6], 10)):
        grammi = round(6 * glucosio * 32, 1)
        arg.quantita(
            f'La respirazione consuma 6 molecole di O₂ per ogni glucosio. Quanti grammi di O₂ (M = 32 g/mol) servono per ossidare {numero_it(glucosio)} mol di glucosio?',
            grammi, 'g',
            [round(grammi / 2, 1), round(grammi * 2, 1), round(glucosio * 32, 1), round(6 * glucosio, 2)],
            f'Le moli di O₂ sono {numero_it(6 * glucosio)}, quindi {numero_it(6 * glucosio)} · 32 = {numero_it(grammi)} g.',
            ['Il rapporto è 6 O₂ per glucosio.', f'{numero_it(glucosio)} · 6 = {numero_it(6 * glucosio)} mol di O₂.', f'In grammi: {numero_it(grammi)} g.'],
            forma(i),
        )

    # 11. glucosio per produrre piruvato
    for i, piruvato in enumerate(b.campione([2, 4, 1, 6, 0.5, 10, 0.25, 3], 8)):
        grammi = round(piruvato / 2 * 180, 1)
        arg.quantita(
            f'Quanti grammi di glucosio (M = 180 g/mol) servono per produrre {numero_it(piruvato)} mol di piruvato nella glicolisi?',
            grammi, 'g',
            [round(grammi / 2, 1), round(grammi * 2, 1), round(piruvato * 180, 1), round(piruvato / 2, 2)],
            f'Ogni glucosio dà due piruvati: {numero_it(piruvato)} : 2 = {numero_it(round(piruvato / 2, 2))} mol di glucosio, cioè {numero_it(grammi)} g.',
            ['Il rapporto è 1 glucosio : 2 piruvati.', f'{numero_it(piruvato)} : 2 = {numero_it(round(piruvato / 2, 2))} mol.', f'{numero_it(round(piruvato / 2, 2))} · 180 = {numero_it(grammi)} g.'],
            forma(i),
        )

    # 12. glicolisi
    glicolisi = [
        ('Dove avviene la glicolisi?', 'Nel citoplasma', ['Nel nucleo', 'Nei mitocondri', 'Nel reticolo endoplasmatico'],
         'È una via citoplasmatica che non richiede ossigeno.'),
        ('La glicolisi trasforma il glucosio in:', 'Piruvato', ['Acetil-CoA', 'Lattato', 'Glucosio-6-fosfato soltanto'],
         'Ogni glucosio dà due molecole di piruvato.'),
        ('Il guadagno netto di ATP della glicolisi è:', '2 ATP', ['4 ATP', '30 ATP', '0 ATP'],
         'Se ne producono 4 ma 2 sono consumati nella fase iniziale.'),
        ('La glicolisi produce anche:', 'NADH', ['FADH₂', 'Ossigeno', 'ATP sintasi'],
         'Il NADH porta gli elettroni alla catena respiratoria.'),
        ('La glicolisi può avvenire senza ossigeno?', 'Sì, è anaerobia', ['No, richiede ossigeno', 'Solo nelle piante', 'Solo nei batteri'],
         'È la prima tappa comune di respirazione e fermentazione.'),
        ('Quante fasi ha la glicolisi?', 'Due: una di investimento e una di guadagno', ['Una sola', 'Tre', 'Quattro'],
         'Si consumano 2 ATP e poi se ne producono 4.'),
        ('Che cosa succede al piruvato in presenza di ossigeno?', 'Entra nei mitocondri e diventa acetil-CoA',
         ['Diventa lattato nel citoplasma', 'Torna glucosio', 'Si trasforma in ATP'],
         'La decarbossilazione ossidativa lo prepara al ciclo di Krebs.'),
        ('L\'enzima che catalizza la scissione del glucosio in due molecole a tre atomi di carbonio è:',
         'L\'aldolasi', ['L\'ATP sintasi', 'La DNA polimerasi', 'La lipasi'],
         'Fa parte della fase di guadagno della glicolisi.'),
        ('La glicolisi è comune a:', 'Quasi tutti gli organismi', ['Solo ai mammiferi', 'Solo alle piante', 'Solo ai batteri'],
         'È una via molto antica e conservata nell\'evoluzione.'),
        ('Il piruvato ha quanti atomi di carbonio?', '3', ['2', '6', '4'],
         'Il glucosio a 6 atomi si divide in due molecole a 3.'),
        ('Nella glicolisi il NAD⁺ viene:', 'Ridotto a NADH', ['Ossidato a NAD⁺', 'Trasformato in ATP', 'Degradato'],
         'Accetta elettroni durante l\'ossidazione dello zucchero.'),
        ('Dove finisce l\'energia contenuta nel glucosio dopo la glicolisi?', 'In parte in ATP e NADH, il resto resta nel piruvato',
         ['Tutta in ATP', 'Tutta in calore', 'Nel DNA'],
         'La maggior parte dell\'energia resta nelle molecole di piruvato.'),
    ]
    for domanda, giusta, sbagliate, spiegazione in glicolisi:
        arg.scelta(
            domanda,
            [giusta] + sbagliate,
            giusta,
            spiegazione,
            ['La glicolisi avviene nel citoplasma.', 'Guadagno netto: 2 ATP e 2 NADH.', 'Produce due piruvati.'],
        )

    # 13. respirazione cellulare
    respirazione = [
        ('Dove avviene la maggior parte della respirazione cellulare?', 'Nei mitocondri', ['Nel nucleo', 'Nel citoplasma soltanto', 'Nei lisosomi'],
         'La catena di trasporto degli elettroni è sulla membrana interna.'),
        ('Il ciclo di Krebs avviene:', 'Nella matrice mitocondriale', ['Nel citoplasma', 'Nella membrana esterna', 'Nel nucleo'],
         'Da ogni acetil-CoA si ottengono NADH, FADH₂, ATP e CO₂.'),
        ('Nella catena di trasporto degli elettroni l\'ossigeno:', 'Accetta gli elettroni e diventa acqua',
         ['Cede elettroni', 'Diventa anidride carbonica', 'Si trasforma in ATP'],
         'È l\'accettore finale degli elettroni.'),
        ('La chemiosmosi produce ATP grazie a:', 'Un gradiente di protoni attraverso la membrana interna',
         ['Un gradiente di sodio', 'La luce solare', 'L\'idrolisi del glucosio'],
         'I protoni rientrano nell\'ATP sintasi e ne fanno ruotare la parte catalitica.'),
        ('Per ogni glucosio la respirazione produce circa:', '30 ATP', ['2 ATP', '10 ATP', '100 ATP'],
         'Contando glicolisi, Krebs e catena respiratoria.'),
        ('Il FADH₂ rispetto al NADH:', 'Cede gli elettroni più avanti nella catena e produce meno ATP',
         ['Produce più ATP', 'Non partecipa alla catena', 'Si forma nel nucleo'],
         'Entra nel complesso II, saltando una pompa protonica.'),
        ('L\'anidride carbonica della respirazione si forma:', 'Nel ciclo di Krebs e nella decarbossilazione del piruvato',
         ['Nella catena respiratoria', 'Nel nucleo', 'Nei lisosomi'],
         'Deriva dai gruppi carbossilici dello zucchero.'),
        ('Se manca l\'ossigeno, la catena respiratoria:', 'Si blocca', ['Accelera', 'Funziona con l\'azoto', 'Usa la luce'],
         'Senza accettore finale gli elettroni non possono fluire.'),
        ('La membrana interna dei mitocondri è ripiegata in creste per:', 'Aumentare la superficie per la produzione di ATP',
         ['Conservare il DNA', 'Fermare i protoni', 'Contenere i ribosomi'],
         'Più superficie significa più catene respiratorie e più ATP.'),
        ('Il bilancio della respirazione per una mole di glucosio comprende:', '6 CO₂, 6 H₂O e ATP',
         ['6 O₂ e 6 CO₂', 'Solo ATP', '2 piruvato e 2 ATP'],
         'C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O + energia.'),
        ('Il NADH prodotto nella glicolisi cede i suoi elettroni:', 'Alla catena respiratoria, tramite navette',
         ['Direttamente all\'ossigeno nel citoplasma', 'Al nucleo', 'Al reticolo endoplasmatico'],
         'Le navette trasferiscono gli elettroni nei mitocondri.'),
        ('La respirazione cellulare è un processo:', 'Catabolico ed esoergonico', ['Anabolico ed endoergonico', 'Di sintesi delle proteine', 'Di duplicazione del DNA'],
         'Demolisce il glucosio liberando energia.'),
    ]
    for domanda, giusta, sbagliate, spiegazione in respirazione:
        arg.scelta(
            domanda,
            [giusta] + sbagliate,
            giusta,
            spiegazione,
            ['Krebs nella matrice, catena sulla membrana interna.', 'L\'ossigeno è l\'accettore finale.', 'Il gradiente di protoni alimenta l\'ATP sintasi.'],
        )

    # 14. fermentazione
    fermentazione = [
        ('La fermentazione avviene:', 'Nel citoplasma, senza ossigeno', ['Nei mitocondri', 'Nel nucleo', 'Nei cloroplasti'],
         'È una via anaerobia che rigenera il NAD⁺.'),
        ('La fermentazione lattica produce:', 'Lattato', ['Etanolo e CO₂', 'Acetil-CoA', 'Glucosio'],
         'Avviene per esempio nei muscoli durante uno sforzo intenso.'),
        ('La fermentazione alcolica produce:', 'Etanolo e anidride carbonica', ['Lattato', 'Acetato', 'Metano'],
         'È alla base di pane, birra e vino.'),
        ('Perché la fermentazione è meno efficiente della respirazione?', 'Ricava solo 2 ATP per glucosio',
         ['Non produce ATP', 'Consuma più ossigeno', 'Produce più anidride carbonica'],
         'Il glucosio non viene ossidato completamente.'),
        ('Lo scopo principale della fermentazione è:', 'Rigenerare il NAD⁺ per continuare la glicolisi',
         ['Produrre molto ATP', 'Sintetizzare proteine', 'Eliminare l\'ossigeno'],
         'Senza NAD⁺ la glicolisi si fermerebbe.'),
        ('Nei muscoli, il lattato che si accumula:', 'Viene trasportato al fegato e riconvertito', ['Diventa DNA', 'Si trasforma in ossigeno', 'Resta per sempre nel muscolo'],
         'Il ciclo di Cori lo riconverte in glucosio nel fegato.'),
        ('Quale organismo fa fermentazione alcolica?', 'Il lievito', ['Il muscolo scheletrico', 'Il globulo rosso', 'La cellula nervosa'],
         'I lieviti trasformano gli zuccheri in etanolo e CO₂.'),
        ('La fermentazione è usata nell\'industria per produrre:', 'Pane, birra, vino e yogurt', ['Plastica e metalli', 'Ossigeno puro', 'Antibiotici soltanto'],
         'Dipende dal tipo di microrganismo e dal substrato.'),
        ('Durante la fermentazione, il destino del piruvato è:', 'Trasformarsi in lattato o etanolo', ['Entrare nei mitocondri', 'Diventare glucosio', 'Essere escreto'],
         'Serve a riossidare il NADH.'),
        ('Perché dopo uno sforzo intenso si respira affannosamente?', 'Per smaltire il lattato e ripristinare le riserve',
         ['Per produrre più lattato', 'Per fermare la glicolisi', 'Per raffreddare il sangue'],
         'Serve ossigeno per riconvertire il lattato e ricaricare l\'ATP.'),
    ]
    for domanda, giusta, sbagliate, spiegazione in fermentazione:
        arg.scelta(
            domanda,
            [giusta] + sbagliate,
            giusta,
            spiegazione,
            ['La fermentazione è anaerobia e citoplasmatica.', 'Lattica: lattato; alcolica: etanolo e CO₂.', 'Rigenera il NAD⁺ con solo 2 ATP.'],
        )

    # 15. fotosintesi
    fotosintesi = [
        ('Dove avviene la fotosintesi?', 'Nei cloroplasti', ['Nei mitocondri', 'Nel nucleo', 'Nei ribosomi'],
         'La clorofilla assorbe la luce e avvia le reazioni.'),
        ('La clorofilla assorbe soprattutto:', 'Luce rossa e blu', ['Luce verde', 'Raggi ultravioletti soltanto', 'Infrarossi'],
         'Il verde viene riflesso: per questo le foglie sono verdi.'),
        ('Nella fase luminosa si produce:', 'ATP e NADPH, con liberazione di O₂', ['Glucosio', 'Anidride carbonica', 'Proteine'],
         'L\'ossigeno deriva dalla scissione dell\'acqua.'),
        ('Il ciclo di Calvin serve a:', 'Fissare la CO₂ e produrre zuccheri', ['Assorbire la luce', 'Liberare ossigeno', 'Dividere il cloroplasto'],
         'Usa ATP e NADPH della fase luminosa.'),
        ('Da dove viene l\'ossigeno liberato dalla fotosintesi?', 'Dall\'acqua', ['Dall\'anidride carbonica', 'Dall\'aria', 'Dal glucosio'],
         'Fu dimostrato con l\'ossigeno marcato.'),
        ('La reazione complessiva della fotosintesi è:', '6 CO₂ + 6 H₂O → C₆H₁₂O₆ + 6 O₂',
         ['C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O', '6 CO₂ + 6 O₂ → C₆H₁₂O₆', 'C₆H₁₂O₆ → 6 CO₂ + 6 H₂O'],
         'È l\'inverso della respirazione, con la luce come fonte di energia.'),
        ('Le reazioni della fase luminosa avvengono:', 'Sulle membrane dei tilacoidi', ['Nello stroma', 'Nel citoplasma', 'Nella membrana esterna'],
         'Il ciclo di Calvin avviene invece nello stroma.'),
        ('I fotosistemi contengono:', 'Clorofilla e altri pigmenti', ['Enzimi digestivi', 'DNA nucleare', 'Actina'],
         'Catturano i fotoni e trasferiscono elettroni.'),
        ('Un aumento dell\'intensità luminosa, entro certi limiti:', 'Aumenta la velocità della fotosintesi',
         ['La diminuisce', 'Non la cambia', 'La blocca'],
         'Oltre un certo punto altri fattori diventano limitanti.'),
        ('La fotosintesi è importante per l\'atmosfera perché:', 'Produce ossigeno e assorbe anidride carbonica',
         ['Produce azoto', 'Consuma ossigeno', 'Elimina l\'acqua'],
         'Mantiene l\'equilibrio dei gas atmosferici.'),
        ('Le piante C4 sono adattate a:', 'Ambienti caldi e secchi', ['Ambienti polari', 'Ambienti senza luce', 'Acqua profonda'],
         'Limitano la perdita d\'acqua e la fotorespirazione.'),
        ('Di notte le piante:', 'Respirano e non fanno fotosintesi', ['Fanno solo fotosintesi', 'Non respirano', 'Producono ossigeno'],
         'Senza luce la fase luminosa non può avvenire.'),
        ('La fotosintesi trasforma l\'energia luminosa in:', 'Energia chimica dei legami', ['Calore', 'Energia meccanica', 'Energia elettrica'],
         'L\'energia resta immagazzinata nel glucosio.'),
        ('Che cosa succede se manca la CO₂?', 'Il ciclo di Calvin si blocca e la fotosintesi rallenta',
         ['La fotosintesi accelera', 'Si produce più ossigeno', 'La clorofilla si moltiplica'],
         'Senza accettore di carbonio non si formano zuccheri.'),
    ]
    for domanda, giusta, sbagliate, spiegazione in fotosintesi:
        arg.scelta(
            domanda,
            [giusta] + sbagliate,
            giusta,
            spiegazione,
            ['Fase luminosa nei tilacoidi, Calvin nello stroma.', 'L\'ossigeno viene dall\'acqua.', '6 CO₂ + 6 H₂O → glucosio + 6 O₂.'],
        )

    # 16. ATP ed enzimi del metabolismo
    atp = [
        ('L\'ATP è:', 'Un nucleotide trifosfato che trasferisce energia', ['Un enzima', 'Un lipide di membrana', 'Un ormone'],
         'L\'energia è contenuta nei legami fra i gruppi fosfato.'),
        ('L\'idrolisi dell\'ATP produce:', 'ADP e un gruppo fosfato, liberando energia',
         ['AMP e due gruppi fosfato soltanto', 'Solo calore', 'Glucosio'],
         'Il legame fosfoanidridico è ricco di energia.'),
        ('L\'ATP si rigenera:', 'Con la respirazione cellulare', ['Con la digestione dei lipidi', 'Nel nucleo soltanto', 'Con la fotosintesi soltanto'],
         'La fosforilazione ossidativa ricarica l\'ADP.'),
        ('Un enzima accelera una reazione perché:', 'Abbassa l\'energia di attivazione', ['Alza la temperatura', 'Aumenta i prodotti', 'Consuma l\'ATP'],
         'Offre un percorso alternativo con barriera minore.'),
        ('Il sito attivo è:', 'La regione dell\'enzima che lega il substrato', ['Il gruppo fosfato dell\'ATP', 'La membrana mitocondriale', 'Il DNA'],
         'La complementarità fra sito e substrato determina la specificità.'),
        ('La temperatura ottimale per un enzima umano è circa:', '37 °C', ['0 °C', '100 °C', '20 °C'],
         'Oltre i 40-45 °C la proteina si denatura.'),
        ('Un pH lontano dall\'ottimale:', 'Riduce l\'attività enzimatica', ['La aumenta', 'Non ha effetto', 'Raddoppia l\'ATP'],
         'Cambia le cariche e la forma della proteina.'),
        ('Un coenzima è:', 'Una molecola organica che aiuta l\'enzima', ['Una proteina strutturale', 'Un sale minerale', 'Un acido nucleico'],
         'Molte vitamine funzionano da coenzimi.'),
        ('Un inibitore competitivo:', 'Si lega al sito attivo', ['Si lega altrove', 'Aumenta l\'attività', 'Distrugge il substrato'],
         'Viene vinto aumentando la concentrazione di substrato.'),
        ('Il metabolismo comprende:', 'Anabolismo e catabolismo', ['Solo reazioni di sintesi', 'Solo reazioni di demolizione', 'Solo trasporto'],
         'Anabolismo costruisce, catabolismo demolisce.'),
        ('Una via metabolica è:', 'Una sequenza di reazioni catalizzate da enzimi', ['Una singola reazione', 'Un trasporto di membrana', 'Una mutazione'],
         'Ogni passaggio è controllato da un enzima specifico.'),
        ('Il feedback negativo in una via metabolica:', 'Blocca la via quando il prodotto è abbondante',
         ['Aumenta sempre la produzione', 'Non ha effetto', 'Consuma il prodotto'],
         'Mantiene stabile la concentrazione dei metaboliti.'),
    ]
    for domanda, giusta, sbagliate, spiegazione in atp:
        arg.scelta(
            domanda,
            [giusta] + sbagliate,
            giusta,
            spiegazione,
            ['ATP trasferisce energia con i suoi gruppi fosfato.', 'Gli enzimi abbassano l\'energia di attivazione.', 'Temperatura e pH cambiano la forma dell\'enzima.'],
        )

    # 17. metabolismo e nutrienti
    nutrienti = [
        ('Quale nutriente è la fonte più rapida di energia?', 'I carboidrati', ['Le proteine', 'I lipidi', 'Le vitamine'],
         'Il glucosio è subito disponibile per la glicolisi.'),
        ('I lipidi sono la riserva energetica perché:', 'Forniscono 38 kJ per grammo', ['Forniscono 10 kJ per grammo', 'Si sciolgono in acqua', 'Contengono ossigeno in più'],
         'Con più idrogeno per atomo di carbonio liberano più energia.'),
        ('Le proteine in eccesso:', 'Vengono trasformate in grassi o usate come energia', ['Vengono eliminate intatte', 'Diventano DNA', 'Si accumulano nei polmoni'],
         'Prima si tolgono i gruppi amminici, poi lo scheletro carbonioso entra nel metabolismo.'),
        ('Il fabbisogno energetico basale è:', 'L\'energia consumata a riposo', ['L\'energia dello sport', 'L\'energia della digestione', 'L\'energia della crescita'],
         'Serve a mantenere cuore, respirazione e temperatura.'),
        ('Un eccesso calorico prolungato porta a:', 'Accumulo di grasso', ['Perdita di massa', 'Più muscoli sempre', 'Nessun effetto'],
         'L\'energia non utilizzata viene immagazzinata.'),
        ('Le vitamine sono necessarie perché:', 'Molte funzionano da coenzimi', ['Forniscono energia', 'Costituiscono le membrane', 'Sono acidi nucleici'],
         'Senza di esse gli enzimi non funzionano correttamente.'),
        ('L\'indice glicemico misura:', 'La rapidità con cui un alimento alza la glicemia',
         ['L\'energia totale dell\'alimento', 'Il contenuto di grassi', 'La quantità di fibre'],
         'Zuccheri semplici hanno indice glicemico alto.'),
        ('Il catabolismo:', 'Demolisce molecole liberando energia', ['Sintetizza molecole', 'Trasporta ioni', 'Duplica il DNA'],
         'La respirazione è un processo catabolico.'),
        ('L\'anabolismo:', 'Costruisce molecole consumando energia', ['Demolisce molecole', 'Produce solo ATP', 'Avviene solo di notte'],
         'Per esempio la sintesi delle proteine.'),
        ('Quale organo ha il metabolismo più intenso per unità di massa?', 'Il cervello', ['La pelle', 'Le ossa', 'Il tessuto adiposo'],
         'Consuma glucosio in modo continuo.'),
    ]
    for domanda, giusta, sbagliate, spiegazione in nutrienti:
        arg.scelta(
            domanda,
            [giusta] + sbagliate,
            giusta,
            spiegazione,
            ['Carboidrati e proteine 17 kJ/g, lipidi 38 kJ/g.', 'Catabolismo libera energia, anabolismo la consuma.', 'Le vitamine non forniscono energia.'],
        )

    return arg
