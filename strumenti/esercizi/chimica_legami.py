"""Legami chimici: circa 185 esercizi (13 a scelta + 7 a completamento per generatore)."""

from comune import numero_it


ELETTRONEGATIVITA = {
    'H': 2.1, 'Li': 1.0, 'C': 2.5, 'N': 3.0, 'O': 3.5, 'F': 4.0, 'Na': 0.9, 'Mg': 1.2,
    'Al': 1.5, 'Si': 1.8, 'P': 2.1, 'S': 2.5, 'Cl': 3.0, 'K': 0.8, 'Ca': 1.0, 'Br': 2.8,
    'I': 2.5, 'Fe': 1.8, 'Cu': 1.9, 'Zn': 1.6,
}


def aggiungi(b):
    arg = b.argomento(
        'legami',
        'Legami chimici',
        'Biennio',
        'Legame ionico, covalente puro e polare, metallico, elettronegatività, ottetto.',
    )

    def forma(i):
        return 'completamento' if i % 3 == 0 else 'scelta'

    # 1. legami covalenti per completare l'ottetto
    valenze = [
        ('carbonio', 'C', 4, 4), ('azoto', 'N', 5, 3), ('ossigeno', 'O', 6, 2), ('fluoro', 'F', 7, 1),
        ('silicio', 'Si', 4, 4), ('fosforo', 'P', 5, 3), ('zolfo', 'S', 6, 2), ('cloro', 'Cl', 7, 1),
        ('bromo', 'Br', 7, 1), ('iodio', 'I', 7, 1), ('selenio', 'Se', 6, 2),
    ]
    for i, (nome, simbolo, v, legami) in enumerate(b.campione(valenze, 20)):
        arg.quantita(
            f'Quanti legami covalenti semplici forma un atomo di {nome} ({simbolo}), che ha {v} elettroni di valenza, per completare l\'ottetto?',
            legami, 'legame' if legami == 1 else 'legami',
            [v, 8 - v, v + 1, max(1, 8 - v + 1)],
            f'Per l\'ottetto servono 8 elettroni: partendo da {v}, l\'atomo ne condivide {legami} in altrettanti legami semplici.',
            ['L\'ottetto è lo strato esterno con 8 elettroni.', f'Da {v} elettroni ne mancano {8 - v}, ma l\'idrogeno si ferma a 2.', f'Il {nome} forma {legami} legami covalenti.'],
            forma(i),
        )

    # 2. elettroni mancanti all'ottetto
    for i, (nome, simbolo, v, legami) in enumerate(b.campione(valenze, 16)):
        mancanti = 8 - v
        arg.quantita(
            f'Quanti elettroni mancano a un atomo di {nome} ({simbolo}, gruppo con {v} elettroni di valenza) per completare l\'ottetto?',
            mancanti, 'elettrone' if mancanti == 1 else 'elettroni',
            [v, legami, mancanti + 1, max(1, mancanti - 1)],
            f'Con {v} elettroni di valenza e un ottetto di 8, ne mancano 8 − {v} = {mancanti}.',
            ['L\'ottetto richiede 8 elettroni nello strato esterno.', f'8 − {v} = {mancanti}.', f'Il {nome} tende a formare {legami} legami per completarli.'],
            forma(i),
        )

    # 3. tipo di legame dalla differenza di elettronegatività
    coppie = [
        ('Na', 'Cl'), ('K', 'Cl'), ('Mg', 'O'), ('Ca', 'Cl'), ('Li', 'F'), ('Na', 'O'), ('K', 'F'),
        ('H', 'Cl'), ('H', 'O'), ('C', 'O'), ('H', 'N'), ('C', 'Cl'), ('C', 'N'), ('Al', 'Cl'),
        ('Si', 'O'), ('Fe', 'Cl'), ('Cu', 'Cl'), ('H', 'Br'), ('H', 'I'), ('S', 'O'), ('P', 'H'),
        ('Cl', 'Cl'), ('O', 'O'), ('C', 'C'),
    ]
    for i, (a, c) in enumerate(b.campione(coppie, 20)):
        ea, ec = ELETTRONEGATIVITA[a], ELETTRONEGATIVITA[c]
        delta = round(abs(ea - ec), 1)
        if delta >= 1.9:
            tipo = 'Ionico'
        elif delta >= 0.4:
            tipo = 'Covalente polare'
        else:
            tipo = 'Covalente puro'
        altri = [t for t in ('Ionico', 'Covalente polare', 'Covalente puro') if t != tipo]
        arg.scelta(
            f'Che tipo di legame si forma fra {a} e {c} (elettronegatività {numero_it(ea)} e {numero_it(ec)})?',
            [tipo] + altri + ['Legame a idrogeno'],
            tipo,
            f'La differenza di elettronegatività è {numero_it(delta)}: {"oltre 1,9 il legame è ionico" if tipo == "Ionico" else "fra 0,4 e 1,9 il legame è covalente polare" if tipo == "Covalente polare" else "sotto 0,4 il legame è covalente puro"}.',
            [f'ΔEN = {numero_it(max(ea, ec))} − {numero_it(min(ea, ec))} = {numero_it(delta)}.', 'Oltre 1,9 gli elettroni passano del tutto: legame ionico.', 'Fra 0,4 e 1,9 sono condivisi ma spostati: covalente polare; sotto 0,4 è puro.'],
        )

    # 4. elettroni di valenza totali in una molecola
    molecole = [
        ('H₂O', 8), ('CO₂', 16), ('NH₃', 8), ('CH₄', 8), ('N₂', 10), ('O₂', 12), ('HCl', 8),
        ('H₂', 2), ('Cl₂', 14), ('CO', 10), ('SO₂', 18), ('C₂H₆', 14), ('H₂S', 8), ('PH₃', 8),
    ]
    for i, (formula, totali) in enumerate(b.campione(molecole, 14)):
        arg.quantita(
            f'Quanti elettroni di valenza mette in gioco in tutto la molecola {formula}?',
            totali, 'elettroni',
            [totali + 2, totali - 2, totali * 2, totali // 2],
            f'Si sommano gli elettroni di valenza di tutti gli atomi: per {formula} il totale è {totali}.',
            ['Conta gli elettroni dello strato esterno di ogni atomo.', f'Per {formula} il totale è {totali}.', 'Servono per disegnare la struttura di Lewis.'],
            forma(i),
        )

    # 5. coppie di elettroni condivise
    condivise = [
        ('H₂', 1), ('O₂', 2), ('N₂', 3), ('HCl', 1), ('CO', 3), ('H₂O', 2), ('CO₂', 4),
        ('CH₄', 4), ('NH₃', 3), ('C₂H₄', 6), ('C₂H₂', 5), ('Cl₂', 1), ('HCN', 4), ('SO₂', 4),
    ]
    for i, (formula, coppie_n) in enumerate(b.campione(condivise, 14)):
        arg.quantita(
            f'Quante coppie di elettroni sono condivise nella molecola {formula}?',
            coppie_n, 'coppie',
            [coppie_n + 1, max(1, coppie_n - 1), coppie_n * 2, coppie_n + 2],
            f'Ogni legame è una coppia di elettroni: nella molecola {formula} le coppie condivise sono {coppie_n}.',
            ['Un legame semplice è una coppia, un doppio sono due, un triplo tre.', f'Contando i legami di {formula} si ottengono {coppie_n} coppie.', 'Gli elettroni non condivisi restano come coppie solitarie.'],
            forma(i),
        )

    # 6. coppie solitarie
    solitarie = [
        ('H₂O', 'ossigeno', 2), ('NH₃', 'azoto', 1), ('HCl', 'cloro', 3), ('CH₄', 'carbonio', 0),
        ('HF', 'fluoro', 3), ('H₂S', 'zolfo', 2), ('PH₃', 'fosforo', 1), ('H₂O', 'idrogeno', 0),
        ('CO₂', 'ossigeno', 2), ('O₂', 'ossigeno', 2), ('N₂', 'azoto', 1), ('HBr', 'bromo', 3),
    ]
    for i, (formula, atomo, n) in enumerate(b.campione(solitarie, 12)):
        arg.quantita(
            f'Quante coppie solitarie ha l\'atomo di {atomo} nella molecola {formula}?',
            n, 'coppie',
            [n + 1, max(1, n - 1), n + 2, n * 2],
            f'Dopo aver formato i legami, all\'atomo di {atomo} di {formula} restano {n} coppie non condivise.',
            ['Disegna la struttura di Lewis della molecola.', 'Togli dagli elettroni di valenza quelli usati nei legami.', f'Restano {n} coppie solitarie.'],
            forma(i),
        )

    # 7. concettuali sui tipi di legame
    tipi = [
        ('Il legame fra sodio e cloro nel cloruro di sodio (NaCl) è:',
         'Ionico',
         ['Covalente puro', 'Covalente polare', 'Metallico'],
         'Il sodio cede un elettrone al cloro: si formano ioni Na⁺ e Cl⁻ che si attraggono.'),
        ('Nella molecola di acqua il legame fra ossigeno e idrogeno è:',
         'Covalente polare',
         ['Covalente puro', 'Ionico', 'Metallico'],
         'L\'ossigeno è più elettronegativo: gli elettroni del legame sono spostati verso di lui.'),
        ('Su che cosa si basa il legame metallico?',
         'Elettroni delocalizzati fra gli ioni positivi del reticolo',
         ['Elettroni condivisi fra due atomi', 'Trasferimento completo di elettroni', 'Attrazione fra molecole'],
         'Gli elettroni esterni sono liberi di muoversi fra gli ioni positivi: da qui conducibilità e malleabilità.'),
        ('Un legame covalente puro si forma fra atomi:',
         'Con elettronegatività uguale o quasi',
         ['Con elettronegatività molto diversa', 'Di metalli diversi', 'Con carica opposta'],
         'Se nessuno dei due attira di più, gli elettroni restano equamente condivisi.'),
        ('Il legame ionico si forma di solito fra:',
         'Un metallo e un non metallo',
         ['Due non metalli', 'Due metalli', 'Due gas nobili'],
         'Il metallo cede elettroni e il non metallo li acquista: nascono ioni di segno opposto.'),
        ('Che cosa tiene insieme gli atomi in una molecola di azoto N₂?',
         'Un legame covalente triplo',
         ['Un legame ionico', 'Un legame a idrogeno', 'Un legame metallico'],
         'Ogni azoto condivide tre coppie di elettroni: il legame triplo è molto forte.'),
        ('I composti ionici allo stato solido:',
         'Non conducono la corrente, ma la conducono fusi o in soluzione',
         ['Conducono sempre', 'Non conducono mai', 'Sono tutti gas'],
         'Gli ioni sono bloccati nel reticolo; quando si muovono liberamente trasportano carica.'),
        ('Il legame covalente dativo si ha quando:',
         'Una coppia di elettroni è fornita da un solo atomo',
         ['Gli elettroni sono trasferiti', 'Si forma un reticolo metallico', 'Gli atomi hanno elettronegatività uguale'],
         'Per esempio nello ione ammonio NH₄⁺ l\'azoto mette a disposizione la coppia per il legame con H⁺.'),
        ('La malleabilità dei metalli si spiega con:',
         'La possibilità degli ioni di scorrere mantenendo il mare di elettroni',
         ['Legami ionici forti', 'Legami a idrogeno', 'Molecole separate'],
         'Gli strati di ioni possono scivolare senza rompere il legame, perché gli elettroni restano delocalizzati.'),
        ('Un composto con legame ionico ha in genere:',
         'Punti di fusione alti',
         ['Punti di fusione bassissimi', 'Sempre odore intenso', 'Molecole discrete'],
         'Le attrazioni elettrostatiche nel reticolo sono forti e vanno vinte con molto calore.'),
        ('Che cosa indica l\'ottetto?',
         'Otto elettroni nello strato esterno, configurazione stabile',
         ['Otto legami per atomo', 'Otto protoni nel nucleo', 'Otto atomi per molecola'],
         'È la configurazione dei gas nobili, a cui tendono gli altri elementi.'),
        ('Il legame a idrogeno è:',
         'Un\'attrazione fra molecole, più debole di un legame covalente',
         ['Un legame covalente fra due idrogeni', 'Un legame ionico', 'Un legame metallico'],
         'Si instaura fra H legato a O, N o F e una coppia solitaria vicina: spiega l\'alto punto di ebollizione dell\'acqua.'),
        ('Nella molecola di cloro Cl₂ il legame è:',
         'Covalente puro',
         ['Ionico', 'Covalente polare', 'Metallico'],
         'I due atomi sono identici: condividono gli elettroni senza spostamento.'),
        ('Il legame fra due atomi di carbonio in un alcano è:',
         'Covalente puro',
         ['Ionico', 'Covalente polare', 'Metallico'],
         'Il carbonio ha la stessa elettronegatività di se stesso: il legame C–C è apolare.'),
        ('Che cosa distingue un legame covalente polare da uno puro?',
         'La differenza di elettronegatività fra gli atomi',
         ['Il numero di elettroni condivisi', 'La presenza di ioni', 'La massa degli atomi'],
         'Se ΔEN è fra 0,4 e 1,9 la nuvola elettronica è spostata verso l\'atomo più elettronegativo.'),
        ('Un reticolo cristallino ionico è tenuto insieme da:',
         'Attrazioni elettrostatiche fra ioni di segno opposto',
         ['Legami a idrogeno', 'Forze di London', 'Elettroni delocalizzati'],
         'Ogni ione positivo è circondato da ioni negativi e viceversa.'),
    ]
    for domanda, giusta, sbagliate, spiegazione in tipi:
        arg.scelta(
            domanda,
            [giusta] + sbagliate,
            giusta,
            spiegazione,
            ['Individua se gli atomi sono metalli o non metalli.', 'Confronta le elettronegatività.', 'Ricorda che i composti ionici formano reticoli, non molecole.'],
        )

    # 8. forze intermolecolari
    forze = [
        ('Le forze di London sono:',
         'Attrazioni deboli fra molecole apolari, per dipoli istantanei',
         ['Legami ionici', 'Legami covalenti', 'Attrazioni fra ioni'],
         'Sono le più deboli, ma diventano importanti nelle molecole grandi.'),
        ('L\'acqua ha un punto di ebollizione alto perché:',
         'Forma molti legami a idrogeno',
         ['Ha legami ionici', 'È una molecola apolare', 'Ha massa molecolare alta'],
         'Ogni molecola può formare fino a quattro legami a idrogeno con le vicine.'),
        ('Fra molecole di CO₂ si stabiliscono:',
         'Forze di London',
         ['Legami a idrogeno', 'Legami ionici', 'Legami metallici'],
         'La CO₂ è apolare, quindi resta un gas a temperatura ambiente.'),
        ('Il legame a idrogeno si forma quando l\'idrogeno è legato a:',
         'O, N o F',
         ['C o S', 'Na o K', 'Fe o Cu'],
         'Solo questi atomi, piccoli e molto elettronegativi, danno legami a idrogeno efficaci.'),
        ('Le forze intermolecolari rispetto ai legami chimici sono:',
         'Più deboli',
         ['Più forti', 'Uguali', 'Sempre nulle'],
         'Per questo le sostanze molecolari fondono e bollono a temperature più basse.'),
        ('Perché l\'acqua liquida ha una tensione superficiale alta?',
         'Per le forti attrazioni fra le sue molecole',
         ['Perché è apolare', 'Perché contiene ioni', 'Perché è densa'],
         'I legami a idrogeno tirano le molecole verso l\'interno e formano una «pellicola» in superficie.'),
        ('Un gas nobile ha forze intermolecolari:',
         'Molto deboli',
         ['Fortissime', 'Ioniche', 'Covalenti'],
         'Gli atomi sono neutri e stabili: si attraggono solo con forze di London.'),
        ('L\'etanolo bolle a 78 °C e l\'etere a 35 °C perché:',
         'L\'etanolo forma legami a idrogeno, l\'etere no',
         ['L\'etanolo è più leggero', 'L\'etere è ionico', 'L\'etanolo è apolare'],
         'Il gruppo –OH dell\'etanolo permette legami a idrogeno fra molecole.'),
        ('I dipoli permanenti si hanno in molecole:',
         'Polari, con distribuzione asimmetrica delle cariche',
         ['Apolari e simmetriche', 'Ioniche', 'Monoatomiche'],
         'Per esempio HCl ha un dipolo permanente; CO₂, simmetrica, non ce l\'ha.'),
        ('Che cosa succede alle forze di London aumentando la massa molecolare?',
         'Diventano più forti',
         ['Diventano più deboli', 'Restano uguali', 'Spariscono'],
         'Più elettroni ci sono, più facile è deformare la nuvola e creare dipoli istantanei.'),
    ]
    for domanda, giusta, sbagliate, spiegazione in forze:
        arg.scelta(
            domanda,
            [giusta] + sbagliate,
            giusta,
            spiegazione,
            ['Distingui legami intramolecolari e forze intermolecolari.', 'I legami a idrogeno richiedono H legato a O, N o F.', 'Le molecole apolari hanno solo forze di London.'],
        )

    # 9. polarità delle molecole
    polarita = [
        ('La molecola di CO₂ è apolare perché:',
         'È lineare e i due dipoli si annullano',
         ['I legami sono ionici', 'Il carbonio non ha elettroni', 'Ha un solo legame'],
         'I due legami C=O sono polari ma opposti: la somma vettoriale è nulla.'),
        ('La molecola di H₂O è polare perché:',
         'È piegata e i dipoli non si annullano',
         ['È lineare', 'I legami sono ionici', 'L\'ossigeno è meno elettronegativo'],
         'La forma angolare a circa 105° lascia un dipolo risultante diretto verso l\'ossigeno.'),
        ('Un solvente polare scioglie meglio:',
         'Le sostanze ioniche e polari',
         ['Le sostanze apolari', 'I metalli', 'I gas nobili'],
         '«Simile scioglie simile»: le cariche del solvente circondano e separano gli ioni.'),
        ('La molecola di CH₄ è:',
         'Apolare, perché è tetraedrica e simmetrica',
         ['Polare, perché ha quattro legami', 'Ionica', 'Lineare'],
         'I quattro dipoli C–H, tutti uguali e disposti simmetricamente, si annullano.'),
        ('In HCl il polo negativo sta:',
         'Sul cloro',
         ['Sull\'idrogeno', 'Al centro del legame', 'Su entrambi'],
         'Il cloro è più elettronegativo e attira verso di sé la nuvola elettronica.'),
        ('L\'ammoniaca NH₃ è una molecola:',
         'Polare, a forma di piramide',
         ['Apolare e planare', 'Lineare apolare', 'Ionica'],
         'La coppia solitaria sull\'azoto dà un dipolo che non si annulla.'),
        ('Che cosa significa che una molecola è polare?',
         'Ha una distribuzione asimmetrica di carica, con un dipolo',
         ['Contiene ioni liberi', 'Ha legami ionici', 'È sempre un acido'],
         'Il baricentro delle cariche positive non coincide con quello delle negative.'),
        ('Due molecole con la stessa formula bruta ma forma diversa:',
         'Possono avere polarità diversa',
         ['Hanno sempre la stessa polarità', 'Sono sempre apolari', 'Sono sempre ioni'],
         'La geometria decide se i dipoli dei legami si sommano o si annullano.'),
    ]
    for domanda, giusta, sbagliate, spiegazione in polarita:
        arg.scelta(
            domanda,
            [giusta] + sbagliate,
            giusta,
            spiegazione,
            ['Disegna la geometria della molecola.', 'I dipoli dei legami si sommano come vettori.', 'Una molecola simmetrica può essere apolare anche con legami polari.'],
        )

    # 10. legame a idrogeno
    idrogeno = [
        ('Quale sostanza ha il punto di ebollizione più alto?',
         'H₂O',
         ['H₂S', 'H₂Se', 'CH₄'],
         'Solo l\'acqua forma una rete estesa di legami a idrogeno.'),
        ('Il legame a idrogeno nell\'acqua è responsabile di:',
         'Tensione superficiale, alto calore specifico e dilatazione anomala',
         ['Della conducibilità elettrica', 'Del pH neutro', 'Della durezza del ghiaccio'],
         'Le proprietà anomale dell\'acqua derivano tutte dalle attrazioni fra le molecole.'),
        ('Quanti legami a idrogeno può formare in media una molecola d\'acqua?',
         'Fino a quattro',
         ['Uno solo', 'Due, mai di più', 'Nessuno'],
         'Due con le coppie solitarie dell\'ossigeno e due con i propri idrogeni.'),
        ('Il ghiaccio galleggia perché:',
         'Il reticolo di legami a idrogeno lo rende meno denso dell\'acqua liquida',
         ['È più freddo', 'Contiene aria', 'Ha legami ionici'],
         'Nel ghiaccio le molecole sono disposte in modo aperto: la densità scende a 0,92 g/cm³.'),
        ('Il legame a idrogeno si trova anche in:',
         'NH₃ e HF',
         ['CH₄ e CO₂', 'NaCl e KCl', 'Fe e Cu'],
         'Azoto e fluoro, come l\'ossigeno, sono abbastanza elettronegativi.'),
        ('Perché l\'acqua è un buon solvente per i sali?',
         'Le sue molecole polari circondano e separano gli ioni',
         ['Perché è apolare', 'Perché è acida', 'Perché ha legami ionici'],
         'Il polo negativo circonda i cationi e quello positivo gli anioni: il sale si dissolve.'),
        ('Il legame a idrogeno rispetto a quello covalente è:',
         'Circa dieci volte più debole',
         ['Più forte', 'Della stessa forza', 'Sempre nullo'],
         'Basta poca energia per romperlo, ed è per questo che l\'acqua evapora facilmente.'),
        ('L\'alta capacità termica dell\'acqua dipende da:',
         'L\'energia necessaria a rompere i legami a idrogeno',
         ['Dalla sua massa molare bassa', 'Dai legami ionici', 'Dalla sua acidità'],
         'Prima di scaldarsi, l\'acqua deve rompere molti legami fra le molecole.'),
    ]
    for domanda, giusta, sbagliate, spiegazione in idrogeno:
        arg.scelta(
            domanda,
            [giusta] + sbagliate,
            giusta,
            spiegazione,
            ['Il legame a idrogeno richiede H legato a O, N o F.', 'È un\'attrazione fra molecole, non un legame vero e proprio.', 'Spiega molte proprietà anomale dell\'acqua.'],
        )

    # 11. carica degli ioni
    cariche = [
        ('sodio', 'Na', '+1', 'Na⁺'), ('potassio', 'K', '+1', 'K⁺'), ('magnesio', 'Mg', '+2', 'Mg²⁺'),
        ('calcio', 'Ca', '+2', 'Ca²⁺'), ('alluminio', 'Al', '+3', 'Al³⁺'), ('litio', 'Li', '+1', 'Li⁺'),
        ('cloro', 'Cl', '-1', 'Cl⁻'), ('ossigeno', 'O', '-2', 'O²⁻'), ('zolfo', 'S', '-2', 'S²⁻'),
        ('fluoro', 'F', '-1', 'F⁻'), ('bromo', 'Br', '-1', 'Br⁻'), ('azoto', 'N', '-3', 'N³⁻'),
        ('zinco', 'Zn', '+2', 'Zn²⁺'), ('argento', 'Ag', '+1', 'Ag⁺'), ('bario', 'Ba', '+2', 'Ba²⁺'),
        ('iodio', 'I', '-1', 'I⁻'),
    ]
    for i, (nome, simbolo, carica, ione) in enumerate(b.campione(cariche, 16)):
        candidati = [f'{simbolo}⁺', f'{simbolo}²⁺', f'{simbolo}³⁺', f'{simbolo}⁻', f'{simbolo}²⁻', f'{simbolo}³⁻']
        opzioni = [ione] + [x for x in candidati if x != ione][:3]
        arg.scelta(
            f'Quale ione forma più facilmente l\'atomo di {nome} ({simbolo})?',
            opzioni,
            ione,
            f'Il {nome} raggiunge la configurazione stabile dello ione {ione}, con carica {carica}.',
            [f'Il {nome} ha {carica[1:]} elettroni da cedere o acquistare secondo il suo gruppo.', f'Lo ione corrispondente è {ione}.', 'I metalli cedono elettroni, i non metalli li acquistano.'],
        )

    # 12. formule dei composti ionici
    formule = [
        ('Qual è la formula del cloruro di sodio?', 'NaCl', ['Na₂Cl', 'NaCl₂', 'Na₂Cl₂'], 'Na⁺ e Cl⁻ hanno cariche uguali e opposte: serve un ione di ciascuno.'),
        ('Qual è la formula del cloruro di calcio?', 'CaCl₂', ['CaCl', 'Ca₂Cl', 'Ca₂Cl₂'], 'Ca²⁺ richiede due Cl⁻ per bilanciare la carica.'),
        ('Qual è la formula dell\'ossido di magnesio?', 'MgO', ['Mg₂O', 'MgO₂', 'Mg₂O₂'], 'Mg²⁺ e O²⁻ si compensano con un ione di ciascuno.'),
        ('Qual è la formula dell\'ossido di alluminio?', 'Al₂O₃', ['AlO', 'Al₃O₂', 'Al₂O'], 'Servono due Al³⁺ e tre O²⁻ per avere carica totale nulla.'),
        ('Qual è la formula del solfato di sodio?', 'Na₂SO₄', ['NaSO₄', 'Na₂SO₃', 'Na(SO₄)₂'], 'Due Na⁺ bilanciano lo ione solfato SO₄²⁻.'),
        ('Qual è la formula del carbonato di calcio?', 'CaCO₃', ['Ca₂CO₃', 'CaCO₂', 'Ca(CO₃)₂'], 'Ca²⁺ e CO₃²⁻ hanno cariche opposte e uguali.'),
        ('Qual è la formula del nitrato di argento?', 'AgNO₃', ['Ag₂NO₃', 'AgNO₂', 'Ag(NO₃)₂'], 'Ag⁺ e NO₃⁻ si combinano uno a uno.'),
        ('Qual è la formula del cloruro di ferro(III)?', 'FeCl₃', ['FeCl', 'FeCl₂', 'Fe₂Cl₃'], 'Fe³⁺ richiede tre Cl⁻.'),
        ('Qual è la formula dell\'idrossido di calcio?', 'Ca(OH)₂', ['CaOH', 'Ca₂OH', 'CaOH₂'], 'Ca²⁺ richiede due ioni OH⁻.'),
        ('Qual è la formula del fosfato di calcio?', 'Ca₃(PO₄)₂', ['CaPO₄', 'Ca₂PO₄', 'Ca(PO₄)₃'], 'Tre Ca²⁺ e due PO₄³⁻ danno carica totale nulla.'),
        ('Qual è la formula del solfuro di sodio?', 'Na₂S', ['NaS', 'NaS₂', 'Na₂S₂'], 'S²⁻ richiede due Na⁺.'),
        ('Qual è la formula del bromuro di magnesio?', 'MgBr₂', ['MgBr', 'Mg₂Br', 'Mg₂Br₂'], 'Mg²⁺ richiede due Br⁻.'),
    ]
    for domanda, giusta, sbagliate, spiegazione in formule:
        arg.scelta(
            domanda,
            [giusta] + sbagliate,
            giusta,
            spiegazione,
            ['Scrivi le cariche degli ioni.', 'La somma delle cariche deve essere zero.', 'Controlla il numero di ioni necessari a bilanciare.'],
        )

    # 13. geometria delle molecole
    geometrie = [
        ('Che forma ha la molecola di CH₄?', 'Tetraedrica', ['Lineare', 'Angolare', 'Piramidale'], 'I quattro legami si dispongono il più lontano possibile: angoli di circa 109°.'),
        ('Che forma ha la molecola di CO₂?', 'Lineare', ['Angolare', 'Tetraedrica', 'Piramidale'], 'Due soli gruppi attorno al carbonio: si dispongono a 180°.'),
        ('Che forma ha la molecola di H₂O?', 'Angolare', ['Lineare', 'Tetraedrica', 'Trigionale planare'], 'Le due coppie solitarie sull\'ossigeno chiudono l\'angolo a circa 105°.'),
        ('Che forma ha la molecola di NH₃?', 'Piramidale', ['Lineare', 'Trigionale planare', 'Tetraedrica'], 'Tre legami e una coppia solitaria danno una piramide a base triangolare.'),
        ('Che forma ha la molecola di BF₃?', 'Trigionale planare', ['Tetraedrica', 'Angolare', 'Lineare'], 'Tre gruppi attorno al boro si dispongono a 120° sullo stesso piano.'),
        ('L\'angolo di legame nell\'acqua è di circa:', '105°', ['180°', '120°', '90°'], 'Le coppie solitarie respingono i legami e riducono l\'angolo da 109° a circa 105°.'),
        ('L\'angolo di legame nel metano è di circa:', '109,5°', ['180°', '120°', '90°'], 'La geometria tetraedrica massimizza la distanza fra i quattro legami.'),
        ('La teoria VSEPR dice che i gruppi attorno a un atomo:',
         'Si dispongono il più lontano possibile',
         ['Si dispongono a caso', 'Formano sempre un angolo di 90°', 'Sono sempre due'],
         'Le coppie di elettroni si respingono e cercano la distanza massima.'),
        ('Una molecola con due gruppi e nessuna coppia solitaria è:', 'Lineare', ['Angolare', 'Tetraedrica', 'Piramidale'], 'Due gruppi si dispongono a 180°, come in CO₂ o BeCl₂.'),
        ('Le coppie solitarie rispetto ai legami occupano:', 'Più spazio', ['Meno spazio', 'Lo stesso spazio', 'Nessuno spazio'], 'Sono legate a un solo nucleo e si allargano di più, comprimendo gli angoli.'),
    ]
    for domanda, giusta, sbagliate, spiegazione in geometrie:
        arg.scelta(
            domanda,
            [giusta] + sbagliate,
            giusta,
            spiegazione,
            ['Conta i gruppi attorno all\'atomo centrale.', 'Le coppie solitarie occupano più spazio.', 'Due gruppi: lineare; tre: trigonale; quattro: tetraedrica.'],
        )

    # 14. numero di legami covalenti in una molecola
    legami_totali = [
        ('H₂O', 2), ('CO₂', 4), ('NH₃', 3), ('CH₄', 4), ('N₂', 3), ('O₂', 2),
        ('HCl', 1), ('H₂', 1), ('C₂H₆', 7), ('C₂H₄', 6),
    ]
    for i, (formula, legami) in enumerate(b.campione(legami_totali, 10)):
        arg.quantita(
            f'Quanti legami covalenti ci sono nella molecola {formula} (contando un legame doppio come due)?',
            legami, 'legami',
            [legami + 1, max(1, legami - 1), legami * 2, legami + 2],
            f'Nella molecola {formula} ci sono {numero_it(legami)} legami in tutto.',
            ['Disegna la struttura di Lewis.', 'Ogni legame è una coppia di elettroni condivisa.', f'Per {formula} i legami sono {numero_it(legami)}.'],
            forma(i),
        )

    # 15. numero di atomi in una molecola
    atomi = [
        ('H₂O', 3), ('CO₂', 3), ('NH₃', 4), ('CH₄', 5), ('C₂H₆', 8),
        ('C₆H₁₂O₆', 24), ('H₂SO₄', 7), ('C₂H₅OH', 9),
    ]
    for i, (formula, totali) in enumerate(b.campione(atomi, 8)):
        arg.quantita(
            f'Quanti atomi ci sono in tutto in una molecola di {formula}?',
            totali, 'atomi',
            [totali + 1, totali - 1, totali * 2, totali + 3],
            f'Sommando i pedici di {formula} si ottengono {numero_it(totali)} atomi.',
            ['I pedici indicano quanti atomi di ogni elemento ci sono.', f'Per {formula} la somma è {numero_it(totali)}.', 'Una molecola può contenere molti atomi diversi.'],
            forma(i),
        )

    return arg
