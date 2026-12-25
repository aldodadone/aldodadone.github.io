"""Seconda prova di simulazione per il semestre filtro: biologia, chimica, fisica.

Scrive `studenti/dati/simulazione/{materia}-2.json` con la stessa struttura della
prima prova: 31 domande, 21 a scelta e 10 completamenti, divise per unità.
Uso: python3 strumenti/simulazioni/seconda_prova.py
"""
import json
import random
from pathlib import Path

DATI = Path(__file__).resolve().parents[2] / 'studenti' / 'dati' / 'simulazione'


def S(unita, domanda, giusta, sbagliate, spiegazione):
    return {'unita': unita, 'tipo': 'scelta', 'domanda': domanda, 'giusta': giusta,
            'sbagliate': sbagliate, 'spiegazione': spiegazione}


def T(unita, domanda, risposte, spiegazione, valore=None, tolleranza=0):
    # si risponde con una sola parola o con il solo numero, senza unità di misura
    assert not any(' ' in r for r in risposte), domanda
    d = {'unita': unita, 'tipo': 'testo', 'domanda': domanda, 'risposte': risposte}
    if valore is not None:
        d['valore'] = valore
        d['tolleranza'] = tolleranza
    d['spiegazione'] = spiegazione
    return d


BIOLOGIA = [
    S(1, 'Quale caratteristica distingue una cellula procariotica da una eucariotica?',
      'Il DNA non è racchiuso da un involucro nucleare',
      ['I ribosomi sono assenti dal citoplasma', 'La membrana plasmatica è priva di fosfolipidi',
       'Il materiale genetico è costituito da RNA', 'La sintesi proteica avviene nei mitocondri'],
      'Nei procarioti il DNA sta nel nucleoide, senza involucro. I ribosomi ci sono (70S) e la membrana è fosfolipidica, come negli eucarioti.'),
    T(1, 'La sequenza lineare degli amminoacidi di una proteina ne costituisce la struttura ______.',
      ['primaria'], 'La struttura primaria è la sequenza tenuta insieme dai legami peptidici; da essa dipendono i ripiegamenti successivi.'),
    S(2, 'In una molecola di DNA a doppio filamento il 30% delle basi è adenina. Quanta citosina contiene?',
      '20%', ['30%', '40%', '60%', '70%'],
      'A = T = 30%, quindi A + T = 60%. Il restante 40% si divide in parti uguali fra G e C: 20% ciascuna.'),
    S(2, 'L’acetilazione delle code istoniche, di norma:',
      'Rende la cromatina più accessibile alla trascrizione',
      ['Aumenta la carica positiva degli istoni', 'Cambia la sequenza delle basi del DNA',
       'Trasforma l’eucromatina in eterocromatina', 'Blocca il legame dei fattori di trascrizione'],
      'L’acetilazione neutralizza la carica positiva delle lisine: gli istoni trattengono meno il DNA e la cromatina si apre.'),
    T(2, 'Nelle cellule somatiche con due cromosomi X, il cromosoma X inattivato appare come una massa di cromatina condensata detta corpo di ______.',
      ['Barr'], 'Il corpo di Barr è un cromosoma X condensato e in gran parte silenziato: così il dosaggio dei geni si compensa.'),
    S(3, 'Il filamento stampo di un gene contiene la sequenza 3’-TACGGA-5’. Quale mRNA ne deriva?',
      '5’-AUGCCU-3’', ['5’-UACGGA-3’', '5’-ATGCCT-3’', '3’-AUGCCU-5’', '5’-UCCGUA-3’'],
      'L’mRNA è complementare e antiparallelo allo stampo, con U al posto di T: 3’-TACGGA-5’ dà 5’-AUGCCU-3’.'),
    S(3, 'La telomerasi allunga le estremità dei cromosomi perché:',
      'Usa un proprio RNA come stampo per sintetizzare DNA',
      ['Unisce tra loro i frammenti di Okazaki', 'Rimuove gli istoni dalle estremità dei cromosomi',
       'Aggiunge nucleotidi a caso senza alcuno stampo', 'Trascrive i telomeri in RNA messaggero'],
      'La telomerasi è una trascrittasi inversa che porta con sé l’RNA stampo, complementare alla ripetizione telomerica.'),
    S(3, 'Nel ribosoma, la formazione del legame peptidico è catalizzata:',
      'Dall’RNA della subunità maggiore',
      ['Dall’RNA messaggero nel sito E', 'Dall’amminoacil-tRNA sintetasi', 'Dall’RNA polimerasi II',
       'Dalle proteine della subunità minore'],
      'Il ribosoma è un ribozima: il centro peptidil-transferasico è formato da rRNA. Le amminoacil-tRNA sintetasi invece caricano gli amminoacidi sui tRNA.'),
    T(3, 'La tripletta del tRNA che si appaia a un codone dell’mRNA si chiama ______.',
      ['anticodone'], 'L’anticodone si appaia al codone in modo complementare e antiparallelo.'),
    T(3, 'La regione codificante di un mRNA è lunga 303 nucleotidi, compresi il codone di inizio e quello di stop. La proteina appena tradotta ha ______ amminoacidi.',
      ['100', 'cento'], '303 : 3 = 101 codoni. Il codone di stop non codifica amminoacidi, quindi ne restano 100.', 100),
    S(4, 'L’emofilia A è recessiva e legata al cromosoma X. Una donna portatrice sana e un uomo non affetto aspettano un figlio con cariotipo XY. Qual è la probabilità che sia affetto?',
      '50%', ['0%', '25%', '75%', '100%'],
      'Un figlio XY riceve la X dalla madre: metà delle volte è quella con l’allele mutato. Il 25% varrebbe se il cariotipo del figlio non fosse noto.'),
    S(4, 'Quale mutazione in una regione codificante provoca uno slittamento della cornice di lettura?',
      'La delezione di un solo nucleotide',
      ['La delezione di tre nucleotidi consecutivi', 'La sostituzione di una purina con una pirimidina',
       'L’inserzione di sei nucleotidi consecutivi', 'La sostituzione della terza base di un codone'],
      'La lettura procede a triplette: slitta solo se si aggiunge o si toglie un numero di nucleotidi non multiplo di tre.'),
    S(4, 'Un genitore ha gruppo sanguigno AB, l’altro gruppo 0. Quali gruppi possono avere i figli?',
      'A oppure B', ['Solo AB', 'AB oppure 0', 'A, B, AB oppure 0', 'Solo 0'],
      'Il genitore AB trasmette l’allele A oppure B, l’altro sempre 0: i genotipi possibili sono A0 e B0.'),
    T(4, 'Nell’incrocio AaBb × AaBb, con geni su cromosomi diversi, la probabilità di un figlio aabb è ______ (scrivila come frazione).',
      ['1/16'], 'I due geni si distribuiscono in modo indipendente: 1/4 (aa) × 1/4 (bb) = 1/16.', 0.0625, 0.0005),
    S(5, 'Dove comincia la N-glicosilazione delle proteine destinate alla secrezione?',
      'Nel reticolo endoplasmatico ruvido',
      ['Nel nucleolo, prima della traduzione', 'Nella matrice mitocondriale', 'Nei perossisomi', 'Nei lisosomi secondari'],
      'L’oligosaccaride viene trasferito all’asparagina nel reticolo ruvido e poi modificato nel Golgi.'),
    S(5, 'A ogni ciclo, la pompa Na⁺/K⁺ ATPasi trasporta:',
      '3 Na⁺ fuori dalla cellula e 2 K⁺ dentro',
      ['2 Na⁺ fuori dalla cellula e 3 K⁺ dentro', '3 Na⁺ dentro la cellula e 2 K⁺ fuori',
       '2 Na⁺ dentro la cellula e 3 K⁺ fuori', '1 Na⁺ fuori dalla cellula e 1 K⁺ dentro'],
      'Per ogni ATP idrolizzato escono 3 Na⁺ ed entrano 2 K⁺: la pompa sposta quindi una carica positiva netta verso l’esterno.'),
    S(5, 'Un disaccoppiante rende la membrana mitocondriale interna permeabile ai protoni. Che cosa succede?',
      'La respirazione continua, ma si produce meno ATP',
      ['L’ATP sintasi accelera e produce più ATP', 'Il consumo di ossigeno si azzera subito',
       'Il gradiente protonico diventa più ripido', 'La glicolisi si sposta nella matrice'],
      'I protoni rientrano senza passare dall’ATP sintasi: il gradiente si disperde come calore, mentre la catena respiratoria continua a consumare ossigeno.'),
    S(5, 'Quale proteina motrice trasporta di norma le vescicole verso l’estremità più (+) dei microtubuli?',
      'La chinesina', ['La dineina', 'La miosina II', 'La tubulina', 'La cheratina'],
      'La maggior parte delle chinesine va verso l’estremità +, le dineine verso quella −. La miosina si muove sull’actina.'),
    S(5, 'Quale organulo contiene la catalasi, che degrada il perossido di idrogeno?',
      'Il perossisoma', ['Il nucleolo', 'Il ribosoma', 'Il centrosoma', 'L’apparato di Golgi'],
      'Nei perossisomi alcune ossidasi producono H₂O₂, che la catalasi trasforma in acqua e ossigeno.'),
    S(5, 'La particella di riconoscimento del segnale (SRP) serve a:',
      'Portare il ribosoma sul reticolo endoplasmatico',
      ['Trasportare gli mRNA maturi dal nucleo al citosol', 'Etichettare con ubiquitina le proteine da degradare',
       'Guidare le vescicole dal Golgi ai lisosomi', 'Importare le proteine nella matrice mitocondriale'],
      'La SRP lega la sequenza segnale che emerge dal ribosoma e lo porta al suo recettore sul reticolo, dove la traduzione riprende.'),
    T(5, 'L’organulo che modifica, smista e impacchetta le proteine provenienti dal reticolo endoplasmatico è l’apparato di ______.',
      ['Golgi'], 'Le proteine attraversano il Golgi dal lato cis a quello trans, da cui partono le vescicole.'),
    T(5, 'Al termine della glicolisi, da una molecola di glucosio si ottengono due molecole di ______.',
      ['piruvato', 'piruvati'], 'Il glucosio ha 6 atomi di carbonio e ogni piruvato ne ha 3. Il guadagno netto è di 2 ATP e 2 NADH.'),
    T(5, 'Le proteine canale che permettono il passaggio rapido dell’acqua attraverso la membrana si chiamano ______.',
      ['acquaporine', 'acquaporina', 'aquaporine', 'aquaporina'], 'Le acquaporine lasciano passare l’acqua secondo gradiente osmotico; abbondano, per esempio, nel rene.'),
    S(6, 'Perché gli ormoni steroidei agiscono di solito su recettori intracellulari?',
      'Sono lipofili e attraversano la membrana plasmatica',
      ['Sono troppo grandi per legarsi alla superficie cellulare', 'Sono proteine che entrano solo per endocitosi',
       'Sono ioni che passano attraverso canali specifici', 'Sono secondi messaggeri prodotti nel citosol'],
      'Gli steroidi derivano dal colesterolo: diffondono nella cellula e il complesso ormone-recettore regola la trascrizione.'),
    S(6, 'Nella via della fosfolipasi C, l’inositolo trifosfato (IP₃) provoca:',
      'Il rilascio di Ca²⁺ dal reticolo endoplasmatico',
      ['La sintesi di AMP ciclico dall’ATP', 'L’ingresso di glucosio nella cellula',
       'La fosforilazione diretta del DNA', 'La chiusura dei pori nucleari'],
      'L’IP₃ apre canali del Ca²⁺ sul reticolo; il diacilglicerolo, l’altro prodotto, resta nella membrana e con il Ca²⁺ attiva la protein-chinasi C.'),
    S(6, 'Una mutazione impedisce alla proteina Ras di idrolizzare il GTP. Che effetto ha?',
      'Ras resta attiva e stimola la proliferazione',
      ['Ras resta inattiva e blocca la proliferazione', 'Ras viene trasformata in un recettore di membrana',
       'Ras non riesce più a legare il GTP', 'Ras attiva direttamente le caspasi'],
      'Ras è accesa quando lega GTP e si spegne idrolizzandolo a GDP. Se non può farlo resta accesa: è un’alterazione frequente nei tumori.'),
    T(6, 'Quando una cellula risponde a un segnale che ha secreto essa stessa, si parla di segnalazione ______.',
      ['autocrina', 'autocrino'], 'Nella segnalazione autocrina bersaglio e sorgente coincidono; in quella paracrina il bersaglio è una cellula vicina.'),
    S(7, 'In quale fase avviene normalmente il crossing-over?',
      'Profase I della meiosi', ['Profase della mitosi', 'Metafase II della meiosi', 'Anafase della mitosi', 'Telofase II della meiosi'],
      'In profase I gli omologhi si appaiano e si scambiano segmenti: è una delle fonti della variabilità genetica.'),
    S(7, 'All’inizio dell’anafase mitotica la separasi:',
      'Taglia le coesine che uniscono i cromatidi fratelli',
      ['Duplica i centrosomi ai poli della cellula', 'Ricostruisce l’involucro attorno ai cromosomi',
       'Condensa la cromatina in cromosomi visibili', 'Appaia i cromosomi omologhi sulla piastra'],
      'Il complesso APC/C fa degradare la securina, liberando la separasi: tagliate le coesine, i cromatidi si separano.'),
    S(7, 'Nella via intrinseca dell’apoptosi, il citocromo c rilasciato dai mitocondri:',
      'Forma con Apaf-1 l’apoptosoma, che attiva le caspasi',
      ['Si lega al DNA e lo taglia direttamente in frammenti', 'Attiva i recettori di morte sulla superficie cellulare',
       'Riavvia la fosforilazione ossidativa nel citosol', 'Inibisce Apaf-1 e così blocca le caspasi effettrici'],
      'Nel citosol il citocromo c si lega ad Apaf-1: si assembla l’apoptosoma, che attiva la caspasi 9 e poi le caspasi effettrici.'),
    T(7, 'Una cellula germinale umana con 46 cromosomi completa la meiosi senza errori. Ogni gamete ha ______ cromosomi.',
      ['23', 'ventitré', 'ventitre'], 'Gli omologhi si separano nella prima divisione, i cromatidi nella seconda: ogni gamete è aploide, con 23 cromosomi.', 23),
]

