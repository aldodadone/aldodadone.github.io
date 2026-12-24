"""Altri esercizi di biologia: sei argomenti, con tabelle e calcoli.

Le domande sulle definizioni usano le altre voci della stessa tabella come
distrattori: sono termini veri dello stesso campo, non frasi scritte apposta
per l'esercizio. Nei gruppi di calcolo la quinta opzione segue la regola delle
scienze (una volta su cinque è davvero la risposta).
"""

from articoli import con_articolo, maiuscola
from comune import numero_it


def q(arg, i, domanda, valore, unita, distrattori, spiegazione, passaggi):
    arg.quantita(
        domanda, valore, unita, distrattori, spiegazione, passaggi,
        'completamento' if i % 3 == 0 else 'scelta',
    )


def quattro(righe, k, indice, giusta):
    """Quattro voci diverse dalla risposta, prese dalle altre righe."""
    out = []
    for passo in range(1, len(righe) + 1):
        valore = righe[(k + passo) % len(righe)][indice]
        if valore != giusta and valore not in out:
            out.append(valore)
        if len(out) == 4:
            break
    return out


def tabella(arg, righe, domanda, rovescio, dettaglio, passi):
    """Tre domande per voce: la definizione, il nome e il dettaglio."""
    for k, (voce, cosa, extra) in enumerate(righe):
        nota = f'{maiuscola(con_articolo(voce))} {cosa}. {maiuscola(extra)}.'
        altre = quattro(righe, k, 1, cosa)
        if len(altre) == 4:
            arg.scelta_quinta(domanda(voce), cosa, altre, nota, passi)
        altri_nomi = quattro(righe, k, 0, voce)
        if len(altri_nomi) == 4:
            arg.scelta_quinta(rovescio(cosa), voce, altri_nomi, nota, passi)
        altri_extra = quattro(righe, k, 2, extra)
        if len(altri_extra) == 4:
            arg.scelta_quinta(dettaglio(voce), extra, altri_extra, nota, passi)


