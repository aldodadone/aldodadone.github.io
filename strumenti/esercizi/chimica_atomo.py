"""Atomo e tavola periodica: circa 190 esercizi (13 a scelta + 7 a completamento per generatore)."""

from comune import numero_it


ELEMENTI = [
    ('idrogeno', 1), ('elio', 2), ('litio', 3), ('berillio', 4), ('boro', 5), ('carbonio', 6),
    ('azoto', 7), ('ossigeno', 8), ('fluoro', 9), ('neon', 10), ('sodio', 11), ('magnesio', 12),
    ('alluminio', 13), ('silicio', 14), ('fosforo', 15), ('zolfo', 16), ('cloro', 17), ('argon', 18),
    ('potassio', 19), ('calcio', 20), ('ferro', 26), ('rame', 29), ('zinco', 30), ('bromo', 35),
    ('argento', 47), ('stagno', 50), ('iodio', 53), ('bario', 56), ('oro', 79), ('mercurio', 80),
    ('piombo', 82),
]

ISOTOPI = [
    ('idrogeno', 1, 1), ('idrogeno', 1, 2), ('idrogeno', 1, 3), ('elio', 2, 3), ('elio', 2, 4),
    ('litio', 3, 6), ('litio', 3, 7), ('boro', 5, 10), ('boro', 5, 11), ('carbonio', 6, 12),
    ('carbonio', 6, 13), ('carbonio', 6, 14), ('azoto', 7, 14), ('azoto', 7, 15),
    ('ossigeno', 8, 16), ('ossigeno', 8, 17), ('ossigeno', 8, 18), ('fluoro', 9, 19),
    ('neon', 10, 20), ('neon', 10, 22), ('sodio', 11, 23), ('magnesio', 12, 24),
    ('magnesio', 12, 25), ('alluminio', 13, 27), ('silicio', 14, 28), ('silicio', 14, 29),
    ('fosforo', 15, 31), ('zolfo', 16, 32), ('zolfo', 16, 34), ('cloro', 17, 35),
    ('cloro', 17, 37), ('argon', 18, 40), ('potassio', 19, 39), ('potassio', 19, 41),
    ('calcio', 20, 40), ('calcio', 20, 44), ('ferro', 26, 54), ('ferro', 26, 56),
    ('rame', 29, 63), ('rame', 29, 65), ('zinco', 30, 64), ('zinco', 30, 66),
    ('bromo', 35, 79), ('bromo', 35, 81), ('argento', 47, 107), ('argento', 47, 109),
    ('stagno', 50, 118), ('stagno', 50, 120), ('iodio', 53, 127), ('bario', 56, 137),
    ('oro', 79, 197), ('mercurio', 80, 202), ('piombo', 82, 206), ('piombo', 82, 208),
]

CONFIGURAZIONI = [
    ('2, 1', 3), ('2, 2', 4), ('2, 3', 5), ('2, 4', 6), ('2, 5', 7), ('2, 6', 8), ('2, 7', 9),
    ('2, 8', 10), ('2, 8, 1', 11), ('2, 8, 2', 12), ('2, 8, 3', 13), ('2, 8, 4', 14),
    ('2, 8, 5', 15), ('2, 8, 6', 16), ('2, 8, 7', 17), ('2, 8, 8', 18), ('2, 8, 8, 1', 19),
    ('2, 8, 8, 2', 20), ('2, 8, 18, 1', 29), ('2, 8, 18, 8', 36),
]


