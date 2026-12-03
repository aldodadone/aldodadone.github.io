"""Membrana e trasporto: circa 185 esercizi (13 a scelta + 7 a completamento per generatore)."""

from comune import numero_it


def aggiungi(b):
    arg = b.argomento(
        'membrana',
        'Membrana e trasporto',
        'Biennio',
        'Struttura della membrana, diffusione e osmosi, trasporto attivo e passivo, scambi con l\'ambiente.',
    )

    def forma(i):
        return 'completamento' if i % 3 == 0 else 'scelta'

    # 1. concentrazione in g/L
    soluzioni = [(500, 4.5), (250, 2.25), (100, 0.9), (1000, 9), (200, 4), (50, 1.5),
                 (400, 8), (125, 5), (20, 1), (600, 18), (300, 6), (750, 15)]
    for i, (volume, massa) in enumerate(b.campione(soluzioni, 12)):
        concentrazione = round(massa * 1000 / volume, 2)
        arg.quantita(
            f'In {numero_it(volume)} mL di soluzione ci sono {numero_it(massa)} g di soluto. Qual è la concentrazione in g/L?',
            concentrazione, 'g/L',
            [round(concentrazione / 2, 2), round(concentrazione * 2, 2), massa, round(massa / volume, 3)],
            f'Si rapporta la massa a un litro: {numero_it(massa)} g : {numero_it(round(volume / 1000, 3))} L = {numero_it(concentrazione)} g/L.',
            [f'{numero_it(volume)} mL = {numero_it(round(volume / 1000, 3))} L.', 'Concentrazione = massa / volume.', f'{numero_it(massa)} : {numero_it(round(volume / 1000, 3))} = {numero_it(concentrazione)} g/L.'],
            forma(i),
        )

    # 2. grammi di soluto in una soluzione allo 0,9%
    for i, volume in enumerate(b.campione([100, 250, 500, 1000, 50, 200, 300, 400, 1500, 2000], 10)):
        massa = round(volume * 0.009, 3)
        arg.quantita(
            f'Quanti grammi di NaCl ci sono in {numero_it(volume)} mL di soluzione fisiologica allo 0,9% (m/v)?',
            massa, 'g',
            [round(massa * 2, 3), round(massa / 2, 3), round(volume * 0.09, 2), volume],
            f'Lo 0,9% significa 0,9 g per 100 mL, cioè 9 g/L: {numero_it(volume)} mL contengono {numero_it(massa)} g.',
            ['La percentuale m/v indica i grammi in 100 mL.', f'{numero_it(volume)} : 100 · 0,9.', f'Si ottengono {numero_it(massa)} g.'],
            forma(i),
        )

    # 3. molarità di una soluzione di glucosio
    glucosio = [(500, 9), (250, 4.5), (1000, 18), (500, 18), (250, 9), (100, 1.8),
                (200, 7.2), (1000, 90), (500, 45), (2000, 36)]
    for i, (volume, massa) in enumerate(b.campione(glucosio, 10)):
        moli = massa / 180
        molarita = round(moli / (volume / 1000), 3)
        arg.quantita(
            f'Qual è la molarità di una soluzione ottenuta sciogliendo {numero_it(massa)} g di glucosio (M = 180 g/mol) in {numero_it(volume)} mL di soluzione?',
            molarita, 'mol/L',
            [round(molarita * 2, 3), round(molarita / 2, 3), round(massa / 180, 3), round(massa / volume, 3)],
            f'Le moli sono {numero_it(massa)} : 180 = {numero_it(round(moli, 3))}, il volume {numero_it(round(volume / 1000, 3))} L, quindi M = {numero_it(molarita)} mol/L.',
            ['Prima si convertono i grammi in moli.', f'n = {numero_it(massa)} : 180 = {numero_it(round(moli, 3))} mol.', f'M = {numero_it(round(moli, 3))} : {numero_it(round(volume / 1000, 3))} = {numero_it(molarita)} mol/L.'],
            forma(i),
        )

    # 4. gradiente di concentrazione
    for i, (dentro, fuori) in enumerate(b.campione([(140, 5), (30, 150), (100, 10), (4, 140),
                                                     (120, 20), (10, 90), (50, 150), (8, 120),
                                                     (60, 15), (25, 100)], 10)):
        gradiente = abs(dentro - fuori)
        arg.quantita(
            f'La concentrazione di ioni potassio è {numero_it(dentro)} mmol/L dentro la cellula e {numero_it(fuori)} mmol/L fuori. Quanto vale il gradiente di concentrazione?',
            gradiente, 'mmol/L',
            [dentro + fuori, round(gradiente / 2, 1), gradiente * 2, max(dentro, fuori)],
            f'Il gradiente è la differenza fra le due concentrazioni: |{numero_it(dentro)} − {numero_it(fuori)}| = {numero_it(gradiente)} mmol/L.',
            ['Il gradiente è una differenza, sempre positiva.', f'|{numero_it(dentro)} − {numero_it(fuori)}|.', f'Gradiente = {numero_it(gradiente)} mmol/L.'],
            forma(i),
        )

    # 5. pompa sodio-potassio
    for i, ioni in enumerate(b.campione([3, 6, 9, 12, 15, 30, 60, 90, 150, 300], 10)):
        atp = round(ioni / 3, 1)
        arg.quantita(
            f'La pompa sodio-potassio espelle 3 ioni Na⁺ per ogni ATP consumato. Quanti ATP servono per espellere {numero_it(ioni)} ioni Na⁺?',
            atp, 'ATP',
            [round(atp * 2, 1), round(atp / 2, 1), ioni, round(ioni * 3, 1)],
            f'Ogni ATP muove 3 ioni: {numero_it(ioni)} : 3 = {numero_it(atp)} ATP.',
            ['Il rapporto è 3 ioni per ATP.', f'{numero_it(ioni)} : 3.', f'Servono {numero_it(atp)} ATP.'],
            forma(i),
        )

    # 6. molecole trasportate nel tempo
    for i, (ritmo, secondi) in enumerate(b.campione([(100, 5), (1000, 2), (500, 10), (250, 4),
                                                      (2000, 3), (50, 60), (100, 30), (400, 15),
                                                      (800, 5), (1000, 60)], 10)):
        molecole = ritmo * secondi
        arg.quantita(
            f'Una proteina di trasporto sposta {numero_it(ritmo)} molecole al secondo. Quante molecole trasporta in {numero_it(secondi)} secondi?',
            molecole, 'molecole',
            [round(molecole / 2, 0), molecole * 2, ritmo, secondi * 10],
            f'Si moltiplica il ritmo per il tempo: {numero_it(ritmo)} · {numero_it(secondi)} = {numero_it(molecole)}.',
            ['Quantità = ritmo · tempo.', f'{numero_it(ritmo)} · {numero_it(secondi)}.', f'{numero_it(molecole)} molecole.'],
            forma(i),
        )

    # 7. volume di soluzione fisiologica per una massa di sale
    for i, massa in enumerate(b.campione([0.9, 1.8, 4.5, 9, 0.45, 2.7, 3.6, 13.5], 8)):
        volume = round(massa / 0.009, 1)
        arg.quantita(
            f'Quanti millilitri di soluzione fisiologica allo 0,9% (m/v) contengono {numero_it(massa)} g di NaCl?',
            volume, 'mL',
            [round(volume / 2, 1), round(volume * 2, 1), round(massa * 100, 1), round(volume / 10, 1)],
            f'Con 0,9 g per 100 mL: {numero_it(massa)} : 0,009 = {numero_it(volume)} mL.',
            ['La soluzione contiene 0,009 g per mL.', f'{numero_it(massa)} : 0,009.', f'{numero_it(volume)} mL.'],
            forma(i),
        )

    # 8. molarità del cloruro di sodio
    for i, percentuale in enumerate(b.campione([0.9, 0.45, 2, 3, 5, 0.5, 1.5, 7], 8)):
        molarita = round(percentuale * 10 / 58.5, 3)
        arg.quantita(
            f'Una soluzione di NaCl al {numero_it(percentuale)}% (m/v) contiene {numero_it(percentuale * 10)} g di sale per litro. Qual è la sua molarità? (M = 58,5 g/mol)',
            molarita, 'mol/L',
            [round(molarita * 2, 3), round(molarita / 2, 3), round(percentuale, 3), round(percentuale * 10 / 100, 3)],
            f'Si divide la concentrazione in g/L per la massa molare: {numero_it(percentuale * 10)} : 58,5 = {numero_it(molarita)} mol/L.',
            ['Prima si passa da % (m/v) a g/L moltiplicando per 10.', f'{numero_it(percentuale * 10)} : 58,5.', f'M = {numero_it(molarita)} mol/L.'],
            forma(i),
        )

    # 9. densità di una sospensione cellulare
    for i, (microlitri, cellule) in enumerate(b.campione([(10, 500), (1, 200), (5, 1000), (20, 400),
                                                           (100, 5000), (2, 300), (50, 2500), (10, 2000),
                                                           (25, 750), (4, 800)], 10)):
        densita = round(cellule * 1000 / microlitri, 0)
        arg.quantita(
            f'In {numero_it(microlitri)} µL di sospensione ci sono {numero_it(cellule)} cellule. Quante cellule ci sono in 1 mL?',
            densita, 'cellule/mL',
            [round(densita / 2, 0), round(densita * 2, 0), cellule, round(cellule * 100 / microlitri, 0)],
            f'1 mL vale 1000 µL: {numero_it(cellule)} · 1000 : {numero_it(microlitri)} = {numero_it(densita)} cellule/mL.',
            ['1 mL = 1000 µL.', f'{numero_it(cellule)} : {numero_it(microlitri)} · 1000.', f'{numero_it(densita)} cellule/mL.'],
            forma(i),
        )

    # 10. diluizione di una soluzione
    for i, (m1, v1, v2) in enumerate(b.campione([(1, 10, 100), (2, 5, 50), (0.5, 20, 40), (1, 1, 10),
                                                  (4, 5, 20), (3, 10, 30), (0.2, 50, 100), (2, 10, 40),
                                                  (1.5, 20, 60), (0.4, 25, 100)], 10)):
        m2 = round(m1 * v1 / v2, 3)
        arg.quantita(
            f'Si diluiscono {numero_it(v1)} mL di una soluzione {numero_it(m1)} M fino a {numero_it(v2)} mL. Qual è la concentrazione finale?',
            m2, 'mol/L',
            [round(m2 * 2, 3), round(m2 / 2, 3), m1, round(m1 * v2 / v1, 3)],
            f'Le moli non cambiano: M₁V₁ = M₂V₂, quindi M₂ = {numero_it(m1)} · {numero_it(v1)} : {numero_it(v2)} = {numero_it(m2)} mol/L.',
            ['Nella diluizione le moli restano uguali.', f'M₂ = {numero_it(round(m1 * v1, 3))} : {numero_it(v2)}.', f'M₂ = {numero_it(m2)} mol/L.'],
            forma(i),
        )

    # 11. volume da prelevare
    for i, (massa, concentrazione) in enumerate(b.campione([(4.5, 9), (9, 9), (2, 20), (6, 30),
                                                             (8, 20), (5, 40), (1, 50), (18, 30)], 8)):
        volume = round(massa / concentrazione * 1000, 0)
        arg.quantita(
            f'Quanti mL di una soluzione con {numero_it(concentrazione)} g/L contengono {numero_it(massa)} g di soluto?',
            volume, 'mL',
            [round(volume / 2, 0), round(volume * 2, 0), round(massa * 100, 0), round(massa / concentrazione, 2)],
            f'Si divide la massa per la concentrazione, poi si passa ai mL: {numero_it(massa)} : {numero_it(concentrazione)} = {numero_it(round(massa / concentrazione, 3))} L = {numero_it(volume)} mL.',
            ['Il volume in litri è massa / concentrazione.', f'{numero_it(massa)} : {numero_it(concentrazione)} = {numero_it(round(massa / concentrazione, 3))} L.', f'Cioè {numero_it(volume)} mL.'],
            forma(i),
        )

    # 12. struttura della membrana
    struttura = [
        ('La membrana cellulare è un doppio strato di:', 'Fosfolipidi con proteine inserite',
         ['Cellulosa e lignina', 'Proteine e DNA', 'Amido e glicogeno'],
         'È il modello del mosaico fluido: lipidi apolari all\'interno, teste idrofile verso l\'acqua.'),
        ('Le teste dei fosfolipidi sono:', 'Idrofile, rivolte verso l\'esterno', ['Idrofobe, rivolte all\'esterno', 'Cariche negativamente sempre', 'Fatte di proteine'],
         'Le code idrofobe si trovano all\'interno del doppio strato.'),
        ('Che cosa rende la membrana selettivamente permeabile?', 'Il doppio strato lipidico e le proteine di trasporto',
         ['La parete cellulare', 'Il nucleo', 'I ribosomi'],
         'Alcune sostanze passano liberamente, altre solo con proteine specifiche.'),
        ('Il colesterolo nella membrana animale:', 'Regola la fluidità', ['Trasporta ioni', 'Forma canali', 'Produce ATP'],
         'Mantiene la membrana stabile alle diverse temperature.'),
        ('Le glicoproteine di membrana servono a:', 'Riconoscere altre cellule e sostanze', ['Trasportare ossigeno', 'Sintetizzare proteine', 'Dividere il DNA'],
         'Sono importanti nei gruppi sanguigni e nella risposta immunitaria.'),
        ('Le proteine integrali di membrana:', 'Attraversano il doppio strato lipidico', ['Stanno solo all\'esterno', 'Sono libere nel citoplasma', 'Sono carboidrati'],
         'Possono formare canali o funzionare da recettori.'),
        ('La membrana è definita fluida perché:', 'Le molecole lipidiche si muovono lateralmente', ['È liquida come l\'acqua', 'Non contiene proteine', 'Cambia forma ogni minuto'],
         'La fluidità permette il movimento delle proteine e la fusione di vescicole.'),
        ('A basse temperature la membrana:', 'Diventa meno fluida', ['Diventa più fluida', 'Si dissolve', 'Perde le proteine'],
         'Gli acidi grassi insaturi aiutano a mantenerla fluida al freddo.'),
        ('Quale sostanza attraversa più facilmente il doppio strato?', 'L\'ossigeno', ['Il glucosio', 'Un nucleotide', 'Uno ione Na⁺'],
         'Le molecole piccole e apolari diffondono liberamente.'),
        ('La parete cellulare rispetto alla membrana:', 'È più rigida e sta all\'esterno', ['È interna alla membrana', 'È fatta di lipidi', 'Non esiste nelle piante'],
         'Dà sostegno e protezione, ma non controlla selettivamente gli scambi.'),
        ('I canali ionici sono:', 'Proteine che lasciano passare ioni specifici', ['Lipidi di riserva', 'Zuccheri di membrana', 'Enzimi digestivi'],
         'La loro apertura può essere regolata da ligandi o dal voltaggio.'),
        ('Che cosa succede a una cellula animale in acqua distillata?', 'Assorbe acqua e può scoppiare',
         ['Perde acqua e si raggrinzisce', 'Resta identica', 'Si dissolve'],
         'L\'acqua entra per osmosi perché la soluzione interna è più concentrata.'),
    ]
    for domanda, giusta, sbagliate, spiegazione in struttura:
        arg.scelta(
            domanda,
            [giusta] + sbagliate,
            giusta,
            spiegazione,
            ['Doppio strato di fosfolipidi con proteine.', 'Teste idrofile fuori, code idrofobe dentro.', 'Piccolo e apolare passa facilmente.'],
        )

    # 13. diffusione e osmosi
    osmosi = [
        ('L\'osmosi è:', 'Il passaggio di acqua attraverso una membrana semipermeabile', ['Il passaggio di soluto', 'Un trasporto attivo', 'La fusione di due cellule'],
         'L\'acqua si sposta verso la soluzione più concentrata di soluti.'),
        ('Una soluzione ipertonica rispetto alla cellula:', 'Ha più soluti della cellula', ['Ha meno soluti', 'Ha la stessa concentrazione', 'Non contiene acqua'],
         'La cellula perde acqua e si raggrinzisce.'),
        ('Una soluzione ipotonica rispetto alla cellula:', 'Ha meno soluti della cellula', ['Ha più soluti', 'È sempre isotonica', 'Non contiene acqua'],
         'L\'acqua entra nella cellula, che può gonfiarsi.'),
        ('Una soluzione isotonica:', 'Ha la stessa concentrazione di soluti della cellula', ['Ha più soluti', 'Ha meno soluti', 'Non ha soluti'],
         'Non c\'è movimento netto di acqua: è il caso della soluzione fisiologica.'),
        ('La diffusione semplice avviene:', 'Da dove la sostanza è più concentrata verso dove lo è meno',
         ['Contro il gradiente con ATP', 'Solo con proteine', 'Solo nei solidi'],
         'È un movimento passivo che tende all\'equilibrio.'),
        ('La diffusione è più rapida quando:', 'Il gradiente di concentrazione è maggiore', ['Il gradiente è nullo', 'La membrana è più spessa', 'La temperatura è più bassa'],
         'Più grande è la differenza, più veloce è il flusso netto.'),
        ('Aumentando la temperatura, la diffusione:', 'Accelera', ['Rallenta', 'Si ferma', 'Si inverte'],
         'Le molecole si muovono più velocemente.'),
        ('L\'osmosi si arresta quando:', 'Le due soluzioni raggiungono la stessa concentrazione', ['La cellula muore', 'Tutta l\'acqua è uscita', 'Il soluto si è cristallizzato'],
         'Si raggiunge l\'equilibrio osmotico.'),
        ('Una cellula vegetale in soluzione ipertonica:', 'Perde acqua e la membrana si stacca dalla parete (plasmolisi)',
         ['Scoppia', 'Resta turgida', 'Assorbe soluti attivamente'],
         'La parete resta rigida mentre il protoplasto si ritira.'),
        ('In una cellula vegetale in acqua pura:', 'Entra acqua e la cellula diventa turgida', ['Esce acqua', 'Non cambia nulla', 'La parete si dissolve'],
         'La parete impedisce lo scoppio e mantiene il turgore.'),
        ('Il movimento dell\'acqua dipende da:', 'Dalla concentrazione dei soluti', ['Dal colore della soluzione', 'Dalla massa delle proteine', 'Dal pH soltanto'],
         'L\'acqua si muove verso la zona con più soluti disciolti.'),
        ('Perché i globuli rossi in acqua distillata scoppiano?', 'L\'acqua entra per osmosi e la membrana non regge',
         ['L\'acqua esce per osmosi', 'Il sale entra nei globuli', 'La membrana si scioglie nei lipidi'],
         'Sono in soluzione ipotonica rispetto al loro interno.'),
        ('Una verdura appassita messa in acqua:', 'Diventa più turgida per osmosi', ['Perde altra acqua', 'Cambia colore per sempre', 'Non assorbe acqua'],
         'Le cellule assorbono acqua e la parete torna in tensione.'),
        ('La pressione osmotica aumenta:', 'Con la concentrazione dei soluti', ['Con il volume del solvente', 'Con il pH', 'Con la temperatura soltanto'],
         'Più soluti ci sono, maggiore è la pressione necessaria a fermare l\'acqua.'),
    ]
    for domanda, giusta, sbagliate, spiegazione in osmosi:
        arg.scelta(
            domanda,
            [giusta] + sbagliate,
            giusta,
            spiegazione,
            ['L\'acqua va verso la soluzione più concentrata.', 'Ipertonica: più soluti; ipotonica: meno.', 'Il gradiente guida la diffusione.'],
        )

    # 14. trasporto passivo e attivo
    trasporto = [
        ('Il trasporto attivo si distingue da quello passivo perché:', 'Consuma ATP', ['Non usa proteine', 'Va sempre verso l\'equilibrio', 'Avviene solo nei gas'],
         'Permette di spostare sostanze contro il gradiente di concentrazione.'),
        ('La diffusione facilitata usa:', 'Proteine di trasporto senza consumare ATP', ['ATP', 'Vescicole', 'La parete cellulare'],
         'È passiva ma mediata da proteine specifiche.'),
        ('La pompa sodio-potassio sposta:', '3 Na⁺ fuori e 2 K⁺ dentro per ogni ATP', ['2 Na⁺ fuori e 3 K⁺ dentro', 'Na⁺ e K⁺ nella stessa direzione', 'Solo acqua'],
         'Mantiene il gradiente elettrico della membrana.'),
        ('Quale meccanismo permette a una cellula di accumulare una sostanza già abbondante all\'interno?',
         'Il trasporto attivo', ['La diffusione semplice', 'L\'osmosi', 'La filtrazione'],
         'Solo consumando energia si va contro il gradiente.'),
        ('Il trasporto mediato da proteine si satura perché:', 'Il numero di proteine è limitato', ['L\'ATP finisce subito', 'La membrana si chiude', 'Il soluto evapora'],
         'Oltre una certa concentrazione tutte le proteine sono occupate.'),
        ('La proteina carrier cambia forma:', 'Per trasferire la sostanza dall\'altra parte', ['Per consumare il soluto', 'Per diventare un lipide', 'Per dividere il DNA'],
         'L\'alternanza di conformazioni permette il passaggio.'),
        ('Quale ione è più concentrato fuori dalla cellula?', 'Il sodio', ['Il potassio', 'Il calcio', 'Il magnesio'],
         'Il potassio invece è più concentrato all\'interno.'),
        ('Il trasporto attivo primario usa direttamente:', 'L\'ATP', ['Il gradiente di un altro ione soltanto', 'La luce', 'Il pH'],
         'Il trasporto secondario sfrutta invece un gradiente già creato.'),
        ('Un simporto:', 'Trasporta due sostanze nella stessa direzione', ['Due sostanze in direzioni opposte', 'Solo acqua', 'Solo ioni negativi'],
         'Un antiporto le muove in direzioni opposte.'),
        ('La diffusione semplice dipende da:', 'Area, gradiente e permeabilità della membrana', ['Numero di mitocondri', 'Quantità di DNA', 'Numero di ribosomi'],
         'La legge di Fick riassume questi fattori.'),
        ('Perché le cellule devono mantenere un gradiente ionico?', 'Per generare potenziali di membrana e trasportare sostanze',
         ['Per colorare il citoplasma', 'Per aumentare il volume', 'Per fermare l\'osmosi'],
         'Il gradiente serve a nervi, muscoli e trasporto secondario.'),
        ('L\'aquaporina è:', 'Una proteina canale per l\'acqua', ['Una pompa per il sodio', 'Un enzima digestivo', 'Un lipide'],
         'Accelera enormemente il passaggio dell\'acqua.'),
    ]
    for domanda, giusta, sbagliate, spiegazione in trasporto:
        arg.scelta(
            domanda,
            [giusta] + sbagliate,
            giusta,
            spiegazione,
            ['Attivo: consuma ATP; passivo: no.', 'La pompa Na/K è 3 fuori, 2 dentro.', 'Il trasporto mediato si satura.'],
        )

    # 15. endocitosi ed esocitosi
    vescicole = [
        ('L\'endocitosi è:', 'L\'ingresso di materiale in vescicole', ['L\'uscita di materiale', 'La divisione cellulare', 'La sintesi di ATP'],
         'La membrana si invagina e forma una vescicola che entra nella cellula.'),
        ('L\'esocitosi serve a:', 'Espellere sostanze fuori dalla cellula', ['Ingerire liquido', 'Dividere il DNA', 'Assorbire luce'],
         'Le vescicole si fondono con la membrana e rilasciano il contenuto.'),
        ('La fagocitosi è:', 'L\'ingresso di particelle solide', ['L\'ingresso di liquidi', 'L\'uscita di proteine', 'La digestione di lipidi'],
         'Per esempio i globuli bianchi che inglobano batteri.'),
        ('La pinocitosi è:', 'L\'ingresso di liquidi e soluti', ['L\'ingresso di solidi', 'L\'uscita di acqua', 'La produzione di ATP'],
         'La membrana forma piccole invaginazioni con il liquido circostante.'),
        ('Nell\'endocitosi mediata da recettori:', 'Il materiale si lega a recettori specifici prima di entrare',
         ['Entra qualunque sostanza', 'Serve ATP per uscire', 'La membrana si dissolve'],
         'Per esempio l\'ingresso del colesterolo LDL nelle cellule.'),
        ('Il rivestimento di clatrina serve a:', 'Formare e chiudere la vescicola', ['Trasportare ossigeno', 'Sintetizzare proteine', 'Colorare la cellula'],
         'La clatrina dà forma alla fossetta che diventa vescicola.'),
        ('Le vescicole dopo l\'esocitosi:', 'Diventano parte della membrana o vengono riutilizzate', ['Scompaiono per sempre', 'Tornano nel nucleo', 'Diventano mitocondri'],
         'Il traffico di membrane è continuo nelle cellule.'),
        ('I fagociti del sistema immunitario usano:', 'La fagocitosi per eliminare i patogeni', ['La fotosintesi', 'L\'osmosi soltanto', 'La mitosi'],
         'Inglobano i microbi e li digeriscono con i lisosomi.'),
        ('L\'endocitosi richiede energia perché:', 'La membrana deve deformarsi e le vescicole muoversi', ['Il materiale è troppo pesante', 'Il DNA si apre', 'I ribosomi si spostano'],
         'Il processo consuma ATP.'),
        ('L\'esocitosi è importante nelle cellule nervose perché:', 'Rilascia i neurotrasmettitori nella sinapsi', ['Produce mielina', 'Divide il nucleo', 'Assorbe glucosio'],
         'Le vescicole sinaptiche si fondono con la membrana presinaptica.'),
    ]
    for domanda, giusta, sbagliate, spiegazione in vescicole:
        arg.scelta(
            domanda,
            [giusta] + sbagliate,
            giusta,
            spiegazione,
            ['Endocitosi: dentro; esocitosi: fuori.', 'Fagocitosi: solidi; pinocitosi: liquidi.', 'Le vescicole consumano ATP.'],
        )

    # 16. recettori e segnali
    segnali = [
        ('Un recettore di membrana serve a:', 'Riconoscere un segnale e trasmetterlo all\'interno',
         ['Produrre ATP', 'Conservare il DNA', 'Formare la parete'],
         'Il legame con il ligando cambia la forma del recettore e avvia la risposta.'),
        ('Un ormone è:', 'Una molecola segnale prodotta da una ghiandola', ['Un enzima digestivo', 'Un lipide di riserva', 'Un acido nucleico'],
         'Viaggia nel sangue fino alle cellule bersaglio.'),
        ('Un ligando è:', 'La molecola che si lega al recettore', ['La cellula bersaglio', 'Il DNA del recettore', 'Il solvente'],
         'Il legame è specifico, come chiave e serratura.'),
        ('I recettori accoppiati a proteine G:', 'Attivano una catena di segnali intracellulari', ['Sono canali per l\'acqua', 'Trasportano ossigeno', 'Digestione dei lipidi'],
         'Sono una grande famiglia di recettori di membrana.'),
        ('La trasduzione del segnale è:', 'La conversione del segnale esterno in risposta interna',
         ['La distruzione del segnale', 'La duplicazione del DNA', 'Il trasporto di membrana'],
         'Comprende chinasi e secondi messaggeri.'),
        ('Il cAMP è:', 'Un secondo messaggero', ['Un ormone steroideo', 'Un enzima digestivo', 'Un lipide strutturale'],
         'Amplifica il segnale dentro la cellula.'),
        ('Gli ormoni steroidei possono entrare nella cellula perché:', 'Sono lipofili', ['Sono grandi e carichi', 'Sono proteine', 'Sono zuccheri'],
         'Si legano a recettori interni, spesso direttamente sul DNA.'),
        ('Una cellula risponde a un ormone solo se:', 'Ha il recettore specifico', ['È abbastanza grande', 'Ha molti mitocondri', 'È in mitosi'],
         'Senza recettore il segnale non viene letto.'),
        ('La specificità del segnale dipende da:', 'Recettore e vie di trasduzione', ['Dalla massa della molecola', 'Dal pH del sangue', 'Dalla forma della cellula'],
         'Lo stesso segnale può produrre risposte diverse in cellule diverse.'),
        ('Dopo la risposta, il segnale viene:', 'Spento, per esempio degradando il ligando', ['Ripetuto per sempre', 'Trasformato in DNA', 'Espulso come proteina'],
         'La cellula deve poter tornare allo stato di riposo.'),
    ]
    for domanda, giusta, sbagliate, spiegazione in segnali:
        arg.scelta(
            domanda,
            [giusta] + sbagliate,
            giusta,
            spiegazione,
            ['Recettore + ligando avviano la risposta.', 'La specificità dipende dal recettore.', 'La segnalazione deve poter essere spenta.'],
        )

    # 17. giunzioni e adesione
    giunzioni = [
        ('Le giunzioni occludenti servono a:', 'Sigillare lo spazio fra le cellule', ['Trasportare ioni', 'Dividere il DNA', 'Formare ATP'],
         'Impediscono il passaggio di sostanze fra le cellule di un epitelio.'),
        ('I desmosomi:', 'Ancorano le cellule fra loro', ['Formano canali citoplasmatici', 'Producono energia', 'Sintetizzano proteine'],
         'Danno resistenza meccanica a pelle e muscoli.'),
        ('Le giunzioni comunicanti (gap):', 'Permettono il passaggio di ioni e piccole molecole', ['Bloccano ogni scambio', 'Ancorano il citoscheletro', 'Formano la parete'],
         'Collegano i citoplasmi e sincronizzano le cellule, come nel muscolo cardiaco.'),
        ('La matrice extracellulare è:', 'Una rete di proteine e zuccheri fuori dalla cellula', ['Il citoplasma', 'Il nucleo', 'La membrana interna dei mitocondri'],
         'Dà sostegno ai tessuti e trasmette segnali.'),
        ('Il collagene è:', 'La proteina strutturale più abbondante della matrice', ['Un carboidrato di riserva', 'Un acido nucleico', 'Un enzima'],
         'Dà resistenza alla trazione a pelle, tendini e ossa.'),
        ('Le integrine collegano:', 'La matrice extracellulare al citoscheletro', ['Due nuclei', 'I ribosomi al DNA', 'Due membrane nucleari'],
         'Trasmettono forze e segnali dentro la cellula.'),
        ('Un tessuto epiteliale ha bisogno di giunzioni strette perché:', 'Deve separare due ambienti', ['Deve produrre ATP', 'Deve dividersi spesso', 'Deve accumulare grasso'],
         'Per esempio l\'intestino separa il contenuto dal sangue.'),
        ('Le cellule tumorali metastatiche:', 'Perdono adesione e migrano', ['Aumentano le giunzioni occludenti', 'Non si dividono', 'Diventano più grandi'],
         'La riduzione delle molecole di adesione permette l\'invasione dei tessuti.'),
    ]
    for domanda, giusta, sbagliate, spiegazione in giunzioni:
        arg.scelta(
            domanda,
            [giusta] + sbagliate,
            giusta,
            spiegazione,
            ['Occludenti: sigillano; desmosomi: ancorano; gap: comunicano.', 'La matrice dà sostegno e segnali.', 'L\'adesione è importante anche nei tumori.'],
        )


    # 18. proteine di membrana
    for i, (densita, area) in enumerate(b.campione([(100, 4), (200, 3), (500, 2), (50, 8), (1000, 5),
                                                     (250, 4), (100, 10), (400, 2), (150, 6), (80, 5),
                                                     (600, 3), (20, 50)], 12)):
        proteine = densita * area
        arg.quantita(
            f'Una membrana contiene {numero_it(densita)} proteine per µm². Quante proteine ci sono su {numero_it(area)} µm²?',
            proteine, 'proteine',
            [round(proteine / 2, 0), proteine * 2, densita, area],
            f'Si moltiplica la densità per la superficie: {numero_it(densita)} · {numero_it(area)} = {numero_it(proteine)} proteine.',
            ['Proteine totali = densità · superficie.', f'{numero_it(densita)} · {numero_it(area)}.', f'{numero_it(proteine)} proteine.'],
            forma(i),
        )

    # 19. membrane e ambienti estremi
    estremi = [
        ('Gli organismi termofili vivono:', 'A temperature molto alte', ['A temperature molto basse', 'In acqua dolce soltanto', 'Nel suolo ghiacciato'],
         'Le loro membrane hanno lipidi più stabili al calore.'),
        ('Gli organismi alofili vivono:', 'In ambienti molto salati', ['In acqua dolce', 'Nel ghiaccio', 'Nel deserto secco'],
         'Devono bilanciare la pressione osmotica.'),
        ('Gli organismi acidofili prosperano:', 'A pH molto basso', ['A pH neutro', 'A pH molto alto', 'Solo in acqua di mare'],
         'Le loro proteine sono stabili in ambiente acido.'),
        ('I batteri del ghiaccio hanno membrane con:', 'Più acidi grassi insaturi', ['Più acidi grassi saturi', 'Nessun lipide', 'Più colesterolo'],
         'Gli acidi grassi insaturi mantengono la fluidità al freddo.'),
        ('La fluidità della membrana a temperature alte:', 'Aumenta', ['Diminuisce', 'Resta uguale', 'Si annulla'],
         'I lipidi si muovono più rapidamente.'),
        ('Gli archei hanno membrane con:', 'Legami e lipidi particolari', ['Solo fosfolipidi uguali agli eucarioti', 'Cellulosa', 'Chitina'],
         'I legami eteri rendono la membrana più stabile.'),
        ('Per adattarsi al freddo, le membrane:', 'Aumentano gli acidi grassi insaturi', ['Aumentano i saturi', 'Perdono le proteine', 'Diventano rigide'],
         'La membrana resta fluida anche a basse temperature.'),
        ('L\'osmosi in ambiente ipertonico comporta:', 'Perdita di acqua dalla cellula', ['Ingresso di acqua', 'Nessun movimento', 'Ingresso di soluti'],
         'La cellula si raggrinzisce.'),
        ('Gli organismi marini devono:', 'Regolare l\'equilibrio di acqua e sali', ['Evitare l\'ossigeno', 'Non bere', 'Perdere continuamente sali'],
         'Usano osmoregolazione attiva.'),
        ('La membrana plasmatica può cambiare composizione:', 'In risposta all\'ambiente', ['Mai', 'Solo alla nascita', 'Solo dopo la morte'],
         'È un adattamento dinamico.'),
        ('I pesci d\'acqua dolce tendono a:', 'Assorbire acqua per osmosi', ['Perdere acqua', 'Non scambiare acqua', 'Assorbire sale passivamente'],
         'Il loro interno è più concentrato dell\'acqua del fiume.'),
        ('Le piante di ambienti salini usano:', 'Trasporto attivo per eliminare il sale', ['L\'osmosi passiva', 'Nessun meccanismo', 'La fotosintesi soltanto'],
         'Limitano l\'accumulo di ioni tossici.'),
    ]
    for domanda, giusta, sbagliate, spiegazione in estremi:
        arg.scelta(
            domanda,
            [giusta] + sbagliate,
            giusta,
            spiegazione,
            ['Termofili: caldo; alofili: sale; acidofili: pH basso.', 'Al freddo servono più acidi grassi insaturi.', 'Osmosi: acqua verso la soluzione più concentrata.'],
        )

    return arg