CHIMICA = [
    S(1, 'Quanti elettroni possiede lo ione Ca²⁺ (Z = 20)?', '18', ['20', '22', '2', '40'],
      'L’atomo neutro ha 20 elettroni; perdendone 2 diventa Ca²⁺ e raggiunge la configurazione dell’argon.'),
    S(1, 'Qual è la geometria della molecola di ammoniaca, NH₃?', 'Piramidale trigonale',
      ['Trigonale planare', 'Tetraedrica regolare', 'Lineare', 'Quadrata planare'],
      'L’azoto ha tre legami e una coppia solitaria: le coppie si dispongono a tetraedro, ma gli atomi formano una piramide a base triangolare.'),
    S(1, 'Una reazione ha ΔH > 0 e ΔS > 0. Quando è spontanea?', 'Solo a temperature abbastanza alte',
      ['Solo a temperature abbastanza basse', 'A qualsiasi temperatura', 'Mai, perché è endotermica', 'Solo in presenza di un catalizzatore'],
      'ΔG = ΔH − TΔS: con ΔH e ΔS positivi, ΔG diventa negativo quando TΔS supera ΔH.'),
    T(1, 'Il nucleo di un atomo di carbonio-14 (Z = 6) contiene ______ neutroni.', ['8', 'otto'],
      'I neutroni sono A − Z = 14 − 6 = 8.', 8),
    T(1, 'In 36 g di acqua (massa molare 18 g/mol) ci sono ______ moli di H₂O.', ['2', 'due'],
      'n = m : M = 36 : 18 = 2 mol.', 2, 0.02),
    S(2, 'Si diluiscono 100 mL di una soluzione 2 M fino al volume finale di 500 mL. Qual è la nuova concentrazione?',
      '0,4 M', ['0,2 M', '0,33 M', '1 M', '10 M'],
      'Le moli non cambiano: 2 M · 100 mL = C · 500 mL, quindi C = 0,4 M. 0,33 M verrebbe aggiungendo 500 mL, non portando a 500 mL.'),
    S(2, 'Qual è la pressione osmotica di una soluzione 0,1 M di glucosio a 300 K? (R = 0,082 L·atm/(mol·K))',
      '2,46 atm', ['0,246 atm', '4,92 atm', '24,6 atm', '1,23 atm'],
      'π = cRT = 0,1 · 0,082 · 300 = 2,46 atm. Il glucosio non si dissocia, quindi il fattore di van ’t Hoff è 1.'),
    S(2, 'Che cosa succede a un globulo rosso immerso in una soluzione di NaCl allo 0,1% m/v?',
      'Si gonfia e può scoppiare, perché entra acqua', ['Si raggrinzisce, perché esce acqua', 'Resta uguale, perché la soluzione è isotonica',
      'Si raggrinzisce, perché escono ioni Na⁺', 'Si gonfia, perché entrano proteine plasmatiche'],
      'La soluzione isotonica è circa allo 0,9%: quella allo 0,1% è ipotonica e l’acqua entra per osmosi, fino all’emolisi.'),
    T(2, 'Per preparare 250 mL di una soluzione 0,4 M di NaOH (massa molare 40 g/mol) servono ______ grammi di NaOH.',
      ['4', 'quattro'], 'n = 0,4 mol/L · 0,25 L = 0,1 mol; m = 0,1 · 40 = 4 g.', 4, 0.04),
    T(2, 'L’osmolarità di una soluzione 0,1 M di CaCl₂, considerato completamente dissociato, è ______ osmol/L.',
      ['0,3'], 'CaCl₂ libera un Ca²⁺ e due Cl⁻, cioè tre particelle: 0,1 · 3 = 0,3 osmol/L.', 0.3, 0.003),
    S(3, 'Una reazione segue la legge v = k[A]²[B]. Se si raddoppia solo [A], la velocità:',
      'Quadruplica', ['Raddoppia', 'Triplica', 'Diventa otto volte maggiore', 'Resta invariata'],
      'La velocità dipende dal quadrato di [A]: 2² = 4. Diventerebbe otto volte maggiore raddoppiando anche [B].'),
    S(3, 'A temperatura costante si sottrae un prodotto da un sistema all’equilibrio. Che cosa succede?',
      'La reazione procede verso i prodotti e K non cambia', ['La reazione procede verso i reagenti e K non cambia',
      'La reazione procede verso i prodotti e K aumenta', 'La reazione procede verso i reagenti e K diminuisce', 'La composizione del sistema non cambia più'],
      'Il quoziente di reazione scende sotto K e il sistema riforma prodotto. K dipende solo dalla temperatura.'),
    T(3, 'Nella reazione N₂ + 3 H₂ → 2 NH₃, per far reagire completamente 2 moli di N₂ servono ______ moli di H₂.',
      ['6', 'sei'], 'Il rapporto fra N₂ e H₂ è 1 : 3, quindi servono 2 · 3 = 6 mol.', 6, 0.06),
    S(4, 'Qual è il pH di una soluzione 0,001 M di NaOH a 25 °C?', '11', ['3', '10', '12', '14'],
      'NaOH è una base forte: [OH⁻] = 10⁻³ M, pOH = 3 e pH = 14 − 3 = 11.'),
    S(4, 'Qual è il numero di ossidazione del manganese in KMnO₄?', '+7', ['+2', '+4', '+5', '+8'],
      'K vale +1 e i quattro ossigeni −8 in tutto: per arrivare a zero il manganese deve valere +7.'),
    S(4, 'Un tampone ha pKa = 7,2 e la base coniugata è 10 volte più concentrata dell’acido. Qual è il pH?',
      '8,2', ['6,2', '7,2', '7,3', '10,2'],
      'pH = pKa + log([A⁻]/[HA]) = 7,2 + log 10 = 8,2.'),
    T(4, 'A 25 °C una soluzione ha [H⁺] = 10⁻³ mol/L. Il suo pOH è ______.', ['11', 'undici'],
      'pH = 3 e pOH = 14 − 3 = 11.', 11, 0.05),
    T(4, 'Nella pila Daniell E°(Cu²⁺/Cu) = +0,34 V ed E°(Zn²⁺/Zn) = −0,76 V. La differenza di potenziale standard è ______ V.',
      ['1,1', '1,10'], 'ΔE° = E°(catodo) − E°(anodo) = 0,34 − (−0,76) = 1,10 V.', 1.1, 0.011),
    S(5, 'Nel propene, CH₃–CH=CH₂, quale ibridazione hanno i due carboni del doppio legame?', 'sp²',
      ['sp', 'sp³', 'sp³d', 'Uno sp e uno sp³'],
      'Un carbonio con un doppio legame e due legami semplici è sp². Il gruppo CH₃ è invece sp³.'),
    S(5, 'Quale carbocatione alchilico è più stabile?', 'Terziario', ['Secondario', 'Primario', 'Metilico', 'Sono tutti ugualmente stabili'],
      'I gruppi alchilici donano densità elettronica al carbonio positivo: più sono, più la carica è stabilizzata.'),
    S(5, 'Con quale tipo di reazione reagisce tipicamente il benzene?', 'Sostituzione elettrofila aromatica',
      ['Addizione elettrofila, come gli alcheni', 'Sostituzione nucleofila di tipo SN2', 'Eliminazione di tipo E2', 'Addizione nucleofila al carbonile'],
      'La sostituzione conserva l’aromaticità, che un’addizione distruggerebbe.'),
    S(6, 'Quale composto può esistere come coppia di isomeri cis e trans?', '2-butene',
      ['1-butene', 'Propene', '2-metilpropene', 'Etene'],
      'Ciascun carbonio del doppio legame deve portare due gruppi diversi: accade solo nel 2-butene, con H e CH₃ su entrambi.'),
    S(6, 'L’etanolo (CH₃CH₂OH) e l’etere dimetilico (CH₃OCH₃) sono fra loro:', 'Isomeri di gruppo funzionale',
      ['Enantiomeri', 'Isomeri cis-trans', 'Conformeri', 'Anomeri'],
      'Hanno la stessa formula bruta, C₂H₆O, ma uno è un alcol e l’altro un etere.'),
    S(6, 'Quale di questi composti ha il punto di ebollizione più alto?', 'Etanolo', ['Propano', 'Etere dimetilico', 'Etanale', 'Etano'],
      'Solo l’etanolo forma legami a idrogeno fra le proprie molecole, grazie al gruppo OH: bolle a 78 °C.'),
    S(6, 'L’ossidazione di un alcol secondario produce:', 'Un chetone', ['Un’aldeide', 'Un etere', 'Un estere', 'Un’ammina'],
      'Il carbonio che porta l’OH è legato ad altri due carboni: ossidandosi forma un C=O interno alla catena, cioè un chetone.'),
    T(6, 'L’idrolisi di un trigliceride in ambiente basico, che dà glicerolo e sali degli acidi grassi, si chiama ______.',
      ['saponificazione'], 'I sali degli acidi grassi sono i saponi, da cui il nome.'),
    S(7, 'Al punto isoelettrico un amminoacido:', 'Ha carica netta pari a zero',
      ['Ha solo cariche positive', 'Ha solo cariche negative', 'È privo di gruppi ionizzati', 'Ha sempre pH uguale a 7'],
      'Prevale lo zwitterione, con cariche positive e negative che si compensano. Il valore del punto isoelettrico cambia da un amminoacido all’altro.'),
    S(7, 'Perché gli acidi grassi insaturi cis fondono a temperature più basse dei saturi con lo stesso numero di carboni?',
      'Le pieghe della catena ostacolano l’impacchettamento', ['Le catene formano più legami a idrogeno tra loro',
      'La massa molare è molto maggiore', 'Il gruppo carbossilico è assente', 'I doppi legami rendono la catena più lineare'],
      'Il doppio legame cis piega la catena: le molecole si accostano peggio e le forze di van der Waals sono più deboli.'),
    S(7, 'Perché il saccarosio non è uno zucchero riducente?', 'Entrambi i carboni anomerici sono impegnati nel legame',
      ['È formato da due molecole di glucosio identiche', 'Non contiene gruppi ossidrilici liberi', 'È un polisaccaride insolubile in acqua', 'Contiene un legame peptidico al posto del glicosidico'],
      'Il legame unisce il C1 del glucosio e il C2 del fruttosio: nessuno dei due anelli può aprirsi e mostrare il gruppo carbonilico.'),
    T(7, 'Il legame covalente che si forma fra i gruppi –SH di due cisteine è detto ponte ______.',
      ['disolfuro'], 'L’ossidazione dei due –SH forma un legame S–S, che stabilizza la struttura terziaria o quaternaria.'),
    T(7, 'Il glicogeno è un polimero ramificato di ______.', ['glucosio', 'α-glucosio', 'd-glucosio', 'alfa-glucosio'],
      'Le unità di glucosio sono unite da legami α(1→4) nelle catene e α(1→6) nelle ramificazioni.'),
]

