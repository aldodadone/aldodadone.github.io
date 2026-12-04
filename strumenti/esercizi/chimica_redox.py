"""Ossidoriduzioni ed elettrochimica: circa 180 esercizi (13 a scelta + 7 a completamento per generatore)."""

from comune import numero_it


def forma_numero(n):
    """Il numero di ossidazione come lo si scrive in classe: +6, −2, 0."""
    if n > 0:
        return f'+{n}'
    if n < 0:
        return f'−{abs(n)}'
    return '0'


NUMERI_OSSIDAZIONE = [
    ('H₂SO₄', 'zolfo', 6), ('HNO₃', 'azoto', 5), ('KMnO₄', 'manganese', 7),
    ('K₂Cr₂O₇', 'cromo', 6), ('H₂O₂', 'ossigeno', -1), ('Na₂O₂', 'ossigeno', -1),
    ('CO₂', 'carbonio', 4), ('CH₄', 'carbonio', -4), ('NH₃', 'azoto', -3),
    ('SO₂', 'zolfo', 4), ('Fe₂O₃', 'ferro', 3), ('FeO', 'ferro', 2),
    ('CuSO₄', 'rame', 2), ('KClO₃', 'cloro', 5), ('NaClO', 'cloro', 1),
    ('CaCO₃', 'carbonio', 4), ('H₃PO₄', 'fosforo', 5), ('P₂O₅', 'fosforo', 5),
    ('MnO₂', 'manganese', 4), ('Cl₂', 'cloro', 0), ('O₂', 'ossigeno', 0),
    ('NaH', 'idrogeno', -1), ('Al₂O₃', 'alluminio', 3), ('K₂S', 'zolfo', -2),
    ('NO₂', 'azoto', 4), ('N₂O', 'azoto', 1), ('H₂S', 'zolfo', -2),
    ('K₂SO₄', 'zolfo', 6),
]

IONI = [
    ('MnO₄⁻', 'manganese', 7), ('Cr₂O₇²⁻', 'cromo', 6), ('SO₄²⁻', 'zolfo', 6),
    ('NO₃⁻', 'azoto', 5), ('CO₃²⁻', 'carbonio', 4), ('PO₄³⁻', 'fosforo', 5),
    ('ClO⁻', 'cloro', 1), ('ClO₄⁻', 'cloro', 7), ('NH₄⁺', 'azoto', -3),
    ('OH⁻', 'ossigeno', -2), ('NO₂⁻', 'azoto', 3), ('CrO₄²⁻', 'cromo', 6),
    ('SO₃²⁻', 'zolfo', 4), ('ClO₃⁻', 'cloro', 5),
]

PILE = [
    ('zinco', -0.76, 'rame', 0.34), ('zinco', -0.76, 'argento', 0.80),
    ('ferro', -0.44, 'rame', 0.34), ('alluminio', -1.66, 'rame', 0.34),
    ('magnesio', -2.37, 'zinco', -0.76), ('piombo', -0.13, 'argento', 0.80),
    ('nichel', -0.25, 'rame', 0.34), ('zinco', -0.76, 'piombo', -0.13),
    ('ferro', -0.44, 'argento', 0.80), ('alluminio', -1.66, 'ferro', -0.44),
    ('magnesio', -2.37, 'rame', 0.34), ('idrogeno', 0.0, 'rame', 0.34),
    ('zinco', -0.76, 'idrogeno', 0.0), ('nichel', -0.25, 'argento', 0.80),
    ('piombo', -0.13, 'rame', 0.34), ('ferro', -0.44, 'piombo', -0.13),
    ('alluminio', -1.66, 'zinco', -0.76), ('magnesio', -2.37, 'argento', 0.80),
]


