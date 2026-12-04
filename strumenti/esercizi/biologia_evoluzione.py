"""Evoluzione: circa 195 esercizi (13 a scelta + 7 a completamento per generatore)."""

from comune import numero_it


def aggiungi(b):
    arg = b.argomento(
        'evoluzione',
        'Evoluzione',
        'Triennio',
        'Darwin e selezione naturale, prove dell\'evoluzione, speciazione, adattamenti, origine della vita.',
    )

    def forma(i):
        return 'completamento' if i % 3 == 0 else 'scelta'

    # 1. omozigoti dominanti in equilibrio di Hardy-Weinberg
    for i, p in enumerate(b.campione([0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 0.25], 10)):
        omozigoti = round(p ** 2, 4)
        arg.quantita(
            f'In una popolazione in equilibrio di Hardy-Weinberg la frequenza dell\'allele dominante è {numero_it(p)}. Qual è la frequenza degli omozigoti dominanti?',
            omozigoti, '',
            [round(2 * p * (1 - p), 4), round((1 - p) ** 2, 4), round(p, 4), round(2 * p, 4)],
            f'Gli omozigoti dominanti valgono p² = {numero_it(p)}² = {numero_it(omozigoti)}.',
            ['p² + 2pq + q² = 1.', f'p² = {numero_it(p)}².', f'Frequenza {numero_it(omozigoti)}.'],
            forma(i),
        )

    # 2. eterozigoti in equilibrio
    for i, p in enumerate(b.campione([0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 0.25], 10)):
        eterozigoti = round(2 * p * (1 - p), 4)
        arg.quantita(
            f'In una popolazione in equilibrio la frequenza di p è {numero_it(p)}. Qual è la frequenza degli eterozigoti?',
            eterozigoti, '',
            [round(p ** 2, 4), round((1 - p) ** 2, 4), round(p * (1 - p), 4), round(1 - p, 4)],
            f'2pq = 2 · {numero_it(p)} · {numero_it(round(1 - p, 2))} = {numero_it(eterozigoti)}.',
            ['Gli eterozigoti valgono 2pq.', f'q = {numero_it(round(1 - p, 2))}.', f'2pq = {numero_it(eterozigoti)}.'],
            forma(i),
        )

    # 3. frequenza allelica dalla radice quadrata
    for i, q2 in enumerate(b.campione([0.01, 0.04, 0.09, 0.16, 0.25, 0.36, 0.49, 0.64, 0.81, 0.02], 10)):
        q = round(q2 ** 0.5, 2)
        arg.quantita(
            f'In una popolazione in equilibrio la frequenza degli omozigoti recessivi è {numero_it(q2)}. Qual è la frequenza dell\'allele recessivo q?',
            q, '',
            [round(q2, 2), round(1 - q, 2), round(q / 2, 2), round(q * 2, 2)],
            f'q² = {numero_it(q2)}, quindi q = √{numero_it(q2)} = {numero_it(q)}.',
            ['La frequenza degli omozigoti recessivi è q².', f'q = √{numero_it(q2)}.', f'q = {numero_it(q)}.'],
            forma(i),
        )

    # 4. età di un reperto dalla percentuale di carbonio-14
    for i, emivite in enumerate(b.campione([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 10)):
        percentuale = round(100 / 2 ** emivite, 4)
        anni = 5730 * emivite
        articolo = "lo" if numero_it(percentuale).startswith("0") else "il"
        arg.quantita(
            f"In un reperto resta {articolo} {numero_it(percentuale)}% del carbonio-14 iniziale. Quanti anni sono passati? (emivita del carbonio-14: 5730 anni)",
            anni, "anni",
            [anni + 5730, round(anni / 2, 0), anni * 2, round(anni * 1.5, 0)],
            f"Il {numero_it(percentuale)}% corrisponde a {numero_it(emivite)} dimezzamenti (100 : 2^{numero_it(emivite)}), quindi {numero_it(emivite)} · 5730 = {numero_it(anni)} anni.",
            ["Ogni emivita lascia metà del carbonio-14.", f"100 : 2^{numero_it(emivite)} = {numero_it(percentuale)}%.", f"L'età è {numero_it(emivite)} · 5730 = {numero_it(anni)} anni."],
            forma(i),
        )

    # 5. frazione di carbonio-14 rimasta
    for i, emivite in enumerate(b.campione([1, 2, 3, 4, 5, 6], 6)):
        percentuale = round(100 / 2 ** emivite, 3)
        arg.quantita(
            f'Dopo {numero_it(emivite)} emivite, quale percentuale di carbonio-14 rimane nel campione?',
            percentuale, '%',
            [round(100 / emivite, 2), round(50 / emivite, 2), round(100 - percentuale, 3), round(percentuale * 2, 3)],
            f'A ogni emivita la quantità si dimezza: 100 : 2^{numero_it(emivite)} = {numero_it(percentuale)}%.',
            ['Ogni emivita dimezza la quantità.', f'100 : 2^{numero_it(emivite)}.', f'Resta il {numero_it(percentuale)}%.'],
            forma(i),
        )

    # 6. divergenza fra due specie
    for i, basi in enumerate(b.campione([10, 20, 25, 40, 50, 80, 100, 150, 200, 250], 10)):
        percentuale = round(basi / 1000 * 100, 2)
        arg.quantita(
            f'Confrontando un gene di 1000 basi in due specie si trovano {numero_it(basi)} basi diverse. Qual è la divergenza in percentuale?',
            percentuale, '%',
            [round(basi / 100, 2), round(basi / 10000 * 100, 3), round(percentuale * 2, 2), basi],
            f'La divergenza è {numero_it(basi)} su 1000, cioè {numero_it(percentuale)}%.',
            ['Si rapporta al totale delle basi confrontate.', f'{numero_it(basi)} : 1000 · 100.', f'{numero_it(percentuale)}%.'],
            forma(i),
        )

    # 7. crescita della frequenza di un allele
    for i, (p, incremento) in enumerate(b.campione([(0.1, 10), (0.2, 5), (0.3, 10), (0.4, 5),
                                                     (0.25, 20), (0.5, 10), (0.15, 20), (0.6, 5)], 8)):
        dopo = round(p * (1 + incremento / 100), 4)
        arg.quantita(
            f'Un allele ha frequenza {numero_it(p)} e, per effetto della selezione, aumenta del {numero_it(incremento)}% ogni generazione. Qual è la frequenza dopo una generazione?',
            dopo, '',
            [round(p + incremento / 100, 4), round(p * incremento / 100, 4), round(p, 4), round(1 - dopo, 4)],
            f'Si aumenta del {numero_it(incremento)}%: {numero_it(p)} · {numero_it(round(1 + incremento / 100, 2))} = {numero_it(dopo)}.',
            ['Un aumento percentuale si applica al valore iniziale.', f'{numero_it(p)} · {numero_it(round(1 + incremento / 100, 2))}.', f'Frequenza {numero_it(dopo)}.'],
            forma(i),
        )

    # 8. tempo di raddoppio di una popolazione
    for i, tasso in enumerate(b.campione([1, 2, 3.5, 4, 5, 7, 10, 14, 20, 35], 10)):
        anni = round(70 / tasso, 1)
        arg.quantita(
            f"Una popolazione cresce del {numero_it(tasso)}% ogni anno. Con la regola del 70 (anni di raddoppio ≈ 70 : tasso percentuale), in quanti anni raddoppia?",
            anni, "anni",
            [round(tasso * 10, 1), round(100 / tasso, 1), round(70 * tasso, 1), round(anni / 3, 2)],
            f"Si divide 70 per il tasso percentuale: 70 : {numero_it(tasso)} ≈ {numero_it(anni)} anni.",
            ["La regola del 70 vale per le crescite esponenziali.", f"70 : {numero_it(tasso)}.", f"Il raddoppio richiede circa {numero_it(anni)} anni."],
            forma(i),
        )

    # 9. orologio molecolare
    for i, divergenza in enumerate(b.campione([1, 2, 3, 4, 5, 6, 7, 8, 10, 12], 10)):
        milioni = round(divergenza / 2, 1)
        arg.quantita(
            f"Due specie mostrano una divergenza del {numero_it(divergenza)}% nelle sequenze di un gene. Se ogni ramo accumula l'1% di differenze ogni milione di anni, da quanti milioni di anni si sono separate?",
            milioni, "milioni di anni",
            [divergenza, divergenza * 2, round(divergenza / 4, 2), round(divergenza * 10, 1)],
            f"Le differenze si sommano sui due rami, che divergono del 2% ogni milione di anni: {numero_it(divergenza)} : 2 = {numero_it(milioni)} milioni di anni.",
            ["Ogni ramo accumula differenze per conto proprio.", f"La divergenza cresce del 2% per milione di anni.", f"{numero_it(divergenza)} : 2 = {numero_it(milioni)} milioni di anni."],
            forma(i),
        )

    # 10. tempo di separazione fra popolazioni
    for i, (distanza, velocita) in enumerate(b.campione([(100, 10), (200, 20), (300, 15), (400, 25),
                                                          (600, 20), (800, 40), (150, 5), (500, 25)], 8)):
        generazioni = round(distanza / velocita, 1)
        arg.quantita(
            f'Due popolazioni sono separate da {numero_it(distanza)} km e si espandono di {numero_it(velocita)} km per generazione. Dopo quante generazioni si incontrano?',
            generazioni, 'generazioni',
            [round(distanza * velocita, 1), round(velocita / distanza, 3), round(generazioni * 2, 1), distanza],
            f'Si divide lo spazio per la velocità: {numero_it(distanza)} : {numero_it(velocita)} = {numero_it(generazioni)} generazioni.',
            ['Tempo = spazio / velocità.', f'{numero_it(distanza)} : {numero_it(velocita)}.', f'{numero_it(generazioni)} generazioni.'],
            forma(i),
        )

    # 11. percentuale di specie estinte
    for i, (estinte, totali) in enumerate(b.campione([(25, 100), (50, 200), (30, 120), (75, 300),
                                                       (10, 40), (100, 400), (60, 240), (15, 60),
                                                       (40, 160), (200, 800)], 10)):
        percentuale = round(estinte / totali * 100, 2)
        arg.quantita(
            f'Su {numero_it(totali)} specie note, {numero_it(estinte)} si sono estinte. Qual è la percentuale di estinzione?',
            percentuale, '%',
            [round(totali / estinte, 2), round(estinte / totali * 1000, 2), round(100 - percentuale, 2), round(percentuale / 2, 2)],
            f'La percentuale è {numero_it(estinte)} : {numero_it(totali)} · 100 = {numero_it(percentuale)}%.',
            ['Si divide il numero di estinte per il totale.', f'{numero_it(estinte)} : {numero_it(totali)}.', f'{numero_it(percentuale)}%.'],
            forma(i),
        )

    # 12. omozigoti recessivi in una popolazione
    for i, (q, n) in enumerate(b.campione([(0.1, 10000), (0.2, 5000), (0.3, 2000), (0.4, 1000),
                                            (0.5, 400), (0.25, 1600), (0.05, 20000), (0.6, 500),
                                            (0.15, 4000), (0.35, 2000)], 10)):
        malati = round(q ** 2 * n, 1)
        arg.quantita(
            f'In una popolazione di {numero_it(n)} individui la frequenza dell\'allele recessivo è {numero_it(q)}. Quanti omozigoti recessivi ci si aspetta?',
            malati, 'individui',
            [round(q * n, 1), round(2 * q * (1 - q) * n, 1), round(n / 2, 1), round((1 - q) ** 2 * n, 1)],
            f'Gli omozigoti recessivi sono q² della popolazione: {numero_it(round(q ** 2, 4))} · {numero_it(n)} = {numero_it(malati)}.',
            ['La frequenza degli omozigoti recessivi è q².', f'q² = {numero_it(round(q ** 2, 4))}.', f'{numero_it(malati)} individui.'],
            forma(i),
        )

    # 13. Darwin e la selezione naturale
    darwin = [
        ('La selezione naturale agisce su:', 'La variabilità dei fenotipi', ['Le mutazioni future', 'Il DNA di tutte le specie', 'L\'ambiente soltanto'],
         'Gli individui con caratteri vantaggiosi lasciano più discendenti.'),
        ('Secondo Darwin, l\'evoluzione avviene:', 'Gradualmente, per selezione naturale', ['Con salti improvvisi', 'Per caso puro', 'Per volontà degli individui'],
         'Le piccole differenze si accumulano nelle generazioni.'),
        ('L\'opera principale di Darwin è:', 'L\'origine delle specie', ['Il capitale', 'La teoria della relatività', 'La doppia elica'],
         'Pubblicata nel 1859, dopo il viaggio sul Beagle.'),
        ('Un adattamento è:', 'Un carattere che aumenta la probabilità di sopravvivere e riprodursi',
         ['Un cambiamento improvviso del DNA', 'Una malattia ereditaria', 'Un carattere inutile'],
         'Si forma per selezione in un determinato ambiente.'),
        ('La lotta per l\'esistenza deriva da:', 'Più discendenti di quanti l\'ambiente possa sostenerne',
         ['Dalla mancanza di mutazioni', 'Dall\'assenza di predatori', 'Dalla riproduzione asessuata'],
         'Solo una parte della prole sopravvive e si riproduce.'),
        ('La selezione sessuale favorisce:', 'I caratteri che aumentano il successo riproduttivo',
         ['I caratteri che rendono invisibili', 'Gli individui più longevi', 'Le mutazioni neutre'],
         'Per esempio la coda del pavone.'),
        ('La selezione artificiale è:', 'Scegliere i riproduttori per ottenere caratteri desiderati',
         ['Un processo naturale', 'Una mutazione casuale', 'Una forma di migrazione'],
         'Ha prodotto le razze di cani e le varietà agricole.'),
        ('La fitness evolutiva è:', 'Il numero di figli fertili lasciati', ['La forza fisica', 'La velocità', 'La longevità'],
         'Conta il contributo alla generazione successiva.'),
        ('Una mutazione neutra è:', 'Una mutazione senza effetto sulla fitness', ['Una mutazione letale', 'Un vantaggio', 'Una mutazione silente sempre'],
         'Può diffondersi per caso, per deriva genetica.'),
        ('Perché la selezione naturale non produce perfezione?', 'I caratteri sono frutto di compromessi e della storia evolutiva',
         ['Perché non funziona', 'Perché gli organismi non cambiano', 'Perché l\'ambiente è sempre uguale'],
         'Ogni adattamento ha costi e vincoli.'),
        ('L\'evoluzione è un processo:', 'Di popolazione, non del singolo individuo', ['Del singolo individuo', 'Di una specie in un giorno', 'Solo dei mammiferi'],
         'Cambiano le frequenze dei caratteri nella popolazione.'),
        ('La coevoluzione è:', 'Un\'evoluzione reciproca fra specie che interagiscono', ['Un\'evoluzione casuale', 'Una speciazione improvvisa', 'Un\'estinzione di massa'],
         'Per esempio fiori e impollinatori.'),
    ]
    for domanda, giusta, sbagliate, spiegazione in darwin:
        arg.scelta(
            domanda,
            [giusta] + sbagliate,
            giusta,
            spiegazione,
            ['Selezione naturale: variabilità + ambiente.', 'L\'evoluzione è di popolazione e graduale.', 'Fitness = discendenti fertili.'],
        )

    # 14. prove dell'evoluzione
    prove = [
        ('I fossili ci dicono che:', 'Molte specie del passato non esistono più', ['Le specie non cambiano mai', 'L\'evoluzione è sempre lineare', 'Tutti gli organismi sono uguali'],
         'Mostrano forme di transizione fra gruppi diversi.'),
        ('L\'anatomia comparata studia:', 'Le somiglianze e differenze fra strutture di specie diverse',
         ['Il comportamento animale', 'La composizione chimica delle rocce', 'Le mutazioni del DNA'],
         'Le omologie indicano un antenato comune.'),
        ('Un esempio di organo omologo è:', 'L\'ala del pipistrello e la pinna della balena', ['L\'ala di un insetto e quella di un uccello', 'La coda del cane e la pinna del pesce', 'Le branchie e i polmoni'],
         'Hanno la stessa origine embrionale e struttura ossea.'),
        ('Un organo vestigiale è:', 'Una struttura ridotta che ha perso la funzione originaria',
         ['Un organo nuovo', 'Un organo essenziale', 'Una mutazione letale'],
         'Per esempio l\'appendice o il coccige nell\'uomo.'),
        ('L\'embriologia comparata mostra che:', 'Embrioni di specie diverse si somigliano nelle prime fasi',
         ['Gli embrioni sono sempre identici', 'Non esistono somiglianze', 'Gli embrioni non cambiano mai'],
         'Indica un\'origine comune dei vertebrati.'),
        ('Le somiglianze nel codice genetico fra specie diverse indicano:', 'Un antenato comune',
         ['Evoluzione separata', 'Nessuna relazione', 'Un caso senza significato'],
         'Più il DNA è simile, più le specie sono imparentate.'),
        ('La biologia molecolare confronta:', 'Sequenze di DNA e proteine', ['Fossili e rocce', 'Comportamenti', 'Forme dei denti soltanto'],
         'Permette di ricostruire le relazioni evolutive.'),
        ('Un carattere analogo è:', 'Simile per funzione ma con origine diversa', ['Simile per origine', 'Un fossile', 'Una mutazione'],
         'Per esempio l\'ala di uccello e l\'ala di farfalla.'),
        ('Le resistenze agli antibiotici sono un esempio di:', 'Selezione naturale in tempo reale',
         ['Deriva genetica', 'Speciazione', 'Evoluzione lineare'],
         'I batteri resistenti sopravvivono e si moltiplicano.'),
        ('La biogeografia studia:', 'La distribuzione degli organismi sulla Terra', ['Il DNA solo', 'Il comportamento sociale', 'La composizione delle rocce'],
         'Spiega le somiglianze fra faune di territori un tempo uniti.'),
        ('Le specie endemiche:', 'Vivono solo in un\'area limitata', ['Vivono in tutto il mondo', 'Sono estinte', 'Sono sempre fossili'],
         'Per esempio molte specie delle isole.'),
        ('L\'evoluzione convergente porta a:', 'Somiglianze fra specie non imparentate', ['Specie identiche', 'Una sola specie', 'Nessun adattamento'],
         'Ambienti simili favoriscono soluzioni simili.'),
    ]
    for domanda, giusta, sbagliate, spiegazione in prove:
        arg.scelta(
            domanda,
            [giusta] + sbagliate,
            giusta,
            spiegazione,
            ['Omologo: stessa origine; analogo: stessa funzione.', 'Fossili, embriologia, DNA, biogeografia.', 'La resistenza agli antibiotici è selezione in azione.'],
        )

    # 15. speciazione
    speciazione = [
        ('Una specie è:', 'Un gruppo di individui che si riproducono fra loro generando prole fertile',
         ['Un gruppo con lo stesso aspetto', 'Tutti gli animali di una zona', 'Un gruppo senza DNA'],
         'Il criterio biologico si basa sull\'isolamento riproduttivo.'),
        ('La speciazione allopatrica avviene:', 'Quando una barriera geografica separa le popolazioni',
         ['Senza separazione geografica', 'Solo nelle isole', 'Solo per poliploidia'],
         'La separazione impedisce il flusso genico.'),
        ('La speciazione simpatrica avviene:', 'Nella stessa area, per esempio per poliploidia',
         ['Dopo una barriera geografica', 'Solo nei mammiferi', 'Solo per migrazione'],
         'È comune nelle piante.'),
        ('L\'isolamento riproduttivo significa che:', 'Due popolazioni non possono più incrociarsi e avere prole fertile',
         ['Vivono lontane', 'Hanno colori diversi', 'Mangiano cose diverse'],
         'È il criterio che definisce due specie distinte.'),
        ('Una barriera geografica può essere:', 'Una catena montuosa o un braccio di mare', ['Una mutazione', 'Un allele dominante', 'Un cambiamento del DNA'],
         'Impedisce gli incroci fra le popolazioni separate.'),
        ('La poliploidia è:', 'Un aumento del numero di cromosomi', ['Una perdita di cromosomi', 'Una mutazione genica', 'Una forma di migrazione'],
         'Può rendere impossibile l\'incrocio con la specie di origine.'),
        ('La speciazione richiede di solito:', 'Un lungo periodo di tempo', ['Poche ore', 'Una sola generazione', 'Nessuna variazione'],
         'Le differenze si accumulano gradualmente.'),
        ('Le isole favoriscono la speciazione perché:', 'Isolano le popolazioni', ['Hanno più ossigeno', 'Non hanno predatori', 'Sono sempre calde'],
         'Ogni isola può evolvere forme proprie.'),
        ('Un esempio di radiazione adattativa è:', 'Molte specie di fringuelli delle Galápagos', ['La nascita di una montagna', 'Un\'inondazione', 'Una pandemia'],
         'Da un antenato comune sono nate specie diverse per alimentazione.'),
        ('Le barriere riproduttive post-zigotiche:', 'Producono prole sterile o non vitale', ['Impediscono l\'accoppiamento', 'Bloccano la migrazione', 'Cambiano l\'habitat'],
         'Le pre-zigotiche impediscono invece l\'incontro dei gameti.'),
    ]
    for domanda, giusta, sbagliate, spiegazione in speciazione:
        arg.scelta(
            domanda,
            [giusta] + sbagliate,
            giusta,
            spiegazione,
            ['Specie: prole fertile in comune.', 'Allopatrica: barriera; simpatrica: stessa area.', 'Isolamento riproduttivo = specie diverse.'],
        )

    # 16. origine della vita
    origine = [
        ('Secondo l\'ipotesi più accreditata, la vita è comparsa:', 'In ambiente acquatico, da molecole organiche', ['Sulla terraferma bagnata', 'Nell\'atmosfera', 'Negli oceani ghiacciati'],
         'Le molecole organiche si sarebbero accumulate nel brodo primordiale.'),
        ('L\'esperimento di Miller e Urey dimostrò che:', 'Si possono formare amminoacidi da gas semplici e scariche elettriche',
         ['La vita nasce spontaneamente', 'L\'ossigeno è essenziale', 'Le proteine sono immortali'],
         'Simulava l\'atmosfera della Terra primitiva.'),
        ('I primi organismi erano:', 'Procarioti anaerobi', ['Eucarioti pluricellulari', 'Virus', 'Funghi'],
         'Vivevano senza ossigeno, che non era presente nell\'atmosfera.'),
        ('L\'ossigeno atmosferico aumentò grazie a:', 'La fotosintesi dei cianobatteri', ['Le eruzioni vulcaniche', 'La respirazione animale', 'Le comete'],
         'Il cosiddetto evento della grande ossidazione.'),
        ('L\'RNA è considerato importante all\'origine della vita perché:', 'Può portare informazione e catalizzare reazioni',
         ['È più stabile del DNA', 'È l\'unica molecola con fosfato', 'Non contiene basi'],
         'È l\'ipotesi del mondo a RNA.'),
        ('Le prime cellule avevano:', 'Una membrana che separava l\'ambiente interno', ['Nucleo e mitocondri', 'Cloroplasti', 'Parete di cellulosa'],
         'La compartimentazione è un passo fondamentale.'),
        ('L\'endosimbiosi ha portato all\'origine di:', 'Mitocondri e cloroplasti', ['Nucleo e ribosomi', 'Membrana e parete', 'Virus e batteri'],
         'Batteri inglobati hanno stabilito una simbiosi stabile.'),
        ('La data approssimativa della comparsa della vita è:', 'Circa 3,5-4 miliardi di anni fa', ['Circa 1 milione di anni fa', 'Circa 100 000 anni fa', 'Circa 500 milioni di anni fa'],
         'Le prime tracce risalgono all\'Archeano.'),
        ('L\'atmosfera primitiva era:', 'Riducente, con poco o nessun ossigeno', ['Ricca di ossigeno', 'Identica a oggi', 'Priva di acqua'],
         'Permise la sintesi delle prime molecole organiche.'),
        ('I primi eucarioti comparvero:', 'Circa 1,5-2 miliardi di anni fa', ['Circa 10 000 anni fa', 'Prima dei batteri', 'Circa 100 milioni di anni fa'],
         'Derivarono dall\'endosimbiosi.'),
    ]
    for domanda, giusta, sbagliate, spiegazione in origine:
        arg.scelta(
            domanda,
            [giusta] + sbagliate,
            giusta,
            spiegazione,
            ['Miller e Urey: amminoacidi da gas e scariche.', 'I primi organismi erano procarioti anaerobi.', 'L\'ossigeno comparve con la fotosintesi.'],
        )

    # 17. evoluzione umana
    umana = [
        ('L\'uomo appartiene al gruppo dei:', 'Primati', ['Roditori', 'Carnivori', 'Cetacei'],
         'Condivide un antenato comune con scimmie e proscimmie.'),
        ('Il nostro parente più vicino è:', 'Lo scimpanzé', ['Il gorilla', 'L\'orangotango', 'Il babbuino'],
         'Circa il 98-99% del DNA è identico.'),
        ('Il bipedismo è comparso:', 'Prima dell\'aumento del volume cerebrale', ['Dopo il linguaggio', 'Con l\'agricoltura', 'Solo nell\'uomo moderno'],
         'Camminare su due zampe libera le mani.'),
        ('Homo erectus è importante perché:', 'Ha usato il fuoco e le prime tecnologie complesse',
         ['È il primo eucariote', 'Viveva sugli alberi', 'Non usava strumenti'],
         'Le sue tracce si trovano anche fuori dall\'Africa.'),
        ('L\'aumento della capacità cranica è legato a:', 'Encefalizzazione progressiva', ['Perdita di peli', 'Riduzione dei denti', 'Aumento dell\'altezza'],
         'Il cervello è cresciuto soprattutto negli ultimi due milioni di anni.'),
        ('L\'uomo moderno appartiene alla specie:', 'Homo sapiens', ['Homo erectus', 'Homo neanderthalensis', 'Australopithecus afarensis'],
         'Compare in Africa circa 300 000 anni fa.'),
        ('Lucy è un fossile di:', 'Australopithecus afarensis', ['Homo sapiens', 'Neanderthal', 'Chimpanzé'],
         'Ha mostrato che il bipedismo precedeva il grande cervello.'),
        ('La diffusione dell\'uomo moderno:', 'È partita dall\'Africa', ['È partita dall\'Europa', 'È partita dall\'Asia', 'È avvenuta in ogni continente insieme'],
         'Le prove genetiche indicano una migrazione africana.'),
        ('La selezione naturale negli umani si osserva in:', 'La persistenza della lattasi negli adulti', ['La perdita di geni', 'Il colore della pelle', 'La dimensione delle scarpe'],
         'La tolleranza al lattosio è un adattamento recente.'),
        ('Il linguaggio complesso è una caratteristica:', 'Culturale e biologica', ['Solo culturale', 'Solo biologica', 'Non ereditaria'],
         'Richiede strutture anatomiche e apprendimento sociale.'),
    ]
    for domanda, giusta, sbagliate, spiegazione in umana:
        arg.scelta(
            domanda,
            [giusta] + sbagliate,
            giusta,
            spiegazione,
            ['Primati: scimpanzé il parente più vicino.', 'Bipedismo prima dell\'encefalizzazione.', 'Homo sapiens compare in Africa.'],
        )

    # 18. orologio molecolare
    for i, (differenze, tasso) in enumerate(b.campione([(24, 3), (15, 5), (36, 4), (50, 5), (18, 6),
                                                         (45, 9), (12, 4), (72, 8), (30, 5), (14, 2),
                                                         (32, 4), (21, 7)], 12)):
        milioni = round(differenze / tasso, 1)
        arg.quantita(
            f'Due specie differiscono per {numero_it(differenze)} basi e il tasso di divergenza è di {numero_it(tasso)} basi per milione di anni. Da quanti milioni di anni si sono separate?',
            milioni, 'milioni di anni',
            [round(differenze * tasso, 1), round(tasso / differenze, 3), round(milioni * 2, 1), differenze],
            f'Si divide il numero di differenze per il tasso: {numero_it(differenze)} : {numero_it(tasso)} = {numero_it(milioni)} milioni di anni.',
            ['Tempo = differenze / tasso.', f'{numero_it(differenze)} : {numero_it(tasso)}.', f'{numero_it(milioni)} milioni di anni.'],
            forma(i),
        )

    # 19. estinzioni e biodiversità
    estinzioni = [
        ('Un\'estinzione di massa è:', 'La scomparsa di molte specie in poco tempo', ['La morte di un individuo', 'L\'arrivo di nuove specie', 'Una mutazione'],
         'Ne sono avvenute almeno cinque nella storia della Terra.'),
        ('La principale causa dell\'estinzione dei dinosauri è:', 'L\'impatto di un asteroide', ['Una pandemia', 'Il cambiamento del clima per l\'uomo', 'L\'arrivo dei mammiferi'],
         'L\'impatto causò incendi e oscuramento del cielo.'),
        ('Dopo un\'estinzione di massa:', 'Si aprono nuove nicchie ecologiche', ['La vita finisce', 'Non cambia nulla', 'Diminuisce la biodiversità per sempre'],
         'I gruppi sopravvissuti si diversificano.'),
        ('Quale gruppo si è diversificato dopo l\'estinzione dei dinosauri?', 'I mammiferi', ['I trilobiti', 'Gli ammoniti', 'I dinosauri'],
         'Le nicchie libere permisero la loro espansione.'),
        ('Le estinzioni di fondo sono:', 'Estinzioni continue e graduali', ['Eventi catastrofici', 'Invenzioni umane', 'Mutazioni vantaggiose'],
         'Avvengono in modo naturale nel tempo.'),
        ('La sesta estinzione di massa è legata a:', 'Attività umana', ['Vulcani', 'Asteroide', 'Glaciazione naturale'],
         'Perdita di habitat, inquinamento e clima.'),
        ('Le specie con popolazioni piccole sono:', 'Più vulnerabili all\'estinzione', ['Più resistenti', 'Immuni', 'Sempre protette'],
         'Hanno meno variabilità genetica.'),
        ('Un fossile di transizione mostra:', 'Caratteri intermedi fra due gruppi', ['Una specie estinta senza parenti', 'Un errore di datazione', 'Un animale immaginario'],
         'Per esempio Archaeopteryx fra dinosauri e uccelli.'),
        ('La biodiversità attuale è:', 'Il risultato di speciazioni ed estinzioni', ['Costante da sempre', 'In aumento continuo', 'Creata in una volta'],
         'Speciazione ed estinzione sono in equilibrio dinamico.'),
        ('Le aree protette servono a:', 'Conservare habitat e specie', ['Aumentare la caccia', 'Isolare le popolazioni per sempre', 'Introdurre specie invasive'],
         'Riducono la perdita di biodiversità.'),
        ('Una specie chiave di volta è:', 'Una specie che influenza molto l\'ecosistema', ['Una specie rara', 'Una specie invasiva', 'Un fossile'],
         'La sua perdita può alterare tutto l\'ecosistema.'),
        ('Le banche dei semi conservano:', 'Varietà vegetali e specie a rischio', ['Solo animali', 'Fossili', 'Solo batteri'],
         'Servono a preservare la diversità genetica.'),
    ]
    for domanda, giusta, sbagliate, spiegazione in estinzioni:
        arg.scelta(
            domanda,
            [giusta] + sbagliate,
            giusta,
            spiegazione,
            ['Cinque grandi estinzioni di massa.', 'Dopo le estinzioni si liberano nicchie.', 'La sesta è legata all\'uomo.'],
        )

    return arg