def aggiungi(b):
    arg = b.argomento(
        'atomo',
        'Atomo e tavola periodica',
        'Biennio',
        'Particelle subatomiche, numero atomico e di massa, isotopi, elettroni di valenza, gruppi e periodi.',
    )

    def forma(i):
        return 'completamento' if i % 3 == 0 else 'scelta'

    # 1. neutroni del nucleo di uno ione isotopico
    isotopi = ISOTOPI
    ioni = [(nome, z, a, carica) for nome, z, a in isotopi if a > z
            for carica in (1, -1, 2, -2) if abs(carica) <= z]
    for i, (nome, z, a, carica) in enumerate(b.campione(ioni, 20)):
        arg.quantita(
            f"Lo ione {nome}-{a} con carica {carica:+d} ha numero atomico {z}. Quanti neutroni contiene il suo nucleo?",
            a - z, 'neutroni',
            [a, max(1, a - z - abs(carica)), z, a + z],
            f"La carica riguarda solo gli elettroni: nel nucleo i neutroni sono A − Z = {a} − {z} = {a - z}.",
            ['Il numero di massa somma protoni e neutroni.', 'A = Z + n, quindi n = A − Z.', f"n = {a} − {z} = {a - z} neutroni."],
            forma(i),
        )
    # 2. numero atomico da elettroni e carica dello ione
    for i, (nome, z, a) in enumerate(b.campione(isotopi, 20)):
        cariche = [c for c in (2, -1, 1, -2, 3) if abs(c) <= z]
        carica = cariche[i % len(cariche)]
        elettroni = z - carica
        arg.quantita(
            f"Uno ione di {nome} con carica {carica:+d} possiede {elettroni} elettroni. Qual è il suo numero atomico?",
            z, '',
            [elettroni, z + carica, abs(carica), max(1, z - 2 * carica)],
            f"La carica dice quanti elettroni sono stati persi o acquistati, non quanti protoni ci sono: Z = elettroni + carica = {elettroni} + ({carica}) = {z}.",
            ['Lo ione ha lo stesso nucleo dell\'atomo neutro.', 'Z = numero di elettroni + carica dello ione.', f"Z = {elettroni} + ({carica}) = {z}."],
            forma(i),
        )
    # 3. elettroni di uno ione da numero di massa e neutroni
    isotopi_pesanti = [(nome, z, a) for nome, z, a in isotopi if a > z]
    for i, (nome, z, a) in enumerate(b.campione(isotopi_pesanti, 14)):
        n = a - z
        cariche = [c for c in (2, -1, 1, -2) if c < z]
        carica = cariche[i % len(cariche)]
        elettroni = z - carica
        arg.quantita(
            f"Il nuclide {nome}-{a} contiene {n} {'neutrone' if n == 1 else 'neutroni'}. Lo ione corrispondente ha carica {carica:+d}: quanti elettroni possiede?",
            elettroni, 'elettrone' if elettroni == 1 else 'elettroni',
            [z, n, a, z + carica],
            f"Prima si trovano i protoni: Z = A − n = {a} − {n} = {z}. Poi, con carica {carica:+d}, gli elettroni sono {z} − ({carica}) = {elettroni}.",
            ['A = Z + n, quindi Z = A − n.', f"Z = {a} − {n} = {z}.", f"Con carica {carica:+d}: {z} − ({carica}) = {elettroni} elettroni."],
            forma(i),
        )
    # 4. elettroni di valenza
    for i, (config, z) in enumerate(b.campione(CONFIGURAZIONI, 16)):
        valenza = int(config.split(',')[-1])
        arg.quantita(
            f'Un atomo ha la configurazione elettronica {config}. Quanti elettroni di valenza ha?',
            valenza, '',
            [valenza + 1, max(1, valenza - 1), z, 8 - valenza if valenza < 8 else 0],
            f'Gli elettroni di valenza sono quelli dello strato più esterno: l\'ultimo numero della configurazione, cioè {valenza}.',
            [f'La configurazione {config} descrive {len(config.split(","))} strati.', 'Lo strato più esterno è l\'ultimo elencato.', f'Gli elettroni di valenza sono {valenza}.'],
            forma(i),
        )

    # 5. elettroni totali
    for i, (config, z) in enumerate(b.campione(CONFIGURAZIONI, 14)):
        arg.quantita(
            f'Quanti elettroni ha in tutto un atomo con la configurazione elettronica {config}?',
            z, '',
            [z + 1, z - 1, int(config.split(',')[-1]), z + 10],
            f'Gli elettroni sono la somma dei numeri della configurazione: {config.replace(",", " +")} = {z}.',
            ['Ogni numero della configurazione conta gli elettroni di uno strato.', 'Si sommano tutti gli strati.', f'Il totale è {z} elettroni, cioè il numero atomico.'],
            forma(i),
        )

    # 6. periodo dalla configurazione
    for i, (config, z) in enumerate(b.campione(CONFIGURAZIONI, 12)):
        periodo = len(config.split(','))
        arg.quantita(
            f'In quale periodo della tavola periodica si trova un elemento con la configurazione {config}?',
            periodo, 'periodo',
            [periodo + 1, max(1, periodo - 1), int(config.split(',')[-1]), z],
            f'Il periodo è il numero di strati elettronici occupati: la configurazione {config} ne ha {periodo}.',
            ['Il periodo corrisponde al numero di livelli elettronici.', f'{config} occupa {periodo} strati.', f'L\'elemento è nel {periodo}° periodo.'],
            forma(i),
        )

    # 7. gruppo ed elettroni di valenza
    gruppi = [(1, 1), (2, 2), (13, 3), (14, 4), (15, 5), (16, 6), (17, 7), (18, 8)]
    for i, (gruppo, valenza) in enumerate(b.campione(gruppi, 16)):
        arg.quantita(
            f'Un elemento si trova nel gruppo {gruppo} della tavola periodica. Quanti elettroni di valenza ha?',
            valenza, '',
            [gruppo, 8 - valenza, valenza + 1, max(1, valenza - 1)],
            f'I gruppi 1, 2 e dal 13 al 18 indicano gli elettroni di valenza: il gruppo {gruppo} ne ha {valenza}.',
            ['Gli elementi dello stesso gruppo hanno lo stesso numero di elettroni esterni.', f'Il gruppo {gruppo} corrisponde a {valenza} elettroni di valenza.', 'Per i gruppi 13-18 vale gruppo − 10.'],
            forma(i),
        )

    # 8. massa atomica media dagli isotopi
    miscele = [
        ('cloro', 35, 75, 37, 25, 35.5),
        ('cloro', 35, 90, 37, 10, 35.2),
        ('rame', 63, 69, 65, 31, 63.62),
        ('boro', 10, 20, 11, 80, 10.8),
        ('litio', 6, 7.5, 7, 92.5, 6.93),
        ('bromo', 79, 50.7, 81, 49.3, 79.99),
        ('argento', 107, 51.8, 109, 48.2, 107.96),
        ('carbonio', 12, 98.9, 13, 1.1, 12.01),
        ('azoto', 14, 99.6, 15, 0.4, 14.0),
        ('ossigeno', 16, 99.8, 18, 0.2, 16.0),
        ('potassio', 39, 93.3, 41, 6.7, 39.13),
        ('gallio', 69, 60.1, 71, 39.9, 69.8),
    ]
    for i, (nome, m1, p1, m2, p2, media) in enumerate(b.campione(miscele, 12)):
        arg.quantita(
            f'{"L’" if nome[0] in "aeiou" else "Il "}{nome} è formato dagli isotopi di massa {numero_it(m1)} ({numero_it(p1)}%) e {numero_it(m2)} ({numero_it(p2)}%). Qual è la sua massa atomica media?',
            media, 'u',
            [round((m1 + m2) / 2, 2), m1, m2, round(media * 2, 2)],
            f'La media è pesata sulle abbondanze: {numero_it(m1)} · {numero_it(p1 / 100, 3)} + {numero_it(m2)} · {numero_it(p2 / 100, 3)} = {numero_it(media)} u.',
            ['Si moltiplica la massa di ogni isotopo per la sua abbondanza in frazione.', f'{numero_it(m1)} · {numero_it(p1 / 100, 3)} + {numero_it(m2)} · {numero_it(p2 / 100, 3)}.', f'La massa atomica media è {numero_it(media)} u.'],
            forma(i),
        )

    # 9. elettroni negli ioni
    ioni = [
        ('Na⁺', 11, 1, 10), ('Mg²⁺', 12, 2, 10), ('Al³⁺', 13, 3, 10), ('Ca²⁺', 20, 2, 18),
        ('Fe²⁺', 26, 2, 24), ('Fe³⁺', 26, 3, 23), ('K⁺', 19, 1, 18), ('Cu²⁺', 29, 2, 27),
        ('Zn²⁺', 30, 2, 28), ('Cl⁻', 17, -1, 18), ('O²⁻', 8, -2, 10), ('S²⁻', 16, -2, 18),
        ('N³⁻', 7, -3, 10), ('Br⁻', 35, -1, 36), ('F⁻', 9, -1, 10), ('H⁺', 1, 1, 0),
    ]
    for i, (simbolo, z, carica, elettroni) in enumerate(b.campione(ioni, 14)):
        mossa = 'ceduto' if carica > 0 else 'acquistato'
        arg.quantita(
            f'Lo ione {simbolo} deriva da un atomo con {numero_it(z)} elettroni che ha {mossa} {abs(carica)} elettroni. Quanti elettroni ha lo ione?',
            elettroni, '',
            [z + abs(carica), z, z - abs(carica) * 2, abs(carica)],
            f'{"Cedendo" if carica > 0 else "Acquistando"} {abs(carica)} elettroni l\'atomo passa da {z} a {elettroni} elettroni.',
            [f'Lo ione {simbolo} ha carica {carica:+d}.', f'{"Si sottraggono" if carica > 0 else "Si sommano"} {abs(carica)} elettroni a {z}.', f'Gli elettroni sono {elettroni}.'],
            forma(i),
        )

    # 10. isotopi
    isotopi_scelte = [
        ('Due isotopi dello stesso elemento hanno:',
         'Stesso numero di protoni e diverso numero di neutroni',
         ['Diverso numero atomico e stessa massa', 'Stesso numero di neutroni e diverso numero di protoni', 'Stessa massa e stesso numero di protoni'],
         'Gli isotopi hanno lo stesso numero atomico, quindi gli stessi protoni, ma numero di massa diverso per i neutroni.'),
        ('Gli isotopi di un elemento hanno proprietà chimiche quasi identiche perché:',
         'Hanno la stessa configurazione elettronica esterna',
         ['Hanno la stessa massa', 'Hanno lo stesso numero di neutroni', 'Sono tutti radioattivi'],
         'Sono gli elettroni esterni a determinare il comportamento chimico, e negli isotopi sono gli stessi.'),
        ('L\'idrogeno-1 e l\'idrogeno-3 differiscono per:',
         'Due neutroni',
         ['Due protoni', 'Due elettroni', 'La carica elettrica'],
         'Il deuterio e il trizio hanno lo stesso protone ma 1 e 2 neutroni: la differenza è di due neutroni.'),
        ('Il carbonio-14 è usato per datare i reperti perché:',
         'È radioattivo e decade con un tempo noto',
         ['È più pesante del piombo', 'Ha più protoni del carbonio normale', 'Non ha neutroni'],
         'Il ¹⁴C si forma nell\'atmosfera e decade con un tempo di dimezzamento di circa 5730 anni.'),
        ('Due isotopi hanno numero di massa 35 e 37. Che cosa cambia?',
         'Il numero di neutroni',
         ['Il numero di protoni', 'Il numero di elettroni', 'La carica del nucleo'],
         'Il numero atomico resta lo stesso; cambiano i neutroni, cioè il numero di massa.'),
        ('La massa atomica di un elemento in tavola periodica è:',
         'La media pesata delle masse degli isotopi',
         ['La massa dell\'isotopo più abbondante', 'La somma di protoni ed elettroni', 'Sempre un numero intero'],
         'Per questo la massa atomica del cloro è 35,45 u e non un numero intero.'),
        ('Un nuclide è indicato con ²³Na. Quanti protoni ha?',
         '11',
         ['23', '12', '34'],
         'Il pedice è il numero atomico: il sodio ha 11 protoni e 23 − 11 = 12 neutroni.'),
        ('Gli isotopi di uno stesso elemento hanno lo stesso:',
         'Numero atomico',
         ['Numero di massa', 'Numero di neutroni', 'Peso atomico'],
         'Per definizione gli isotopi condividono Z, cioè il numero di protoni.'),
        ('Che cosa sono i nuclidi?',
         'Specie atomiche con un determinato numero di protoni e neutroni',
         ['Solo gli atomi radioattivi', 'Molecole con lo stesso numero di atomi', 'Ioni con la stessa carica'],
         'Ogni combinazione di protoni e neutroni è un nuclide; gli isotopi sono nuclidi con lo stesso Z.'),
        ('Perché la massa atomica del cloro è 35,45 u?',
         'Perché è la media pesata di ³⁵Cl e ³⁷Cl',
         ['Perché ha 35,45 protoni', 'Perché ha 35,45 neutroni', 'Perché contiene impurità'],
         'Il cloro-35 è circa il 75% e il cloro-37 il 25%: la media pesata dà 35,45 u.'),
    ]
    for domanda, giusta, sbagliate, spiegazione in isotopi_scelte:
        arg.scelta(
            domanda,
            [giusta] + sbagliate,
            giusta,
            spiegazione,
            ['Ricorda che Z è il numero di protoni e A quello di protoni più neutroni.', 'Gli isotopi hanno lo stesso Z ma diverso A.', 'La massa atomica è una media pesata.'],
        )

    # 11. tavola periodica
    tavola = [
        ('Nella tavola periodica moderna gli elementi sono ordinati per:',
         'Numero atomico crescente',
         ['Massa atomica crescente', 'Densità crescente', 'Numero di neutroni crescente'],
         'L\'ordine è per numero di protoni: così gli elementi simili finiscono nello stesso gruppo.'),
        ('Che cosa hanno in comune gli elementi dello stesso gruppo?',
         'Lo stesso numero di elettroni di valenza',
         ['Lo stesso numero di neutroni', 'La stessa massa atomica', 'Lo stesso numero di protoni'],
         'Con gli stessi elettroni esterni si comportano in modo simile nelle reazioni.'),
        ('Lungo un periodo, da sinistra a destra, il carattere metallico:',
         'Diminuisce',
         ['Aumenta', 'Resta uguale', 'Diventa nullo'],
         'Si passa dai metalli ai semimetalli ai non metalli, fino ai gas nobili.'),
        ('Scendendo lungo un gruppo, la dimensione degli atomi:',
         'Aumenta',
         ['Diminuisce', 'Resta uguale', 'Diventa zero'],
         'Si aggiungono strati elettronici, quindi il raggio atomico cresce.'),
        ('I gas nobili stanno nel gruppo:',
         '18',
         ['1', '2', '17'],
         'Hanno lo strato esterno completo, per questo sono poco reattivi.'),
        ('I metalli alcalini sono nel gruppo:',
         '1',
         ['2', '17', '18'],
         'Con un solo elettrone di valenza cedono facilmente e formano ioni +1.'),
        ('Gli alogeni sono nel gruppo:',
         '17',
         ['1', '2', '18'],
         'Hanno sette elettroni di valenza e tendono ad acquistarne uno.'),
        ('L\'elettronegatività lungo un periodo, da sinistra a destra:',
         'Aumenta',
         ['Diminuisce', 'Resta costante', 'Dipende solo dalla massa'],
         'Il nucleo attira di più gli elettroni esterni perché la carica efficace cresce.'),
        ('Quale elemento è un semimetallo?',
         'Il silicio',
         ['Il sodio', 'Il cloro', 'Il ferro'],
         'Silicio, germanio e arsenico hanno proprietà intermedie fra metalli e non metalli.'),
        ('Gli elementi del blocco d, posti al centro della tavola, sono:',
         'I metalli di transizione',
         ['I gas nobili', 'Gli alogeni', 'I metalli alcalini'],
         'Ferro, rame, zinco e simili hanno gli elettroni di valenza negli orbitali d.'),
        ('L\'idrogeno è posto a parte perché:',
         'Ha un solo elettrone e proprietà intermedie',
         ['È un metallo alcalino perfetto', 'È un gas nobile', 'Ha due strati elettronici'],
         'Con un elettrone può sia cederlo sia condividerlo: non rientra bene in un gruppo.'),
        ('Un elemento del gruppo 16 ha quanti elettroni di valenza?',
         '6',
         ['4', '8', '2'],
         'Ossigeno, zolfo e selenio hanno sei elettroni nello strato esterno.'),
    ]
    for domanda, giusta, sbagliate, spiegazione in tavola:
        arg.scelta(
            domanda,
            [giusta] + sbagliate,
            giusta,
            spiegazione,
            ['Ricorda l\'ordine per numero atomico.', 'Gruppo = elettroni di valenza, periodo = strati.', 'Dal centro verso destra il carattere metallico cala.'],
        )

    # 12. storia del modello atomico
    storia = [
        ('Il modello di Thomson descriveva l\'atomo come:',
         'Una sfera positiva con elettroni immersi',
         ['Un nucleo centrale con elettroni in orbite', 'Una sfera indivisibile', 'Una nuvola di probabilità'],
         'È il modello «a panettone»: la carica positiva è distribuita e gli elettroni vi sono immersi.'),
        ('L\'esperimento di Rutherford con la lamina d\'oro dimostrò che:',
         'La carica positiva è concentrata in un nucleo piccolo',
         ['L\'atomo è indivisibile', 'Gli elettroni hanno carica positiva', 'Il nucleo contiene elettroni'],
         'Alcune particelle alfa rimbalzavano: segno di un nucleo denso e positivo.'),
        ('Nel modello di Bohr gli elettroni:',
         'Si muovono su orbite con energia quantizzata',
         ['Stanno fermi nel nucleo', 'Sono distribuiti uniformemente', 'Non hanno energia'],
         'Bohr spiegò lo spettro dell\'idrogeno ammettendo orbite permesse con energia definita.'),
        ('Il modello quanto-meccanico descrive l\'elettrone come:',
         'Una nuvola di probabilità (orbitale)',
         ['Una pallina su un\'orbita precisa', 'Una particella nel nucleo', 'Un\'onda sonora'],
         'Non si conosce la posizione esatta: si descrive la probabilità di trovarlo in una zona.'),
        ('La scoperta dell\'elettrone si deve a:',
         'Thomson',
         ['Rutherford', 'Dalton', 'Bohr'],
         'Con i raggi catodici Thomson misurò la carica dell\'elettrone e ne dedusse l\'esistenza.'),
        ('Il modello di Dalton prevedeva che gli atomi:',
         'Fossero indivisibili e diversi per ogni elemento',
         ['Contenessero elettroni', 'Avessero un nucleo', 'Fossero divisibili'],
         'Dalton riportò la chimica su basi atomiche, ma considerava l\'atomo indivisibile.'),
        ('Il numero quantico principale n indica:',
         'Il livello di energia e la dimensione dell\'orbitale',
         ['La forma dell\'orbitale', 'L\'orientamento nello spazio', 'Il numero di neutroni'],
         'n = 1, 2, 3... corrisponde agli strati K, L, M e così via.'),
        ('L\'esperimento di Rutherford usava:',
         'Particelle alfa contro una lamina d\'oro',
         ['Raggi catodici contro un gas', 'Un prisma con la luce', 'Una pila elettrica'],
         'Le particelle alfa, positive, rivelarono la struttura del nucleo.'),
    ]
    for domanda, giusta, sbagliate, spiegazione in storia:
        arg.scelta(
            domanda,
            [giusta] + sbagliate,
            giusta,
            spiegazione,
            ['Collega ogni modello al suo esperimento.', 'Thomson: carica diffusa; Rutherford: nucleo; Bohr: orbite quantizzate.', 'Il modello attuale parla di orbitali, non di orbite.'],
        )

    # 13. elettroni di uno ione formatosi da un atomo neutro
    for i, (nome, z) in enumerate(b.campione(ELEMENTI, 20)):
        cariche = [c for c in (1, 2, 3, -1, -2) if c < z] or [1]
        carica = cariche[i % len(cariche)]
        elettroni = z - carica
        arg.quantita(
            f"Un atomo di {nome} (Z = {numero_it(z)}) perde o acquista elettroni e diventa uno ione con carica {carica:+d}. Quanti elettroni ha lo ione?",
            elettroni, 'elettrone' if elettroni == 1 else 'elettroni',
            [z, z + carica, abs(carica), z * 2],
            f"Un catione con carica {carica:+d} ha {carica} elettroni in meno rispetto all\'atomo neutro: {z} − ({carica}) = {elettroni}.",
            ['I protoni non cambiano quando si forma uno ione.', 'Numero di elettroni = Z − carica dello ione.', f"{z} − ({carica}) = {elettroni} elettroni."],
            forma(i),
        )
    return arg
