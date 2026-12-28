"""Animali: circa 190 esercizi (13 a scelta + 7 a completamento per generatore)."""

from comune import numero_it


def aggiungi(b):
    arg = b.argomento(
        'animali',
        'Gli animali',
        'Triennio',
        'Classificazione, vertebrati e invertebrati, apparati, riproduzione, adattamenti e comportamento.',
    )

    def forma(i):
        return 'completamento' if i % 3 == 0 else 'scelta'

    # 1. consumo di ossigeno per chilogrammo
    animali_consumi = [
        ("topo", 0.02, 4, "elefante", 3000, 6000),
        ("colibrì", 0.004, 2, "struzzo", 100, 300),
        ("pipistrello", 0.01, 3, "cavallo", 500, 1500),
        ("rondine", 0.02, 5, "gabbiano", 1, 50),
        ("coniglio", 2, 60, "mucca", 600, 2400),
        ("ratto", 0.3, 15, "cane", 20, 200),
        ("passero", 0.03, 7, "aquila", 5, 100),
        ("criceto", 0.1, 8, "pecora", 80, 400),
        ("lucertola", 0.05, 2, "coccodrillo", 200, 400),
        ("coniglio nano", 2, 40, "coniglio grande", 8, 160),
    ]
    articoli = {
        "struzzo": ("lo ", "uno "), "aquila": ("l’", "un’"), "rondine": ("la ", "una "), "mucca": ("la ", "una "),
        "pecora": ("la ", "una "), "lucertola": ("la ", "una "), "elefante": ("l’", "un "),
    }
    for i, (nome1, massa1, o1, nome2, massa2, o2) in enumerate(b.campione(animali_consumi, 10)):
        specifico1 = round(o1 / massa1, 1)
        specifico2 = round(o2 / massa2, 1)
        il1, un1 = articoli.get(nome1, ("il ", "un "))
        il2, un2 = articoli.get(nome2, ("il ", "un "))
        opzione1 = f"{il1.capitalize()}{nome1}"
        opzione2 = f"{il2.capitalize()}{nome2}"
        if specifico1 > specifico2:
            giusta = opzione1
            spiegazione = f"Dividendo il consumo per la massa si ottengono {numero_it(specifico1)} mL/kg al minuto per {il1}{nome1} e {numero_it(specifico2)} per {il2}{nome2}: gli animali piccoli consumano più ossigeno per chilogrammo."
        elif specifico2 > specifico1:
            giusta = opzione2
            spiegazione = f"Dividendo il consumo per la massa si ottengono {numero_it(specifico2)} mL/kg al minuto per {il2}{nome2} e {numero_it(specifico1)} per {il1}{nome1}."
        else:
            giusta = "I due animali hanno lo stesso consumo per chilogrammo"
            spiegazione = f"Entrambi consumano {numero_it(specifico1)} mL/kg al minuto: cresce il consumo totale con la massa, non il consumo specifico."
        arg.scelta(
            f"{un1.capitalize()}{nome1} di {numero_it(massa1)} kg consuma {numero_it(o1)} mL di ossigeno al minuto; {un2}{nome2} di {numero_it(massa2)} kg ne consuma {numero_it(o2)}. Quale dei due ha il consumo di ossigeno per chilogrammo più alto?",
            [opzione1, opzione2, "I due animali hanno lo stesso consumo per chilogrammo", "Non si può stabilire senza conoscere l'età"],
            giusta,
            spiegazione,
            ["Il consumo specifico è il consumo diviso per la massa.", f"{numero_it(o1)} : {numero_it(massa1)} e {numero_it(o2)} : {numero_it(massa2)}.", "Gli animali piccoli hanno un metabolismo per chilogrammo più alto."],
        )

        # 2. ventilazione al minuto a riposo e sotto sforzo
    for i, (f1, v1, f2, v2) in enumerate(b.campione([(12, 500, 36, 1500), (15, 500, 45, 2000), (20, 400, 40, 1200),
                                                      (10, 600, 50, 1800), (12, 600, 48, 1500), (20, 500, 50, 2500),
                                                      (14, 700, 42, 2100), (12, 500, 60, 3000)], 8)):
        riposo = f1 * v1
        sforzo = f2 * v2
        volte = round(sforzo / riposo, 1)
        arg.quantita(
            f"A riposo un mammifero compie {numero_it(f1)} atti respiratori al minuto con un volume corrente di {numero_it(v1)} mL; sotto sforzo compie {numero_it(f2)} atti al minuto con {numero_it(v2)} mL. Quante volte aumenta la ventilazione al minuto?",
            volte, "volte",
            [round(f2 / f1, 1), round(v2 / v1, 1), round(volte / 2, 1), round(volte * 2, 1)],
            f"La ventilazione è frequenza · volume corrente: {numero_it(f1)} · {numero_it(v1)} = {numero_it(riposo)} mL/min a riposo e {numero_it(f2)} · {numero_it(v2)} = {numero_it(sforzo)} mL/min sotto sforzo, cioè {numero_it(volte)} volte tanto.",
            ["Si calcola la ventilazione nei due casi.", f"{numero_it(riposo)} mL/min a riposo, {numero_it(sforzo)} mL/min sotto sforzo.", f"{numero_it(sforzo)} : {numero_it(riposo)} = {numero_it(volte)} volte."],
            forma(i),
        )
