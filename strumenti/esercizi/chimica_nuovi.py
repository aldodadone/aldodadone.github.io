"""Problemi di tipo nuovo e domande di ragionamento per gli undici argomenti di chimica.

Ogni funzione f descrive un tipo di problema e si prova su più dati: restituisce
domanda, risposta, unità, errori tipici, idea e passaggi con i numeri veri.
"""

import math

from comune import numero_it as n
from nuovi_comune import strumenti


def pot(e):
    return '10' + str(e).translate(str.maketrans('-0123456789', '⁻⁰¹²³⁴⁵⁶⁷⁸⁹'))


def aggiungi(b):
    serie, quiz = strumenti(b)

    # ================================================================ materia
    A = 'materia'

    def f(m, sab, sale):
        r = sale / m * 100
        return (f'Una miscela di sabbia e sale pesa {m} g. Dopo averla sciolta in acqua, filtrata e asciugata, sul filtro restano {sab} g. Qual è la percentuale di sale?', r, '%',
                [sab / m * 100, sale / sab * 100, sale], f'Sul filtro resta la sabbia: il sale è {m} − {sab} = {sale} g, cioè {n(r)}%.', [f'{m} − {sab} = {sale} g di sale.', f'{sale} : {m} · 100 = {n(r)}%.'])
    serie(A, [(m, s, m - s) for m, s in [(50, 30), (80, 60), (200, 150), (40, 26), (120, 90), (250, 200), (60, 21)]], f)

    def f(d1, v1, d2, v2):
        r = (d1 * v1 + d2 * v2) / (v1 + v2)
        return (f'Si mescolano {v1} mL di un liquido (densità {n(d1)} g/mL) e {v2} mL di un altro (densità {n(d2)} g/mL). Se i volumi si sommano, qual è la densità della miscela?', r, 'g/mL',
                [(d1 + d2) / 2 if v1 != v2 else r * 1.5, d1 + d2, abs(d1 - d2)], f'Si divide la massa totale, {n(d1 * v1 + d2 * v2)} g, per il volume totale, {v1 + v2} mL.',
                [f'Masse: {n(d1 * v1)} g e {n(d2 * v2)} g.', f'{n(d1 * v1 + d2 * v2)} : {v1 + v2} = {n(r)}.'])
    serie(A, [(0.8, 100, 1, 300), (1.2, 50, 1, 150), (0.8, 200, 1, 200), (1.5, 100, 1, 400), (0.7, 100, 0.9, 100), (1.1, 300, 1, 200), (0.9, 40, 1.4, 10)], f)

    def f(A_, B_, m):
        r = m * A_ / (A_ + B_)
        return (f'In un composto gli elementi X e Y stanno sempre nel rapporto in massa {A_} : {B_}. Quanti grammi di X ci sono in {m} g di composto?', r, 'g',
                [m * B_ / (A_ + B_), m * A_ / B_, m / A_], f'Ogni {A_ + B_} g di composto ne contengono {A_} di X.', [f'{A_} + {B_} = {A_ + B_} parti.', f'{m} · {A_} : {A_ + B_} = {n(r)} g.'])
    serie(A, [(3, 8, 44), (1, 8, 45), (3, 2, 50), (7, 4, 88), (1, 1, 32), (2, 3, 80), (4, 1, 60), (23, 16, 78)], f)

    quiz(A, [
        ('Una sostanza fonde fra 52 °C e 61 °C invece che a una temperatura precisa. Probabilmente è:', 'Una miscela', ['Un elemento', 'Un composto puro', 'Una sostanza che sublima', 'Un metallo puro'],
         'Una sostanza pura fonde a una temperatura fissa. Un intervallo largo segnala più componenti.'),
        ('Mentre un liquido puro bolle, il calore fornito:', 'Separa le molecole e la temperatura resta costante', ['Aumenta la velocità delle molecole e la temperatura sale', 'Rompe i legami dentro le molecole del liquido', 'Si disperde e la temperatura scende lentamente', 'Aumenta la massa del vapore che si forma'],
         'Finché c’è liquido l’energia serve a vincere le attrazioni fra molecole, non a farle muovere più in fretta.'),
        ('Carbonio e ossigeno formano CO e CO₂. Per la stessa massa di carbonio, le masse di ossigeno stanno come:', '1 : 2, secondo la legge delle proporzioni multiple', ['1 : 1, secondo la legge di conservazione della massa', '3 : 8, secondo la legge delle proporzioni definite', '1 : 2, secondo la legge di Avogadro', '12 : 16, secondo la legge delle proporzioni multiple'],
         'In CO₂ ci sono il doppio degli atomi di ossigeno per ogni carbonio: rapporti fra numeri interi piccoli.'),
        ('Un chiodo di ferro arrugginito pesa più di prima perché:', 'Al ferro si è unito ossigeno dell’aria', ['Il ferro si è dilatato con l’umidità', 'La ruggine è ferro più denso', 'Si sono creati nuovi atomi di ferro', 'La massa non si conserva all’aperto'],
         'La massa totale si conserva: quella in più è l’ossigeno, che prima era nell’aria.'),
        ('Per separare due liquidi che si mescolano, con temperature di ebollizione di 65 °C e 100 °C, conviene:', 'La distillazione', ['La filtrazione', 'La decantazione', 'La centrifugazione', 'La setacciatura'],
         'Scaldando, evapora prima quello che bolle a 65 °C. Gli altri metodi non separano una soluzione.'),
        ('Quale trasformazione è chimica?', 'La cottura di un uovo', ['La fusione del burro', 'La condensa su un vetro', 'Lo zucchero che si scioglie nel tè', 'L’alcol che evapora dalla pelle'],
         'Cuocendo, le proteine cambiano struttura in modo che non torna indietro. Negli altri casi le molecole restano le stesse.'),
        ('Nella cromatografia su carta una macchia sale più in alto se la sostanza:', 'È più affine al solvente che alla carta', ['È più affine alla carta che al solvente', 'Ha un colore più intenso delle altre', 'È presente in quantità maggiore', 'È insolubile nel solvente usato'],
         'Il solvente trascina con sé le sostanze che ci stanno meglio; quelle trattenute dalla carta restano in basso.'),
        ('Il ghiaccio galleggia sull’acqua perché, solidificando, l’acqua:', 'Occupa più volume a parità di massa', ['Perde una parte della sua massa', 'Occupa meno volume a parità di massa', 'Libera l’aria che conteneva', 'Rompe tutti i legami a idrogeno'],
         'Nel ghiaccio i legami a idrogeno tengono le molecole in una rete larga e piena di vuoti.'),
    ])

    # ================================================================== atomo
    A = 'atomo'

    def f(m1, m2, media):
        r = (m2 - media) / (m2 - m1) * 100
        return (f'Un elemento ha due isotopi, di massa {m1} u e {m2} u, e massa atomica media {n(media)} u. Qual è la percentuale dell’isotopo più leggero?', r, '%',
                [100 - r, media / m2 * 100, 50 if abs(r - 50) > 1 else 40], f'La media sta fra le due masse e si avvicina a quella più abbondante: ({m2} − {n(media)}) : ({m2} − {m1}) = {n(r / 100)}.',
                [f'{m1}x + {m2}(1 − x) = {n(media)}.', f'x = {n(m2 - media)} : {m2 - m1} = {n(r / 100)}, cioè {n(r)}%.'])
    serie(A, [(10, 11, 10.8), (35, 37, 35.5), (63, 65, 63.6), (69, 71, 69.8), (6, 7, 6.9), (24, 26, 24.4), (107, 109, 107.9)], f)

    def f(t, nome, em):
        k = round(t / em)
        r = 100 / 2 ** k
        return (f'{"Lo" if nome[0] == "i" else "Il"} {nome} ha un tempo di dimezzamento di {n(em)} giorni. Quale percentuale resta dopo {n(t)} giorni?', r, '%',
                [100 - r, 100 / k if k > 1 else 25, r / 2], f'Passano {n(k)} dimezzamenti: ogni volta resta la metà.', [f'{n(t)} : {n(em)} = {n(k)}.', f'100 : 2{pot(int(k))[2:] if k > 1 else ""} = {n(r)}%.'])
    serie(A, [(24, 'iodio-131', 8), (16, 'iodio-131', 8), (40, 'iodio-131', 8), (28.6, 'fosforo-32', 14.3), (32, 'iodio-131', 8), (42.9, 'fosforo-32', 14.3), (57.2, 'fosforo-32', 14.3)], f)

    def f(nn):
        r = 2 * nn * nn
        return (f'Quanti elettroni può contenere al massimo il livello con numero quantico principale n = {nn}?', r, '', [nn * nn, 2 * nn, 8 if r != 8 else 10], f'Un livello ha n² orbitali e ognuno ospita 2 elettroni: 2 · {nn}² = {r}.', [f'Orbitali: {nn}² = {nn * nn}.', f'2 · {nn * nn} = {r}.'])
    serie(A, [(3,), (2,), (4,), (1,), (5,)], f)

    def f(n1, n2):
        r = 13.6 * (1 / n1 ** 2 - 1 / n2 ** 2)
        return (f'Nell’atomo di idrogeno il livello n ha energia −13,6/n² eV. Quanta energia ha il fotone emesso passando da n = {n2} a n = {n1}?', r, 'eV', [13.6 / n1 ** 2, 13.6 / n2 ** 2, 13.6 * (1 / n1 - 1 / n2)],
                f'Il fotone porta via la differenza fra i due livelli: {n(13.6 / n1 ** 2)} − {n(13.6 / n2 ** 2)} = {n(r)} eV.', [f'E{n2} = −{n(13.6 / n2 ** 2)} eV.', f'E{n1} = −{n(13.6 / n1 ** 2)} eV.', f'La differenza è {n(r)} eV.'])
    serie(A, [(1, 2), (2, 4), (1, 4), (1, 5), (2, 5), (2, 8)], f)

    quiz(A, [
        ('Quale specie ha il raggio più grande?', 'Cl⁻', ['Cl', 'Na⁺', 'K⁺', 'Mg²⁺'], 'Cl⁻ ha tre livelli occupati e un elettrone in più di Cl, che si respinge con gli altri. K⁺ ha gli stessi elettroni di Cl⁻ ma più protoni; Na⁺ e Mg²⁺ hanno solo due livelli.'),
        ('Le energie di ionizzazione successive di un elemento sono 578, 1817, 2745 e 11 577 kJ/mol. L’elemento è nel gruppo:', '13, con tre elettroni di valenza', ['14, con quattro elettroni di valenza', '1, con un elettrone di valenza', '2, con due elettroni di valenza', '15, con cinque elettroni di valenza'],
         'Il salto fra la terza e la quarta dice che il quarto elettrone sta in un livello interno. È l’alluminio.'),
        ('Lungo un periodo, da sinistra a destra, il raggio atomico diminuisce perché:', 'Aumenta la carica del nucleo a parità di livelli occupati', ['Diminuisce il numero degli elettroni negli atomi', 'Aumentano i livelli occupati dagli elettroni', 'Diminuisce la carica del nucleo a parità di livelli', 'Aumenta il numero di neutroni nel nucleo'],
         'Gli elettroni si aggiungono allo stesso livello mentre più protoni li attirano verso il nucleo.'),
        ('Nell’esperimento di Rutherford poche particelle alfa tornavano indietro. Se ne concluse che:', 'La carica positiva è concentrata in un nucleo piccolissimo', ['La carica positiva è distribuita in tutto l’atomo', 'Gli elettroni sono molto più pesanti di quanto si pensasse', 'Gli atomi d’oro sono completamente vuoti', 'Le particelle alfa hanno carica negativa'],
         'Quasi tutte passavano, quindi l’atomo è quasi vuoto. Solo un centro piccolo e pesante può respingerne qualcuna.'),
        ('Due atomi hanno numeri atomici 6 e 6, e numeri di massa 12 e 14. In una reazione chimica si comportano:', 'Allo stesso modo, perché hanno gli stessi elettroni', ['In modo diverso, perché hanno neutroni diversi', 'In modo diverso, perché hanno masse diverse', 'Allo stesso modo, perché hanno la stessa massa', 'In modo diverso, perché hanno protoni diversi'],
         'La chimica dipende dagli elettroni di valenza. Per questo il carbonio-14 entra negli organismi come il carbonio-12.'),
        ('Quale configurazione elettronica non è possibile per un atomo nello stato fondamentale?', '1s² 2s¹ 2p³', ['1s² 2s² 2p³', '1s² 2s² 2p⁶ 3s¹', '1s² 2s¹', '1s² 2s² 2p⁶'],
         'Prima di mettere elettroni nel 2p si riempie il 2s: quella scritta descrive uno stato eccitato.'),
        ('Nell’azoto i tre elettroni 2p stanno in tre orbitali diversi. Lo dice:', 'La regola di Hund', ['Il principio di esclusione di Pauli', 'Il principio di indeterminazione di Heisenberg', 'La regola dell’ottetto', 'La legge di Lavoisier'],
         'Gli elettroni occupano prima orbitali diversi della stessa energia, con spin paralleli. Pauli dice invece che nello stesso orbitale ne stanno due con spin opposti.'),
        ('Un nucleo emette una particella beta (β⁻). Il numero atomico:', 'Aumenta di 1 e il numero di massa resta uguale', ['Diminuisce di 1 e il numero di massa resta uguale', 'Resta uguale e il numero di massa diminuisce di 1', 'Diminuisce di 2 e il numero di massa diminuisce di 4', 'Aumenta di 1 e il numero di massa aumenta di 1'],
         'Un neutrone diventa protone ed emette un elettrone: così il carbonio-14 diventa azoto-14.'),
    ])

    # ================================================================= legami
    A = 'legami'

    def f(nome, sigma, pi):
        return (f'Quanti legami σ ci sono in una molecola di {nome}?', sigma, '', [sigma + pi, pi, sigma - 1, sigma + 1], f'Ogni legame, anche doppio o triplo, contiene un solo σ: qui i σ sono {sigma} e i π {pi}.',
                ['Legame semplice: 1 σ. Doppio: 1 σ e 1 π. Triplo: 1 σ e 2 π.', f'In tutto {sigma} legami σ.'])
    serie(A, [('etilene C₂H₄', 5, 1), ('acetilene C₂H₂', 3, 2), ('benzene C₆H₆', 12, 3), ('formaldeide H₂CO', 3, 1), ('anidride carbonica CO₂', 2, 2), ('acido acetico CH₃COOH', 7, 1), ('propene C₃H₆', 8, 1), ('acetone CH₃COCH₃', 9, 1), ('acido cianidrico HCN', 2, 2)], f)

    def f(nome, ang, geo, coppie):
        return (f'Quanto misura, circa, l’angolo di legame nella molecola {nome}?', ang, '°', [x for x in (109.5, 107, 104.5, 120, 180, 90) if x != ang][:4], f'{coppie}: la forma è {geo} e l’angolo è {n(ang)}°.',
                ['Si contano le zone di elettroni attorno all’atomo centrale.', f'{coppie}: {n(ang)}°.'])
    serie(A, [('BF₃', 120, 'trigonale piana', 'Tre legami e nessuna coppia libera sul boro'), ('H₂O', 104.5, 'piegata', 'Due legami e due coppie libere, che occupano più spazio'), ('CO₂', 180, 'lineare', 'Due zone di elettroni'), ('CH₄', 109.5, 'tetraedrica', 'Quattro legami uguali'), ('NH₃', 107, 'a piramide', 'Tre legami e una coppia libera'), ('SF₆', 90, 'ottaedrica', 'Sei legami uguali, fra legami vicini')], f)

    quiz(A, [
        ('L’acqua bolle a 100 °C e H₂S a −60 °C, anche se H₂S ha più massa. Il motivo è che:', 'Fra le molecole d’acqua ci sono legami a idrogeno', ['I legami O−H dentro la molecola sono più deboli', 'L’acqua ha una massa molare più grande', 'Le molecole di H₂S sono apolari e lineari', 'Nell’acqua ci sono legami ionici fra le molecole'],
         'Per far bollire una sostanza si separano le molecole fra loro, non gli atomi dentro la molecola.'),
        ('CO₂ ha legami polari ma la molecola è apolare perché:', 'È lineare e i due dipoli si annullano', ['L’ossigeno e il carbonio hanno la stessa elettronegatività', 'È piegata e i due dipoli si sommano', 'Non ha coppie di elettroni libere sull’ossigeno', 'I legami doppi non possono essere polari'],
         'I due dipoli sono uguali e puntano in versi opposti. Nell’acqua, piegata, invece si sommano.'),
        ('Il cloruro di sodio solido non conduce corrente, ma fuso sì, perché fondendo:', 'Gli ioni diventano liberi di muoversi', ['Si formano elettroni liberi come nei metalli', 'Gli ioni si trasformano in atomi neutri', 'Il sale reagisce con l’ossigeno dell’aria', 'I legami da ionici diventano covalenti'],
         'Nel solido gli ioni ci sono già ma sono bloccati nel reticolo.'),
        ('Diamante e grafite sono fatti di solo carbonio ma la grafite è morbida e conduce, perché:', 'Ha strati che scorrono ed elettroni delocalizzati', ['Contiene piccole quantità di atomi metallici', 'I suoi atomi formano quattro legami forti ciascuno', 'I suoi atomi sono isotopi diversi del carbonio', 'Ha ioni liberi di muoversi fra uno strato e l’altro'],
         'Ogni carbonio lega tre vicini nello strato; il quarto elettrone è in comune e fra gli strati le forze sono deboli.'),
        ('Un gancio di metallo si può piegare senza rompersi perché:', 'Gli elettroni in comune tengono insieme gli ioni anche quando gli strati scorrono', ['I legami fra gli atomi sono molto deboli e si rompono facilmente', 'Gli ioni di carica opposta si riavvicinano dopo lo scorrimento', 'Le molecole di metallo sono lunghe e flessibili come fili', 'Gli elettroni sono fissi fra due atomi e fanno da molla'],
         'In un cristallo ionico, invece, lo scorrimento avvicina cariche uguali e il cristallo si spezza.'),
        ('Quale molecola può formare legami a idrogeno con altre uguali a sé?', 'CH₃OH', ['CH₄', 'H₂', 'CH₃F', 'CO₂'], 'Serve un idrogeno legato a N, O o F: nel fluorometano gli idrogeni sono legati al carbonio.'),
        ('Fra N₂, O₂ e F₂, il legame più corto e più forte è in:', 'N₂, che ha un legame triplo', ['O₂, che ha un legame doppio', 'F₂, che ha un legame semplice', 'F₂, perché il fluoro è più elettronegativo', 'O₂, perché l’ossigeno è più reattivo'],
         'Più coppie condivise avvicinano di più i nuclei. Per questo l’azoto dell’aria reagisce così poco.'),
        ('Lo iodio si scioglie bene nell’esano e poco nell’acqua perché:', 'Iodio ed esano sono tutti e due apolari', ['Iodio ed esano sono tutti e due polari', 'L’esano reagisce con lo iodio e lo trasforma', 'L’acqua è troppo densa per contenere iodio', 'Lo iodio forma ioni nell’esano e non in acqua'],
         'Una sostanza si scioglie bene in un solvente con forze simili alle sue.'),
        ('Nello ione ammonio NH₄⁺ il quarto legame N−H si forma:', 'Con una coppia di elettroni messa tutta dall’azoto', ['Con una coppia di elettroni messa tutta dall’idrogeno', 'Con il passaggio di un elettrone dall’azoto all’idrogeno', 'Con l’attrazione debole di un legame a idrogeno', 'Con un elettrone dell’azoto e uno dell’idrogeno'],
         'H⁺ non ha elettroni: usa la coppia libera dell’azoto. Una volta formati, i quattro legami sono uguali.'),
    ])

    # =================================================================== moli
    A = 'moli'

    def f(ma, Ma, a, mb, Mb, b_, Mp, p, nomi):
        na, nb = ma / Ma, mb / Mb
        lim = min(na / a, nb / b_)
        r = lim * p * Mp
        X, Y, P, eq = nomi
        chi = X if na / a < nb / b_ else Y
        return (f'Nella reazione {eq} si mescolano {n(ma)} g di {X} ({n(Ma)} g/mol) e {n(mb)} g di {Y} ({n(Mb)} g/mol). Quanti grammi di {P} ({n(Mp)} g/mol) si formano al massimo?', r, 'g',
                [max(na / a, nb / b_) * p * Mp, ma + mb, r / p if p > 1 else r / 2], f'Il primo a finire è {chi}: decide lui quanto prodotto si forma.',
                [f'Moli: {n(na)} di {X} e {n(nb)} di {Y}.', f'Limitante: {chi}.', f'{n(lim * p)} mol · {n(Mp)} = {n(r)} g.'])
    h2o = ('H₂', 'O₂', 'H₂O', '2 H₂ + O₂ → 2 H₂O')
    nh3 = ('N₂', 'H₂', 'NH₃', 'N₂ + 3 H₂ → 2 NH₃')
    mgo = ('Mg', 'O₂', 'MgO', '2 Mg + O₂ → 2 MgO')
    fes = ('Fe', 'S', 'FeS', 'Fe + S → FeS')
    serie(A, [(4, 2, 2, 16, 32, 1, 18, 2, h2o), (28, 28, 1, 3, 2, 3, 17, 2, nh3), (24, 24, 2, 32, 32, 1, 40, 2, mgo), (28, 56, 1, 32, 32, 1, 88, 1, fes), (2, 2, 2, 32, 32, 1, 18, 2, h2o), (14, 28, 1, 12, 2, 3, 17, 2, nh3), (48, 24, 2, 16, 32, 1, 40, 2, mgo), (112, 56, 1, 32, 32, 1, 88, 1, fes)], f)

    def f(m, purezza, M, Mp, a, bb):
        r = m * purezza / 100 / M * Mp
        return (f'Un calcare contiene il {purezza}% di {a} ({M} g/mol). Scaldandone {m} g, quanti grammi di {bb} ({Mp} g/mol) si liberano? ({a} → CaO + CO₂)', r, 'g',
                [m / M * Mp, m * purezza / 100, r / 2], f'Reagisce solo la parte pura, {n(m * purezza / 100)} g, e ogni mole ne libera una di {bb}.', [f'{m} · {n(purezza / 100)} = {n(m * purezza / 100)} g puri.', f'{n(m * purezza / 100)} : {M} = {n(m * purezza / 100 / M)} mol.', f'{n(m * purezza / 100 / M)} · {Mp} = {n(r)} g.'])
    serie(A, [(200, 80, 100, 44, 'CaCO₃', 'CO₂'), (50, 90, 100, 44, 'CaCO₃', 'CO₂'), (500, 75, 100, 44, 'CaCO₃', 'CO₂'), (125, 80, 100, 44, 'CaCO₃', 'CO₂'), (1000, 95, 100, 44, 'CaCO₃', 'CO₂'), (250, 60, 100, 44, 'CaCO₃', 'CO₂')], f)

    def f(M, Mu, formula):
        r = M / Mu
        return (f'Un composto ha formula minima {formula} ({Mu} g/mol) e massa molare {M} g/mol. Per quale numero vanno moltiplicati gli indici per avere la formula molecolare?', r, '', [r + 1, r - 1, r * 2], f'{M} : {Mu} = {n(r)}: la molecola contiene {n(r)} volte la formula minima.', ['La massa molare è un multiplo di quella della formula minima.', f'{M} : {Mu} = {n(r)}.'])
    serie(A, [(180, 30, 'CH₂O'), (78, 13, 'CH'), (56, 14, 'CH₂'), (30, 15, 'CH₃'), (92, 46, 'NO₂'), (90, 30, 'CH₂O'), (84, 14, 'CH₂'), (34, 17, 'HO')], f)

    def f(ml, M):
        r = ml * 1.0 / 18
        return (f'Quante moli d’acqua ci sono in un bicchiere da {ml} mL (densità 1 g/mL, massa molare {M} g/mol)?', r, 'mol', [ml * 18, ml / 22.4, ml / 1000], f'{ml} mL pesano {ml} g: {ml} : 18 = {n(r)} mol.', [f'Massa: {ml} g.', f'{ml} : 18 = {n(r)}.'])
    serie(A, [(180, 18), (90, 18), (360, 18), (270, 18), (450, 18), (225, 18)], f)

    quiz(A, [
        ('In quale campione ci sono più atomi?', '1 mol di CH₄', ['1 mol di O₂', '1 mol di He', '2 mol di Ne', '1 mol di CO₂'], 'Una mole di CH₄ contiene 5 moli di atomi; le altre ne hanno 2, 1, 2 e 3.'),
        ('10 g di quale gas contengono più molecole?', 'H₂', ['O₂', 'N₂', 'CO₂', 'He'], 'A parità di massa ha più molecole il gas con la massa molare più piccola: 2 g/mol, contro 4 dell’elio.'),
        ('In una reazione la resa effettiva è minore di quella teorica. Quale causa non è possibile?', 'Una parte degli atomi è scomparsa', ['La reazione non è arrivata alla fine', 'Una parte del prodotto è rimasta sul filtro', 'Si sono formati anche altri prodotti', 'Il reagente di partenza non era puro'], 'Gli atomi si conservano sempre: se manca prodotto, sono finiti da un’altra parte.'),
        ('Per aumentare la quantità di prodotto quando manca un reagente bisogna aggiungere:', 'Il reagente limitante', ['Il reagente in eccesso', 'Il catalizzatore', 'Altro prodotto', 'Il solvente'], 'La reazione si ferma quando finisce il limitante. Un catalizzatore la accelera ma non aumenta la quantità finale.'),
        ('Bilanciando C₃H₈ + O₂ → CO₂ + H₂O, il coefficiente di O₂ è:', '5', ['4', '7', '10', '3'], 'Servono 3 CO₂ e 4 H₂O: gli atomi di ossigeno sono 6 + 4 = 10, cioè 5 molecole di O₂.'),
        ('Bilanciare un’equazione cambiando gli indici, per esempio H₂O in H₂O₂, è sbagliato perché:', 'Si cambia la sostanza che si ottiene', ['Si cambia la massa degli atomi', 'Gli indici devono sempre essere pari', 'La reazione diventa più lenta', 'Si cambia la velocità della reazione inversa'], 'H₂O₂ è acqua ossigenata, un’altra sostanza. Si possono cambiare solo i numeri davanti alle formule.'),
        ('Una pastiglia da 500 mg di aspirina (180 g/mol) contiene circa:', '2,8 mmol', ['0,36 mmol', '28 mmol', '90 mmol', '2,8 mol'], '500 mg : 180 mg/mmol ≈ 2,8 mmol.'),
        ('Due campioni di gas diversi hanno lo stesso numero di moli. Hanno per forza uguale:', 'Il numero di molecole', ['La massa', 'La densità', 'Il numero di atomi', 'La massa molare'], 'Una mole contiene sempre 6,022 · 10²³ particelle. Massa e atomi dipendono da quale molecola è.'),
    ])

    # ==================================================================== gas
    A = 'gas'

    def f(p1, v1, t1, p2, t2):
        r = p1 * v1 * (t2 + 273) / ((t1 + 273) * p2)
        return (f'Un gas occupa {n(v1)} L a {n(p1)} atm e {t1} °C. Quale volume occupa a {n(p2)} atm e {t2} °C (0 °C = 273 K)?', r, 'L',
                [p1 * v1 / p2, p2 * v1 * (t2 + 273) / ((t1 + 273) * p1), v1 * (t2 + 273) / (t1 + 273)], f'pV/T resta costante: V = {n(p1)} · {n(v1)} · {t2 + 273} : ({t1 + 273} · {n(p2)}) = {n(r)} L.',
                [f'Temperature: {t1 + 273} K e {t2 + 273} K.', f'{n(p1)} · {n(v1)} : {t1 + 273} = {n(p2)} · V : {t2 + 273}.', f'V = {n(r)} L.'])
    serie(A, [(2, 3, 27, 1, 127), (1, 6, 27, 2, 327), (3, 2, 27, 1, 77), (1, 9, 27, 3, 227), (4, 5, 127, 2, 27), (1.5, 4, 27, 1, 177), (1, 12, 27, 4, 127), (2, 6, 27, 3, 177)], f)

    def f(p, na, nb, g1, g2):
        r = p * na / (na + nb)
        return (f'Un recipiente contiene {n(na)} mol di {g1} e {n(nb)} mol di {g2} alla pressione totale di {n(p)} atm. Quanto vale la pressione parziale di {g1}?', r, 'atm', [p * nb / (na + nb), p / 2, p * na], f'La pressione si divide in proporzione alle moli: {n(na)} su {n(na + nb)}.', [f'Frazione molare: {n(na)} : {n(na + nb)} = {n(na / (na + nb))}.', f'{n(p)} · {n(na / (na + nb))} = {n(r)} atm.'])
    serie(A, [(5, 1, 4, 'O₂', 'N₂'), (2, 3, 1, 'He', 'O₂'), (10, 2, 6, 'CO₂', 'N₂'), (4, 0.5, 1.5, 'H₂', 'N₂'), (3, 2, 4, 'O₂', 'He'), (6, 5, 1, 'N₂', 'O₂'), (8, 1, 3, 'H₂', 'CO')], f)

    def f(M1, M2, g1, g2):
        r = math.sqrt(M2 / M1)
        return (f'A parità di condizioni, quante volte più velocemente {g1} ({M1} g/mol) sfugge da un forellino rispetto a {g2} ({M2} g/mol)?', r, '', [M2 / M1, 1 / r, r * 2], f'Per la legge di Graham la velocità va con l’inverso della radice della massa molare: √({M2} : {M1}) = {n(r)}.', [f'{M2} : {M1} = {n(M2 / M1)}.', f'La radice è {n(r)}.'])
    serie(A, [(2, 32, 'H₂', 'O₂'), (4, 64, 'He', 'SO₂'), (4, 16, 'He', 'CH₄'), (16, 64, 'CH₄', 'SO₂'), (2, 18, 'H₂', 'H₂O')], f)

    def f(p, fr):
        r = (p - 47) * fr / 100
        return (f'In quota la pressione atmosferica è {p} mmHg e l’aria contiene il {fr}% di O₂. Nelle vie aeree 47 mmHg sono di vapore acqueo. Quanto vale lì la pressione parziale dell’ossigeno?', r, 'mmHg', [p * fr / 100, p * fr / 100 - 47, (p + 47) * fr / 100], f'Prima si toglie il vapore, poi si prende il {fr}%: ({p} − 47) · {n(fr / 100)} = {n(r)} mmHg.', [f'{p} − 47 = {p - 47} mmHg di aria secca.', f'{p - 47} · {n(fr / 100)} = {n(r)}.'])
    serie(A, [(447, 21), (647, 21), (547, 21), (347, 21), (497, 21), (597, 21)], f)

    quiz(A, [
        ('Due palloni uguali, alla stessa temperatura e pressione, contengono elio e azoto. Contengono:', 'Lo stesso numero di molecole', ['La stessa massa di gas', 'Più molecole quello con l’elio', 'Più molecole quello con l’azoto', 'Lo stesso numero di atomi'], 'È il principio di Avogadro: a parità di volume, temperatura e pressione conta solo il numero di molecole. N₂ ha però due atomi per molecola.'),
        ('A parità di temperatura, le molecole di H₂ rispetto a quelle di O₂ hanno:', 'La stessa energia cinetica media e velocità maggiore', ['Energia cinetica media maggiore e stessa velocità', 'Energia cinetica media minore e stessa velocità', 'La stessa energia cinetica media e velocità minore', 'La stessa energia cinetica media e stessa velocità'], 'La temperatura misura l’energia cinetica media: con meno massa serve più velocità.'),
        ('Un gas reale si comporta meno da gas perfetto quando:', 'La pressione è alta e la temperatura bassa', ['La pressione è bassa e la temperatura alta', 'La pressione è bassa e la temperatura bassa', 'La pressione è alta e la temperatura alta', 'Il gas è formato da un solo tipo di atomi'], 'Con le molecole vicine e lente contano il loro volume e le loro attrazioni.'),
        ('Un sub risale trattenendo il fiato. L’aria nei suoi polmoni:', 'Si espande, perché la pressione esterna diminuisce', ['Si comprime, perché la pressione esterna diminuisce', 'Si comprime, perché la pressione esterna aumenta', 'Resta uguale, perché il numero di moli non cambia', 'Si espande, perché la temperatura dell’acqua scende'], 'pV è costante: a metà pressione il volume raddoppia. Per questo si risale sempre espirando.'),
        ('In montagna si fatica a respirare perché l’aria:', 'Ha la stessa percentuale di ossigeno ma pressione minore', ['Ha una percentuale di ossigeno molto minore che al mare', 'Ha la stessa pressione ma è molto più fredda', 'Contiene più anidride carbonica che al mare', 'Ha una pressione maggiore di quella nei polmoni'], 'L’ossigeno resta circa il 21%, ma la sua pressione parziale scende con quella totale.'),
        ('Si raddoppiano le moli di un gas e si raddoppia anche la temperatura assoluta, a volume costante. La pressione:', 'Diventa quattro volte più grande', ['Diventa due volte più grande', 'Resta uguale', 'Diventa la metà', 'Diventa otto volte più grande'], 'p = nRT/V: i due raddoppi si moltiplicano.'),
        ('Un gas passa da 20 °C a 40 °C a volume costante. La sua pressione:', 'Aumenta di circa il 7%', ['Raddoppia', 'Aumenta del 20%', 'Aumenta del 50%', 'Resta uguale'], 'Conta la temperatura assoluta: 313 : 293 ≈ 1,07. Raddoppiare i gradi Celsius non raddoppia i kelvin.'),
        ('Un pallone pieno di elio sale perché:', 'L’elio è meno denso dell’aria alla stessa pressione', ['L’elio ha una pressione molto minore dell’aria', 'Le molecole di elio non hanno peso', 'L’elio respinge le molecole dell’aria', 'L’elio è più caldo dell’aria attorno'], 'A parità di volume e moli l’elio pesa 4 g/mol contro circa 29 dell’aria: la spinta di Archimede supera il peso.'),
    ])

    # ============================================================== soluzioni
    A = 'soluzioni'

    def f(c1, v1, c2, v2):
        r = (c1 * v1 + c2 * v2) / (v1 + v2)
        return (f'Si mescolano {v1} mL di NaCl {n(c1)} M e {v2} mL di NaCl {n(c2)} M. Qual è la molarità finale?', r, 'M', [(c1 + c2) / 2 if v1 != v2 else r * 2, c1 + c2, abs(c1 - c2)], f'Si sommano le moli, {n((c1 * v1 + c2 * v2) / 1000, 4)}, e si divide per il volume totale, {v1 + v2} mL.', [f'Millimoli: {n(c1 * v1)} + {n(c2 * v2)} = {n(c1 * v1 + c2 * v2)}.', f'{n(c1 * v1 + c2 * v2)} : {v1 + v2} = {n(r)} M.'])
    serie(A, [(0.2, 100, 0.5, 200), (1, 50, 0.2, 150), (2, 100, 1, 300), (0.1, 200, 0.4, 100), (0.6, 250, 0.2, 250), (3, 20, 0.5, 80), (0.8, 300, 0.3, 200)], f)

    def f(d, p, M, nome):
        r = d * 1000 * p / 100 / M
        return (f'Una soluzione di {nome} ({n(M)} g/mol) è al {p}% in massa e ha densità {n(d)} g/mL. Qual è la sua molarità?', r, 'M', [1000 * p / 100 / M, d * 1000 / M, r / 10], f'Un litro pesa {n(d * 1000)} g e contiene {n(d * 10 * p)} g di {nome}: {n(d * 10 * p)} : {n(M)} = {n(r)} mol.', [f'Massa di un litro: {n(d * 1000)} g.', f'Soluto: {n(d * 10 * p)} g.', f'{n(d * 10 * p)} : {n(M)} = {n(r)} M.'])
    serie(A, [(1.2, 20, 40, 'NaOH'), (1.8, 98, 98, 'H₂SO₄'), (1.46, 25, 36.5, 'HCl'), (1.4, 63, 63, 'HNO₃'), (1.05, 12, 60, 'acido acetico'), (1.1, 9, 180, 'glucosio')], f)

    def f(c, i, sale):
        r = c * i
        return (f'Quanto vale l’osmolarità di una soluzione {n(c)} M di {sale}, se il sale si dissocia del tutto?', r, 'osmol/L', [c, c * (i + 1), c / i], f'Ogni unità di {sale} libera {i} ioni: {n(c)} · {i} = {n(r)} osmol/L.', [f'{sale} dà {i} ioni.', f'{n(c)} · {i} = {n(r)}.'])
    serie(A, [(0.15, 2, 'NaCl'), (0.1, 3, 'CaCl₂'), (0.2, 2, 'KNO₃'), (0.05, 4, 'AlCl₃'), (0.1, 3, 'Na₂SO₄'), (0.25, 2, 'KCl'), (0.04, 3, 'MgCl₂')], f)

    def f(g, M, kg, i, s):
        m = g / M / kg
        r = 1.86 * m * i
        return (f'Si sciolgono {n(g)} g di {s} ({n(M)} g/mol) in {n(kg)} kg d’acqua. Di quanti gradi si abbassa il punto di congelamento (K = 1,86 °C·kg/mol)?', r, '°C', [1.86 * m * (1 if i > 1 else 2), m, r / 10], f'ΔT = K · m · i, con molalità {n(m)} e i = {i}: {n(r)} °C.', [f'{n(g)} : {n(M)} : {n(kg)} = {n(m)} mol/kg.', f'Particelle per unità: {i}.', f'1,86 · {n(m)} · {i} = {n(r)}.'])
    serie(A, [(58.5, 58.5, 1, 2, 'NaCl'), (180, 180, 1, 1, 'glucosio'), (111, 111, 2, 3, 'CaCl₂'), (90, 180, 0.5, 1, 'glucosio'), (117, 58.5, 1, 2, 'NaCl'), (60, 60, 2, 1, 'urea')], f)

    quiz(A, [
        ('Un globulo rosso messo in acqua distillata:', 'Si gonfia fino a rompersi', ['Si raggrinzisce', 'Resta com’è', 'Perde solo i suoi sali', 'Si divide in due'], 'Fuori ci sono meno particelle disciolte che dentro: l’acqua entra per osmosi.'),
        ('0,1 M di quale soluto abbassa di più il punto di congelamento dell’acqua?', 'CaCl₂', ['NaCl', 'Glucosio', 'Urea', 'KBr'], 'Conta il numero di particelle: CaCl₂ ne dà 3, NaCl e KBr 2, le molecole di glucosio e urea restano intere.'),
        ('Perché una bibita gassata calda fa più schiuma quando la apri?', 'La solubilità dei gas diminuisce con la temperatura', ['La solubilità dei gas aumenta con la temperatura', 'Il calore produce nuova anidride carbonica', 'La pressione atmosferica è più alta con il caldo', 'L’acqua calda è un solvente meno polare'], 'A caldo la CO₂ resta meno volentieri in soluzione e appena cala la pressione esce.'),
        ('Una soluzione satura con del sale sul fondo viene scaldata e il sale si scioglie. Raffreddandola lentamente:', 'Può restare soprassatura, finché non arriva un cristallo o un urto', ['Diventa insatura, perché il sale ormai è sciolto', 'Diventa più diluita, perché il volume aumenta', 'Resta satura a ogni temperatura, perché il sale non può più uscirne', 'Il sale evapora insieme al solvente'], 'A freddo ne starebbe sciolto di meno, ma senza un punto di partenza i cristalli possono non formarsi subito.'),
        ('Si evapora metà dell’acqua da una soluzione di zucchero non satura. La molarità:', 'Raddoppia, e le moli di zucchero restano uguali', ['Raddoppia, e le moli di zucchero raddoppiano', 'Si dimezza, e le moli di zucchero restano uguali', 'Resta uguale, e le moli di zucchero si dimezzano', 'Resta uguale, come le moli di zucchero'], 'Lo zucchero non evapora: le stesse moli stanno in metà volume.'),
        ('Perché si sparge sale sulle strade ghiacciate?', 'Abbassa la temperatura a cui l’acqua congela', ['Scalda il ghiaccio reagendo con l’asfalto', 'Alza la temperatura a cui il ghiaccio fonde', 'Rende il ghiaccio più denso dell’acqua', 'Assorbe tutta l’acqua del ghiaccio'], 'Le particelle di sale disturbano la formazione dei cristalli: l’acqua salata resta liquida sotto 0 °C.'),
        ('La molalità, a differenza della molarità, non cambia con la temperatura perché:', 'Usa la massa del solvente e non il volume della soluzione', ['Usa il volume del solvente e non quello della soluzione', 'Conta le particelle e non le moli di soluto', 'Si misura sempre a 25 °C per definizione', 'Usa la massa molare del solvente'], 'Scaldando, il volume si dilata ma la massa resta la stessa.'),
        ('In dialisi una piccola molecola passa attraverso la membrana:', 'Da dove è più concentrata a dove lo è meno', ['Da dove è meno concentrata a dove lo è di più', 'Solo se è carica elettricamente', 'Solo insieme alle proteine', 'Solo se consuma energia'], 'È diffusione: per questo il liquido di dialisi non contiene le sostanze da togliere dal sangue.'),
    ])

    # ================================================================== acidi
    A = 'acidi'

    def f(ca, va, cb, vb, ph):
        ecc = ca * va - cb * vb
        acido = ecc > 0
        c = abs(ecc) / (va + vb)
        return (f'Si mescolano {va} mL di HCl {n(ca)} M e {vb} mL di NaOH {n(cb)} M. Quanto vale il pH finale?', ph, '', [14 - ph, 7, ph + 1, ph - 1], f'Avanzano {n(abs(ecc))} mmol di {"acido" if acido else "base"} in {va + vb} mL: concentrazione {n(c)} M.',
                [f'Acido: {n(ca * va)} mmol. Base: {n(cb * vb)} mmol.', f'{n(abs(ecc))} : {va + vb} = {n(c)} M di {"H⁺" if acido else "OH⁻"}.', f'pH = {n(ph)}.' if acido else f'pOH = {n(14 - ph)}, quindi pH = {n(ph)}.'])
    serie(A, [(0.3, 50, 0.1, 50, 1), (0.1, 50, 0.3, 50, 13), (0.12, 100, 0.1, 100, 2), (0.1, 100, 0.12, 100, 12), (0.5, 60, 0.5, 40, 1), (0.1, 55, 0.1, 45, 2), (0.1, 45, 0.1, 55, 12), (0.5, 40, 0.5, 60, 13)], f)

    def f(c, Ka, pk):
        r = -math.log10(math.sqrt(c * 10 ** -pk))
        return (f'Un acido debole ha Ka = {pot(-pk)}. Quanto vale il pH di una sua soluzione {n(c)} M?', r, '', [pk, -math.log10(c) or 1.5, r * 2, r + 1], f'[H⁺] ≈ √(Ka · C) = √{pot(int(math.log10(c)) - pk)}: pH = {n(r)}.', [f'Ka · C = {pot(int(math.log10(c)) - pk)}.', f'La radice è {pot(round(-r)) if abs(r - round(r)) < 1e-9 else "10^(−" + n(r) + ")"}.', f'pH = {n(r)}.'])
    serie(A, [(0.1, 0, 5), (0.01, 0, 6), (0.1, 0, 7), (1, 0, 4), (0.01, 0, 4), (1, 0, 6), (0.1, 0, 9), (0.001, 0, 5)], f)

    def f(pka, rap):
        r = pka + math.log10(rap)
        testo = f'{n(rap)} volte quella dell’acido' if rap > 1 else f'un {"decimo" if rap == 0.1 else "centesimo"} di quella dell’acido'
        return (f'In un tampone con pKa = {n(pka)} la concentrazione della base coniugata è {testo}. Quanto vale il pH?', r, '', [pka, pka - math.log10(rap), pka + rap if rap > 1 else pka - rap], f'pH = pKa + log([base]/[acido]) = {n(pka)} + ({n(math.log10(rap))}) = {n(r)}.'.replace('-', '−'), [f'log {n(rap)} = {n(math.log10(rap))}.'.replace('-', '−'), f'pH = {n(r)}.'])
    serie(A, [(4.8, 10), (6.1, 10), (9.2, 0.1), (7.2, 10), (4.8, 0.1), (6.1, 100), (3.8, 0.1), (7.2, 0.01)], f)

    def f(bic, co2):
        r = 6.1 + math.log10(bic / (0.03 * co2))
        rap = bic / (0.03 * co2)
        return (f'Nel sangue di una persona il bicarbonato è {n(bic)} mM e la CO₂ disciolta {n(0.03 * co2)} mM (pKa = 6,1). Quanto vale il rapporto fra bicarbonato e CO₂?', rap, '', [1 / rap, bic - 0.03 * co2, rap / 2], f'{n(bic)} : {n(0.03 * co2)} = {n(rap)}. Con un rapporto di 20 il pH è 7,4: {"è il valore normale" if abs(rap - 20) < 0.01 else "se scende il sangue diventa più acido, se sale più basico"}.', ['Il pH dipende dal rapporto, non dai singoli valori.', f'{n(bic)} : {n(0.03 * co2)} = {n(rap)}.'])
    serie(A, [(24, 40), (12, 40), (24, 80), (36, 40), (18, 20), (15, 50)], f)

    quiz(A, [
        ('Due soluzioni 0,1 M, una di HCl e una di acido acetico, hanno volume uguale. Per neutralizzarle serve:', 'La stessa quantità di NaOH', ['Più NaOH per HCl, che è un acido forte', 'Più NaOH per l’acido acetico, che è debole', 'NaOH solo per HCl, l’altro non reagisce', 'Una quantità che dipende dal pH iniziale'], 'La base finisce per reagire con tutte le moli di acido, anche con quelle non ancora dissociate.'),
        ('Aggiungendo poco acido forte a un tampone, il pH cambia poco perché:', 'La base coniugata lega gli H⁺ aggiunti', ['L’acido debole lega gli H⁺ aggiunti', 'L’acqua neutralizza tutti gli H⁺ aggiunti', 'L’acido forte in un tampone non si dissocia', 'La costante Ka aumenta e compensa'], 'Gli H⁺ si trasformano in acido debole, che resta in gran parte non dissociato.'),
        ('Una soluzione di HCl 10⁻⁸ M a 25 °C ha pH:', 'Poco sotto 7', ['8', 'Poco sopra 7', '6', '1'], 'Un acido non può rendere basica l’acqua: a questa diluizione contano gli H⁺ dell’acqua stessa, 10⁻⁷ M.'),
        ('Una persona iperventila ed elimina molta CO₂. Il suo sangue diventa:', 'Più basico, perché diminuisce l’acido carbonico', ['Più acido, perché diminuisce l’acido carbonico', 'Più acido, perché aumenta l’ossigeno disciolto', 'Più basico, perché aumenta il bicarbonato prodotto', 'Neutro, perché il tampone porta il pH a 7'], 'CO₂ + H₂O ⇌ H⁺ + HCO₃⁻: togliendo CO₂ l’equilibrio torna a sinistra e consuma H⁺.'),
        ('La soluzione di quale sale è basica?', 'Acetato di sodio', ['Cloruro di sodio', 'Cloruro di ammonio', 'Nitrato di potassio', 'Cloruro di alluminio'], 'Lo ione acetato è la base coniugata di un acido debole e strappa H⁺ all’acqua.'),
        ('Al punto equivalente della titolazione di un acido debole con NaOH il pH è:', 'Maggiore di 7, perché resta la base coniugata', ['Uguale a 7, perché acido e base si annullano', 'Minore di 7, perché l’acido era debole', 'Uguale al pKa dell’acido', 'Uguale a 14, perché NaOH è forte'], 'Il pH è uguale al pKa a metà della titolazione, non alla fine.'),
        ('Un farmaco acido debole attraversa meglio la parete dello stomaco che quella dell’intestino perché a pH basso:', 'È soprattutto nella forma non carica', ['È soprattutto nella forma ionizzata', 'Diventa una base e reagisce con i grassi', 'Ha una massa molare più piccola', 'Si dissocia del tutto liberando H⁺'], 'Con molti H⁺ intorno l’acido resta intero e neutro; le molecole neutre passano meglio fra i lipidi.'),
        ('Fra HF, HCl, HBr e HI in acqua, l’acido debole è:', 'HF, perché il legame H−F è molto forte', ['HI, perché lo iodio è il meno elettronegativo', 'HCl, perché il cloro è il più comune', 'HF, perché il fluoro è il meno elettronegativo', 'HBr, perché il legame H−Br è molto forte'], 'Cedere H⁺ vuol dire rompere il legame: quello con il fluoro è il più difficile da spezzare.'),
        ('Se l’acqua pura viene scaldata a 60 °C, il suo pH scende sotto 7. L’acqua:', 'Resta neutra, perché [H⁺] e [OH⁻] sono uguali', ['Diventa acida, perché il pH è sotto 7', 'Diventa basica, perché Kw diminuisce', 'Diventa acida, perché assorbe CO₂', 'Resta neutra, perché [H⁺] non è cambiata'], 'Kw aumenta con la temperatura: crescono allo stesso modo H⁺ e OH⁻. Il 7 vale solo a 25 °C.'),
    ])

    # ================================================================== redox
    A = 'redox'

    def f(I, t, M, z, met):
        r = I * t / 96500 * M / z
        return (f'Una corrente di {n(I)} A passa per {t} s in una soluzione di ioni {met} ({n(M)} g/mol). Quanti grammi di metallo si depositano (F = 96500 C/mol)?', r, 'g', [r * z if z > 1 else r / 2, r / z if z > 1 else r * 2, r * 10], f'Passano {n(I * t / 96500)} mol di elettroni e ogni atomo ne richiede {z}.', [f'Carica: {n(I)} · {t} = {n(I * t)} C.', f'Elettroni: {n(I * t / 96500)} mol.', f'Metallo: {n(I * t / 96500 / z, 4)} mol, cioè {n(r)} g.'])
    serie(A, [(5, 1930, 64, 2, 'Cu²⁺'), (2, 965, 108, 1, 'Ag⁺'), (10, 2895, 197, 3, 'Au³⁺'), (4, 4825, 65, 2, 'Zn²⁺'), (3, 1930, 56, 2, 'Fe²⁺'), (1, 9650, 108, 1, 'Ag⁺'), (6, 1930, 52, 3, 'Cr³⁺')], f)

    def f(dE, z):
        r = -z * 96.5 * dE
        return (f'Una pila ha ΔE° = {n(dE)} V e scambia {z} elettroni. Quanto vale ΔG° (F = 96,5 kJ/(V·mol))?', r, 'kJ/mol', [-r, r / z, r / 2], f'ΔG° = −zFΔE° = {n(r)} kJ/mol: negativo, quindi la pila lavora da sola.'.replace('-', '−'), ['ΔG° = −zFΔE°.', f'−{z} · 96,5 · {n(dE)} = {n(r)}.'.replace('-', '−')])
    serie(A, [(1.1, 2), (0.5, 2), (1.5, 1), (0.2, 3), (2, 2), (0.8, 1), (0.4, 4)], f)

    def f(ml, c, a, bb, v2, ox, red):
        r = ml * c * a / bb / v2
        return (f'Per ossidare {v2} mL di una soluzione di {red} servono {ml} mL di {ox} {n(c)} M. Ogni {ox} ossida {a} {red}. Quanto vale la molarità di {red}?', r, 'M', [ml * c / v2, r / a, r * 2], f'Le moli di {red} sono {a} volte quelle di {ox}: {n(ml * c * a)} mmol in {v2} mL.', [f'{ml} · {n(c)} = {n(ml * c)} mmol di {ox}.', f'{n(ml * c)} · {a} = {n(ml * c * a)} mmol di {red}.', f'{n(ml * c * a)} : {v2} = {n(r)} M.'])
    serie(A, [(20, 0.02, 5, 1, 25, 'MnO₄⁻', 'Fe²⁺'), (10, 0.02, 5, 1, 50, 'MnO₄⁻', 'Fe²⁺'), (15, 0.1, 6, 1, 30, 'Cr₂O₇²⁻', 'Fe²⁺'), (25, 0.01, 5, 1, 25, 'MnO₄⁻', 'Fe²⁺'), (12, 0.05, 6, 1, 20, 'Cr₂O₇²⁻', 'Fe²⁺'), (30, 0.02, 5, 1, 20, 'MnO₄⁻', 'Fe²⁺')], f)

    quiz(A, [
        ('Un cucchiaio di zinco e uno d’argento stanno in acido cloridrico. Reagisce solo lo zinco perché:', 'Ha un potenziale più basso di quello di H⁺/H₂', ['Ha un potenziale più alto di quello di H⁺/H₂', 'È un metallo meno denso dell’argento', 'L’argento è già ossidato del tutto', 'È un ossidante più forte di H⁺'], 'Zn²⁺/Zn vale −0,76 V: lo zinco cede elettroni a H⁺. L’argento, +0,80 V, non lo fa.'),
        ('Per proteggere lo scafo di ferro di una nave si fissano blocchi di zinco perché lo zinco:', 'Si ossida al posto del ferro', ['Si riduce al posto del ferro', 'Copre il ferro con uno strato isolante', 'È più difficile da ossidare del ferro', 'Assorbe l’ossigeno sciolto nell’acqua'], 'Lo zinco ha un potenziale più basso: cede lui gli elettroni e si consuma. Basta sostituirlo.'),
        ('In una pila il ponte salino serve a:', 'Mantenere neutre le due soluzioni', ['Far passare gli elettroni da una soluzione all’altra', 'Aumentare la differenza di potenziale', 'Fornire gli ioni metallici che si riducono', 'Separare gli elettrodi per evitare che si scaldino'], 'Gli elettroni passano nel filo; nel ponte si muovono gli ioni, altrimenti si accumulerebbe carica e la pila si fermerebbe.'),
        ('In quale reazione nessun elemento cambia numero di ossidazione?', 'HCl + NaOH → NaCl + H₂O', ['2 Na + Cl₂ → 2 NaCl', 'Zn + 2 HCl → ZnCl₂ + H₂', 'CH₄ + 2 O₂ → CO₂ + 2 H₂O', '2 H₂O₂ → 2 H₂O + O₂'], 'È una neutralizzazione: si scambiano ioni, non elettroni. L’acqua ossigenata invece ossida e riduce sé stessa.'),
        ('Nella respirazione cellulare il glucosio diventa CO₂. Il carbonio:', 'Si ossida e l’ossigeno si riduce', ['Si riduce e l’ossigeno si ossida', 'Si ossida e anche l’ossigeno si ossida', 'Non cambia numero di ossidazione', 'Si riduce e l’idrogeno si ossida'], 'Il carbonio passa in media da 0 a +4 e l’ossigeno molecolare da 0 a −2.'),
        ('Una pila si scarica del tutto quando:', 'Raggiunge l’equilibrio e ΔE diventa zero', ['La costante di equilibrio diventa zero', 'Gli elettroni nel filo sono finiti', 'I due elettrodi hanno la stessa massa', 'ΔE° diventa negativo'], 'ΔE° è fisso; è ΔE a scendere man mano che i reagenti si consumano, fino a zero.'),
        ('Nell’elettrolisi, rispetto a una pila:', 'L’energia elettrica fa avvenire una reazione non spontanea', ['L’ossidazione avviene al catodo e la riduzione all’anodo', 'La reazione è spontanea ma più lenta', 'Non passano elettroni nel circuito esterno', 'L’energia chimica diventa energia elettrica'], 'L’ossidazione avviene sempre all’anodo. Cambia il verso dell’energia: qui si spende corrente.'),
        ('Nella molecola OF₂ il numero di ossidazione dell’ossigeno è:', '+2, perché il fluoro è più elettronegativo', ['−2, come in quasi tutti i composti', '−1, come nei perossidi', '0, perché sono due non metalli', '+1, perché ci sono due atomi di fluoro'], 'Il fluoro ha sempre −1: due atomi fanno −2 e l’ossigeno deve compensare.'),
    ])

    # ============================================================= equilibrio
    A = 'equilibrio'

    def f(o, q):
        nome = {2: 'raddoppia', 3: 'triplica', 4: 'quadruplica'}[q]
        r = q ** o
        return (f'Una reazione è di ordine {o} rispetto ad A. Se la concentrazione di A {nome}, di quante volte aumenta la velocità?', r, '', [q * o if q * o != r else q + 1, q, o, r * 2], f'La velocità dipende da [A]{pot(o)[2:] if o > 1 else ""}: {"cresce allo stesso modo" if o == 1 else f"{q}{pot(o)[2:]} = {r}"}.', [f'v = k[A]{pot(o)[2:] if o > 1 else ""}.', f'La velocità aumenta di {r} volte.'])
    serie(A, [(2, 3), (2, 2), (1, 3), (3, 2), (2, 4), (3, 3), (1, 4)], f)

    def f(c0, t, tm):
        k = t / tm
        r = c0 / 2 ** k
        return (f'In una reazione del primo ordine il tempo di dimezzamento è {n(tm)} min. Se si parte da {n(c0)} mol/L, quale concentrazione resta dopo {n(t)} min?', r, 'mol/L', [c0 / k, c0 - r, r / 2], f'Passano {n(k)} dimezzamenti, e al primo ordine durano tutti uguale.', [f'{n(t)} : {n(tm)} = {n(k)}.', f'{n(c0)} : {n(2 ** k)} = {n(r)}.'])
    serie(A, [(0.8, 30, 10), (2, 20, 10), (1.6, 60, 15), (0.4, 24, 12), (4, 100, 20), (1, 15, 5), (3.2, 80, 20)], f)

    def f(a0, x):
        r = x * x / ((a0 - x) ** 2)
        return (f'Si mettono in 1 L {n(a0)} mol di A e {n(a0)} mol di B. All’equilibrio di A + B ⇌ C + D ci sono {n(x)} mol di C. Quanto vale Kc?', r, '', [x / (a0 - x), 1 / r, x * x / a0 ** 2], f'Si formano {n(x)} mol di C e altrettante di D; di A e B ne restano {n(a0 - x)}.', [f'[A] = [B] = {n(a0)} − {n(x)} = {n(a0 - x)}.', f'Kc = {n(x)}² : {n(a0 - x)}² = {n(r)}.'])
    serie(A, [(3, 2), (4, 3), (1, 0.8), (5, 3), (2, 1.5), (6, 4), (1, 0.75), (10, 2)], f)

    def f(s, tipo):
        r = {'AB': s * s, 'AB₂': 4 * s ** 3}[tipo]
        e = {'AB': 's²', 'AB₂': '4s³'}[tipo]
        return (f'Un sale poco solubile {tipo} ha solubilità {s} · 10⁻³ mol/L. Il suo prodotto di solubilità è x · {pot(-6 if tipo == "AB" else -9)}: quanto vale x?', r, '', [s, 2 * s if 2 * s != r else 3 * s, s ** 3 if tipo == 'AB₂' else s * 4 + 1, r * 2], f'Per {tipo} si ha Kps = {e}: x = {r}.', ['Si scrivono le concentrazioni degli ioni in funzione di s.', f'Kps = {e}, con s = {s} · 10⁻³.', f'x = {r}.'])
    serie(A, [(3, 'AB'), (1, 'AB₂'), (2, 'AB₂'), (4, 'AB'), (3, 'AB₂'), (5, 'AB'), (6, 'AB')], f)

    quiz(A, [
        ('Un catalizzatore aggiunto a un sistema all’equilibrio:', 'Accelera allo stesso modo le due reazioni e non sposta l’equilibrio', ['Accelera solo la reazione diretta e quindi aumenta la quantità di prodotti', 'Aumenta la costante di equilibrio della reazione', 'Diminuisce il calore liberato dalla reazione', 'Sposta l’equilibrio verso i reagenti'], 'Abbassa la stessa barriera nei due versi. L’equilibrio si raggiunge prima ma è lo stesso.'),
        ('N₂ + 3 H₂ ⇌ 2 NH₃ libera calore. Per avere più ammoniaca all’equilibrio conviene:', 'Alta pressione e bassa temperatura', ['Bassa pressione e alta temperatura', 'Alta pressione e alta temperatura', 'Bassa pressione e bassa temperatura', 'Aggiungere un catalizzatore'], 'A destra ci sono meno moli di gas e si libera calore. In fabbrica si scalda comunque, perché a freddo sarebbe troppo lenta.'),
        ('Una reazione ha K = 10²⁰ ma, a temperatura ambiente, non si vede avvenire. Il motivo più probabile è che:', 'L’energia di attivazione è molto alta', ['L’equilibrio è spostato verso i reagenti', 'Il ΔG della reazione è positivo', 'La reazione assorbe troppo calore', 'I prodotti sono meno stabili dei reagenti'], 'K dice dove si arriva, non in quanto tempo. È il caso di idrogeno e ossigeno senza scintilla.'),
        ('In un recipiente chiuso all’equilibrio si aggiunge altro reagente, a temperatura costante. K:', 'Resta uguale e la reazione va verso i prodotti', ['Aumenta e la reazione va verso i prodotti', 'Diminuisce e la reazione va verso i reagenti', 'Resta uguale e la reazione va verso i reagenti', 'Resta uguale e non succede nulla'], 'Q diventa minore di K, quindi si formano prodotti finché i due valori tornano uguali.'),
        ('Una carie può peggiorare in ambiente acido perché gli H⁺:', 'Consumano gli ioni OH⁻ e PO₄³⁻ e fanno sciogliere lo smalto', ['Si depositano sullo smalto e lo rendono più spesso', 'Aumentano la concentrazione di calcio nello smalto', 'Catalizzano la formazione di nuovo smalto', 'Riducono la solubilità dello smalto in acqua e lo fanno screpolare'], 'Lo smalto è idrossiapatite, poco solubile: togliendo gli ioni prodotti l’equilibrio si sposta verso la dissoluzione.'),
        ('AgCl si scioglie meno in acqua salata che in acqua pura perché:', 'Gli ioni Cl⁻ già presenti spostano l’equilibrio verso il solido', ['Il sale rende l’acqua un solvente meno polare', 'Gli ioni Na⁺ reagiscono con l’argento', 'Il prodotto di solubilità diminuisce', 'L’acqua salata è già satura e non può sciogliere altri sali'], 'È l’effetto dello ione in comune: il prodotto [Ag⁺][Cl⁻] deve restare uguale a Kps.'),
        ('Si aumenta la temperatura di 10 °C e la reazione va due volte più veloce soprattutto perché:', 'Molte più molecole superano l’energia di attivazione', ['L’energia di attivazione si dimezza', 'Le molecole diventano più grandi e si urtano di più', 'Il numero di urti raddoppia', 'La costante di equilibrio raddoppia'], 'Gli urti aumentano solo di qualche punto percentuale; cresce molto la parte di quelli abbastanza energici.'),
        ('Una reazione avviene in due passaggi: il primo lento, il secondo veloce. La velocità totale dipende:', 'Dal passaggio lento', ['Dal passaggio veloce', 'Dalla media dei due', 'Dalla somma dei due', 'Solo dalla concentrazione finale'], 'È come un imbuto: passa quello che lascia passare il punto più stretto.'),
        ('L’emoglobina lega O₂ nei polmoni e lo cede nei tessuti. In termini di equilibrio:', 'Dove l’ossigeno è poco, l’equilibrio si sposta verso il rilascio', ['Nei tessuti l’emoglobina cambia composizione chimica', 'Nei polmoni la costante di equilibrio diventa zero', 'Dove l’ossigeno è molto, l’equilibrio va verso il rilascio', 'Il legame con O₂ è irreversibile e consuma energia'], 'Hb + O₂ ⇌ HbO₂: tanto ossigeno nei polmoni spinge a destra, poco nei tessuti riporta a sinistra.'),
    ])

    # =========================================================== termochimica
    A = 'termochimica'

    def f(dH, dS, T):
        r = dH - T * dS / 1000
        return (f'Una reazione ha ΔH = {n(dH)} kJ/mol e ΔS = {n(dS)} J/(mol·K). Quanto vale ΔG a {T} K?'.replace('-', '−'), r, 'kJ/mol', [dH + T * dS / 1000, dH - T * dS, dH], f'ΔG = ΔH − TΔS = {n(dH)} − ({n(T * dS / 1000)}) = {n(r)} kJ/mol: la reazione {"è" if r < 0 else "non è"} spontanea.'.replace('-', '−'), [f'TΔS = {T} · {f"({n(dS)})" if dS < 0 else n(dS)} J = {n(T * dS / 1000)} kJ.'.replace('-', '−'), f'ΔG = {n(r)} kJ/mol.'.replace('-', '−')])
    serie(A, [(-50, 100, 300), (40, 200, 300), (-90, -200, 300), (60, 100, 500), (-30, -150, 400), (80, 250, 400), (-120, 50, 300), (20, 40, 300)], f)

    def f(dH, dS):
        r = dH * 1000 / dS
        return (f'Una reazione ha ΔH = +{n(dH)} kJ/mol e ΔS = +{n(dS)} J/(mol·K). Sopra quale temperatura diventa spontanea?', r, 'K', [dH * dS / 100, dS / dH * 100, r / 2, r + 273], f'Al confine ΔG = 0, quindi T = ΔH/ΔS = {n(dH * 1000)} : {n(dS)} = {n(r)} K.', ['ΔH = TΔS quando ΔG = 0.', f'{n(dH * 1000)} : {n(dS)} = {n(r)}.'])
    serie(A, [(60, 150), (90, 200), (30, 100), (180, 160), (44, 110), (24, 60), (75, 250)], f)

    def f(rot, form, desc):
        r = rot - form
        return (f'Per rompere i legami dei reagenti servono {rot} kJ/mol e formando quelli dei prodotti se ne liberano {form}. Quanto vale ΔH?', r, 'kJ/mol', [-r, rot + form, -(rot + form)], f'ΔH = energia spesa − energia liberata = {rot} − {form} = {n(r)}: la reazione {"libera" if r < 0 else "assorbe"} calore.'.replace('-', '−'), ['Rompere legami costa, formarli libera energia.', f'{rot} − {form} = {n(r)}.'.replace('-', '−')])
    serie(A, [(1370, 1856, ''), (678, 862, ''), (945, 765, ''), (2640, 3460, ''), (1200, 950, ''), (436, 568, '')], f)

    def f(dh1, dh2):
        r = dh1 - dh2
        return (f'C + O₂ → CO₂ ha ΔH = {n(dh1)} kJ e CO + ½ O₂ → CO₂ ha ΔH = {n(dh2)} kJ. Quanto vale il ΔH di C + ½ O₂ → CO?'.replace('-', '−'), r, 'kJ', [dh1 + dh2, -r, dh2], f'Legge di Hess: si toglie la seconda reazione dalla prima, {n(dh1)} − ({n(dh2)}) = {n(r)} kJ.'.replace('-', '−'), ['La seconda reazione va presa al contrario, con il segno cambiato.', f'{n(dh1)} + {n(-dh2)} = {n(r)}.'.replace('-', '−')])
    serie(A, [(-394, -283)], f)

    def f(m, dT, moli):
        r = -m * 4.2 * dT / 1000 / moli
        return (f'Sciogliendo {n(moli)} mol di un sale in {m} g d’acqua, la temperatura {"sale" if dT > 0 else "scende"} di {abs(dT)} °C (c = 4,2 J/(g·°C)). Quanto vale il ΔH di dissoluzione?', r, 'kJ/mol', [-r, r * moli, r / 2], f'L’acqua {"riceve" if dT > 0 else "cede"} {n(m * 4.2 * abs(dT) / 1000)} kJ: la dissoluzione {"libera" if dT > 0 else "assorbe"} calore e ΔH è {"negativo" if dT > 0 else "positivo"}.', [f'{m} · 4,2 · {abs(dT)} = {n(m * 4.2 * abs(dT))} J.', f'Diviso {n(moli)} mol: {n(abs(r))} kJ/mol, con segno {"meno" if dT > 0 else "più"}.'])
    serie(A, [(100, 10, 0.1), (200, -5, 0.2), (100, 5, 0.05), (500, 8, 0.4), (100, -6, 0.1), (250, 4, 0.1), (200, -3, 0.1)], f)

    quiz(A, [
        ('Il ghiaccio istantaneo si raffredda quando il sale si scioglie. Il processo è spontaneo perché:', 'L’entropia aumenta abbastanza da compensare il calore assorbito', ['Il ΔH è negativo e il sistema libera calore', 'L’entropia diminuisce e il sistema si ordina', 'Il ΔG è positivo a temperatura ambiente', 'Il calore passa da solo dal sale freddo alla pelle più calda'], 'ΔH è positivo, ma il sale disciolto è molto più disordinato: TΔS supera ΔH.'),
        ('Quale trasformazione ha ΔS negativo?', 'La condensazione del vapore', ['La fusione del ghiaccio', 'La sublimazione dello iodio', 'Lo zucchero che si scioglie nel tè', 'La decomposizione di CaCO₃ in CaO e CO₂'], 'Dal gas al liquido le molecole hanno meno libertà di movimento: il disordine cala.'),
        ('Una reazione con ΔH negativo e ΔS negativo è spontanea:', 'Solo a temperature basse', ['Solo a temperature alte', 'A qualunque temperatura', 'A nessuna temperatura', 'Solo in presenza di un catalizzatore'], 'ΔG = ΔH − TΔS: scaldando, il termine −TΔS diventa sempre più positivo e alla fine prevale.'),
        ('Il ΔH di una reazione non dipende dal percorso seguito perché l’entalpia:', 'Dipende solo dallo stato iniziale e da quello finale', ['Resta costante durante ogni reazione chimica', 'Dipende solo da quanti passaggi intermedi avvengono', 'È uguale all’energia di attivazione totale', 'È sempre zero per una reazione all’equilibrio'], 'È una funzione di stato: su questo si basa la legge di Hess.'),
        ('L’idrolisi dell’ATP libera energia perché:', 'I prodotti sono più stabili dei reagenti', ['Rompere un legame libera sempre energia', 'Il legame fra i fosfati contiene energia come una molla', 'L’acqua fornisce energia rompendosi', 'L’ATP ha una temperatura più alta dell’ADP'], 'Rompere un legame costa. L’energia viene dai nuovi legami e dalla minore repulsione fra i gruppi fosfato.'),
        ('Un enzima rende possibile una reazione alla temperatura del corpo perché:', 'Abbassa l’energia di attivazione', ['Rende negativo il ΔG della reazione', 'Fornisce il calore che manca', 'Aumenta la costante di equilibrio', 'Diminuisce il ΔH della reazione'], 'Cambia la velocità, non l’energia dei reagenti e dei prodotti.'),
        ('Nel corpo una reazione con ΔG positivo può avvenire se:', 'È accoppiata a una che libera più energia', ['È accelerata da un enzima molto efficiente', 'Avviene in molti passaggi più piccoli', 'La temperatura resta costante a 37 °C', 'I reagenti sono sciolti in acqua'], 'Conta la somma dei ΔG: di solito l’energia arriva dall’idrolisi dell’ATP.'),
        ('Un grammo di grassi libera più energia di un grammo di zuccheri perché il carbonio nei grassi è:', 'Più ridotto, quindi può ossidarsi di più', ['Più ossidato, quindi può ridursi di più', 'Legato con legami più deboli', 'Presente in una forma isotopica diversa', 'Unito a molti più atomi di ossigeno'], 'Gli zuccheri contengono già molto ossigeno: è come se fossero in parte già bruciati.'),
    ])

    # =============================================================== organica
    A = 'organica'

    def f(k):
        r = 2 ** k
        return (f'Quanti stereoisomeri può avere al massimo una molecola con {k} atomi di carbonio asimmetrici?', r, '', [2 * k if 2 * k != r else k + 1, k * k if k * k != r else 3 * k, k, r - 1], f'Ogni centro può avere due disposizioni: 2{pot(k)[2:]} = {r}.' if k > 1 else 'Un solo centro ha due disposizioni, immagini allo specchio.', [f'Centri asimmetrici: {k}.', f'2{pot(k)[2:]} = {r}.'])
    serie(A, [(4,), (2,), (3,), (1,), (5,)], f)

    def f(nome, C, H, doppio):
        r = doppio
        return (f'Quante moli di H₂ servono per trasformare del tutto 1 mol di {nome}{"," if "che ha" in nome else ""} in un composto saturo?', r, 'mol', [r + 1, r * 2, r / 2, H / 2], f'Ogni doppio legame consuma una molecola di H₂ e ogni triplo ne consuma due: qui ne servono {r}.', ['Si contano i legami π fra atomi di carbonio.', f'Sono {r}: servono {r} mol di H₂.'])
    serie(A, [('acido linoleico, che ha due doppi legami C=C', 18, 32, 2), ('acetilene HC≡CH', 2, 2, 2), ('acido oleico, che ha un doppio legame C=C', 18, 34, 1), ('acido linolenico, che ha tre doppi legami C=C', 18, 30, 3), ('1,3-butadiene CH₂=CH−CH=CH₂', 4, 6, 2), ('acido arachidonico, che ha quattro doppi legami C=C', 20, 32, 4)], f)

    def f(nn, M, nome):
        r = nn * M - (nn - 1) * 18
        return (f'{nn} molecole di {nome} ({M} g/mol) si uniscono in catena, liberando una molecola d’acqua a ogni legame. Quanto vale la massa molare della catena?', r, 'g/mol', [nn * M, nn * M - nn * 18, nn * M + (nn - 1) * 18], f'I legami sono {nn - 1}: si tolgono {nn - 1} · 18 = {(nn - 1) * 18} g/mol.', [f'{nn} · {M} = {nn * M}.', f'{nn * M} − {(nn - 1) * 18} = {r}.'])
    serie(A, [(3, 180, 'glucosio'), (2, 180, 'glucosio'), (4, 75, 'glicina'), (5, 89, 'alanina'), (10, 75, 'glicina'), (3, 105, 'serina'), (6, 180, 'glucosio')], f)

    quiz(A, [
        ('L’etanolo bolle a 78 °C e l’etere dimetilico, con la stessa formula C₂H₆O, a −24 °C, perché l’etanolo:', 'Forma legami a idrogeno fra le sue molecole', ['Ha una massa molare più grande', 'Ha legami covalenti più forti fra gli atomi', 'È formato da ioni, l’etere da molecole', 'Ha un numero maggiore di atomi di idrogeno'], 'Sono isomeri: stessi atomi, gruppi diversi. Solo l’alcol ha un idrogeno legato all’ossigeno.'),
        ('Il benzene dà soprattutto reazioni di sostituzione e non di addizione perché:', 'L’addizione farebbe perdere la stabilità dell’anello aromatico', ['Non contiene elettroni π disponibili a reagire', 'I suoi atomi di carbonio non possono legare atomi diversi da H', 'I suoi legami sono tutti semplici come negli alcani', 'L’anello si apre appena si aggiunge un atomo'], 'I sei elettroni π sono distribuiti su tutto l’anello; con la sostituzione restano al loro posto.'),
        ('Il sapone stacca il grasso perché le sue molecole hanno:', 'Una coda che sta nel grasso e una testa che sta nell’acqua', ['Una coda che sta nell’acqua e una testa che sta nel grasso', 'Due teste cariche che si legano al grasso', 'Un gruppo acido che scioglie il grasso reagendo', 'Una struttura apolare in ogni parte'], 'Le molecole circondano la goccia di grasso formando micelle, che l’acqua porta via.'),
        ('Gli oli sono liquidi e il burro solido perché negli oli gli acidi grassi:', 'Hanno doppi legami cis che piegano la catena', ['Hanno catene diritte che si impacchettano bene', 'Hanno molti più atomi di carbonio', 'Sono liberi e non legati al glicerolo', 'Contengono acqua disciolta fra le catene'], 'Le catene piegate stanno meno vicine e si attirano di meno: fondono a temperature più basse.'),
        ('Due farmaci enantiomeri possono avere effetti diversi nel corpo perché:', 'I recettori sono a loro volta asimmetrici', ['Hanno formule molecolari diverse', 'Hanno punti di fusione molto diversi', 'Uno dei due è sempre più solubile in acqua', 'Hanno gruppi funzionali diversi'], 'Come una mano destra in un guanto sinistro: le proprietà fisiche sono uguali, l’incastro no.'),
        ('Ossidando un alcol primario con un ossidante forte si ottiene:', 'Prima un’aldeide e poi un acido carbossilico', ['Prima un chetone e poi un acido carbossilico', 'Prima un acido carbossilico e poi un’aldeide', 'Solo un etere', 'Un estere e poi un chetone'], 'È quello che succede all’etanolo nel fegato: acetaldeide e poi acido acetico. I chetoni vengono dagli alcoli secondari.'),
        ('Quale composto ha un atomo di carbonio asimmetrico?', 'CH₃−CHOH−COOH', ['CH₃−CH₂−COOH', 'CH₃−CO−CH₃', 'CH₂OH−CHOH−CH₂OH', 'CH₃−CH₂−OH'], 'Nell’acido lattico il carbonio centrale lega quattro gruppi diversi: CH₃, H, OH e COOH.'),
        ('Un estere scaldato con NaOH dà:', 'Un alcol e il sale di un acido carbossilico', ['Un’aldeide e il sale di un acido carbossilico', 'Un alcol e un’ammina', 'Due molecole di acido carbossilico', 'Un etere e acqua'], 'È la saponificazione: con i trigliceridi si ottengono glicerolo e sapone.'),
        ('Un’ammina in acqua si comporta da base perché:', 'L’azoto ha una coppia di elettroni libera che lega H⁺', ['L’azoto cede facilmente un suo protone', 'Contiene un gruppo OH che si stacca appena entra in acqua', 'Il carbonio vicino ha carica negativa', 'L’azoto ha un posto vuoto per gli elettroni'], 'È lo stesso meccanismo dell’ammoniaca. Molti farmaci sono ammine salificate per renderli solubili.'),
    ])
