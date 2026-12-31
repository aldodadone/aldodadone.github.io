"""Chimica organica: circa 180 esercizi (13 a scelta + 7 a completamento per generatore)."""

from comune import numero_it


COMPOSTI = [
    ('metano CH₄', 16, 1), ('etano C₂H₆', 30, 2), ('propano C₃H₈', 44, 3),
    ('butano C₄H₁₀', 58, 4), ('pentano C₅H₁₂', 72, 5), ('esano C₆H₁₄', 86, 6),
    ('ottano C₈H₁₈', 114, 8), ('etene C₂H₄', 28, 2), ('propene C₃H₆', 42, 3),
    ('etino C₂H₂', 26, 2), ('benzene C₆H₆', 78, 6), ('metanolo CH₃OH', 32, 1),
    ('etanolo C₂H₅OH', 46, 2), ('acido acetico CH₃COOH', 60, 2), ('glucosio C₆H₁₂O₆', 180, 6),
    ('acetone C₃H₆O', 58, 3), ('saccarosio C₁₂H₂₂O₁₁', 342, 12), ('glicerina C₃H₈O₃', 92, 3),
]


def aggiungi(b):
    arg = b.argomento(
        'organica',
        'Chimica organica e biomolecole',
        'Triennio',
        'Idrocarburi, gruppi funzionali, nomenclatura, isomeri, reazioni e polimeri.',
    )

    def forma(i):
        return 'completamento' if i % 3 == 0 else 'scelta'

    # 1. idrogeni dei cicloalcani
    for i, n in enumerate(b.campione(list(range(3, 18)), 15)):
        idrogeni = 2 * n
        arg.quantita(
            f"Quanti atomi di idrogeno ha un cicloalcano con {numero_it(n)} atomi di carbonio?",
            idrogeni, '',
            [2 * n + 2, 2 * n - 2, n, 2 * n + 1],
            f"Chiudendo la catena in un anello si perdono due idrogeni rispetto all\'alcano: la formula è CₙH₂ₙ, quindi 2 · {numero_it(n)} = {numero_it(idrogeni)}.",
            ['Un cicloalcano ha formula CₙH₂ₙ.', f"Con n = {numero_it(n)}: 2 · {numero_it(n)} = {numero_it(idrogeni)}.", 'L\'anello toglie i due idrogeni delle estremità.'],
            forma(i),
        )
    # 2. formula generale degli idrocarburi
    formule = [
        ('alcano con 4 atomi di carbonio', 'C₄H₁₀', ['C₄H₈', 'C₄H₁₂', 'C₄H₆'], 'Gli alcani seguono CₙH₂ₙ₊₂: C₄H₁₀ è il butano.'),
        ('alchene con 3 atomi di carbonio', 'C₃H₆', ['C₃H₈', 'C₃H₄', 'C₃H₁₀'], 'Gli alcheni hanno un doppio legame e formula CₙH₂ₙ.'),
        ('alchino con 2 atomi di carbonio', 'C₂H₂', ['C₂H₄', 'C₂H₆', 'C₂H₈'], 'Gli alchini hanno un triplo legame e formula CₙH₂ₙ₋₂.'),
        ('alcano con 6 atomi di carbonio', 'C₆H₁₄', ['C₆H₁₂', 'C₆H₁₆', 'C₆H₁₀'], 'CₙH₂ₙ₊₂ con n = 6 dà C₆H₁₄, l\'esano.'),
        ('alchene con 4 atomi di carbonio', 'C₄H₈', ['C₄H₁₀', 'C₄H₆', 'C₄H₁₂'], 'CₙH₂ₙ con n = 4 dà C₄H₈, il butene.'),
        ('alchino con 4 atomi di carbonio', 'C₄H₆', ['C₄H₈', 'C₄H₁₀', 'C₄H₄'], 'CₙH₂ₙ₋₂ con n = 4 dà C₄H₆, il butino.'),
        ('alcano con 8 atomi di carbonio', 'C₈H₁₈', ['C₈H₁₆', 'C₈H₁₄', 'C₈H₂₀'], 'CₙH₂ₙ₊₂ con n = 8 dà C₈H₁₈, l\'ottano.'),
        ('alchene con 2 atomi di carbonio', 'C₂H₄', ['C₂H₆', 'C₂H₂', 'C₂H₈'], 'CₙH₂ₙ con n = 2 dà C₂H₄, l\'etene.'),
        ('alcano con 10 atomi di carbonio', 'C₁₀H₂₂', ['C₁₀H₂₀', 'C₁₀H₁₈', 'C₁₀H₂₄'], 'CₙH₂ₙ₊₂ con n = 10 dà C₁₀H₂₂, il decano.'),
        ('alchino con 3 atomi di carbonio', 'C₃H₄', ['C₃H₆', 'C₃H₈', 'C₃H₂'], 'CₙH₂ₙ₋₂ con n = 3 dà C₃H₄, il propino.'),
        ('alchene con 5 atomi di carbonio', 'C₅H₁₀', ['C₅H₁₂', 'C₅H₈', 'C₅H₁₄'], 'CₙH₂ₙ con n = 5 dà C₅H₁₀, il pentene.'),
        ('alcano con 7 atomi di carbonio', 'C₇H₁₆', ['C₇H₁₄', 'C₇H₁₈', 'C₇H₁₂'], 'CₙH₂ₙ₊₂ con n = 7 dà C₇H₁₆, l\'eptano.'),
    ]
    for domanda, giusta, sbagliate, spiegazione in formule:
        arg.scelta(
            f'Qual è la formula di un {domanda}?',
            [giusta] + sbagliate,
            giusta,
            spiegazione,
            ['Alcani: CₙH₂ₙ₊₂; alcheni: CₙH₂ₙ; alchini: CₙH₂ₙ₋₂.', 'Un doppio legame toglie due idrogeni rispetto all\'alcano.', 'Un triplo legame ne toglie quattro.'],
        )

    # 3. anidride carbonica prodotta dalla combustione
    for i, (nome, mm, n) in enumerate(b.campione(COMPOSTI, 16)):
        massa = [10, 20, 50, 100][i % 4]
        co2 = round(massa / mm * n * 44, 2)
        arg.quantita(
            f"Bruciando completamente {numero_it(massa)} g di {nome} (massa molare {numero_it(mm)} g/mol, {numero_it(n)} {'atomo' if n == 1 else 'atomi'} di carbonio per molecola) quanti grammi di CO₂ si formano?",
            co2, 'g',
            [round(massa / mm * 44, 2), round(massa / mm * n, 2), round(n * 44, 2), round(co2 / 2, 2)],
            f"Le moli di {nome} sono {numero_it(massa)} : {numero_it(mm)} = {numero_it(round(massa / mm, 3))}; ognuna dà {numero_it(n)} mol di CO₂, cioè {numero_it(round(massa / mm * n, 3))} mol · 44 g/mol = {numero_it(co2)} g.",
            ['Ogni atomo di carbonio della molecola finisce in una molecola di CO₂.', f"n({nome}) = {numero_it(massa)} : {numero_it(mm)} = {numero_it(round(massa / mm, 3))} mol.", f"n(CO₂) = {numero_it(round(massa / mm, 3))} · {numero_it(n)}; massa = {numero_it(co2)} g."],
            forma(i),
        )
    # 4. massa di carbonio in un composto
    for i, (nome, mm, n) in enumerate(b.campione(COMPOSTI, 12)):
        massa = [10, 20, 50, 100, 5, 25][i % 6]
        carbonio = round(massa * n * 12 / mm, 2)
        arg.quantita(
            f'Quanti grammi di carbonio ci sono in {numero_it(massa)} g di {nome} (massa molare {numero_it(mm)} g/mol)?',
            carbonio, 'g',
            [round(carbonio / 2, 2), round(carbonio * 2, 2), round(massa - carbonio, 2), round(n * 12, 2)],
            f'La frazione di carbonio è {numero_it(n)}·12 : {numero_it(mm)}, quindi in {numero_it(massa)} g ci sono {numero_it(carbonio)} g di carbonio.',
            ['La frazione in massa del carbonio è (12·n atomi) / massa molare.', f'{numero_it(n)}·12 : {numero_it(mm)} = {numero_it(round(n * 12 / mm, 3))}.', f'In {numero_it(massa)} g: {numero_it(carbonio)} g di C.'],
            forma(i),
        )

    # 5. legami in un alcano
    for i, n in enumerate(b.campione(list(range(1, 14)), 12)):
        legami = 3 * n + 1
        arg.quantita(
            f'Quanti legami covalenti (semplice, contando ognuno una volta) ci sono in una molecola di alcano con {numero_it(n)} atomi di carbonio?',
            legami, 'legami',
            [2 * n, 3 * n, 3 * n + 2, 2 * n + 2],
            f'Ci sono {numero_it(n - 1)} legami C–C e {numero_it(2 * n + 2)} legami C–H, in tutto {numero_it(legami)}.',
            ['Conta i legami fra carboni e quelli con l\'idrogeno.', f'{numero_it(n - 1)} legami C–C + {numero_it(2 * n + 2)} C–H.', f'Totale: {numero_it(legami)} legami.'],
            forma(i),
        )

    # 6. nomenclatura
    nomi = [
        ('Come si chiama CH₃–CH₃?', 'Etano', ['Metano', 'Propano', 'Etilene'], 'Due carboni con soli legami semplici: è l\'etano.'),
        ('Come si chiama CH₃–CH₂–CH₃?', 'Propano', ['Butano', 'Etano', 'Propene'], 'Tre atomi di carbonio in catena: propano.'),
        ('Come si chiama CH₃–CH₂–CH₂–CH₃?', 'Butano', ['Propano', 'Pentano', 'Isobutano'], 'Quattro carboni in catena lineare: butano.'),
        ('Come si chiama CH₂=CH₂?', 'Etene', ['Etano', 'Etino', 'Metano'], 'Il doppio legame dà il suffisso -ene.'),
        ('Come si chiama HC≡CH?', 'Etino', ['Etene', 'Etano', 'Propino'], 'Il triplo legame dà il suffisso -ino: è l\'acetilene.'),
        ('Come si chiama CH₃–CH₂–OH?', 'Etanolo', ['Metanolo', 'Acido acetico', 'Etanal'], 'La catena a due carboni con il gruppo –OH è l\'etanolo.'),
        ('Come si chiama CH₃–OH?', 'Metanolo', ['Etanolo', 'Metanale', 'Acido formico'], 'Un solo carbonio con il gruppo ossidrile: metanolo.'),
        ('Come si chiama CH₃–COOH?', 'Acido acetico', ['Acido formico', 'Etanolo', 'Etanal'], 'Il gruppo carbossilico su un carbonio metilico dà l\'acido acetico.'),
        ('Come si chiama CH₃–CHO?', 'Etanal', ['Etanolo', 'Acetone', 'Acido acetico'], 'Il gruppo aldeidico –CHO su un metile dà l\'etanal (acetaldeide).'),
        ('Come si chiama CH₃–CO–CH₃?', 'Propanone', ['Etanal', 'Propanale', 'Acido propionico'], 'Il gruppo chetonico fra due metili dà il propanone, cioè l\'acetone.'),
        ('Come si chiama C₆H₆?', 'Benzene', ['Esano', 'Cicloesano', 'Fenolo'], 'L\'anello aromatico a sei carboni è il benzene.'),
        ('Come si chiama CH₃–CH₂–CH₂–CH₂–CH₃?', 'Pentano', ['Butano', 'Esano', 'Pentene'], 'Cinque carboni in catena lineare: pentano.'),
        ('Come si chiama CH₃–CH₂–CH=CH₂?', 'Butene', ['Butano', 'Butino', 'Propene'], 'Quattro carboni con un doppio legame: butene.'),
        ('Come si chiama CH₃–CH₂–CH₂–OH?', 'Propanolo', ['Etanolo', 'Butanolo', 'Propanale'], 'Tre carboni con il gruppo –OH: propanolo.'),
        ('Come si chiama CH₃–CH₂–O–CH₂–CH₃?', 'Dietiletere', ['Etanolo', 'Etanoato di etile', 'Butanolo'], 'Due gruppi etilici legati a un ossigeno: è un etere.'),
        ('Come si chiama CH₃–COO–CH₂–CH₃?', 'Etanoato di etile', ['Dietiletere', 'Acido acetico', 'Etanolo'], 'È l\'estere fra acido acetico ed etanolo.'),
    ]
    for domanda, giusta, sbagliate, spiegazione in nomi:
        arg.scelta(
            domanda,
            [giusta] + sbagliate,
            giusta,
            spiegazione,
            ['Conta gli atomi di carbonio della catena più lunga.', 'Il suffisso indica il tipo di legame: -ano, -ene, -ino.', 'Il gruppo funzionale decide la desinenza: -olo, -ale, -one, -oico.'],
        )

    # 7. gruppi funzionali
    gruppi = [
        ('Il gruppo –OH caratterizza:', 'Gli alcoli', ['Gli acidi carbossilici', 'Le aldeidi', 'I chetoni'], 'Il gruppo ossidrile legato a un carbonio con soli legami semplici dà un alcol.'),
        ('Il gruppo –COOH caratterizza:', 'Gli acidi carbossilici', ['Gli alcoli', 'Gli esteri', 'Le ammine'], 'È il gruppo carbossilico, tipico degli acidi organici.'),
        ('Il gruppo –CHO caratterizza:', 'Le aldeidi', ['I chetoni', 'Gli alcoli', 'Gli eteri'], 'L\'aldeide ha il carbonile all\'estremità della catena.'),
        ('Il gruppo C=O interno alla catena caratterizza:', 'I chetoni', ['Le aldeidi', 'Gli acidi', 'Gli alcoli'], 'Nel chetone il carbonile è legato a due carboni.'),
        ('Il gruppo –NH₂ caratterizza:', 'Le ammine', ['Gli alcoli', 'Gli acidi', 'Gli esteri'], 'L\'azoto con due idrogeni dà il gruppo amminico.'),
        ('Il gruppo –COO– caratterizza:', 'Gli esteri', ['Gli acidi carbossilici', 'I chetoni', 'Gli alcoli'], 'L\'estere nasce dalla reazione fra acido e alcol.'),
        ('Il legame C–O–C caratterizza:', 'Gli eteri', ['Gli esteri', 'Gli alcoli', 'Le aldeidi'], 'Due gruppi organici legati a un ossigeno: è un etere.'),
        ('Il benzene è un esempio di:', 'Idrocarburo aromatico', ['Alcano', 'Alchene', 'Alcol'], 'L\'anello con elettroni delocalizzati dà l\'aromaticità.'),
        ('Gli zuccheri come il glucosio contengono:', 'Gruppi ossidrilici e un gruppo aldeidico o chetonico', ['Solo legami C–C', 'Gruppi carbossilici', 'Gruppi amminici'], 'Sono poliidrossialdeidi o poliidrossichetoni.'),
        ('Gli amminoacidi contengono:', 'Un gruppo amminico e uno carbossilico', ['Due gruppi carbossilici', 'Solo un gruppo amminico', 'Un gruppo estere'], 'Per questo possono formare legami peptidici.'),
        ('Un trigliceride è:', 'Un estere del glicerolo con acidi grassi', ['Un alcol semplice', 'Un amminoacido', 'Un carboidrato'], 'È il modo in cui gli organismi immagazzinano i grassi.'),
        ('Il gruppo fosfato è tipico di:', 'Nucleotidi e fosfolipidi', ['Alcani', 'Chetoni', 'Esteri semplici'], 'Compare nel DNA, nell\'ATP e nelle membrane cellulari.'),
        ('La formaldeide HCHO è:', 'Un\'aldeide', ['Un chetone', 'Un alcol', 'Un acido'], 'Ha il carbonile a un\'estremità: è l\'aldeide più semplice.'),
        ('L\'acetone è:', 'Un chetone', ['Un\'aldeide', 'Un alcol', 'Un acido'], 'Il carbonile è fra due gruppi metilici.'),
        ('Il fenolo ha:', 'Un gruppo –OH legato all\'anello aromatico', ['Un gruppo carbossilico', 'Un gruppo amminico', 'Un doppio legame isolato'], 'È un alcol aromatico, più acido degli alcoli normali.'),
        ('Il gruppo –O–CH₃ in un estere si chiama:', 'Parte alcolica dell\'estere', ['Parte acida', 'Gruppo carbossilico', 'Gruppo chetonico'], 'Negli esteri R–COO–R\' la parte R\' viene dall\'alcol.'),
        ('Un composto con due gruppi carbossilici è:', 'Un diacido', ['Un dialcol', 'Una diammina', 'Un diestere'], 'Per esempio l\'acido ossalico o l\'acido adipico.'),
        ('Il gruppo –SH caratterizza:', 'I tioli', ['Gli alcoli', 'Le ammine', 'Gli acidi'], 'Lo zolfo al posto dell\'ossigeno dà il gruppo tiolico, dall\'odore forte.'),
        ('Le proteine sono polimeri di:', 'Amminoacidi', ['Zuccheri semplici', 'Nucleotidi', 'Acidi grassi'], 'I legami peptidici uniscono gli amminoacidi in catena.'),
        ('Il DNA è un polimero di:', 'Nucleotidi', ['Amminoacidi', 'Glucosio', 'Acidi grassi'], 'Ogni nucleotide ha base azotata, zucchero e fosfato.'),
    ]
    for domanda, giusta, sbagliate, spiegazione in gruppi:
        arg.scelta(
            domanda,
            [giusta] + sbagliate,
            giusta,
            spiegazione,
            ['Riconosci il gruppo funzionale dalla formula.', 'Ogni gruppo dà proprietà chimiche caratteristiche.', 'Le biomolecole sono polimeri di unità semplici.'],
        )

    # 8. reazioni organiche
    reazioni = [
        ('La combustione completa di un idrocarburo produce:', 'Anidride carbonica e acqua', ['Monossido di carbonio e idrogeno', 'Solo acqua', 'Carbone e ossigeno'], 'Con ossigeno sufficiente il carbonio diventa CO₂ e l\'idrogeno H₂O.'),
        ('La combustione incompleta produce anche:', 'Monossido di carbonio', ['Solo anidride carbonica', 'Ossigeno puro', 'Azoto'], 'Con poco ossigeno si forma CO, un gas tossico.'),
        ('L\'addizione di idrogeno a un alchene si chiama:', 'Idrogenazione', ['Alogenazione', 'Esterificazione', 'Polimerizzazione'], 'Il doppio legame si apre e lega due atomi di idrogeno.'),
        ('L\'idrogenazione degli oli vegetali produce:', 'Grassi semisolidi (margarine)', ['Zuccheri', 'Alcoli', 'Acidi carbossilici'], 'Si saturano i doppi legami e il punto di fusione sale.'),
        ('La reazione fra un alcol e un acido carbossilico dà:', 'Un estere e acqua', ['Un\'ammina', 'Un chetone', 'Un alcano'], 'È l\'esterificazione, catalizzata da acidi.'),
        ('L\'idrolisi di un estere in ambiente basico si chiama:', 'Saponificazione', ['Esterificazione', 'Polimerizzazione', 'Ossidazione'], 'Si ottengono il sale dell\'acido (sapone) e l\'alcol.'),
        ('L\'ossidazione di un alcol primario dà:', 'Un\'aldeide e poi un acido', ['Un chetone', 'Un etere', 'Un alcano'], 'Prima si forma l\'aldeide, che ossida ulteriormente ad acido carbossilico.'),
        ('L\'ossidazione di un alcol secondario dà:', 'Un chetone', ['Un\'aldeide', 'Un acido', 'Un estere'], 'Il carbonio del gruppo –OH è già legato a due carboni.'),
        ('L\'addizione di acqua a un alchene in ambiente acido dà:', 'Un alcol', ['Un etere', 'Un chetone', 'Un acido'], 'L\'acqua si addiziona al doppio legame secondo Markovnikov.'),
        ('La polimerizzazione dell\'etene dà:', 'Polietilene', ['Polistirene', 'PVC', 'Nylon'], 'Molte molecole di etene si uniscono in catena.'),
        ('La polimerizzazione del cloruro di vinile dà:', 'PVC', ['Polietilene', 'Polipropilene', 'Teflon'], 'Il PVC è il policloruro di vinile.'),
        ('La fermentazione alcolica degli zuccheri produce:', 'Etanolo e anidride carbonica', ['Acido acetico e acqua', 'Metano e ossigeno', 'Solo etanolo'], 'I lieviti trasformano il glucosio in etanolo e CO₂.'),
        ('La fermentazione acetica dell\'etanolo produce:', 'Acido acetico', ['Metanolo', 'Acetone', 'Glucosio'], 'I batteri acetici ossidano l\'etanolo in acido acetico.'),
        ('Il cracking del petrolio serve a:', 'Spezzare le catene lunghe in molecole più piccole', ['Unire molecole piccole', 'Eliminare l\'idrogeno', 'Produrre ossigeno'], 'Si ottengono frazioni più leggere e utili, come benzina e gas.'),
    ]
    for domanda, giusta, sbagliate, spiegazione in reazioni:
        arg.scelta(
            domanda,
            [giusta] + sbagliate,
            giusta,
            spiegazione,
            ['Segui il gruppo funzionale che cambia.', 'Ossidazione: alcol → aldeide → acido; alcol secondario → chetone.', 'Esterificazione e saponificazione sono reazioni opposte.'],
        )

    # 9. isomeri e struttura
    isomeri = [
        ('Due isomeri hanno:', 'La stessa formula bruta ma struttura diversa', ['Formula bruta diversa', 'La stessa massa molare ma formula diversa', 'Sempre le stesse proprietà'], 'Per esempio butano e isobutano hanno entrambi C₄H₁₀.'),
        ('Il butano e l\'isobutano sono:', 'Isomeri di catena', ['Isomeri di posizione', 'Isomeri geometrici', 'La stessa molecola'], 'Cambia il modo in cui i carboni sono concatenati.'),
        ('L\'1-butene e il 2-butene sono:', 'Isomeri di posizione', ['Isomeri di catena', 'Isomeri funzionali', 'Lo stesso composto'], 'Cambia la posizione del doppio legame.'),
        ('L\'etanolo e il dimetiletere sono:', 'Isomeri funzionali', ['Isomeri di catena', 'Isomeri geometrici', 'Lo stesso composto'], 'Hanno la stessa formula C₂H₆O ma gruppi funzionali diversi.'),
        ('Gli isomeri cis e trans sono:', 'Isomeri geometrici', ['Isomeri di catena', 'Isomeri funzionali', 'Identici'], 'Dipendono dalla disposizione dei gruppi rispetto al doppio legame.'),
        ('Quanti isomeri di struttura ha il butano C₄H₁₀?', 'Due', ['Uno', 'Tre', 'Quattro'], 'Catena lineare (butano) e ramificata (isobutano).'),
        ('Quanti isomeri di struttura ha il pentano C₅H₁₂?', 'Tre', ['Due', 'Quattro', 'Cinque'], 'Pentano, isopentano e neopentano.'),
        ('Quanti isomeri di struttura ha l\'esano C₆H₁₄?', 'Cinque', ['Tre', 'Quattro', 'Sei'], 'Cinque catene diverse, comprese le ramificazioni.'),
        ('L\'isomeria ottica si ha quando una molecola:', 'Non è sovrapponibile alla propria immagine speculare', ['Ha un doppio legame', 'Ha formula diversa', 'È un alcano lineare'], 'Serve un carbonio chirale, legato a quattro gruppi diversi.'),
        ('Un carbonio chirale è legato a:', 'Quattro gruppi diversi', ['Due gruppi uguali', 'Tre idrogeni', 'Un doppio legame'], 'Solo così la molecola e la sua immagine speculare sono diverse.'),
        ('Il carbonio del CH₄ è chirale?', 'No, perché ha quattro idrogeni uguali', ['Sì, sempre', 'Sì, se è tetraedrico', 'Solo in acqua'], 'Servono quattro gruppi diversi.'),
        ('L\'acido lattico ha un carbonio chirale: questo significa che esiste in:', 'Due forme ottiche, destra e sinistra', ['Una sola forma', 'Tre forme', 'Nessuna forma'], 'I due enantiomeri ruotano la luce polarizzata in versi opposti.'),
    ]
    for domanda, giusta, sbagliate, spiegazione in isomeri:
        arg.scelta(
            domanda,
            [giusta] + sbagliate,
            giusta,
            spiegazione,
            ['Conta gli atomi: stessa formula, diversa disposizione.', 'Isomeria di catena, di posizione, funzionale, geometrica, ottica.', 'Il carbonio chirale ha quattro gruppi diversi.'],
        )

    # 10. polimeri
    polimeri = [
        ('Un polimero è:', 'Una molecola grande formata da unità ripetute', ['Una molecola piccola', 'Un miscuglio di gas', 'Un sale ionico'], 'Il monomero è l\'unità che si ripete nella catena.'),
        ('Il polietilene si ottiene da:', 'Etene', ['Propene', 'Cloruro di vinile', 'Stirene'], 'L\'etene polimerizza per addizione.'),
        ('Il polipropilene si ottiene da:', 'Propene', ['Etene', 'Butadiene', 'Metano'], 'Il propene forma catene con gruppi metilici laterali.'),
        ('Il PVC si ottiene da:', 'Cloruro di vinile', ['Etene', 'Propene', 'Tetrafluoroetilene'], 'Ogni unità porta un atomo di cloro.'),
        ('Il teflon si ottiene da:', 'Tetrafluoroetilene', ['Cloruro di vinile', 'Etene', 'Stirene'], 'I legami C–F rendono il materiale antiaderente.'),
        ('Il polistirene si ottiene da:', 'Stirene', ['Etene', 'Propene', 'Glucosio'], 'Lo stirene è il vinilbenzene.'),
        ('La gomma naturale è un polimero di:', 'Isoprene', ['Glucosio', 'Etene', 'Amminoacidi'], 'Il lattice dell\'albero della gomma è poliisoprene.'),
        ('Il nylon è:', 'Una poliammide', ['Un poliestere', 'Un polietilene', 'Un carboidrato'], 'Si forma per policondensazione di un diacido e una diammina.'),
        ('Il PET delle bottiglie è:', 'Un poliestere', ['Una poliammide', 'Un polietilene', 'Un alcol'], 'È il polietilentereftalato.'),
        ('La cellulosa è un polimero di:', 'Glucosio', ['Amminoacidi', 'Isoprene', 'Etene'], 'Migliaia di unità di glucosio legate insieme.'),
    ]
    for domanda, giusta, sbagliate, spiegazione in polimeri:
        arg.scelta(
            domanda,
            [giusta] + sbagliate,
            giusta,
            spiegazione,
            ['Riconosci il monomero di partenza.', 'Addizione: il monomero ha un doppio legame.', 'Condensazione: si libera una molecola piccola, come acqua.'],
        )

    # 11. concettuali
    concetti = [
        ('Che cosa studia la chimica organica?', 'I composti del carbonio', ['Tutti i composti', 'Solo i metalli', 'Solo i gas'], 'Il carbonio forma catene e anelli stabili, base della vita.'),
        ('Perché il carbonio forma tanti composti?', 'Può legarsi a sé stesso in catene e anelli', ['Ha massa atomica piccola', 'È un metallo', 'Non forma legami'], 'La versatilità dei legami C–C permette milioni di strutture.'),
        ('Gli idrocarburi contengono:', 'Solo carbonio e idrogeno', ['Carbonio, idrogeno e ossigeno', 'Solo carbonio', 'Carbonio e azoto'], 'Se compaiono altri elementi si parla di derivati.'),
        ('Gli alcani sono detti saturi perché:', 'Hanno solo legami semplici', ['Hanno doppi legami', 'Contengono ossigeno', 'Non reagiscono mai'], 'Ogni carbonio è legato al massimo possibile di idrogeni.'),
        ('Un idrocarburo insaturo contiene:', 'Doppi o tripli legami', ['Solo legami semplici', 'Ossigeno', 'Azoto'], 'La presenza di legami multipli permette reazioni di addizione.'),
        ('Il punto di ebollizione degli alcani, allungando la catena:', 'Aumenta', ['Diminuisce', 'Resta uguale', 'Diventa zero'], 'Più elettroni significa forze di London più forti.'),
        ('Gli alcani sono solubili in acqua?', 'No, sono apolari', ['Sì, molto', 'Solo quelli corti', 'Solo quelli ramificati'], '«Simile scioglie simile»: si sciolgono in solventi apolari.'),
        ('La reazione tipica degli alcani è:', 'La sostituzione (per esempio con il cloro)', ['L\'addizione', 'L\'idrolisi', 'La saponificazione'], 'Non hanno legami multipli da aprire.'),
        ('La reazione tipica degli alcheni è:', 'L\'addizione', ['La sostituzione', 'La saponificazione', 'La neutralizzazione'], 'Il doppio legame si apre e lega nuovi atomi.'),
        ('Il benzene è particolarmente stabile perché:', 'Gli elettroni dell\'anello sono delocalizzati', ['Ha legami semplici isolati', 'È un alcano ramificato', 'Contiene ossigeno'], 'L\'aromaticità dà una stabilità aggiuntiva.'),
        ('Un alcol è una molecola con:', 'Un gruppo –OH legato a un carbonio alifatico', ['Un gruppo –COOH', 'Un gruppo carbonilico', 'Un anello aromatico'], 'Il gruppo ossidrile dà legami a idrogeno e punti di ebollizione alti.'),
        ('Gli acidi carbossilici sono più acidi degli alcoli perché:', 'Lo ione carbossilato è stabilizzato dalla risonanza', ['Hanno massa maggiore', 'Sono apolari', 'Contengono azoto'], 'La carica negativa si distribuisce su due ossigeni.'),
        ('Un estere si riconosce per il gruppo:', '–COO–', ['–OH', '–COOH', '–NH₂'], 'Deriva dalla condensazione di acido e alcol.'),
        ('I grassi sono:', 'Esteri del glicerolo con acidi grassi', ['Alcoli semplici', 'Carboidrati', 'Proteine'], 'Sono trigliceridi, con catene lunghe apolari.'),
        ('I saponi sono:', 'Sali di acidi grassi', ['Alcoli', 'Esteri neutri', 'Amidi'], 'Hanno una testa idrofila e una coda idrofoba.'),
        ('Le proteine sono formate da:', 'Catene di amminoacidi unite da legami peptidici', ['Zuccheri', 'Nucleotidi', 'Acidi grassi'], 'La sequenza degli amminoacidi determina la funzione.'),
        ('Il glucosio è:', 'Un monosaccaride', ['Un disaccaride', 'Un polisaccaride', 'Un amminoacido'], 'È lo zucchero semplice più diffuso.'),
        ('Il saccarosio è:', 'Un disaccaride formato da glucosio e fruttosio', ['Un monosaccaride', 'Un polisaccaride', 'Un alcol'], 'È il comune zucchero da tavola.'),
        ('Amido e cellulosa differiscono per:', 'Il modo in cui sono legate le unità di glucosio', ['La formula del glucosio', 'Il numero di atomi di carbonio', 'La presenza di azoto'], 'Noi digeriamo l\'amido ma non la cellulosa.'),
        ('Il petrolio è:', 'Una miscela di idrocarburi', ['Una sostanza pura', 'Un composto organico singolo', 'Un elemento'], 'Si separa per distillazione frazionata in base al punto di ebollizione.'),
    ]
    for domanda, giusta, sbagliate, spiegazione in concetti:
        arg.scelta(
            domanda,
            [giusta] + sbagliate,
            giusta,
            spiegazione,
            ['Il carbonio è al centro di tutta la chimica organica.', 'Saturi: solo legami semplici; insaturi: doppi o tripli.', 'I gruppi funzionali determinano le proprietà.'],
        )

    # 12. carbonio chirale
    chirali = [
        ('Un carbonio è chirale quando è legato a:', 'Quattro gruppi diversi', ['Quattro idrogeni', 'Tre gruppi uguali', 'Un doppio legame'], 'Solo con quattro gruppi diversi la molecola non è sovrapponibile allo specchio.'),
        ('Nel 2-butanolo CH₃–CH(OH)–CH₂–CH₃ il carbonio 2 è chirale?', 'Sì, è legato a quattro gruppi diversi', ['No, ha due idrogeni', 'No, è un alcano', 'Solo se è in acqua'], 'H, OH, CH₃ e C₂H₅: quattro gruppi diversi.'),
        ('Nel 2-propanolo il carbonio centrale è chirale?', 'No, ha due gruppi metile uguali', ['Sì, sempre', 'Sì, per l\'ossigeno', 'Dipende dalla temperatura'], 'Due CH₃ uguali impediscono la chiralità.'),
        ('Una molecola chirale e la sua immagine speculare sono:', 'Enantiomeri', ['Isomeri di catena', 'Lo stesso composto', 'Polimeri'], 'Sono isomeri ottici non sovrapponibili.'),
        ('Gli enantiomeri hanno proprietà fisiche:', 'Quasi identiche, ma ruotano la luce in modo opposto', ['Completamente diverse', 'Identiche in tutto', 'Nulle'], 'Si distinguono con la luce polarizzata.'),
        ('Nel glucosio ci sono più carboni chirali: per questo esistono:', 'Molti stereoisomeri', ['Un solo composto', 'Solo due forme', 'Nessuna forma'], 'Ogni carbonio chirale raddoppia le possibilità.'),
        ('L\'acido amminico glicina è chirale?', 'No, ha due idrogeni sul carbonio alfa', ['Sì, ha quattro gruppi diversi', 'Sì, per il gruppo acido', 'Solo nei viventi'], 'Tutti gli altri amminoacidi proteici sono chirali.'),
        ('La chiralità è importante in farmacologia perché:', 'I due enantiomeri possono avere effetti diversi', ['Cambia la massa molare', 'Non ha importanza', 'Rende le molecole apolari'], 'Un enantiomero può essere attivo e l\'altro no, o addirittura dannoso.'),
    ]
    for domanda, giusta, sbagliate, spiegazione in chirali:
        arg.scelta(
            domanda,
            [giusta] + sbagliate,
            giusta,
            spiegazione,
            ['Cerca un carbonio con quattro gruppi diversi.', 'Due gruppi uguali escludono la chiralità.', 'Gli enantiomeri ruotano la luce polarizzata.'],
        )

    # 13. gradi di insaturazione
    insaturazioni = [
        ('C₃H₈', 0), ('C₃H₆', 1), ('C₃H₄', 2), ('C₄H₁₀', 0), ('C₄H₈', 1), ('C₄H₆', 2),
        ('C₅H₁₂', 0), ('C₅H₁₀', 1), ('C₆H₁₄', 0), ('C₆H₁₂', 1), ('C₆H₆', 4), ('C₂H₂', 2),
    ]
    for i, (formula, gradi) in enumerate(b.campione(insaturazioni, 12)):
        arg.quantita(
            f'Quanti gradi di insaturazione (doppi legami o anelli) ha un idrocarburo con formula {formula}?',
            gradi, '',
            [gradi + 1, gradi + 2, gradi + 3, gradi + 4],
            f'Per un idrocarburo i gradi di insaturazione valgono (2C + 2 − H)/2: con {formula} si ottiene {numero_it(gradi)}.',
            ['Un alcano ha 0 gradi, un alchene 1, un alchino 2.', 'Formula: (2·C + 2 − H) : 2.', f'Per {formula} il risultato è {numero_it(gradi)}.'],
            forma(i),
        )

    # 14. formula bruta dalla composizione percentuale
    composizioni = [
        ('40,0% di carbonio, 6,7% di idrogeno e 53,3% di ossigeno', 'CH₂O', ['C₂H₄O', 'CH₄O', 'C₂H₂O'],
         'Dividendo le percentuali per le masse atomiche si ottiene il rapporto 1 : 2 : 1, cioè CH₂O (formula del glucosio e dell\'acido acetico).'),
        ('52,2% di carbonio, 13,0% di idrogeno e 34,8% di ossigeno', 'C₂H₆O', ['CH₄O', 'C₂H₄O', 'C₃H₈O'],
         'Il rapporto è 2 : 6 : 1: è la formula dell\'etanolo.'),
        ('75,0% di carbonio e 25,0% di idrogeno', 'CH₄', ['CH₃', 'C₂H₆', 'CH₂'],
         'Il rapporto C : H è 1 : 4: è il metano.'),
        ('92,3% di carbonio e 7,7% di idrogeno', 'CH', ['CH₂', 'C₂H₂', 'C₂H₄'],
         'Il rapporto è 1 : 1, come nel benzene (CH moltiplicato per 6).'),
        ('62,1% di carbonio, 10,3% di idrogeno e 27,6% di ossigeno', 'C₃H₆O', ['C₂H₄O', 'C₃H₈O', 'C₄H₈O'],
         'Il rapporto è 3 : 6 : 1, la formula del propanone (acetone).'),
        ('85,7% di carbonio e 14,3% di idrogeno', 'CH₂', ['CH₄', 'C₂H₂', 'CH'],
         'Il rapporto è 1 : 2, come nell\'etene (CH₂ moltiplicato per 2).'),
        ('54,5% di carbonio, 9,1% di idrogeno e 36,4% di ossigeno', 'C₂H₄O', ['CH₂O', 'C₂H₆O', 'C₃H₆O'],
         'Il rapporto è 2 : 4 : 1, la formula dell\'etanale (acetaldeide).'),
        ('66,7% di carbonio, 11,1% di idrogeno e 22,2% di ossigeno', 'C₄H₈O', ['C₃H₆O', 'C₄H₁₀O', 'C₂H₄O'],
         'Il rapporto è 4 : 8 : 1, per esempio il butanale.'),
    ]
    for composizione, giusta, sbagliate, spiegazione in composizioni:
        arg.scelta(
            f'Un composto organico contiene {composizione}. Qual è la sua formula bruta?',
            [giusta] + sbagliate,
            giusta,
            spiegazione,
            ['Dividi ogni percentuale per la massa atomica dell\'elemento.', 'Trova il rapporto più semplice fra le moli.', 'C = 12, H = 1, O = 16 g/mol.'],
        )

    return arg
