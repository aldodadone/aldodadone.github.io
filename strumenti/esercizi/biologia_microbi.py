"""Microrganismi: circa 190 esercizi (13 a scelta + 7 a completamento per generatore)."""

import math

from comune import numero_it


def aggiungi(b):
    arg = b.argomento(
        'microbi',
        'Microrganismi e immunità',
        'Triennio',
        'Batteri, virus, funghi, microbiota, malattie infettive, difese immunitarie, laboratorio e biotecnologie.',
    )

    def forma(i):
        return 'completamento' if i % 3 == 0 else 'scelta'

    # 1. crescita di una colonia
    for i, (iniziali, generazioni) in enumerate(b.campione([(10, 3), (100, 2), (50, 4), (3, 10), (20, 5),
                                                             (200, 3), (5, 6), (500, 2), (30, 4), (1000, 3)], 10)):
        finali = iniziali * 2 ** generazioni
        arg.quantita(
            f'Una colonia parte da {numero_it(iniziali)} batteri e raddoppia a ogni generazione. Quanti batteri ci sono dopo {numero_it(generazioni)} generazioni?',
            finali, 'batteri',
            [iniziali * generazioni, iniziali * 2 ** (generazioni - 1) if generazioni > 1 else iniziali, finali * 2, iniziali * 10],
            f'Il numero raddoppia a ogni generazione: {numero_it(iniziali)} · 2^{numero_it(generazioni)} = {numero_it(finali)} batteri.',
            ['Ogni generazione raddoppia il numero.', f'2^{numero_it(generazioni)} = {numero_it(2 ** generazioni)}.', f'{numero_it(iniziali)} · {numero_it(2 ** generazioni)} = {numero_it(finali)}.'],
            forma(i),
        )

    # 2. carica batterica da una piastra diluita
    for i, (diluizione, colonie) in enumerate(b.campione([(3, 50), (4, 30), (2, 120), (5, 8), (1, 250),
                                                           (6, 5), (3, 200), (4, 45), (2, 80), (5, 12)], 10)):
        carica = colonie * 10 ** diluizione
        arg.quantita(
            f'Su una piastra si contano {numero_it(colonie)} colonie da 1 mL di un campione diluito 10^{numero_it(diluizione)}. Quanti batteri per mL c\'erano nel campione originale?',
            carica, 'batteri/mL',
            [colonie * 10 ** (diluizione - 1), colonie, colonie * 10 ** (diluizione + 1), colonie * 100],
            f'Si moltiplica per il fattore di diluizione: {numero_it(colonie)} · 10^{numero_it(diluizione)} = {numero_it(carica)} batteri/mL.',
            ['La diluizione 10^n riduce di 10^n volte la concentrazione.', f'{numero_it(colonie)} · {numero_it(10 ** diluizione)}.', f'{numero_it(carica)} batteri/mL.'],
            forma(i),
        )

    # 3. batteri sopravvissuti a un antibiotico
    for i, (totale, sopravvissuti) in enumerate(b.campione([(1000, 10), (500, 5), (2000, 20), (100, 2),
                                                            (400, 4), (10000, 50), (800, 8), (250, 25),
                                                            (600, 30), (1500, 15)], 10)):
        rimasti = round(totale * sopravvissuti / 100, 0)
        arg.quantita(
            f'Un antibiotico uccide il {numero_it(100 - sopravvissuti)}% di una popolazione di {numero_it(totale)} batteri. Quanti batteri sopravvivono?',
            rimasti, 'batteri',
            [round(totale * (100 - sopravvissuti) / 100, 0), totale, round(rimasti / 2, 0), sopravvissuti],
            f'Sopravvive il {numero_it(sopravvissuti)}%: {numero_it(totale)} · {numero_it(sopravvissuti)} : 100 = {numero_it(rimasti)} batteri.',
            ['I sopravvissuti sono la percentuale rimasta.', f'{numero_it(totale)} · {numero_it(sopravvissuti)} : 100.', f'{numero_it(rimasti)} batteri.'],
            forma(i),
        )

    # 4. replicazione virale
    for i, (virioni, cicli) in enumerate(b.campione([(2, 12), (10, 6), (100, 3), (1000, 4), (5, 8),
                                                     (50, 5), (200, 2), (3, 20)], 8)):
        copie = virioni * 2 ** cicli
        arg.quantita(
            f'Un virus raddoppia il numero di copie a ogni ciclo di replicazione. Da {numero_it(virioni)} virioni, quante copie ci sono dopo {numero_it(cicli)} cicli?',
            copie, 'copie',
            [virioni * cicli, virioni * 2 ** (cicli - 1), copie * 2, virioni * 10],
            f'La crescita è esponenziale: {numero_it(virioni)} · 2^{numero_it(cicli)} = {numero_it(copie)} copie.',
            ['Ogni ciclo raddoppia le copie.', f'2^{numero_it(cicli)} = {numero_it(2 ** cicli)}.', f'{numero_it(virioni)} · {numero_it(2 ** cicli)} = {numero_it(copie)}.'],
            forma(i),
        )

    # 5. riduzione logaritmica con la sterilizzazione
    for i, cicli in enumerate(b.campione([1, 2, 3, 4, 5], 5)):
        percentuale = round(100 * 0.1 ** cicli, 4)
        arg.quantita(
            f'Ogni ciclo di sterilizzazione riduce i batteri del 90%. Quale percentuale di batteri resta dopo {numero_it(cicli)} cicli?',
            percentuale, '%',
            [round(100 / (10 * cicli), 4), round(100 - percentuale, 4), round(10 ** -cicli, 4), round(100 / 2 ** cicli, 4)],
            f'Resta un decimo a ogni ciclo: 100 · 0,1^{numero_it(cicli)} = {numero_it(percentuale)}%.',
            ['Riduzione del 90% significa che resta il 10%.', f'0,1^{numero_it(cicli)} = {numero_it(round(0.1 ** cicli, 6))}.', f'Resta il {numero_it(percentuale)}%.'],
            forma(i),
        )

    # 6. quanti batteri in una massa data
    for i, massa in enumerate(b.campione([1, 2, 5, 0.5, 10, 0.1, 3, 20, 0.2, 4], 10)):
        batteri = round(massa * 1e9, 0)
        arg.quantita(
            f'Un batterio pesa circa 1 pg (10⁻¹² g). Quanti batteri ci sono in {numero_it(massa)} mg di biomassa batterica?',
            batteri, 'batteri',
            [round(massa * 1e6, 0), round(massa * 1e12, 0), round(massa * 1e3, 0), round(massa * 1e2, 0)],
            f'1 mg contiene 10⁹ batteri da 10⁻¹² g: {numero_it(massa)} · 10⁹ = {numero_it(batteri)} batteri.',
            ['1 mg = 10⁻³ g e 1 pg = 10⁻¹² g.', f'10⁻³ : 10⁻¹² = 10⁹ batteri per mg.', f'{numero_it(massa)} · 10⁹ = {numero_it(batteri)}.'],
            forma(i),
        )

    # 7. tempo di generazione
    for i, (inizio, fine, ore) in enumerate(b.campione([(100, 800, 6), (50, 400, 4), (200, 1600, 8),
                                                         (10, 640, 6), (500, 4000, 10), (25, 200, 3),
                                                         (40, 1280, 9), (80, 640, 3), (60, 480, 4),
                                                         (150, 1200, 3)], 10)):
        generazioni = math.log2(fine / inizio)
        minuti = round(ore * 60 / generazioni, 1)
        arg.quantita(
            f"Una colonia passa da {numero_it(inizio)} a {numero_it(fine)} batteri in {numero_it(ore)} ore. Qual è il tempo di generazione in minuti?",
            minuti, "minuti",
            [round(minuti * 2, 1), round(ore * 60, 0), round(ore * 60 / (fine / inizio), 1), round(ore * 60 / generazioni / 2, 1)],
            f"Il numero finale è {numero_it(round(fine / inizio, 0))} volte quello iniziale, cioè 2^{numero_it(generazioni)}: {numero_it(ore)} ore divise in {numero_it(generazioni)} generazioni danno {numero_it(minuti)} minuti l'una.",
            ["Si contano le generazioni dal rapporto finale/iniziale.", f"{numero_it(fine)} : {numero_it(inizio)} = {numero_it(round(fine / inizio, 0))} = 2^{numero_it(generazioni)}.", f"{numero_it(ore * 60)} minuti : {numero_it(generazioni)} = {numero_it(minuti)} minuti."],
            forma(i),
        )

    # 8. numero di generazioni
    for i, (inizio, fine, ore) in enumerate(b.campione([(100, 800, 6), (50, 400, 4), (200, 1600, 12),
                                                         (10, 640, 8), (500, 4000, 10), (25, 200, 3),
                                                         (40, 1280, 9), (80, 640, 6), (60, 480, 5),
                                                         (150, 1200, 7)], 10)):
        numero = int(round(math.log2(fine / inizio)))
        arg.quantita(
            f'Una colonia passa da {numero_it(inizio)} a {numero_it(fine)} batteri in {numero_it(ore)} ore. Quante generazioni si sono succedute?',
            numero, 'generazioni',
            [ore, round(fine / inizio, 0), numero * 2, round(ore * 2, 0)],
            f'Il numero finale è {numero_it(round(fine / inizio, 0))} volte quello iniziale, cioè 2^{numero_it(numero)}: {numero_it(numero)} generazioni.',
            ['Ogni generazione raddoppia il numero.', f'{numero_it(fine)} : {numero_it(inizio)} = {numero_it(round(fine / inizio, 0))}.', f'2^{numero_it(numero)} = {numero_it(round(fine / inizio, 0))}, quindi {numero_it(numero)} generazioni.'],
            forma(i),
        )

    # 9. soglia di immunità di gregge
    for i, r0 in enumerate(b.campione([2, 2.5, 3, 3.5, 4, 5, 6, 10], 8)):
        soglia = round((1 - 1 / r0) * 100, 1)
        arg.quantita(
            f"In un'epidemia con numero di riproduzione di base R₀ = {numero_it(r0)}, la soglia di immunità di gregge è (1 − 1/R₀) · 100. Quale percentuale della popolazione deve essere immune?",
            soglia, "%",
            [round(100 / r0, 1), round(soglia - 10, 1), round(soglia + 10, 1), round(r0 * 10, 1)],
            f"Il rapporto 1 : {numero_it(r0)} vale {numero_it(round(1 / r0, 3))}, quindi 1 − {numero_it(round(1 / r0, 3))} = {numero_it(round(1 - 1 / r0, 3))}, cioè {numero_it(soglia)}% di immuni.",
            ["La soglia cresce con la contagiosità del patogeno.", f"1 − 1/{numero_it(r0)} = {numero_it(round(1 - 1 / r0, 3))}.", f"Serve il {numero_it(soglia)}% della popolazione immune."],
            forma(i),
        )

    # 10. percentuale di batteri resistenti
    for i, (totale, resistenti) in enumerate(b.campione([(1000, 50), (2000, 100), (500, 25), (400, 40),
                                                          (10000, 200), (800, 80), (2500, 125), (600, 30),
                                                          (1500, 75), (300, 15)], 10)):
        percentuale = round(resistenti / totale * 100, 2)
        arg.quantita(
            f'Su {numero_it(totale)} batteri, {numero_it(resistenti)} sono resistenti a un antibiotico. Qual è la percentuale di resistenti?',
            percentuale, '%',
            [round(totale / resistenti, 2), round(resistenti / totale * 1000, 2), round(100 - percentuale, 2), resistenti],
            f'La percentuale è {numero_it(resistenti)} : {numero_it(totale)} · 100 = {numero_it(percentuale)}%.',
            ['Si divide il numero di resistenti per il totale.', f'{numero_it(resistenti)} : {numero_it(totale)} · 100.', f'{numero_it(percentuale)}%.'],
            forma(i),
        )

    # 11. generazioni in un tempo
    for i, (minuti, generazione) in enumerate(b.campione([(120, 20), (180, 30), (240, 40), (300, 60),
                                                           (90, 15), (360, 45), (100, 25), (150, 50),
                                                           (200, 20), (420, 35)], 10)):
        numero = minuti // generazione
        arg.quantita(
            f'Un batterio si divide ogni {numero_it(generazione)} minuti. Quante generazioni avvengono in {numero_it(minuti)} minuti?',
            numero, 'generazioni',
            [minuti - generazione, generazione, numero * 2, minuti],
            f'Si divide il tempo per la durata di una generazione: {numero_it(minuti)} : {numero_it(generazione)} = {numero_it(numero)} generazioni.',
            ['Numero di generazioni = tempo / tempo di generazione.', f'{numero_it(minuti)} : {numero_it(generazione)}.', f'{numero_it(numero)} generazioni.'],
            forma(i),
        )

    # 12. batteri
    batteri = [
        ('I batteri sono organismi:', 'Procarioti unicellulari', ['Eucarioti pluricellulari', 'Virus', 'Funghi'],
         'Non hanno nucleo né organuli membranosi.'),
        ('La parete batterica è formata da:', 'Peptidoglicano', ['Cellulosa', 'Chitina', 'Fosfolipidi'],
         'È il bersaglio di molti antibiotici.'),
        ('I batteri si riproducono per:', 'Scissione binaria', ['Mitosi', 'Meiosi', 'Fecondazione'],
         'È una divisione asessuata molto rapida.'),
        ('I batteri si distinguono in Gram positivi e negativi in base a:', 'La struttura della parete',
         ['Il numero di flagelli', 'La forma', 'Il tipo di DNA'],
         'La colorazione di Gram evidenzia differenze nella parete.'),
        ('Le forme batteriche comprendono:', 'Cocchi, bacilli e spirilli', ['Sferici soltanto', 'Solo bastoncelli', 'Solo spirali'],
         'La forma aiuta l\'identificazione al microscopio.'),
        ('I plasmidi sono:', 'Piccoli DNA circolari accessori', ['Organuli', 'Proteine', 'Virus interi'],
         'Portano geni utili, per esempio la resistenza agli antibiotici.'),
        ('I batteri possono scambiarsi geni con:', 'La coniugazione', ['La mitosi', 'La meiosi', 'La fecondazione'],
         'Un ponte citoplasmatico trasferisce il plasmide.'),
        ('Le endospore batteriche servono a:', 'Sopravvivere in condizioni estreme', ['Riprodursi', 'Muoversi', 'Fotosintetizzare'],
         'Sono forme dormienti molto resistenti.'),
        ('I cianobatteri sono importanti perché:', 'Fanno la fotosintesi e producono ossigeno', ['Causano solo malattie', 'Non hanno DNA', 'Sono eucarioti'],
         'Hanno contribuito all\'ossigenazione dell\'atmosfera.'),
        ('I batteri azotofissatori:', 'Trasformano l\'azoto atmosferico in composti utilizzabili', ['Distruggono i nitrati', 'Producono metano', 'Fanno la fotosintesi'],
         'Vivono in simbiosi con le leguminose.'),
        ('Gli antibiotici agiscono:', 'Sui batteri, non sui virus', ['Sui virus', 'Su tutti i microrganismi', 'Solo sui funghi'],
         'Colpiscono strutture batteriche specifiche.'),
        ('L\'antibiotico-resistenza nasce perché:', 'I batteri resistenti sopravvivono e si moltiplicano',
         ['Gli antibiotici perdono efficacia da soli', 'I virus diventano batteri', 'Il corpo si abitua'],
         'È un esempio di selezione naturale.'),
    ]
    for domanda, giusta, sbagliate, spiegazione in batteri:
        arg.scelta(
            domanda,
            [giusta] + sbagliate,
            giusta,
            spiegazione,
            ['Batteri: procarioti, parete di peptidoglicano.', 'Scissione binaria e plasmidi.', 'La resistenza è selezione naturale.'],
        )

    # 13. virus
    virus = [
        ('Un virus è formato da:', 'Acido nucleico e capside proteico', ['Citoplasma e nucleo', 'Parete di peptidoglicano', 'Cloroplasti'],
         'Alcuni hanno anche un involucro lipidico.'),
        ('I virus si riproducono:', 'Solo dentro una cellula ospite', ['Da soli nell\'acqua', 'Nel suolo', 'Nell\'aria'],
         'Usano i ribosomi e gli enzimi della cellula.'),
        ('Il ciclo litico:', 'Distrugge la cellula ospite', ['La mantiene viva', 'Integra il DNA senza ucciderla', 'Non produce virus'],
         'La cellula si lisa e libera i nuovi virioni.'),
        ('Il ciclo lisogeno:', 'Integra il DNA virale nel genoma dell\'ospite', ['Distrugge subito la cellula', 'Non entra nella cellula', 'Produce subito virioni'],
         'Il profago si replica con la cellula.'),
        ('I virus influenzali cambiano spesso perché:', 'Hanno un genoma a RNA con molte mutazioni', ['Hanno DNA stabile', 'Non hanno genoma', 'Sono batteri'],
         'Per questo i vaccini vanno aggiornati.'),
        ('I retrovirus:', 'Trascrivono l\'RNA in DNA', ['Trascrivono il DNA in RNA soltanto', 'Non hanno genoma', 'Sono batteri'],
         'Usano la trascrittasi inversa, come l\'HIV.'),
        ('Gli antivirali sono difficili da sviluppare perché:', 'I virus usano le funzioni della cellula ospite',
         ['I virus sono troppo grandi', 'Non hanno proteine', 'Sono tutti uguali'],
         'Bisogna colpire funzioni specifiche del virus.'),
        ('I batteriofagi infettano:', 'I batteri', ['Le piante', 'Gli animali', 'I funghi'],
         'Sono stati fondamentali per la ricerca sul DNA.'),
        ('Un vaccino stimola:', 'La memoria immunitaria', ['La produzione di antibiotici', 'La replicazione virale', 'La distruzione dei linfociti'],
         'Il sistema immunitario impara a riconoscere il patogeno.'),
        ('I virus possono essere utili in medicina come:', 'Vettori per la terapia genica', ['Antibiotici', 'Vitamine', 'Ormoni'],
         'Trasportano geni nelle cellule bersaglio.'),
        ('Un virus è considerato un parassita obbligato perché:', 'Dipendono completamente da una cellula ospite', ['Vivono liberi', 'Fanno la fotosintesi', 'Si dividono da soli'],
         'Non hanno metabolismo proprio.'),
        ('I prioni sono:', 'Proteine mal ripiegate infettive', ['Virus piccoli', 'Batteri senza parete', 'Funghi'],
         'Causano malattie neurodegenerative.'),
    ]
    for domanda, giusta, sbagliate, spiegazione in virus:
        arg.scelta(
            domanda,
            [giusta] + sbagliate,
            giusta,
            spiegazione,
            ['Ciclo litico: uccide; lisogeno: integra.', 'I retrovirus usano la trascrittasi inversa.', 'I vaccini stimolano la memoria immunitaria.'],
        )

    # 14. funghi e protisti
    funghi = [
        ('I funghi sono:', 'Eterotrofi con parete di chitina', ['Autotrofi con clorofilla', 'Procarioti', 'Virus'],
         'Assorbono i nutrienti dall\'ambiente.'),
        ('I lieviti sono:', 'Funghi unicellulari', ['Batteri', 'Alghe', 'Virus'],
         'Sono usati per la fermentazione.'),
        ('Le muffe sono:', 'Funghi filamentosi', ['Batteri', 'Protisti', 'Virus'],
         'Formano ife e micelio.'),
        ('L\'ifa è:', 'Un filamento fungino', ['Una spora', 'Una radice', 'Un flagello'],
         'L\'insieme delle ife forma il micelio.'),
        ('I funghi si riproducono con:', 'Spore', ['Semi', 'Uova', 'Gemme soltanto'],
         'Le spore sono trasportate dal vento.'),
        ('I funghi sono importanti negli ecosistemi perché:', 'Decompongono la materia organica', ['Fanno la fotosintesi', 'Producono ossigeno', 'Fissano l\'azoto'],
         'Insieme ai batteri chiudono i cicli dei nutrienti.'),
        ('Le micorrize sono:', 'Simbiosi fra funghi e radici', ['Parassiti delle foglie', 'Batteri del suolo', 'Alghe unicellulari'],
         'Migliorano l\'assorbimento di acqua e minerali.'),
        ('Il penicillium è importante perché:', 'Produce la penicillina', ['Causa la malaria', 'Fissa l\'azoto', 'Fa la fotosintesi'],
         'Il primo antibiotico scoperto da Fleming.'),
        ('I protisti sono:', 'Eucarioti unicellulari eterogenei', ['Batteri', 'Funghi', 'Virus'],
         'Comprendono alghe unicellulari e protozoi.'),
        ('L\'ameba si muove con:', 'Pseudopodi', ['Ciglia', 'Flagelli', 'Pinne'],
         'Estensioni del citoplasma.'),
        ('Il paramecio si muove con:', 'Ciglia', ['Pseudopodi', 'Flagelli', 'Zampe'],
         'Piccole ciglia battono in modo coordinato.'),
        ('La malaria è causata da:', 'Un protozoo del genere Plasmodium', ['Un batterio', 'Un virus', 'Un fungo'],
         'È trasmessa dalla zanzara Anopheles.'),
    ]
    for domanda, giusta, sbagliate, spiegazione in funghi:
        arg.scelta(
            domanda,
            [giusta] + sbagliate,
            giusta,
            spiegazione,
            ['Funghi: chitina, spore, ife.', 'Micorrize: fungo + radice.', 'Protozoi: ameba, paramecio, Plasmodium.'],
        )

    # 15. microbiota
    microbiota = [
        ('Il microbiota umano è:', 'L\'insieme dei microrganismi che vivono nel corpo', ['Un organo', 'Un batterio patogeno', 'Un virus'],
         'È particolarmente ricco nell\'intestino.'),
        ('La flora intestinale aiuta a:', 'Digerire e produrre vitamine', ['Produrre ossigeno', 'Fissare l\'azoto', 'Fare la fotosintesi'],
         'Per esempio produce vitamina K e alcune del gruppo B.'),
        ('I batteri commensali dell\'intestino:', 'Convivono senza danneggiare l\'ospite', ['Causano sempre malattie', 'Distruggono i tessuti', 'Non esistono'],
         'Possono anche proteggere da patogeni.'),
        ('Un probiotico contiene:', 'Microrganismi vivi benefici', ['Antibiotici', 'Virus', 'Vitamine sintetiche'],
         'Per esempio lattobacilli nello yogurt.'),
        ('Un prebiotico è:', 'Una sostanza che nutre i batteri utili', ['Un batterio vivo', 'Un antibiotico', 'Un vaccino'],
         'Per esempio le fibre alimentari.'),
        ('Gli antibiotici ad ampio spettro possono:', 'Alterare il microbiota intestinale', ['Migliorare il microbiota', 'Non avere effetti', 'Eliminare i virus'],
         'Possono favorire disturbi intestinali temporanei.'),
        ('Il microbiota si forma:', 'Dalla nascita e durante la vita', ['Solo nell\'utero', 'Solo da adulti', 'Mai'],
         'Parto, allattamento e ambiente lo influenzano.'),
        ('La disbiosi è:', 'Uno squilibrio del microbiota', ['Una infezione virale', 'Un tipo di vaccino', 'Una mutazione'],
         'Può associarsi a disturbi intestinali.'),
        ('I batteri del microbiota producono:', 'Acidi grassi a catena corta', ['Ossigeno', 'Clorofilla', 'Anticorpi'],
         'Nutrono le cellule intestinali.'),
        ('Il microbiota cutaneo:', 'Protegge la pelle dai patogeni', ['Digerisce il cibo', 'Produce bile', 'Filtra il sangue'],
         'Ostacola la colonizzazione da parte di microbi dannosi.'),
        ('Una dieta varia:', 'Favorisce un microbiota diversificato', ['Riduce il microbiota', 'Elimina i batteri utili', 'Non ha effetti'],
         'Le fibre sono particolarmente importanti.'),
        ('I batteri lattici sono usati per:', 'Produrre yogurt e formaggi', ['Fare il pane soltanto', 'Fabbricare plastica', 'Curare le fratture'],
         'Fermentano il lattosio in acido lattico.'),
    ]
    for domanda, giusta, sbagliate, spiegazione in microbiota:
        arg.scelta(
            domanda,
            [giusta] + sbagliate,
            giusta,
            spiegazione,
            ['Microbiota: microrganismi commensali.', 'Probiotici: microbi vivi; prebiotici: loro nutrimento.', 'Gli antibiotici possono alterare il microbiota.'],
        )

    # 16. malattie infettive
    malattie = [
        ('Una malattia infettiva si trasmette:', 'Da un organismo all\'altro', ['Solo per via genetica', 'Solo per contatto con il suolo', 'Mai'],
         'Può essere virale, batterica, fungina o parassitaria.'),
        ('Gli antibiotici sono inefficaci contro:', 'Le infezioni virali', ['Le infezioni batteriche', 'La tubercolosi', 'Il colera'],
         'Contro i virus servono antivirali e vaccini.'),
        ('La tubercolosi è causata da:', 'Un batterio', ['Un virus', 'Un fungo', 'Un prione'],
         'Mycobacterium tuberculosis colpisce i polmoni.'),
        ('Il colera si trasmette soprattutto per:', 'Acqua contaminata', ['Aria', 'Puntura di zanzara', 'Contatto con animali'],
         'È legato a condizioni igieniche precarie.'),
        ('Il tetano è causato da:', 'Un batterio del suolo', ['Un virus', 'Un fungo', 'Un parassita intestinale'],
         'Le spore entrano nelle ferite.'),
        ('La malaria si trasmette con:', 'La puntura di zanzara', ['L\'aria', 'L\'acqua', 'Il cibo contaminato'],
         'La zanzara Anopheles trasmette il Plasmodium.'),
        ('La candida è:', 'Un\'infezione fungina', ['Una malattia virale', 'Una batterica', 'Una parassitaria'],
         'Può colpire pelle e mucose.'),
        ('Le malattie sessualmente trasmissibili si prevengono con:', 'Preservativi e test', ['Antibiotici preventivi sempre', 'Vitamine', 'Digiuno'],
         'La prevenzione riduce il contagio.'),
        ('Il periodo di incubazione è:', 'Il tempo fra contagio e comparsa dei sintomi', ['La durata della malattia', 'Il tempo di guarigione', 'Il tempo del vaccino'],
         'Durante l\'incubazione si può già essere contagiosi.'),
        ('L\'igiene delle mani è importante perché:', 'Riduce la trasmissione dei patogeni', ['Rafforza i muscoli', 'Produce anticorpi', 'Elimina il microbiota'],
         'È una delle misure più efficaci.'),
        ('Un portatore sano è:', 'Chi ospita un patogeno senza ammalarsi', ['Chi guarisce sempre', 'Chi ha anticorpi', 'Chi è vaccinato'],
         'Può comunque trasmettere la malattia.'),
        ('Le zoonosi sono malattie che:', 'Passano dagli animali all\'uomo', ['Colpiscono solo gli animali', 'Sono genetiche', 'Non esistono'],
         'Per esempio la rabbia e la brucellosi.'),
    ]
    for domanda, giusta, sbagliate, spiegazione in malattie:
        arg.scelta(
            domanda,
            [giusta] + sbagliate,
            giusta,
            spiegazione,
            ['Batteriche: tubercolosi, colera, tetano.', 'Virali: influenza, morbillo, COVID-19.', 'Zoonosi: dagli animali all\'uomo.'],
        )

    # 17. immunità
    immunita = [
        ('La prima linea di difesa è:', 'Le barriere fisiche come pelle e mucose', ['Gli anticorpi', 'I linfociti T', 'Il midollo osseo'],
         'Impediscono l\'ingresso dei patogeni.'),
        ('L\'immunità innata:', 'Risponde in modo rapido e non specifico', ['Riconosce ogni patogeno', 'Si sviluppa dopo giorni', 'È solo nelle piante'],
         'Comprende infiammazione, febbre e fagocitosi.'),
        ('L\'immunità adattativa è:', 'Specifica e con memoria', ['Aspecifica', 'Immediata', 'Solo innata'],
         'Si attiva dopo il riconoscimento dell\'antigene.'),
        ('I linfociti B producono:', 'Anticorpi', ['Antigeni', 'Interferone', 'Istamina'],
         'Si trasformano in plasmacellule.'),
        ('I linfociti T helper:', 'Attivano altre cellule del sistema immunitario', ['Producono anticorpi', 'Fagocitano i batteri', 'Distruggono i globuli rossi'],
         'Sono essenziali per la risposta immunitaria.'),
        ('I linfociti T citotossici:', 'Uccidono le cellule infettate', ['Producono anticorpi', 'Formano la pelle', 'Digeriscono il cibo'],
         'Riconoscono antigeni sulle cellule malate.'),
        ('Un antigene è:', 'Una molecola riconosciuta come estranea', ['Un anticorpo', 'Un batterio vivo', 'Una cellula del sangue'],
         'Può essere una proteina o un lipide.'),
        ('Un anticorpo è:', 'Una proteina che lega un antigene specifico', ['Una cellula', 'Un ormone', 'Un enzima digestivo'],
         'Ha forma a Y e protegge dalle infezioni.'),
        ('La febbre è una difesa perché:', 'Rallenta la crescita di molti patogeni', ['Uccide le cellule sane', 'Aumenta i batteri', 'Non ha funzione'],
         'Attiva anche la risposta immunitaria.'),
        ('La memoria immunitaria spiega perché:', 'Dopo la malattia non ci si ammala facilmente di nuovo', ['Il corpo dimentica', 'Le malattie sono tutte uguali', 'I vaccini sono inutili'],
         'I linfociti della memoria restano pronti.'),
        ('L\'immunità passiva si ottiene con:', 'Anticorpi pronti, non prodotti dal corpo', ['Un vaccino', 'Un\'infezione', 'Un\'allergia'],
         'Per esempio gli anticorpi materni o i sieri.'),
        ('Le allergie sono:', 'Risposte immunitarie esagerate verso sostanze innocue', ['Infezioni batteriche', 'Carenze vitaminiche', 'Mutazioni genetiche'],
         'Gli allergeni stimolano l\'istamina.'),
    ]
    for domanda, giusta, sbagliate, spiegazione in immunita:
        arg.scelta(
            domanda,
            [giusta] + sbagliate,
            giusta,
            spiegazione,
            ['Innata: aspecifica; adattativa: specifica e con memoria.', 'B: anticorpi; T helper: attivano; T citotossici: uccidono.', 'Memoria immunitaria = protezione duratura.'],
        )

    # 18. laboratorio e sterilità
    laboratorio = [
        ('La sterilizzazione elimina:', 'Tutti i microrganismi, comprese le spore', ['Solo i batteri vegetativi', 'Solo i virus', 'Solo i funghi'],
         'Si ottiene con autoclave, calore secco o filtrazione.'),
        ('L\'autoclave usa:', 'Vapore ad alta pressione', ['Calore secco', 'Raggi ultravioletti soltanto', 'Filtri'],
         '121 °C per 15-20 minuti elimina spore e microbi.'),
        ('La disinfezione rispetto alla sterilizzazione:', 'Riduce la carica microbica ma non elimina tutto', ['Elimina tutto', 'Non fa nulla', 'Elimina solo i virus'],
         'Si usa sulle superfici e sulla pelle.'),
        ('I terreni di coltura servono a:', 'Nutrire i microrganismi in laboratorio', ['Sterilizzare gli strumenti', 'Colorare le cellule', 'Misurare il pH'],
         'Contengono fonti di carbonio, azoto e sali.'),
        ('Il terreno solido contiene:', 'Agar', ['Zucchero soltanto', 'Sabbia', 'Acqua distillata'],
         'Permette di contare le colonie.'),
        ('Una colonia è:', 'La discendenza di una singola cellula', ['Un insieme di specie', 'Un antibatterico', 'Un terreno'],
         'Si conta per stimare la carica microbica.'),
        ('Il metodo delle diluizioni seriali serve a:', 'Contare microrganismi in campioni molto concentrati', ['Colorare i batteri', 'Uccidere i virus', 'Conservare il latte'],
         'Si diluisce finché le colonie sono contabili.'),
        ('La colorazione di Gram distingue:', 'Batteri Gram positivi e Gram negativi', ['Virus e batteri', 'Funghi e alghe', 'Protozoi e amebe'],
         'Si basa sulla struttura della parete.'),
        ('Il microscopio a contrasto di fase permette di:', 'Osservare cellule vive non colorate', ['Contare i cromosomi', 'Misurare il pH', 'Sterilizzare'],
         'Sfrutta le differenze di densità ottica.'),
        ('I guanti e la cappa a flusso laminare servono a:', 'Lavorare in condizioni sterili', ['Scaldare i campioni', 'Colorare le piastre', 'Fermentare il latte'],
         'Proteggono il campione e l\'operatore.'),
        ('La conservazione dei microrganismi avviene con:', 'Congelamento a -80 °C o liofilizzazione', ['Bollitura', 'Essiccamento al sole', 'Aggiunta di acqua'],
         'Rallenta il metabolismo senza ucciderli.'),
    ]
    for domanda, giusta, sbagliate, spiegazione in laboratorio:
        arg.scelta(
            domanda,
            [giusta] + sbagliate,
            giusta,
            spiegazione,
            ['Sterilizzazione: tutto; disinfezione: riduzione.', 'Autoclave: vapore a 121 °C.', 'Diluizioni seriali per contare le colonie.'],
        )

    return arg