FISICA = [
    S(1, 'Come si esprime il pascal in unità fondamentali del SI?', 'kg·m⁻¹·s⁻²',
      ['kg·m·s⁻²', 'kg·m²·s⁻²', 'kg·m⁻²·s⁻¹', 'kg·m²·s⁻³'],
      'Pa = N/m² = (kg·m·s⁻²)/m² = kg·m⁻¹·s⁻². Le altre comprendono il newton, il joule e il watt.'),
    S(2, 'Un’auto a 72 km/h frena con decelerazione costante e si ferma in 4 s. Quanto spazio percorre?',
      '40 m', ['20 m', '80 m', '144 m', '288 m'],
      '72 km/h = 20 m/s. La velocità media in frenata è 10 m/s, quindi lo spazio è 10 · 4 = 40 m.'),
    S(2, 'Una cassa di 10 kg è spinta da una forza orizzontale di 50 N e l’attrito vale 20 N. Qual è l’accelerazione?',
      '3 m/s²', ['2 m/s²', '5 m/s²', '7 m/s²', '30 m/s²'],
      'La forza risultante è 50 − 20 = 30 N, quindi a = 30 : 10 = 3 m/s².'),
    S(2, 'La mano regge un peso di 20 N a 30 cm dal gomito, con l’avambraccio orizzontale. Il bicipite tira verticalmente a 5 cm dal gomito. Trascurando il peso dell’avambraccio, quanto vale la forza del muscolo?',
      '120 N', ['3,3 N', '20 N', '100 N', '600 N'],
      'I momenti rispetto al gomito si equilibrano: F · 5 = 20 · 30, quindi F = 120 N. È una leva svantaggiosa.'),
    S(2, 'Un carrello urta un carrello identico, fermo, e i due restano attaccati. Trascurando gli attriti, l’energia cinetica totale:',
      'Si dimezza', ['Resta uguale', 'Raddoppia', 'Si riduce a un quarto', 'Si annulla'],
      'La quantità di moto si conserva: la velocità comune è v/2. L’energia diventa ½ · 2m · (v/2)² = ¼mv², metà di quella iniziale.'),
    T(2, 'Un corpo di 2 kg viene sollevato di 5 m (g = 9,8 m/s²). La sua energia potenziale gravitazionale aumenta di ______ J.',
      ['98', 'novantotto'], 'ΔU = mgh = 2 · 9,8 · 5 = 98 J.', 98, 2.1),
    T(2, 'Una macchina compie un lavoro di 600 J in 30 s. La sua potenza media è di ______ W.',
      ['20', 'venti'], 'P = L : t = 600 : 30 = 20 W.', 20, 0.21),
    T(2, 'Una molla con costante elastica 200 N/m viene allungata di 0,1 m. La forza elastica ha modulo ______ N.',
      ['20', 'venti'], 'F = kx = 200 · 0,1 = 20 N.', 20, 0.21),
    S(3, 'In un vaso, a parità di differenza di pressione, lunghezza e viscosità, il raggio si dimezza. Per la legge di Poiseuille la portata:',
      'Diventa 1/16', ['Diventa 1/2', 'Diventa 1/4', 'Diventa 1/8', 'Resta uguale'],
      'La portata è proporzionale alla quarta potenza del raggio: (1/2)⁴ = 1/16.'),
    S(3, 'Un fluido ideale scorre in un condotto orizzontale che a un certo punto si allarga. Nel tratto più largo:',
      'La velocità diminuisce e la pressione aumenta', ['La velocità aumenta e la pressione diminuisce', 'La velocità e la pressione aumentano',
      'La velocità e la pressione diminuiscono', 'La velocità diminuisce e la pressione resta uguale'],
      'Per la continuità la velocità scende; per Bernoulli, a quota costante, se la velocità scende la pressione sale.'),
    S(3, 'Un corpo di densità 800 kg/m³ galleggia in acqua (1000 kg/m³). Quale parte del suo volume è immersa?',
      '80%', ['20%', '50%', '100%', '125%'],
      'All’equilibrio il peso è uguale alla spinta: la frazione immersa è il rapporto fra le densità, 800 : 1000 = 0,8.'),
    S(3, 'Due bolle d’aria sferiche nello stesso liquido hanno uguale tensione superficiale, ma raggi diversi. Per la legge di Laplace la sovrappressione interna è:',
      'Maggiore nella bolla più piccola', ['Maggiore nella bolla più grande', 'Uguale nelle due bolle', 'Nulla in entrambe le bolle', 'Proporzionale al quadrato del raggio'],
      'Per una bolla in un liquido Δp = 2γ/r: a raggio minore corrisponde sovrappressione maggiore. Per questo il surfattante aiuta gli alveoli piccoli a non collassare.'),
    T(3, 'In un torchio idraulico si applicano 100 N su un pistone di 2 cm². Sul pistone di 50 cm² si ottiene una forza di ______ N.',
      ['2500', 'duemilacinquecento'], 'Per Pascal la pressione è la stessa: F = 100 · 50 : 2 = 2500 N.', 2500, 25.3),
    T(3, 'Un liquido scorre a 0,3 m/s in un condotto di 4 cm², che si divide in rami con sezione totale di 12 cm². Nei rami la velocità media è ______ m/s.',
      ['0,1'], 'La portata si conserva: 4 · 0,3 = 12 · v, quindi v = 0,1 m/s.', 0.1, 0.00101),
    S(4, 'Un suono di 500 Hz si propaga in aria a 340 m/s. Qual è la sua lunghezza d’onda?',
      '0,68 m', ['1,47 m', '6,8 m', '0,17 m', '170 m'], 'λ = v : f = 340 : 500 = 0,68 m.'),
    S(4, 'Se l’intensità di un suono diventa 100 volte maggiore, il livello sonoro aumenta di:',
      '20 dB', ['2 dB', '10 dB', '50 dB', '100 dB'], 'ΔL = 10 · log(100) = 20 dB: ogni fattore 10 vale 10 dB.'),
    S(5, 'Un gas perfetto in un recipiente rigido e chiuso passa da 300 K a 600 K. La pressione:',
      'Raddoppia', ['Si dimezza', 'Resta uguale', 'Quadruplica', 'Aumenta del 50%'],
      'A volume costante p è proporzionale alla temperatura assoluta.'),
    S(5, 'Un gas si espande alla pressione costante di 2 · 10⁵ Pa, da 1 L a 3 L. Quanto lavoro compie?',
      '400 J', ['4 J', '200 J', '600 J', '400 000 J'],
      'L = pΔV = 2 · 10⁵ Pa · 2 · 10⁻³ m³ = 400 J. I litri vanno trasformati in metri cubi.'),
    S(5, 'Perché l’evaporazione del sudore raffredda il corpo?', 'L’acqua, evaporando, assorbe calore dalla pelle',
      ['L’acqua, evaporando, cede calore alla pelle', 'Il sudore è sempre più freddo dell’aria', 'Il vapore acqueo riflette la radiazione solare', 'L’evaporazione aumenta il calore specifico della pelle'],
      'Il passaggio da liquido a vapore richiede calore latente, sottratto alla pelle. Con aria molto umida funziona meno.'),
    T(5, 'Per scaldare 0,5 kg di acqua da 20 °C a 30 °C (c = 4186 J/(kg·K)) servono ______ J.',
      ['20930', 'ventimilanovecentotrenta'], 'Q = mcΔT = 0,5 · 4186 · 10 = 20930 J.', 20930, 212),
    T(5, 'Un gas assorbe 500 J di calore e compie 200 J di lavoro. La sua energia interna aumenta di ______ J.',
      ['300', 'trecento'], 'ΔU = Q − L = 500 − 200 = 300 J.', 300, 3.03),
    S(6, 'Se si raddoppia la distanza fra due cariche puntiformi, la forza elettrica fra loro:',
      'Diventa un quarto', ['Diventa la metà', 'Raddoppia', 'Diventa un ottavo', 'Resta uguale'],
      'La forza di Coulomb è inversamente proporzionale al quadrato della distanza.'),
    S(6, 'Due condensatori da 6 µF sono collegati in serie. Qual è la capacità equivalente?',
      '3 µF', ['6 µF', '12 µF', '36 µF', '1/3 µF'],
      'In serie si sommano gli inversi: 1/C = 1/6 + 1/6 = 1/3, quindi C = 3 µF. È il contrario di quello che accade con le resistenze.'),
    S(6, 'Una resistenza di 10 Ω è sottoposta a una tensione di 20 V. Quanta potenza dissipa?',
      '40 W', ['2 W', '20 W', '200 W', '4000 W'], 'P = V²/R = 400 : 10 = 40 W.'),
    S(6, 'In una spira chiusa e ferma si genera corrente indotta quando:',
      'Il flusso magnetico che la attraversa varia nel tempo', ['Il campo magnetico che la attraversa è intenso ma costante', 'La spira è fatta di un materiale isolante',
      'Il flusso magnetico che la attraversa è sempre nullo', 'Il campo magnetico è parallelo al piano e costante'],
      'Per la legge di Faraday-Neumann conta la variazione del flusso, non il suo valore. Il verso è dato dalla legge di Lenz.'),
    T(6, 'Due resistenze di 4 Ω e 8 Ω sono in serie, collegate a un generatore ideale da 24 V. La corrente è di ______ A.',
      ['2', 'due'], 'R = 4 + 8 = 12 Ω; I = 24 : 12 = 2 A.', 2, 0.021),
    T(6, 'Una carica di 2 µC si trova in un campo elettrico di 5000 N/C. La forza che subisce ha modulo ______ N.',
      ['0,01'], 'F = qE = 2 · 10⁻⁶ · 5000 = 0,01 N.', 0.01, 0.000101),
    S(7, 'Il tecnezio-99m ha un tempo di dimezzamento di circa 6 ore. Quale frazione dei nuclei iniziali resta dopo 24 ore?',
      '1/16', ['1/4', '1/8', '1/24', 'Nessuna'], 'In 24 ore passano 4 dimezzamenti: (1/2)⁴ = 1/16, cioè circa il 6%.'),
    S(7, 'In un decadimento β⁻, il nucleo:',
      'Aumenta Z di 1 e mantiene A', ['Diminuisce Z di 1 e mantiene A', 'Diminuisce Z di 2 e A di 4', 'Aumenta sia Z sia A di 1', 'Mantiene sia Z sia A'],
      'Un neutrone si trasforma in protone, con emissione di un elettrone e di un antineutrino. Z − 2 e A − 4 è invece il decadimento α.'),
    S(7, 'Una lente convergente ha distanza focale di 0,5 m. Qual è il suo potere diottrico?',
      '+2 diottrie', ['+0,5 diottrie', '−2 diottrie', '+5 diottrie', '−0,5 diottrie'],
      'D = 1 : f, con f in metri: 1 : 0,5 = +2 diottrie. Le lenti divergenti hanno valore negativo.'),
    T(7, 'Una soluzione lascia passare l’1% della luce incidente. La sua assorbanza è ______.',
      ['2', 'due'], 'A = −log(T) = −log(0,01) = 2.', 2, 0.021),
]


