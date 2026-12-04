"""Genetica molecolare: circa 180 esercizi (13 a scelta + 7 a completamento per generatore)."""

import math

from comune import numero_it


def aggiungi(b):
    arg = b.argomento(
        'genetica',
        'Genetica molecolare',
        'Triennio',
        'DNA, replicazione, trascrizione e traduzione, codice genetico, mutazioni e biotecnologie.',
    )

    def forma(i):
        return 'completamento' if i % 3 == 0 else 'scelta'

    # 1. percentuale di guanina dall'adenina
    for i, adenina in enumerate(b.campione([10, 15, 20, 22, 25, 28, 30, 32, 35, 40], 10)):
        guanina = 50 - adenina
        arg.quantita(
            f'In un DNA a doppia elica l\'adenina è il {numero_it(adenina)}% delle basi. Qual è la percentuale di guanina?',
            guanina, '%',
            [adenina, 100 - adenina, guanina * 2, round(guanina / 2, 1)],
            f'A = T e G = C, quindi G + C = {numero_it(100 - 2 * adenina)}% e G = {numero_it(guanina)}%.',
            ['Le basi complementari sono in uguale quantità: A = T e G = C.', f'A + T = {numero_it(2 * adenina)}%, quindi G + C = {numero_it(100 - 2 * adenina)}%.', f'G = {numero_it(guanina)}%.'],
            forma(i),
        )

    # 2. basi del filamento complementare
    filamenti = [(12, 18, 20, 14), (30, 20, 25, 35), (8, 22, 30, 16), (25, 15, 35, 45),
                 (40, 10, 10, 40), (18, 32, 22, 8), (45, 5, 30, 70), (22, 28, 18, 12),
                 (10, 40, 40, 10), (35, 25, 15, 25)]
    for i, (a, t, g, c) in enumerate(b.campione(filamenti, 10)):
        if i % 2 == 0:
            base, attesa, altra = "adenine", t, "timine"
        else:
            base, attesa, altra = "guanine", c, "citosine"
        arg.quantita(
            f"Un tratto di DNA a doppia elica ha un filamento con {numero_it(a)} adenine, {numero_it(t)} timine, {numero_it(g)} guanine e {numero_it(c)} citosine. Quante {base} contiene l'altro filamento?",
            attesa, base,
            [a if base == "adenine" else g, g if base == "adenine" else a, round(attesa / 2, 1), attesa * 2],
            f"Ogni {base[:-1]} di un filamento è appaiata a una {altra[:-1]} dell'altro: le {base} del secondo filamento sono {numero_it(attesa)}.",
            ["A si appaia con T e G con C.", f"Le {base} dell'altro filamento corrispondono alle {altra} di questo.", f"Sono {numero_it(attesa)} {base}."],
            forma(i),
        )

    # 3. amminoacidi da basi
    for i, basi in enumerate(b.campione([9, 12, 30, 60, 90, 120, 300, 600, 900, 1500], 10)):
        amminoacidi = basi // 3
        arg.quantita(
            f'Un tratto di mRNA contiene {numero_it(basi)} basi. Quanti amminoacidi codifica al massimo?',
            amminoacidi, 'amminoacidi',
            [basi, basi // 2, basi // 4, basi * 3],
            f'Il codice genetico è a triplette: {numero_it(basi)} : 3 = {numero_it(amminoacidi)} amminoacidi.',
            ['Tre basi formano un codone.', f'{numero_it(basi)} : 3.', f'{numero_it(amminoacidi)} amminoacidi.'],
            forma(i),
        )

    # 4. combinazioni di codoni
    for i, basi in enumerate(b.campione([1, 2, 3, 4, 5, 6, 2, 3], 6)):
        arg.quantita(
            f'Con un alfabeto di 4 basi, quante sequenze diverse si possono scrivere lunghe {numero_it(basi)} basi?',
            4 ** basi, 'sequenze',
            [4 * basi, 4 ** (basi + 1), 4 ** (basi - 1) if basi > 1 else 1, 2 ** basi],
            f'Per ogni posizione ci sono 4 scelte: 4^{numero_it(basi)} = {numero_it(4 ** basi)} sequenze.',
            ['Si moltiplica 4 per sé stesso tante volte quante sono le posizioni.', f'4^{numero_it(basi)}.', f'{numero_it(4 ** basi)} sequenze.'],
            forma(i),
        )

    # 5. molecole di DNA dopo le replicazioni
    for i, n in enumerate(b.campione([2, 3, 4, 5, 6, 7, 8, 10, 12, 14], 10)):
        arg.quantita(
            f'Una molecola di DNA si replica {numero_it(n)} volte. Quante molecole di DNA si ottengono?',
            2 ** n, 'molecole',
            [n * 2, 2 ** (n - 1) if n > 1 else 3, 2 ** n * 2, n * n],
            f'A ogni replicazione il numero raddoppia: 2^{numero_it(n)} = {numero_it(2 ** n)} molecole.',
            ['La replicazione è semiconservativa: ogni molecola ne produce due.', 'Dopo n cicli le molecole sono 2ⁿ.', f'2^{numero_it(n)} = {numero_it(2 ** n)}.'],
            forma(i),
        )

    # 6. percentuale complessiva di G + C
    for i, guanina in enumerate(b.campione([10, 15, 20, 22, 25, 28, 30, 35], 8)):
        arg.quantita(
            f'In un DNA la guanina è il {numero_it(guanina)}% delle basi. Qual è la percentuale complessiva di guanina e citosina?',
            2 * guanina, '%',
            [guanina, 100 - 2 * guanina, guanina / 2, 100 - guanina],
            f'G = C, quindi G + C = 2 · {numero_it(guanina)} = {numero_it(2 * guanina)}%.',
            ['Guanina e citosina sono complementari e in uguale quantità.', f'2 · {numero_it(guanina)}.', f'{numero_it(2 * guanina)}%.'],
            forma(i),
        )

    # 7. lunghezza del DNA
    for i, coppie in enumerate(b.campione([100, 500, 1000, 2000, 5000, 10000], 6)):
        nanometri = round(coppie * 0.34, 1)
        arg.quantita(
            f'Un tratto di DNA ha {numero_it(coppie)} paia di basi e ogni paio è lungo 0,34 nm. Quanto è lungo il tratto?',
            nanometri, 'nm',
            [round(nanometri / 2, 1), round(nanometri * 2, 1), coppie, round(coppie * 0.17, 1)],
            f'Si moltiplica la lunghezza di un paio di basi per il numero di paia: {numero_it(coppie)} · 0,34 = {numero_it(nanometri)} nm.',
            ['Ogni paio di basi misura 0,34 nm.', f'{numero_it(coppie)} · 0,34.', f'{numero_it(nanometri)} nm.'],
            forma(i),
        )

    # 8. legami a idrogeno
    for i, (at, gc) in enumerate(b.campione([(10, 20), (20, 10), (15, 25), (30, 30), (5, 40),
                                              (25, 15), (12, 18), (40, 20), (8, 22), (18, 12)], 10)):
        legami = 2 * at + 3 * gc
        arg.quantita(
            f'Un tratto di DNA contiene {numero_it(at)} coppie A-T e {numero_it(gc)} coppie G-C. Quanti legami a idrogeno ci sono in tutto?',
            legami, 'legami',
            [at + gc, 3 * at + 2 * gc, legami * 2, at * 3 + gc * 2],
            f'A e T formano 2 legami, G e C ne formano 3: 2 · {numero_it(at)} + 3 · {numero_it(gc)} = {numero_it(legami)}.',
            ['A-T ha due legami a idrogeno, G-C ne ha tre.', f'{numero_it(2 * at)} + {numero_it(3 * gc)}.', f'{numero_it(legami)} legami.'],
            forma(i),
        )

    # 9. cicli di PCR
    for i, cicli in enumerate(b.campione([5, 10, 15, 20, 25, 30], 6)):
        arg.quantita(
            f'In una PCR si parte da una copia di DNA e ogni ciclo raddoppia il numero di copie. Quante copie ci sono dopo {numero_it(cicli)} cicli?',
            2 ** cicli, 'copie',
            [cicli * 2, 2 ** (cicli - 1), 2 ** cicli * 2, cicli ** 2],
            f'La crescita è esponenziale: 2^{numero_it(cicli)} = {numero_it(2 ** cicli)} copie.',
            ['Ogni ciclo raddoppia le copie.', f'2^{numero_it(cicli)}.', f'{numero_it(2 ** cicli)} copie.'],
            forma(i),
        )

    # 10. quanti cicli di PCR servono
    for i, copie in enumerate(b.campione([128, 256, 512, 1024, 2048, 4096, 64, 8192, 32, 16384], 10)):
        cicli = int(round(math.log2(copie)))
        arg.quantita(
            f"In una PCR ogni ciclo raddoppia il numero di copie. Quanti cicli servono per ottenere {numero_it(copie)} copie partendo da una sola?",
            cicli, "cicli",
            [round(copie / 2, 0), round(copie / 10, 0), cicli * 2, round(math.log2(copie) * 1.5, 1)],
            f"Bisogna trovare l'esponente: 2^{numero_it(cicli)} = {numero_it(copie)}, quindi servono {numero_it(cicli)} cicli.",
            ["Ogni ciclo moltiplica per 2 il numero di copie.", f"2^{numero_it(cicli)} = {numero_it(copie)}.", f"Servono {numero_it(cicli)} cicli."],
            forma(i),
        )

    # 11. struttura del DNA
    struttura = [
        ('Il DNA è formato da:', 'Due filamenti antiparalleli avvolti a elica', ['Un solo filamento lineare', 'Tre filamenti intrecciati', 'Una catena di amminoacidi'],
         'I due filamenti sono complementari e hanno direzioni opposte.'),
        ('I nucleotidi del DNA contengono:', 'Un gruppo fosfato, uno zucchero desossiribosio e una base azotata',
         ['Un amminoacido e un fosfato', 'Solo una base azotata', 'Glucosio e una proteina'],
         'Lo zucchero dell\'RNA è invece il ribosio.'),
        ('Quali basi sono complementari?', 'A con T e G con C', ['A con G e T con C', 'A con C e G con T', 'A con U e G con C'],
         'Le coppie si tengono unite da legami a idrogeno.'),
        ('Nel DNA l\'adenina si appaia con:', 'La timina', ['La guanina', 'La citosina', 'L\'uracile'],
         'Nell\'RNA al posto della timina c\'è l\'uracile.'),
        ('Lo scheletro zucchero-fosfato si trova:', 'All\'esterno dell\'elica', ['Al centro dell\'elica', 'Solo alle estremità', 'Nel nucleolo'],
         'Le basi azotate sono rivolte verso l\'interno.'),
        ('Il legame che unisce nucleotidi consecutivi nello stesso filamento è:', 'Il legame fosfodiesterico',
         ['Il legame a idrogeno', 'Il legame peptidico', 'Il legame ionico'],
         'Unisce il fosfato di un nucleotide allo zucchero del successivo.'),
        ('La regola di Chargaff afferma che:', 'A = T e G = C', ['A = G e T = C', 'A + T = G + C', 'Tutte le basi sono uguali'],
         'Aiuta a capire la struttura a doppia elica.'),
        ('Dove si trova il DNA nelle cellule eucarioti?', 'Nel nucleo, e in piccola parte nei mitocondri', ['Solo nei mitocondri', 'Nel citoplasma soltanto', 'Nei ribosomi'],
         'Mitocondri e cloroplasti hanno DNA proprio.'),
        ('Le proteine istoni servono a:', 'Impacchettare il DNA nei cromosomi', ['Copiare il DNA', 'Formare i ribosomi', 'Trasportare ossigeno'],
         'La cromatina è DNA avvolto sugli istoni.'),
        ('Un cromosoma duplicato è formato da:', 'Due cromatidi fratelli uniti dal centromero', ['Un solo filamento di DNA', 'Due nuclei', 'Quattro eliche libere'],
         'I cromatidi si separano durante la divisione cellulare.'),
        ('Il DNA differisce dall\'RNA perché:', 'Ha desossiribosio e timina invece di ribosio e uracile',
         ['Ha più basi', 'È a singolo filamento', 'Non contiene fosfato'],
         'L\'RNA è di solito a singolo filamento e contiene uracile.'),
        ('Il patrimonio genetico di una specie è:', 'L\'insieme del DNA di tutti i suoi cromosomi', ['Una sola proteina', 'L\'RNA dei ribosomi', 'Il numero di cellule'],
         'Si chiama anche genoma.'),
    ]
    for domanda, giusta, sbagliate, spiegazione in struttura:
        arg.scelta(
            domanda,
            [giusta] + sbagliate,
            giusta,
            spiegazione,
            ['Due filamenti antiparalleli con basi complementari.', 'A-T e G-C tengono uniti i filamenti.', 'Lo scheletro zucchero-fosfato è esterno.'],
        )

    # 12. replicazione
    replicazione = [
        ('La replicazione del DNA è detta semiconservativa perché:', 'Ogni nuova molecola ha un filamento vecchio e uno nuovo',
         ['Si conserva un solo filamento in tutto', 'Il DNA non cambia', 'Si perdono entrambi i filamenti'],
         'Fu dimostrato con l\'esperimento di Meselson e Stahl.'),
        ('L\'enzima che allunga il nuovo filamento è:', 'La DNA polimerasi', ['La RNA polimerasi', 'La ligasi soltanto', 'L\'elicasi'],
         'Aggiunge nucleotidi complementari al filamento stampo.'),
        ('L\'elicasi serve a:', 'Aprire la doppia elica', ['Unire i frammenti', 'Copiare l\'RNA', 'Formare i ribosomi'],
         'Rompe i legami a idrogeno fra le basi.'),
        ('La DNA ligasi:', 'Unisce i frammenti di DNA', ['Apre l\'elica', 'Trascrive i geni', 'Sintetizza proteine'],
         'Salda i frammenti di Okazaki.'),
        ('La replicazione avviene:', 'Prima della divisione cellulare, nella fase S', ['Durante l\'anafase', 'Solo nei gameti', 'Solo in presenza di luce'],
         'Il DNA deve essere duplicato prima della mitosi o della meiosi.'),
        ('I frammenti di Okazaki si formano:', 'Sul filamento che si sintetizza in modo discontinuo',
         ['Sul filamento veloce', 'Nel nucleolo', 'Durante la traduzione'],
         'La DNA polimerasi procede solo in una direzione.'),
        ('Perché la replicazione è fedele?', 'La DNA polimerasi corregge gli errori', ['Il DNA non può sbagliare', 'Gli errori vengono ignorati', 'Non ci sono controlli'],
         'L\'attività di correzione di bozze riduce gli errori a circa uno su un miliardo.'),
        ('Dopo la replicazione, ogni cromosoma ha:', 'Due cromatidi identici', ['Un solo cromatidio', 'Quattro cromatidi', 'Nessun cromatidio'],
         'I cromatidi fratelli sono copie identiche.'),
        ('La replicazione nei procarioti avviene:', 'Nel citoplasma, partendo da una sola origine', ['Nel nucleo', 'Nei mitocondri', 'Nei ribosomi'],
         'Il cromosoma batterico è circolare.'),
        ('Un errore non corretto nella replicazione diventa:', 'Una mutazione', ['Una proteina nuova', 'Un enzima', 'Un cromosoma in più'],
         'Se la mutazione non viene riparata, si trasmette alle cellule figlie.'),
    ]
    for domanda, giusta, sbagliate, spiegazione in replicazione:
        arg.scelta(
            domanda,
            [giusta] + sbagliate,
            giusta,
            spiegazione,
            ['Semiconservativa: un filamento vecchio e uno nuovo.', 'Elicasi apre, polimerasi allunga, ligasi unisce.', 'La polimerasi corregge gli errori.'],
        )

    # 13. trascrizione
    trascrizione = [
        ('La trascrizione produce:', 'Una molecola di RNA', ['Una proteina', 'Due copie di DNA', 'Un lipide'],
         'Il DNA viene usato come stampo per l\'RNA.'),
        ('L\'enzima della trascrizione è:', 'La RNA polimerasi', ['La DNA polimerasi', 'La ligasi', 'L\'elicasi'],
         'Si lega al promotore e sintetizza l\'RNA.'),
        ('La trascrizione avviene:', 'Nel nucleo', ['Nel citoplasma, sui ribosomi', 'Nei mitocondri soltanto', 'Nella membrana'],
         'Negli eucarioti l\'mRNA poi esce dal nucleo.'),
        ('Il promotore è:', 'La sequenza da cui inizia la trascrizione', ['La fine del gene', 'Il codone di stop', 'Un enzima'],
         'Indica alla RNA polimerasi dove attaccarsi.'),
        ('L\'RNA messaggero serve a:', 'Portare l\'informazione dal DNA ai ribosomi', ['Formare i ribosomi', 'Trasportare amminoacidi', 'Copiare i lipidi'],
         'Viene tradotto in proteina.'),
        ('L\'RNA transfer:', 'Trasporta gli amminoacidi ai ribosomi', ['Copia il DNA', 'Forma la membrana', 'Contiene il genoma'],
         'Ha un anticodone complementare al codone dell\'mRNA.'),
        ('L\'RNA ribosomiale:', 'Fa parte della struttura dei ribosomi', ['Trasporta amminoacidi', 'Copia i geni', 'È un enzima digestivo'],
         'È il tipo di RNA più abbondante nella cellula.'),
        ('Nel mRNA il posto della timina è preso da:', 'L\'uracile', ['La guanina', 'La citosina', 'L\'adenina'],
         'L\'RNA usa U al posto di T.'),
        ('Il taglio degli introni avviene:', 'Prima che l\'mRNA esca dal nucleo', ['Nei ribosomi', 'Durante la replicazione', 'Nel citoplasma batterico'],
         'Lo splicing lascia solo gli esoni nella molecola matura.'),
        ('Se un gene viene trascritto su un filamento stampo, l\'RNA è:', 'Complementare al filamento stampo', ['Identico al filamento stampo', 'Identico a entrambi i filamenti', 'Senza basi'],
         'Ha la stessa sequenza del filamento complementare, con U al posto di T.'),
    ]
    for domanda, giusta, sbagliate, spiegazione in trascrizione:
        arg.scelta(
            domanda,
            [giusta] + sbagliate,
            giusta,
            spiegazione,
            ['La trascrizione copia il DNA in RNA.', 'RNA polimerasi, promotore, splicing.', 'mRNA, tRNA, rRNA hanno ruoli diversi.'],
        )

    # 14. traduzione e codice genetico
    traduzione = [
        ('La traduzione avviene:', 'Nei ribosomi', ['Nel nucleo', 'Nel reticolo liscio', 'Nei lisosomi'],
         'Il ribosoma legge l\'mRNA e costruisce la proteina.'),
        ('Un codone è:', 'Una tripletta di basi dell\'mRNA', ['Un amminoacido', 'Una proteina', 'Un gene intero'],
         'Ogni codone specifica un amminoacido o la fine della traduzione.'),
        ('L\'anticodone si trova:', 'Sul tRNA', ['Sull\'mRNA', 'Sul DNA', 'Sulla proteina'],
         'Si appaia al codone dell\'mRNA.'),
        ('Il codice genetico è ridondante perché:', 'Più codoni possono codificare lo stesso amminoacido',
         ['Ogni codone ha due significati', 'Ci sono pochi amminoacidi', 'I codoni non contano'],
         'Questa ridondanza protegge dalle mutazioni silenti.'),
        ('Quanti codoni esistono nel codice genetico?', '64', ['20', '32', '128'],
         'Sessantuno codificano amminoacidi, tre sono di stop.'),
        ('Il codone di inizio è:', 'AUG', ['UAA', 'UAG', 'UGA'],
         'Codifica la metionina e avvia la traduzione.'),
        ('I codoni di stop sono:', 'UAA, UAG e UGA', ['AUG, UAA e UAG', 'AAA, GGG e CCC', 'Solo UAA'],
         'Non codificano amminoacidi e interrompono la traduzione.'),
        ('Il codice genetico è universale perché:', 'Gli stessi codoni valgono in quasi tutti gli organismi',
         ['Ogni specie ha un codice diverso', 'Solo i batteri hanno un codice', 'I codoni cambiano ogni giorno'],
         'È una prova dell\'origine comune della vita.'),
        ('Durante l\'allungamento della catena:', 'Il ribosoma scorre lungo l\'mRNA aggiungendo amminoacidi',
         ['Il DNA si duplica', 'L\'mRNA viene distrutto', 'Il tRNA diventa proteina'],
         'Il peptide cresce dal primo all\'ultimo amminoacido.'),
        ('Una proteina nasce:', 'Come catena di amminoacidi che poi si ripiega', ['Già ripiegata', 'Come DNA', 'Come lipide'],
         'La forma tridimensionale determina la funzione.'),
        ('Il reticolo endoplasmatico rugoso è coinvolto perché:', 'Le proteine vengono sintetizzate sui ribosomi legati',
         ['Produce ATP', 'Copia il DNA', 'Digerisce i lipidi'],
         'Le proteine destinate alla secrezione maturano nel reticolo.'),
        ('Se un codone viene letto in modo sbagliato, la proteina:', 'Può avere un amminoacido diverso o essere troncata',
         ['Resta sempre identica', 'Diventa DNA', 'Non viene prodotta mai'],
         'Dipende dal tipo di mutazione.'),
    ]
    for domanda, giusta, sbagliate, spiegazione in traduzione:
        arg.scelta(
            domanda,
            [giusta] + sbagliate,
            giusta,
            spiegazione,
            ['Codone sull\'mRNA, anticodone sul tRNA.', '64 codoni: 61 per amminoacidi, 3 di stop.', 'AUG è l\'inizio, UAA UAG UGA la fine.'],
        )

    # 15. mutazioni
    mutazioni = [
        ('Una mutazione genica è:', 'Un cambiamento nella sequenza del DNA', ['Una divisione cellulare', 'Un cambiamento del numero di organuli', 'Un errore di trascrizione'],
         'Può nascere spontaneamente o per agenti mutageni.'),
        ('Una sostituzione di base:', 'Cambia un nucleotide con un altro', ['Aggiunge un nucleotide', 'Toglie un nucleotide', 'Duplica un cromosoma'],
         'Può essere silente, di senso o non senso.'),
        ('Una mutazione silente:', 'Non cambia l\'amminoacido', ['Cambia tutta la proteina', 'Elimina il gene', 'Blocca la replicazione'],
         'È possibile grazie alla ridondanza del codice genetico.'),
        ('Una mutazione di frame shift è causata da:', 'Un\'inserzione o una delezione', ['Una sostituzione', 'Un crossing-over', 'Una duplicazione del cromosoma'],
         'Sposta la lettura a valle e cambia tutti gli amminoacidi seguenti.'),
        ('Una mutazione non senso:', 'Introduce un codone di stop anticipato', ['Cambia un amminoacido con uno simile', 'Non ha effetto', 'Aumenta la proteina'],
         'La proteina risulta troncata.'),
        ('Le mutazioni possono essere trasmesse ai figli se:', 'Avvengono nelle cellule germinali', ['Avvengono nella pelle', 'Avvengono nei muscoli', 'Sono silenti'],
         'Le mutazioni delle cellule somatiche restano nell\'individuo.'),
        ('Un agente mutageno è:', 'Una sostanza o radiazione che aumenta le mutazioni', ['Un enzima di riparazione', 'Una proteina strutturale', 'Un vaccino'],
         'Per esempio radiazioni UV e alcune sostanze chimiche.'),
        ('La riparazione del DNA serve a:', 'Correggere gli errori prima che diventino mutazioni', ['Duplicare i cromosomi', 'Sintetizzare proteine', 'Dividere la cellula'],
         'Sistemi enzimatici riconoscono e sostituiscono le basi danneggiate.'),
        ('Una mutazione in un gene che controlla la divisione cellulare può causare:', 'Un tumore',
         ['Un\'allergia', 'Una carenza vitaminica', 'Una frattura'],
         'La perdita di controllo del ciclo cellulare porta a proliferazione incontrollata.'),
        ('Le mutazioni sono importanti nell\'evoluzione perché:', 'Generano variabilità su cui agisce la selezione',
         ['Fermano la riproduzione', 'Rendono tutti uguali', 'Non hanno effetti'],
         'Senza variabilità non ci sarebbe selezione naturale.'),
    ]
    for domanda, giusta, sbagliate, spiegazione in mutazioni:
        arg.scelta(
            domanda,
            [giusta] + sbagliate,
            giusta,
            spiegazione,
            ['Sostituzione: un nucleotide; inserzione o delezione: frame shift.', 'Silente, di senso, non senso.', 'Solo le mutazioni dei gameti si trasmettono.'],
        )

    # 16. biotecnologie
    biotec = [
        ('La PCR serve a:', 'Amplificare il DNA in laboratorio', ['Separare le proteine', 'Colorare le cellule', 'Misurare il pH'],
         'Con cicli ripetuti di denaturazione, appaiamento ed estensione.'),
        ('La PCR richiede:', 'Primer, nucleotidi, DNA polimerasi termostabile', ['Solo il DNA', 'Ribosomi e tRNA', 'Un microscopio'],
         'La Taq polimerasi resiste alle alte temperature.'),
        ('La fase di denaturazione della PCR:', 'Separa i due filamenti di DNA', ['Unisce i primer', 'Allunga la catena', 'Raffredda il campione'],
         'Avviene a circa 95 °C.'),
        ('Gli enzimi di restrizione:', 'Tagliano il DNA in punti specifici', ['Uniscono proteine', 'Copiano l\'RNA', 'Digeriscono i lipidi'],
         'Riconoscono sequenze bersaglio precise.'),
        ('Un plasmide è:', 'Un piccolo DNA circolare batterico usato come vettore', ['Una proteina di membrana', 'Un organulo eucariote', 'Un tipo di virus'],
         'Può trasportare un gene dentro un batterio.'),
        ('L\'elettroforesi su gel separa i frammenti di DNA in base a:', 'Dimensione e carica', ['Colore', 'Peso delle proteine', 'pH'],
         'I frammenti più corti migrano più velocemente.'),
        ('La CRISPR-Cas9 serve a:', 'Modificare il DNA in un punto preciso', ['Amplificare il DNA', 'Separare le proteine', 'Colorare i cromosomi'],
         'Una guida a RNA porta l\'enzima sul bersaglio.'),
        ('Un organismo transgenico:', 'Contiene un gene proveniente da un\'altra specie', ['Ha più cromosomi', 'Non ha DNA', 'È sempre un batterio'],
         'Per esempio piante resistenti agli insetti.'),
        ('Il DNA ricombinante si ottiene:', 'Unendo frammenti di DNA di origine diversa', ['Rompere le proteine', 'Colorando il DNA', 'Scaldando la cellula'],
         'Si usa nelle biotecnologie e nella produzione di insulina.'),
        ('L\'impronta genetica del DNA si usa per:', 'Identificare individui', ['Curare le infezioni', 'Produrre ATP', 'Misurare la glicemia'],
         'Confronta regioni variabili del genoma.'),
    ]
    for domanda, giusta, sbagliate, spiegazione in biotec:
        arg.scelta(
            domanda,
            [giusta] + sbagliate,
            giusta,
            spiegazione,
            ['PCR: denaturazione, appaiamento, estensione.', 'Enzimi di restrizione e plasmidi per il DNA ricombinante.', 'CRISPR modifica punti precisi del genoma.'],
        )

    # 17. regolazione dell'espressione genica
    espressione = [
        ('L\'espressione genica è:', 'Il processo con cui un gene produce una proteina', ['La duplicazione del DNA', 'La divisione cellulare', 'La morte della cellula'],
         'Comprende trascrizione e traduzione.'),
        ('Tutte le cellule di un organismo hanno lo stesso DNA ma:', 'Esprimono geni diversi', ['Hanno proteine identiche', 'Perdono geni', 'Hanno DNA diverso'],
         'Il differenziamento dipende da quali geni sono attivi.'),
        ('Un operone è:', 'Un gruppo di geni regolati insieme nei procarioti', ['Un organulo', 'Una proteina di membrana', 'Un cromosoma intero'],
         'L\'operone lac fu il primo scoperto.'),
        ('Il repressore dell\'operone lac si stacca quando:', 'C\'è lattosio', ['Manca il glucosio', 'C\'è ossigeno', 'La cellula si divide'],
         'Il lattosio funziona da induttore.'),
        ('Un fattore di trascrizione è:', 'Una proteina che regola l\'attività dei geni', ['Un enzima digestivo', 'Un lipide', 'Un nucleotide'],
         'Si lega al DNA e attiva o blocca la trascrizione.'),
        ('Le modificazioni epigenetiche:', 'Cambiano l\'espressione senza cambiare la sequenza del DNA',
         ['Cambiano la sequenza del DNA', 'Distruggono i cromosomi', 'Sono sempre ereditate'],
         'Per esempio la metilazione del DNA.'),
        ('Un gene è:', 'Un tratto di DNA che contiene l\'informazione per una proteina', ['Una proteina intera', 'Un cromosoma intero', 'Un ribosoma'],
         'Comprende anche regioni regolatrici.'),
        ('Nei procarioti la trascrizione e la traduzione:', 'Avvengono quasi contemporaneamente', ['Sono separate dal nucleo', 'Non avvengono mai', 'Avvengono nei ribosomi del nucleo'],
         'Non c\'è membrana nucleare a separarle.'),
        ('Lo splicing alternativo permette di:', 'Ottenere proteine diverse dallo stesso gene', ['Duplicare il DNA', 'Cambiare il codice genetico', 'Eliminare i ribosomi'],
         'Si combinano esoni diversi.'),
        ('L\'epigenetica può essere influenzata da:', 'Ambiente, dieta e stile di vita', ['Solo dalla genetica', 'Solo dall\'età', 'Solo dal sesso'],
         'Alcuni fattori ambientali modificano la regolazione dei geni.'),
    ]
    for domanda, giusta, sbagliate, spiegazione in espressione:
        arg.scelta(
            domanda,
            [giusta] + sbagliate,
            giusta,
            spiegazione,
            ['Stesso DNA, espressione diversa: è il differenziamento.', 'I geni si accendono e si spengono con i fattori di trascrizione.', 'L\'epigenetica modifica l\'espressione, non la sequenza.'],
        )

    # 18. identità fra due sequenze
    for i, (basi, differenze) in enumerate(b.campione([(100, 5), (200, 10), (500, 25), (1000, 40),
                                                        (300, 9), (800, 16), (150, 6), (600, 30),
                                                        (400, 8), (250, 5), (1200, 60), (900, 45)], 12)):
        identita = round((basi - differenze) / basi * 100, 2)
        arg.quantita(
            f'Due sequenze di {numero_it(basi)} basi differiscono per {numero_it(differenze)} basi. Qual è la percentuale di identità?',
            identita, '%',
            [round(differenze / basi * 100, 2), round(identita / 2, 2), round(100 - identita, 2), differenze],
            f'Le basi uguali sono {numero_it(basi - differenze)}, quindi l\'identità è {numero_it(identita)}%.',
            ['Si contano le basi uguali sul totale.', f'{numero_it(basi - differenze)} : {numero_it(basi)} · 100.', f'{numero_it(identita)}%.'],
            forma(i),
        )

    # 19. dogma centrale
    dogma = [
        ('Il dogma centrale della biologia molecolare descrive:', 'Il flusso dell\'informazione da DNA a RNA a proteine',
         ['Il passaggio da proteine a DNA', 'La duplicazione dei cromosomi', 'La digestione degli zuccheri'],
         'L\'informazione va dal DNA alla proteina.'),
        ('La trascrizione produce:', 'RNA a partire dal DNA', ['DNA a partire dall\'RNA', 'Proteine', 'Lipidi'],
         'L\'RNA polimerasi copia il gene.'),
        ('La traduzione produce:', 'Proteine a partire dall\'mRNA', ['RNA dal DNA', 'DNA dall\'RNA', 'ATP'],
         'Avviene sui ribosomi.'),
        ('La replicazione serve a:', 'Copiare il DNA prima della divisione', ['Produrre proteine', 'Sintetizzare RNA', 'Digerire i lipidi'],
         'È semiconservativa.'),
        ('Nei retrovirus il flusso è:', 'Da RNA a DNA', ['Da DNA a proteine', 'Da proteine a RNA', 'Da DNA a lipidi'],
         'Usano la trascrittasi inversa: è un\'eccezione al dogma.'),
        ('Nei procarioti trascrizione e traduzione:', 'Avvengono nello stesso compartimento', ['Sono separate dal nucleo', 'Non avvengono', 'Avvengono nei mitocondri'],
         'Non c\'è membrana nucleare.'),
        ('Negli eucarioti l\'mRNA:', 'Viene modificato prima di uscire dal nucleo', ['Esce subito intatto', 'Viene tradotto nel nucleo', 'Diventa DNA'],
         'Subisce splicing, capping e poliadenilazione.'),
        ('Un gene può produrre più proteine grazie a:', 'Splicing alternativo', ['Replicazione', 'Mutazione silente', 'Trasporto'],
         'Si combinano esoni in modi diversi.'),
        ('Le proteine chaperone servono a:', 'Aiutare il ripiegamento corretto', ['Copiare il DNA', 'Trascrivere i geni', 'Trasportare ossigeno'],
         'Preveniscono aggregazioni errate.'),
        ('Il codice genetico è definito degenerato perché:', 'Più codoni codificano lo stesso amminoacido',
         ['Un codone ha più significati', 'Ci sono pochi codoni', 'I codoni si sovrappongono'],
         'Riduce l\'effetto delle mutazioni puntiformi.'),
        ('L\'espressione di un gene può essere regolata:', 'Prima, durante e dopo la trascrizione',
         ['Solo dopo la traduzione', 'Solo durante la replicazione', 'Mai'],
         'Molti livelli di controllo permettono risposte fini.'),
        ('Un promotore si trova:', 'A monte del gene', ['Dentro l\'introne', 'Dopo il codone di stop', 'Nel ribosoma'],
         'È il punto di attacco della RNA polimerasi.'),
    ]
    for domanda, giusta, sbagliate, spiegazione in dogma:
        arg.scelta(
            domanda,
            [giusta] + sbagliate,
            giusta,
            spiegazione,
            ['DNA → RNA → proteina.', 'Retrovirus: RNA → DNA, eccezione al dogma.', 'Splicing alternativo: più proteine da un gene.'],
        )

    return arg
