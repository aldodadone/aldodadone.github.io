"""Le piante: circa 190 esercizi (13 a scelta + 7 a completamento per generatore)."""

from comune import numero_it


def aggiungi(b):
    arg = b.argomento(
        'piante',
        'Le piante',
        'Biennio',
        'Radice, fusto, foglia, trasporto della linfa, fiori e riproduzione, classificazione e adattamenti.',
    )

    def forma(i):
        return 'completamento' if i % 3 == 0 else 'scelta'

    # 1. superficie fogliare totale
    for i, (foglie, area) in enumerate(b.campione([(20, 15), (50, 8), (100, 12), (30, 25), (80, 10),
                                                     (200, 5), (40, 30), (60, 20), (150, 6), (25, 40)], 10)):
        totale = foglie * area
        arg.quantita(
            f'Una pianta ha {numero_it(foglie)} foglie, ciascuna con una superficie di {numero_it(area)} cm². Qual è la superficie fogliare totale?',
            totale, 'cm²',
            [round(totale / 2, 0), totale * 2, foglie, area],
            f'Si moltiplica la superficie di una foglia per il numero di foglie: {numero_it(foglie)} · {numero_it(area)} = {numero_it(totale)} cm².',
            ['Superficie totale = superficie di una foglia · numero di foglie.', f'{numero_it(foglie)} · {numero_it(area)}.', f'{numero_it(totale)} cm².'],
            forma(i),
        )

    # 2. numero di stomi
    for i, (densita, area) in enumerate(b.campione([(50, 4), (80, 5), (100, 2), (120, 3), (60, 10),
                                                      (200, 1), (40, 15), (150, 4), (90, 6), (75, 8)], 10)):
        stomi = densita * area
        arg.quantita(
            f'Una foglia ha {numero_it(densita)} stomi per mm² e una superficie di {numero_it(area)} mm². Quanti stomi contiene in tutto?',
            stomi, 'stomi',
            [round(stomi / 2, 0), stomi * 2, round(stomi / 10, 0), round(densita * 2, 0)],
            f'Si moltiplica la densità per la superficie: {numero_it(densita)} · {numero_it(area)} = {numero_it(stomi)} stomi.',
            ['Densità · superficie = numero totale.', f'{numero_it(densita)} · {numero_it(area)}.', f'{numero_it(stomi)} stomi.'],
            forma(i),
        )

    # 3. crescita in altezza
    for i, (cm, mesi) in enumerate(b.campione([(5, 6), (10, 4), (15, 3), (2, 12), (8, 5), (20, 2), (4, 10), (12, 6), (3, 8), (6, 9)], 10)):
        altezza = cm * mesi
        arg.quantita(
            f'Una pianta cresce di {numero_it(cm)} cm al mese. Quanto cresce in {numero_it(mesi)} mesi?',
            altezza, 'cm',
            [round(altezza / 2, 0), altezza * 2, cm, mesi],
            f'Si moltiplica la crescita mensile per i mesi: {numero_it(cm)} · {numero_it(mesi)} = {numero_it(altezza)} cm.',
            ['Crescita totale = crescita mensile · mesi.', f'{numero_it(cm)} · {numero_it(mesi)}.', f'{numero_it(altezza)} cm.'],
            forma(i),
        )

    # 4. acqua traspirata
    for i, (ml, giorni) in enumerate(b.campione([(50, 10), (20, 30), (100, 5), (40, 15), (75, 4),
                                                   (10, 60), (60, 7), (25, 20), (80, 3), (30, 12)], 10)):
        litri = round(ml * giorni / 1000, 2)
        arg.quantita(
            f'Una pianta traspira {numero_it(ml)} mL di acqua al giorno. Quanta acqua traspira in {numero_it(giorni)} giorni?',
            litri, 'L',
            [round(ml * giorni, 1), round(litri / 2, 2), ml, giorni],
            f'Il totale è {numero_it(ml)} · {numero_it(giorni)} = {numero_it(ml * giorni)} mL, cioè {numero_it(litri)} L.',
            ['Si moltiplica il consumo giornaliero per i giorni.', f'{numero_it(ml)} · {numero_it(giorni)} = {numero_it(ml * giorni)} mL.', f'In litri: {numero_it(litri)} L.'],
            forma(i),
        )

    # 5. semi che germinano
    for i, (semi, germinazione) in enumerate(b.campione([(200, 80), (500, 60), (1000, 90), (300, 50),
                                                           (400, 75), (250, 40), (600, 85), (800, 25),
                                                           (120, 50), (1500, 20)], 10)):
        piantine = round(semi * germinazione / 100, 0)
        arg.quantita(
            f'Da {numero_it(semi)} semi germina il {numero_it(germinazione)}%. Quante piantine si ottengono?',
            piantine, 'piantine',
            [semi, round(semi * (100 - germinazione) / 100, 0), round(piantine / 2, 0), piantine * 2],
            f'Si calcola la percentuale: {numero_it(semi)} · {numero_it(germinazione)} : 100 = {numero_it(piantine)} piantine.',
            ['La percentuale si applica al numero di semi.', f'{numero_it(semi)} · {numero_it(germinazione)} : 100.', f'{numero_it(piantine)} piantine.'],
            forma(i),
        )

    # 6. anidride carbonica assorbita
    for i, (kg, anni) in enumerate(b.campione([(20, 10), (15, 20), (30, 5), (8, 25), (50, 4),
                                                 (12, 30), (25, 8), (10, 15), (40, 6), (5, 40)], 10)):
        totale = kg * anni
        arg.quantita(
            f'Un albero assorbe {numero_it(kg)} kg di anidride carbonica all\'anno. Quanta ne assorbe in {numero_it(anni)} anni?',
            totale, 'kg',
            [round(totale / 2, 0), totale * 2, kg, anni],
            f'Si moltiplica l\'assorbimento annuo per gli anni: {numero_it(kg)} · {numero_it(anni)} = {numero_it(totale)} kg.',
            ['Assorbimento annuo · anni.', f'{numero_it(kg)} · {numero_it(anni)}.', f'{numero_it(totale)} kg.'],
            forma(i),
        )

    # 7. quanta acqua resta per la crescita
    for i, (assorbita, traspirata) in enumerate(b.campione([(100, 96), (50, 45), (200, 190), (80, 72),
                                                             (150, 135), (20, 17), (300, 270), (40, 34),
                                                             (120, 102), (60, 45)], 10)):
        percentuale = round((assorbita - traspirata) / assorbita * 100, 1)
        arg.quantita(
            f"Una pianta assorbe {numero_it(assorbita)} L d'acqua e ne traspira {numero_it(traspirata)} L. Quale percentuale dell'acqua assorbita resta per la crescita e il metabolismo?",
            percentuale, "%",
            [round(traspirata / assorbita * 100, 1), round(assorbita - traspirata, 1), round(100 - percentuale, 1), round(percentuale * 2, 1)],
            f"La differenza è {numero_it(assorbita - traspirata)} L su {numero_it(assorbita)}: {numero_it(assorbita - traspirata)} : {numero_it(assorbita)} · 100 = {numero_it(percentuale)}%.",
            ["Si sottrae l'acqua traspirata da quella assorbita.", f"{numero_it(assorbita)} − {numero_it(traspirata)} = {numero_it(assorbita - traspirata)} L.", f"Resta il {numero_it(percentuale)}% dell'acqua assorbita."],
            forma(i),
        )

    # 8. acqua necessaria per produrre biomassa
    for i, (litri, grammi) in enumerate(b.campione([(400, 500), (300, 250), (500, 100), (250, 1000),
                                                     (400, 250), (600, 50), (350, 500), (200, 2000),
                                                     (450, 200), (300, 800)], 10)):
        totale = round(litri * grammi / 1000, 1)
        arg.quantita(
            f"Per produrre 1 kg di biomassa secca una pianta traspira {numero_it(litri)} L d'acqua. Quanti litri servono per {numero_it(grammi)} g di biomassa secca?",
            totale, "L",
            [round(litri * grammi, 1), round(litri / grammi * 1000, 3), round(totale * 2, 1), round(totale / 2, 1)],
            f"{numero_it(grammi)} g sono {numero_it(round(grammi / 1000, 3))} kg, quindi servono {numero_it(litri)} · {numero_it(round(grammi / 1000, 3))} = {numero_it(totale)} L.",
            ["Si convertono i grammi in chilogrammi.", f"{numero_it(grammi)} g = {numero_it(round(grammi / 1000, 3))} kg.", f"{numero_it(litri)} · {numero_it(round(grammi / 1000, 3))} = {numero_it(totale)} L."],
            forma(i),
        )

    # 9. velocità della linfa
    for i, (cmh, ore) in enumerate(b.campione([(10, 5), (20, 3), (5, 8), (15, 4), (25, 2),
                                                 (30, 6), (12, 5), (8, 10)], 8)):
        cm = cmh * ore
        arg.quantita(
            f'La linfa grezza risale il fusto a {numero_it(cmh)} cm all\'ora. Quanti centimetri percorre in {numero_it(ore)} ore?',
            cm, 'cm',
            [round(cm / 2, 0), cm * 2, cmh, ore],
            f'Si moltiplica la velocità per il tempo: {numero_it(cmh)} · {numero_it(ore)} = {numero_it(cm)} cm.',
            ['Spazio = velocità · tempo.', f'{numero_it(cmh)} · {numero_it(ore)}.', f'{numero_it(cm)} cm.'],
            forma(i),
        )

    # 10. biomassa secca
    for i, (fresca, secco) in enumerate(b.campione([(100, 20), (250, 10), (80, 25), (400, 15),
                                                      (150, 20), (60, 30), (500, 12), (200, 18),
                                                      (120, 25), (300, 10)], 10)):
        grammi = round(fresca * secco / 100, 1)
        arg.quantita(
            f'Un campione di pianta pesa {numero_it(fresca)} g freschi e contiene il {numero_it(secco)}% di sostanza secca. Quanto pesa la biomassa secca?',
            grammi, 'g',
            [round(fresca - grammi, 1), round(fresca * (100 - secco) / 100, 1), fresca, round(grammi / 2, 1)],
            f'Si applica la percentuale: {numero_it(fresca)} · {numero_it(secco)} : 100 = {numero_it(grammi)} g.',
            ['La sostanza secca è una percentuale del peso fresco.', f'{numero_it(fresca)} · {numero_it(secco)} : 100.', f'{numero_it(grammi)} g.'],
            forma(i),
        )

    # 11. struttura e tessuti
    struttura = [
        ('La radice serve a:', 'Assorbire acqua e sali minerali e ancorare la pianta',
         ['Fare la fotosintesi', 'Produrre i fiori', 'Trasportare il polline'],
         'I peli radicali aumentano la superficie di assorbimento.'),
        ('Il fusto serve a:', 'Sostenere la pianta e trasportare le linfe', ['Assorbire i sali', 'Fare la fotosintesi', 'Attirare gli insetti'],
         'Contiene vasi xilematici e floematici.'),
        ('La foglia è l\'organo:', 'Della fotosintesi', ['Dell\'ancoraggio', 'Della riproduzione', 'Dell\'assorbimento'],
         'Contiene cloroplasti e stomi.'),
        ('Il tessuto che produce nuove cellule in crescita è:', 'Il meristema', ['Lo xilema', 'Il floema', 'L\'epidermide'],
         'Si trova nelle punte di radici e fusti.'),
        ('L\'epidermide della foglia è rivestita di:', 'Cuticola cerosa', ['Cellulosa dura', 'Chitina', 'Peli ossei'],
         'Riduce la perdita di acqua.'),
        ('Gli stomi sono:', 'Piccole aperture per gli scambi gassosi', ['Vasi della linfa', 'Cellule riproduttive', 'Radici secondarie'],
         'Si aprono e chiudono grazie alle cellule di guardia.'),
        ('Il legno è formato principalmente da:', 'Xilema', ['Floema', 'Epidermide', 'Meristema'],
         'I vasi xilematici sono ispessiti dalla lignina.'),
        ('La corteccia contiene:', 'Il floema', ['Solo xilema', 'Solo midollo', 'Le radici'],
         'Trasporta la linfa elaborata.'),
        ('Le piante vascolari si distinguono dalle non vascolari perché:', 'Hanno tessuti conduttori',
         ['Hanno i fiori', 'Vivono in acqua', 'Non hanno clorofilla'],
         'Muschi e felci differiscono anche per questo.'),
        ('Il picciolo è:', 'La parte che collega la foglia al fusto', ['La punta della radice', 'Il gambo del fiore', 'Il seme'],
         'La lamina fogliare è la parte espansa.'),
        ('I tricomi sono:', 'Peli che proteggono la foglia', ['Vasi conduttori', 'Stomi', 'Semi'],
         'Riducono la traspirazione e respingono gli insetti.'),
        ('Il seme contiene:', 'L\'embrione e le sostanze di riserva', ['Solo acqua', 'Solo clorofilla', 'Le foglie'],
         'È protetto dal tegumento.'),
    ]
    for domanda, giusta, sbagliate, spiegazione in struttura:
        arg.scelta(
            domanda,
            [giusta] + sbagliate,
            giusta,
            spiegazione,
            ['Radice: assorbe; fusto: sostiene e trasporta; foglia: fotosintesi.', 'Stomi: scambi gassosi; cuticola: protegge.', 'Xilema porta acqua, floema la linfa elaborata.'],
        )

    # 12. trasporto delle linfe
    trasporto = [
        ('Lo xilema trasporta:', 'Acqua e sali minerali dalle radici alle foglie', ['Zuccheri dalle foglie alle radici', 'Ormoni soltanto', 'Ossigeno'],
         'La linfa grezza risale il fusto.'),
        ('Il floema trasporta:', 'La linfa elaborata, ricca di zuccheri', ['Acqua e sali', 'Solo ossigeno', 'Solo anidride carbonica'],
         'Porta i prodotti della fotosintesi a tutta la pianta.'),
        ('La traspirazione è:', 'La perdita di acqua sotto forma di vapore dagli stomi', ['L\'assorbimento di sali', 'La fotosintesi', 'La respirazione'],
         'Crea la tensione che fa salire l\'acqua.'),
        ('L\'acqua risale il fusto soprattutto grazie a:', 'Traspirazione e coesione delle molecole', ['Pompe muscolari', 'Pressione sanguigna', 'Vasi linfatici'],
         'È la teoria della tensione-coesione.'),
        ('Gli stomi si chiudono quando:', 'La pianta perde troppa acqua', ['C\'è molta luce', 'La temperatura scende', 'C\'è vento forte'],
         'Le cellule di guardia riducono l\'apertura.'),
        ('La pressione radicale è:', 'La spinta che aiuta l\'acqua a salire dalla radice', ['Una forza esterna', 'La pressione dell\'aria', 'Una malattia'],
         'Contribuisce al movimento della linfa grezza.'),
        ('Un anello di tessuto asportato dalla corteccia interrompe:', 'Il floema e quindi il trasporto degli zuccheri',
         ['Lo xilema e l\'acqua', 'La fotosintesi', 'La crescita delle radici'],
         'Gli zuccheri non raggiungono più le radici.'),
        ('La linfa grezza è:', 'Acqua con sali minerali', ['Acqua con zuccheri', 'Sangue', 'Olio essenziale'],
         'Viene assorbita dalle radici.'),
        ('La linfa elaborata contiene:', 'Zuccheri prodotti dalla fotosintesi', ['Solo acqua', 'Solo sali', 'Solo anidride carbonica'],
         'Contiene anche amminoacidi e ormoni.'),
        ('La guttazione è:', 'La fuoriuscita di gocce d\'acqua dalle foglie', ['La caduta delle foglie', 'La perdita di sali', 'La chiusura degli stomi'],
         'Avviene quando la pressione radicale è alta e l\'aria è umida.'),
        ('La caduta delle foglie in autunno serve a:', 'Ridurre la perdita di acqua nel periodo freddo', ['Aumentare la fotosintesi', 'Attirare gli insetti', 'Assorbire più sali'],
         'La pianta entra in riposo vegetativo.'),
        ('Il trasporto nei vasi è favorito da:', 'Vasi stretti e numerosi', ['Vasi larghi e pochi', 'Assenza di cuticola', 'Radici corte'],
         'I vasi sottili sfruttano meglio la capillarità.'),
    ]
    for domanda, giusta, sbagliate, spiegazione in trasporto:
        arg.scelta(
            domanda,
            [giusta] + sbagliate,
            giusta,
            spiegazione,
            ['Xilema: acqua e sali; floema: zuccheri.', 'La traspirazione tira l\'acqua verso l\'alto.', 'Un anello nella corteccia blocca il floema.'],
        )

    # 13. fiore e riproduzione
    fiore = [
        ('Il fiore contiene:', 'Gli organi riproduttivi della pianta', ['Le radici', 'Le foglie vecchie', 'Il seme già formato'],
         'Stami e pistilli sono gli organi sessuali.'),
        ('Lo stame produce:', 'Il polline', ['Gli ovuli', 'Il nettare', 'I semi'],
         'L\'antera contiene i granuli pollinici.'),
        ('Il pistillo contiene:', 'Gli ovuli', ['Il polline', 'Il nettare', 'I petali'],
         'L\'ovario racchiude gli ovuli che diventeranno semi.'),
        ('L\'impollinazione è:', 'Il trasporto del polline sullo stigma', ['La fecondazione', 'La germinazione del seme', 'La dispersione del frutto'],
         'Può essere anemofila o zoofila.'),
        ('La fecondazione avviene quando:', 'Il granulo pollinico raggiunge l\'ovulo', ['Il fiore sboccia', 'Il frutto matura', 'La foglia cade'],
         'Si forma lo zigote che darà il seme.'),
        ('Dopo la fecondazione l\'ovario diventa:', 'Il frutto', ['Il seme', 'Il fiore', 'La radice'],
         'Gli ovuli diventano semi.'),
        ('I fiori colorati e profumati attirano:', 'Gli impollinatori', ['I predatori', 'Le radici', 'Le foglie'],
         'Api, farfalle e uccelli trasportano il polline.'),
        ('Le piante anemofile sono impollinate da:', 'Il vento', ['Gli insetti', 'L\'acqua', 'Gli uccelli'],
         'Hanno fiori piccoli e molto polline.'),
        ('La dispersione dei semi può avvenire per:', 'Vento, acqua e animali', ['Solo vento', 'Solo acqua', 'Solo mani umane'],
         'Aumenta le possibilità di germinazione in nuovi luoghi.'),
        ('Il seme germina quando:', 'Trova acqua, ossigeno e temperatura adatta', ['Riceve molta luce', 'È sepolto in profondità', 'Cambia colore'],
         'Il tegumento si rompe e spunta la radichetta.'),
        ('La doppia fecondazione è tipica di:', 'Angiosperme', ['Muschi', 'Felci', 'Gimnosperme'],
         'Porta alla formazione dell\'albume.'),
        ('Le gimnosperme producono semi:', 'Nudi, non racchiusi in un frutto', ['Dentro un frutto', 'Dentro un fiore doppio', 'Dentro l\'acqua'],
         'Per esempio i pini con le pigne.'),
    ]
    for domanda, giusta, sbagliate, spiegazione in fiore:
        arg.scelta(
            domanda,
            [giusta] + sbagliate,
            giusta,
            spiegazione,
            ['Stame: polline; pistillo: ovuli.', 'Impollinazione, poi fecondazione, poi frutto e semi.', 'Anemofile: vento; zoofile: animali.'],
        )

    # 14. classificazione delle piante
    classificazione = [
        ('Le briofite sono:', 'Muschi', ['Felci', 'Conifere', 'Piante con fiori'],
         'Non hanno vasi conduttori e vivono in ambienti umidi.'),
        ('Le felci sono:', 'Pteridofite', ['Briofite', 'Angiosperme', 'Gimnosperme'],
         'Hanno vasi conduttori ma non semi.'),
        ('Le angiosperme sono:', 'Piante con fiori e frutti', ['Piante senza fiori', 'Muschi', 'Alghe'],
         'Sono il gruppo più diffuso di piante.'),
        ('Le gimnosperme sono:', 'Piante con semi nudi, come i pini', ['Piante con fiori e frutti', 'Muschi', 'Felci'],
         'Spesso hanno coni femminili e maschili.'),
        ('Le alghe si distinguono dalle piante terrestri perché:', 'Non hanno radici, fusto e foglie veri', ['Non fanno fotosintesi', 'Non hanno clorofilla', 'Vivono solo nel suolo'],
         'Sono per lo più acquatiche.'),
        ('I licheni sono:', 'Simbiosi fra funghi e alghe', ['Funghi con radici', 'Piante inferiori con fiori', 'Alghe unicellulari'],
         'Indicano la qualità dell\'aria.'),
        ('Le piante monocotiledoni hanno:', 'Un solo cotiledone e foglie parallelinervie', ['Due cotiledoni', 'Nessun cotiledone', 'Foglie senza nervature'],
         'Per esempio graminacee e cipolle.'),
        ('Le dicotiledoni hanno:', 'Due cotiledoni e nervature ramificate', ['Un cotiledone', 'Foglie aghiformi', 'Nessun fiore'],
         'Comprendono la maggior parte delle piante da fiore.'),
        ('Il legno delle conifere è formato soprattutto da:', 'Tracheidi', ['Vasi larghi', 'Floema', 'Epidermide'],
         'Trasportano acqua in modo efficiente.'),
        ('Le piante carnivore catturano insetti per:', 'Ottenere azoto in ambienti poveri', ['Cibo energetico', 'Acqua', 'Luce'],
         'La fotosintesi fornisce già gli zuccheri.'),
    ]
    for domanda, giusta, sbagliate, spiegazione in classificazione:
        arg.scelta(
            domanda,
            [giusta] + sbagliate,
            giusta,
            spiegazione,
            ['Muschi: senza vasi; felci: senza semi; angiosperme: fiori e frutti.', 'Monocotiledoni: 1 cotiledone; dicotiledoni: 2.', 'Le piante carnivore ottengono azoto.'],
        )

    # 15. ormoni e tropismi
    ormoni = [
        ('Il fototropismo è:', 'La crescita orientata verso la luce', ['La caduta delle foglie', 'L\'apertura dei fiori', 'La crescita delle radici in alto'],
         'L\'auxina si distribuisce sul lato in ombra.'),
        ('L\'auxina:', 'Stimola l\'allungamento delle cellule', ['Fa cadere le foglie', 'Chiude gli stomi', 'Produce clorofilla'],
         'È prodotta nelle punte degli apici.'),
        ('Il geotropismo positivo è:', 'La crescita delle radici verso il basso', ['La crescita del fusto verso il basso', 'L\'apertura dei fiori', 'La caduta delle foglie'],
         'Le radici seguono la gravità.'),
        ('L\'etilene è:', 'Un ormone gassoso che favorisce la maturazione dei frutti', ['Un pigmento', 'Un enzima', 'Un sale minerale'],
         'Per questo la frutta matura accanto ad altra frutta.'),
        ('L\'acido abscissico:', 'Favorisce la chiusura degli stomi e la dormienza', ['Stimola la crescita', 'Fa sbocciare i fiori', 'Produce semi'],
         'È un ormone dello stress idrico.'),
        ('Le citochinine:', 'Stimolano la divisione cellulare', ['Fanno cadere le foglie', 'Chiudono gli stomi', 'Producono clorofilla'],
         'Sono abbondanti nei semi in germinazione.'),
        ('Le gibberelline:', 'Stimolano la crescita in altezza', ['Bloccano la crescita', 'Fanno maturare i frutti', 'Chiudono gli stomi'],
         'Sono coinvolte nella germinazione.'),
        ('Il tropismo è:', 'Una crescita orientata in risposta a uno stimolo', ['Un movimento casuale', 'Una malattia', 'Una mutazione'],
         'Può essere verso la luce o la gravità.'),
        ('Il nastismo è:', 'Un movimento non orientato dallo stimolo', ['Una crescita verso la luce', 'Una caduta di foglie', 'Una mutazione'],
         'Per esempio l\'apertura dei fiori al mattino.'),
        ('La dominanza apicale è dovuta a:', 'All\'auxina prodotta dall\'apice', ['All\'etilene dei frutti', 'All\'acido abscissico', 'Al sapore dei frutti'],
         'L\'apice inibisce la crescita dei rami laterali.'),
    ]
    for domanda, giusta, sbagliate, spiegazione in ormoni:
        arg.scelta(
            domanda,
            [giusta] + sbagliate,
            giusta,
            spiegazione,
            ['Auxina: allungamento; citochinine: divisione; etilene: maturazione.', 'Fototropismo: luce; geotropismo: gravità.', 'La dominanza apicale dipende dall\'auxina.'],
        )

    # 16. adattamenti delle piante
    adattamenti = [
        ('Le piante del deserto hanno spesso:', 'Foglie ridotte a spine e fusti carnosi', ['Foglie larghe e sottili', 'Radici corte', 'Molti stomi'],
         'Riducono la perdita d\'acqua e accumulano riserve.'),
        ('Le piante acquatiche hanno:', 'Cuticola sottile e tessuti ricchi di spazi d\'aria', ['Cuticola spessa', 'Foglie ridotte', 'Radici profonde'],
         'Gli spazi d\'aria aiutano il galleggiamento.'),
        ('Le conifere hanno foglie aghiformi perché:', 'Riducono la dispersione di acqua e resistono al freddo',
         ['Aumentano la fotosintesi in inverno', 'Attirano gli insetti', 'Assorbono più sali'],
         'La forma stretta limita la superficie esposta.'),
        ('Le piante rampicanti usano i viticci per:', 'Agganciarsi a un sostegno', ['Catturare insetti', 'Assorbire acqua', 'Fare la fotosintesi'],
         'Permettono di raggiungere la luce.'),
        ('Le piante epifite vivono:', 'Su altre piante senza essere parassite', ['Nel terreno profondo', 'Sotto il mare', 'Dentro i frutti'],
         'Per esempio molte orchidee tropicali.'),
        ('I cactus sono un esempio di:', 'Adattamento alla siccità', ['Adattamento al freddo', 'Pianta acquatica', 'Pianta parassita'],
         'Il fusto fotosintetico immagazzina acqua.'),
        ('Le foglie larghe delle piante di sottobosco servono a:', 'Catturare più luce possibile', ['Respingere gli insetti', 'Ridurre la traspirazione', 'Assorbire sali'],
         'Nei boschi la luce arriva filtrata.'),
        ('Le piante di alta montagna sono basse perché:', 'Resistono al vento e al freddo', ['Non hanno radici', 'Non fanno fotosintesi', 'Crescono solo in ombra'],
         'La forma bassa riduce i danni del vento.'),
        ('Le radici aeree delle orchidee servono a:', 'Assorbire umidità dall\'aria', ['Ancorare al suolo profondo', 'Produrre fiori', 'Immagazzinare semi'],
         'Hanno un tessuto capace di trattenere acqua.'),
        ('Le piante che vivono in suoli acidi spesso:', 'Tollerano la carenza di nutrienti', ['Crescono più veloci', 'Hanno foglie piccole sempre', 'Non hanno radici'],
         'Per esempio rododendri e mirtilli.'),
    ]
    for domanda, giusta, sbagliate, spiegazione in adattamenti:
        arg.scelta(
            domanda,
            [giusta] + sbagliate,
            giusta,
            spiegazione,
            ['Deserto: spine e fusti carnosi.', 'Conifere: aghi per resistere a freddo e siccità.', 'Ogni ambiente seleziona adattamenti diversi.'],
        )

    # 17. ossigeno liberato
    for i, (ml, ore) in enumerate(b.campione([(10, 5), (20, 3), (5, 8), (15, 4), (25, 2), (12, 10),
                                                (8, 15), (30, 6), (40, 5), (6, 20), (50, 4), (9, 12)], 12)):
        totale = ml * ore
        arg.quantita(
            f'Una pianta libera {numero_it(ml)} mL di ossigeno all\'ora con la fotosintesi. Quanto ossigeno libera in {numero_it(ore)} ore?',
            totale, 'mL',
            [round(totale / 2, 0), totale * 2, ml, ore],
            f'Si moltiplica la produzione oraria per le ore: {numero_it(ml)} · {numero_it(ore)} = {numero_it(totale)} mL.',
            ['Produzione oraria · ore.', f'{numero_it(ml)} · {numero_it(ore)}.', f'{numero_it(totale)} mL.'],
            forma(i),
        )

    # 18. piante e ambiente
    ambiente = [
        ('Le piante aiutano a ridurre l\'anidride carbonica perché:', 'La assorbono con la fotosintesi',
         ['La producono', 'La trasformano in ossigeno senza assorbirla', 'Non interagiscono con l\'aria'],
         'Il carbonio resta nella biomassa.'),
        ('Le foreste influenzano il clima perché:', 'Traspirano acqua e raffreddano l\'aria', ['Producono calore', 'Bloccano le piogge', 'Aumentano l\'effetto serra'],
         'L\'evapotraspirazione aumenta l\'umidità.'),
        ('Le radici proteggono il suolo da:', 'Erosione', ['Salinità', 'Compattazione', 'Acidità'],
         'Trattengono le particelle di terreno.'),
        ('Le piante fissatrici di azoto sono utili in agricoltura perché:', 'Arricchiscono il suolo di azoto',
         ['Consumano più acqua', 'Eliminano i batteri', 'Riducono la fertilità'],
         'Per esempio le leguminose.'),
        ('La fitodepurazione sfrutta:', 'Piante per depurare acque inquinate', ['Batteri per fare il pane', 'Funghi per la birra', 'Alghe per la plastica'],
         'Le piante assorbono e accumulano inquinanti.'),
        ('Le barriere vegetali vicino alle strade:', 'Riducono polveri e rumore', ['Aumentano l\'inquinamento', 'Bloccano la pioggia', 'Non hanno effetti'],
         'Le foglie trattengono le particelle.'),
        ('L\'agricoltura intensiva può causare:', 'Perdita di fertilità e inquinamento delle acque',
         ['Aumento della biodiversità', 'Riduzione dei fertilizzanti', 'Più suolo'],
         'L\'uso eccessivo di concimi e pesticidi ha effetti negativi.'),
        ('Le piante sono alla base delle catene alimentari perché:', 'Sono produttori', ['Sono consumatori', 'Sono decompositori', 'Non partecipano'],
         'Trasformano l\'energia solare in materia organica.'),
        ('Le alghe in eccesso nelle acque causano:', 'Eutrofizzazione', ['Più ossigeno', 'Acqua più limpida', 'Meno nutrienti'],
         'Poi la decomposizione consuma l\'ossigeno.'),
        ('Le piante medicinali sono importanti perché:', 'Producono metaboliti con effetti terapeutici',
         ['Producono solo zuccheri', 'Non contengono principi attivi', 'Sono tutte velenose'],
         'Molti farmaci derivano da composti vegetali.'),
        ('La riforestazione serve a:', 'Recuperare aree degradate', ['Aumentare l\'erosione', 'Ridurre la biodiversità', 'Consumare più suolo'],
         'Migliora suolo, acqua e clima.'),
        ('Le piante possono essere usate come bioindicatori perché:', 'Rispondono all\'inquinamento con sintomi visibili',
         ['Non subiscono danni', 'Assorbono solo acqua', 'Crescono solo in serra'],
         'Per esempio i licheni indicano la qualità dell\'aria.'),
    ]
    for domanda, giusta, sbagliate, spiegazione in ambiente:
        arg.scelta(
            domanda,
            [giusta] + sbagliate,
            giusta,
            spiegazione,
            ['Le piante assorbono CO₂ e traspirano acqua.', 'Le radici trattengono il suolo.', 'Le piante sono produttori degli ecosistemi.'],
        )

    return arg