# 3. ossigeno consumato
    for i, (consumo, minuti) in enumerate(b.campione([(5, 10), (10, 5), (8, 15), (12, 10), (6, 20),
                                                       (20, 3), (4, 30), (15, 8), (9, 12), (7, 25)], 10)):
        totale = consumo * minuti
        arg.quantita(
            f'Un animale consuma {numero_it(consumo)} mL di ossigeno al minuto. Quanto ossigeno consuma in {numero_it(minuti)} minuti?',
            totale, 'mL',
            [round(totale / 2, 0), totale * 2, consumo, minuti],
            f'Si moltiplica il consumo per il tempo: {numero_it(consumo)} · {numero_it(minuti)} = {numero_it(totale)} mL.',
            ['Quantità = consumo · tempo.', f'{numero_it(consumo)} · {numero_it(minuti)}.', f'{numero_it(totale)} mL.'],
            forma(i),
        )

    # 4. velocità di un animale
    for i, (metri, secondi) in enumerate(b.campione([(100, 10), (200, 20), (50, 5), (300, 15),
                                                      (400, 20), (60, 4), (150, 30), (80, 8),
                                                      (240, 12), (90, 6)], 10)):
        kmh = round(metri / 1000 / (secondi / 3600), 1)
        arg.quantita(
            f'Un animale percorre {numero_it(metri)} m in {numero_it(secondi)} secondi. Qual è la sua velocità in km/h?',
            kmh, 'km/h',
            [round(metri / secondi, 1), round(kmh / 2, 1), round(kmh * 2, 1), round(metri / secondi / 10, 2)],
            f'{numero_it(metri)} m in {numero_it(secondi)} s sono {numero_it(round(metri / secondi, 1))} m/s, cioè {numero_it(kmh)} km/h.',
            ['Prima si trova la velocità in m/s.', f'{numero_it(metri)} : {numero_it(secondi)} = {numero_it(round(metri / secondi, 1))} m/s.', 'Moltiplicando per 3,6 si ottengono i km/h.'],
            forma(i),
        )

    # 5. densità di popolazione
    for i, (individui, ettari) in enumerate(b.campione([(100, 10), (250, 5), (600, 20), (40, 4), (90, 3),
                                                         (1000, 50), (75, 5), (120, 8), (200, 25), (300, 15)], 10)):
        densita = round(individui / ettari, 1)
        arg.quantita(
            f'In un\'area di {numero_it(ettari)} ettari vivono {numero_it(individui)} individui di una specie. Qual è la densità per ettaro?',
            densita, 'individui/ha',
            [round(densita * 2, 1), round(densita / 2, 1), individui, ettari],
            f'La densità è {numero_it(individui)} : {numero_it(ettari)} = {numero_it(densita)} individui per ettaro.',
            ['Densità = individui / area.', f'{numero_it(individui)} : {numero_it(ettari)}.', f'{numero_it(densita)} individui/ha.'],
            forma(i),
        )

    # 6. fabbisogno giornaliero di ossigeno
    for i, (specifico, massa) in enumerate(b.campione([(10, 2), (20, 0.5), (5, 10), (15, 1), (8, 4),
                                                       (25, 0.2), (12, 3), (6, 20), (30, 0.1), (9, 5)], 10)):
        litri = round(specifico * massa * 1440 / 1000, 1)
        arg.quantita(
            f"Un mammifero consuma {numero_it(specifico)} mL di ossigeno per kg al minuto. Quanto ossigeno consuma in un giorno un esemplare di {numero_it(massa)} kg?",
            litri, "L",
            [round(specifico * massa / 1000, 3), round(specifico * 1440 / 1000, 1), round(specifico * massa * 1440, 1), round(litri * 2, 1)],
            f"In un giorno ci sono 1440 minuti: {numero_it(specifico)} · {numero_it(massa)} · 1440 = {numero_it(round(specifico * massa * 1440, 0))} mL, cioè {numero_it(litri)} L.",
            ["Un giorno ha 24 · 60 = 1440 minuti.", f"Consumo al minuto: {numero_it(specifico)} · {numero_it(massa)} = {numero_it(round(specifico * massa, 1))} mL.", f"In 1440 minuti: {numero_it(litri)} L."],
            forma(i),
        )

    # 7. prede necessarie ai predatori
    for i, (prede, per_predatore) in enumerate(b.campione([(500, 25), (800, 40), (300, 15), (1000, 50),
                                                            (600, 20), (240, 12), (450, 30), (720, 18),
                                                            (900, 45), (360, 24)], 10)):
        predatori = round(prede / per_predatore, 1)
        arg.quantita(
            f'In un ecosistema vivono {numero_it(prede)} prede e ogni predatore ne consuma {numero_it(per_predatore)} in un anno. Quanti predatori può sostenere l\'ecosistema in un anno?',
            predatori, 'predatori',
            [round(predatori * 2, 1), round(predatori / 2, 1), prede, per_predatore],
            f'Si divide il numero di prede per il consumo di ciascun predatore: {numero_it(prede)} : {numero_it(per_predatore)} = {numero_it(predatori)}.',
            ['Bisogna ripartire le prede fra i predatori.', f'{numero_it(prede)} : {numero_it(per_predatore)}.', f'{numero_it(predatori)} predatori.'],
            forma(i),
        )

    # 8. massa e lunghezza negli animali isomorfi
    for i, volte in enumerate(b.campione([1.5, 2, 2.5, 3, 4, 5, 6, 8, 10, 12], 10)):
        massa = round(volte ** 3, 2)
        arg.quantita(
            f"Due animali hanno la stessa forma; uno è {numero_it(volte)} volte più lungo dell'altro. Quante volte è maggiore la sua massa? (la massa cresce come il cubo della lunghezza)",
            massa, "volte",
            [volte, round(volte ** 2, 2), round(massa * 2, 2), round(massa / 2, 2)],
            f"La massa cresce con il cubo delle dimensioni lineari: {numero_it(volte)}³ = {numero_it(massa)} volte.",
            ["Le lunghezze crescono in proporzione.", "Le superfici vanno con il quadrato, i volumi con il cubo.", f"{numero_it(volte)}³ = {numero_it(massa)} volte."],
            forma(i),
        )

    # 9. numero di branchi
    for i, (totale, per_branco) in enumerate(b.campione([(120, 15), (300, 25), (84, 12), (200, 20),
                                                           (450, 30), (96, 8), (150, 10), (240, 16),
                                                           (360, 24), (500, 50)], 10)):
        branchi = round(totale / per_branco, 1)
        arg.quantita(
            f'Un branco è formato da {numero_it(per_branco)} individui. Quanti branchi si formano con {numero_it(totale)} individui?',
            branchi, 'branchi',
            [round(branchi * 2, 1), round(branchi / 2, 1), totale, per_branco],
            f'{numero_it(totale)} : {numero_it(per_branco)} = {numero_it(branchi)} branchi.',
            ['Si divide il totale per la dimensione del branco.', f'{numero_it(totale)} : {numero_it(per_branco)}.', f'{numero_it(branchi)} branchi.'],
            forma(i),
        )

    # 10. crescita percentuale di un cucciolo
    for i, (peso, crescita) in enumerate(b.campione([(4, 50), (8, 25), (10, 40), (12, 50), (6, 30),
                                                      (20, 25), (5, 60), (15, 20), (9, 40), (2, 100)], 10)):
        dopo = round(peso * (1 + crescita / 100), 2)
        arg.quantita(
            f'Un cucciolo pesa {numero_it(peso)} kg e in un mese aumenta del {numero_it(crescita)}%. Quanto pesa dopo un mese?',
            dopo, 'kg',
            [round(peso + crescita, 2), round(peso * crescita / 100, 2), peso, round(dopo * 2, 2)],
            f'L\'aumento è il {numero_it(crescita)}% di {numero_it(peso)} kg: {numero_it(peso)} + {numero_it(round(peso * crescita / 100, 2))} = {numero_it(dopo)} kg.',
            ['Si calcola la percentuale del peso iniziale.', f'Aumento = {numero_it(round(peso * crescita / 100, 2))} kg.', f'Peso finale {numero_it(dopo)} kg.'],
            forma(i),
        )

    # 11. gittata cardiaca
    for i, (gittata, frequenza) in enumerate(b.campione([(70, 60), (80, 70), (60, 90), (100, 50),
                                                          (50, 80), (90, 40), (75, 100), (120, 60),
                                                          (65, 120), (85, 80)], 10)):
        litri = round(gittata * frequenza / 1000, 2)
        arg.quantita(
            f'Il cuore espelle {numero_it(gittata)} mL di sangue a ogni battito e batte {numero_it(frequenza)} volte al minuto. Quanti litri pompa in un minuto?',
            litri, 'L',
            [round(gittata * frequenza, 0), round(litri * 2, 2), round(litri / 2, 2), frequenza],
            f'La portata è {numero_it(gittata)} · {numero_it(frequenza)} = {numero_it(gittata * frequenza)} mL, cioè {numero_it(litri)} L.',
            ['Si moltiplica la gittata per la frequenza.', f'{numero_it(gittata)} · {numero_it(frequenza)} = {numero_it(gittata * frequenza)} mL.', f'In litri: {numero_it(litri)} L.'],
            forma(i),
        )

    # 12. classificazione
    classificazione = [
        ('Quale carattere distingue gli animali dai vegetali?', 'Sono eterotrofi', ['Sono autotrofi', 'Hanno la parete di cellulosa', 'Fanno la fotosintesi'],
         'Gli animali ricavano l\'energia dal cibo.'),
        ('I vertebrati hanno:', 'Una colonna vertebrale', ['Un esoscheletro di chitina', 'Nessuno scheletro', 'Una parete cellulare'],
         'Fanno parte dei cordati.'),
        ('Quale gruppo di animali è a simmetria bilaterale?', 'Gli insetti', ['Le meduse', 'Le stelle marine', 'Le spugne'],
         'Molluschi, artropodi e vertebrati sono bilaterali.'),
        ('Gli animali a simmetria radiale:', 'Hanno parti disposte attorno a un centro', ['Hanno un solo asse', 'Non hanno simmetria', 'Sono tutti vertebrati'],
         'Per esempio meduse e anemoni.'),
        ('I poriferi sono:', 'Le spugne', ['I coralli', 'Le meduse', 'I vermi piatti'],
         'Sono animali filtratori senza tessuti veri.'),
        ('Il phylum più numeroso è quello dei:', 'Artropodi', ['Molluschi', 'Cordati', 'Anellidi'],
         'Insetti, ragni e crostacei insieme superano il milione di specie.'),
        ('Quale gruppo ha il corpo molle protetto da una conchiglia?', 'I molluschi', ['Gli artropodi', 'Gli echinodermi', 'I cordati'],
         'Chiocciole, cozze e polpi sono molluschi.'),
        ('Gli echinodermi comprendono:', 'Stelle marine e ricci di mare', ['Granchi e aragoste', 'Rane e rospi', 'Sanguisughe'],
         'Hanno simmetria pentaraggiata e scheletro interno.'),
        ('Gli anellidi sono:', 'Vermi a corpo segmentato', ['Vermi piatti', 'Crostacei', 'Mammiferi'],
         'Il lombrico è un anellide.'),
        ('Quale carattere è tipico dei cordati?', 'La notocorda', ['L\'esoscheletro di chitina', 'Le branchie esterne', 'La conchiglia'],
         'Compare almeno nella fase embrionale.'),
        ('I nematodi sono:', 'Vermi cilindrici a corpo non segmentato', ['Vermi piatti', 'Molluschi', 'Crostacei'],
         'Molti sono parassiti di piante e animali.'),
        ('Una chiave dicotomica serve a:', 'Identificare gli organismi con scelte successive', ['Classificare i fossili soltanto', 'Misurare l\'altezza', 'Contare le specie'],
         'Ogni passo propone due alternative.'),
    ]
    for domanda, giusta, sbagliate, spiegazione in classificazione:
        arg.scelta(
            domanda,
            [giusta] + sbagliate,
            giusta,
            spiegazione,
            ['Animali: eterotrofi; piante: autotrofe.', 'Vertebrati: colonna vertebrale; artropodi: il gruppo più numeroso.', 'Symmetria bilaterale o radiale.'],
        )

    # 13. vertebrati
    vertebrati = [
        ('Quale classe di vertebrati ha la pelle nuda e umida?', 'Anfibi', ['Rettili', 'Uccelli', 'Mammiferi'],
         'La pelle umida permette la respirazione cutanea.'),
        ('Gli uccelli sono caratterizzati da:', 'Piume e ossa leggere', ['Peli e ghiandole mammarie', 'Squame e pelle secca', 'Pelle nuda'],
         'Le piume e le ossa cave rendono il volo possibile.'),
        ('I mammiferi allattano i piccoli grazie a:', 'Le ghiandole mammarie', ['Le piume', 'La pelle squamosa', 'Le branchie'],
         'Carattere esclusivo dei mammiferi.'),
        ('I rettili respirano:', 'Con i polmoni', ['Con le branchie', 'Con la pelle soltanto', 'Con i sacchi aeriferi soltanto'],
         'La pelle squamosa non permette scambi gassosi.'),
        ('I pesci cartilaginei sono:', 'Squali e razze', ['Trote e carpe', 'Rane e rospi', 'Delfini'],
         'Il loro scheletro è di cartilagine.'),
        ('Quale animale è un anfibio?', 'La rana', ['La lucertola', 'Il serpente', 'Il pinguino'],
         'Ha pelle umida e metamorfosi con larva acquatica.'),
        ('I mammiferi placentati partoriscono:', 'Piccoli già sviluppati', ['Uova', 'Larve', 'Girini'],
         'L\'embrione si sviluppa nella placenta.'),
        ('I monotremi sono mammiferi che:', 'Depongono uova', ['Allattano soltanto', 'Non hanno peli', 'Vivono solo in acqua'],
         'Per esempio l\'ornitorinco.'),
        ('I marsupiali completano lo sviluppo:', 'Nel marsupio', ['Nella placenta', 'Nell\'uovo', 'In acqua'],
         'Il piccolo nasce molto immaturo.'),
        ('Quale adattamento permette agli uccelli di volare?', 'Sacchi aeriferi e ossa cave', ['Pelle squamosa', 'Ghiandole mammarie', 'Denti robusti'],
         'Riducono il peso e migliorano la respirazione.'),
        ('I pesci ossei hanno:', 'Vescica natatoria', ['Polmoni', 'Piume', 'Peli'],
         'Regola il galleggiamento.'),
        ('La metamorfosi degli anfibi trasforma:', 'Il girino in rana adulta', ['L\'uovo in mammifero', 'Il rettile in uccello', 'Il pesce in anfibio'],
         'Cambiano respirazione e arti.'),
        ('Quale vertebrato ha il cuore a quattro camere?', 'L\'uccello', ['La rana', 'Il pesce', 'La lucertola'],
         'Uccelli e mammiferi hanno circolazione doppia completa.'),
        ('I rettili depongono uova:', 'Con guscio coriaceo o calcareo', ['Senza guscio, in acqua', 'Dentro il marsupio', 'Nel nido di piume'],
         'Il guscio protegge l\'embrione dalla disidratazione.'),
    ]
    for domanda, giusta, sbagliate, spiegazione in vertebrati:
        arg.scelta(
            domanda,
            [giusta] + sbagliate,
            giusta,
            spiegazione,
            ['Anfibi: pelle nuda e umida; rettili: squame.', 'Uccelli: piume e ossa cave.', 'Mammiferi: peli e ghiandole mammarie.'],
        )

    # 14. invertebrati
    invertebrati = [
        ('Gli insetti hanno:', 'Sei zampe e corpo in tre parti', ['Otto zampe', 'Dieci zampe', 'Quattro zampe'],
         'Capo, torace e addome.'),
        ('Gli aracnidi hanno:', 'Otto zampe', ['Sei zampe', 'Dieci zampe', 'Nessuna zampa'],
         'Ragni, scorpioni e zecche sono aracnidi.'),
        ('I crostacei respirano con:', 'Le branchie', ['I polmoni', 'La pelle', 'I sacchi aeriferi'],
         'Granchi e gamberi vivono in acqua.'),
        ('Gli echinodermi si muovono grazie a:', 'I pedicelli ambulacrali', ['Le zampe articolate', 'Le pinne', 'Le ciglia soltanto'],
         'Sono parte del sistema acquifero.'),
        ('Le meduse appartengono ai:', 'Cnidari', ['Molluschi', 'Artropodi', 'Anellidi'],
         'Hanno cellule urticanti chiamate cnidociti.'),
        ('I lombrichi sono importanti per il suolo perché:', 'Lo sminuzzano e lo arricchiscono di sostanze organiche',
         ['Lo compattano', 'Lo rendono acido', 'Lo prosciugano'],
         'Le loro gallerie migliorano il drenaggio.'),
        ('Gli artropodi hanno:', 'Esoscheletro di chitina', ['Scheletro interno di ossa', 'Parete di cellulosa', 'Nessuna copertura'],
         'L\'esoscheletro va cambiato con la muta.'),
        ('Le spugne si nutrono:', 'Filtrando l\'acqua', ['Cacciando pesci', 'Facendo fotosintesi', 'Parassitando altri animali'],
         'I pori lasciano entrare l\'acqua con le particelle.'),
        ('I molluschi cefalopodi sono:', 'Polpi e calamari', ['Chiocciole', 'Cozze', 'Vongole'],
         'Hanno un sistema nervoso molto sviluppato.'),
        ('Le stelle marine si riproducono anche per:', 'Rigenerazione', ['Gemme', 'Frammentazione dei semi', 'Fecondazione interna soltanto'],
         'Possono rigenerare i bracci perduti.'),
        ('Gli anellidi hanno il corpo:', 'Segmentato', ['Diviso in tre parti', 'Radiale', 'Ricoperto di squame'],
         'Ogni segmento contiene organi ripetuti.'),
        ('Gli insetti sono importanti per le piante perché:', 'Molti sono impollinatori', ['Mangiano le foglie', 'Distruggono i fiori', 'Non hanno rapporti con le piante'],
         'Api e farfalle trasportano il polline.'),
        ('Quale gruppo comprende animali con conchiglia a due valve?', 'I bivalvi', ['I cefalopodi', 'Gli gasteropodi', 'Gli artropodi'],
         'Cozze, vongole e ostriche.'),
        ('La metamorfosi completa degli insetti comprende:', 'Uovo, larva, pupa e adulto', ['Uovo e adulto soltanto', 'Larva e adulto', 'Uovo, ninfa e adulto'],
         'Farfalle e coleotteri hanno la pupa.'),
    ]
    for domanda, giusta, sbagliate, spiegazione in invertebrati:
        arg.scelta(
            domanda,
            [giusta] + sbagliate,
            giusta,
            spiegazione,
            ['Insetti: 6 zampe; aracnidi: 8.', 'Artropodi: esoscheletro di chitina.', 'Metamorfosi completa: uovo-larva-pupa-adulto.'],
        )

    # 15. apparati e funzioni
    apparati = [
        ('Il sistema circolatorio serve a:', 'Trasportare ossigeno, nutrienti e scarti', ['Produrre ATP', 'Digerire il cibo', 'Filtrare l\'aria'],
         'Il sangue collega tutti gli organi.'),
        ('La respirazione polmonare scambia gas:', 'Negli alveoli', ['Nello stomaco', 'Nei reni', 'Nel fegato'],
         'Gli alveoli hanno una superficie enorme e sottile.'),
        ('Il sistema nervoso è formato da:', 'Neuroni e cellule gliali', ['Muscoli e tendini', 'Ossa e cartilagini', 'Ghiandole mammarie'],
         'Trasmette impulsi elettrici.'),
        ('Il neurone trasmette il segnale grazie a:', 'Potenziali d\'azione', ['Movimenti muscolari', 'Osmosi', 'Fotosintesi'],
         'Cambiamenti di carica lungo la membrana.'),
        ('La sinapsi è:', 'La giunzione fra due neuroni', ['Un organo', 'Un tipo di osso', 'Un enzima digestivo'],
         'Il segnale passa con neurotrasmettitori.'),
        ('Il sistema endocrino comunica tramite:', 'Ormoni', ['Impulsi nervosi soltanto', 'Ossa', 'Muscoli'],
         'Gli ormoni viaggiano nel sangue.'),
        ('I reni servono a:', 'Filtrare il sangue e produrre urina', ['Digerire i grassi', 'Produrre globuli rossi', 'Ossigenare il sangue'],
         'Regolano anche acqua e sali.'),
        ('Il fegato produce:', 'La bile', ['L\'insulina', 'Il testosterone', 'L\'ossigeno'],
         'La bile aiuta la digestione dei grassi.'),
        ('L\'intestino tenue è specializzato in:', 'Assorbimento dei nutrienti', ['Produzione di bile', 'Filtrazione del sangue', 'Scambio di gas'],
         'I villi aumentano la superficie di assorbimento.'),
        ('Le ossa servono a:', 'Sostenere il corpo e proteggere gli organi', ['Digerire il cibo', 'Trasportare ossigeno', 'Produrre ormoni tiroidei'],
         'Inoltre producono cellule del sangue nel midollo.'),
        ('I muscoli scheletrici si attaccano alle ossa tramite:', 'I tendini', ['I legamenti', 'Le cartilagini', 'I nervi'],
         'I legamenti uniscono invece osso a osso.'),
        ('La pelle è un organo perché:', 'Contiene più tessuti che collaborano', ['È fatta di un solo tessuto', 'Non ha vasi sanguigni', 'È un muscolo'],
         'Protegge, regola la temperatura e contiene recettori.'),
        ('Il midollo osseo produce:', 'Cellule del sangue', ['Bile', 'Insulina', 'Enzimi digestivi'],
         'Contiene le cellule staminali ematopoietiche.'),
        ('Il diaframma è un muscolo che:', 'Aiuta la respirazione', ['Digestione', 'Battito cardiaco', 'Filtrazione renale'],
         'Contraendosi allarga la cassa toracica.'),
    ]
    for domanda, giusta, sbagliate, spiegazione in apparati:
        arg.scelta(
            domanda,
            [giusta] + sbagliate,
            giusta,
            spiegazione,
            ['Ogni apparato ha una funzione precisa.', 'Alveoli per i gas, reni per il filtro, fegato per la bile.', 'Neuroni e ormoni: due sistemi di comunicazione.'],
        )

    # 16. riproduzione e sviluppo
    riproduzione = [
        ('La fecondazione esterna avviene:', 'Fuori dal corpo, in acqua', ['Dentro il corpo materno', 'Nel nido', 'Nel marsupio'],
         'È tipica di molti pesci e anfibi.'),
        ('La fecondazione interna è necessaria:', 'Negli animali terrestri', ['Nei pesci', 'Negli anfibi', 'Nelle spugne'],
         'I gameti devono incontrarsi in ambiente umido.'),
        ('Gli animali ovipari:', 'Depongono uova', ['Partoriscono piccoli vivi', 'Non si riproducono', 'Si riproducono per gemme'],
         'Lo sviluppo avviene fuori dal corpo materno.'),
        ('Gli animali vivipari:', 'Fanno sviluppare l\'embrione dentro il corpo materno', ['Depongono uova', 'Si riproducono per scissione', 'Non hanno embrione'],
         'La placenta nutre l\'embrione nei mammiferi.'),
        ('L\'ermafroditismo è:', 'La presenza di entrambi i sessi nello stesso individuo', ['Due individui dello stesso sesso', 'L\'assenza di sessi', 'Una mutazione'],
         'È comune nei lombrichi e in alcuni pesci.'),
        ('La riproduzione asessuata produce:', 'Discendenti geneticamente identici', ['Discendenti sempre diversi', 'Nessun discendente', 'Solo maschi'],
         'È veloce ma non genera variabilità.'),
        ('La partenogenesi è:', 'Lo sviluppo di un uovo senza fecondazione', ['La fecondazione esterna', 'Un tipo di mutazione', 'Una malattia'],
         'Avviene in alcuni insetti e rettili.'),
        ('La segmentazione dell\'uovo produce:', 'Molte cellule a partire dallo zigote', ['Un solo tessuto', 'I gameti', 'Le branchie'],
         'Inizia lo sviluppo embrionale.'),
        ('I tre foglietti embrionali sono:', 'Ectoderma, mesoderma ed endoderma', ['Capo, torace e addome', 'Muscoli, ossa e pelle', 'Sangue, linfa e urina'],
         'Danno origine a tutti i tessuti.'),
        ('La metamorfosi è:', 'Una trasformazione durante lo sviluppo', ['Una mutazione genetica', 'Una malattia', 'Un tipo di riproduzione'],
         'Per esempio da girino a rana.'),
    ]
    for domanda, giusta, sbagliate, spiegazione in riproduzione:
        arg.scelta(
            domanda,
            [giusta] + sbagliate,
            giusta,
            spiegazione,
            ['Ovipari: uova; vivipari: sviluppo interno.', 'Riproduzione asessuata: cloni.', 'Ectoderma, mesoderma, endoderma.'],
        )

    # 17. termoregolazione e adattamenti
    regolazione = [
        ('Gli animali omeotermi:', 'Mantengono costante la temperatura corporea', ['Cambiano temperatura con l\'ambiente', 'Sono sempre freddi', 'Vivono solo in acqua'],
         'Uccelli e mammiferi sono omeotermi.'),
        ('Gli animali eterotermi:', 'Dipendono dalla temperatura esterna', ['Mantengono sempre 37 °C', 'Producono molto calore', 'Vivono solo al freddo'],
         'Rettili e anfibi si scaldano al sole.'),
        ('Il sudore raffredda il corpo perché:', 'Evapora sottraendo calore', ['Scalda la pelle', 'Blocca i vasi', 'Produce energia'],
         'L\'evaporazione assorbe calore dalla pelle.'),
        ('Il pelo o il piumaggio servono a:', 'Trattenere il calore', ['Trasportare ossigeno', 'Digerire il cibo', 'Filtrare l\'acqua'],
         'Formano uno strato isolante d\'aria.'),
        ('La migrazione è un adattamento a:', 'Cambiamenti stagionali delle risorse', ['Un\'infezione', 'Una mutazione', 'Una malattia'],
         'Molti uccelli si spostano verso aree più favorevoli.'),
        ('Il letargo serve a:', 'Ridurre il consumo di energia nella stagione fredda', ['Accelerare il metabolismo', 'Aumentare la temperatura', 'Perdere peso in estate'],
         'Il metabolismo rallenta e la temperatura scende.'),
        ('Gli animali del deserto:', 'Limitano la perdita d\'acqua', ['Bevono poco e sudano molto', 'Non hanno reni', 'Vivono solo di notte sempre'],
         'Concentrano l\'urina e sono attivi nelle ore fresche.'),
        ('Le branchie permettono di:', 'Respirare in acqua', ['Respirare in aria secca', 'Digerire il plancton', 'Nuotare più veloce'],
         'Estraggono l\'ossigeno disciolto.'),
        ('Un animale con pelo folto vive probabilmente:', 'In clima freddo', ['Nel deserto', 'In acqua', 'Nel sottosuolo caldo'],
         'Il pelo isola dal freddo.'),
        ('I colori mimetici servono a:', 'Nascondersi dai predatori o dalle prede', ['Attirare il partner sempre', 'Regolare la temperatura', 'Respirare meglio'],
         'Aumentano le probabilità di sopravvivenza.'),
    ]
    for domanda, giusta, sbagliate, spiegazione in regolazione:
        arg.scelta(
            domanda,
            [giusta] + sbagliate,
            giusta,
            spiegazione,
            ['Omeotermi: temperatura costante; eterotermi: variabile.', 'Pelo, piume, sudore, letargo: adattamenti termici.', 'Il mimetismo è un adattamento anti-predatorio.'],
        )

    # 18. comportamento animale
    comportamento = [
        ('Un comportamento innato è:', 'Presente dalla nascita, senza apprendimento', ['Appreso da adulti', 'Trasmesso per cultura', 'Casuale'],
         'È determinato geneticamente.'),
        ('L\'imprinting è:', 'Un apprendimento rapido in una fase critica', ['Un istinto', 'Una malattia', 'Un tipo di riproduzione'],
         'I piccoli seguono la prima figura vista.'),
        ('Gli animali sociali comunicano con:', 'Segnali chimici, visivi e sonori', ['Solo parole', 'Solo odori', 'Solo movimenti'],
         'Le api usano la danza per indicare il cibo.'),
        ('La gerarchia di dominanza:', 'Riduce i conflitti nel gruppo', ['Aumenta le lotte', 'Non esiste negli animali', 'È un comportamento appreso dai soli umani'],
         'Ogni individuo conosce il proprio rango.'),
        ('L\'altruismo negli animali sociali si spiega con:', 'Il vantaggio dei parenti stretti', ['La mancanza di istinti', 'Il caso', 'La selezione artificiale'],
         'Aiutare i parenti favorisce gli stessi geni.'),
        ('Il corteggiamento serve a:', 'Riconoscere il partner e sincronizzare la riproduzione',
         ['Nutrire i piccoli', 'Difendere il territorio', 'Costruire il nido'],
         'Spesso è accompagnato da segnali vistosi.'),
        ('La territorialità implica:', 'Difendere un\'area dalle intrusioni', ['Migrare ogni giorno', 'Vivere in gruppo', 'Non riprodursi'],
         'Il territorio contiene le risorse necessarie.'),
        ('L\'apprendimento per condizionamento è:', 'Associare uno stimolo a una conseguenza', ['Un comportamento innato', 'Una mutazione', 'Una malattia'],
         'Fu studiato da Pavlov.'),
        ('Le api comunicano la posizione del cibo con:', 'La danza', ['Il canto', 'Il colore', 'Il tatto soltanto'],
         'La danza indica direzione e distanza.'),
        ('Il comportamento migratorio degli uccelli è guidato da:', 'Istinti e orientamento ambientale', ['Solo dall\'apprendimento', 'Solo dal caso', 'Dalla fame soltanto'],
         'Usano il sole, le stelle e il campo magnetico.'),
    ]
    for domanda, giusta, sbagliate, spiegazione in comportamento:
        arg.scelta(
            domanda,
            [giusta] + sbagliate,
            giusta,
            spiegazione,
            ['Innato: dalla nascita; appreso: con l\'esperienza.', 'Comunicazione: segnali chimici, visivi, sonori.', 'La danza delle api è un classico esempio.'],
        )

    return arg
