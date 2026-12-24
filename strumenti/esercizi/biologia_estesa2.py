"""Altri esercizi di biologia: evoluzione, animali, piante, ecologia, microbi."""

from articoli import con_articolo
from biologia_estesa import q, tabella
from comune import numero_it


def aggiungi(b):
    # ---------------- evoluzione ----------------
    arg = b.argomento_esistente('evoluzione')
    evoluzione = [
        ('selezione naturale', 'favorisce gli individui più adatti all’ambiente', 'Darwin la propose come motore dell’evoluzione'),
        ('adattamento', 'è un carattere che migliora la sopravvivenza e la riproduzione', 'si accumula nelle generazioni'),
        ('variabilità', 'è la differenza fra gli individui di una popolazione', 'nasce dalle mutazioni e dalla ricombinazione'),
        ('mutazione', 'è la fonte primaria di nuovi alleli', 'può essere neutra, vantaggiosa o dannosa'),
        ('deriva genetica', 'è il cambiamento casuale delle frequenze alleliche', 'conta molto nelle popolazioni piccole'),
        ('flusso genico', 'è lo scambio di alleli fra popolazioni', 'avviene con la migrazione'),
        ('speciazione', 'è la formazione di nuove specie', 'richiede un isolamento riproduttivo'),
        ('isolamento geografico', 'separa una popolazione in due gruppi', 'può portare a speciazione allopatrica'),
        ('barriera riproduttiva', 'impedisce l’incrocio fra due popolazioni', 'può essere prima o dopo la fecondazione'),
        ('organi omologhi', 'hanno la stessa origine embrionale ma funzioni diverse', 'il braccio umano e l’ala di un pipistrello'),
        ('organi analoghi', 'hanno la stessa funzione ma origini diverse', 'l’ala di un insetto e quella di un uccello'),
        ('fossile', 'è una traccia di organismi del passato', 'si trova nelle rocce sedimentarie'),
        ('radiazione adattativa', 'produce molte specie da un antenato comune', 'i fringuelli di Darwin ne sono un esempio'),
        ('convergenza evolutiva', 'fa somigliare specie non imparentate', 'adattamenti simili in ambienti simili'),
        ('coevoluzione', 'fa evolvere insieme due specie che interagiscono', 'fiori e impollinatori ne sono un esempio'),
        ('selezione artificiale', 'sceglie i caratteri utili all’uomo', 'ha prodotto razze e varietà domestiche'),
        ('fitness', 'è il successo riproduttivo di un individuo', 'si misura dai figli lasciati'),
        ('pool genico', 'è l’insieme degli alleli di una popolazione', 'cambia con mutazioni, deriva e selezione'),
        ('equilibrio di Hardy-Weinberg', 'descrive una popolazione che non evolve', 'vale se non ci sono forze evolutive'),
        ('albero filogenetico', 'mostra le relazioni di parentela fra specie', 'si basa su caratteri condivisi'),
        ('cladistica', 'raggruppa gli organismi per antenati comuni', 'usa i caratteri derivati condivisi'),
        ('estinzione di massa', 'elimina molte specie in poco tempo', 'è avvenuta almeno cinque volte'),
        ('organo vestigiale', 'ha perso la sua funzione originaria', 'l’appendice umana ne è un esempio'),
        ('evoluzione divergente', 'differenzia specie da un antenato comune', 'spiega le omologie'),
        ('tempo geologico', 'è la scala dei tempi della Terra', 'si misura in milioni di anni'),
        ('paleontologia', 'studia i fossili per ricostruire la storia della vita', 'collega biologia e geologia'),
    ]
    tabella(
        arg, evoluzione,
        lambda v: f'Che cosa caratterizza {con_articolo(v)} nello studio dell’evoluzione?',
        lambda c: f'Quale concetto evolutivo corrisponde a «{c}»?',
        lambda v: f'Quale esempio o dettaglio è giusto per {con_articolo(v)}?',
        ['La selezione naturale agisce sulla variabilità già presente.', 'Deriva genetica e flusso genico cambiano le frequenze senza selezione.', 'Omologia e analogia distinguono origine e funzione.'],
    )

    for i, p in enumerate([0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 0.25, 0.75, 0.35, 0.65, 0.15, 0.85]):
        q(arg, i, f'In una popolazione la frequenza dell’allele A è {numero_it(p)}. Qual è la frequenza dell’allele a?',
          round(1 - p, 2), '', [p, round(p / 2, 2), round(2 * p, 2), round(1 - p / 2, 2)],
          f'Le due frequenze sommano a 1: p + q = 1, quindi q = 1 − {numero_it(p)} = {numero_it(round(1 - p, 2))}.',
          ['Le frequenze degli alleli sommano sempre a 1.', f'q = 1 − {numero_it(p)}.', f'q vale {numero_it(round(1 - p, 2))}.'])

    for i, p in enumerate([0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 0.25, 0.75, 0.35, 0.65, 0.15, 0.45]):
        qu = round(1 - p, 2)
        etero = round(2 * p * qu * 100, 2)
        q(arg, i, f'In una popolazione in equilibrio di Hardy-Weinberg la frequenza di A è {numero_it(p)}. Qual è la percentuale di eterozigoti?',
          etero, '%', [round(p * p * 100, 2), round(qu * qu * 100, 2), round(p * qu * 100, 2), round(etero / 2, 2)],
          f'Gli eterozigoti sono 2pq = 2 · {numero_it(p)} · {numero_it(qu)} = {numero_it(round(2 * p * qu, 4))}, cioè {numero_it(etero)}%.',
          ['q = 1 − p.', f'2pq = {numero_it(round(2 * p * qu, 4))}.', f'In percentuale è {numero_it(etero)}%.'])

    for i, (n, aa) in enumerate([(100, 9), (200, 18), (400, 36), (100, 4), (200, 8), (500, 45), (800, 72),
                                 (1000, 90), (100, 1), (50, 4.5), (250, 22.5), (320, 28.8)]):
        frequenza = round((aa / n) ** 0.5, 3)
        q(arg, i, f'Su {numero_it(n)} individui in equilibrio di Hardy-Weinberg, {numero_it(aa)} sono omozigoti recessivi (aa). Qual è la frequenza dell’allele a?',
          frequenza, '', [round(1 - frequenza, 3), round(aa / n, 4), round(2 * frequenza, 3), round(1 / n, 4)],
          f'La frequenza di aa è q² = {numero_it(round(aa / n, 4))}, quindi q = {numero_it(frequenza)}.',
          ['In equilibrio la frequenza di aa è q².', f'q² = {numero_it(round(aa / n, 4))}.', f'q = {numero_it(frequenza)}.'])

    for i, (n, p) in enumerate([(100, 0.3), (200, 0.5), (500, 0.2), (1000, 0.4), (400, 0.6), (250, 0.2),
                                 (800, 0.5), (100, 0.7), (150, 0.2), (60, 0.5), (320, 0.25), (200, 0.1)]):
        qv = round(1 - p, 2)
        aa = round(n * qv * qv, 2)
        q(arg, i, f'In una popolazione di {numero_it(n)} individui in equilibrio di Hardy-Weinberg la frequenza di A è {numero_it(p)}. Quanti omozigoti aa ci si aspetta?',
          aa, 'individui', [round(n * p * p, 2), round(n * 2 * p * qv, 2), round(n * qv, 2), round(aa / 2, 2)],
          f'La frequenza di aa è q² con q = {numero_it(qv)}: {numero_it(n)} · {numero_it(round(qv * qv, 4))} = {numero_it(aa)} individui.',
          ['q = 1 − p.', f'q² = {numero_it(round(qv * qv, 4))}.', f'Ci si aspettano {numero_it(aa)} individui.'])

    # ---------------- animali ----------------
    arg = b.argomento_esistente('animali')
    animali = [
        ('poriferi', 'sono animali semplici senza tessuti, con pori', 'le spugne ne sono un esempio'),
        ('cnidari', 'hanno simmetria radiale e cellule urticanti', 'meduse, coralli e anemoni'),
        ('platelminti', 'sono vermi piatti', 'la tenia è un parassita dell’intestino'),
        ('nematodi', 'sono vermi cilindrici a corpo pieno', 'molti vivono nel terreno'),
        ('anellidi', 'sono vermi segmentati con metameria', 'il lombrico ne è un esempio'),
        ('molluschi', 'hanno corpo molle e spesso una conchiglia', 'lumache, cozze e polpi'),
        ('artropodi', 'hanno esoscheletro e zampe articolate', 'insetti, crostacei e ragni'),
        ('echinodermi', 'hanno simmetria pentaraggiata e pedicelli', 'stelle e ricci di mare'),
        ('cordati', 'hanno una corda dorsale almeno allo stadio embrionale', 'comprendono pesci, anfibi e mammiferi'),
        ('pesci', 'respirano con le branchie e vivono in acqua', 'sono eterotermi'),
        ('anfibi', 'hanno una fase di vita in acqua e una sulla terra', 'la rana è un esempio'),
        ('rettili', 'hanno pelle squamosa e fecondazione interna', 'depongono uova con guscio'),
        ('uccelli', 'hanno piume e ossa leggere', 'sono omeotermi e depongono uova'),
        ('mammiferi', 'allattano i piccoli e hanno il pelo', 'comprendono l’uomo'),
        ('omeotermia', 'mantiene costante la temperatura del corpo', 'tipica di uccelli e mammiferi'),
        ('eterotermia', 'fa variare la temperatura del corpo con l’ambiente', 'tipica di rettili e pesci'),
        ('simmetria bilaterale', 'divide il corpo in due metà speculari', 'tipica di vermi e artropodi'),
        ('celoma', 'è una cavità interna rivestita di tessuto', 'ispessisce lo spazio per gli organi'),
        ('metameria', 'è la ripetizione di segmenti del corpo', 'tipica degli anellidi'),
        ('esoscheletro', 'è uno scheletro esterno di chitina o calcare', 'va cambiato con la muta'),
        ('endoscheletro', 'è uno scheletro interno di ossa o cartilagine', 'tipico dei vertebrati'),
        ('respirazione branchiale', 'scambia gas con l’acqua', 'usa le branchie'),
        ('respirazione polmonare', 'scambia gas con l’aria', 'presente in molti vertebrati terrestri'),
        ('circolazione aperta', 'fa scorrere l’emolinfa in spazi aperti', 'presente in molti invertebrati'),
        ('circolazione chiusa', 'fa scorrere il sangue in vasi', 'presente nei vertebrati'),
        ('ermafroditismo', 'riunisce i due sessi nello stesso individuo', 'comune in lombrichi e lumache'),
    ]
    tabella(
        arg, animali,
        lambda v: f'Che cosa caratterizza {con_articolo(v)} fra gli animali?',
        lambda c: f'Quale gruppo o carattere animale corrisponde a «{c}»?',
        lambda v: f'Quale esempio o dettaglio è giusto per {con_articolo(v)}?',
        ['I gruppi animali si distinguono per simmetria, cavità e scheletro.', 'Vertebrati: pesci, anfibi, rettili, uccelli, mammiferi.', 'Omeotermi mantengono la temperatura, eterotermi no.'],
    )

    for i, (frequenza, minuti) in enumerate([(70, 10), (75, 2), (60, 30), (80, 5), (65, 12), (90, 3),
                                              (50, 20), (100, 6), (72, 15), (85, 4), (55, 24), (68, 8),
                                              (75, 60), (45, 10), (110, 2)]):
        q(arg, i, f'Il cuore batte {numero_it(frequenza)} volte al minuto. Quanti battiti ci sono in {numero_it(minuti)} minuti?',
          frequenza * minuti, 'battiti', [frequenza, minuti * 60, round(frequenza * minuti / 2, 2), frequenza * minuti * 2],
          f'Si moltiplica la frequenza per il tempo: {numero_it(frequenza)} · {numero_it(minuti)} = {numero_it(frequenza * minuti)} battiti.',
          ['La frequenza è già per minuto.', f'{numero_it(frequenza)} · {numero_it(minuti)}.', f'Ci sono {numero_it(frequenza * minuti)} battiti.'])

    for i, (frequenza, volume) in enumerate([(70, 70), (60, 80), (80, 60), (50, 100), (75, 80), (90, 50),
                                             (65, 70), (100, 60), (55, 90), (72, 50), (85, 70), (45, 80)]):
        q(arg, i, f'Con una frequenza cardiaca di {numero_it(frequenza)} battiti al minuto e una gittata di {numero_it(volume)} mL per battito, quanti litri pompa il cuore in un minuto?',
          round(frequenza * volume / 1000, 2), 'L', [round(frequenza * volume, 2), round(frequenza / volume, 2), round(frequenza * volume / 500, 2), round(volume / 1000, 3)],
          f'La portata è frequenza per gittata: {numero_it(frequenza)} · {numero_it(volume)} mL = {numero_it(frequenza * volume)} mL = {numero_it(round(frequenza * volume / 1000, 2))} L.',
          ['Si moltiplica la gittata per i battiti.', f'{numero_it(frequenza)} · {numero_it(volume)} = {numero_it(frequenza * volume)} mL.', f'In litri sono {numero_it(round(frequenza * volume / 1000, 2))} L.'])

    for i, (consumo, massa) in enumerate([(0.5, 20), (0.3, 50), (0.8, 10), (0.2, 100), (0.6, 30), (0.4, 40),
                                          (1.2, 2), (0.1, 60), (0.7, 15), (0.25, 80), (0.9, 5), (0.35, 45)]):
        q(arg, i, f'Un animale consuma {numero_it(consumo)} litri di ossigeno all’ora per chilogrammo. Quanti litri consuma in un’ora se pesa {numero_it(massa)} kg?',
          round(consumo * massa, 2), 'L', [round(consumo / massa, 4), round(consumo + massa, 2), round(consumo * massa * 2, 2), round(massa / consumo, 2)],
          f'Si moltiplica il consumo per la massa: {numero_it(consumo)} · {numero_it(massa)} = {numero_it(round(consumo * massa, 2))} L.',
          ['Il consumo è per chilogrammo.', f'{numero_it(consumo)} · {numero_it(massa)}.', f'Consuma {numero_it(round(consumo * massa, 2))} L all’ora.'])

    for i, (respiri, minuti) in enumerate([(16, 5), (20, 10), (12, 30), (25, 2), (18, 15), (30, 4),
                                            (14, 20), (22, 6), (10, 45), (35, 2), (16, 60), (28, 3)]):
        q(arg, i, f'Un animale fa {numero_it(respiri)} atti respiratori al minuto. Quanti ne fa in {numero_it(minuti)} minuti?',
          respiri * minuti, 'atti', [respiri, minuti, round(respiri * minuti / 2, 2), respiri * minuti * 2],
          f'Si moltiplica la frequenza per il tempo: {numero_it(respiri)} · {numero_it(minuti)} = {numero_it(respiri * minuti)} atti.',
          ['La frequenza è per minuto.', f'{numero_it(respiri)} · {numero_it(minuti)}.', f'Sono {numero_it(respiri * minuti)} atti.'])

    # ---------------- piante ----------------
    arg = b.argomento_esistente('piante')
    piante = [
        ('radice', 'assorbe acqua e sali minerali', 'ancora la pianta al terreno'),
        ('fusto', 'sostiene la pianta e trasporta le sostanze', 'può essere erbaceo o legnoso'),
        ('foglia', 'svolge la fotosintesi e la traspirazione', 'ha lamina, picciolo e nervature'),
        ('xilema', 'trasporta acqua e sali dalle radici alle foglie', 'è fatto di vasi morti'),
        ('floema', 'trasporta la linfa elaborata', 'porta gli zuccheri dalla foglia alle altre parti'),
        ('stomi', 'regolano gli scambi gassosi della foglia', 'si aprono e si chiudono con le cellule di guardia'),
        ('cuticola', 'è lo strato ceroso che limita la perdita d’acqua', 'riveste le foglie'),
        ('meristema', 'è un tessuto con cellule che si dividono', 'fa crescere la pianta in lunghezza e spessore'),
        ('angiosperme', 'hanno fiori e frutti che proteggono i semi', 'sono le piante più diffuse'),
        ('gimnosperme', 'hanno semi nudi, senza frutto', 'i pini ne sono un esempio'),
        ('monocotiledoni', 'hanno un solo cotiledone e foglie con nervature parallele', 'graminacee e palme'),
        ('dicotiledoni', 'hanno due cotiledoni e foglie con nervature ramificate', 'molti alberi e ortaggi'),
        ('fiore', 'è l’organo della riproduzione sessuale', 'contiene stami e pistillo'),
        ('stame', 'produce il polline', 'è la parte maschile del fiore'),
        ('pistillo', 'contiene gli ovuli', 'è la parte femminile del fiore'),
        ('impollinazione', 'porta il polline sullo stigma', 'può essere affidata a vento o insetti'),
        ('seme', 'contiene l’embrione e le riserve', 'germina in condizioni favorevoli'),
        ('frutto', 'protegge i semi e aiuta la dispersione', 'deriva dall’ovario'),
        ('germinazione', 'fa nascere la piantina dal seme', 'richiede acqua, calore e ossigeno'),
        ('auxina', 'regola la crescita e il fototropismo', 'si accumula dal lato in ombra'),
        ('gibberellina', 'stimola l’allungamento del fusto', 'può far germinare i semi'),
        ('etilene', 'è l’ormone della maturazione dei frutti', 'è un gas'),
        ('fototropismo', 'è la crescita verso la luce', 'dipende dalle auxine'),
        ('geotropismo', 'è la crescita in risposta alla gravità', 'le radici scendono, il fusto sale'),
        ('traspirazione', 'è la perdita di acqua in vapore dalle foglie', 'avviene soprattutto dagli stomi'),
        ('micorrize', 'sono simbiosi fra radici e funghi', 'aiutano ad assorbire i minerali'),
    ]
    tabella(
        arg, piante,
        lambda v: f'Che cosa caratterizza {con_articolo(v)} nelle piante?',
        lambda c: f'Quale organo, tessuto o processo della pianta corrisponde a «{c}»?',
        lambda v: f'Quale dettaglio è giusto per {con_articolo(v)}?',
        ['Radice assorbe, fusto sostiene, foglia fotosintetizza.', 'Xilema porta l’acqua verso l’alto, floema gli zuccheri.', 'Angiosperme con fiore e frutto, gimnosperme con semi nudi.'],
    )

    for i, (litri, metri) in enumerate([(2, 1), (5, 2), (3, 1), (10, 4), (6, 3), (1, 0.5), (8, 2),
                                        (12, 6), (4, 2), (15, 5), (0.5, 0.25), (9, 3)]):
        q(arg, i, f'Una pianta traspira {numero_it(litri)} L di acqua al giorno da {numero_it(metri)} m² di foglie. Quanti litri per metro quadrato?',
          round(litri / metri, 2), 'L/m²', [round(metri / litri, 2), round(litri * metri, 2), round(litri / metri / 2, 2), litri],
          f'Si divide per la superficie: {numero_it(litri)} : {numero_it(metri)} = {numero_it(round(litri / metri, 2))} L/m².',
          ['La traspirazione si riferisce alla superficie fogliare.', f'{numero_it(litri)} : {numero_it(metri)}.', f'Sono {numero_it(round(litri / metri, 2))} L per m².'])

    for i, (lorda, respirazione) in enumerate([(100, 30), (80, 20), (150, 50), (60, 15), (200, 70), (120, 40),
                                               (90, 10), (250, 100), (40, 12), (300, 90), (180, 60), (70, 25)]):
        q(arg, i, f'Una pianta produce {numero_it(lorda)} g di zuccheri con la fotosintesi e ne consuma {numero_it(respirazione)} g con la respirazione. Qual è la produzione netta?',
          lorda - respirazione, 'g', [lorda + respirazione, round(lorda - respirazione / 2, 2), respirazione, round((lorda - respirazione) / 2, 2)],
          f'La produzione netta è quella lorda meno la respirazione: {numero_it(lorda)} − {numero_it(respirazione)} = {numero_it(lorda - respirazione)} g.',
          ['La fotosintesi produce, la respirazione consuma.', f'{numero_it(lorda)} − {numero_it(respirazione)}.', f'Restano {numero_it(lorda - respirazione)} g.'])

    for i, (cm, giorni) in enumerate([(12, 6), (20, 10), (15, 5), (30, 12), (8, 4), (45, 15), (24, 8),
                                      (18, 9), (10, 2), (36, 12), (50, 20), (6, 3)]):
        q(arg, i, f'Un germoglio cresce di {numero_it(cm)} cm in {numero_it(giorni)} giorni. Qual è la crescita media giornaliera?',
          round(cm / giorni, 2), 'cm/giorno', [round(giorni / cm, 2), round(cm * giorni, 2), round(cm / giorni / 2, 2), cm],
          f'La crescita media è l’altezza divisa per i giorni: {numero_it(cm)} : {numero_it(giorni)} = {numero_it(round(cm / giorni, 2))} cm al giorno.',
          ['La media si calcola dividendo per il tempo.', f'{numero_it(cm)} : {numero_it(giorni)}.', f'Cresce di {numero_it(round(cm / giorni, 2))} cm al giorno.'])

    for i, (m2, grammi) in enumerate([(1, 10), (2, 20), (5, 50), (10, 80), (0.5, 5), (20, 200), (4, 32),
                                      (8, 60), (3, 24), (15, 120), (25, 250), (6, 45)]):
        q(arg, i, f'Un albero assorbe {numero_it(grammi)} g di CO₂ al giorno. Quanti grammi assorbe in {numero_it(m2)} giorni?',
          grammi * m2, 'g', [grammi, round(grammi / m2, 2), round(grammi * m2 / 2, 2), grammi * 2],
          f'Si moltiplica il consumo giornaliero per i giorni: {numero_it(grammi)} · {numero_it(m2)} = {numero_it(grammi * m2)} g.',
          ['Il dato è giornaliero.', f'{numero_it(grammi)} · {numero_it(m2)}.', f'Sono {numero_it(grammi * m2)} g.'])

    # ---------------- ecologia ----------------
    arg = b.argomento_esistente('ecologia')
    ecologia = [
        ('ecosistema', 'è l’insieme degli organismi e del loro ambiente', 'comprende la componente biotica e abiotica'),
        ('bioma', 'è una grande zona con clima e vegetazione simili', 'per esempio la tundra o la savana'),
        ('habitat', 'è il luogo dove vive una specie', 'non è la stessa cosa della nicchia'),
        ('nicchia ecologica', 'è il ruolo di una specie nell’ecosistema', 'comprende risorse e relazioni'),
        ('popolazione', 'è l’insieme degli individui di una specie in una zona', 'si studia con densità e crescita'),
        ('comunità', 'è l’insieme delle popolazioni di un’area', 'comprende specie diverse che interagiscono'),
        ('catena alimentare', 'è la sequenza di chi mangia chi', 'inizia con i produttori'),
        ('rete trofica', 'è l’insieme delle catene alimentari collegate', 'mostra più percorsi di energia'),
        ('produttore', 'trasforma la luce in energia chimica', 'le piante sono produttori'),
        ('consumatore primario', 'mangia i produttori', 'è un erbivoro'),
        ('decompositore', 'demolisce la materia organica morta', 'funghi e batteri ne sono esempi'),
        ('livello trofico', 'è la posizione nella catena alimentare', 'produttori, consumatori, decompositori'),
        ('flusso di energia', 'passa dai produttori ai consumatori e si disperde', 'a ogni passaggio se ne perde molta'),
        ('ciclo del carbonio', 'fa circolare il carbonio fra organismi, aria e suolo', 'fotosintesi e respirazione lo muovono'),
        ('ciclo dell’azoto', 'fa circolare l’azoto fra suolo, organismi e atmosfera', 'i batteri azotofissatori lo avviano'),
        ('fattore limitante', 'è ciò che rallenta la crescita di una popolazione', 'può essere cibo, acqua o spazio'),
        ('capacità portante', 'è il numero massimo di individui che l’ambiente sostiene', 'oltre questo numero la popolazione cala'),
        ('crescita esponenziale', 'aumenta sempre più velocemente', 'tipica quando le risorse sono abbondanti'),
        ('mutualismo', 'avvantaggia entrambe le specie', 'lichens e micorrize ne sono esempi'),
        ('commensalismo', 'avvantaggia una specie senza danneggiare l’altra', 'gli uccelli che nidificano su un albero'),
        ('parassitismo', 'danneggia l’ospite e avvantaggia il parassita', 'la tenia ne è un esempio'),
        ('predazione', 'vede un animale mangiare un altro', 'regola le popolazioni delle prede'),
        ('competizione', 'è la lotta per le stesse risorse', 'può portare all’esclusione di una specie'),
        ('successione ecologica', 'è la sequenza di comunità che si sostituiscono', 'può partire da un suolo nudo'),
        ('biodiversità', 'è la varietà di specie e di geni di un ambiente', 'è più alta negli ambienti vari'),
        ('impronta ecologica', 'misura il consumo di risorse di una popolazione', 'si esprime in ettari globali'),
    ]
    tabella(
        arg, ecologia,
        lambda v: f'Che cosa caratterizza {con_articolo(v)} in ecologia?',
        lambda c: f'Quale concetto ecologico corrisponde a «{c}»?',
        lambda v: f'Quale esempio o dettaglio è giusto per {con_articolo(v)}?',
        ['Energia: produttori, consumatori, decompositori.', 'A ogni livello trofico si perde circa il 90% dell’energia.', 'Habitat è il luogo, nicchia è il ruolo.'],
    )

    for i, energia in enumerate([10000, 20000, 5000, 80000, 60000, 30000, 4000, 150000, 2000, 45000,
                                  25000, 7000, 120000, 35000, 90000]):
        q(arg, i, f'Un livello trofico dispone di {numero_it(energia)} kcal. Con la regola del 10%, quante kcal passano al livello successivo?',
          round(energia * 0.1, 2), 'kcal', [energia, round(energia * 0.9, 2), round(energia * 0.05, 2), round(energia * 0.2, 2)],
          f'Circa il 10% dell’energia passa al livello successivo: {numero_it(energia)} · 0,1 = {numero_it(round(energia * 0.1, 2))} kcal.',
          ['A ogni passaggio si perde circa il 90% dell’energia.', f'{numero_it(energia)} · 0,1.', f'Passano {numero_it(round(energia * 0.1, 2))} kcal.'])

    for i, (individui, area) in enumerate([(200, 2), (500, 5), (1000, 10), (50, 0.5), (120, 3), (800, 4),
                                           (75, 1.5), (2400, 12), (36, 0.9), (640, 8), (600, 2), (450, 5)]):
        q(arg, i, f'In un’area di {numero_it(area)} km² vivono {numero_it(individui)} individui. Qual è la densità di popolazione?',
          round(individui / area, 2), 'individui/km²', [round(area / individui, 4), round(individui * area, 2), round(individui / area / 2, 2), individui],
          f'La densità è il numero di individui diviso l’area: {numero_it(individui)} : {numero_it(area)} = {numero_it(round(individui / area, 2))} individui/km².',
          ['La densità mette in rapporto individui e superficie.', f'{numero_it(individui)} : {numero_it(area)}.', f'La densità è {numero_it(round(individui / area, 2))} individui/km².'])

    for i, (nascite, morti, n) in enumerate([(120, 40, 1000), (200, 100, 2000), (80, 30, 500), (60, 60, 800),
                                             (300, 200, 5000), (45, 15, 300), (150, 50, 1500), (25, 5, 200),
                                             (90, 30, 600), (400, 100, 4000), (35, 25, 700), (75, 45, 900)]):
        q(arg, i, f'In una popolazione di {numero_it(n)} individui nascono {numero_it(nascite)} e muoiono {numero_it(morti)} in un anno. Qual è il saldo naturale?',
          nascite - morti, 'individui', [nascite + morti, round(nascite / n * 100, 2), n - nascite + morti, round((nascite - morti) / 2, 2)],
          f'Il saldo naturale è nascite meno morti: {numero_it(nascite)} − {numero_it(morti)} = {numero_it(nascite - morti)} individui.',
          ['Il saldo conta nascite e morti.', f'{numero_it(nascite)} − {numero_it(morti)}.', f'Il saldo è {numero_it(nascite - morti)} individui.'])

    for i, (individui, densita) in enumerate([(500, 10), (1000, 20), (250, 5), (800, 4), (120, 3), (600, 12),
                                              (90, 6), (1500, 25), (300, 2), (40, 8), (75, 5), (220, 11)]):
        q(arg, i, f'Quanta superficie serve a {numero_it(individui)} individui se la densità sostenibile è {numero_it(densita)} individui per km²?',
          round(individui / densita, 2), 'km²', [round(individui * densita, 2), round(densita / individui, 4), round(individui / densita / 2, 2), individui],
          f'La superficie è individui diviso densità: {numero_it(individui)} : {numero_it(densita)} = {numero_it(round(individui / densita, 2))} km².',
          ['Densità = individui / superficie.', f'{numero_it(individui)} : {numero_it(densita)}.', f'Servono {numero_it(round(individui / densita, 2))} km².'])

    # ---------------- microrganismi e immunità ----------------
    arg = b.argomento_esistente('microbi')
    microbi = [
        ('batterio', 'è un procariote unicellulare', 'si riproduce per scissione binaria'),
        ('virus', 'è un’entità infettiva che usa una cellula ospite', 'non ha metabolismo proprio'),
        ('fungo', 'è un eucariote eterotrofo con parete di chitina', 'lieviti, muffe e funghi a cappello'),
        ('protozoo', 'è un eucariote unicellulare eterotrofo', 'l’ameba ne è un esempio'),
        ('capsula batterica', 'protegge il batterio dalla fagocitosi', 'è esterna alla parete'),
        ('parete batterica', 'è fatta di peptidoglicano', 'la penicillina ne blocca la sintesi'),
        ('plasmidio', 'è un piccolo DNA circolare con geni utili', 'può portare geni di resistenza'),
        ('pilo', 'permette l’adesione e lo scambio di DNA', 'è una struttura sottile sulla superficie'),
        ('spora batterica', 'serve a sopravvivere in condizioni estreme', 'si forma in ambienti ostili'),
        ('antibiotico', 'uccide o blocca la crescita dei batteri', 'non funziona contro i virus'),
        ('resistenza antibiotica', 'è la capacità di sopravvivere a un antibiotico', 'nasce da mutazioni e scambio di geni'),
        ('vaccino', 'stimola l’immunità senza provocare la malattia', 'contiene antigeni innocui'),
        ('anticorpo', 'riconosce un antigene specifico', 'è prodotto dai linfociti B'),
        ('antigene', 'è una molecola riconosciuta dal sistema immunitario', 'si trova sulla superficie dei patogeni'),
        ('linfocita B', 'produce gli anticorpi', 'si trasforma in plasmacellula'),
        ('linfocita T', 'coordina la risposta immunitaria o uccide le cellule infette', 'matura nel timo'),
        ('fagocitosi', 'ingloba e digerisce i patogeni', 'è svolta da macrofagi e neutrofili'),
        ('infiammazione', 'è la reazione locale a un danno o a un’infezione', 'provoca calore, dolore e gonfiore'),
        ('memoria immunitaria', 'fa rispondere più in fretta alla seconda esposizione', 'si crea dopo l’infezione o il vaccino'),
        ('immunità attiva', 'si sviluppa dopo il contatto con un antigene', 'dura a lungo'),
        ('immunità passiva', 'si riceve con anticorpi già pronti', 'dura poche settimane'),
        ('siero', 'contiene anticorpi già pronti', 'si usa in alcuni casi di emergenza'),
        ('disinfezione', 'riduce i microrganismi su superfici e oggetti', 'non elimina necessariamente le spore'),
        ('sterilizzazione', 'elimina tutti i microrganismi comprese le spore', 'si fa con calore o filtri'),
        ('microbiota', 'è l’insieme dei microrganismi che vivono con noi', 'aiuta la digestione e la difesa'),
        ('scambio di plasmidi', 'trasferisce geni da un batterio all’altro', 'così si diffonde la resistenza agli antibiotici'),
    ]
    tabella(
        arg, microbi,
        lambda v: f'Che cosa caratterizza {con_articolo(v)} nella microbiologia?',
        lambda c: f'Quale struttura, cellula o processo corrisponde a «{c}»?',
        lambda v: f'Quale dettaglio è giusto per {con_articolo(v)}?',
        ['Batteri: procarioti; virus: non cellulari; funghi: eucarioti.', 'Gli antibiotici agiscono sui batteri, non sui virus.', 'L’immunità attiva si costruisce, quella passiva si riceve.'],
    )

    for i, (iniziali, generazioni) in enumerate([(1, 4), (1, 6), (1, 8), (2, 3), (5, 4), (10, 3), (1, 10),
                                                  (100, 2), (3, 5), (1, 12), (50, 4), (20, 6), (2, 7), (8, 3), (4, 5)]):
        q(arg, i, f'Partendo da {numero_it(iniziali)} batteri che si dividono ogni mezz’ora, quanti batteri ci sono dopo {numero_it(generazioni)} generazioni?',
          iniziali * 2 ** generazioni, 'batteri', [iniziali * generazioni, iniziali * 2 ** (generazioni - 1), iniziali + generazioni, iniziali * 2 ** generazioni * 2],
          f'Ogni generazione raddoppia: {numero_it(iniziali)} · 2{apice(generazioni)} = {numero_it(iniziali * 2 ** generazioni)} batteri.',
          ['Ogni divisione raddoppia il numero.', f'{numero_it(iniziali)} · {2 ** generazioni}.', f'Si ottengono {numero_it(iniziali * 2 ** generazioni)} batteri.'])

    for i, (colonie, diluizione) in enumerate([(30, 100), (50, 1000), (12, 10), (200, 10000), (75, 100), (8, 1000),
                                                (150, 1000), (40, 10000), (25, 100), (6, 10000), (90, 1000), (18, 100)]):
        q(arg, i, f'Da una diluizione di 1:{numero_it(diluizione)} crescono {numero_it(colonie)} colonie. Quanti batteri c’erano nel campione per millilitro?',
          colonie * diluizione, 'batteri/mL', [colonie, round(colonie / diluizione, 4), colonie * diluizione * 10, round(diluizione, 2)],
          f'Si moltiplicano le colonie per il fattore di diluizione: {numero_it(colonie)} · {numero_it(diluizione)} = {numero_it(colonie * diluizione)} batteri/mL.',
          ['Ogni colonia deriva da un batterio del campione diluito.', f'La diluizione vale {numero_it(diluizione)}.', f'Si ottengono {numero_it(colonie * diluizione)} batteri/mL.'])

    for i, (iniziali, finali, generazioni) in enumerate([(100, 800, 3), (50, 400, 3), (1000, 8000, 3),
                                                          (200, 1600, 3), (10, 80, 3), (500, 4000, 3),
                                                          (40, 320, 3), (100, 1600, 4), (300, 4800, 4),
                                                          (20, 320, 4), (600, 4800, 3), (15, 240, 4)]):
        q(arg, i, f'Una coltura passa da {numero_it(iniziali)} a {numero_it(finali)} batteri in {numero_it(generazioni)} generazioni. Di quante volte è cresciuta per generazione?',
          round((finali / iniziali) ** (1 / generazioni), 2), 'volte', [round(finali / iniziali, 2), generazioni, round(finali / iniziali / generazioni, 2), 2],
          f'Il rapporto totale è {numero_it(round(finali / iniziali, 2))}; distribuito su {numero_it(generazioni)} generazioni dà circa {numero_it(round((finali / iniziali) ** (1 / generazioni), 2))} volte a generazione.',
          ['Si divide il rapporto totale per le generazioni.', f'{numero_it(finali)} : {numero_it(iniziali)} = {numero_it(round(finali / iniziali, 2))}.', f'Per generazione cresce di circa {numero_it(round((finali / iniziali) ** (1 / generazioni), 2))} volte.'])

    for i, (prima, dopo) in enumerate([(1000, 100), (2000, 200), (5000, 500), (800, 80), (10000, 1000),
                                        (400, 40), (2500, 250), (600, 60), (3000, 300), (1500, 150),
                                        (1200, 120), (900, 90)]):
        q(arg, i, f'Dopo un trattamento restano {numero_it(dopo)} batteri su {numero_it(prima)}. Qual è la percentuale di sopravvissuti?',
          round(dopo / prima * 100, 2), '%', [round(prima / dopo * 100, 2), round(dopo / prima, 4), round((prima - dopo) / prima * 100, 2), round(dopo / prima * 200, 2)],
          f'La percentuale è sopravvissuti diviso iniziali per 100: {numero_it(dopo)} : {numero_it(prima)} · 100 = {numero_it(round(dopo / prima * 100, 2))}%.',
          ['Si rapporta il numero finale a quello iniziale.', f'{numero_it(dopo)} : {numero_it(prima)} = {numero_it(round(dopo / prima, 4))}.', f'Sopravvive il {numero_it(round(dopo / prima * 100, 2))}%.'])


def apice(n):
    cifre = '⁰¹²³⁴⁵⁶⁷⁸⁹'
    return ''.join(cifre[int(c)] for c in str(n))