def aggiungi(b):
    arg = b.argomento(
        'redox',
        'Ossidoriduzioni ed elettrochimica',
        'Triennio',
        'Numero di ossidazione, ossidazione e riduzione, bilanciamento redox, pile ed elettrolisi.',
    )

    def forma(i):
        return 'completamento' if i % 3 == 0 else 'scelta'

    # 1. numero di ossidazione nei composti
    for i, (specie, elemento, n) in enumerate(b.campione(NUMERI_OSSIDAZIONE, 20)):
        opzioni = [forma_numero(n), forma_numero(n + 1), forma_numero(n - 1),
                   forma_numero(-n if n != 0 else 2), forma_numero(n + 2)]
        giusta = forma_numero(n)
        viste = []
        for o in opzioni:
            if o not in viste:
                viste.append(o)
        arg.scelta(
            f'Qual è il numero di ossidazione di {elemento} in {specie}?',
            viste,
            giusta,
            f'In {specie} {elemento} ha numero di ossidazione {forma_numero(n)}: la somma dei numeri di ossidazione deve essere zero (o pari alla carica della specie).',
            ['L\'ossigeno vale di solito −2 e l\'idrogeno +1.', 'La somma dei numeri di ossidazione è zero nelle molecole neutre.', f'Per {specie} {elemento} vale {forma_numero(n)}.'],
        )

    # 2. numero di ossidazione negli ioni
    for i, (specie, elemento, n) in enumerate(b.campione(IONI, 14)):
        opzioni = [forma_numero(n), forma_numero(n + 1), forma_numero(n - 1), forma_numero(-n if n != 0 else 2)]
        viste = []
        for o in opzioni:
            if o not in viste:
                viste.append(o)
        arg.scelta(
            f'Qual è il numero di ossidazione di {elemento} nello ione {specie}?',
            viste,
            forma_numero(n),
            f'Nello ione {specie} la somma dei numeri di ossidazione è uguale alla carica dello ione, quindi {elemento} vale {forma_numero(n)}.',
            ['La somma dei numeri di ossidazione è uguale alla carica dello ione.', f'Per {specie} {elemento} vale {forma_numero(n)}.', 'Ossigeno −2 e idrogeno +1 restano i riferimenti.'],
        )

    # 3. chi si ossida e chi si riduce
    redox = [
        ('Nella reazione Zn + Cu²⁺ → Zn²⁺ + Cu, quale specie si ossida?',
         'Lo zinco', ['Il rame', 'Lo ione Cu²⁺', 'Nessuna delle due'],
         'Lo zinco passa da 0 a +2: cede elettroni e si ossida. Il rame passa da +2 a 0 e si riduce.'),
        ('Nella reazione Zn + Cu²⁺ → Zn²⁺ + Cu, quale specie si riduce?',
         'Lo ione Cu²⁺', ['Lo zinco', 'Lo ione Zn²⁺', 'L\'acqua'],
         'Il rame passa da +2 a 0 acquistando gli elettroni ceduti dallo zinco.'),
        ('Nella reazione 2 Na + Cl₂ → 2 NaCl, il sodio:',
         'Si ossida, cedendo un elettrone', ['Si riduce, acquistando un elettrone', 'Non cambia', 'Si decompone'],
         'Il sodio passa da 0 a +1; il cloro da 0 a −1 si riduce.'),
        ('Nella reazione Fe + 2 HCl → FeCl₂ + H₂, l\'idrogeno:',
         'Si riduce, passando da +1 a 0', ['Si ossida, passando da 0 a +1', 'Resta +1', 'Si trasforma in ossigeno'],
         'Gli H⁺ acquistano elettroni dal ferro e diventano H₂.'),
        ('Nella reazione 2 H₂ + O₂ → 2 H₂O, l\'ossigeno:',
         'Si riduce, passando da 0 a −2', ['Si ossida, passando da 0 a −2', 'Resta 0', 'Diventa +2'],
         'L\'ossigeno acquista elettroni; l\'idrogeno li cede e si ossida.'),
        ('Che cosa significa ossidazione in termini di elettroni?',
         'Perdita di elettroni', ['Acquisto di elettroni', 'Perdita di protoni', 'Acquisto di neutroni'],
         'Ossidazione = perdita di elettroni, riduzione = acquisto. Lo ricorda la sigla «RIGA».'),
        ('In una reazione redox gli elettroni ceduti da una specie:',
         'Sono acquistati da un\'altra specie', ['Spariscono', 'Si trasformano in protoni', 'Restano liberi nel vuoto'],
         'Il numero di elettroni ceduti è uguale a quello acquistato.'),
        ('Nella reazione Cu + 2 AgNO₃ → Cu(NO₃)₂ + 2 Ag, il rame:',
         'Si ossida da 0 a +2', ['Si riduce da +2 a 0', 'Resta 0', 'Diventa −2'],
         'Il rame cede due elettroni e passa in soluzione come Cu²⁺.'),
        ('Nella reazione 2 KMnO₄ + 16 HCl → 2 KCl + 2 MnCl₂ + 5 Cl₂ + 8 H₂O, il manganese:',
         'Si riduce da +7 a +2', ['Si ossida da +2 a +7', 'Resta +7', 'Diventa 0'],
         'Il permanganato ossida il cloruro e il manganese scende da +7 a +2.'),
        ('Che cosa significa riduzione?',
         'Acquisto di elettroni', ['Perdita di elettroni', 'Perdita di ossigeno', 'Acquisto di protoni'],
         'La specie che acquista elettroni si riduce: il suo numero di ossidazione diminuisce.'),
        ('In una pila la specie che si ossida si trova:',
         'All\'anodo, il polo negativo', ['Al catodo, il polo positivo', 'Nel ponte salino', 'Nel voltmetro'],
         'All\'anodo avviene l\'ossidazione e si liberano elettroni verso il circuito.'),
        ('In una pila la specie che si riduce si trova:',
         'Al catodo, il polo positivo', ['All\'anodo, il polo negativo', 'Nella soluzione', 'Nel generatore'],
         'Al catodo gli elettroni arrivano dall\'esterno e riducono la specie.'),
        ('L\'agente ossidante è la specie che:',
         'Si riduce e fa ossidare l\'altra', ['Si ossida e fa ridurre l\'altra', 'Non partecipa', 'Cede protoni'],
         'L\'ossidante acquista gli elettroni della specie che ossida.'),
        ('L\'agente riducente è la specie che:',
         'Si ossida e fa ridurre l\'altra', ['Si riduce e fa ossidare l\'altra', 'Resta inerte', 'Acquista protoni'],
         'Il riducente cede elettroni, quindi si ossida.'),
    ]
    for domanda, giusta, sbagliate, spiegazione in redox:
        arg.scelta(
            domanda,
            [giusta] + sbagliate,
            giusta,
            spiegazione,
            ['Controlla come cambia il numero di ossidazione.', 'Chi cede elettroni si ossida, chi li acquista si riduce.', 'Anodo: ossidazione; catodo: riduzione.'],
        )

    # 4. elettroni ceduti in una semireazione con più atomi
    ossidazioni = [
        ("2 Al → 2 Al³⁺", 2, 3), ("3 Mg → 3 Mg²⁺", 3, 2), ("2 Fe → 2 Fe³⁺", 2, 3),
        ("4 Na → 4 Na⁺", 4, 1), ("3 Zn → 3 Zn²⁺", 3, 2), ("2 Cu → 2 Cu²⁺", 2, 2),
        ("5 Fe → 5 Fe²⁺", 5, 2), ("2 Cr → 2 Cr³⁺", 2, 3), ("3 Ca → 3 Ca²⁺", 3, 2),
        ("4 K → 4 K⁺", 4, 1), ("3 Ag → 3 Ag⁺", 3, 1), ("2 Pb → 2 Pb²⁺", 2, 2),
        ("6 Li → 6 Li⁺", 6, 1), ("2 Ni → 2 Ni²⁺", 2, 2),
    ]
    for i, (semireazione, atomi, elettroni_per_atomo) in enumerate(b.campione(ossidazioni, 12)):
        totale = atomi * elettroni_per_atomo
        arg.quantita(
            f"Nella semireazione di ossidazione {semireazione}, quanti elettroni vengono ceduti in tutto?",
            totale, 'elettrone' if totale == 1 else 'elettroni',
            [elettroni_per_atomo, atomi, totale + atomi, totale - elettroni_per_atomo],
            f"Ogni atomo cede {elettroni_per_atomo} elettroni e gli atomi sono {atomi}: {atomi} · {elettroni_per_atomo} = {totale} elettroni.",
            ['Moltiplica gli elettroni di un atomo per il numero di atomi che si ossidano.', f"Un atomo cede {elettroni_per_atomo} elettroni.", f"{atomi} · {elettroni_per_atomo} = {totale} elettroni."],
            forma(i),
        )
    # 5. moli di elettroni per ridurre una specie
    riduzioni = [
        ("MnO₄⁻ a Mn²⁺", 5), ("Cr₂O₇²⁻ a 2 Cr³⁺", 6), ("Cl₂ a 2 Cl⁻", 2), ("O₂ a 2 O²⁻", 4),
        ("NO₃⁻ a NO", 3), ("SO₄²⁻ a SO₂", 2), ("H₂O₂ a 2 H₂O", 2), ("Fe³⁺ a Fe²⁺", 1),
        ("Cu²⁺ a Cu", 2), ("Ag⁺ a Ag", 1), ("Zn²⁺ a Zn", 2), ("Al³⁺ a Al", 3),
    ]
    for i, (specie, per_mole) in enumerate(b.campione(riduzioni, 12)):
        moli = [0.5, 1, 2, 3][i % 4]
        totale = round(per_mole * moli, 2)
        arg.quantita(
            f"Per ridurre {numero_it(moli)} mol di {specie} quante moli di elettroni servono?",
            totale, 'mol',
            [per_mole, round(moli / per_mole, 2), round(totale * 2, 2), round(moli, 2)],
            f"Ogni mole di {specie} acquista {per_mole} mol di elettroni, quindi {numero_it(moli)} · {per_mole} = {numero_it(totale)} mol di elettroni.",
            ['Bilancia la semireazione e conta gli elettroni per una mole.', f"Una mole acquista {per_mole} mol di elettroni.", f"{numero_it(moli)} · {per_mole} = {numero_it(totale)} mol."],
            forma(i),
        )
    # 6. forza elettromotrice di una pila
    for i, (anodo, ea, catodo, ec) in enumerate(b.campione(PILE, 18)):
        fem = round(ec - ea, 2)
        arg.quantita(
            f'In una pila con un elettrodo di {anodo} (E° = {numero_it(ea)} V) e uno di {catodo} (E° = {numero_it(ec)} V), quanto vale la forza elettromotrice?',
            fem, 'V',
            [round(ea + ec, 2), round(abs(fem) * 2, 2), round(ea - ec, 2), round(abs(fem) / 2, 2)],
            f'La fem è E°(catodo) − E°(anodo) = {numero_it(ec)} − ({numero_it(ea)}) = {numero_it(fem)} V.',
            ['Il catodo è l\'elettrodo con potenziale maggiore.', f'fem = {numero_it(ec)} − ({numero_it(ea)}).', f'fem = {numero_it(fem)} V.'],
            forma(i),
        )

    # 7. carica che attraversa una cella elettrolitica
    elettrolisi = [(250, 2), (500, 1), (100, 30), (1500, 45), (50, 120), (800, 15),
                   (300, 10), (2000, 5), (120, 60), (750, 20), (400, 45), (60, 90)]
    for i, (milliampere, ore) in enumerate(b.campione(elettrolisi, 12)):
        secondi = ore * 3600
        carica = round(milliampere / 1000 * secondi, 0)
        arg.quantita(
            f"Una cella elettrolitica è attraversata da una corrente di {numero_it(milliampere)} mA per {numero_it(ore)} ore. Quanta carica passa?",
            carica, 'C',
            [round(milliampere * ore, 0), round(milliampere / 1000 * ore, 2), round(carica / 3600, 2), round(carica / 2, 0)],
            f"La corrente vale {numero_it(milliampere)} mA = {numero_it(round(milliampere / 1000, 3))} A e il tempo {numero_it(ore)} h = {numero_it(secondi)} s; quindi Q = I · t = {numero_it(round(milliampere / 1000, 3))} · {numero_it(secondi)} = {numero_it(carica)} C.",
            ['La carica è Q = I · t, con I in ampere e t in secondi.', f"{numero_it(milliampere)} mA = {numero_it(round(milliampere / 1000, 3))} A; {numero_it(ore)} h = {numero_it(secondi)} s.", f"Q = {numero_it(round(milliampere / 1000, 3))} · {numero_it(secondi)} = {numero_it(carica)} C."],
            forma(i),
        )
    # 8. agente ossidante e riducente
    agenti = [
        ('Nella reazione 2 FeCl₃ + SnCl₂ → 2 FeCl₂ + SnCl₄, qual è l\'agente ossidante?',
         'FeCl₃', ['SnCl₂', 'FeCl₂', 'SnCl₄'],
         'Il ferro passa da +3 a +2 e si riduce: FeCl₃ è l\'ossidante che ossida lo stagno.'),
        ('Nella reazione Zn + CuSO₄ → ZnSO₄ + Cu, qual è l\'agente riducente?',
         'Zn', ['CuSO₄', 'ZnSO₄', 'Cu'],
         'Lo zinco cede elettroni e si ossida: è il riducente.'),
        ('Nella reazione 2 KMnO₄ + 16 HCl → 2 KCl + 2 MnCl₂ + 5 Cl₂ + 8 H₂O, qual è l\'agente ossidante?',
         'KMnO₄', ['HCl', 'KCl', 'Cl₂'],
         'Il manganese passa da +7 a +2 riducendosi: il permanganato ossida il cloruro.'),
        ('Nella reazione Cu + 2 AgNO₃ → Cu(NO₃)₂ + 2 Ag, qual è l\'agente ossidante?',
         'AgNO₃', ['Cu', 'Cu(NO₃)₂', 'Ag'],
         'L\'argento passa da +1 a 0: lo ione Ag⁺ acquista elettroni.'),
        ('L\'acqua ossigenata H₂O₂ può comportarsi da:',
         'Ossidante e riducente, secondo il contesto', ['Solo ossidante', 'Solo riducente', 'Né l\'uno né l\'altro'],
         'L\'ossigeno in H₂O₂ è −1: può sia salire a 0 sia scendere a −2.'),
        ('Nella reazione 2 H₂S + SO₂ → 3 S + 2 H₂O, lo zolfo:',
         'Si ossida in H₂S e si riduce in SO₂', ['Si ossida in entrambi', 'Si riduce in entrambi', 'Non cambia'],
         'Da −2 sale a 0 nell\'idrogeno solforato, da +4 scende a 0 nell\'anidride solforosa.'),
        ('Un agente ossidante forte come il permanganato in ambiente acido:',
         'Si riduce da +7 a +2', ['Si ossida da +2 a +7', 'Resta invariato', 'Diventa cloruro'],
         'Il colore viola scompare: il manganese si riduce e la soluzione diventa quasi incolore.'),
        ('Nella reazione Cl₂ + 2 NaBr → 2 NaCl + Br₂, il cloro:',
         'Si riduce e ossida il bromuro', ['Si ossida e riduce il bromuro', 'Non cambia', 'Si decompone'],
         'Il cloro passa da 0 a −1 e il bromo da −1 a 0.'),
        ('Il dicromato di potassio in ambiente acido è:',
         'Un forte ossidante', ['Un forte riducente', 'Un catalizzatore inerte', 'Una base forte'],
         'Il cromo passa da +6 a +3 e la soluzione da arancione diventa verde.'),
        ('Nella corrosione del ferro in presenza di ossigeno, il ferro:',
         'Si ossida formando ruggine', ['Si riduce', 'Resta inalterato', 'Diventa un gas'],
         'Il ferro passa a +2 e +3 formando ossidi idrati: è un\'ossidazione elettrochimica.'),
        ('L\'anodo di una pila a combustibile è l\'elettrodo dove:',
         'Il combustibile si ossida', ['L\'ossigeno si riduce', 'Non avviene reazione', 'Si deposita il sale'],
         'L\'idrogeno si ossida all\'anodo e l\'ossigeno si riduce al catodo.'),
        ('Nella reazione 2 Al + Fe₂O₃ → Al₂O₃ + 2 Fe, l\'alluminio:',
         'Si ossida e riduce il ferro', ['Si riduce e ossida il ferro', 'Non cambia', 'Si scioglie'],
         'È la reazione termite: l\'alluminio passa a +3 e il ferro da +3 a 0.'),
    ]
    for domanda, giusta, sbagliate, spiegazione in agenti:
        arg.scelta(
            domanda,
            [giusta] + sbagliate,
            giusta,
            spiegazione,
            ['Calcola i numeri di ossidazione di tutti gli elementi.', 'Chi si riduce è l\'ossidante.', 'Chi si ossida è il riducente.'],
        )

    # 9. concettuali
    concetti = [
        ('Una reazione redox è una reazione in cui:',
         'Cambiano i numeri di ossidazione', ['Si scambiano protoni', 'Si formano solo gas', 'Non cambia nulla'],
         'Se un elemento si ossida e un altro si riduce, i numeri di ossidazione cambiano.'),
        ('Il numero di ossidazione di un elemento allo stato libero è:',
         '0', ['+1', '−1', 'Uguale al gruppo'],
         'In una sostanza elementare gli atomi sono uguali e la carica si divide in parti uguali: zero.'),
        ('Nell\'acqua l\'ossigeno ha numero di ossidazione:',
         '−2', ['+2', '0', '−1'],
         'L\'idrogeno vale +1, quindi l\'ossigeno deve valere −2 perché la somma sia zero.'),
        ('Nell\'acqua ossigenata H₂O₂ l\'ossigeno ha numero di ossidazione:',
         '−1', ['−2', '0', '+1'],
         'Due idrogeni danno +2, quindi i due ossigeni si dividono −2: ciascuno vale −1.'),
        ('L\'idrogeno nei composti con i metalli ha numero di ossidazione:',
         '−1', ['+1', '0', '+2'],
         'Nei composti come NaH l\'idrogeno è più elettronegativo del metallo e vale −1.'),
        ('Che cosa è una semireazione?',
         'Una delle due parti di una redox, con gli elettroni espliciti', ['Una reazione senza elettroni', 'La somma di due reazioni', 'Una reazione acido-base'],
         'Si bilanciano separatamente ossidazione e riduzione, poi si sommano.'),
        ('Per bilanciare una redox in ambiente acido si aggiungono:',
         'Ioni H⁺ e molecole d\'acqua', ['Ioni OH⁻ e sale', 'Solo elettroni', 'Altri metalli'],
         'In ambiente basico si aggiungono invece OH⁻; in acido si usano H⁺ e H₂O.'),
        ('Il ponte salino di una pila serve a:',
         'Chiudere il circuito permettendo il passaggio degli ioni', ['Fermare gli elettroni', 'Aumentare la tensione', 'Raffreddare la pila'],
         'Senza ponte salino le cariche si accumulano e la pila smette di funzionare.'),
        ('In una pila gli elettroni nel circuito esterno vanno:',
         'Dall\'anodo al catodo', ['Dal catodo all\'anodo', 'In entrambe le direzioni', 'Non circolano'],
         'L\'anodo cede elettroni (polo negativo) e il catodo li riceve (polo positivo).'),
        ('Una pila è scarica quando:',
         'La reazione redox raggiunge l\'equilibrio', ['Si esaurisce l\'acqua', 'Il ponte salino si asciuga soltanto', 'Il voltmetro si rompe'],
         'Quando i reagenti si esauriscono o le concentrazioni si equilibrano non c\'è più fem.'),
        ('Nell\'elettrolisi l\'energia elettrica:',
         'Fa avvenire una reazione non spontanea', ['È prodotta dalla reazione', 'Non viene usata', 'Si trasforma in calore soltanto'],
         'Si impone una corrente per decomporre una sostanza, come l\'acqua in H₂ e O₂.'),
        ('La galvanostegia è:',
         'Un processo elettrolitico per ricoprire un metallo con un altro', ['Una pila a secco', 'Una reazione acido-base', 'Un tipo di legame'],
         'Con l\'elettrolisi si deposita uno strato sottile di metallo, per esempio cromo o argento.'),
        ('Durante l\'elettrolisi dell\'acqua si formano:',
         'Idrogeno al catodo e ossigeno all\'anodo', ['Ossigeno al catodo e idrogeno all\'anodo', 'Solo idrogeno', 'Solo ossigeno'],
         'Al catodo avviene la riduzione (H₂), all\'anodo l\'ossidazione (O₂).'),
        ('Il potenziale standard di riduzione misura:',
         'La tendenza di una specie ad acquistare elettroni', ['La massa dell\'elettrodo', 'La conducibilità del filo', 'Il pH della soluzione'],
         'Più alto è E°, più la specie tende a ridursi e a comportarsi da ossidante.'),
        ('Un metallo con E° molto negativo:',
         'Si ossida facilmente', ['Si riduce facilmente', 'È inerte', 'Non conduce'],
         'Metalli come magnesio e alluminio cedono elettroni con facilità e sono riducenti forti.'),
        ('La scala dei potenziali standard è riferita all\'elettrodo:',
         'A idrogeno, con E° = 0 V', ['Di rame, con E° = 0 V', 'Di zinco, con E° = 0 V', 'Di platino, con E° = 1 V'],
         'L\'elettrodo standard a idrogeno è il riferimento della scala.'),
        ('Ossidazione e riduzione in una redox avvengono:',
         'Sempre insieme', ['Una alla volta', 'Solo in presenza di luce', 'Solo nei gas'],
         'Gli elettroni ceduti da una specie devono essere acquistati da un\'altra.'),
        ('Il numero di ossidazione di un monoatomico ione è:',
         'Uguale alla sua carica', ['Sempre zero', 'Sempre +1', 'Uguale al numero di protoni'],
         'Per esempio in Fe³⁺ il ferro vale +3.'),
        ('Che cosa succede al numero di ossidazione dell\'ossigeno quando passa da O₂ a H₂O?',
         'Scende da 0 a −2', ['Sale da 0 a +2', 'Resta 0', 'Sale a −1'],
         'L\'ossigeno elementare ha numero 0; nell\'acqua acquista elettroni e vale −2.'),
        ('Una specie che si ossida:',
         'Aumenta il suo numero di ossidazione', ['Lo diminuisce', 'Non lo cambia', 'Diventa neutra'],
         'Perdendo elettroni, la carica positiva relativa cresce.'),
        ('In una redox bilanciata, gli elettroni ceduti e acquistati:',
         'Sono in numero uguale', ['Sono sempre diversi', 'Non compaiono', 'Sono tutti acquistati'],
         'La conservazione della carica impone che i due numeri coincidano.'),
        ('La corrosione è un fenomeno:',
         'Elettrochimico di ossidazione', ['Di riduzione pura', 'Fisico reversibile', 'Acido-base'],
         'Si formano pile microscopiche fra zone diverse del metallo, con ossidazione del ferro.'),
        ('Il catodo di una cella elettrolitica è:',
         'Il polo negativo, dove avviene la riduzione', ['Il polo positivo, dove avviene l\'ossidazione', 'Il ponte salino', 'Il generatore'],
         'Nell\'elettrolisi il catodo è collegato al polo negativo e attira i cationi.'),
        ('Nella pila Daniell, gli ioni del ponte salino servono a:',
         'Mantenere la neutralità nelle due soluzioni', ['Trasportare gli elettroni', 'Aumentare la massa degli elettrodi', 'Colorare la soluzione'],
         'Compensano l\'accumulo di cariche e permettono alla pila di funzionare a lungo.'),
    ]
    for domanda, giusta, sbagliate, spiegazione in concetti:
        arg.scelta(
            domanda,
            [giusta] + sbagliate,
            giusta,
            spiegazione,
            ['Controlla i numeri di ossidazione.', 'Ossidazione: perdita di elettroni; riduzione: acquisto.', 'Anodo negativo in una pila, catodo negativo in elettrolisi.'],
        )

    # 5. elettroni necessari per ridurre una specie
    riduzioni = [
        ('MnO₄⁻', 'Mn²⁺', 5), ('Cr₂O₇²⁻', '2 Cr³⁺', 6), ('Cl₂', '2 Cl⁻', 2),
        ('O₂', '2 O²⁻', 4), ('Cu²⁺', 'Cu', 2), ('Ag⁺', 'Ag', 1), ('Fe³⁺', 'Fe²⁺', 1),
        ('NO₃⁻', 'NO', 3), ('SO₄²⁻', 'SO₂', 2), ('H₂O₂', '2 H₂O', 2), ('Fe³⁺', 'Fe', 3),
        ('Zn²⁺', 'Zn', 2), ('Pb²⁺', 'Pb', 2), ('Br₂', '2 Br⁻', 2),
    ]
    for i, (specie, prodotto, elettroni) in enumerate(b.campione(riduzioni, 14)):
        moli = [0.5, 1, 2, 3][i % 4]
        risposta = round(moli * elettroni, 2)
        arg.quantita(
            f'Quanti elettroni servono per ridurre {numero_it(moli)} mol di {specie} a {prodotto}?',
            risposta, 'elettroni',
            [round(moli, 2), round(risposta * 2, 2), round(elettroni, 2), round(risposta / 2, 2)],
            f'Riducendosi, {specie} acquista {numero_it(elettroni)} elettroni per mole: {numero_it(moli)} mol ne richiedono {numero_it(risposta)}.',
            ['Ogni mole di specie scambia un numero fisso di elettroni.', f'{specie} acquista {numero_it(elettroni)} elettroni per mole.', f'Totale: {numero_it(risposta)} elettroni.'],
            forma(i),
        )

    # 6. massa depositata all\'elettrolisi (legge di Faraday)
    elettrolisi = [
        ('argento', 'AgNO₃', 108, 1), ('rame', 'CuSO₄', 63.5, 2), ('zinco', 'ZnCl₂', 65, 2),
        ('nichel', 'NiSO₄', 58.7, 2), ('alluminio', 'AlCl₃', 27, 3), ('ferro', 'FeSO₄', 56, 2),
        ('piombo', 'Pb(NO₃)₂', 207, 2), ('stagno', 'SnCl₂', 118.7, 2),
    ]
    for i, (nome, sale, mm, elettroni) in enumerate(b.campione(elettrolisi, 12)):
        carica = [96500, 48250, 193000, 9650][i % 4]
        massa = round(mm * carica / (elettroni * 96500), 2)
        arg.quantita(
            f'Facendo passare {numero_it(carica)} C attraverso una soluzione di {sale}, quanti grammi di {nome} si depositano al catodo? (massa molare {numero_it(mm)} g/mol, {numero_it(elettroni)} elettroni per ione)',
            massa, 'g',
            [round(massa * 2, 2), round(massa / 2, 2), round(mm, 2), round(massa * 10, 2)],
            f'Un faraday (96500 C) deposita una mole divisa per {numero_it(elettroni)}: m = {numero_it(mm)} · {numero_it(carica)} : ({numero_it(elettroni)} · 96500) = {numero_it(massa)} g.',
            ['96500 C corrispondono a una mole di elettroni.', f'm = M · Q : (n · 96500).', f'm = {numero_it(massa)} g.'],
            forma(i),
        )

    # 7. elettroni scambiati nell\'intera reazione
    totali = [
        ('Zn + Cu²⁺ → Zn²⁺ + Cu', 2), ('2 Al + 3 Cu²⁺ → 2 Al³⁺ + 3 Cu', 6),
        ('Fe + 2 Ag⁺ → Fe²⁺ + 2 Ag', 2), ('Mg + 2 H⁺ → Mg²⁺ + H₂', 2),
        ('2 Na + Cl₂ → 2 NaCl', 2), ('Cu + 2 Ag⁺ → Cu²⁺ + 2 Ag', 2),
        ('2 Fe³⁺ + Sn²⁺ → 2 Fe²⁺ + Sn⁴⁺', 2), ('MnO₄⁻ + 5 Fe²⁺ + 8 H⁺ → Mn²⁺ + 5 Fe³⁺ + 4 H₂O', 5),
        ('Cr₂O₇²⁻ + 6 Fe²⁺ + 14 H⁺ → 2 Cr³⁺ + 6 Fe³⁺ + 7 H₂O', 6),
        ('2 H₂ + O₂ → 2 H₂O', 4),
    ]
    for i, (reazione, elettroni) in enumerate(b.campione(totali, 10)):
        arg.quantita(
            f'Quanti elettroni vengono scambiati in tutto nella reazione {reazione} (per una mole di reazione come scritta)?',
            elettroni, 'elettroni',
            [elettroni + 1, max(1, elettroni - 1), elettroni * 2, elettroni + 2],
            f'Confrontando i numeri di ossidazione si vede che la reazione scambia {numero_it(elettroni)} elettroni per mole.',
            ['Bilancia gli elettroni ceduti e acquistati.', f'La reazione {reazione} ne scambia {numero_it(elettroni)}.', 'Il numero è quello che compare nelle semireazioni sommate.'],
            forma(i),
        )

    # 8. concettuali aggiuntive
    altri = [
        ('Che cosa accade al numero di ossidazione dell\'idrogeno in H₂ → 2 H⁺?',
         'Sale da 0 a +1', ['Scende da 0 a −1', 'Resta 0', 'Scende da +1 a 0'],
         'L\'idrogeno elementare ha numero 0; nello ione H⁺ vale +1: si è ossidato.'),
        ('In una reazione redox, la specie che si riduce:',
         'Acquista elettroni e abbassa il suo numero di ossidazione',
         ['Cede elettroni e alza il numero', 'Resta invariata', 'Perde protoni'],
         'Riduzione significa acquisto di elettroni: il numero di ossidazione diminuisce.'),
        ('Un metallo nobile come l\'oro:',
         'Si ossida con difficoltà', ['Si ossida facilmente', 'Non ha numero di ossidazione', 'È un riducente forte'],
         'Ha un potenziale di riduzione alto: resta inalterato in molti ambienti.'),
        ('Che cosa si deposita al catodo durante l\'elettrolisi di una soluzione di CuSO₄?',
         'Rame metallico', ['Ossigeno', 'Zolfo', 'Solfato di rame'],
         'I cationi Cu²⁺ si riducono al catodo e formano uno strato di rame.'),
        ('Che cosa si sviluppa all\'anodo durante l\'elettrolisi dell\'acqua?',
         'Ossigeno', ['Idrogeno', 'Cloro', 'Azoto'],
         'All\'anodo avviene l\'ossidazione dell\'acqua con liberazione di O₂.'),
        ('L\'ossidazione di un metallo da parte dell\'ossigeno produce:',
         'Un ossido', ['Un idruro', 'Un sale di ammonio', 'Un acido carbossilico'],
         'Per esempio 2 Mg + O₂ → 2 MgO: il metallo si ossida e l\'ossigeno si riduce.'),
        ('Il numero di ossidazione del carbonio nel grafite è:',
         '0', ['+4', '−4', '+2'],
         'In una sostanza elementare ogni atomo ha numero di ossidazione zero.'),
        ('In una redox, il rapporto fra elettroni ceduti e acquistati è:',
         'Sempre 1 : 1', ['Sempre 2 : 1', 'Dipende dalla massa', 'Sempre 1 : 2'],
         'La conservazione della carica impone che i totali coincidano.'),
        ('Una pila produce corrente finché:',
         'La reazione redox avviene spontaneamente', ['Il ponte salino è asciutto', 'Il catodo si scalda', 'Gli elettroni si esauriscono'],
         'Quando le concentrazioni si avvicinano all\'equilibrio la fem si annulla.'),
        ('Nella corrosione del ferro, l\'ossigeno dell\'aria:',
         'Si riduce', ['Si ossida', 'Resta invariato', 'Diventa ozono'],
         'L\'ossigeno acquista elettroni mentre il ferro li cede.'),
        ('Un riducente forte ha un potenziale di riduzione:',
         'Molto negativo', ['Molto positivo', 'Nullo', 'Sempre positivo'],
         'Cede elettroni facilmente: il suo potenziale di riduzione è basso.'),
        ('Che cosa distingue una cella galvanica da una elettrolitica?',
         'La prima produce corrente, la seconda la consuma',
         ['Sono identiche', 'La seconda produce corrente', 'La prima non ha elettrodi'],
         'Nella pila la reazione è spontanea; nell\'elettrolisi la si impone dall\'esterno.'),
    ]
    for domanda, giusta, sbagliate, spiegazione in altri:
        arg.scelta(
            domanda,
            [giusta] + sbagliate,
            giusta,
            spiegazione,
            ['Ricalcola i numeri di ossidazione.', 'Riduzione: acquisto di elettroni.', 'Anodo e catodo hanno ruoli opposti in pila ed elettrolisi.'],
        )

    return arg
