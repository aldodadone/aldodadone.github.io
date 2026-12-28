"""Domande di ragionamento e problemi di tipo nuovo per gli undici argomenti di biologia.

Le domande partono da un esperimento, un caso o un errore comune: le quattro
opzioni sbagliate sono scritte a mano e hanno la stessa forma di quella giusta.
"""

from comune import numero_it as n
from nuovi_comune import strumenti


def aggiungi(b):
    serie, quiz = strumenti(b)

    # =========================================================== biomolecole
    A = 'biomolecole'

    def f(km, s, vmax):
        r = vmax * s / (km + s)
        return (f'Un enzima ha Vmax = {vmax} μmol/min e Km = {n(km)} mM. A che velocità lavora se il substrato è {n(s)} mM?', r, 'μmol/min', [vmax, vmax * km / (km + s) if km != s else vmax / 4, vmax * s / km],
                f'v = Vmax · [S] : (Km + [S]) = {vmax} · {n(s)} : {n(km + s)} = {n(r)}.' + (' Con [S] = Km si è a metà della velocità massima.' if s == km else ''), [f'Km + [S] = {n(km + s)} mM.', f'{vmax} · {n(s)} : {n(km + s)} = {n(r)}.'])
    serie(A, [(2, 6, 100), (5, 5, 80), (1, 4, 50), (3, 1, 120), (0.5, 2, 60), (4, 12, 40), (2, 2, 90), (10, 5, 150)], f)

    def f(aa):
        r = (aa + 1) * 3
        return (f'Una proteina ha {aa} amminoacidi. Quanti nucleotidi ha la parte di mRNA che la codifica, contando il codone di stop?', r, '', [aa * 3, aa + 3, aa * 6, aa / 3], f'Ogni amminoacido richiede 3 nucleotidi, più 3 per lo stop: ({aa} + 1) · 3 = {r}.', [f'{aa} · 3 = {aa * 3}.', f'Con lo stop: {aa * 3} + 3 = {r}.'])
    serie(A, [(150,), (99,), (300,), (450,), (51,), (120,), (220,)], f)

    quiz(A, [
        ('Un enzima umano, scaldato a 70 °C e riportato a 37 °C, non funziona più perché:', 'Ha perso la sua forma tridimensionale', ['Ha perso alcuni dei suoi amminoacidi', 'I suoi legami peptidici si sono spezzati', 'Il suo substrato è stato consumato', 'Il suo gene è stato modificato dal calore'],
         'Il calore rompe i legami deboli che tengono ripiegata la proteina. La sequenza resta la stessa.'),
        ('Aumentando molto il substrato, un inibitore enzimatico perde quasi tutto il suo effetto. L’inibitore è:', 'Competitivo, perché si contende il sito attivo', ['Non competitivo, perché si lega lontano dal sito attivo', 'Irreversibile, perché si lega con un legame covalente', 'Competitivo, perché cambia la forma del substrato', 'Non competitivo, perché consuma il substrato'],
         'Se il substrato è molto più abbondante vince quasi sempre lui. La velocità massima non cambia, sale solo la Km apparente.'),
        ('Nell’anemia falciforme un solo amminoacido cambia la forma dell’emoglobina. Questo mostra che:', 'La struttura primaria determina quella tridimensionale', ['La struttura quaternaria determina quella primaria', 'Ogni mutazione rende una proteina inutilizzabile', 'Gli amminoacidi si scambiano di posto da soli', 'La forma di una proteina non dipende dalla sequenza'],
         'Al posto del glutammato, carico, c’è la valina, che è idrofoba: le molecole si attaccano fra loro.'),
        ('Le persone non digeriscono la cellulosa, ma l’amido sì, anche se tutti e due sono fatti di glucosio, perché:', 'Nella cellulosa i legami sono di tipo β e non abbiamo l’enzima adatto', ['Nella cellulosa il glucosio è legato a proteine vegetali', 'La cellulosa è una molecola troppo piccola per essere riconosciuta dagli enzimi', 'Nell’amido i legami sono di tipo β e si rompono da soli', 'La cellulosa è formata da fruttosio e non da glucosio'],
         'L’amilasi riconosce solo i legami α. Le mucche ci riescono grazie ai microbi che ospitano.'),
        ('Una proteina che attraversa la membrana ha, nel tratto immerso, soprattutto amminoacidi:', 'Idrofobi', ['Con carica positiva', 'Con carica negativa', 'Molto polari', 'Con lo zolfo'], 'Quel tratto è a contatto con le code dei fosfolipidi, che respingono le cariche.'),
        ('In un campione gli zuccheri danno positivo al test di Benedict solo dopo averli scaldati con un acido. Il campione conteneva:', 'Saccarosio, che l’acido divide in glucosio e fruttosio', ['Glucosio, che l’acido trasforma in saccarosio', 'Amido, che senza un acido caldo non si scioglie nemmeno', 'Proteine, che l’acido trasforma in zuccheri', 'Fruttosio, che reagisce solo a caldo con l’acido'], 'Il saccarosio non è riducente: i suoi due gruppi reattivi sono impegnati nel legame. Dopo l’idrolisi tornano liberi.'),
        ('Perché gli animali immagazzinano energia soprattutto come grassi e non come glicogeno?', 'Danno più energia per grammo e non trattengono acqua', ['Si usano più in fretta quando serve energia subito', 'Si sciolgono nel sangue e arrivano dappertutto', 'Contengono più ossigeno e bruciano meglio', 'Occupano meno energia per essere trasformati in proteine'], 'Il glicogeno lega molta acqua e pesa. Però è più rapido da usare: per questo ne teniamo una scorta piccola.'),
        ('Un DNA ricco di coppie G−C si separa a temperatura più alta perché fra G e C ci sono:', 'Tre legami a idrogeno invece di due', ['Due legami a idrogeno invece di tre', 'Legami covalenti invece di legami a idrogeno', 'Tre legami peptidici invece di due', 'Legami ionici con il gruppo fosfato'], 'Contano anche gli impilamenti fra basi, più forti nelle coppie G−C.'),
        ('Un amminoacido non essenziale è un amminoacido che:', 'Il corpo riesce a produrre da solo', ['Non serve per costruire proteine', 'Si trova soltanto nei cibi vegetali', 'Non si trova nelle proteine umane', 'Il corpo elimina senza usarlo'], '«Essenziale» vuol dire che bisogna prenderlo dal cibo, non che sia più importante.'),
        ('Una macchia di sangue si lava con acqua fredda, perché a caldo le proteine:', 'Si denaturano e formano una rete insolubile', ['Si idrolizzano in amminoacidi appiccicosi', 'Si trasformano in grassi solidi', 'Si legano al calcio dell’acqua', 'Si sciolgono e colorano di più il tessuto'], 'È quello che succede all’albume in padella: aprendosi, le catene si legano fra loro e alle fibre.'),
        ('Due catene di DNA complementari sono 5′-ATGC-3′ e:', '5′-GCAT-3′', ['5′-TACG-3′', '5′-ATGC-3′', '5′-CGTA-3′', '5′-UACG-3′'], 'I due filamenti sono antiparalleli: scritto da 3′ a 5′ il complementare è TACG, quindi da 5′ a 3′ si legge GCAT.'),
    ])

    # ================================================================ cellula
    A = 'cellula'

    def f(tot, mit, ore):
        r = mit / tot * ore
        return (f'In una coltura {mit} cellule su {tot} sono in mitosi e il ciclo dura {ore} ore. Quanto dura circa la mitosi?', r, 'h', [ore / mit * 10, r * 2, ore * (1 - mit / tot)], f'La parte di cellule in mitosi corrisponde alla parte di ciclo occupata: {mit} : {tot} · {ore} = {n(r)} h.', [f'{mit} : {tot} = {n(mit / tot)}.', f'{n(mit / tot)} · {ore} = {n(r)} h.'])
    serie(A, [(200, 10, 20), (100, 5, 24), (400, 20, 18), (500, 40, 25), (250, 10, 30), (300, 15, 22), (1000, 40, 20)], f)

    def f(c):
        r = 2 * c
        return (f'Una specie ha 2n = {c}. Quanti cromatidi ci sono in una cellula all’inizio della mitosi, prima che si separino?', r, '', [c, c / 2, 4 * c], f'I cromosomi sono {c} e ognuno, dopo la duplicazione, ha 2 cromatidi: {r}.', [f'Cromosomi: {c}.', f'{c} · 2 = {r}.'])
    serie(A, [(46,), (8,), (24,), (38,), (14,), (64,), (20,)], f)

    quiz(A, [
        ('Si danno a una cellula amminoacidi radioattivi. In quale ordine la radioattività compare in una proteina da esportare?', 'Reticolo ruvido, Golgi, vescicole, esterno', ['Golgi, reticolo ruvido, vescicole, esterno', 'Vescicole, reticolo ruvido, Golgi, esterno', 'Reticolo ruvido, vescicole, esterno, Golgi', 'Mitocondrio, Golgi, reticolo ruvido, esterno'], 'La proteina nasce sui ribosomi del reticolo, si modifica nel Golgi e viene portata fuori dalle vescicole.'),
        ('Le cellule del pancreas che producono enzimi hanno moltissimo:', 'Reticolo endoplasmatico ruvido', ['Reticolo endoplasmatico liscio', 'Citoscheletro di actina', 'Vacuolo centrale', 'Numero di centrioli'], 'Gli enzimi digestivi sono proteine da esportare. Il reticolo liscio abbonda invece dove si producono steroidi o si smaltiscono farmaci.'),
        ('Un farmaco blocca la formazione dei microtubuli. Le cellule in divisione si fermano perché:', 'Non riescono a formare il fuso', ['Non riescono a duplicare il DNA', 'Non riescono a dissolvere il nucleo', 'Non riescono a produrre ATP', 'Non riescono a condensare i cromosomi'], 'Senza fuso i cromosomi restano sparsi e la metafase non finisce: è così che agiscono alcuni chemioterapici.'),
        ('Un argomento a favore dell’origine batterica dei mitocondri è che:', 'Hanno un DNA circolare e ribosomi propri', ['Hanno un nucleo con doppia membrana', 'Vivono da soli fuori dalla cellula', 'Si formano ogni volta dal reticolo', 'Producono gli stessi enzimi dei lisosomi'], 'I ribosomi somigliano a quelli batterici e i mitocondri si dividono per scissione, come i batteri.'),
        ('Una cellula ha parete, ribosomi e DNA libero nel citoplasma. È:', 'Un procariote', ['Una cellula animale', 'Una cellula vegetale', 'Un fungo', 'Un virus'], 'Parete e ribosomi li hanno anche piante e funghi, ma il loro DNA sta in un nucleo.'),
        ('Nelle malattie da accumulo lisosomiale la cellula si riempie di materiali perché manca:', 'Un enzima che li demolisce', ['Un canale che li fa entrare', 'Un ribosoma che li produce', 'Un gene che li duplica', 'Un vacuolo che li conserva'], 'I lisosomi continuano a ricevere molecole che non riescono a digerire, come nella malattia di Tay-Sachs.'),
        ('Perché le cellule che si dividono di continuo sono le più colpite dalla radioterapia?', 'Il danno al DNA le blocca quando lo devono copiare e separare', ['Hanno più DNA delle altre in ogni momento', 'Hanno una membrana più sottile delle altre', 'Assorbono molte più radiazioni perché sono più grandi delle altre', 'Non hanno nessun sistema per riparare il DNA'], 'Per questo colpisce il tumore ma anche pelle, midollo osseo e intestino.'),
        ('La differenza principale fra apoptosi e necrosi è che nell’apoptosi la cellula:', 'Si smonta in modo programmato senza infiammazione', ['Scoppia e libera il suo contenuto', 'Si divide più volte e poi muore per mancanza di spazio', 'Muore sempre per mancanza di ossigeno', 'Viene uccisa da un batterio'], 'L’apoptosi serve anche allo sviluppo: è così che si separano le dita nell’embrione.'),
        ('Nella profase I della meiosi avviene il crossing-over. Se non avvenisse:', 'I gameti sarebbero comunque diversi, per l’assortimento dei cromosomi', ['I gameti sarebbero tutti identici fra loro', 'I gameti avrebbero un numero doppio di cromosomi rispetto al normale', 'Le cellule figlie sarebbero due invece di quattro', 'La seconda divisione meiotica non servirebbe'], 'Ogni coppia si dispone a caso: con 23 coppie ci sono già oltre 8 milioni di combinazioni.'),
        ('Una cellula in G₁ ha una quantità di DNA pari a Q. Alla fine della meiosi ogni gamete ha:', 'Q/2', ['Q', '2Q', 'Q/4', '4Q'], 'Il DNA si duplica una volta, 2Q, e poi si divide due volte: 2Q : 4 = Q/2.'),
        ('Un globulo rosso umano maturo non può produrre nuove proteine perché:', 'Non ha nucleo né ribosomi', ['Non ha membrana plasmatica', 'Non riceve ossigeno per sé', 'Non ha glucosio a disposizione', 'Ha solo DNA mitocondriale'], 'Perdendo gli organelli fa spazio all’emoglobina, ma dura solo circa 120 giorni.'),
        ('Le ciglia delle vie aeree sono immobili in una persona. È probabile che abbia:', 'Infezioni respiratorie frequenti', ['Una digestione molto lenta', 'Un numero ridotto di globuli rossi', 'Una perdita di massa ossea', 'Una vista poco nitida'], 'Le ciglia spostano il muco che intrappola polvere e batteri. Spesso, nei maschi, sono fermi anche gli spermatozoi.'),
    ])

    # =============================================================== membrana
    A = 'membrana'

    def f(co, ci, z, ione, v):
        return (f'Per lo ione {ione} la concentrazione fuori dalla cellula è {co} mM e dentro {ci} mM. A quale potenziale lo ione è in equilibrio? (E = {"" if z > 0 else "−"}{61 if abs(z) == 1 else 30.5} · log(fuori/dentro), in mV)'.replace('30.5', '30,5'), v, 'mV', [-v, v / 2, v * 2], f'fuori/dentro = {n(co / ci, 4)}: il logaritmo dice di quante potenze di 10 le due concentrazioni sono diverse.', [f'{co} : {ci} = {n(co / ci, 4)}.', f'E = {n(v)} mV.'.replace('-', '−')])
    serie(A, [(150, 15, 1, 'Na⁺', 61), (15, 150, 1, 'K⁺', -61), (120, 12, -1, 'Cl⁻', -61), (100, 1, 2, 'Ca²⁺', 61), (200, 2, 1, 'Na⁺', 122), (1, 100, 1, 'K⁺', -122), (10, 1, 2, 'Ca²⁺', 30.5)], f)

    quiz(A, [
        ('Una cellula vegetale messa in acqua distillata si gonfia ma non scoppia perché:', 'La parete si oppone all’entrata di altra acqua', ['La membrana non lascia passare l’acqua', 'Il vacuolo espelle tutta l’acqua che entra', 'La cellula è già più concentrata dell’acqua', 'I cloroplasti consumano l’acqua in eccesso'], 'La pressione sulla parete, il turgore, cresce finché bilancia l’osmosi. Una cellula animale senza parete si rompe.'),
        ('Si blocca la produzione di ATP. Quale passaggio continua per un po’ senza problemi?', 'L’ossigeno che entra per diffusione', ['La pompa sodio-potassio', 'L’esocitosi di un ormone', 'Lo ione calcio pompato nel reticolo', 'La fagocitosi di un batterio'], 'La diffusione segue il gradiente. Gli altri processi richiedono energia.'),
        ('La velocità con cui una sostanza entra in una cellula cresce con la concentrazione e poi si stabilizza. La sostanza passa:', 'Tramite un trasportatore che si satura', ['Per diffusione semplice fra i lipidi', 'Per osmosi attraverso le acquaporine', 'Soltanto quando la membrana si rompe', 'Per esocitosi da vescicole interne'], 'Con la diffusione semplice la velocità continuerebbe a crescere. Qui i trasportatori sono tutti occupati.'),
        ('Un veleno blocca la pompa sodio-potassio. Le cellule si gonfiano perché:', 'Dentro si accumula sodio e l’acqua lo segue', ['Dentro si accumula potassio e l’acqua lo segue', 'La membrana diventa impermeabile all’acqua', 'Il glucosio non riesce più a uscire', 'Le proteine escono e l’acqua entra al loro posto'], 'La pompa tiene bassa la quantità di ioni dentro la cellula: ferma lei, il gradiente si perde.'),
        ('Gli organismi che vivono al freddo hanno nelle membrane più acidi grassi insaturi, che servono a:', 'Mantenere la membrana fluida', ['Rendere la membrana più rigida', 'Produrre calore bruciandosi', 'Impedire all’acqua di uscire', 'Legare meglio il colesterolo'], 'Le pieghe dei doppi legami tengono distanti le code, che altrimenti si compatterebbero.'),
        ('Nella fibrosi cistica un canale per il cloruro non funziona e il muco è denso perché:', 'Meno sali escono dalla cellula e meno acqua li segue', ['Più sali escono dalla cellula e più acqua li segue', 'Le cellule producono una quantità doppia di muco', 'Il cloruro reagisce con le proteine del muco', 'L’acqua esce dal muco per evaporazione'], 'L’acqua si muove per osmosi: senza cloruro fuori, il muco non si idrata.'),
        ('Una bevanda per la reidratazione contiene sale e zucchero insieme perché:', 'Il sodio e il glucosio entrano insieme nell’intestino e l’acqua li segue', ['Lo zucchero trasforma il sale in acqua', 'Il sale blocca l’assorbimento del glucosio', 'Il glucosio uccide i batteri che causano la diarrea', 'Insieme rendono la bevanda molto più concentrata del sangue, che si diluisce'], 'È un cotrasporto: la stessa proteina porta sodio e glucosio. È un’idea semplice che ha salvato milioni di vite.'),
        ('Una sostanza piccola e lipofila, rispetto a uno ione, attraversa il doppio strato:', 'Molto più facilmente', ['Molto più difficilmente', 'Alla stessa velocità', 'Solo con un canale', 'Solo consumando ATP'], 'L’interno della membrana è idrofobo: uno ione dovrebbe lasciare l’acqua che lo circonda.'),
        ('Il LDL entra nelle cellule legandosi a un recettore. Se il recettore è difettoso:', 'Il colesterolo nel sangue aumenta', ['Il colesterolo nel sangue diminuisce', 'Le cellule si riempiono di colesterolo', 'Il fegato smette di produrre bile', 'La membrana perde i fosfolipidi'], 'È l’ipercolesterolemia familiare: le particelle restano in circolo e si depositano nelle arterie.'),
        ('Le giunzioni strette fra le cellule dell’intestino servono a:', 'Impedire che le sostanze passino fra una cellula e l’altra', ['Far passare ioni da una cellula all’altra', 'Tenere unite le cellule quando il tessuto viene tirato e strappato', 'Collegare il citoscheletro alla matrice', 'Trasmettere impulsi elettrici rapidi'], 'Così tutto deve attraversare le cellule, che scelgono cosa assorbire. A comunicare sono le giunzioni comunicanti.'),
        ('Il potenziale a riposo di un neurone è vicino a quello di equilibrio del potassio perché la membrana a riposo:', 'È molto più permeabile al potassio che al sodio', ['È molto più permeabile al sodio che al potassio', 'È impermeabile a tutti gli ioni', 'Contiene la stessa quantità dei due ioni', 'Ha solo canali per il cloruro aperti'], 'Uscendo, il potassio lascia dentro cariche negative. La pompa mantiene i gradienti.'),
        ('Una soluzione 0,3 M di urea ha la stessa osmolarità del sangue, ma i globuli rossi vi scoppiano perché:', 'L’urea entra nella cellula e l’acqua la segue', ['L’urea scioglie i lipidi della membrana', 'L’urea esce dalla cellula e l’acqua la segue', 'L’urea blocca la pompa sodio-potassio', 'L’urea reagisce con l’emoglobina'], 'Isosmotica non vuol dire isotonica: contano solo i soluti che non attraversano la membrana.'),
    ])

    # =========================================================== metabolismo
    A = 'metabolismo'

    def f(nad, fad, atp):
        r = nad * 2.5 + fad * 1.5 + atp
        return (f'Un processo produce {nad} NADH, {fad} FADH₂ e, in modo diretto, {atp} ATP. Se ogni NADH vale 2,5 ATP e ogni FADH₂ 1,5, quanti ATP si ottengono in tutto?', r, 'ATP', [nad + fad + atp, nad * 2.5 + fad * 1.5 if atp else r * 2, nad * 3 + fad * 2 + atp], f'{nad} · 2,5 + {fad} · 1,5 + {atp} = {n(r)} ATP.', [f'NADH: {n(nad * 2.5)}.', f'FADH₂: {n(fad * 1.5)}.', f'Con quelli diretti: {n(r)}.'])
    serie(A, [(10, 2, 4), (6, 2, 2), (3, 1, 1), (8, 4, 2), (2, 0, 2), (4, 2, 0), (12, 2, 6)], f)

    def f(c):
        giri = c // 2 - 1
        return (f'Un acido grasso saturo ha {c} atomi di carbonio. Quanti giri di β-ossidazione servono per ridurlo tutto ad acetil-CoA?', giri, '', [c // 2, c, giri - 1, giri * 2], f'Si formano {c // 2} acetil-CoA e l’ultimo taglio ne dà due insieme: {c // 2} − 1 = {giri} giri.', [f'{c} : 2 = {c // 2} acetil-CoA.', f'I tagli sono uno in meno: {giri}.'])
    serie(A, [(16,), (18,), (12,), (14,), (20,), (10,)], f)

    quiz(A, [
        ('Un veleno rende la membrana mitocondriale interna permeabile ai protoni. La cellula:', 'Consuma ossigeno ma produce poco ATP e molto calore', ['Smette di consumare ossigeno e produce poco ATP', 'Consuma meno ossigeno e produce più ATP', 'Consuma ossigeno e produce più ATP del normale', 'Smette di consumare glucosio e si raffredda'], 'Senza gradiente l’ATP sintasi si ferma, ma gli elettroni continuano a scorrere fino all’ossigeno.'),
        ('Il cianuro blocca il passaggio degli elettroni all’ossigeno. La prima conseguenza è che:', 'NADH non si riossida e il ciclo di Krebs si ferma', ['L’ossigeno nel sangue si esaurisce', 'Il glucosio non entra più nelle cellule', 'Il gradiente di protoni aumenta senza limite', 'La fermentazione si blocca per mancanza di ATP'], 'Senza NAD⁺ i passaggi che lo usano non possono andare avanti. L’ossigeno c’è ma non viene usato.'),
        ('Nei muscoli sotto sforzo il piruvato diventa lattato. Il vantaggio è che:', 'Si recupera NAD⁺ e la glicolisi può continuare', ['Si producono altri due ATP dal piruvato', 'Si libera l’ossigeno contenuto nel piruvato', 'Si elimina l’acido prodotto dal ciclo di Krebs', 'Si forma nuovo glucosio dentro il muscolo'], 'La trasformazione in lattato non dà energia: serve a non fermare la glicolisi.'),
        ('Un lievito cresce molto di più con l’ossigeno che senza, con lo stesso glucosio, perché:', 'La respirazione ricava molto più ATP da ogni glucosio', ['Con l’ossigeno il glucosio entra più in fretta', 'L’ossigeno è un nutriente ricco di energia', 'La fermentazione consuma ATP in ogni tappa invece di produrne', 'Senza ossigeno il glucosio non viene demolito'], 'Circa 30 ATP contro 2. L’alcol, scarto della fermentazione, contiene ancora molta energia.'),
        ('Si illumina una pianta con acqua che contiene ¹⁸O. L’ossigeno pesante si ritrova:', 'Nell’O₂ liberato', ['Nel glucosio prodotto', 'Nella CO₂ assorbita', 'Nell’ATP dei cloroplasti', 'Nella clorofilla'], 'L’ossigeno che respiriamo viene dall’acqua spezzata nella fase luminosa, non dalla CO₂.'),
        ('Al buio improvviso, in un cloroplasto, il ciclo di Calvin si ferma dopo poco perché:', 'Finiscono ATP e NADPH prodotti alla luce', ['Gli enzimi del ciclo sono distrutti dal buio', 'La CO₂ non può entrare senza luce', 'L’ossigeno accumulato lo blocca', 'La clorofilla deve assorbire direttamente la CO₂'], 'Il ciclo non usa la luce, ma dipende dai prodotti della fase luminosa.'),
        ('Dopo giorni senza mangiare il fegato produce corpi chetonici perché:', 'Il cervello può usarli quando il glucosio scarseggia', ['Servono a costruire nuove proteine muscolari', 'Aiutano l’intestino ad assorbire i grassi', 'Sono la forma in cui si accumula il glicogeno', 'Il cervello può usare direttamente gli acidi grassi'], 'Si formano dall’acetil-CoA dei grassi e attraversano la barriera del cervello, che gli acidi grassi non superano.'),
        ('L’insulina, dopo un pasto, fa diminuire il glucosio nel sangue soprattutto:', 'Facendolo entrare in muscoli e grasso e formare glicogeno', ['Eliminandolo con l’urina attraverso i reni', 'Trasformandolo tutto in amminoacidi e proteine nel fegato', 'Stimolando il fegato a produrne di nuovo', 'Bloccando la glicolisi in tutte le cellule'], 'Il glucagone, a digiuno, fa il contrario: scioglie il glicogeno e libera glucosio.'),
        ('Un prodotto finale blocca il primo enzima della sua via. Il vantaggio è:', 'Non sprecare materiali quando il prodotto basta', ['Produrre sempre la massima quantità possibile', 'Accumulare gli intermedi della via', 'Rendere la via irreversibile', 'Distruggere l’enzima dopo l’uso'], 'È il feedback negativo: quando il prodotto cala, l’enzima si riattiva.'),
        ('Le mele tagliate anneriscono meno con il succo di limone perché:', 'L’acidità e la vitamina C ostacolano l’enzima e l’ossidazione', ['Il limone fa evaporare l’acqua della mela', 'Lo zucchero del limone nutre le cellule della mela', 'Il limone aumenta la temperatura della superficie e secca la polpa', 'L’acidità accelera l’enzima finché si consuma'], 'L’enzima lavora a pH vicino a 6: con il limone il pH scende e rallenta.'),
        ('Nella respirazione, la CO₂ che espiriamo si forma:', 'Dal piruvato e nel ciclo di Krebs', ['Nella catena di trasporto degli elettroni', 'Nella glicolisi, nel citoplasma', 'Dall’ossigeno che accetta gli elettroni', 'Dalla sintesi di ATP'], 'I carboni del glucosio escono come CO₂ prima della catena. L’ossigeno respirato diventa invece acqua.'),
    ])

    # ============================================================== genetica
    A = 'genetica'

    def f(c, x):
        r = x * 2 ** c
        return (f'In una PCR si parte da {x} molecole di DNA. Quante ce ne sono, al massimo, dopo {c} cicli?', r, '', [x * c * 2, x * c, x * 2 ** (c - 1), 2 ** c if x > 1 else c * c + 1], f'A ogni ciclo raddoppiano: {x} · 2^{c} = {n(r)}.', [f'2^{c} = {n(2 ** c)}.', f'{x} · {n(2 ** c)} = {n(r)}.'])
    serie(A, [(5, 10), (10, 3), (4, 25), (6, 5), (8, 4), (3, 100), (7, 10)], f)

    def f(kb, siti, circ):
        r = siti if circ else siti + 1
        tipo = 'plasmide circolare' if circ else 'frammento lineare di DNA'
        return (f'Un {tipo} di {kb} mila basi ha {siti} {"sito" if siti == 1 else "siti"} di taglio per un enzima di restrizione. Quanti frammenti si ottengono?', r, '', [siti + 1 if circ else siti, siti * 2, siti + 2], f'{"Un cerchio tagliato una volta resta un pezzo solo: i frammenti sono quanti i tagli" if circ else "Ogni taglio aggiunge un pezzo a quello di partenza"}: {r}.', [f'Tagli: {siti}.', f'Frammenti: {r}.'])
    serie(A, [(5, 3, True), (5, 3, False), (8, 2, False), (4, 1, True), (6, 4, True), (12, 5, False), (10, 6, True)], f)

    quiz(A, [
        ('Quale mutazione cambia di solito di più una proteina?', 'La perdita di un nucleotide all’inizio del gene', ['La perdita di tre nucleotidi alla fine del gene', 'La sostituzione della terza base di un codone', 'La sostituzione di una base in un introne', 'La sostituzione di un amminoacido con uno simile'], 'Togliendo un nucleotide si sposta la lettura di tutti i codoni che seguono.'),
        ('Lo stesso gene produce proteine diverse nel fegato e nel cervello. È possibile grazie:', 'Allo splicing alternativo', ['A geni diversi nei due organi', 'Alla perdita di DNA nelle cellule', 'A un codice genetico diverso', 'Alla replicazione del solo gene utile'], 'Gli esoni dello stesso trascritto possono essere uniti in modi diversi. Il DNA delle cellule è lo stesso.'),
        ('Nell’esperimento di Meselson e Stahl, dopo una replicazione in ¹⁴N il DNA pesante dava una sola banda intermedia. Questo escludeva:', 'La replicazione conservativa', ['La replicazione semiconservativa', 'La struttura a doppia elica', 'La presenza di azoto nel DNA', 'La complementarità delle basi'], 'Se la doppia elica vecchia restasse intera si vedrebbero due bande, una pesante e una leggera.'),
        ('Un batterio E. coli cresce con lattosio ma senza glucosio. I geni del lattosio sono:', 'Attivi, perché il repressore si stacca e c’è l’attivatore', ['Spenti, perché il repressore è legato all’operatore', 'Spenti, perché manca il glucosio che li attiva', 'Attivi, perché il lattosio si lega al DNA', 'Attivi, perché il repressore si lega all’operatore'], 'Il lattosio allontana il repressore; la mancanza di glucosio fa arrivare la proteina che aiuta la polimerasi.'),
        ('Perché i farmaci che colpiscono i ribosomi batterici danneggiano poco i nostri?', 'I ribosomi batterici sono 70S e i nostri del citoplasma 80S', ['I ribosomi batterici sono 80S e i nostri 70S', 'I batteri usano un codice genetico tutto loro, diverso dal nostro', 'Le nostre cellule non usano ribosomi ma il nucleo', 'I ribosomi batterici sono fatti di sole proteine'], 'Restano possibili effetti sui mitocondri, che hanno ribosomi simili a quelli batterici.'),
        ('Si può produrre insulina umana in un batterio perché:', 'Il codice genetico è praticamente universale', ['Il batterio ha già il gene dell’insulina', 'L’mRNA umano si trasforma in batterico', 'Il batterio elimina gli introni come le nostre cellule', 'L’insulina è uno zucchero facile da copiare'], 'Bisogna però dare al batterio il gene senza introni, perché lui non sa toglierli.'),
        ('Un filamento stampo di DNA è 3′-TACGGA-5′. L’mRNA prodotto è:', '5′-AUGCCU-3′', ['5′-ATGCCT-3′', '3′-AUGCCU-5′', '5′-UACGGA-3′', '5′-UCCGUA-3′'], 'L’mRNA è complementare e antiparallelo allo stampo, con U al posto di T.'),
        ('Nelle cellule femminili dei mammiferi uno dei due cromosomi X è inattivo. Il gatto a macchie nere e arancioni mostra che:', 'L’X spento è scelto a caso e poi si mantiene nelle cellule figlie', ['L’X spento è sempre quello materno', 'Il gene del colore sta sul cromosoma Y', 'Le due X sono attive in ogni cellula del pelo', 'Il colore dipende dalla temperatura della pelle durante la crescita'], 'Ogni macchia deriva da una cellula embrionale che aveva spento l’una o l’altra X.'),
        ('Nel filamento in ritardo la DNA polimerasi lavora a pezzi perché:', 'Può allungare una catena solo da 5′ a 3′', ['Può allungare una catena solo da 3′ a 5′', 'Ha bisogno di fermarsi per correggere', 'Trova molti introni lungo il percorso', 'I nucleotidi arrivano a gruppi di tre'], 'I due filamenti sono antiparalleli e la forca si apre in un solo verso: nascono i frammenti di Okazaki.'),
        ('Una sostanza chimica metila il DNA vicino all’inizio di un gene. Di solito il gene:', 'Si esprime di meno', ['Si esprime di più', 'Cambia la sua sequenza di basi', 'Viene eliminato dal cromosoma', 'Produce una proteina più lunga'], 'È una modifica epigenetica: la sequenza resta uguale ma diventa meno accessibile.'),
        ('L’enzima telomerasi è attivo nella maggior parte dei tumori. Permette alle cellule di:', 'Dividersi senza accorciare i cromosomi fino a fermarsi', ['Riparare tutte le mutazioni del DNA prima della mitosi', 'Dividersi senza duplicare il DNA', 'Produrre ATP senza ossigeno', 'Evitare la formazione del fuso'], 'A ogni divisione le estremità si accorciano. Le cellule normali, dopo un certo numero di volte, smettono.'),
        ('Un RNA corto, complementare a un mRNA, viene inserito in una cellula. L’effetto più probabile è:', 'Meno proteina, perché l’mRNA viene bloccato o distrutto', ['Più proteina, perché l’mRNA viene copiato', 'Una proteina diversa, perché cambia il gene', 'Nessun effetto, perché l’RNA non si appaia con l’RNA', 'Meno DNA, perché il gene viene tagliato'], 'È l’interferenza a RNA: si spegne un gene senza modificarlo.'),
    ])

    # ========================================================== ereditarietà
    A = 'ereditarieta'

    def f(nf, k):
        from math import comb
        r = comb(nf, k) * 0.25 ** k * 0.75 ** (nf - k) * 100
        quanti = 'nessuno' if k == 0 else 'uno solo' if k == 1 else f'esattamente {k}'
        return (f'Due portatori sani di una malattia recessiva hanno {nf} figli. Qual è la probabilità che {quanti} sia malato?' if k < 2 else f'Due portatori sani di una malattia recessiva hanno {nf} figli. Qual è la probabilità che {quanti} siano malati?', r, '%', [25, 75 if abs(r - 75) > 1 else 50, 100 - r, 25 * nf if 25 * nf < 100 else 6.25], f'Per ogni figlio la probabilità è 1/4 di essere malato e 3/4 di non esserlo: qui {n(r)}%.', ['Le nascite sono indipendenti: le probabilità si moltiplicano.', (f'(3/4) moltiplicato {nf} volte.' if k == 0 else f'I casi possibili sono {comb(nf, k)}, ognuno con probabilità {n(0.25 ** k * 0.75 ** (nf - k), 4)}.'), f'Il risultato è {n(r)}%.'])
    serie(A, [(2, 0), (2, 1), (3, 0), (2, 2), (3, 1), (4, 0), (4, 1)], f)

    def f(ric, tot):
        r = ric / tot * 100
        return (f'In un reincrocio {ric} figli su {n(tot)} mostrano combinazioni diverse da quelle dei genitori. Quanto distano i due geni sul cromosoma?', r, 'cM', [100 - r, r / 2, r * 2, ric / 10 if abs(ric / 10 - r) > 0.01 else r * 3], f'La distanza in centimorgan è la percentuale di ricombinanti: {ric} : {n(tot)} · 100 = {n(r)}.', [f'{ric} : {n(tot)} = {n(ric / tot)}.', f'Cioè {n(r)}%: {n(r)} cM.'])
    serie(A, [(80, 1000), (30, 200), (45, 500), (60, 400), (12, 300), (90, 600), (17, 100)], f)

    def f(uno):
        q = 1 / uno ** 0.5
        r = 2 * q * (1 - q) * 100
        return (f'Una malattia recessiva colpisce 1 persona su {n(uno)}. Secondo Hardy-Weinberg, quale percentuale della popolazione è portatrice sana?', r, '%', [q * 100, q * q * 100 * 2, r / 2], f'La frequenza dell’allele è q = √(1/{n(uno)}) = {n(q)}; i portatori sono 2pq = {n(r)}%.', [f'q = {n(q)} e p = {n(1 - q)}.', f'2 · {n(1 - q)} · {n(q)} = {n(r / 100, 4)}.'])
    serie(A, [(100,), (400,), (2500,), (10000,), (1600,), (625,), (25,)], f)

    quiz(A, [
        ('Un padre daltonico e una madre non portatrice hanno figli. La probabilità che un figlio maschio sia daltonico è:', '0%', ['25%', '50%', '75%', '100%'], 'Il gene è sull’X e ai maschi il padre passa l’Y. Le figlie saranno invece tutte portatrici.'),
        ('Una malattia compare in ogni generazione, colpisce maschi e femmine allo stesso modo e ogni malato ha almeno un genitore malato. È probabilmente:', 'Autosomica dominante', ['Autosomica recessiva', 'Recessiva legata all’X', 'Legata al cromosoma Y', 'Mitocondriale'], 'Se fosse recessiva potrebbe saltare generazioni. Una mitocondriale passerebbe solo dalle madri.'),
        ('Due genitori sordi dalla nascita per una causa recessiva hanno solo figli udenti. La spiegazione più semplice è che:', 'I genitori hanno mutazioni in geni diversi', ['I genitori hanno la mutazione nello stesso gene', 'La sordità è un carattere legato all’Y', 'I figli hanno tutti una nuova mutazione', 'La sordità è diventata dominante'], 'Ogni genitore dà una copia funzionante del gene che nell’altro è mutato: si chiama complementazione.'),
        ('Una persona di gruppo AB e una di gruppo 0 non possono avere un figlio di gruppo:', 'AB', ['A', 'B', 'A oppure B', 'A, se è femmina'], 'Il genitore 0 dà sempre l’allele i: i figli sono Iᴬi oppure Iᴮi, quindi A o B.'),
        ('Un incrocio dà 9/16 rossi, 7/16 bianchi. Vuol dire che per il rosso servono:', 'Almeno un allele dominante in tutti e due i geni', ['Almeno un allele dominante in uno dei due geni', 'Due alleli recessivi in uno dei due geni', 'Due alleli dominanti dello stesso gene', 'Alleli codominanti di un solo gene'], '9/16 è la classe con A_ e B_. Gli altri tre gruppi, 3 + 3 + 1, si sommano: è epistasi.'),
        ('Una malattia mitocondriale della madre passa:', 'A tutti i figli e le figlie', ['Solo alle figlie', 'Solo ai figli maschi', 'A metà dei figli', 'Solo se anche il padre è malato'], 'I mitocondri arrivano quasi solo dalla cellula uovo. La gravità però può essere diversa, perché ognuno riceve una quota variabile di quelli mutati.'),
        ('Due piante con fiori rosa, incrociate, danno 1/4 rossi, 1/2 rosa e 1/4 bianchi. È un caso di:', 'Dominanza incompleta', ['Codominanza', 'Epistasi', 'Eredità legata al sesso', 'Alleli multipli'], 'L’eterozigote ha un aspetto intermedio. Nella codominanza si vedrebbero tutti e due i caratteri insieme, come nel gruppo AB.'),
        ('Una donna sana ha un fratello con una malattia autosomica recessiva; i genitori sono sani. La probabilità che lei sia portatrice è:', '2/3', ['1/2', '1/4', '3/4', '1/3'], 'I casi possibili sono AA, Aa, aA e aa; sapendo che è sana si esclude aa e restano 2 portatrici su 3.'),
        ('Perché la trisomia 21 è compatibile con la vita e quella di altri cromosomi quasi mai?', 'Il cromosoma 21 porta pochi geni', ['Il cromosoma 21 è il più grande di tutti', 'Il cromosoma 21 non porta geni', 'La copia in più viene spenta del tutto', 'Il cromosoma 21 non entra nei gameti'], 'Una copia in più altera la quantità di tutte le proteine codificate: con meno geni lo squilibrio è minore.'),
        ('Due geni distano 60 cM sullo stesso cromosoma. In un incrocio si comportano:', 'Come se fossero su cromosomi diversi', ['Come se fossero sempre ereditati insieme', 'Come un unico gene con quattro alleli', 'Con il 60% di figli ricombinanti', 'Senza mai dare figli ricombinanti'], 'La ricombinazione osservata non supera il 50%: oltre quella distanza i geni sembrano indipendenti.'),
        ('L’altezza varia in modo continuo nella popolazione perché dipende:', 'Da molti geni e dall’ambiente', ['Da un gene con due alleli', 'Da un gene legato all’X', 'Soltanto dall’alimentazione', 'Da una mutazione recente'], 'Tanti geni con effetti piccoli, più cibo e salute, danno una distribuzione a campana.'),
        ('Un figlio ha una malattia dominante, ma i genitori e i nonni no. Fra le ipotesi, la più ragionevole è:', 'Una nuova mutazione in un gamete di un genitore', ['Tutti e due i genitori sono portatori sani', 'La malattia è diventata recessiva nel figlio', 'Il figlio ha ricevuto due alleli recessivi', 'La malattia è legata al cromosoma Y'], 'Di un carattere dominante a penetranza completa non esistono portatori sani. L’acondroplasia nasce spesso così.'),
    ])

    # ============================================================ evoluzione
    A = 'evoluzione'

    def f(aa, ab, bb_):
        tot = aa + ab + bb_
        r = (2 * aa + ab) / (2 * tot)
        return (f'In una popolazione ci sono {aa} individui AA, {ab} Aa e {bb_} aa. Quanto vale la frequenza dell’allele A?', r, '', [1 - r if abs(r - 0.5) > 0.01 else 0.4, aa / tot, (aa + ab) / tot], f'Ogni AA porta due copie di A e ogni Aa una: ({2 * aa} + {ab}) : {2 * tot} = {n(r)}.', [f'Copie di A: {2 * aa + ab}.', f'Alleli in tutto: {2 * tot}.', f'{2 * aa + ab} : {2 * tot} = {n(r)}.'])
    serie(A, [(30, 40, 30), (50, 20, 30), (10, 60, 30), (64, 32, 4), (20, 40, 140), (45, 30, 25), (90, 60, 50)], f)

    quiz(A, [
        ('In una popolazione di batteri mai trattata con antibiotici si trovano già alcuni resistenti. Questo mostra che:', 'La mutazione avviene prima e l’antibiotico seleziona', ['L’antibiotico provoca proprio la mutazione che serve', 'I batteri imparano a difendersi dal farmaco', 'La resistenza si sviluppa solo con l’uso', 'I batteri resistenti sono una specie diversa'], 'Le mutazioni sono casuali. Il farmaco elimina gli altri e lascia spazio ai resistenti.'),
        ('L’allele dell’anemia falciforme è frequente dove c’è la malaria perché:', 'Gli eterozigoti sono più protetti dalla malaria', ['Gli omozigoti malati sono immuni a ogni infezione', 'La malaria provoca la mutazione nei globuli rossi', 'Il clima caldo rende dominante l’allele', 'La zanzara trasmette l’allele da una persona all’altra'], 'È un vantaggio dell’eterozigote: l’allele resta anche se chi ne ha due copie si ammala.'),
        ('Dieci uccelli arrivano su un’isola e danno origine a una popolazione con molti individui a becco giallo, rari sul continente. È:', 'Effetto del fondatore', ['Selezione stabilizzante', 'Evoluzione convergente', 'Coevoluzione', 'Selezione sessuale'], 'Il piccolo gruppo di partenza aveva per caso alleli poco rappresentativi: è deriva genetica.'),
        ('L’ala di un pipistrello e quella di una farfalla sono strutture:', 'Analoghe, perché hanno la stessa funzione ma origine diversa', ['Omologhe, perché hanno la stessa origine e funzione', 'Analoghe, perché hanno la stessa origine embrionale', 'Omologhe, perché servono tutte e due a volare anche se diverse', 'Vestigiali, perché derivano da organi inutili'], 'L’ala del pipistrello è invece omologa al braccio umano e alla pinna della balena.'),
        ('I neonati molto piccoli o molto grandi hanno più rischi di quelli di peso medio. Su questo carattere agisce una selezione:', 'Stabilizzante', ['Direzionale', 'Divergente', 'Sessuale', 'Artificiale'], 'Sono sfavoriti i due estremi, quindi la media resta e la varietà diminuisce.'),
        ('Due popolazioni di rane vivono nello stesso stagno ma si riproducono in mesi diversi. L’isolamento è:', 'Temporale, prima della fecondazione', ['Geografico, prima della fecondazione', 'Temporale, dopo la fecondazione', 'Meccanico, prima della fecondazione', 'Comportamentale, dopo la fecondazione'], 'Non si incontrano mai quando sono fertili. Il mulo sterile è invece un esempio di barriera dopo la fecondazione.'),
        ('Dire «le giraffe hanno il collo lungo perché lo hanno allungato per mangiare» è sbagliato perché:', 'I caratteri acquisiti in vita non passano ai figli', ['Il collo delle giraffe non si è mai modificato', 'Le giraffe con il collo corto non sono mai esistite', 'Solo le mutazioni utili si possono trasmettere', 'L’evoluzione agisce sul singolo individuo'], 'Chi per caso aveva un collo più lungo ha lasciato più figli: cambia la popolazione, non l’individuo.'),
        ('Nel guppy i maschi colorati piacciono alle femmine ma sono visti meglio dai predatori. Dove i predatori sono pochi ci si aspetta:', 'Maschi più colorati', ['Maschi meno colorati', 'Femmine più colorate dei maschi', 'Maschi tutti uguali alle femmine', 'Nessuna differenza di colore'], 'Diminuisce il costo del colore e prevale la selezione sessuale.'),
        ('La distanza genetica fra due specie è più piccola di quella che hanno con tutte le altre. Le due specie:', 'Hanno un antenato comune più recente', ['Vivono per forza nello stesso ambiente', 'Hanno lo stesso numero di cromosomi', 'Derivano una dall’altra', 'Hanno un antenato comune più antico'], 'Più tempo è passato dalla separazione, più differenze si sono accumulate.'),
        ('Umani e scimpanzé: quale frase è corretta?', 'Hanno un antenato comune vissuto milioni di anni fa', ['Gli umani discendono dagli scimpanzé di oggi', 'Gli scimpanzé diventeranno umani in alcuni milioni di anni', 'Hanno smesso tutti e due di evolversi', 'Gli scimpanzé sono meno evoluti degli umani'], 'Le due linee si sono separate circa 6-7 milioni di anni fa e hanno continuato a cambiare.'),
        ('Un incendio elimina a caso il 95% di una popolazione. Nei sopravvissuti ci si aspetta:', 'Meno varietà genetica', ['Più varietà genetica', 'Alleli solo vantaggiosi', 'Le stesse frequenze di prima', 'Una nuova specie già formata'], 'È un collo di bottiglia. Con poca varietà la popolazione risponde peggio ai cambiamenti: è il problema dei ghepardi.'),
        ('Una mutazione cambia un codone ma non l’amminoacido. Di solito per la selezione è:', 'Neutra', ['Vantaggiosa', 'Dannosa', 'Letale', 'Dominante'], 'Se la proteina è la stessa la selezione non la vede. Mutazioni così si accumulano a ritmo regolare e fanno da orologio.'),
    ])

    # =============================================================== animali
    A = 'animali'

    def f(u, v, p, sost):
        r = u * v / p
        return (f'Nell’urina la concentrazione di {sost} è {n(u)} mg/mL, nel plasma {n(p)} mg/mL e si formano {n(v)} mL di urina al minuto. Quanti mL di plasma vengono ripuliti ogni minuto?', r, 'mL/min', [u * v, v * p / u * 100, r / 10], f'Clearance = U · V : P = {n(u)} · {n(v)} : {n(p)} = {n(r)} mL/min.', [f'Eliminati ogni minuto: {n(u * v)} mg.', f'{n(u * v)} : {n(p)} = {n(r)}.'])
    serie(A, [(1.2, 1, 0.01, 'creatinina'), (30, 2, 0.5, 'inulina'), (0.8, 1.5, 0.01, 'creatinina'), (60, 1, 0.5, 'inulina'), (0.5, 2, 0.01, 'creatinina'), (25, 2.5, 0.5, 'inulina')], f)

    def f(vc, vm, fr):
        r = (vc - vm) * fr / 1000
        return (f'Una persona fa {fr} respiri al minuto da {vc} mL, ma {vm} mL restano ogni volta nelle vie aeree. Quanta aria nuova arriva agli alveoli in un minuto?', r, 'L', [vc * fr / 1000, vm * fr / 1000, (vc + vm) * fr / 1000], f'A ogni respiro arrivano {vc - vm} mL: {vc - vm} · {fr} = {n((vc - vm) * fr)} mL.', [f'{vc} − {vm} = {vc - vm} mL.', f'Per {fr} respiri: {n(r)} L.'])
    serie(A, [(500, 150, 12), (250, 150, 24), (1000, 150, 6), (600, 150, 14), (400, 150, 16), (2000, 150, 20), (450, 150, 15)], f)

    quiz(A, [
        ('A parità di aria al minuto, respiri lenti e profondi ventilano meglio gli alveoli di quelli rapidi e brevi perché:', 'Una quota fissa di ogni respiro resta nelle vie aeree', ['L’aria lenta contiene più ossigeno', 'I respiri brevi non fanno muovere per niente il diaframma', 'Gli alveoli si aprono solo a riposo', 'L’emoglobina lega l’ossigeno solo lentamente'], 'Nello spazio morto restano circa 150 mL ogni volta: più respiri, più aria sprecata.'),
        ('Nei tessuti in attività l’emoglobina cede più ossigeno perché:', 'CO₂, acidità e temperatura ne riducono l’affinità', ['CO₂, acidità e temperatura ne aumentano l’affinità', 'La pressione del sangue la spinge fuori dai vasi', 'I globuli rossi si rompono e la liberano', 'L’ossigeno consuma ATP per staccarsi'], 'È l’effetto Bohr: dove si lavora di più l’ossigeno arriva di più.'),
        ('Una persona ha il fegato danneggiato e le si gonfia l’addome di liquido. Una causa è che nel sangue:', 'C’è meno albumina, che trattiene l’acqua nei vasi', ['C’è più albumina, che spinge l’acqua fuori', 'Ci sono meno globuli rossi, che assorbono acqua', 'C’è più emoglobina, che attira l’acqua', 'Ci sono meno piastrine, che chiudono i capillari'], 'L’albumina è prodotta dal fegato. Se manca, la pressione che richiama acqua nei capillari cala.'),
        ('Sudando molto senza bere, l’ormone antidiuretico (ADH) aumenta e l’urina diventa:', 'Poca e concentrata', ['Poca e diluita', 'Molta e concentrata', 'Molta e diluita', 'Uguale a prima'], 'L’ADH rende i dotti collettori permeabili all’acqua, che torna nel sangue.'),
        ('Nella sclerosi multipla la mielina si danneggia. L’impulso nervoso:', 'Rallenta o si blocca', ['Diventa più veloce', 'Aumenta di ampiezza', 'Cambia verso', 'Passa solo dalle sinapsi'], 'Con la mielina l’impulso salta da un nodo all’altro. Senza, la corrente si disperde lungo la fibra.'),
        ('Uno stimolo più forte viene segnalato da un neurone con:', 'Più potenziali d’azione al secondo', ['Potenziali d’azione più alti', 'Potenziali d’azione più veloci', 'Un potenziale a riposo più negativo', 'Potenziali d’azione più lunghi'], 'Il potenziale d’azione è tutto o niente: cambia la frequenza, non l’ampiezza.'),
        ('Un muscolo dopo la morte diventa rigido perché:', 'Senza ATP la miosina non si stacca dall’actina', ['Senza calcio la miosina non si lega all’actina', 'L’ATP in eccesso blocca la contrazione', 'I tendini si accorciano raffreddandosi', 'Le fibre muscolari si moltiplicano'], 'L’ATP serve anche a rilassarsi: lega la miosina e la fa staccare.'),
        ('La seconda volta che incontriamo un virus la risposta è più rapida perché:', 'Ci sono già linfociti di memoria specifici', ['Gli anticorpi della prima volta non diminuiscono mai', 'Il virus la seconda volta è più debole', 'La pelle è diventata impermeabile al virus', 'I globuli rossi riconoscono il virus'], 'È lo stesso principio dei vaccini: preparano la memoria senza la malattia.'),
        ('Una madre Rh negativa ha un secondo figlio Rh positivo. Il rischio nasce perché:', 'Dopo il primo parto può aver prodotto anticorpi anti-Rh', ['Il secondo figlio produce anticorpi contro la madre', 'Il sangue Rh negativo non trasporta ossigeno', 'L’antigene Rh passa con l’allattamento', 'Gli anticorpi anti-A diventano anti-Rh'], 'Gli anticorpi IgG passano la placenta. Per questo si fa una profilassi dopo il primo parto.'),
        ('Un animale a sangue caldo molto piccolo mangia di più, in proporzione, di uno grande perché:', 'Ha più superficie rispetto al volume e disperde più calore', ['Ha meno superficie rispetto al volume e trattiene calore', 'Ha una temperatura corporea molto più alta', 'Ha un intestino che assorbe meno sostanze', 'Ha cellule più grandi e più costose'], 'Un toporagno mangia ogni giorno più o meno quanto pesa; un elefante pochi punti percentuali.'),
        ('Una lesione distrugge le cellule β del pancreas. Dopo un pasto la persona avrà:', 'Molto glucosio nel sangue e glucosio nell’urina', ['Poco glucosio nel sangue e glucosio nell’urina', 'Molto glucosio nel sangue e molta insulina', 'Poco glucosio nel sangue e poca insulina', 'Glucosio normale e molto glucagone'], 'Senza insulina il glucosio resta in circolo; oltre un certo livello i reni non lo recuperano tutto.'),
        ('Nel cuore il nodo atrioventricolare rallenta l’impulso di un decimo di secondo. Serve a:', 'Far riempire i ventricoli prima che si contraggano', ['Far contrarre atri e ventricoli nello stesso momento', 'Far riposare le valvole fra due battiti', 'Aumentare la pressione negli atri', 'Impedire al sangue di tornare ai polmoni'], 'Prima si contraggono gli atri, che completano il riempimento, poi i ventricoli.'),
    ])

    # ================================================================ piante
    A = 'piante'

    def f(ps, pp):
        r = ps + pp
        return (f'In una cellula vegetale il potenziale osmotico è {n(ps)} MPa e la pressione di turgore {n(pp)} MPa. Quanto vale il potenziale idrico?'.replace('-', '−'), r, 'MPa', [ps - pp, -r, ps], f'Ψ = Ψs + Ψp = {n(ps)} + {n(pp)} = {n(r)} MPa.{" In acqua pura la cellula è in equilibrio." if abs(r) < 1e-9 else " In acqua pura entrerebbe ancora acqua."}'.replace('-', '−'), ['I due potenziali si sommano.', f'{n(ps)} + {n(pp)} = {n(r)}.'.replace('-', '−')])
    serie(A, [(-0.8, 0.3), (-1.2, 0.5), (-0.6, 0.2), (-1, 0.4), (-0.9, 0.6), (-1.5, 0.7), (-0.7, 0.1)], f)

    def f(lorda, resp):
        r = lorda - resp
        return (f'Alla luce una foglia libera {r} mg di O₂ all’ora; al buio ne consuma {resp}. Quanto O₂ produce davvero la fotosintesi in un’ora di luce?', lorda, 'mg', [r, r - resp, resp], f'Alla luce la foglia respira anche: a quello che si misura si aggiunge quello consumato, {r} + {resp}.', ['Quello misurato è il valore netto.', f'{r} + {resp} = {lorda} mg.'])
    serie(A, [(20, 5), (32, 8), (15, 3), (45, 12), (28, 6), (50, 15), (24, 7)], f)

    quiz(A, [
        ('Si toglie un anello di corteccia, con il floema, dal tronco di un albero. Dopo qualche settimana:', 'La parte sopra il taglio si gonfia e le radici soffrono', ['Le foglie appassiscono subito per mancanza d’acqua', 'La parte sotto il taglio si gonfia di zuccheri', 'Non cambia niente, perché la corteccia è morta', 'L’albero smette subito di fare fotosintesi'], 'Gli zuccheri scendono nel floema e si fermano al taglio. L’acqua continua a salire nel legno.'),
        ('Un vaso di gerani è illuminato solo da sinistra e si piega verso la luce perché l’auxina:', 'Si accumula a destra e lì le cellule si allungano di più', ['Si accumula a sinistra e lì le cellule si allungano di più', 'Viene distrutta e il fusto si affloscia a sinistra', 'Si accumula a destra e lì le cellule si accorciano', 'Attira i cloroplasti verso il lato illuminato'], 'Il lato in ombra cresce più in fretta e spinge il fusto verso la luce.'),
        ('In una giornata calda e secca gli stomi si chiudono. Lo svantaggio è che:', 'Entra meno CO₂ e la fotosintesi rallenta', ['Esce più acqua e la foglia appassisce', 'Entra più CO₂ e la foglia si acidifica', 'Esce meno zucchero e il floema si blocca', 'Entra più ossigeno e il ciclo di Calvin accelera'], 'È il compromesso di ogni pianta: risparmiare acqua o prendere CO₂.'),
        ('I cactus aprono gli stomi di notte. Il vantaggio è che:', 'Fissano la CO₂ perdendo meno acqua', ['Fanno la fotosintesi al buio', 'Assorbono l’ossigeno più freddo', 'Attirano gli impollinatori notturni', 'Eliminano gli zuccheri in eccesso'], 'La conservano sotto forma di acidi e la usano di giorno, a stomi chiusi: è il metabolismo CAM.'),
        ('Una mela matura in un sacchetto fa maturare le banane perché libera:', 'Etilene', ['Auxina', 'Gibberellina', 'Anidride carbonica', 'Acido abscissico'], 'L’etilene è un ormone gassoso: passa da un frutto all’altro.'),
        ('Le foglie appaiono verdi perché la clorofilla:', 'Assorbe poco la luce verde, che viene riflessa', ['Assorbe soprattutto la luce verde', 'Emette luce verde quando è attiva', 'Trasforma la luce rossa in verde e poi la riflette', 'Assorbe tutti i colori allo stesso modo'], 'Usa soprattutto il blu e il rosso. Con sola luce verde una pianta cresce male.'),
        ('L’acqua sale fino in cima a un albero di 50 metri soprattutto grazie:', 'All’evaporazione dalle foglie, che la tira su', ['Alla pressione delle radici, che la spinge su', 'Al battito ritmico dei vasi del legno', 'Al consumo di ATP nelle cellule dello xilema', 'Alla pressione dell’aria sul terreno'], 'Le molecole d’acqua sono unite da legami a idrogeno e formano una colonna. I vasi dello xilema sono cellule morte.'),
        ('Nella doppia fecondazione delle angiosperme si formano:', 'Uno zigote diploide e un tessuto di riserva triploide', ['Due zigoti diploidi identici', 'Uno zigote triploide e un tessuto di riserva diploide', 'Due embrioni, di cui uno muore', 'Uno zigote aploide e un frutto diploide'], 'Un nucleo spermatico feconda l’oosfera, l’altro si unisce a due nuclei: nasce l’endosperma.'),
        ('Un seme germina al buio e la piantina è lunga, pallida e sottile. Il vantaggio di crescere così è:', 'Raggiungere prima la luce con le riserve del seme', ['Risparmiare acqua finché non piove', 'Produrre zuccheri senza la clorofilla', 'Evitare gli animali che mangiano le foglie', 'Assorbire più sali minerali dal terreno più profondo'], 'Sottoterra la clorofilla non serve: tutta l’energia va nell’allungamento.'),
        ('Le leguminose arricchiscono il suolo perché nelle loro radici:', 'Vivono batteri che fissano l’azoto dell’aria', ['Vivono funghi che producono fosforo', 'Le cellule trasformano direttamente l’azoto dell’aria', 'Si accumulano nitrati portati dalla pioggia', 'Vivono batteri che liberano azoto nell’aria'], 'La pianta dà zuccheri ai rizobi e riceve ammonio. Nessuna pianta sa usare da sola N₂.'),
        ('Muschi e felci hanno bisogno di ambienti umidi per riprodursi perché:', 'I loro gameti maschili nuotano nell’acqua', ['Le loro spore germinano solo sott’acqua', 'Non hanno la clorofilla', 'Le loro radici assorbono solo vapore', 'I loro semi si seccano facilmente'], 'Con il polline le piante a seme si sono liberate da questo vincolo. Muschi e felci non hanno semi.'),
    ])

    # ============================================================== ecologia
    A = 'ecologia'

    def f(m, c, r_):
        r = m * c / r_
        return (f'Si catturano e si marcano {m} animali, poi si liberano. Più tardi se ne catturano {c}, di cui {r_} marcati. Quanti animali ci sono circa in tutto?', r, '', [m + c, m + c - r_, c * r_, m * r_], f'La quota di marcati nella seconda cattura è {r_} : {c}, come nella popolazione: {m} · {c} : {r_} = {n(r)}.', [f'{r_} : {c} = {m} : N.', f'N = {n(m * c)} : {r_} = {n(r)}.'])
    serie(A, [(50, 40, 8), (100, 60, 12), (30, 50, 5), (80, 100, 20), (45, 40, 9), (120, 150, 30), (60, 70, 14)], f)

    def f(r_, N, K):
        r = r_ * N * (K - N) / K
        return (f'Una popolazione di {n(N)} individui cresce con r = {n(r_)} all’anno in un ambiente che ne può sostenere {n(K)}. Quanti individui si aggiungono in un anno, secondo il modello logistico?', r, '', [r_ * N, r_ * K, r_ * (K - N)] if abs((K - N) - N) > 1 else [r_ * N, r_ * K, r * 3], f'La crescita rN si riduce per lo spazio già occupato: {n(r_ * N)} · {n((K - N) / K)} = {n(r)}.', [f'rN = {n(r_ * N)}.', f'Spazio libero: ({n(K)} − {n(N)}) : {n(K)} = {n((K - N) / K)}.', f'Il prodotto è {n(r)}.'])
    serie(A, [(0.5, 200, 1000), (0.4, 500, 1000), (0.2, 300, 400), (0.1, 800, 1000), (1, 50, 500), (0.3, 1000, 2000), (0.5, 900, 1000)], f)

    quiz(A, [
        ('Da un tratto di costa si tolgono le stelle marine, predatrici dei mitili. Dopo un anno le specie presenti sono:', 'Molte meno, perché i mitili occupano tutto lo spazio', ['Molte di più, perché manca un predatore', 'Le stesse, perché le stelle marine sono poche', 'Molte meno, perché i mitili si estinguono senza predatori', 'Molte di più, perché i mitili si differenziano'], 'La stella marina è una specie chiave: conta per il suo effetto, non per il numero.'),
        ('Un pesticida che si scioglie nei grassi è più concentrato negli uccelli rapaci che nell’acqua perché:', 'Si accumula a ogni passaggio della catena alimentare', ['I rapaci bevono molta più acqua degli altri animali', 'I rapaci lo producono digerendo le prede', 'Viene eliminato solo dagli animali piccoli', 'Evapora dall’acqua e cade sui rapaci'], 'Chi mangia molte prede ne raccoglie tutto il pesticida, che non si riesce a eliminare. È successo con il DDT.'),
        ('Le catene alimentari hanno di solito pochi anelli perché:', 'A ogni passaggio si perde gran parte dell’energia', ['I predatori si mangiano fra loro', 'Gli animali grandi vivono troppo a lungo', 'I produttori sono sempre pochi', 'Una parte della materia si distrugge a ogni passaggio'], 'Ne passa circa il 10%. La materia invece torna in circolo grazie ai decompositori.'),
        ('In un lago arrivano molti concimi e dopo qualche settimana muoiono i pesci perché:', 'I decompositori delle alghe morte consumano l’ossigeno', ['I concimi sono velenosi per i pesci', 'Le alghe si nutrono direttamente dei pesci', 'Le alghe producono troppo ossigeno', 'L’acqua si raffredda troppo sotto lo strato spesso di alghe'], 'È l’eutrofizzazione: prima esplodono le alghe, poi la loro decomposizione toglie ossigeno.'),
        ('Due specie di uccelli mangiano insetti sullo stesso albero, una in cima e una in basso. Possono convivere perché:', 'Usano parti diverse delle risorse', ['Hanno la stessa nicchia ecologica', 'Appartengono alla stessa specie', 'Gli insetti sono infiniti', 'Una delle due è un parassita dell’altra'], 'Con la stessa identica nicchia, di solito, una esclude l’altra.'),
        ('Dopo un’eruzione la lava nuda viene colonizzata prima dai licheni perché:', 'Vivono senza suolo e cominciano a formarlo', ['Crescono più in fretta di ogni altra specie', 'Hanno radici profonde che rompono la lava', 'Si nutrono dei gas dell’eruzione', 'Sono gli unici a resistere all’ombra'], 'È una successione primaria. Dopo un incendio, con il suolo già presente, sarebbe secondaria e più rapida.'),
        ('In mare la biomassa del fitoplancton può essere minore di quella dello zooplancton che se ne nutre. È possibile perché il fitoplancton:', 'Si riproduce molto velocemente', ['Contiene più energia del Sole', 'Riceve energia dallo zooplancton', 'Non viene mai mangiato del tutto', 'Vive molto più a lungo'], 'La piramide della biomassa può essere rovesciata, quella dell’energia mai: conta quanto se ne produce nel tempo.'),
        ('Bruciare legna di un bosco che viene ripiantato aggiunge meno CO₂ del carbone perché:', 'Gli alberi nuovi riassorbono la CO₂ in pochi decenni', ['La legna non contiene carbonio', 'La legna bruciando libera ossigeno', 'Il carbone contiene carbonio di un tipo diverso', 'La CO₂ della legna non trattiene il calore'], 'Il carbone riporta in circolo carbonio rimasto sepolto per milioni di anni. Se il bosco non ricresce il vantaggio sparisce.'),
        ('Una specie arrivata da lontano si diffonde senza controllo soprattutto perché:', 'Nel nuovo ambiente mancano i suoi nemici naturali', ['Nel nuovo ambiente trova un clima sempre migliore', 'Le specie arrivate da lontano sono più evolute', 'Si incrocia con tutte le specie locali', 'Smette di avere bisogno di risorse'], 'Senza predatori e parassiti che la conoscono può crescere molto e togliere spazio alle altre.'),
        ('In una popolazione con molti giovani e una natalità appena scesa a due figli per coppia, il numero di persone:', 'Continua a crescere per qualche decennio', ['Smette subito di crescere', 'Comincia subito a diminuire', 'Si dimezza nel giro di una sola generazione', 'Dipende solo dalla mortalità'], 'I tanti giovani devono ancora avere figli: è lo slancio demografico.'),
        ('Togliere i decompositori da un ecosistema farebbe mancare ai produttori:', 'I sali minerali', ['La luce', 'L’ossigeno', 'L’acqua', 'I consumatori'], 'I nutrienti resterebbero bloccati negli organismi morti.'),
    ])

    # ================================================================ microbi
    A = 'microbi'

    def f(col, ml, dil):
        r = col / ml * 10 ** dil
        e = '⁰¹²³⁴⁵⁶'[dil]
        mil = r / 1e6
        return (f'Si diluisce un campione 10{e} volte e se ne spargono {n(ml)} mL su una piastra: crescono {col} colonie. Quanti batteri c’erano per mL, in milioni?', mil, '', [mil * ml, mil * 10, mil / 2], f'Ogni colonia nasce da un batterio: {col} : {n(ml)} · 10{e} = {n(mil)} milioni per mL.', [f'{col} : {n(ml)} = {n(col / ml)} per mL diluito.', f'Per 10{e}: {n(mil)} milioni.'])
    serie(A, [(50, 0.1, 4), (120, 0.1, 5), (80, 0.2, 5), (45, 0.1, 5), (200, 0.1, 3), (60, 0.5, 6), (150, 0.1, 4)], f)

    def f(n0, minuti, tempo):
        k = tempo * 60 // minuti
        r = n0 * 2 ** k
        return (f'Un cibo contiene {n0} batteri che raddoppiano ogni {minuti} minuti. Quanti sono dopo {tempo} ore a temperatura ambiente?', r, '', [n0 * k, n0 * 2 * k, r / 2], f'In {tempo} ore ci sono {k} divisioni: {n0} · 2^{k} = {n(r)}.', [f'{tempo * 60} : {minuti} = {k}.', f'2^{k} = {n(2 ** k)}.', f'{n0} · {n(2 ** k)} = {n(r)}.'])
    serie(A, [(100, 30, 3), (10, 20, 2), (50, 30, 4), (5, 20, 3), (200, 60, 5), (20, 40, 4), (1000, 30, 2)], f)

    quiz(A, [
        ('Un antibiotico non guarisce l’influenza perché:', 'L’influenza è causata da un virus', ['I batteri dell’influenza sono resistenti', 'L’influenza è causata da un fungo', 'Gli antibiotici non arrivano ai polmoni', 'L’influenza guarisce solo con il caldo'], 'Gli antibiotici colpiscono parete, ribosomi o enzimi dei batteri: i virus non li hanno.'),
        ('La penicillina uccide soprattutto i batteri in crescita perché:', 'Blocca la costruzione della parete', ['Scioglie la membrana già formata', 'Distrugge il DNA in ogni momento', 'Blocca il movimento dei flagelli', 'Toglie l’acqua dalla cellula'], 'Chi non sta costruendo parete ne risente poco. Le nostre cellule la parete non ce l’hanno.'),
        ('Un batterio diventa resistente ricevendo un plasmide da un’altra specie. Il processo si chiama:', 'Trasferimento genico orizzontale', ['Mitosi', 'Riproduzione sessuata', 'Mutazione puntiforme spontanea', 'Scissione binaria'], 'Con la coniugazione i geni passano fra individui, non solo alle figlie: la resistenza corre molto più in fretta.'),
        ('Ogni anno il vaccino antinfluenzale si aggiorna perché il virus:', 'Cambia di continuo le proteine di superficie', ['Diventa resistente agli antibiotici', 'Distrugge gli anticorpi già presenti', 'Resta identico ma si riproduce di più', 'Si nasconde nel DNA delle nostre cellule'], 'Le mutazioni in emoagglutinina e neuraminidasi fanno sì che gli anticorpi vecchi lo riconoscano meno.'),
        ('L’HIV è un retrovirus: per moltiplicarsi deve prima:', 'Copiare il suo RNA in DNA', ['Copiare il suo DNA in RNA', 'Tradurre il DNA in proteine', 'Dividersi per scissione', 'Produrre la sua energia'], 'Lo fa con la trascrittasi inversa, che è uno dei bersagli delle terapie. Chi si cura e ha una carica virale non misurabile non trasmette il virus.'),
        ('Conservare il cibo sotto sale impedisce ai batteri di crescere perché:', 'L’acqua esce dalle loro cellule per osmosi', ['Il sale scioglie il loro DNA', 'Il sale aumenta la temperatura del cibo', 'L’acqua entra e li fa scoppiare', 'Il sale nutre i batteri buoni'], 'L’ambiente è ipertonico. Lo stesso vale per lo zucchero nelle marmellate.'),
        ('Un batterio Gram negativo resiste meglio ad alcuni antibiotici perché ha:', 'Una membrana esterna in più', ['Una parete molto più spessa', 'Un nucleo che protegge il DNA', 'Ribosomi uguali ai nostri', 'Nessuna parete cellulare'], 'I Gram positivi hanno la parete spessa ma senza la membrana esterna, che fa da filtro.'),
        ('Interrompere un antibiotico appena si sta meglio, senza sentire chi lo ha prescritto, è rischioso perché:', 'Possono sopravvivere i batteri meno sensibili', ['Il corpo si abitua al farmaco', 'Gli anticorpi smettono di funzionare', 'I batteri imparano a evitare il farmaco', 'Il farmaco rimasto si trasforma in un veleno'], 'I primi a morire sono i più sensibili. La durata giusta la decide chi cura: a volte bastano pochi giorni.'),
        ('Lavarsi le mani con il sapone funziona bene contro i coronavirus perché il sapone:', 'Rompe il loro involucro di lipidi', ['Blocca i loro ribosomi', 'Impedisce la divisione cellulare', 'Taglia il loro DNA', 'Li fa crescere fuori dalle cellule'], 'I virus senza involucro, come il norovirus, resistono di più: contro di loro conta soprattutto sciacquare a lungo.'),
        ('Nella curva di crescita batterica, dopo la fase esponenziale il numero si stabilizza perché:', 'Finiscono i nutrienti e si accumulano scarti', ['Le cellule raggiungono la dimensione massima', 'Le cellule perdono il DNA', 'Il tempo di divisione si accorcia', 'Le mutazioni si fermano'], 'Le nascite e le morti si equilibrano: è la fase stazionaria.'),
        ('Una patologia da prioni è insolita perché l’agente infettivo:', 'È una proteina, senza acidi nucleici', ['È un DNA circolare senza proteine', 'È un batterio senza parete', 'È un RNA senza capside', 'È un fungo microscopico'], 'Il prione fa assumere la sua forma sbagliata alle proteine normali. Resiste anche a molte sterilizzazioni.'),
        ('Il microbiota intestinale è utile perché, fra le altre cose:', 'Produce vitamina K e occupa lo spazio dei patogeni', ['Produce insulina e abbassa la glicemia', 'Digerisce tutte le proteine al posto dello stomaco', 'Uccide i globuli bianchi in eccesso', 'Trasporta l’ossigeno nell’intestino'], 'Gli antibiotici possono ridurlo: per questo a volte danno diarrea o favoriscono altri batteri.'),
    ])