def aggiungi(b):
    # ---------------- biomolecole ----------------
    arg = b.argomento_esistente('biomolecole')
    biomolecole = [
        ('carboidrati', 'sono la principale fonte rapida di energia', 'si chiamano anche glucidi'),
        ('monosaccaridi', 'sono zuccheri semplici come il glucosio', 'non si possono idrolizzare in zuccheri più piccoli'),
        ('disaccaridi', 'sono formati da due monosaccaridi', 'il saccarosio è glucosio più fruttosio'),
        ('polisaccaridi', 'sono lunghe catene di zuccheri semplici', 'amido, glicogeno e cellulosa sono polisaccaridi'),
        ('glucosio', 'è lo zucchero usato dalle cellule per ricavare energia', 'ha formula C₆H₁₂O₆'),
        ('glicogeno', 'è la riserva di zuccheri degli animali', 'si accumula nel fegato e nei muscoli'),
        ('amido', 'è la riserva di zuccheri delle piante', 'si trova in patate, riso e cereali'),
        ('cellulosa', 'è il materiale della parete delle cellule vegetali', 'l’uomo non riesce a digerirla'),
        ('lipidi', 'sono riserve di energia e formano le membrane', 'sono insolubili in acqua'),
        ('trigliceridi', 'sono grassi e oli formati da glicerolo e acidi grassi', 'immagazzinano molta energia per grammo'),
        ('fosfolipidi', 'costituiscono il doppio strato delle membrane', 'hanno una testa idrofila e due code idrofobe'),
        ('steroidi', 'sono lipidi con quattro anelli di carbonio', 'il colesterolo è il capostipite degli ormoni steroidei'),
        ('proteine', 'sono catene di amminoacidi con molte funzioni', 'costituiscono enzimi, ormoni e strutture cellulari'),
        ('amminoacidi', 'sono le unità costitutive delle proteine', 'ne esistono venti tipi diversi'),
        ('legame peptidico', 'unisce due amminoacidi', 'si forma per eliminazione di una molecola d’acqua'),
        ('enzimi', 'accelerano le reazioni senza consumarsi', 'sono proteine con un sito attivo specifico'),
        ('sito attivo', 'è la parte dell’enzima che lega il substrato', 'la sua forma decide quale reazione avviene'),
        ('denaturazione', 'è la perdita della forma attiva di una proteina', 'avviene per calore o pH estremi'),
        ('acidi nucleici', 'conservano e trasmettono l’informazione genetica', 'DNA e RNA sono acidi nucleici'),
        ('DNA', 'contiene le istruzioni ereditarie della cellula', 'ha una struttura a doppia elica'),
        ('RNA', 'partecipa alla sintesi delle proteine', 'è di solito a singolo filamento'),
        ('nucleotide', 'è l’unità del DNA e dell’RNA', 'è formato da zucchero, fosfato e base azotata'),
        ('basi azotate', 'sono le lettere del codice genetico', 'adenina, timina, guanina e citosina nel DNA'),
        ('ATP', 'è la moneta energetica della cellula', 'si forma da ADP e fosfato'),
        ('acqua', 'è il solvente delle reazioni cellulari', 'è una molecola polare'),
        ('vitamine', 'sono sostanze che aiutano gli enzimi', 'molte non sono prodotte dall’organismo'),
    ]
    tabella(
        arg, biomolecole,
        lambda v: f'Che cosa caratterizza {con_articolo(v)} fra le biomolecole?',
        lambda c: f'Quale biomolecola o struttura corrisponde a «{c}»?',
        lambda v: f'Quale dettaglio è giusto per {con_articolo(v)}?',
        ['Si riconosce la biomolecola dalla sua funzione.', 'Zuccheri: energia rapida; lipidi: riserva e membrane; proteine: strutture e enzimi.', 'DNA e RNA conservano e trasmettono l’informazione.'],
    )

    for i, (grammi, tipo, kcal) in enumerate([(20, 'carboidrati', 4), (50, 'carboidrati', 4), (10, 'grassi', 9),
                                               (30, 'proteine', 4), (15, 'grassi', 9), (80, 'carboidrati', 4),
                                               (25, 'proteine', 4), (5, 'grassi', 9), (60, 'carboidrati', 4),
                                               (12, 'grassi', 9), (45, 'proteine', 4), (8, 'grassi', 9),
                                               (100, 'carboidrati', 4), (35, 'proteine', 4), (18, 'grassi', 9)]):
        q(arg, i, f'{numero_it(grammi)} g di {tipo} forniscono quante chilocalorie? (4 kcal/g per carboidrati e proteine, 9 kcal/g per i grassi)',
          grammi * kcal, 'kcal', [grammi * 4, grammi * 9, round(grammi * kcal / 2, 2), grammi + kcal],
          f'Si moltiplica la massa per il potere calorico: {numero_it(grammi)} · {numero_it(kcal)} = {numero_it(grammi * kcal)} kcal.',
          ['Ogni grammo di nutriente dà una certa energia.', f'Qui sono {numero_it(kcal)} kcal per grammo.', f'Si ottengono {numero_it(grammi * kcal)} kcal.'])

    for i, n in enumerate([2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 25, 30, 50, 100, 150]):
        q(arg, i, f'Quanti legami peptidici si formano unendo {numero_it(n)} amminoacidi?',
          n - 1, 'legami', [n, n + 1, n // 2 if n > 1 else 1, 2 * n],
          f'Con {numero_it(n)} amminoacidi in catena servono {numero_it(n - 1)} legami peptidici.',
          ['Ogni legame unisce due amminoacidi.', 'Il numero di legami è uno in meno degli amminoacidi.', f'Servono {numero_it(n - 1)} legami.'])

    for i, n in enumerate([10, 20, 50, 100, 200, 500, 1000, 1500, 3000, 5000, 10000, 20000, 30000, 40000, 60000]):
        q(arg, i, f'Quanti nucleotidi in tutto contiene una molecola di DNA con {numero_it(n)} coppie di basi?',
          2 * n, 'nucleotidi', [n, n // 2, 3 * n, 4 * n],
          f'In una doppia elica ogni coppia ha due basi: {numero_it(n)} · 2 = {numero_it(2 * n)} nucleotidi.',
          ['La doppia elica ha due filamenti.', 'Ogni coppia di basi ha un nucleotide per filamento.', f'Ci sono {numero_it(2 * n)} nucleotidi.'])

    for i, moli in enumerate([0.5, 1, 2, 3, 5, 0.25, 0.1, 4, 10, 6, 8, 0.75, 1.5, 2.5, 12]):
        q(arg, i, f'Quanta energia si ricava ossidando completamente {numero_it(moli)} mol di glucosio? (686 kcal/mol)',
          round(moli * 686, 2), 'kcal', [round(moli, 2), round(moli * 686 / 2, 2), round(moli * 686 * 2, 2), 686],
          f'L’energia totale è moli per energia per mole: {numero_it(moli)} · 686 = {numero_it(round(moli * 686, 2))} kcal.',
          ['Ogni mole di glucosio libera 686 kcal.', f'{numero_it(moli)} · 686.', f'Si ottengono {numero_it(round(moli * 686, 2))} kcal.'])

    # ---------------- cellula ----------------
    arg = b.argomento_esistente('cellula')
    cellula = [
        ('membrana plasmatica', 'delimita la cellula e regola gli scambi', 'è formata da un doppio strato di fosfolipidi'),
        ('nucleo', 'contiene il DNA della cellula eucariote', 'è delimitato da un doppio involucro con pori'),
        ('nucleolo', 'assembla le subunità dei ribosomi', 'si trova dentro il nucleo'),
        ('mitocondrio', 'produce ATP con la respirazione cellulare', 'ha una membrana interna con creste'),
        ('cloroplasto', 'svolge la fotosintesi', 'contiene clorofilla e tilacoidi'),
        ('reticolo endoplasmatico rugoso', 'sintetizza le proteine da esportare', 'è ricoperto di ribosomi'),
        ('reticolo endoplasmatico liscio', 'sintetizza lipidi e detossifica', 'non ha ribosomi sulla superficie'),
        ('apparato di Golgi', 'modifica e smista le proteine', 'forma vescicole di secrezione'),
        ('lisosoma', 'demolisce materiale estraneo e organuli vecchi', 'contiene enzimi digestivi'),
        ('perossisoma', 'smaltisce perossidi tossici', 'contiene la catalasi'),
        ('vacuolo', 'conserva acqua e sostanze, dà turgore', 'nelle piante è molto grande'),
        ('citoscheletro', 'sostiene la cellula e permette i movimenti interni', 'è fatto di microtubuli e microfilamenti'),
        ('ribosoma', 'sintetizza le proteine', 'è formato da RNA e proteine'),
        ('centriolo', 'organizza il fuso mitotico', 'si trova nelle cellule animali'),
        ('parete cellulare', 'dà forma e sostegno alla cellula vegetale', 'è fatta di cellulosa'),
        ('flagello', 'permette il movimento della cellula', 'è lungo e si muove a frusta'),
        ('ciglia', 'spostano liquidi o muovono la cellula', 'sono corte e numerose'),
        ('procariote', 'è una cellula senza nucleo delimitato', 'il DNA è libero nel citoplasma'),
        ('eucariote', 'è una cellula con nucleo e organuli', 'comprende animali, piante e funghi'),
        ('mitosi', 'produce due cellule identiche alla madre', 'si usa per crescere e riparare i tessuti'),
        ('meiosi', 'produce quattro cellule aploidi diverse', 'avviene nella formazione dei gameti'),
        ('interfase', 'prepara la cellula alla divisione', 'comprende la replicazione del DNA'),
        ('apoptosi', 'è la morte cellulare programmata', 'non provoca infiammazione'),
        ('cellula staminale', 'è indifferenziata e può specializzarsi', 'può dividersi più volte'),
        ('plasmodesmi', 'mettono in comunicazione cellule vegetali vicine', 'attraversano la parete cellulare'),
        ('teoria cellulare', 'afferma che tutti gli esseri viventi sono fatti di cellule', 'ogni cellula deriva da una cellula preesistente'),
    ]
    tabella(
        arg, cellula,
        lambda v: f'Che cosa caratterizza {con_articolo(v)} nella cellula?',
        lambda c: f'Quale struttura o processo ha questa funzione: «{c}»?',
        lambda v: f'Quale caratteristica è giusta per {con_articolo(v)}?',
        ['Ogni organulo ha una funzione precisa.', 'La mitosi produce due cellule identiche; la meiosi quattro aploidi.', 'La teoria cellulare vale per tutti gli organismi.'],
    )

    for i, (immagine, ingrandimento) in enumerate([(20, 500), (40, 1000), (5, 100), (50, 400), (15, 1500),
                                                   (8, 200), (30, 600), (12, 300), (60, 250), (25, 800),
                                                   (10, 400), (45, 900), (6, 50), (35, 700), (100, 2000)]):
        q(arg, i, f'Al microscopio una struttura appare larga {numero_it(immagine)} µm con un ingrandimento di {numero_it(ingrandimento)}×. Quanto misura in realtà?',
          round(immagine / ingrandimento, 4), 'µm', [round(immagine * ingrandimento, 2), round(ingrandimento / immagine, 2), round(immagine / (ingrandimento * 2), 4), round(immagine / 1000, 4)],
          f'La misura reale è l’immagine divisa per l’ingrandimento: {numero_it(immagine)} : {numero_it(ingrandimento)} = {numero_it(round(immagine / ingrandimento, 4))} µm.',
          ['Ingrandire vuol dire moltiplicare le dimensioni.', f'Si divide per {numero_it(ingrandimento)}.', f'La misura reale è {numero_it(round(immagine / ingrandimento, 4))} µm.'])

    for i, (reale, ingrandimento) in enumerate([(10, 400), (5, 1000), (2, 500), (20, 100), (50, 50), (8, 250),
                                                (15, 200), (30, 300), (4, 1500), (12, 600)]):
        q(arg, i, f'Una cellula è larga {numero_it(reale)} µm. Quanto appare grande con un ingrandimento di {numero_it(ingrandimento)}×?',
          reale * ingrandimento, 'µm', [round(reale / ingrandimento, 6), reale + ingrandimento, round(reale * ingrandimento / 2, 2), reale],
          f'La misura apparente è la misura reale per l’ingrandimento: {numero_it(reale)} · {numero_it(ingrandimento)} = {numero_it(reale * ingrandimento)} µm.',
          ['Si moltiplica per l’ingrandimento.', f'{numero_it(reale)} · {numero_it(ingrandimento)}.', f'Appare larga {numero_it(reale * ingrandimento)} µm.'])

    for i, (minuti, generazione) in enumerate([(30, 15), (60, 20), (120, 30), (90, 10), (240, 60), (45, 15),
                                               (180, 20), (300, 50), (100, 25), (150, 30), (200, 40), (400, 50)]):
        divisioni = minuti // generazione
        q(arg, i, f'Un batterio si divide ogni {numero_it(generazione)} minuti. In {numero_it(minuti)} minuti quante generazioni ci sono?',
          divisioni, 'generazioni', [minuti // generazione + 1, minuti - generazione, generazione, divisioni * 2],
          f'Il numero di generazioni è il tempo diviso il tempo di generazione: {numero_it(minuti)} : {numero_it(generazione)} = {numero_it(divisioni)}.',
          ['Ogni divisione richiede un tempo di generazione.', f'{numero_it(minuti)} : {numero_it(generazione)}.', f'Ci sono {numero_it(divisioni)} generazioni.'])

    for i, raggio in enumerate([1, 2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 25, 30, 40, 50]):
        q(arg, i, f'Quanto vale la superficie di una cellula sferica di raggio {numero_it(raggio)} µm? (π = 3,14)',
          round(4 * 3.14 * raggio ** 2, 2), 'µm²', [round(3.14 * raggio ** 2, 2), round(4 * 3.14 * raggio ** 3 / 3, 2), round(4 * 3.14 * raggio, 2), round(2 * 3.14 * raggio, 2)],
          f'La superficie della sfera è 4πr² = 4 · 3,14 · {numero_it(raggio)}² = {numero_it(round(4 * 3.14 * raggio ** 2, 2))} µm².',
          ['Superficie della sfera: 4πr².', f'r² = {numero_it(raggio ** 2)}.', f'La superficie è {numero_it(round(4 * 3.14 * raggio ** 2, 2))} µm².'])

    # ---------------- membrana ----------------
    arg = b.argomento_esistente('membrana')
    membrana = [
        ('fosfolipide', 'è la molecola base della membrana', 'ha una testa idrofila e due code idrofobe'),
        ('testa idrofila', 'ama l’acqua e sta verso l’esterno della membrana', 'contiene il gruppo fosfato'),
        ('code idrofobe', 'respingono l’acqua e stanno all’interno', 'sono formate da acidi grassi'),
        ('proteina di membrana', 'svolge il trasporto o la segnalazione', 'può attraversare tutto il doppio strato'),
        ('colesterolo', 'regola la fluidità della membrana animale', 'si inserisce fra i fosfolipidi'),
        ('glicoproteina', 'serve al riconoscimento fra cellule', 'ha una parte zuccherina rivolta all’esterno'),
        ('diffusione semplice', 'porta le molecole piccole da più a meno concentrato', 'non consuma ATP'),
        ('diffusione facilitata', 'usa proteine canale o trasportatrici', 'avviene secondo gradiente senza ATP'),
        ('osmosi', 'è il passaggio di acqua attraverso la membrana', 'va dalla soluzione meno concentrata a quella più concentrata'),
        ('trasporto attivo', 'muove sostanze contro il gradiente usando ATP', 'consuma energia'),
        ('pompa sodio-potassio', 'sposta Na⁺ fuori e K⁺ dentro la cellula', 'consuma una molecola di ATP per ciclo'),
        ('endocitosi', 'introduce materiale nella cellula con vescicole', 'la membrana si invagina'),
        ('esocitosi', 'espelle materiale con vescicole', 'la vescicola si fonde con la membrana'),
        ('fagocitosi', 'ingloba particelle solide', 'tipica dei globuli bianchi'),
        ('pinocitosi', 'ingloba liquidi e sostanze disciolte', 'forma piccole vescicole'),
        ('canale ionico', 'lascia passare ioni specifici', 'può aprirsi o chiudersi in risposta a segnali'),
        ('acquaporina', 'fa passare l’acqua più velocemente', 'è una proteina di membrana'),
        ('recettore', 'riconosce una molecola segnale', 'trasmette il segnale dentro la cellula'),
        ('giunzione stretta', 'sigilla lo spazio fra cellule vicine', 'impedisce il passaggio di sostanze'),
        ('desmosoma', 'tiene unite le cellule meccanicamente', 'si trova in tessuti sottoposti a trazione'),
        ('giunzione comunicante', 'mette in contatto i citoplasmi di cellule vicine', 'lascia passare piccoli ioni'),
        ('soluzione isotonica', 'ha la stessa concentrazione del citoplasma', 'la cellula non cambia volume'),
        ('soluzione ipotonica', 'ha meno soluto del citoplasma', 'la cellula tende a gonfiarsi'),
        ('soluzione ipertonica', 'ha più soluto del citoplasma', 'la cellula tende a raggrinzirsi'),
        ('plasmolisi', 'è il distacco della membrana dalla parete vegetale', 'avviene in ambiente ipertonico'),
        ('emolisi', 'è la rottura dei globuli rossi per troppa acqua', 'avviene in ambiente ipotonico'),
    ]
    tabella(
        arg, membrana,
        lambda v: f'Che cosa caratterizza {con_articolo(v)} nella membrana o nel trasporto?',
        lambda c: f'Quale struttura o processo corrisponde a «{c}»?',
        lambda v: f'Quale dettaglio è vero per {con_articolo(v)}?',
        ['La membrana è un doppio strato di fosfolipidi con proteine.', 'Il trasporto passivo segue il gradiente, quello attivo consuma ATP.', 'Osmosi, endocitosi ed esocitosi sono movimenti di acqua e vescicole.'],
    )

    for i, ioni in enumerate([3, 6, 9, 12, 15, 30, 45, 60, 90, 120, 150, 300, 600, 30, 9]):
        q(arg, i, f'La pompa sodio-potassio consuma una molecola di ATP per spostare 3 ioni Na⁺. Quante molecole di ATP servono per spostare {numero_it(ioni)} ioni Na⁺?',
          ioni // 3, 'ATP', [ioni, ioni // 3 * 2, ioni * 3, ioni // 2],
          f'Servono 3 ioni per ogni ATP: {numero_it(ioni)} : 3 = {numero_it(ioni // 3)} molecole di ATP.',
          ['Ogni ciclo della pompa consuma un ATP e sposta 3 ioni.', f'{numero_it(ioni)} : 3.', f'Servono {numero_it(ioni // 3)} ATP.'])

    for i, (moli, litri) in enumerate([(0.01, 0.5), (0.02, 1), (0.005, 0.25), (0.1, 2), (0.05, 1),
                                      (0.2, 4), (0.004, 0.1), (0.03, 1.5), (0.15, 3), (0.008, 0.2),
                                      (0.5, 5), (0.06, 2), (0.012, 0.4), (0.25, 2.5), (0.09, 3)]):
        q(arg, i, f'Una soluzione contiene {numero_it(moli)} mol di soluto in {numero_it(litri)} L. Qual è la sua concentrazione?',
          round(moli / litri, 3), 'mol/L', [round(litri / moli, 3), round(moli * litri, 3), round(moli / litri / 2, 3), round(moli / (litri * 10), 4)],
          f'La concentrazione è moli diviso litri: {numero_it(moli)} : {numero_it(litri)} = {numero_it(round(moli / litri, 3))} mol/L.',
          ['La concentrazione è moli per litro.', f'{numero_it(moli)} : {numero_it(litri)}.', f'Vale {numero_it(round(moli / litri, 3))} mol/L.'])

    for i, (c1, v1, v2) in enumerate([(0.2, 0.1, 0.2), (0.4, 0.05, 0.2), (0.5, 0.2, 1), (0.1, 0.5, 1),
                                      (0.8, 0.1, 0.8), (0.3, 0.2, 0.6), (0.6, 0.1, 0.3), (0.2, 0.25, 0.5),
                                      (1, 0.1, 0.5), (0.4, 0.25, 1), (0.9, 0.1, 0.9), (0.5, 0.4, 2)]):
        q(arg, i, f'Si diluiscono {numero_it(v1)} L di soluzione {numero_it(c1)} mol/L fino a {numero_it(v2)} L. Qual è la concentrazione finale?',
          round(c1 * v1 / v2, 3), 'mol/L', [round(c1 * v2 / v1, 3), c1, round(c1 * v1 / v2 * 2, 3), round(c1 * v1 / v2 / 2, 3)],
          f'Le moli restano {numero_it(round(c1 * v1, 3))}: la concentrazione finale è {numero_it(round(c1 * v1, 3))} : {numero_it(v2)} = {numero_it(round(c1 * v1 / v2, 3))} mol/L.',
          ['Diluire non cambia il numero di moli.', f'Moli = {numero_it(round(c1 * v1, 3))}.', f'La concentrazione è {numero_it(round(c1 * v1 / v2, 3))} mol/L.'])

    direzioni = [
        ('La cellula è in soluzione ipotonica. L’acqua:', 'entra nella cellula', ['esce dalla cellula', 'non si muove', 'viene espulsa con ATP'], 'Fuori c’è meno soluto: l’acqua entra per osmosi.'),
        ('La cellula è in soluzione ipertonica. L’acqua:', 'esce dalla cellula', ['entra nella cellula', 'non si muove', 'viene trasportata con ATP'], 'Fuori c’è più soluto: l’acqua esce.'),
        ('Il sodio è più concentrato fuori che dentro. La pompa sodio-potassio:', 'lo sposta fuori consumando ATP', ['lo lascia entrare passivamente', 'lo sposta dentro senza ATP', 'non lo sposta'], 'La pompa lavora contro il gradiente.'),
        ('L’ossigeno è più concentrato fuori che dentro. L’ossigeno:', 'entra per diffusione semplice', ['entra consumando ATP', 'esce per osmosi', 'non attraversa la membrana'], 'È una molecola piccola e apolare: passa per diffusione.'),
        ('Il glucosio entra in una cellula intestinale contro il suo gradiente:', 'con trasporto attivo', ['per diffusione semplice', 'per osmosi', 'senza consumare energia'], 'Serve energia e una proteina trasportatrice.'),
    ]
    for i, (domanda, giusta, sbagliate, nota) in enumerate(direzioni):
        arg.scelta(domanda, [giusta] + sbagliate, giusta, nota,
                   ['Si confrontano concentrazioni dentro e fuori.', 'L’acqua va dove il soluto è più concentrato.', f'La risposta è: {giusta}.'])

    # ---------------- metabolismo ed energia ----------------
    arg = b.argomento_esistente('metabolismo')
    metabolismo = [
        ('glicolisi', 'demolisce il glucosio in piruvato nel citoplasma', 'dà una piccola quantità di ATP'),
        ('respirazione cellulare', 'ricava energia dal glucosio usando ossigeno', 'avviene nei mitocondri'),
        ('fermentazione lattica', 'trasforma il piruvato in acido lattico', 'avviene nei muscoli sotto sforzo'),
        ('fermentazione alcolica', 'trasforma il piruvato in etanolo e CO₂', 'la usano i lieviti'),
        ('ciclo di Krebs', 'demolisce l’acetil-CoA liberando CO₂ ed elettroni', 'avviene nella matrice mitocondriale'),
        ('catena di trasporto degli elettroni', 'trasferisce elettroni all’ossigeno producendo ATP', 'si trova sulla membrana interna del mitocondrio'),
        ('chemiosmosi', 'usa il gradiente di protoni per fare ATP', 'sfrutta l’ATP sintasi'),
        ('NADH', 'trasporta elettroni alla catena respiratoria', 'si forma nelle ossidazioni'),
        ('acetil-CoA', 'entra nel ciclo di Krebs', 'deriva dal piruvato'),
        ('fotosintesi', 'trasforma luce, acqua e CO₂ in zuccheri', 'avviene nei cloroplasti'),
        ('fase luminosa', 'produce ATP, NADPH e ossigeno', 'usa la luce e l’acqua'),
        ('ciclo di Calvin', 'fissa la CO₂ in zuccheri', 'non richiede luce direttamente'),
        ('clorofilla', 'assorbe la luce per la fotosintesi', 'riflette il verde'),
        ('enzima', 'abbassa l’energia di attivazione di una reazione', 'è specifico per il suo substrato'),
        ('energia di attivazione', 'è la barriera da superare perché la reazione parta', 'gli enzimi la abbassano'),
        ('inibizione competitiva', 'occupa il sito attivo dell’enzima', 'somiglia al substrato'),
        ('catabolismo', 'demolisce molecole liberando energia', 'la respirazione è catabolica'),
        ('anabolismo', 'costruisce molecole consumando energia', 'la fotosintesi è anabolica'),
        ('ossidazione', 'perde elettroni', 'aumenta il numero di ossidazione'),
        ('riduzione', 'acquista elettroni', 'diminuisce il numero di ossidazione'),
        ('piruvato', 'è il prodotto finale della glicolisi', 'ha tre atomi di carbonio'),
        ('ATP sintasi', 'produce ATP sfruttando il gradiente di protoni', 'è una proteina di membrana'),
        ('coenzima', 'aiuta l’enzima a funzionare', 'molte vitamine sono coenzimi'),
        ('reazione esoergonica', 'libera energia', 'ha ΔG negativo'),
        ('reazione endoergonica', 'assorbe energia', 'ha ΔG positivo'),
        ('metabolismo', 'è l’insieme delle reazioni della cellula', 'comprende catabolismo e anabolismo'),
    ]
    tabella(
        arg, metabolismo,
        lambda v: f'Che cosa caratterizza {con_articolo(v)} nel metabolismo?',
        lambda c: f'Quale processo o molecola corrisponde a «{c}»?',
        lambda v: f'Quale dettaglio è giusto per {con_articolo(v)}?',
        ['Glicolisi nel citoplasma, respirazione nei mitocondri, fotosintesi nei cloroplasti.', 'Catabolismo libera energia, anabolismo la consuma.', 'Gli enzimi abbassano l’energia di attivazione.'],
    )

    for i, glucosio in enumerate([1, 2, 3, 5, 10, 0.5, 0.25, 4, 6, 8, 12, 15, 20, 25, 30]):
        q(arg, i, f'Quante molecole di ATP si producono, al massimo, dalla respirazione di {numero_it(glucosio)} molecole di glucosio? (38 ATP per glucosio)',
          glucosio * 38, 'ATP', [glucosio * 2, glucosio * 36, glucosio * 38 / 2, glucosio],
          f'La respirazione rende circa 38 ATP per glucosio: {numero_it(glucosio)} · 38 = {numero_it(glucosio * 38)} ATP.',
          ['La glicolisi dà 2 ATP, la respirazione completa circa 38.', f'{numero_it(glucosio)} · 38.', f'Si ottengono {numero_it(glucosio * 38)} ATP.'])

    for i, glucosio in enumerate([1, 2, 3, 4, 5, 6, 10, 0.5, 8, 12, 15, 20, 0.25, 25, 30]):
        q(arg, i, f'Quante moli di ossigeno servono per ossidare completamente {numero_it(glucosio)} mol di glucosio? (6 O₂ per glucosio)',
          glucosio * 6, 'mol', [glucosio, glucosio * 12, glucosio * 6 / 2, glucosio * 3],
          f'La reazione consuma 6 mol di O₂ per mole di glucosio: {numero_it(glucosio)} · 6 = {numero_it(glucosio * 6)} mol.',
          ['C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O.', f'{numero_it(glucosio)} · 6.', f'Servono {numero_it(glucosio * 6)} mol di O₂.'])

    for i, (resa, teorica) in enumerate([(40, 100), (35, 200), (50, 80), (30, 150), (45, 60), (38, 38),
                                        (60, 120), (25, 240), (55, 110), (70, 300), (20, 500), (65, 80)]):
        q(arg, i, f'Una cellula ricava {numero_it(resa)} kcal di ATP da un glucosio che ne contiene {numero_it(teorica)}. Qual è la resa energetica?',
          round(resa / teorica * 100, 2), '%', [round(teorica / resa * 100, 2), round(resa / teorica, 4), round(resa / teorica * 200, 2), round(teorica - resa, 2)],
          f'La resa è l’energia recuperata diviso quella disponibile: {numero_it(resa)} : {numero_it(teorica)} · 100 = {numero_it(round(resa / teorica * 100, 2))}%.',
          ['La resa è un rapporto percentuale.', f'{numero_it(resa)} : {numero_it(teorica)} = {numero_it(round(resa / teorica, 4))}.', f'La resa è {numero_it(round(resa / teorica * 100, 2))}%.'])

    for i, glucosio in enumerate([1, 2, 3, 5, 8, 10, 12, 15, 20, 0.5, 0.25, 25, 30, 40, 50]):
        q(arg, i, f'Quante molecole di ATP si ottengono dalla fermentazione di {numero_it(glucosio)} molecole di glucosio? (2 ATP per glucosio)',
          glucosio * 2, 'ATP', [glucosio * 38, glucosio, glucosio * 4, glucosio * 36],
          f'La fermentazione rende solo 2 ATP per glucosio: {numero_it(glucosio)} · 2 = {numero_it(glucosio * 2)} ATP.',
          ['La fermentazione è molto meno efficiente della respirazione.', f'{numero_it(glucosio)} · 2.', f'Si ottengono {numero_it(glucosio * 2)} ATP.'])

    # ---------------- genetica molecolare ----------------
    arg = b.argomento_esistente('genetica')
    genetica = [
        ('DNA', 'conserva l’informazione genetica', 'è a doppia elica con basi appaiate'),
        ('RNA messaggero', 'porta il messaggio dal nucleo ai ribosomi', 'viene trascritto dal DNA'),
        ('RNA transfer', 'porta gli amminoacidi al ribosoma', 'ha l’anticodone'),
        ('RNA ribosomiale', 'fa parte dei ribosomi', 'è il più abbondante nella cellula'),
        ('trascrizione', 'copia il DNA in RNA', 'avviene nel nucleo'),
        ('traduzione', 'costruisce la proteina leggendo l’RNA', 'avviene sui ribosomi'),
        ('replicazione', 'duplica il DNA prima della divisione', 'è semiconservativa'),
        ('codice genetico', 'mette in relazione codoni e amminoacidi', 'è quasi universale'),
        ('codone', 'è una tripletta di basi dell’RNA messaggero', 'codifica un amminoacido o uno stop'),
        ('anticodone', 'è la tripletta complementare del transfer', 'riconosce il codone'),
        ('DNA polimerasi', 'allunga il nuovo filamento di DNA', 'corregge gli errori di appaiamento'),
        ('RNA polimerasi', 'trascrive il DNA in RNA', 'si lega al promotore'),
        ('promotore', 'è la sequenza dove inizia la trascrizione', 'viene riconosciuta dalla RNA polimerasi'),
        ('introne', 'è una parte del gene che viene rimossa', 'si toglie con lo splicing'),
        ('splicing', 'toglie gli introni e unisce gli esoni', 'avviene dopo la trascrizione'),
        ('mutazione', 'è un cambiamento nella sequenza del DNA', 'può essere silente o cambiare la proteina'),
        ('delezione', 'toglie una o più basi dal DNA', 'può spostare la lettura dei codoni'),
        ('inserzione', 'aggiunge basi al DNA', 'può spostare la lettura dei codoni'),
        ('cromosoma', 'contiene il DNA condensato con le proteine', 'negli eucarioti è lineare'),
        ('istone', 'è la proteina che impacchetta il DNA', 'forma i nucleosomi'),
        ('gene', 'è il tratto di DNA che codifica una proteina o un RNA', 'si eredita come unità'),
        ('allele', 'è una delle forme di un gene', 'può essere dominante o recessivo'),
        ('genoma', 'è l’insieme del DNA di un organismo', 'negli eucarioti è nel nucleo'),
        ('plasmidio', 'è un piccolo DNA circolare dei batteri', 'si trasferisce facilmente'),
        ('appaiamento delle basi', 'unisce A con T e G con C nel DNA', 'è tenuto da legami a idrogeno'),
        ('replicazione semiconservativa', 'conserva un filamento vecchio in ogni nuova elica', 'ogni nuova elica ha un filamento vecchio e uno nuovo'),
    ]
    tabella(
        arg, genetica,
        lambda v: f'Che cosa caratterizza {con_articolo(v)} nella genetica molecolare?',
        lambda c: f'Quale molecola o processo corrisponde a «{c}»?',
        lambda v: f'Quale dettaglio è giusto per {con_articolo(v)}?',
        ['DNA → RNA → proteina: trascrizione e traduzione.', 'A si appaia con T, G con C.', 'Le mutazioni cambiano la sequenza del DNA.'],
    )

    for i, coppie in enumerate([100, 200, 500, 1000, 2000, 5000, 10000, 100, 300, 1500, 3000, 10000, 500, 250, 4000]):
        q(arg, i, f'Quanto è lungo un tratto di DNA a doppia elica di {numero_it(coppie)} coppie di basi? (0,34 nm per coppia)',
          round(coppie * 0.34, 2), 'nm', [round(coppie / 0.34, 2), round(coppie * 3.4, 2), round(coppie * 0.34 / 2, 2), coppie],
          f'La lunghezza è il numero di coppie per 0,34 nm: {numero_it(coppie)} · 0,34 = {numero_it(round(coppie * 0.34, 2))} nm.',
          ['Ogni coppia di basi allunga la doppia elica di 0,34 nm.', f'{numero_it(coppie)} · 0,34.', f'La lunghezza è {numero_it(round(coppie * 0.34, 2))} nm.'])

    for i, (a, totale) in enumerate([(30, 100), (20, 100), (35, 100), (15, 100), (25, 100), (40, 100),
                                    (10, 100), (45, 100), (22, 100), (28, 100), (18, 100), (32, 100),
                                    (12, 100), (38, 100), (5, 100)]):
        q(arg, i, f'In una molecola di DNA l’adenina è il {numero_it(a)}% delle basi. Qual è la percentuale di timina?',
          a, '%', [100 - a, round(a / 2, 2), round(a * 2, 2), round((100 - a) / 2, 2)],
          f'L’adenina si appaia solo con la timina, quindi le due percentuali sono uguali: {numero_it(a)}%.',
          ['A si appaia con T, quindi A = T.', f'Se A è il {numero_it(a)}%, anche T è il {numero_it(a)}%.', f'La timina è il {numero_it(a)}%.'])

    for i, (a, c) in enumerate([(20, 30), (30, 20), (25, 25), (15, 35), (10, 40), (35, 15), (40, 10),
                                (28, 22), (22, 28), (5, 45)]):
        q(arg, i, f'In un DNA l’adenina è il {numero_it(a)}% e la citosina il {numero_it(c)}%. Quanto vale la percentuale di guanina?',
          c, '%', [a, 100 - a - c, round(c / 2, 2), round(100 - c, 2)],
          f'La guanina si appaia con la citosina, quindi la sua percentuale è la stessa: {numero_it(c)}%.',
          ['G si appaia con C.', f'Se C è il {numero_it(c)}%, anche G è il {numero_it(c)}%.', f'La guanina è il {numero_it(c)}%.'])

    for i, (amminoacidi, legami_idrogeno) in enumerate([(10, 27), (20, 54), (5, 12), (30, 80), (15, 40),
                                                        (25, 66), (40, 100), (8, 22), (50, 130), (12, 33),
                                                        (18, 48), (22, 60), (35, 90), (45, 120), (60, 150)]):
        q(arg, i, f'Un tratto di DNA è tenuto insieme da {numero_it(legami_idrogeno)} legami a idrogeno. Contando in media 2,5 legami per coppia, quante coppie di basi ci sono circa?',
          round(legami_idrogeno / 2.5, 2), 'coppie', [legami_idrogeno, legami_idrogeno * 2, round(legami_idrogeno / 3, 2), round(legami_idrogeno / 2, 2)],
          f'In media ogni coppia ha circa 2,5 legami a idrogeno: {numero_it(legami_idrogeno)} : 2,5 = {numero_it(round(legami_idrogeno / 2.5, 2))}.',
          ['A-T ha 2 legami, G-C ne ha 3.', 'In media si contano circa 2,5 legami per coppia.', f'Le coppie sono circa {numero_it(round(legami_idrogeno / 2.5, 2))}.'])

    for i, amminoacidi in enumerate([10, 20, 30, 50, 100, 5, 15, 25, 40, 60, 80, 120, 8, 12, 200]):
        q(arg, i, f'Quante basi dell’RNA messaggero servono per una proteina di {numero_it(amminoacidi)} amminoacidi (senza contare lo stop)?',
          3 * amminoacidi, 'basi', [amminoacidi, amminoacidi * 2, amminoacidi * 4, amminoacidi * 3 + 3],
          f'Ogni amminoacido è codificato da una tripletta: {numero_it(amminoacidi)} · 3 = {numero_it(3 * amminoacidi)} basi.',
          ['Un codone è fatto di tre basi.', f'{numero_it(amminoacidi)} · 3.', f'Servono {numero_it(3 * amminoacidi)} basi.'])

    # ---------------- ereditarietà ----------------
    arg = b.argomento_esistente('ereditarieta')
    ereditarieta = [
        ('gene dominante', 'si manifesta anche in una sola copia', 'si indica con la lettera maiuscola'),
        ('gene recessivo', 'si manifesta solo se presente in doppia copia', 'si indica con la lettera minuscola'),
        ('omozigote', 'ha i due alleli uguali', 'può essere AA oppure aa'),
        ('eterozigote', 'ha due alleli diversi', 'è Aa e può essere portatore'),
        ('genotipo', 'è l’insieme degli alleli di un individuo', 'non sempre si vede dall’esterno'),
        ('fenotipo', 'è il carattere che si osserva', 'dipende dal genotipo e dall’ambiente'),
        ('prima legge di Mendel', 'afferma che gli alleli si separano nella formazione dei gameti', 'riguarda un solo carattere'),
        ('seconda legge di Mendel', 'afferma che caratteri diversi si assortiscono indipendentemente', 'riguarda due caratteri'),
        ('quadrato di Punnett', 'prevede i genotipi dei figli di un incrocio', 'si usa con uno o due geni'),
        ('testcross', 'incrocia un individuo con un omozigote recessivo', 'serve a scoprire il genotipo'),
        ('codominanza', 'fa esprimere entrambi gli alleli', 'il gruppo AB ne è un esempio'),
        ('dominanza incompleta', 'dà un fenotipo intermedio', 'i fiori rosa da rossi per bianchi'),
        ('alleli multipli', 'sono più di due forme dello stesso gene', 'i gruppi sanguigni AB0 ne hanno tre'),
        ('carattere legato al sesso', 'sta sul cromosoma X', 'i maschi ne sono più spesso colpiti'),
        ('daltonismo', 'è l’incapacità di distinguere alcuni colori', 'è legato al cromosoma X'),
        ('emofilia', 'è una malattia della coagulazione', 'è legata al cromosoma X'),
        ('gruppo sanguigno', 'dipende dagli antigeni sulla superficie dei globuli rossi', 'AB0 e Rh sono i più noti'),
        ('malattia autosomica recessiva', 'si manifesta con due alleli malati', 'i portatori sani sono eterozigoti'),
        ('fibrosi cistica', 'è una malattia genetica recessiva', 'colpisce soprattutto i polmoni'),
        ('anemia falciforme', 'deforma i globuli rossi a falce', 'è dovuta a una mutazione dell’emoglobina'),
        ('sindrome di Down', 'è causata da una copia in più del cromosoma 21', 'si chiama trisomia 21'),
        ('albero genealogico', 'mostra come un carattere si trasmette in una famiglia', 'si usano simboli per maschi e femmine'),
        ('portatore sano', 'ha un allele malato ma non è malato', 'può trasmetterlo ai figli'),
        ('consanguineità', 'aumenta la probabilità di malattie recessive', 'i parenti condividono alleli'),
        ('eredità poligenica', 'dipende da più geni', 'altezza e colore della pelle sono esempi'),
        ('cariotipo', 'è l’insieme dei cromosomi di una cellula', 'si osserva al microscopio'),
    ]
    tabella(
        arg, ereditarieta,
        lambda v: f'Che cosa significa il termine «{v}»?',
        lambda c: f'Quale termine corrisponde a «{c}»?',
        lambda v: f'Quale dettaglio è giusto per {con_articolo(v)}?',
        ['Dominante si vede con un allele solo, recessivo con due.', 'Mendel: alleli che si separano e caratteri indipendenti.', 'Le malattie legate al sesso stanno sul cromosoma X.'],
    )

    for i, (n, dominanti) in enumerate([(4, 3), (8, 6), (12, 9), (16, 12), (20, 15), (40, 30), (100, 75),
                                        (200, 150), (10, 7.5), (6, 4.5), (24, 18), (28, 21), (32, 24),
                                        (48, 36), (60, 45)]):
        q(arg, i, f'Incrociando due eterozigoti (Aa × Aa) si attendono {numero_it(n)} figli. Quanti dovrebbero mostrare il carattere dominante?',
          dominanti, 'figli', [round(n / 4, 2), round(n / 2, 2), n, round(dominanti * 2, 2)],
          f'In Aa × Aa il dominante compare in 3/4 dei figli: {numero_it(n)} · 3/4 = {numero_it(dominanti)}.',
          ['Il quadrato di Punnett dà 3/4 con il carattere dominante.', f'{numero_it(n)} · 0,75.', f'Ci si attendono {numero_it(dominanti)} figli.'])

    for i, (n, recessivi) in enumerate([(16, 4), (32, 8), (64, 16), (100, 25), (8, 2), (20, 5), (40, 10),
                                        (48, 12), (60, 15), (24, 6), (80, 20), (12, 3), (28, 7), (36, 9), (52, 13)]):
        q(arg, i, f'Incrociando due eterozigoti (Aa × Aa) si attendono {numero_it(n)} figli. Quanti dovrebbero mostrare il carattere recessivo?',
          recessivi, 'figli', [round(n / 2, 2), round(n * 3 / 4, 2), n, round(recessivi / 2, 2)],
          f'Il recessivo compare in 1/4 dei figli: {numero_it(n)} · 1/4 = {numero_it(recessivi)}.',
          ['Il recessivo si vede solo con due alleli recessivi.', f'{numero_it(n)} · 0,25.', f'Ci si attendono {numero_it(recessivi)} figli.'])

    for i, (n, doppi_dominanti) in enumerate([(16, 9), (32, 18), (64, 36), (80, 45), (48, 27), (160, 90),
                                               (100, 56.25), (4, 2.25), (128, 72), (96, 54), (112, 63)]):
        q(arg, i, f'Incrociando due doppi eterozigoti (AaBb × AaBb) si attendono {numero_it(n)} figli. Quanti dovrebbero essere dominanti per entrambi i caratteri?',
          doppi_dominanti, 'figli', [round(n * 3 / 4, 2), round(n / 2, 2), n, round(doppi_dominanti / 2, 2)],
          f'Per due caratteri indipendenti il doppio dominante compare in 9/16 dei casi: {numero_it(n)} · 9/16 = {numero_it(doppi_dominanti)}.',
          ['Ogni carattere dà 3/4 di dominanti.', 'Per due caratteri: 3/4 · 3/4 = 9/16.', f'Ci si attendono {numero_it(doppi_dominanti)} figli.'])

    for i, (n, portatori) in enumerate([(4, 1), (8, 2), (12, 3), (20, 5), (40, 10), (100, 25), (16, 4),
                                        (24, 6), (32, 8), (60, 15), (80, 20), (200, 50)]):
        q(arg, i, f'Due portatori sani (Aa × Aa) hanno {numero_it(n)} figli. Quanti dovrebbero essere portatori sani?',
          round(n / 2, 2), 'figli', [round(n / 4, 2), round(n * 3 / 4, 2), n, portatori],
          f'Il genotipo Aa compare in metà dei figli: {numero_it(n)} : 2 = {numero_it(round(n / 2, 2))}.',
          ['Il quadrato di Punnett dà 1 AA, 2 Aa, 1 aa.', 'I portatori sono gli Aa, cioè metà dei figli.', f'Ci si attendono {numero_it(round(n / 2, 2))} portatori.'])
