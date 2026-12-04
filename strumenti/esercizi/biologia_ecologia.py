"""Ecologia: circa 195 esercizi (13 a scelta + 7 a completamento per generatore)."""

from comune import numero_it


def aggiungi(b):
    arg = b.argomento(
        'ecologia',
        'Ecologia',
        'Triennio',
        'Ecosistemi, catene alimentari, cicli biogeochimici, popolazioni, relazioni e impatto umano.',
    )

    def forma(i):
        return 'completamento' if i % 3 == 0 else 'scelta'

    # 1. densità di popolazione
    for i, (individui, kmq) in enumerate(b.campione([(500, 10), (1200, 4), (300, 6), (2000, 50),
                                                       (800, 20), (150, 3), (4000, 100), (600, 8),
                                                       (2500, 25), (900, 15)], 10)):
        densita = round(individui / kmq, 1)
        arg.quantita(
            f'In un\'area di {numero_it(kmq)} km² vivono {numero_it(individui)} individui di una specie. Qual è la densità?',
            densita, 'individui/km²',
            [round(densita * 2, 1), round(densita / 2, 1), individui, kmq],
            f'La densità è {numero_it(individui)} : {numero_it(kmq)} = {numero_it(densita)} individui per km².',
            ['Densità = individui / area.', f'{numero_it(individui)} : {numero_it(kmq)}.', f'{numero_it(densita)} individui/km².'],
            forma(i),
        )

    # 2. crescita esponenziale di una popolazione
    for i, n in enumerate(b.campione([1, 2, 3, 4, 5, 6, 7, 8, 10, 12], 10)):
        totale = 50 * 2 ** n
        arg.quantita(
            f'Una popolazione parte da 50 individui e raddoppia a ogni generazione. Quanti individui in più ci sono dopo {numero_it(n)} generazioni?',
            totale - 50, 'individui',
            [totale, 50 * n, totale * 2, totale + 50],
            f'Dopo {numero_it(n)} generazioni la popolazione conta 50 · 2^{numero_it(n)} = {numero_it(totale)} individui, cioè {numero_it(totale - 50)} in più rispetto all\'inizio.',
            ['Ogni generazione raddoppia il numero.', f'50 · 2^{numero_it(n)} = {numero_it(totale)} individui.', f'Sottraendo i 50 iniziali restano {numero_it(totale - 50)} individui in più.'],
            forma(i),
        )

    # 3. tasso di crescita
    for i, (inizio, fine) in enumerate(b.campione([(100, 150), (200, 250), (400, 440), (500, 600),
                                                     (80, 100), (1000, 1100), (150, 180), (250, 300),
                                                     (60, 90), (300, 360)], 10)):
        tasso = round((fine - inizio) / inizio * 100, 2)
        arg.quantita(
            f'Una popolazione passa da {numero_it(inizio)} a {numero_it(fine)} individui in un anno. Qual è il tasso di crescita percentuale?',
            tasso, '%',
            [round((fine - inizio) / fine * 100, 2), round(fine / inizio * 100, 2), round(tasso * 2, 2), fine - inizio],
            f'La variazione è {numero_it(fine - inizio)} individui, cioè {numero_it(tasso)}% del valore iniziale.',
            ['Tasso = variazione / valore iniziale · 100.', f'{numero_it(fine - inizio)} : {numero_it(inizio)} · 100.', f'{numero_it(tasso)}%.'],
            forma(i),
        )

    # 4. regola del 10%: energia al livello successivo
    for i, energia in enumerate(b.campione([10000, 5000, 20000, 3000, 8000, 15000, 25000, 6000,
                                            40000, 12000, 50000, 2000], 12)):
        passaggio = round(energia / 10, 0)
        arg.quantita(
            f'Il primo livello di una catena alimentare contiene {numero_it(energia)} kJ di energia. Quanta energia arriva al livello successivo, applicando la regola del 10%?',
            passaggio, 'kJ',
            [round(energia / 100, 0), round(energia / 2, 0), energia, round(energia / 5, 0)],
            f'Si trasferisce circa un decimo dell\'energia: {numero_it(energia)} : 10 = {numero_it(passaggio)} kJ.',
            ['Solo il 10% circa dell\'energia passa al livello successivo.', f'{numero_it(energia)} : 10.', f'{numero_it(passaggio)} kJ.'],
            forma(i),
        )

    # 5. biomassa e numero di livelli
    for i, biomassa in enumerate(b.campione([1000, 500, 2000, 800, 120, 4000, 600, 1500], 8)):
        successivo = round(biomassa / 10, 0)
        arg.quantita(
            f'Una biomassa di {numero_it(biomassa)} kg di produttori sostiene i consumatori primari. Quanta biomassa passa al livello successivo, con il 10% di efficienza?',
            successivo, 'kg',
            [round(biomassa / 100, 0), biomassa, round(biomassa / 2, 0), round(biomassa / 20, 0)],
            f'Solo il 10% della biomassa passa: {numero_it(biomassa)} : 10 = {numero_it(successivo)} kg.',
            ['Efficienza ecologica circa 10%.', f'{numero_it(biomassa)} : 10.', f'{numero_it(successivo)} kg.'],
            forma(i),
        )

    # 6. piramide dei numeri
    for i, (prede, rapporto) in enumerate(b.campione([(1000, 10), (500, 5), (2000, 20), (800, 8),
                                                       (300, 3), (5000, 50), (400, 4), (1200, 12)], 8)):
        predatori = round(prede / rapporto, 0)
        arg.quantita(
            f'In una catena alimentare ci sono {numero_it(prede)} prede e il rapporto prede/predatori è {numero_it(rapporto)} : 1. Quanti predatori ci sono?',
            predatori, 'predatori',
            [prede * rapporto, prede, round(predatori * 2, 0), rapporto],
            f'Si divide per il rapporto: {numero_it(prede)} : {numero_it(rapporto)} = {numero_it(predatori)} predatori.',
            ['Il rapporto indica quante prede per predatore.', f'{numero_it(prede)} : {numero_it(rapporto)}.', f'{numero_it(predatori)} predatori.'],
            forma(i),
        )

    # 7. impronta ecologica di una popolazione
    for i, (ettari, persone) in enumerate(b.campione([(2, 100), (3, 50), (1.5, 200), (4, 25),
                                                       (2.5, 80), (5, 40), (1, 500), (3.5, 60),
                                                       (2, 250), (4.5, 20)], 10)):
        kmq = round(ettari * persone / 100, 2)
        arg.quantita(
            f'Se ogni persona consuma {numero_it(ettari)} ettari di territorio, quanti km² servono per {numero_it(persone)} persone? (1 km² = 100 ettari)',
            kmq, 'km²',
            [ettari * persone, round(kmq * 10, 2), round(kmq / 100, 2), persone],
            f'Il totale è {numero_it(ettari)} · {numero_it(persone)} = {numero_it(ettari * persone)} ettari, cioè {numero_it(kmq)} km².',
            ['Un km² contiene 100 ettari.', f'{numero_it(ettari * persone)} ettari : 100.', f'{numero_it(kmq)} km².'],
            forma(i),
        )

    # 8. produzione primaria netta
    for i, (lorda, respirazione) in enumerate(b.campione([(1000, 40), (2000, 30), (500, 20), (1500, 50),
                                                           (800, 25), (3000, 60), (1200, 45), (600, 35),
                                                           (2500, 20), (900, 55)], 10)):
        netta = round(lorda * (1 - respirazione / 100), 0)
        arg.quantita(
            f"In un ecosistema la produzione primaria lorda è {numero_it(lorda)} g di carbonio per m² all'anno e la respirazione dei produttori consuma il {numero_it(respirazione)}%. Qual è la produzione primaria netta?",
            netta, "g/m²/anno",
            [round(lorda * respirazione / 100, 0), lorda, round(netta / 2, 0), round(netta * 2, 0)],
            f"La produzione netta è la lorda meno la respirazione: {numero_it(lorda)} − {numero_it(round(lorda * respirazione / 100, 0))} = {numero_it(netta)} g/m²/anno.",
            ["La respirazione consuma una parte della produzione lorda.", f"Respirazione = {numero_it(round(lorda * respirazione / 100, 0))} g/m²/anno.", f"Netta = {numero_it(netta)} g/m²/anno."],
            forma(i),
        )

    # 9. acqua piovana su una superficie
    for i, (mm, mq) in enumerate(b.campione([(10, 100), (20, 50), (5, 200), (30, 10), (15, 40),
                                               (50, 20), (25, 80), (40, 25), (12, 500), (8, 250)], 10)):
        litri = mm * mq
        arg.quantita(
            f'Cadono {numero_it(mm)} mm di pioggia su una superficie di {numero_it(mq)} m². Quanti litri d\'acqua arrivano? (1 mm su 1 m² = 1 L)',
            litri, 'L',
            [round(litri / 10, 0), round(litri * 10, 0), mm, mq],
            f'Con 1 mm per m² = 1 L: {numero_it(mm)} · {numero_it(mq)} = {numero_it(litri)} L.',
            ['1 mm di pioggia su 1 m² equivale a 1 litro.', f'{numero_it(mm)} · {numero_it(mq)}.', f'{numero_it(litri)} L.'],
            forma(i),
        )

    # 10. specie per area
    for i, (specie, area) in enumerate(b.campione([(50, 10), (80, 4), (120, 6), (200, 20),
                                                     (30, 2), (150, 15), (60, 5), (90, 9)], 8)):
        densita = round(specie / area, 1)
        arg.quantita(
            f'In un parco di {numero_it(area)} ettari vivono {numero_it(specie)} specie diverse. Quante specie per ettaro in media?',
            densita, 'specie/ha',
            [round(densita * 2, 1), round(densita / 2, 1), specie, area],
            f'La densità è {numero_it(specie)} : {numero_it(area)} = {numero_it(densita)} specie per ettaro.',
            ['Specie per ettaro = specie / area.', f'{numero_it(specie)} : {numero_it(area)}.', f'{numero_it(densita)} specie/ha.'],
            forma(i),
        )

    # 11. tasso di crescita di una popolazione
    for i, (abitanti, nati, morti) in enumerate(b.campione([(10000, 300, 150), (5000, 120, 70), (20000, 600, 300),
                                                             (8000, 200, 100), (25000, 750, 400), (4000, 90, 50),
                                                             (12000, 400, 250), (6000, 150, 90)], 8)):
        tasso = round((nati - morti) / abitanti * 1000, 1)
        arg.quantita(
            f"In un paese di {numero_it(abitanti)} abitanti in un anno nascono {numero_it(nati)} bambini e muoiono {numero_it(morti)} persone. Qual è il tasso di crescita per 1000 abitanti?",
            tasso, "per 1000 abitanti",
            [round(nati / abitanti * 1000, 1), round(morti / abitanti * 1000, 1), round((nati + morti) / abitanti * 1000, 1), round(tasso * 2, 1)],
            f"Il saldo è {numero_it(nati - morti)} persone su {numero_it(abitanti)}: {numero_it(nati - morti)} : {numero_it(abitanti)} · 1000 = {numero_it(tasso)} per 1000 abitanti.",
            ["Si calcola prima il saldo fra nascite e morti.", f"Saldo = {numero_it(nati - morti)} persone.", f"Su 1000 abitanti: {numero_it(tasso)}."],
            forma(i),
        )

    # 12. energia persa fra i livelli
    for i, energia in enumerate(b.campione([1000, 2500, 500, 4000, 800, 6000, 1200, 3000, 200, 9000], 10)):
        persa = round(energia * 0.9, 0)
        arg.quantita(
            f'Un livello trofico contiene {numero_it(energia)} kJ. Se solo il 10% passa al livello successivo, quanti kJ vanno persi?',
            persa, 'kJ',
            [round(energia * 0.1, 0), energia, round(energia / 2, 0), round(energia * 0.9 * 2, 0)],
            f'Il 90% dell\'energia si dissipa: {numero_it(energia)} · 0,9 = {numero_it(persa)} kJ.',
            ['Se passa il 10%, si perde il 90%.', f'{numero_it(energia)} · 0,9.', f'{numero_it(persa)} kJ.'],
            forma(i),
        )

    # 13. ecosistemi
    ecosistemi = [
        ('Un ecosistema è formato da:', 'Comunità di organismi e ambiente fisico', ['Solo gli animali', 'Solo le piante', 'Solo il suolo'],
         'Comprende la componente biotica e quella abiotica.'),
        ('Il biotopo è:', 'La componente non vivente dell\'ecosistema', ['L\'insieme delle specie', 'La catena alimentare', 'La popolazione'],
         'Comprende suolo, acqua, aria e clima.'),
        ('La biocenosi è:', 'L\'insieme degli organismi che vivono in un ambiente', ['Il suolo', 'Il clima', 'L\'energia solare'],
         'Comprende tutte le popolazioni della comunità.'),
        ('Una popolazione è:', 'L\'insieme degli individui della stessa specie in un\'area', ['Tutte le specie di un\'area', 'Un singolo individuo', 'Il suolo e l\'acqua'],
         'Gli individui possono incrociarsi fra loro.'),
        ('La biosfera è:', 'L\'insieme di tutti gli ecosistemi della Terra', ['Una foresta', 'Il solo oceano', 'L\'atmosfera'],
         'È la zona in cui è presente la vita.'),
        ('I produttori sono:', 'Organismi autotrofi', ['Consumatori primari', 'Decompositori', 'Predatori'],
         'Le piante producono materia organica con la fotosintesi.'),
        ('I decompositori:', 'Trasformano la materia organica morta in sostanze semplici', ['Mangiano le piante vive', 'Producono ossigeno', 'Cacciano i predatori'],
         'Chiudono il ciclo della materia.'),
        ('I consumatori primari sono:', 'Erbivori', ['Carnivori', 'Onnivori', 'Produttori'],
         'Si nutrono direttamente dei produttori.'),
        ('Un ecosistema è in equilibrio quando:', 'I flussi di energia e materia sono bilanciati', ['Non ci sono predatori', 'Tutte le specie sono uguali', 'Non piove mai'],
         'L\'equilibrio è dinamico, non statico.'),
        ('La biodiversità è:', 'La varietà di specie e di ecosistemi', ['Il numero di individui', 'La quantità di acqua', 'La temperatura media'],
         'Comprende diversità genetica, di specie e di ecosistemi.'),
        ('Gli ecosistemi acquatici comprendono:', 'Acque dolci e marine', ['Solo fiumi', 'Solo oceani', 'Solo laghi'],
         'Differiscono per salinità, luce e profondità.'),
        ('Il fattore limitante è:', 'La risorsa che limita la crescita', ['Il predatore più forte', 'La specie più numerosa', 'L\'energia solare sempre'],
         'Può essere acqua, luce o nutrienti.'),
    ]
    for domanda, giusta, sbagliate, spiegazione in ecosistemi:
        arg.scelta(
            domanda,
            [giusta] + sbagliate,
            giusta,
            spiegazione,
            ['Ecosistema = biotopo + biocenosi.', 'Produttori, consumatori, decompositori.', 'La biodiversità è su tre livelli.'],
        )

    # 14. catene e reti alimentari
    catene = [
        ('In una catena alimentare il primo livello è occupato da:', 'Produttori', ['Consumatori secondari', 'Decompositori', 'Predatori'],
         'L\'energia entra nell\'ecosistema con la fotosintesi.'),
        ('Una catena alimentare rappresenta:', 'Il passaggio di materia ed energia fra organismi', ['Una competizione', 'Una simbiosi', 'Una migrazione'],
         'Le frecce indicano il verso del flusso.'),
        ('I consumatori secondari si nutrono di:', 'Consumatori primari', ['Produttori', 'Decompositori', 'Solo piante'],
         'Sono carnivori o onnivori.'),
        ('Una rete alimentare è:', 'L\'insieme di più catene collegate', ['Una sola catena', 'Un rapporto di simbiosi', 'Una popolazione'],
         'Rappresenta meglio la realtà di una catena lineare.'),
        ('L\'energia in una catena alimentare:', 'Diminuisce a ogni passaggio', ['Aumenta a ogni passaggio', 'Resta costante', 'Si inverte'],
         'La regola del 10% spiega la perdita.'),
        ('Gli onnivori:', 'Mangiano sia vegetali sia animali', ['Mangiano solo piante', 'Mangiano solo carne', 'Non mangiano'],
         'Per esempio l\'uomo e il maiale.'),
        ('I decompositori sono importanti perché:', 'Restituiscono nutrienti al suolo', ['Producono ossigeno', 'Cacciano gli erbivori', 'Aumentano la biomassa'],
         'Senza di loro la materia resterebbe bloccata.'),
        ('Un predatore apicale è:', 'Un animale in cima alla catena alimentare', ['Un erbivoro', 'Un decompositore', 'Un produttore'],
         'Ha pochi o nessun predatore naturale.'),
        ('Se scompare un predatore apicale:', 'L\'equilibrio dell\'ecosistema può alterarsi', ['Non cambia nulla', 'Aumentano i produttori', 'Spariscono i decompositori'],
         'Le prede possono aumentare e sovrasfruttare le risorse.'),
        ('La biomassa è:', 'La massa di materia organica vivente', ['L\'energia solare', 'Il numero di specie', 'La quantità di suolo'],
         'Si misura per unità di superficie.'),
    ]
    for domanda, giusta, sbagliate, spiegazione in catene:
        arg.scelta(
            domanda,
            [giusta] + sbagliate,
            giusta,
            spiegazione,
            ['Produttori → consumatori → decompositori.', 'L\'energia diminuisce a ogni livello.', 'I predatori apicali regolano le prede.'],
        )

    # 15. cicli biogeochimici
    cicli = [
        ('Nel ciclo del carbonio la fotosintesi:', 'Rimuove CO₂ dall\'atmosfera', ['La libera nell\'atmosfera', 'Non ha ruolo', 'La trasforma in azoto'],
         'La respirazione e la combustione la restituiscono.'),
        ('La combustione dei combustibili fossili:', 'Aumenta la CO₂ atmosferica', ['La riduce', 'Non la cambia', 'La trasforma in ossigeno'],
         'È la principale causa del riscaldamento globale.'),
        ('Nel ciclo dell\'azoto i batteri azotofissatori:', 'Trasformano l\'azoto atmosferico in forme utilizzabili', ['Distruggono l\'azoto', 'Producono ossigeno', 'Assorbono CO₂'],
         'Vivono nelle radici di alcune piante.'),
        ('La nitrificazione è:', 'La trasformazione dell\'ammoniaca in nitrati', ['La conversione dei nitrati in azoto', 'La fotosintesi', 'La respirazione'],
         'Operata da batteri del suolo.'),
        ('La denitrificazione:', 'Restituisce azoto all\'atmosfera', ['Fissa l\'azoto', 'Produce nitrati', 'Assorbe ossigeno'],
         'Chiude il ciclo dell\'azoto.'),
        ('Nel ciclo dell\'acqua l\'evaporazione:', 'Trasforma l\'acqua liquida in vapore', ['Condensa il vapore', 'Fa piovere', 'Filtra l\'acqua'],
         'Il vapore poi condensa nelle nuvole.'),
        ('Il ciclo del fosforo è particolare perché:', 'Non ha una fase gassosa importante', ['È solo atmosferico', 'Non esiste', 'Passa solo per gli animali'],
         'Si muove soprattutto fra suolo, acqua e organismi.'),
        ('L\'eutrofizzazione è causata da:', 'Eccesso di nutrienti nelle acque', ['Carenza di ossigeno', 'Assenza di alghe', 'Troppa luce'],
         'Le alghe crescono e poi consumano l\'ossigeno decomponendosi.'),
        ('Il carbonio organico si trova:', 'Nei viventi e nei combustibili fossili', ['Solo nell\'atmosfera', 'Solo nelle rocce', 'Solo nell\'acqua'],
         'I combustibili sono carbonio accumulato in milioni di anni.'),
        ('L\'azoto atmosferico è:', 'La forma più abbondante di azoto', ['Poco presente', 'Utilizzabile direttamente dalle piante', 'Assente'],
         'Le piante non possono usarlo direttamente: servono i batteri.'),
    ]
    for domanda, giusta, sbagliate, spiegazione in cicli:
        arg.scelta(
            domanda,
            [giusta] + sbagliate,
            giusta,
            spiegazione,
            ['Fotosintesi assorbe CO₂; respirazione e combustione la liberano.', 'Azotofissazione, nitrificazione, denitrificazione.', 'L\'eutrofizzazione riduce l\'ossigeno disciolto.'],
        )

    # 16. dinamica delle popolazioni
    popolazioni = [
        ('La capacità portante di un ambiente è:', 'Il numero massimo di individui sostenibile', ['Il numero minimo di individui', 'La velocità di crescita', 'La densità iniziale'],
         'Dipende dalle risorse disponibili.'),
        ('Una crescita esponenziale avviene:', 'Con risorse illimitate', ['Con risorse limitate', 'Solo in laboratorio', 'Solo negli animali'],
         'La curva è a J.'),
        ('Una crescita logistica produce una curva:', 'A S, con un plateau', ['A J', 'Lineare', 'Circolare'],
         'La popolazione si stabilizza alla capacità portante.'),
        ('La mortalità infantile elevata è tipica di:', 'Popolazioni con crescita rapida', ['Popolazioni stabili', 'Popolazioni in declino', 'Popolazioni isolate soltanto'],
         'Molti nati non raggiungono l\'età adulta.'),
        ('L\'immigrazione in una popolazione:', 'Aumenta il numero di individui', ['Lo riduce', 'Non lo cambia', 'Lo rende costante'],
         'Insieme alla natalità aumenta la popolazione.'),
        ('La struttura per età di una popolazione mostra:', 'Quanti individui ci sono per classe di età', ['Il sesso soltanto', 'La densità', 'La biomassa'],
         'Indica se la popolazione crescerà o invecchierà.'),
        ('Una popolazione in declino ha:', 'Poche nascite e molti anziani', ['Molti giovani', 'Molte nascite', 'Densità in aumento'],
         'La piramide delle età è stretta alla base.'),
        ('I fattori densità-dipendenti:', 'Hanno effetto maggiore quando la popolazione è densa', ['Non dipendono dalla densità', 'Agiscono solo all\'inizio', 'Sono sempre abiotici'],
         'Per esempio malattie e competizione per il cibo.'),
        ('La competizione intraspecifica avviene:', 'Fra individui della stessa specie', ['Fra specie diverse', 'Fra preda e predatore', 'Fra pianta e suolo'],
         'Aumenta con la densità.'),
        ('Una metapopolazione è:', 'Un insieme di popolazioni collegate da migrazioni', ['Una popolazione isolata', 'Una comunità', 'Un ecosistema'],
         'Le sub-popolazioni si estinguono e si ricolonizzano.'),
    ]
    for domanda, giusta, sbagliate, spiegazione in popolazioni:
        arg.scelta(
            domanda,
            [giusta] + sbagliate,
            giusta,
            spiegazione,
            ['Esponenziale: risorse illimitate; logistica: capacità portante.', 'Natalità, mortalità, immigrazione, emigrazione.', 'La struttura per età prevede la crescita futura.'],
        )

    # 17. relazioni fra specie
    relazioni = [
        ('La simbiosi è:', 'Una relazione stretta fra due specie', ['Una competizione', 'Una predazione', 'Una migrazione'],
         'Può essere mutualistica, commensale o parassitaria.'),
        ('Nel mutualismo:', 'Entrambe le specie traggono vantaggio', ['Una sola specie guadagna', 'Nessuna guadagna', 'Una specie muore'],
         'Per esempio le micorrize fra funghi e radici.'),
        ('Nel commensalismo:', 'Una specie guadagna e l\'altra non è danneggiata', ['Entrambe guadagnano', 'Entrambe perdono', 'Una muore'],
         'Per esempio i pesci che vivono vicino agli squali.'),
        ('Nel parassitismo:', 'Una specie vive a spese dell\'altra', ['Entrambe guadagnano', 'Nessuna è danneggiata', 'Le due specie si aiutano'],
         'Il parassita danneggia l\'ospite ma di solito non lo uccide subito.'),
        ('La competizione fra specie diverse:', 'Danneggia entrambe', ['Giova a entrambe', 'Giova a una sola', 'Non ha effetti'],
         'Si contende la stessa risorsa limitata.'),
        ('La predazione regola:', 'Il numero delle prede', ['Solo i produttori', 'Il clima', 'Il suolo'],
         'Predatori e prede oscillano insieme.'),
        ('Le micorrize sono:', 'Una simbiosi fra funghi e radici', ['Un parassita delle foglie', 'Un predatore', 'Una competizione'],
         'I funghi aiutano ad assorbire acqua e minerali.'),
        ('I licheni sono un esempio di:', 'Mutualismo fra fungo e alga', ['Parassitismo', 'Commensalismo', 'Predazione'],
         'Il fungo dà protezione, l\'alga produce zuccheri.'),
        ('Due specie che occupano la stessa nicchia ecologica:', 'Entrano in competizione', ['Non interagiscono', 'Si aiutano', 'Diventano una specie'],
         'Secondo il principio di esclusione competitiva una prevale.'),
        ('La nicchia ecologica di una specie è:', 'Il suo ruolo e le sue esigenze nell\'ecosistema', ['La sua posizione geografica', 'Il suo peso', 'Il numero di figli'],
         'Comprende cibo, spazio e attività.'),
        ('I batteri azotofissatori nelle leguminose sono:', 'In mutualismo', ['In parassitismo', 'In competizione', 'In predazione'],
         'La pianta fornisce zuccheri, i batteri azoto.'),
        ('Un parassita obbligato:', 'Non può vivere senza l\'ospite', ['Può vivere liberamente', 'Uccide sempre l\'ospite', 'Non è un parassita'],
         'Dipendono dalla specie ospite per tutto il ciclo vitale.'),
    ]
    for domanda, giusta, sbagliate, spiegazione in relazioni:
        arg.scelta(
            domanda,
            [giusta] + sbagliate,
            giusta,
            spiegazione,
            ['Mutualismo +/+, commensalismo +/0, parassitismo +/−.', 'Licheni: fungo + alga.', 'Nicchia uguale = competizione.'],
        )

    # 18. successione ecologica
    successione = [
        ('La successione ecologica è:', 'La sequenza di comunità che si succedono nel tempo', ['Una migrazione', 'Un ciclo stagionale', 'Una catena alimentare'],
         'Parte da un ambiente nudo e arriva a una comunità stabile.'),
        ('La successione primaria parte da:', 'Un ambiente senza suolo, come la roccia nuda', ['Un terreno agricolo', 'Un campo abbandonato', 'Una foresta matura'],
         'Il suolo si forma lentamente.'),
        ('La successione secondaria avviene:', 'Dopo un disturbo che lascia il suolo', ['Su roccia nuda', 'In un deserto senza vita', 'Solo in acqua'],
         'Per esempio dopo un incendio o l\'abbandono di un campo.'),
        ('La comunità climax è:', 'Lo stadio finale e stabile della successione', ['La prima comunità', 'Una comunità in declino', 'Una comunità temporanea'],
         'È in equilibrio con il clima della zona.'),
        ('Le specie pioniere:', 'Colonizzano per prime un ambiente nudo', ['Arrivano per ultime', 'Vivono solo nelle foreste', 'Non hanno bisogno di luce'],
         'Per esempio licheni e muschi.'),
        ('Durante la successione la biodiversità:', 'Di solito aumenta', ['Diminuisce sempre', 'Resta uguale', 'Diventa zero'],
         'Più nicchie si creano, più specie arrivano.'),
        ('Il suolo si forma grazie a:', 'L\'azione di organismi e processi fisici', ['Solo alla pioggia', 'Solo alle rocce', 'Al vento soltanto'],
         'Licheni e muschi iniziano la pedogenesi.'),
        ('Un incendio naturale:', 'Può riattivare la successione', ['Ferma la vita per sempre', 'Aumenta la biomassa subito', 'Non ha effetti'],
         'Il suolo resta e la successione è secondaria.'),
        ('Le specie invasive:', 'Possono alterare la successione naturale', ['Non hanno effetto', 'Aumentano sempre la biodiversità', 'Muiono subito'],
         'Senza predatori possono dominare l\'ambiente.'),
        ('Una comunità che si dice resiliente:', 'Torna all\'equilibrio dopo un disturbo', ['Non cambia mai', 'Si estingue subito', 'Perde tutte le specie'],
         'La resilienza dipende dalla biodiversità.'),
    ]
    for domanda, giusta, sbagliate, spiegazione in successione:
        arg.scelta(
            domanda,
            [giusta] + sbagliate,
            giusta,
            spiegazione,
            ['Primaria: roccia nuda; secondaria: suolo presente.', 'Climax: comunità stabile finale.', 'Specie pioniere: licheni e muschi.'],
        )

    # 19. impatto umano e sostenibilità
    impatto = [
        ('L\'effetto serra è:', 'L\'aumento della temperatura per i gas che trattengono il calore',
         ['La distruzione dell\'ozono', 'La perdita di suolo', 'Una pioggia acida'],
         'Anidride carbonica, metano e vapore acqueo sono gas serra.'),
        ('Le piogge acide sono causate da:', 'Ossidi di zolfo e di azoto', ['Anidride carbonica', 'Ozono', 'Metano'],
         'Derivano dalla combustione dei combustibili fossili.'),
        ('La deforestazione provoca:', 'Perdita di biodiversità ed erosione del suolo', ['Più piogge', 'Più ossigeno', 'Più suolo fertile'],
         'Le radici non trattengono più il terreno.'),
        ('La plastica negli oceani:', 'Danneggia gli animali marini', ['Fertilizza l\'acqua', 'Aumenta la biodiversità', 'Non ha effetti'],
         'Si frammenta in microplastiche.'),
        ('Lo sviluppo sostenibile cerca di:', 'Soddisfare i bisogni senza compromettere le generazioni future',
         ['Massimizzare il consumo', 'Fermare ogni attività', 'Aumentare i rifiuti'],
         'Bilancia ambiente, economia e società.'),
        ('La raccolta differenziata serve a:', 'Recuperare materiali e ridurre i rifiuti', ['Aumentare i rifiuti', 'Inquinare di meno le acque', 'Fermare il riciclo'],
         'Vidro, carta, plastica e organico hanno percorsi diversi.'),
        ('Le energie rinnovabili sono:', 'Sole, vento, acqua, geotermia e biomassa', ['Carbone e petrolio', 'Nucleare soltanto', 'Gas naturale'],
         'Si rigenerano naturalmente.'),
        ('La perdita di habitat è la prima causa di:', 'Estinzione delle specie', ['Aumento della biodiversità', 'Più piogge', 'Riduzione dei rifiuti'],
         'Senza il loro ambiente le specie non sopravvivono.'),
        ('L\'impronta ecologica misura:', 'La superficie necessaria per sostenere uno stile di vita',
         ['La quantità di rifiuti soltanto', 'Il numero di abitanti', 'La temperatura media'],
         'Si confronta con la biocapacità del pianeta.'),
        ('Il riscaldamento globale causa:', 'Innalzamento del livello del mare e eventi estremi',
         ['Raffreddamento degli oceani', 'Più ghiacciai', 'Aumento dell\'ozono sempre'],
         'Lo scioglimento dei ghiacci e la dilatazione dell\'acqua alzano il mare.'),
        ('La biodiversità è importante perché:', 'Rende gli ecosistemi più stabili', ['Non ha valore', 'Serve solo all\'estetica', 'Aumenta l\'inquinamento'],
         'Più specie significano più servizi ecosistemici.'),
        ('La sovrappopolazione e il consumo eccessivo:', 'Aumentano la pressione sulle risorse', ['Riducono l\'impatto', 'Non hanno effetti', 'Salvano gli ecosistemi'],
         'Il modello IPAT collega impatto, popolazione e consumi.'),
    ]
    for domanda, giusta, sbagliate, spiegazione in impatto:
        arg.scelta(
            domanda,
            [giusta] + sbagliate,
            giusta,
            spiegazione,
            ['Gas serra: CO₂, metano, vapore acqueo.', 'Piogge acide: ossidi di zolfo e azoto.', 'Sostenibile: bisogni attuali senza danneggiare il futuro.'],
        )

    return arg
