"""Ereditarietà: circa 185 esercizi (13 a scelta + 7 a completamento per generatore)."""

from comune import numero_it


def aggiungi(b):
    arg = b.argomento(
        'ereditarieta',
        'Ereditarietà',
        'Triennio',
        'Leggi di Mendel, quadrati di Punnett, gruppi sanguigni, caratteri legati al sesso, malattie genetiche.',
    )

    def forma(i):
        return 'completamento' if i % 3 == 0 else 'scelta'

    # 1. figli con fenotipo recessivo da Aa x Aa
    for i, n in enumerate(b.campione([20, 40, 60, 80, 100, 120, 160, 200, 400, 800, 1000, 2000], 12)):
        recessivi = n / 4
        arg.quantita(
            f'Due genitori eterozigoti (Aa × Aa) hanno {numero_it(n)} figli. Quanti ci si aspetta con fenotipo recessivo?',
            recessivi, 'figli',
            [n / 2, 3 * n / 4, n, n / 8],
            f'L\'incrocio Aa × Aa dà un rapporto 3 : 1, quindi un quarto ha fenotipo recessivo: {numero_it(n)} : 4 = {numero_it(recessivi)}.',
            ['Dal quadrato di Punnett: AA, Aa, Aa, aa.', 'Un quarto dei figli è omozigote recessivo.', f'{numero_it(n)} : 4 = {numero_it(recessivi)}.'],
            forma(i),
        )

    # 2. incrocio diibrido AaBb x AaBb
    for i, n in enumerate(b.campione([16, 32, 48, 64, 80, 96, 160, 320, 800, 1600, 240, 400], 12)):
        if i % 3 == 0:
            atteso, frazione, fenotipo = 9 * n / 16, "9/16", "dominante per entrambi i caratteri"
        elif i % 3 == 1:
            atteso, frazione, fenotipo = n / 16, "1/16", "recessivo per entrambi i caratteri"
        else:
            atteso, frazione, fenotipo = 3 * n / 16, "3/16", "dominante per un carattere e recessivo per l'altro"
        arg.quantita(
            f"Da un incrocio AaBb × AaBb nascono {numero_it(n)} figli. Quanti ci si aspetta con fenotipo {fenotipo}?",
            atteso, "figli",
            [n / 4, n / 2, 3 * n / 4, n],
            f"Ogni carattere dà un rapporto 3 : 1, quindi i fenotipi si distribuiscono 9 : 3 : 3 : 1: la parte {frazione} di {numero_it(n)} è {numero_it(atteso)} figli.",
            ["I due caratteri sono indipendenti e si combinano.", f"Il rapporto fenotipico è 9 : 3 : 3 : 1.", f"{frazione} di {numero_it(n)} = {numero_it(atteso)} figli."],
            forma(i),
        )

    # 3. test cross
    for i, n in enumerate(b.campione([20, 40, 50, 100, 200, 250, 400, 500], 8)):
        recessivi = n / 2
        arg.quantita(
            f'Si incrocia un individuo eterozigote Aa con uno omozigote recessivo aa e si ottengono {numero_it(n)} figli. Quanti ci si aspetta con fenotipo recessivo?',
            recessivi, 'figli',
            [n / 4, 3 * n / 4, n, n / 3],
            f'L\'incrocio Aa × aa dà metà Aa e metà aa: {numero_it(n)} : 2 = {numero_it(recessivi)}.',
            ['È un reincrocio di prova (test cross).', 'I gameti di Aa sono A e a, quelli di aa solo a.', f'Metà dei figli è aa: {numero_it(recessivi)}.'],
            forma(i),
        )

    # 4. probabilità composta
    for i, (primo, secondo) in enumerate(b.campione([(4, 4), (4, 2), (2, 2), (4, 8), (8, 8), (2, 4), (4, 16), (16, 16)], 8)):
        percentuale = round(100 / (primo * secondo), 2)
        arg.quantita(
            f'Due caratteri indipendenti hanno probabilità 1/{numero_it(primo)} e 1/{numero_it(secondo)}. Qual è la probabilità in percentuale di averli entrambi?',
            percentuale, '%',
            [round(100 / primo, 2), round(100 / secondo, 2), round(percentuale * 2, 2), round(percentuale / 2, 2)],
            f'Gli eventi sono indipendenti: (1/{numero_it(primo)}) · (1/{numero_it(secondo)}) = 1/{numero_it(primo * secondo)}, cioè {numero_it(percentuale)}%.',
            ['Le probabilità di eventi indipendenti si moltiplicano.', f'1 : {numero_it(primo * secondo)}.', f'In percentuale: {numero_it(percentuale)}%.'],
            forma(i),
        )

    # 5. gruppi sanguigni: genitori eterozigoti A e B
    for i, (n, atteso) in enumerate(b.campione([(24, 6), (8, 2), (12, 3), (20, 5), (40, 10), (100, 25), (200, 50), (16, 4)], 8)):
        arg.quantita(
            f'Un genitore di gruppo A eterozigote (I^A i) e uno di gruppo B eterozigote (I^B i) hanno {numero_it(n)} figli. Quanti ci si aspetta di gruppo 0?',
            atteso, 'figli',
            [n / 4 * 2, n / 2, n / 8, n],
            f'Il quadrato di Punnett dà 1/4 di figli ii, cioè gruppo 0: {numero_it(n)} : 4 = {numero_it(atteso)}.',
            ['I gameti sono I^A o i, e I^B o i.', 'Solo ii dà gruppo 0, cioè un caso su quattro.', f'{numero_it(n)} : 4 = {numero_it(atteso)}.'],
            forma(i),
        )

    # 6. combinazioni di gameti
    for i, geni in enumerate(b.campione([2, 3, 4, 5, 6, 7, 8, 9], 8)):
        arg.quantita(
            f'Un individuo è eterozigote per {numero_it(geni)} geni indipendenti. Quanti tipi diversi di gameti può produrre?',
            2 ** geni, 'gameti',
            [geni * 2, 2 ** (geni - 1) if geni > 1 else 1, geni, 2 ** geni * 2],
            f'Per ogni gene ci sono due possibilità: 2^{numero_it(geni)} = {numero_it(2 ** geni)} gameti.',
            ['Ogni coppia di alleli si separa indipendentemente.', f'2^{numero_it(geni)}.', f'{numero_it(2 ** geni)} tipi di gameti.'],
            forma(i),
        )

    # 7. caratteri legati al sesso
    for i, (padre, madre) in enumerate(b.campione([(0, 100), (100, 0), (0, 50), (50, 0)], 4)):
        arg.quantita(
            f'Un padre daltonico (X^d Y) e una madre sana omozigote (X X) hanno figli. Quale percentuale dei maschi è daltonica?',
            0, '%',
            [50, 100, 25, 75],
            'I figli maschi ricevono il cromosoma X dalla madre, che è sana: nessuno è daltonico.',
            ['I maschi prendono X dalla madre e Y dal padre.', 'La madre è X X, quindi passa solo X sano.', 'Nessun maschio è daltonico.'],
            forma(i),
        )

    # 8. fenotipo dominante dalla popolazione
    for i, n in enumerate(b.campione([40, 80, 120, 200, 400, 800, 1000, 1200, 1600, 2000], 10)):
        dominanti = 3 * n / 4
        arg.quantita(
            f'In una popolazione con rapporto fenotipico 3 : 1 ci sono {numero_it(n)} individui. Quanti mostrano il carattere dominante?',
            dominanti, 'individui',
            [n / 4, n / 2, n, 3 * n / 4 / 2],
            f'Tre quarti hanno il carattere dominante: {numero_it(n)} · 3 : 4 = {numero_it(dominanti)}.',
            ['Il rapporto 3 : 1 vale fra dominanti e recessivi.', 'I dominanti sono 3/4 del totale.', f'{numero_it(dominanti)} individui.'],
            forma(i),
        )

    # 9. frequenza allelica
    for i, p in enumerate(b.campione([0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8], 8)):
        q = round(1 - p, 2)
        arg.quantita(
            f'In una popolazione la frequenza dell\'allele dominante è {numero_it(p)}. Quanto vale la frequenza dell\'allele recessivo?',
            q, '',
            [p, round(1 - 2 * p, 2), round(p / 2, 2), round(2 * p, 2)],
            f'Le frequenze dei due alleli sommano a 1: q = 1 − {numero_it(p)} = {numero_it(q)}.',
            ['p + q = 1.', f'q = 1 − {numero_it(p)}.', f'q = {numero_it(q)}.'],
            forma(i),
        )

    # 10. portatori sani in una popolazione
    for i, (q, n) in enumerate(b.campione([(0.1, 1000), (0.2, 500), (0.05, 2000), (0.3, 400),
                                            (0.25, 800), (0.4, 250), (0.02, 5000), (0.5, 100)], 8)):
        portatori = round(2 * q * (1 - q) * n, 0)
        arg.quantita(
            f"In una popolazione di {numero_it(n)} individui in equilibrio di Hardy-Weinberg la frequenza dell'allele recessivo è {numero_it(q)}. Quanti portatori sani (eterozigoti) ci si aspetta?",
            portatori, "individui",
            [round(q ** 2 * n, 0), round((1 - q) ** 2 * n, 0), round(q * n, 0), round(n / 2, 0)],
            f"Con p = {numero_it(round(1 - q, 2))} e q = {numero_it(q)} gli eterozigoti sono 2pq = {numero_it(round(2 * q * (1 - q), 3))} della popolazione, cioè {numero_it(portatori)} individui.",
            ["Gli eterozigoti valgono 2pq.", f"p = 1 − {numero_it(q)} = {numero_it(round(1 - q, 2))}.", f"2 · {numero_it(round(1 - q, 2))} · {numero_it(q)} · {numero_it(n)} = {numero_it(portatori)}."],
            forma(i),
        )

    # 11. Mendel e le sue leggi
    mendel = [
        ('La prima legge di Mendel riguarda:', 'La segregazione degli alleli', ['L\'indipendenza dei caratteri', 'La dominanza incompleta', 'I geni concatenati'],
         'I due alleli di un gene si separano durante la formazione dei gameti.'),
        ('La seconda legge di Mendel afferma che:', 'Geni diversi si assortiscono indipendentemente',
         ['Gli alleli si fondono', 'Tutti i caratteri sono legati', 'I figli assomigliano sempre a un genitore'],
         'Vale per i geni su cromosomi diversi o molto lontani.'),
        ('Mendel scelse i piselli perché:', 'Si autofecondano e hanno caratteri netti', ['Crescono in acqua', 'Non hanno fiori', 'Hanno un solo gene'],
         'Permettevano di controllare gli incroci e contare i fenotipi.'),
        ('Un individuo omozigote ha:', 'Due alleli uguali', ['Due alleli diversi', 'Un solo allele', 'Tre alleli'],
         'AA e aa sono omozigoti, Aa è eterozigote.'),
        ('Il genotipo è:', 'La costituzione genetica di un individuo', ['L\'aspetto esteriore', 'Il numero di cromosomi', 'Il sesso'],
         'Il fenotipo è invece il carattere osservabile.'),
        ('Il fenotipo dipende da:', 'Genotipo e ambiente', ['Solo dal genotipo', 'Solo dall\'ambiente', 'Dal numero di figli'],
         'Per esempio l\'altezza dipende anche dalla nutrizione.'),
        ('In un incrocio Aa × Aa il rapporto genotipico è:', '1 AA : 2 Aa : 1 aa', ['3 : 1', '1 : 1', '9 : 3 : 3 : 1'],
         'Il rapporto fenotipico è invece 3 : 1.'),
        ('Un allele recessivo si manifesta:', 'Solo in omozigosi', ['Sempre', 'Solo in eterozigosi', 'Mai'],
         'In presenza dell\'allele dominante resta nascosto.'),
        ('Un carattere è detto dominante quando:', 'Si manifesta anche in eterozigosi', ['Compare solo in omozigosi', 'È più frequente', 'È più utile'],
         'Basta una copia dell\'allele per vedere il carattere.'),
        ('Il quadrato di Punnett serve a:', 'Prevedere le combinazioni dei gameti', ['Contare i cromosomi', 'Misurare l\'altezza', 'Calcolare la probabilità di malattia'],
         'Mostra le possibili combinazioni degli alleli.'),
        ('Da Aa × aa ci si aspetta:', 'Metà Aa e metà aa', ['Tutti Aa', '3 : 1', 'Tutti aa'],
         'È il reincrocio che rivela il genotipo dell\'eterozigote.'),
        ('La dominanza incompleta produce:', 'Un fenotipo intermedio', ['Sempre il fenotipo dominante', 'Due fenotipi distinti', 'Nessun fenotipo'],
         'Per esempio i fiori rosa dal rosso e bianco.'),
    ]
    for domanda, giusta, sbagliate, spiegazione in mendel:
        arg.scelta(
            domanda,
            [giusta] + sbagliate,
            giusta,
            spiegazione,
            ['Omozigote: due alleli uguali; eterozigote: diversi.', 'Aa × Aa dà 3 : 1 nel fenotipo.', 'Il recessivo si vede solo in omozigosi.'],
        )

    # 12. alleli e dominanza
    alleli = [
        ('Il codominanza si ha quando:', 'Entrambi gli alleli si esprimono nel fenotipo', ['Un allele nasconde l\'altro', 'Gli alleli si fondono', 'Nessun allele si esprime'],
         'Per esempio il gruppo sanguigno AB.'),
        ('Nei gruppi sanguigni AB0 gli alleli sono:', 'Tre: I^A, I^B e i', ['Due', 'Quattro', 'Uno'],
         'I^A e I^B sono codominanti, i è recessivo.'),
        ('Un individuo di gruppo AB ha genotipo:', 'I^A I^B', ['I^A i', 'I^B i', 'ii'],
         'Produce sia antigene A sia antigene B.'),
        ('Il gruppo 0 corrisponde a:', 'ii', ['I^A I^A', 'I^B I^B', 'I^A I^B'],
         'Non produce né antigene A né B.'),
        ('Due genitori di gruppo 0 possono avere un figlio di gruppo A?', 'No, perché trasmettono solo l\'allele i',
         ['Sì, sempre', 'Sì, una volta su quattro', 'Solo se il figlio è maschio'],
         'Servirebbe un allele I^A da almeno un genitore.'),
        ('Un carattere poligenico è controllato da:', 'Più geni', ['Un solo gene', 'Un solo allele', 'Nessun gene'],
         'Per esempio il colore della pelle.'),
        ('I geni concatenati:', 'Stanno sullo stesso cromosoma e tendono a ereditarsi insieme',
         ['Sono su cromosomi diversi', 'Non esistono', 'Sono sempre dominanti'],
         'Il crossing-over può separarli.'),
        ('L\'allele letale recessivo causa la morte:', 'In omozigosi', ['In eterozigosi', 'Sempre', 'Solo nei maschi'],
         'Gli eterozigoti sono portatori sani.'),
        ('Un portatore sano è:', 'Eterozigote per un allele recessivo patologico', ['Omozigote dominante', 'Omozigote recessivo', 'Malato'],
         'Non mostra la malattia ma può trasmetterla.'),
        ('La pleiotropia è:', 'Un gene che influenza più caratteri', ['Più geni per un carattere', 'Un carattere senza geni', 'Una mutazione silente'],
         'Per esempio alcune malattie genetiche colpiscono più organi.'),
        ('L\'epistasi si ha quando:', 'Un gene influenza l\'espressione di un altro', ['Un gene ha due alleli', 'Un allele è dominante', 'Un carattere è legato al sesso'],
         'Modifica il rapporto fenotipico atteso.'),
        ('Il sesso di un figlio dipende da:', 'Il cromosoma sessuale del padre', ['Il cromosoma sessuale della madre', 'Dall\'età dei genitori', 'Dall\'ambiente'],
         'La madre dà sempre X, il padre X o Y.'),
    ]
    for domanda, giusta, sbagliate, spiegazione in alleli:
        arg.scelta(
            domanda,
            [giusta] + sbagliate,
            giusta,
            spiegazione,
            ['AB0: I^A e I^B codominanti, i recessivo.', 'Il padre determina il sesso del figlio.', 'Un portatore sano è eterozigote.'],
        )

    # 13. genetica del sesso
    sesso = [
        ('Una femmina umana ha cromosomi sessuali:', 'XX', ['XY', 'XO', 'YY'],
         'Il maschio ha XY.'),
        ('Un maschio trasmette ai figli maschi:', 'Il cromosoma Y', ['Il cromosoma X', 'Entrambi', 'Nessuno'],
         'Le figlie ricevono invece X dal padre.'),
        ('I caratteri legati al cromosoma X:', 'Si manifestano più spesso nei maschi', ['Solo nelle femmine', 'Mai nei maschi', 'Solo negli anziani'],
         'I maschi hanno una sola copia di X, quindi un allele recessivo si vede subito.'),
        ('Il daltonismo è un carattere:', 'Recessivo legato al cromosoma X', ['Dominante autosomico', 'Legato al cromosoma Y', 'Mitocondriale'],
         'Per questo è più frequente nei maschi.'),
        ('Una donna portatrice di daltonismo ha genotipo:', 'X^D X^d', ['X^D X^D', 'X^d X^d', 'X^d Y'],
         'È sana ma può trasmettere l\'allele ai figli.'),
        ('I corpi di Barr sono:', 'Cromosomi X inattivati nelle femmine', ['Cromosomi Y', 'Ribosomi', 'Mitocondri'],
         'Compensano la doppia dose di geni X.'),
        ('L\'emofilia è:', 'Una malattia legata al cromosoma X', ['Una malattia autosomica dominante', 'Un\'infezione', 'Una carenza vitaminica'],
         'Difetto della coagulazione del sangue.'),
        ('Un padre emofiliaco e una madre sana non portatrice hanno figli:', 'Tutti sani, ma le figlie sono portatrici',
         ['Tutti malati', 'Metà malati', 'Solo i maschi malati'],
         'I maschi ricevono Y dal padre e X sano dalla madre.'),
        ('Le malattie mitocondriali si trasmettono:', 'Per via materna', ['Per via paterna', 'Da entrambi i genitori', 'Solo ai maschi'],
         'I mitocondri dello zigote vengono dalla cellula uovo.'),
        ('La determinazione del sesso negli uccelli è:', 'Inversa rispetto ai mammiferi: le femmine sono ZW', ['Uguale ai mammiferi', 'XX/XY', 'Non esiste'],
         'Nei mammiferi le femmine sono XX, negli uccelli ZW.'),
    ]
    for domanda, giusta, sbagliate, spiegazione in sesso:
        arg.scelta(
            domanda,
            [giusta] + sbagliate,
            giusta,
            spiegazione,
            ['Maschio XY, femmina XX.', 'I caratteri X-linked colpiscono più i maschi.', 'Le malattie mitocondriali seguono la madre.'],
        )

    # 14. alberi genealogici
    alberi = [
        ('In un albero genealogico il quadrato indica:', 'Un maschio', ['Una femmina', 'Un malato', 'Un deceduto'],
         'Il cerchio indica la femmina.'),
        ('In un albero genealogico il simbolo pieno indica:', 'Un individuo malato o portatore del carattere', ['Un individuo sano', 'Un maschio', 'Un gemello'],
         'Il simbolo vuoto indica un individuo sano.'),
        ('Se un carattere compare in tutte le generazioni e da un genitore malato passa a metà dei figli, è probabile che sia:',
         'Dominante', ['Recessivo', 'Legato al sesso soltanto', 'Mitocondriale'],
         'Un carattere dominante non salta le generazioni.'),
        ('Se un carattere compare in fratelli sani di genitori sani, è probabile che sia:', 'Recessivo',
         ['Dominante', 'Letale', 'Legato al cromosoma Y'],
         'I genitori sono entrambi portatori eterozigoti.'),
        ('Due genitori sani hanno un figlio malato da malattia rara. I genitori sono:', 'Entrambi portatori eterozigoti',
         ['Uno malato', 'Entrambi omozigoti dominanti', 'Non biologici'],
         'La malattia recessiva si manifesta solo se entrambi trasmettono l\'allele.'),
        ('Un carattere legato al cromosoma Y si trasmette:', 'Solo dal padre ai figli maschi', ['Dalla madre ai figli', 'Da entrambi', 'Solo alle femmine'],
         'Solo i maschi possiedono il cromosoma Y.'),
        ('Se una malattia si trasmette solo per via materna a tutti i figli, è probabilmente:', 'Mitocondriale',
         ['Autosomica dominante', 'Legata al cromosoma Y', 'Recessiva legata all\'X'],
         'I mitocondri vengono trasmessi dalla cellula uovo.'),
        ('La consanguineità aumenta il rischio di:', 'Malattie recessive', ['Malattie dominanti soltanto', 'Mutazioni mitocondriali', 'Nessun rischio'],
         'I parenti possono condividere alleli recessivi rari.'),
        ('Uno zigote è:', 'La cellula che si forma dopo la fecondazione', ['Un gamete', 'Una cellula tumorale', 'Un cromosoma'],
         'È diploide e darà origine all\'embrione.'),
        ('I gemelli monozigoti:', 'Hanno lo stesso DNA', ['Hanno DNA diverso', 'Sono sempre di sesso diverso', 'Sono fratelli non gemelli'],
         'Derivano da un unico zigote.'),
    ]
    for domanda, giusta, sbagliate, spiegazione in alberi:
        arg.scelta(
            domanda,
            [giusta] + sbagliate,
            giusta,
            spiegazione,
            ['Quadrato maschio, cerchio femmina; pieno malato.', 'Dominante non salta generazioni; recessivo sì.', 'Consanguineità: più rischio di malattie recessive.'],
        )

    # 15. malattie genetiche
    malattie = [
        ('La fibrosi cistica è una malattia:', 'Recessiva autosomica', ['Dominante autosomica', 'Legata al cromosoma Y', 'Infettiva'],
         'Colpisce le ghiandole che producono muco e secreti.'),
        ('L\'anemia falciforme è causata da:', 'Una mutazione dell\'emoglobina', ['Una carenza di ferro', 'Un\'infezione', 'Una carenza vitaminica'],
         'I globuli rossi assumono la forma a falce.'),
        ('La sindrome di Down è dovuta a:', 'Una copia in più del cromosoma 21', ['Una mutazione del cromosoma X', 'Una carenza di iodio', 'Un\'infezione virale'],
         'È una trisomia, spesso per non disgiunzione in meiosi.'),
        ('La sindrome di Turner riguarda:', 'Una femmina con un solo cromosoma X', ['Un maschio con XXY', 'Una trisomia 21', 'Una mutazione mitocondriale'],
         'Il cariotipo è 45, X.'),
        ('La sindrome di Klinefelter è:', 'Un maschio con cariotipo XXY', ['Una femmina X0', 'Una trisomia 13', 'Un maschio XY normale'],
         'Può causare infertilità e tratti fisici caratteristici.'),
        ('La fenilchetonuria è:', 'Una malattia metabolica recessiva', ['Una malattia infettiva', 'Una malattia legata al cromosoma Y', 'Una carenza di ferro'],
         'Va evitata la fenilalanina nella dieta.'),
        ('Una malattia genetica dominante si trasmette:', 'Da un genitore malato a metà dei figli', ['Solo da portatori sani', 'Solo ai maschi', 'Mai'],
         'Basta un allele dominante mutato.'),
        ('Lo screening neonatale serve a:', 'Individuare precocemente malattie metaboliche', ['Determinare il sesso', 'Calcolare l\'altezza', 'Prevenire le infezioni'],
         'Permette di iniziare presto la terapia.'),
        ('La consulenza genetica aiuta a:', 'Valutare il rischio riproduttivo', ['Curare ogni malattia', 'Cambiare il DNA', 'Determinare il sesso del bambino'],
         'Analizza l\'albero genealogico e i test disponibili.'),
        ('Le malattie multifattoriali dipendono da:', 'Più geni e fattori ambientali', ['Un solo gene', 'Solo l\'ambiente', 'Solo il sesso'],
         'Per esempio diabete di tipo 2 e ipertensione.'),
    ]
    for domanda, giusta, sbagliate, spiegazione in malattie:
        arg.scelta(
            domanda,
            [giusta] + sbagliate,
            giusta,
            spiegazione,
            ['Fibrosi cistica e PKU sono recessive.', 'Trisomia 21: sindrome di Down.', 'Dominante: un genitore malato, metà dei figli.'],
        )

    # 16. selezione e variabilità
    variabilita = [
        ('La variabilità genetica di una popolazione aumenta con:', 'Mutazioni e riproduzione sessuata',
         ['Clonazione', 'Consanguineità', 'Poche nascite'],
         'Ricombinazione e fecondazione casuale rimescolano gli alleli.'),
        ('La deriva genetica è:', 'Un cambiamento casuale delle frequenze alleliche', ['Una selezione direzionale', 'Una mutazione puntiforme', 'Un incrocio programmato'],
         'Ha effetti forti nelle popolazioni piccole.'),
        ('L\'effetto del fondatore si ha quando:', 'Un piccolo gruppo colonizza un nuovo ambiente',
         ['Una popolazione è molto grande', 'Si incrociano specie diverse', 'Tutti gli individui sono omozigoti'],
         'La nuova popolazione ha frequenze alleliche non rappresentative.'),
        ('La selezione naturale favorisce:', 'I fenotipi più adatti all\'ambiente', ['Gli individui più grandi sempre', 'I genotipi rari', 'Tutti allo stesso modo'],
         'Dipende dall\'ambiente e cambia nel tempo.'),
        ('Un collo di bottiglia genetico:', 'Riduce la variabilità della popolazione', ['La aumenta', 'Non ha effetti', 'Raddoppia il numero di alleli'],
         'Pochi individui sopravvivono e trasmettono solo parte degli alleli.'),
        ('Il flusso genico è:', 'Lo scambio di geni fra popolazioni', ['Una mutazione spontanea', 'Una selezione artificiale', 'Una deriva casuale'],
         'Migrazioni e incroci mescolano gli alleli.'),
        ('L\'inbreeding aumenta:', 'L\'omozigosità', ['La variabilità', 'Le mutazioni', 'Il numero di alleli'],
         'Più alleli uguali significa più malattie recessive.'),
        ('La fitness di un individuo misura:', 'La sua capacità di lasciare discendenti', ['La sua forza fisica', 'La sua altezza', 'Il suo peso'],
         'È il contributo riproduttivo alla generazione successiva.'),
        ('Una popolazione in equilibrio di Hardy-Weinberg:', 'Mantiene costanti le frequenze alleliche',
         ['Cambia ogni generazione', 'Perde alleli', 'Aumenta sempre di numero'],
         'Servono assenza di selezione, mutazioni, migrazioni e deriva.'),
        ('La selezione artificiale è operata da:', 'Esseri umani che scelgono i riproduttori', ['L\'ambiente naturale', 'Le mutazioni casuali', 'La deriva genetica'],
         'Ha prodotto razze e varietà domestiche.'),
    ]
    for domanda, giusta, sbagliate, spiegazione in variabilita:
        arg.scelta(
            domanda,
            [giusta] + sbagliate,
            giusta,
            spiegazione,
            ['Deriva, flusso genico, mutazioni, selezione.', 'Hardy-Weinberg: frequenze costanti senza forze evolutive.', 'L\'inbreeding aumenta l\'omozigosità.'],
        )

    # 18. probabilità che più figli siano tutti maschi
    for i, figli in enumerate(b.campione([2, 3, 4, 5, 6, 7, 8, 9], 8)):
        percentuale = round(100 / 2 ** figli, 2)
        arg.quantita(
            f'Qual è la probabilità, in percentuale, che {numero_it(figli)} figli siano tutti maschi?',
            percentuale, '%',
            [round(100 / figli, 2), round(50 / figli, 2), round(100 / 2 ** (figli - 1), 2), round(100 / (2 * figli), 2)],
            f'Ogni figlio ha probabilità 1/2: (1/2)^{numero_it(figli)} = 1/{numero_it(2 ** figli)}, cioè {numero_it(percentuale)}%.',
            ['Le nascite sono eventi indipendenti.', f'(1/2)^{numero_it(figli)}.', f'In percentuale: {numero_it(percentuale)}%.'],
            forma(i),
        )

    # 19. cromosomi e cariotipo
    cariotipo = [
        ('Il cariotipo è:', 'L\'insieme dei cromosomi di una cellula', ['Il numero di geni', 'La forma del nucleo', 'Il DNA mitocondriale'],
         'Si rappresenta ordinando i cromosomi per coppie.'),
        ('Nell\'uomo il cariotipo normale è:', '46 cromosomi, 23 coppie', ['23 cromosomi', '48 cromosomi', '46 coppie'],
         '22 coppie di autosomi e una coppia di cromosomi sessuali.'),
        ('Un\'aneuploidia è:', 'La presenza di un cromosoma in più o in meno', ['Una mutazione puntiforme', 'Un cromosoma rotto', 'Una duplicazione genica'],
         'Deriva da errori nella separazione dei cromosomi.'),
        ('La trisomia è:', 'Tre copie di un cromosoma', ['Una copia sola', 'Due copie', 'Quattro copie'],
         'Per esempio la trisomia 21.'),
        ('La monosomia è:', 'Una sola copia di un cromosoma', ['Tre copie', 'Quattro copie', 'Nessuna copia'],
         'La monosomia del cromosoma X dà la sindrome di Turner.'),
        ('Una traslocazione è:', 'Il trasferimento di un pezzo di cromosoma su un altro', ['La perdita di un nucleotide', 'La duplicazione del DNA', 'La separazione dei cromatidi'],
         'Può alterare l\'espressione dei geni vicini.'),
        ('Una delezione cromosomica è:', 'La perdita di un segmento di cromosoma', ['L\'aggiunta di un segmento', 'Lo scambio fra omologhi', 'La duplicazione del centromero'],
         'Può eliminare uno o più geni.'),
        ('L\'amniocentesi serve a:', 'Analizzare i cromosomi del feto', ['Curare le malattie genetiche', 'Determinare il gruppo sanguigno', 'Aumentare la fertilità'],
         'Si preleva liquido amniotico con cellule fetali.'),
        ('La non disgiunzione avviene:', 'Durante la meiosi o la mitosi', ['Durante la trascrizione', 'Durante la traduzione', 'Durante la replicazione del DNA'],
         'I cromosomi non si separano correttamente.'),
        ('Il cariotipo si ottiene:', 'Bloccando le cellule in metafase', ['Durante l\'anafase', 'In interfase', 'Solo nei gameti'],
         'I cromosomi condensati sono visibili al microscopio.'),
        ('Le coppie di autosomi nell\'uomo sono:', '22', ['23', '21', '46'],
         'La ventitreesima coppia è quella sessuale.'),
        ('La sindrome di Edwards è:', 'Una trisomia del cromosoma 18', ['Una monosomia del 21', 'Una trisomia del 13', 'Un\'alterazione del cromosoma Y'],
         'È una condizione rara e grave.'),
    ]
    for domanda, giusta, sbagliate, spiegazione in cariotipo:
        arg.scelta(
            domanda,
            [giusta] + sbagliate,
            giusta,
            spiegazione,
            ['Cariotipo: cromosomi ordinati in coppie.', 'Aneuploidie: numero anomalo di cromosomi.', 'Traslocazioni e delezioni riguardano segmenti.'],
        )

    return arg