def costruisci(materia, domande, numero=2):
    base = json.loads((DATI / f'{materia}.json').read_text(encoding='utf-8'))
    attese = [(d['unita'], d['tipo']) for d in base['domande']]
    assert sorted(attese) == sorted((d['unita'], d['tipo']) for d in domande), f'{materia}: unità non bilanciate'
    rng = random.Random(f'{materia}-{numero}')
    # le posizioni della risposta giusta girano tutte lo stesso numero di volte
    posti = [k % 5 for k in range(21)]
    rng.shuffle(posti)
    fuori = []
    for k, d in enumerate(domande, 1):
        nuovo = {'id': f"{base['sigla'].lower()}{numero}-{k:02d}", 'unita': d['unita'], 'tipo': d['tipo'], 'domanda': d['domanda']}
        if d['tipo'] == 'scelta':
            assert len(d['sbagliate']) == 4 and len({d['giusta'], *d['sbagliate']}) == 5
            opzioni = list(d['sbagliate'])
            rng.shuffle(opzioni)
            posto = posti.pop()
            opzioni.insert(posto, d['giusta'])
            nuovo.update(opzioni=opzioni, risposta=posto)
        else:
            nuovo.update({c: d[c] for c in ('risposte', 'valore', 'tolleranza') if c in d})
        nuovo['spiegazione'] = d['spiegazione']
        fuori.append(nuovo)
    prova = {**base, 'id': f'{materia}-{numero}', 'prova': numero, 'domande': fuori}
    (DATI / f'{materia}-{numero}.json').write_text(json.dumps(prova, ensure_ascii=False, separators=(',', ':')), encoding='utf-8')
    return prova


if __name__ == '__main__':
    for nome, domande in (('biologia', BIOLOGIA), ('chimica', CHIMICA), ('fisica', FISICA)):
        p = costruisci(nome, domande)
        print(nome, len(p['domande']))
