"""Problemi di tipo nuovo e domande di ragionamento per i dieci argomenti di fisica.

Ogni funzione f descrive un tipo di problema e si prova su più dati: restituisce
domanda, risposta, unità, errori tipici, idea e passaggi con i numeri veri.
Le domande di ragionamento hanno quattro opzioni sbagliate scritte a mano.
"""

import math

from comune import numero_it as n
from nuovi_comune import strumenti


def pot(e):
    return '10' + str(e).translate(str.maketrans('-0123456789', '⁻⁰¹²³⁴⁵⁶⁷⁸⁹'))


def aggiungi(b):
    serie, quiz = strumenti(b)

    # ================================================================= misure
    A = 'misure'

    def f(ml, ore):
        r = ml / (ore * 60)
        return (f'Una flebo da {ml} mL deve scendere in {n(ore)} ore. Quanti millilitri al minuto servono?', r, 'mL/min',
                [ml / ore, r * 2, ml / 60], f'Si divide il volume per il tempo in minuti: {ml} : {n(ore * 60)} = {n(r)} mL/min.',
                [f'{n(ore)} h = {n(ore * 60)} min.', f'{ml} : {n(ore * 60)} = {n(r)}.'])
    serie(A, [(480, 4), (500, 5), (600, 5), (1000, 8), (250, 2), (720, 6), (900, 5), (360, 3), (1200, 8), (750, 5)], f)

    def f(mg, kg, dosi):
        r = mg * kg / dosi
        return (f'Un farmaco si dà in ragione di {n(mg)} mg al giorno per ogni chilo di peso, divisi in {dosi} dosi uguali. A quanto ammonta una dose per una persona di {kg} kg?', r, 'mg',
                [mg * kg, mg * kg * dosi, kg / dosi], f'La quantità giornaliera è {n(mg)} · {kg} = {n(mg * kg)} mg, da dividere per {dosi}.',
                [f'{n(mg)} · {kg} = {n(mg * kg)} mg al giorno.', f'{n(mg * kg)} : {dosi} = {n(r)} mg.'])
    serie(A, [(30, 60, 3), (15, 80, 2), (50, 24, 3), (10, 72, 4), (20, 45, 2), (40, 18, 3), (25, 64, 4), (12, 50, 2), (8, 75, 3), (60, 20, 4)], f)

    def f(k):
        return (f'Il lato di un cubo diventa {k} volte più lungo. Di quante volte aumenta il volume?', k ** 3, '',
                [k, k ** 2, 6 * k], f'Il volume dipende dal lato al cubo: {k}³ = {k ** 3}.', ['V = l³.', f'({k}l)³ = {k ** 3}l³.'])
    serie(A, [(3,), (2,), (4,), (5,), (10,), (6,)], f)

    def f(k):
        return (f'Il raggio di una cellula sferica diventa {k} volte più grande. Di quante volte aumenta la sua superficie?', k ** 2, '',
                [k, k ** 3, 4 * k + 1], f'La superficie di una sfera dipende dal raggio al quadrato: {k}² = {k ** 2}.', ['S = 4πr².', f'({k}r)² = {k ** 2}r²: il fattore 4π non cambia.'])
    serie(A, [(3,), (2,), (4,), (5,), (10,), (6,)], f)

    def f(a, m, c, q):
        r = m + q
        return (f'Il prodotto ({a} · {pot(m)}) · ({c} · {pot(q)}) si scrive {a * c} · 10ˣ. Quanto vale x?', r, '',
                [m * q, m - q, r + 1, r - 1, q - m], f'I numeri davanti si moltiplicano, gli esponenti si sommano: {m} + ({q}) = {r}.'.replace('-', '−'),
                [f'{a} · {c} = {a * c}.', f'{m} + ({q}) = {r}.'.replace('-', '−')])
    serie(A, [(3, 8, 2, -3), (2, 9, 4, -4), (3, 7, 3, -5), (2, 12, 3, -6), (4, 6, 2, -2), (2, 11, 2, -8), (5, 9, 1, -2)], f)

    def f(a, da, c, dc):
        ra, rc = da / a * 100, dc / c * 100
        return (f'I lati di un rettangolo misurano ({n(a)} ± {n(da)}) cm e ({n(c)} ± {n(dc)}) cm. Qual è l’errore relativo sull’area?', ra + rc, '%',
                [ra, rc, ra * rc, abs(ra - rc)], f'In un prodotto gli errori relativi si sommano: {n(ra)}% + {n(rc)}% = {n(ra + rc)}%.',
                [f'{n(da)} : {n(a)} = {n(ra)}% e {n(dc)} : {n(c)} = {n(rc)}%.', f'La somma è {n(ra + rc)}%.'])
    serie(A, [(20, 0.2, 10, 0.2), (50, 0.5, 25, 0.5), (10, 0.1, 5, 0.1), (40, 0.4, 20, 0.6), (100, 1, 50, 2), (25, 0.5, 10, 0.1), (80, 0.8, 40, 1.2), (12, 0.6, 30, 0.3)], f)

    def f(m, v1, v2):
        r = m / (v2 - v1)
        return (f'Un sasso di {n(m)} g, immerso in un cilindro graduato, fa salire l’acqua da {v1} mL a {v2} mL. Qual è la sua densità?', r, 'g/cm³',
                [m / v2, m / v1, (v2 - v1) / m], f'L’acqua spostata dà il volume del sasso, {v2 - v1} cm³: la densità è {n(m)} : {v2 - v1} = {n(r)} g/cm³.',
                [f'Volume: {v2} − {v1} = {v2 - v1} mL, cioè {v2 - v1} cm³.', f'{n(m)} : {v2 - v1} = {n(r)}.'])
    serie(A, [(75, 50, 80), (108, 60, 100), (54, 40, 60), (156, 100, 120), (89, 30, 40), (250, 200, 300), (65, 45, 70), (90, 20, 50)], f)

    def f(est, nord):
        r = math.hypot(est, nord)
        return (f'Una persona fa {n(est)} km verso est e poi {n(nord)} km verso nord. A quale distanza in linea d’aria si trova dal punto di partenza?', r, 'km',
                [est + nord, abs(est - nord), est * nord / 2], f'I due spostamenti sono i cateti di un triangolo rettangolo: √({n(est)}² + {n(nord)}²) = {n(r)} km.',
                [f'{n(est)}² + {n(nord)}² = {n(est ** 2 + nord ** 2)}.', f'La radice è {n(r)}.'])
    serie(A, [(3, 4), (6, 8), (5, 12), (8, 15), (9, 12), (1.5, 2), (7, 24), (12, 16)], f)

    def f(d, l):
        r = l * 1000 / d
        return (f'Quante cellule larghe {d} μm, una accanto all’altra, servono per coprire {n(l)} mm?', r, '',
                [r / 10, r * 10, l * d], f'{n(l)} mm sono {n(l * 1000)} μm, da dividere per {d} μm.', ['1 mm = 1000 μm.', f'{n(l * 1000)} : {d} = {n(r)}.'])
    serie(A, [(20, 1), (10, 2), (25, 1), (8, 4), (50, 3), (5, 1), (100, 5), (7, 2.1)], f)

    quiz(A, [
        ('Una bilancia segna sempre 2 g in più. Ripetere molte volte la pesata e fare la media:', 'Non elimina l’errore, perché è lo stesso ogni volta',
         ['Elimina l’errore, perché le misure si compensano', 'Dimezza l’errore ogni volta che si raddoppiano le misure', 'Aumenta l’errore, perché i 2 g si sommano fra loro', 'Elimina l’errore solo se le misure sono almeno dieci'],
         'La media riduce gli errori casuali, che vanno un po’ su e un po’ giù. Un errore sistematico va sempre dalla stessa parte: bisogna tarare la bilancia.'),
        ('Due persone misurano la stessa barra: (10,0 ± 0,2) cm e (10,3 ± 0,2) cm. Le due misure sono:', 'Compatibili, perché i due intervalli hanno una parte in comune',
         ['Incompatibili, perché i due valori centrali sono diversi', 'Incompatibili, perché la differenza supera 0,2 cm', 'Compatibili, perché le due incertezze sono uguali fra loro', 'Non confrontabili, perché manca il valore vero della barra'],
         'Il primo intervallo va da 9,8 a 10,2 e il secondo da 10,1 a 10,5: fra 10,1 e 10,2 si sovrappongono.'),
        ('Quale misura è più precisa in proporzione al suo valore?', '(100 ± 1) m',
         ['(10 ± 0,5) cm', '(2,0 ± 0,1) mm', '(50 ± 2) km', '(1,0 ± 0,1) μm'],
         'Conta l’errore relativo: 1% per la prima, contro 5%, 5%, 4% e 10%. L’unità di misura non c’entra.'),
        ('Perché una cellula che cresce mantenendo la forma ha più difficoltà a scambiare sostanze?', 'Il suo volume cresce più in fretta della sua superficie',
         ['La sua superficie cresce più in fretta del suo volume', 'La sua superficie resta uguale mentre il volume cresce', 'Il suo volume e la superficie crescono nella stessa misura', 'La sua densità aumenta e le sostanze non passano più'],
         'Se il raggio raddoppia la superficie diventa 4 volte più grande e il volume 8: ogni parte interna ha meno membrana a disposizione.'),
        ('In una formula l’energia vale E = k · x², con x in metri. Qual è l’unità di k?', 'J/m²',
         ['J · m²', 'J/m', 'J · m', 'm²/J'],
         'k = E/x²: si dividono i joule per i metri al quadrato.'),
        ('Quale di queste uguaglianze può essere giusta, guardando solo le unità di misura? (v velocità, a accelerazione, s spazio, t tempo)', 'v² = 2as',
         ['v = 2as', 'v² = at', 's = vt²', 'a = vt'],
         'a · s si misura in m²/s², come v². Nelle altre i due membri hanno unità diverse.'),
        ('Se y è inversamente proporzionale al quadrato di x e x triplica, y:', 'Diventa nove volte più piccola',
         ['Diventa tre volte più piccola', 'Diventa sei volte più piccola', 'Diventa nove volte più grande', 'Diventa tre volte più grande'],
         'y = k/x²: con 3x al posto di x il denominatore diventa 9x².'),
        ('Quale di queste grandezze è un vettore?', 'Lo spostamento', ['La temperatura', 'L’energia cinetica', 'La pressione', 'La massa'],
         'Per descrivere uno spostamento servono anche direzione e verso; per le altre basta un numero con la sua unità.'),
    ])

    # ============================================================= cinematica
    A = 'cinematica'

    def f(d, v1, v2):
        r = d / (v1 - v2)
        return (f'Una bici a {n(v1)} m/s insegue una persona che corre a {n(v2)} m/s, con {n(d)} m di vantaggio. Dopo quanto tempo la raggiunge?', r, 's',
                [d / (v1 + v2), d / v1, d / v2], f'Ogni secondo la bici recupera {n(v1 - v2)} m: {n(d)} : {n(v1 - v2)} = {n(r)} s.',
                [f'Velocità di avvicinamento: {n(v1)} − {n(v2)} = {n(v1 - v2)} m/s.', f'{n(d)} : {n(v1 - v2)} = {n(r)}.'])
    serie(A, [(60, 8, 3), (100, 9, 4), (45, 6, 3), (120, 10, 4), (30, 7, 4.5), (84, 11, 5), (50, 6.5, 4), (24, 5, 3.5)], f)

    def f(t, v):
        h = 5 * t * t
        return (f'Una palla rotola giù da un terrazzo alto {n(h)} m con velocità orizzontale di {v} m/s. A che distanza dalla base tocca terra (g = 10 m/s², senza attrito)?', v * t, 'm',
                [h + v, v * h / 10, v * t * 2], f'La caduta dura {t} s, come se la palla fosse lasciata cadere; intanto avanza di {v} · {t} = {v * t} m.',
                [f'Tempo di caduta: √(2 · {n(h)} : 10) = {t} s.', f'In orizzontale la velocità non cambia: {v} · {t} = {v * t} m.'])
    serie(A, [(2, 6), (3, 5), (1, 8), (2, 15), (4, 3), (3, 12), (1, 14), (2, 9)], f)

    def f(v):
        r = v * v / 20
        return (f'Una palla è lanciata verso l’alto a {v} m/s. Quale altezza massima raggiunge (g = 10 m/s², senza attrito)?', r, 'm',
                [v / 10, v * v / 10, v * 10], f'Nel punto più alto la velocità è zero: h = v²/(2g) = {v * v} : 20 = {n(r)} m.', [f'{v}² = {v * v}.', f'{v * v} : 20 = {n(r)}.'])
    serie(A, [(20,), (10,), (30,), (40,), (12,), (8,), (16,), (50,), (6,)], f)

    def f(v):
        return (f'Una palla è lanciata verso l’alto a {v} m/s. Dopo quanto tempo torna nella mano (g = 10 m/s², senza attrito)?', v / 5, 's',
                [v / 10, v / 20, v / 2], f'Sale per {n(v / 10)} s e scende per altrettanti: in tutto {n(v / 5)} s.', [f'Salita: {v} : 10 = {n(v / 10)} s.', f'La discesa dura quanto la salita: {n(v / 5)} s.'])
    serie(A, [(15,), (20,), (10,), (25,), (30,), (8,), (12,), (18,)], f)

    def f(v, tr, a):
        r = v * tr + v * v / (2 * a)
        return (f'Un’auto va a {v} m/s. Chi guida frena dopo {n(tr)} s, con decelerazione di {a} m/s². Quanti metri percorre l’auto in tutto, dal momento in cui si vede l’ostacolo?', r, 'm',
                [v * v / (2 * a), v * tr, v * tr + v * v / a], f'Allo spazio di reazione, {n(v * tr)} m, si aggiunge quello di frenata, {n(v * v / (2 * a))} m.',
                [f'Reazione: {v} · {n(tr)} = {n(v * tr)} m.', f'Frenata: {v}² : (2 · {a}) = {n(v * v / (2 * a))} m.', f'In tutto {n(r)} m.'])
    serie(A, [(20, 1, 5), (10, 1, 5), (30, 1, 6), (20, 0.5, 8), (15, 0.8, 5), (25, 1.2, 5), (12, 1, 6), (30, 0.8, 5)], f)

    def f(v1, v2):
        r = 2 * v1 * v2 / (v1 + v2)
        return (f'Un’auto va in un’altra città a {v1} km/h e torna per la stessa strada a {v2} km/h. Qual è la velocità media sull’intero viaggio?', r, 'km/h',
                [(v1 + v2) / 2, v1 + v2, abs(v1 - v2)], f'Le distanze sono uguali ma i tempi no: la media è 2 · {v1} · {v2} : ({v1} + {v2}) = {n(r)} km/h, meno di {n((v1 + v2) / 2)}.',
                [f'Per ogni chilometro servono 1/{v1} h all’andata e 1/{v2} h al ritorno.', f'2 : (1/{v1} + 1/{v2}) = {n(r)}.'])
    serie(A, [(60, 40), (90, 45), (120, 60), (100, 25), (80, 20), (50, 75), (30, 60), (150, 100)], f)

    def f(l, p, v):
        return (f'Un treno lungo {l} m attraversa un ponte di {p} m a {v} m/s. Quanto tempo passa da quando entra la testa a quando esce la coda?', (l + p) / v, 's',
                [p / v, l / v, (p - l) / v], f'La testa deve percorrere il ponte più la lunghezza del treno: {l + p} m.', [f'{p} + {l} = {l + p} m.', f'{l + p} : {v} = {n((l + p) / v)} s.'])
    serie(A, [(100, 300, 20), (150, 450, 30), (200, 400, 25), (120, 280, 16), (80, 220, 15), (250, 500, 50), (160, 340, 25)], f)

    def f(v, r):
        return (f'Una giostra fa muovere un seggiolino a {n(v)} m/s su una circonferenza di raggio {n(r)} m. Quanto vale l’accelerazione centripeta?', v * v / r, 'm/s²',
                [v / r, v * r, v * v * r], f'a = v²/r = {n(v * v)} : {n(r)} = {n(v * v / r)} m/s², diretta verso il centro.', ['a = v²/r.', f'{n(v)}² = {n(v * v)}.', f'{n(v * v)} : {n(r)} = {n(v * v / r)}.'])
    serie(A, [(6, 4), (4, 2), (10, 5), (8, 16), (3, 1.5), (12, 9), (5, 10), (20, 50)], f)

    def f(giri):
        return (f'Una centrifuga fa {n(giri)} giri al minuto. Quanto vale la sua frequenza in hertz?', giri / 60, 'Hz',
                [giri * 60, giri / 3600, giri / 6], f'L’hertz conta i giri al secondo: {n(giri)} : 60 = {n(giri / 60)} Hz.', ['Un minuto ha 60 secondi.', f'{n(giri)} : 60 = {n(giri / 60)}.'])
    serie(A, [(3000,), (1200,), (600,), (4500,), (9000,), (300,), (15000,), (90,)], f)

    def f(v, t1, t2):
        r = v * t1 / 2 + v * t2
        return (f'Un ascensore parte da fermo, arriva a {n(v)} m/s in {n(t1)} s con accelerazione costante e poi va a velocità costante per {n(t2)} s. Quanto spazio percorre?', r, 'm',
                [v * (t1 + t2), v * t2, v * (t1 + t2) / 2], f'Nel grafico della velocità lo spazio è l’area: un triangolo, {n(v * t1 / 2)} m, e un rettangolo, {n(v * t2)} m.',
                [f'Mentre accelera: {n(v)} · {n(t1)} : 2 = {n(v * t1 / 2)} m.', f'A velocità costante: {n(v)} · {n(t2)} = {n(v * t2)} m.', f'Somma: {n(r)} m.'])
    serie(A, [(4, 2, 5), (3, 2, 6), (6, 3, 4), (2, 1, 8), (5, 4, 10), (2.5, 2, 6), (8, 5, 3)], f)

    quiz(A, [
        ('Una palla lanciata verso l’alto, nel punto più alto, ha:', 'Velocità nulla e accelerazione pari a g verso il basso',
         ['Velocità nulla e accelerazione nulla', 'Velocità pari a g e accelerazione nulla', 'Velocità nulla e accelerazione pari a g verso l’alto', 'Velocità massima e accelerazione pari a g verso il basso'],
         'La gravità non smette mai di agire: se l’accelerazione fosse zero la palla resterebbe ferma lassù.'),
        ('Dalla stessa altezza una biglia viene lasciata cadere e un’altra lanciata in orizzontale. Senza attrito, quale arriva prima a terra?', 'Arrivano insieme',
         ['Quella lasciata cadere', 'Quella lanciata in orizzontale', 'Quella con la massa maggiore', 'Dipende dalla velocità del lancio'],
         'Il moto in verticale è lo stesso per tutte e due: la velocità orizzontale non cambia il tempo di caduta.'),
        ('Un’auto percorre una curva a velocità costante in modulo. La sua accelerazione:', 'È diretta verso l’interno della curva',
         ['È nulla, perché la velocità non cambia', 'È diretta nel verso del moto dell’auto', 'È diretta verso l’esterno della curva', 'È opposta al verso del moto dell’auto'],
         'Cambia la direzione della velocità, quindi un’accelerazione c’è: è quella centripeta.'),
        ('In un grafico velocità-tempo l’area sotto la linea rappresenta:', 'Lo spazio percorso', ['L’accelerazione', 'La velocità media', 'La forza applicata', 'Il tempo impiegato'],
         'Base per altezza vuol dire tempo per velocità, cioè spazio. L’accelerazione è invece la pendenza.'),
        ('Se la velocità di un’auto raddoppia, a parità di decelerazione lo spazio di frenata:', 'Diventa quattro volte più lungo',
         ['Diventa due volte più lungo', 'Diventa otto volte più lungo', 'Resta uguale, cambia solo il tempo', 'Diventa la metà'],
         's = v²/(2a): lo spazio dipende dal quadrato della velocità.'),
        ('Un corpo ha velocità negativa e accelerazione positiva. In quel momento:', 'Sta rallentando',
         ['Sta accelerando in avanti', 'È fermo', 'Va avanti a velocità costante', 'Aumenta il modulo della velocità'],
         'I segni opposti dicono che l’accelerazione va contro il moto: il modulo della velocità diminuisce.'),
        ('Due persone camminano su un treno a 1 m/s, una verso la testa e una verso la coda. Il treno va a 20 m/s. Viste da terra, le loro velocità sono:', '21 m/s e 19 m/s',
         ['20 m/s e 20 m/s', '1 m/s e −1 m/s', '21 m/s e 21 m/s', '20 m/s e 1 m/s'],
         'Le velocità si sommano con il loro segno: 20 + 1 e 20 − 1.'),
        ('Un punto a metà raggio e uno sul bordo di un disco che gira hanno:', 'Stesso periodo e velocità diverse',
         ['Stessa velocità e periodi diversi', 'Stesso periodo e stessa velocità', 'Periodi diversi e velocità diverse', 'Stessa accelerazione e stesso periodo'],
         'Fanno tutti e due un giro nello stesso tempo, ma il bordo percorre una circonferenza più lunga.'),
    ])

    # =============================================================== dinamica
    A = 'dinamica'

    def f(F, m1, m2):
        a = F / (m1 + m2)
        return (f'Una forza di {F} N spinge un blocco di {m1} kg, che a sua volta ne spinge uno di {m2} kg, senza attrito. Con quale forza il primo blocco preme sul secondo?', m2 * a, 'N',
                [F, m1 * a, F / 2], f'I blocchi hanno la stessa accelerazione, {n(a)} m/s²: sul secondo serve {m2} · {n(a)} = {n(m2 * a)} N.',
                [f'a = {F} : ({m1} + {m2}) = {n(a)} m/s².', f'{m2} · {n(a)} = {n(m2 * a)} N.'])
    serie(A, [(30, 4, 6), (20, 3, 2), (24, 5, 3), (60, 12, 8), (45, 10, 5), (18, 4, 2), (50, 15, 10), (36, 7, 5)], f)

    def f(m, F, mu):
        att = mu * m * 10
        return (f'Una cassa di {m} kg è tirata in orizzontale con {F} N. Il coefficiente d’attrito dinamico è {n(mu)}. Con quale accelerazione si muove (g = 10 m/s²)?', (F - att) / m, 'm/s²',
                [F / m, att / m, (F + att) / m], f'Alla forza si toglie l’attrito, {n(att)} N: ({F} − {n(att)}) : {m} = {n((F - att) / m)} m/s².',
                [f'Attrito: {n(mu)} · {m} · 10 = {n(att)} N.', f'Risultante: {n(F - att)} N.', f'{n(F - att)} : {m} = {n((F - att) / m)}.'])
    serie(A, [(10, 50, 0.2), (20, 100, 0.3), (5, 30, 0.4), (8, 40, 0.1), (25, 200, 0.5), (4, 18, 0.25), (50, 300, 0.4), (12, 60, 0.2)], f)

    def f(m, v, r):
        F = m * v * v / r
        return (f'Un corpo di {n(m)} kg gira legato a un filo su un piano liscio, a {n(v)} m/s, con raggio {n(r)} m. Quanto vale la tensione del filo?', F, 'N',
                [m * v / r, m * v * v, m * v * r], f'Il filo dà la forza centripeta: mv²/r = {n(F)} N.', [f'{n(m)} · {n(v)}² = {n(m * v * v)}.', f'{n(m * v * v)} : {n(r)} = {n(F)}.'])
    serie(A, [(0.5, 4, 2), (0.2, 5, 1), (2, 3, 1.5), (1, 6, 3), (0.1, 10, 0.5), (4, 2, 0.8), (0.3, 8, 1.2), (3, 5, 2.5)], f)

    def f(F1, x1, F2):
        k = F1 / x1
        return (f'Una molla si allunga di {n(x1)} cm quando la tiri con {F1} N. Di quanto si allunga con {F2} N?', F2 / k, 'cm',
                [F2 * k, x1 + F2 - F1, x1 * F1 / F2], f'L’allungamento è proporzionale alla forza: {n(x1)} · {F2} : {F1} = {n(F2 / k)} cm.', [f'k = {F1} : {n(x1)} = {n(k)} N/cm.', f'{F2} : {n(k)} = {n(F2 / k)} cm.'])
    serie(A, [(10, 2, 25), (6, 3, 14), (20, 5, 12), (8, 4, 15), (12, 1.5, 32), (5, 2, 20), (30, 6, 45), (15, 3, 40)], f)

    def f(m1, d1, m2):
        r = m1 * d1 / m2
        return (f'Su un’altalena a bilico una persona di {m1} kg siede a {n(d1)} m dal perno. A che distanza deve sedersi, dall’altra parte, una di {m2} kg per stare in equilibrio?', r, 'm',
                [d1, m2 * d1 / m1, d1 / 2], f'I due momenti devono essere uguali: {m1} · {n(d1)} = {m2} · d, quindi d = {n(r)} m.', [f'{m1} · {n(d1)} = {n(m1 * d1)}.', f'{n(m1 * d1)} : {m2} = {n(r)}.'])
    serie(A, [(40, 2, 50), (30, 2, 60), (75, 1.6, 60), (25, 2.4, 40), (80, 1.5, 60), (45, 2, 36), (60, 1.2, 48), (50, 1.8, 90)], f)

    def f(m, D, d):
        r = m * 10 * D / d
        return (f'Tieni in mano {n(m)} kg con l’avambraccio orizzontale. Il peso è a {D} cm dal gomito, il bicipite si attacca a {d} cm e tira in verticale. Trascurando il peso del braccio, che forza fa il muscolo (g = 10 m/s²)?', r, 'N',
                [m * 10, m * 10 * d / D, m * D / d], f'È una leva svantaggiosa: il muscolo ha un braccio {n(D / d)} volte più corto e deve fare una forza {n(D / d)} volte più grande.',
                [f'Peso: {n(m)} · 10 = {n(m * 10)} N.', f'{n(m * 10)} · {D} = F · {d}.', f'F = {n(r)} N.'])
    serie(A, [(2, 35, 5), (3, 32, 4), (5, 36, 4), (1.5, 30, 5), (4, 35, 5), (2.5, 32, 4), (1, 35, 5), (6, 30, 4)], f)

    def f(m, v, t):
        return (f'Un corpo di {n(m)} kg che va a {n(v)} m/s si ferma in {n(t)} s. Quanto vale la forza media che lo ferma?', m * v / t, 'N',
                [m * v * t, m * v, m * v * v / 2], f'La forza media è la variazione di quantità di moto divisa per il tempo: {n(m * v)} : {n(t)} = {n(m * v / t)} N.',
                [f'Δp = {n(m)} · {n(v)} = {n(m * v)} kg·m/s.', f'{n(m * v)} : {n(t)} = {n(m * v / t)} N.'])
    serie(A, [(0.4, 20, 0.1), (70, 10, 0.2), (0.15, 30, 0.05), (1000, 15, 3), (60, 5, 0.5), (2, 6, 0.4), (0.5, 8, 0.02), (80, 12, 0.3)], f)

    def f(m1, v1, m2):
        r = m1 * v1 / (m1 + m2)
        return (f'Un carrello di {m1} kg a {v1} m/s urta un carrello fermo di {m2} kg e i due restano attaccati. A che velocità proseguono?', r, 'm/s',
                [v1, v1 / 2, m1 * v1 / m2], f'La quantità di moto si conserva: {m1 * v1} kg·m/s si dividono su {m1 + m2} kg.', [f'Prima dell’urto: {m1} · {v1} = {m1 * v1}.', f'{m1 * v1} : {m1 + m2} = {n(r)} m/s.'])
    serie(A, [(2, 6, 4), (3, 8, 1), (4, 5, 6), (1, 10, 4), (5, 9, 10), (6, 4, 2), (2, 7, 5), (8, 3, 4)], f)

    def f(m1, m2, v2):
        r = m2 * v2 / m1
        return (f'Due persone ferme sui pattini si spingono. Quella di {m2} kg parte a {n(v2)} m/s: a che velocità si muove l’altra, di {m1} kg?', r, 'm/s',
                [v2, m1 * v2 / m2, v2 / 2], f'La quantità di moto totale resta zero: {m1} · v = {m2} · {n(v2)}, in versi opposti.', [f'{m2} · {n(v2)} = {n(m2 * v2)}.', f'{n(m2 * v2)} : {m1} = {n(r)} m/s.'])
    serie(A, [(60, 40, 3), (80, 60, 2), (50, 75, 2), (90, 45, 4), (70, 56, 2.5), (48, 60, 2), (64, 80, 1.6)], f)

    def f(m1, m2):
        r = (m1 - m2) / (m1 + m2) * 10
        return (f'Due masse di {m1} kg e {m2} kg pendono ai capi di una fune che passa su una carrucola ideale. Con quale accelerazione si muovono (g = 10 m/s²)?', r, 'm/s²',
                [10, 10 * m2 / m1, (m1 - m2) * 10 / m1], f'La forza che muove tutto è la differenza dei pesi, {(m1 - m2) * 10} N, su {m1 + m2} kg.', [f'({m1} − {m2}) · 10 = {(m1 - m2) * 10} N.', f'{(m1 - m2) * 10} : {m1 + m2} = {n(r)}.'])
    serie(A, [(3, 2), (6, 4), (5, 3), (7, 3), (9, 1), (11, 9), (3, 1), (13, 7)], f)

    def f(P, k):
        return (f'Un satellite pesa {P} N sulla superficie della Terra. Quanto pesa a una distanza dal centro pari a {k} raggi terrestri?', P / k ** 2, 'N',
                [P / k, P * k, P / k ** 3], f'La forza di gravità dipende dall’inverso del quadrato della distanza: {P} : {k}² = {n(P / k ** 2)} N.', [f'{k}² = {k * k}.', f'{P} : {k * k} = {n(P / k ** 2)}.'])
    serie(A, [(900, 3), (800, 2), (1600, 4), (5000, 5), (1200, 2), (3600, 3), (7200, 6)], f)

    quiz(A, [
        ('Un camion urta un’auto. Le forze che si scambiano nell’urto sono:', 'Uguali in modulo, ma l’auto subisce un’accelerazione maggiore',
         ['Più grande quella sull’auto, perché ha una massa minore', 'Più grande quella sul camion, perché ha una massa maggiore', 'Uguali in modulo, e quindi le accelerazioni sono uguali', 'Più grande quella del veicolo che andava più veloce'],
         'Azione e reazione hanno sempre lo stesso modulo. A parità di forza accelera di più chi ha meno massa.'),
        ('Perché l’airbag riduce i danni in un incidente?', 'Allunga il tempo di arresto e quindi riduce la forza',
         ['Riduce la quantità di moto del corpo prima dell’urto', 'Riduce il tempo di arresto e quindi l’energia', 'Aumenta la forza ma la applica per meno tempo', 'Aumenta la massa del corpo e quindi l’inerzia'],
         'La variazione di quantità di moto è la stessa: distribuita su un tempo più lungo richiede una forza più piccola.'),
        ('Una persona è su una bilancia in un ascensore che scende a velocità costante. La bilancia segna:', 'Il suo peso normale', ['Meno del suo peso', 'Più del suo peso', 'Zero', 'Un valore che cala mentre l’ascensore scende'],
         'A velocità costante l’accelerazione è zero: la spinta della bilancia equilibra esattamente il peso.'),
        ('Un’astronauta in orbita sembra senza peso perché:', 'Cade insieme alla stazione, con la stessa accelerazione',
         ['La gravità terrestre lassù è praticamente nulla', 'La gravità della Terra è annullata da quella del Sole', 'Nel vuoto i corpi non hanno né peso né massa', 'La forza centrifuga è più grande del suo peso'],
         'A 400 km di quota la gravità è ancora circa il 90% di quella a terra. Astronauta e stazione cadono insieme, senza premersi a vicenda.'),
        ('Una cassa ferma viene spinta con 50 N ma non si muove. La forza d’attrito vale:', '50 N', ['0 N', 'Meno di 50 N', 'Più di 50 N', 'Quanto il peso della cassa'],
         'La cassa è in equilibrio: l’attrito statico si adegua alla spinta fino al suo valore massimo.'),
        ('Un paracadutista scende a velocità costante. La forza dell’aria:', 'È uguale al suo peso', ['È minore del suo peso', 'È maggiore del suo peso', 'È nulla', 'Aumenta a ogni metro di discesa'],
         'Velocità costante vuol dire risultante nulla: l’aria spinge verso l’alto quanto la gravità tira verso il basso.'),
        ('Per svitare un bullone duro si usa una chiave più lunga perché:', 'Con la stessa forza si ottiene un momento maggiore',
         ['Con la stessa forza si compie un lavoro maggiore', 'La forza della mano aumenta con la lunghezza', 'L’attrito del bullone diminuisce con la lunghezza', 'La massa della chiave aiuta a girare il bullone'],
         'Il momento è forza per braccio: raddoppiando il braccio basta metà forza.'),
        ('Su un corpo agisce una sola forza costante. Il corpo:', 'Si muove con accelerazione costante', ['Si muove con velocità costante', 'Resta fermo in equilibrio', 'Si muove con accelerazione che cresce', 'Rallenta fino a fermarsi'],
         'F = ma: a forza costante corrisponde accelerazione costante, e la velocità continua a cambiare.'),
    ])

    # ================================================================ energia
    A = 'energia'

    def f(k, x):
        E = k * (x / 100) ** 2 / 2
        return (f'Una molla con k = {k} N/m è compressa di {x} cm. Quanta energia elastica contiene?', E, 'J',
                [2 * E, k * x / 100, E * 4], f'E = ½kx² = ½ · {k} · {n(x / 100)}² = {n(E)} J.', [f'{x} cm = {n(x / 100)} m.', f'½ · {k} · {n((x / 100) ** 2, 4)} = {n(E)}.'])
    serie(A, [(200, 10), (400, 5), (100, 20), (800, 10), (500, 20), (50, 40), (1000, 6), (300, 20)], f)

    def f(m, k, x):
        v = x / 100 * math.sqrt(k / m)
        return (f'Una molla con k = {k} N/m, compressa di {x} cm, lancia una pallina di {n(m)} kg su un piano liscio. Con quale velocità parte la pallina?', v, 'm/s',
                [v * v, v / 2, v * 2], f'Tutta l’energia elastica diventa cinetica: ½kx² = ½mv², quindi v = x√(k/m) = {n(v)} m/s.',
                [f'k/m = {n(k / m)}, con radice {n(math.sqrt(k / m))}.', f'{n(x / 100)} · {n(math.sqrt(k / m))} = {n(v)}.'])
    serie(A, [(0.5, 200, 10), (0.1, 90, 10), (0.25, 100, 20), (2, 800, 15), (0.04, 100, 6), (1, 400, 20), (0.2, 80, 25), (0.5, 450, 10)], f)

    def f(v0, h):
        v = math.sqrt(v0 * v0 + 20 * h)
        return (f'Uno skateboard va a {n(v0)} m/s in cima a una rampa liscia alta {n(h)} m. Che velocità ha in fondo (g = 10 m/s²)?', v, 'm/s',
                [math.sqrt(20 * h), v0 + math.sqrt(20 * h), v0 + 10 * h], f'L’energia persa in altezza si aggiunge a quella che aveva già: v² = {n(v0)}² + 2 · 10 · {n(h)} = {n(v * v)}.',
                [f'{n(v0 * v0)} + {n(20 * h)} = {n(v * v)}.', f'La radice è {n(v)} m/s.'])
    serie(A, [(3, 0.8), (6, 3.2), (4, 1), (5, 1.2), (2, 2.25), (5, 7), (8, 1.8), (7, 1.6)], f)

    def f(m, h, v):
        r = m * 10 * h - m * v * v / 2
        return (f'Un bambino di {m} kg scende da uno scivolo alto {n(h)} m e arriva in fondo a {v} m/s. Quanta energia si è persa per l’attrito (g = 10 m/s²)?', r, 'J',
                [m * 10 * h, m * v * v / 2, m * 10 * h + m * v * v / 2], f'Si confrontano l’energia in alto, {n(m * 10 * h)} J, e quella in fondo, {n(m * v * v / 2)} J: mancano {n(r)} J.',
                [f'In alto: {m} · 10 · {n(h)} = {n(m * 10 * h)} J.', f'In fondo: ½ · {m} · {v}² = {n(m * v * v / 2)} J.', f'La differenza è {n(r)} J.'])
    serie(A, [(20, 2, 4), (25, 3, 6), (30, 2.5, 5), (18, 1.8, 4), (24, 4, 8), (22, 2, 5), (15, 3, 4), (28, 1.5, 3)], f)

    def f(F, v):
        return (f'Un’auto va a {v} m/s costanti contro resistenze di {F} N in tutto. Quanta potenza deve dare il motore?', F * v / 1000, 'kW',
                [F / v, F * v / 500, F * v / 2000], f'A velocità costante la spinta è uguale alle resistenze: P = F · v = {F} · {v} = {n(F * v)} W.', [f'{F} · {v} = {n(F * v)} W.', f'Sono {n(F * v / 1000)} kW.'])
    serie(A, [(500, 20), (400, 25), (600, 30), (800, 15), (350, 20), (450, 40), (700, 10), (900, 25)], f)

    def f(m, piani, t):
        h = piani * 3
        return (f'Una persona di {m} kg sale {piani} piani da 3 m in {t} s. Quale potenza media sviluppa contro la gravità (g = 10 m/s²)?', m * 10 * h / t, 'W',
                [m * h / t, m * 10 * h, m * 10 * piani / t], f'Il lavoro è {m} · 10 · {h} = {m * 10 * h} J, in {t} s.', [f'Dislivello: {piani} · 3 = {h} m.', f'{m * 10 * h} : {t} = {n(m * 10 * h / t)} W.'])
    serie(A, [(60, 4, 40), (70, 2, 21), (50, 5, 30), (80, 3, 36), (65, 4, 60), (55, 6, 45), (75, 2, 15), (48, 5, 24)], f)

    def f(h, p, k):
        r = h * (p / 100) ** k
        rimb = 'un rimbalzo' if k == 1 else f'{k} rimbalzi'
        return (f'Una palla cade da {n(h)} m e a ogni rimbalzo conserva il {p}% dell’energia. A quale altezza arriva dopo {rimb}?', r, 'm',
                [h * p / 100 if k > 1 else h * (1 - p / 100), h * (1 - p / 100 * k) if p * k < 100 else h * p / 200, h / (k + 1)], f'L’altezza è proporzionale all’energia: si moltiplica per {n(p / 100)} a ogni rimbalzo.',
                [f'{n(h)} · {n(p / 100)}' + f' · {n(p / 100)}' * (k - 1) + '.', f'Arriva a {n(r)} m.'])
    serie(A, [(2, 80, 1), (4, 50, 2), (10, 60, 2), (1.5, 80, 1), (5, 80, 2), (8, 75, 1), (2, 50, 3), (10, 70, 2)], f)

    def f(F, x):
        return (f'Per tendere un arco la forza cresce in modo regolare da 0 a {F} N mentre la corda si sposta di {n(x)} m. Quanto lavoro si compie?', F * x / 2, 'J',
                [F * x, F / x, F * x / 4], f'La forza non è costante: nel grafico forza-spostamento il lavoro è l’area del triangolo, {F} · {n(x)} : 2.', [f'{F} · {n(x)} = {n(F * x)}.', f'La metà è {n(F * x / 2)} J.'])
    serie(A, [(200, 0.5), (150, 0.6), (120, 0.4), (300, 0.7), (180, 0.5), (250, 0.6), (100, 0.35)], f)

    def f(kcal, eta, m):
        r = kcal * 4200 * eta / 100 / (m * 10)
        return (f'Una barretta fornisce {kcal} kcal e i muscoli ne trasformano in lavoro il {eta}%. Di quanti metri potrebbe salire una persona di {m} kg (1 kcal = 4200 J, g = 10 m/s²)?', r, 'm',
                [r * 100 / eta, r / 4.2, r * 2], f'Il lavoro utile è {n(kcal * 4200 * eta / 100)} J e ogni metro ne costa {m * 10}.',
                [f'{kcal} · 4200 · {n(eta / 100)} = {n(kcal * 4200 * eta / 100)} J.', f'{n(kcal * 4200 * eta / 100)} : {m * 10} = {n(r)} m.'])
    serie(A, [(100, 20, 70), (150, 20, 60), (200, 25, 75), (50, 20, 60), (120, 25, 60), (250, 20, 70), (80, 25, 70)], f)

    quiz(A, [
        ('Un’auto e un camion hanno la stessa energia cinetica. Chi ha la quantità di moto maggiore?', 'Il camion, perché ha la massa maggiore',
         ['L’auto, perché ha la velocità maggiore', 'Nessuno dei due: è uguale come l’energia', 'L’auto, perché ha la massa minore', 'Non si può sapere senza conoscere la strada'],
         'E = p²/(2m), quindi a parità di energia p cresce con la radice della massa.'),
        ('Una rampa lunga e poco ripida, rispetto a una corta e ripida, per portare una cassa alla stessa altezza senza attrito richiede:', 'Meno forza e lo stesso lavoro',
         ['Meno forza e meno lavoro', 'Più forza e lo stesso lavoro', 'La stessa forza e meno lavoro', 'Meno forza e più lavoro'],
         'Il lavoro contro la gravità dipende solo dal dislivello; la rampa lo distribuisce su più metri.'),
        ('Una persona tiene ferma una valigia pesante per un minuto. Il lavoro fatto sulla valigia è:', 'Nullo, perché la valigia non si sposta',
         ['Pari al peso per un minuto', 'Positivo, perché i muscoli si stancano', 'Negativo, perché il peso tira in basso', 'Pari al peso per l’altezza da terra'],
         'Senza spostamento non c’è lavoro sulla valigia. I muscoli consumano energia per restare contratti, che diventa calore.'),
        ('Il lavoro della forza centripeta su un corpo in moto circolare uniforme è:', 'Nullo, perché la forza è perpendicolare allo spostamento',
         ['Positivo, perché la forza agisce in continuazione', 'Negativo, perché la forza è diretta verso il centro', 'Pari all’energia cinetica a ogni giro completo', 'Nullo, perché la forza centripeta non esiste davvero'],
         'La forza cambia la direzione della velocità ma non il suo modulo: l’energia cinetica resta uguale.'),
        ('Un’auto frena fino a fermarsi. La sua energia cinetica:', 'Diventa soprattutto calore nei freni', ['Scompare quando l’auto si ferma', 'Diventa energia potenziale dell’auto', 'Resta nell’auto come inerzia', 'Diventa quantità di moto della strada'],
         'L’energia totale si conserva: qui si trasforma in energia termica di freni, gomme e asfalto.'),
        ('Due palline uguali scendono da due scivoli lisci diversi ma con lo stesso dislivello. In fondo hanno:', 'La stessa velocità',
         ['Velocità maggiore su quello più lungo', 'Velocità maggiore su quello più ripido', 'La stessa velocità solo se partono insieme', 'Velocità diverse, ma lo stesso tempo di discesa'],
         'Senza attrito conta solo la differenza di altezza. Il tempo di discesa invece può essere diverso.'),
        ('Un pendolo oscilla senza attrito. Nel punto più basso:', 'L’energia cinetica è massima', ['L’energia potenziale è massima', 'L’energia totale è massima', 'L’energia cinetica è nulla', 'L’energia totale è nulla'],
         'L’energia totale è sempre la stessa; in basso è quasi tutta cinetica.'),
        ('In un urto in cui due corpi restano attaccati:', 'La quantità di moto si conserva e l’energia cinetica no',
         ['L’energia cinetica si conserva e la quantità di moto no', 'Si conservano tutte e due', 'Non si conserva nessuna delle due', 'Si conservano solo se le masse sono uguali'],
         'Una parte dell’energia cinetica deforma e scalda i corpi. La quantità di moto resta uguale se non ci sono forze esterne.'),
    ])

    # ================================================================= fluidi
    A = 'fluidi'

    def f(P, S):
        rho = 1000 * P / S
        return (f'Un corpo pesa {n(P)} N in aria e {n(P - S)} N immerso in acqua. Quanto vale la sua densità (acqua: 1000 kg/m³)?', rho, 'kg/m³',
                [1000 * P / (P - S), 1000 * S / P, 1000 * (P - S) / S], f'La spinta di Archimede è {n(S)} N, cioè il peso di un ugual volume d’acqua: il corpo è {n(P / S)} volte più denso.',
                [f'Spinta: {n(P)} − {n(P - S)} = {n(S)} N.', f'{n(P)} : {n(S)} · 1000 = {n(rho)}.'])
    serie(A, [(27, 10), (20, 8), (30, 4), (15, 6), (50, 20), (78, 10), (12, 5), (36, 12)], f)

    def f(m, V):
        P, S = m * 10, V / 1000 * 1000 * 10
        return (f'Un sasso di {n(m)} kg e volume {n(V)} L è immerso in acqua. Quale forza serve per tenerlo sospeso (g = 10 m/s²)?', P - S, 'N',
                [P, S, P + S], f'Al peso, {n(P)} N, si toglie la spinta di Archimede, {n(S)} N.', [f'Spinta: il peso di {n(V)} kg d’acqua, {n(S)} N.', f'{n(P)} − {n(S)} = {n(P - S)} N.'])
    serie(A, [(5, 2), (8, 3), (12, 4.5), (3, 1.2), (20, 8), (2.5, 1), (15, 5), (6, 2.2)], f)

    def f(v, d1, d2):
        r = v * (d1 / d2) ** 2
        return (f'L’acqua scorre a {n(v)} m/s in un tubo di diametro {n(d1)} cm, che poi si restringe a {n(d2)} cm. Quale velocità ha nella parte stretta?', r, 'm/s',
                [v * d1 / d2, v * d2 / d1, v], f'La portata non cambia e la sezione dipende dal quadrato del diametro: la velocità aumenta di ({n(d1)} : {n(d2)})² volte.',
                [f'{n(d1)} : {n(d2)} = {n(d1 / d2)}; al quadrato {n((d1 / d2) ** 2)}.', f'{n(v)} · {n((d1 / d2) ** 2)} = {n(r)} m/s.'])
    serie(A, [(1, 4, 2), (0.5, 6, 2), (2, 3, 1.5), (0.2, 10, 2), (0.8, 5, 2), (1.5, 6, 3), (0.4, 8, 2), (3, 2, 1)], f)

    def f(v1, v2):
        r = 500 * (v2 ** 2 - v1 ** 2)
        return (f'In un tubo orizzontale l’acqua passa da {n(v1)} m/s a {n(v2)} m/s. Di quanto scende la pressione (ρ = 1000 kg/m³, fluido ideale)?', r, 'Pa',
                [1000 * (v2 - v1), 500 * (v2 - v1) ** 2, 1000 * (v2 ** 2 - v1 ** 2)], f'Per Bernoulli Δp = ½ρ(v₂² − v₁²) = 500 · ({n(v2 ** 2)} − {n(v1 ** 2)}) = {n(r)} Pa.',
                [f'{n(v2 ** 2)} − {n(v1 ** 2)} = {n(v2 ** 2 - v1 ** 2)}.', f'500 · {n(v2 ** 2 - v1 ** 2)} = {n(r)}.'])
    serie(A, [(1, 3), (2, 4), (1, 2), (2, 6), (3, 5), (0.5, 1.5), (1, 5), (4, 6)], f)

    def f(nome, k):
        return (f'Il raggio di un vaso si riduce a {nome} del valore iniziale. A parità di differenza di pressione, quale percentuale della portata iniziale resta (legge di Poiseuille)?', k ** 4 * 100, '%',
                [k * 100, k ** 2 * 100, k ** 3 * 100], f'La portata dipende dalla quarta potenza del raggio: {n(k)}⁴ = {n(k ** 4, 4)}.', [f'{n(k)}² = {n(k ** 2)}.', f'Ancora al quadrato: {n(k ** 4, 4)}, cioè {n(k ** 4 * 100)}%.'])
    serie(A, [('metà', 0.5), ('9 decimi', 0.9), ('4 quinti', 0.8), ('7 decimi', 0.7), ('3 quinti', 0.6), ('un quinto', 0.2)], f)

    def f(h1, rho):
        r = h1 * rho
        return (f'In un tubo a U, da una parte ci sono {n(h1)} cm di un liquido di densità {n(rho)} g/cm³ sopra l’acqua. Quale altezza d’acqua lo equilibra dall’altra parte?', r, 'cm',
                [h1, h1 / rho, h1 * (1 - rho) if rho < 1 else h1 / 2], f'Alla stessa quota le pressioni sono uguali: {n(rho)} · {n(h1)} = 1 · h.', ['La pressione è ρgh, e g si semplifica.', f'{n(rho)} · {n(h1)} = {n(r)} cm.'])
    serie(A, [(20, 0.8), (10, 0.9), (30, 0.7), (25, 0.92), (15, 0.8), (40, 0.75), (50, 0.68), (12, 0.85)], f)

    def f(atm):
        r = (atm - 1) * 10
        return (f'A quale profondità in acqua la pressione totale è {atm} volte quella atmosferica? (10 m d’acqua valgono 1 atm)', r, 'm',
                [atm * 10, (atm + 1) * 10, r / 2], f'Un’atmosfera la fa già l’aria: {"l’altra viene" if atm == 2 else f"le altre {atm - 1} vengono"} dall’acqua.', [f'{atm} − 1 = {atm - 1}.', f'{atm - 1} · 10 = {r} m.'])
    serie(A, [(3,), (2,), (4,), (5,), (6,), (11,), (8,)], f)

    def f(bat, ml):
        r = bat * ml / 1000
        return (f'Un cuore batte {bat} volte al minuto e a ogni battito spinge {ml} mL di sangue. Quanti litri al minuto pompa?', r, 'L/min',
                [bat * ml / 60, ml / bat, r * 60 / 100], f'La portata è frequenza per volume di ogni battito: {bat} · {ml} = {bat * ml} mL.', [f'{bat} · {ml} = {n(bat * ml)} mL al minuto.', f'Sono {n(r)} L.'])
    serie(A, [(70, 70), (60, 80), (75, 60), (80, 75), (120, 90), (65, 80), (150, 100), (50, 90)], f)

    def f(h):
        r = 1050 * 10 * h / 100 / 1000
        return (f'Di quanto è maggiore la pressione del sangue in un punto {h} cm più in basso del cuore, con la persona in piedi (ρ = 1050 kg/m³, g = 10 m/s²)?', r, 'kPa',
                [r * 10, r / 10, r * 2], f'Si aggiunge la pressione della colonna di sangue: ρgh = 1050 · 10 · {n(h / 100)} = {n(r * 1000)} Pa.', [f'{h} cm = {n(h / 100)} m.', f'{n(r * 1000)} Pa = {n(r)} kPa.'])
    serie(A, [(120,), (100,), (80,), (60,), (40,), (20,), (130,)], f)

    quiz(A, [
        ('In un’arteria ristretta da una placca, nel tratto stretto il sangue ha:', 'Velocità maggiore e pressione minore',
         ['Velocità maggiore e pressione maggiore', 'Velocità minore e pressione maggiore', 'Velocità minore e pressione minore', 'La stessa velocità e pressione minore'],
         'La portata si conserva, quindi dove il vaso è stretto il sangue corre di più; per Bernoulli lì la pressione scende.'),
        ('Nei capillari il sangue scorre lentamente, anche se ogni capillare è strettissimo, perché:', 'La loro sezione totale è molto più grande di quella dell’aorta',
         ['La sezione di ciascuno è molto più grande di quella dell’aorta', 'La pressione nei capillari è più alta che nelle arterie', 'La portata totale nei capillari è molto più piccola', 'Il sangue nei capillari è meno denso che nelle arterie'],
         'I capillari sono miliardi e in parallelo: conta la somma delle sezioni. La lentezza lascia tempo agli scambi.'),
        ('Un cubetto di ghiaccio galleggia in un bicchiere d’acqua pieno. Quando si scioglie, il livello:', 'Resta uguale', ['Sale e l’acqua trabocca', 'Scende un poco', 'Sale solo se il ghiaccio è grande', 'Scende e poi risale'],
         'Il ghiaccio sposta un volume d’acqua che pesa quanto lui: sciogliendosi diventa proprio quel volume.'),
        ('Una nave passa dal fiume al mare, dove l’acqua è più densa. La nave:', 'Affonda un po’ di meno', ['Affonda un po’ di più', 'Resta immersa allo stesso modo', 'Riceve una spinta più grande', 'Diventa più leggera'],
         'La spinta deve sempre uguagliare il peso: con acqua più densa basta spostarne un volume minore.'),
        ('Due sfere dello stesso volume, una di ferro e una di alluminio, sono immerse completamente in acqua. La spinta di Archimede è:', 'Uguale per tutte e due',
         ['Maggiore sulla sfera di ferro', 'Maggiore sulla sfera di alluminio', 'Nulla, perché affondano tutte e due', 'Maggiore su quella che sta più in basso'],
         'La spinta dipende dal volume di liquido spostato, non dal materiale del corpo.'),
        ('Perché si può bere con una cannuccia?', 'La pressione atmosferica spinge il liquido dove la pressione è minore',
         ['La bocca vuota attira il liquido verso l’alto con una forza a distanza', 'Il liquido diventa meno denso dell’aria nella cannuccia', 'La pressione nella bocca diventa più alta di quella esterna', 'La gravità spinge il liquido verso l’alto nella cannuccia'],
         'Aspirando si abbassa la pressione nella cannuccia: a spingere su il liquido è l’aria intorno al bicchiere.'),
        ('Un torchio idraulico moltiplica la forza. Il lavoro:', 'Resta uguale, perché il pistone grande si sposta di meno',
         ['Aumenta nello stesso rapporto della forza', 'Diminuisce nello stesso rapporto della forza', 'Resta uguale, perché i due pistoni si spostano allo stesso modo', 'Aumenta, perché la pressione sul pistone grande è maggiore'],
         'La pressione è la stessa sui due pistoni. Il volume spostato è uguale, quindi il pistone largo fa poca strada.'),
        ('Una goccia d’acqua è quasi sferica perché:', 'La tensione superficiale riduce al minimo la superficie',
         ['La gravità schiaccia l’acqua in modo uniforme', 'La pressione dell’aria è uguale in tutte le direzioni', 'La viscosità impedisce all’acqua di scorrere', 'La spinta di Archimede agisce da tutte le parti'],
         'Le molecole si attirano e la superficie si comporta come una pellicola tesa. A parità di volume la sfera ha la superficie più piccola.'),
    ])

    # ========================================================= termodinamica
    A = 'termodinamica'

    def f(m, dt):
        r = m * (334 + 4.2 * dt)
        return (f'Quanto calore serve per trasformare {n(m)} kg di ghiaccio a 0 °C in acqua a {dt} °C (calore latente 334 kJ/kg, c = 4,2 kJ/(kg·K))?', r, 'kJ',
                [m * 334, m * 4.2 * dt, m * (334 - 4.2 * dt)], f'Prima si fonde il ghiaccio, {n(m * 334)} kJ, poi si scalda l’acqua, {n(m * 4.2 * dt)} kJ.',
                [f'Fusione: {n(m)} · 334 = {n(m * 334)} kJ.', f'Riscaldamento: {n(m)} · 4,2 · {dt} = {n(m * 4.2 * dt)} kJ.', f'In tutto {n(r)} kJ.'])
    serie(A, [(1, 20), (2, 10), (0.5, 40), (3, 30), (1, 50), (0.2, 25), (2, 60), (1.5, 20)], f)

    def f(V, t1, t2):
        r = V * (t2 + 273) / (t1 + 273)
        return (f'Un gas occupa {n(V)} L a {t1} °C. Quale volume occupa a {t2} °C, se la pressione non cambia (0 °C = 273 K)?', r, 'L',
                [V * t2 / t1, V * (t1 + 273) / (t2 + 273), V], f'A pressione costante il volume è proporzionale alla temperatura in kelvin: {t1 + 273} K e {t2 + 273} K.',
                [f'{t2 + 273} : {t1 + 273} = {n((t2 + 273) / (t1 + 273))}.', f'Il volume diventa {n(r)} L.'])
    serie(A, [(3, 27, 127), (2, 27, 327), (6, 27, 77), (4, 127, 227), (5, 27, 177), (9, 27, 227), (8, 127, 27)], f)

    def f(p, t1, t2):
        r = p * (t2 + 273) / (t1 + 273)
        return (f'Una bombola chiusa contiene gas a {n(p)} atm e {t1} °C. Che pressione ha a {t2} °C (0 °C = 273 K)?', r, 'atm',
                [p * t2 / t1, p * (t1 + 273) / (t2 + 273), p], f'A volume costante la pressione è proporzionale alla temperatura in kelvin: da {t1 + 273} K a {t2 + 273} K.',
                [f'{t2 + 273} : {t1 + 273} = {n((t2 + 273) / (t1 + 273))}.', f'La pressione diventa {n(r)} atm.'])
    serie(A, [(3, 27, 127), (6, 27, 77), (12, 27, 52), (2, 27, 177), (4, 127, 27), (10, 27, 87), (1.5, 27, 327)], f)

    def f(p1, p2, v1, v2):
        r = (p2 - p1) * (v2 - v1) * 100
        return (f'Un gas compie un ciclo che nel piano p-V è un rettangolo: pressione fra {p1} · 10⁵ Pa e {p2} · 10⁵ Pa, volume fra {v1} L e {v2} L. Quanto vale il lavoro in un ciclo?', r, 'J',
                [p2 * (v2 - v1) * 100, p1 * (v2 - v1) * 100, p2 * v2 * 100], f'Il lavoro del ciclo è l’area del rettangolo: {p2 - p1} · 10⁵ Pa per {v2 - v1} · 10⁻³ m³.',
                [f'Δp = {p2 - p1} · 10⁵ Pa.', f'ΔV = {v2 - v1} L = {v2 - v1} · 10⁻³ m³.', f'Il prodotto è {n(r)} J.'])
    serie(A, [(1, 3, 2, 5), (2, 5, 1, 3), (1, 2, 4, 10), (1, 4, 1, 2), (2, 6, 2, 4), (3, 5, 1, 6), (1, 5, 3, 5)], f)

    def f(k, S, dT, L):
        r = k * S * dT / (L / 100)
        return (f'Un vetro di {n(S)} m², spesso {n(L)} cm, separa due facce a temperature che differiscono di {dT} °C. Quanto calore passa ogni secondo (conducibilità {n(k)} W/(m·K))?', r, 'W',
                [r / 100, k * S * dT, r / 2], f'P = kSΔT/L = {n(k)} · {n(S)} · {dT} : {n(L / 100)} = {n(r)} W.', [f'{n(L)} cm = {n(L / 100, 4)} m.', f'{n(k * S * dT)} : {n(L / 100, 4)} = {n(r)}.'])
    serie(A, [(1, 2, 10, 0.5), (0.8, 1.5, 5, 0.6), (1, 1, 15, 0.5), (0.8, 2, 10, 0.4), (1, 3, 8, 0.6), (0.9, 2, 5, 0.3)], f)

    def f(kj):
        r = kj / 2.4
        return (f'Ogni grammo di sudore che evapora porta via 2,4 kJ. Quanti grammi devono evaporare per smaltire {kj} kJ?', r, 'g',
                [kj * 2.4, r / 10, r * 10], f'Si divide il calore da smaltire per quello che porta via un grammo: {kj} : 2,4 = {n(r)} g.', ['Il calore si toglie solo se il sudore evapora.', f'{kj} : 2,4 = {n(r)}.'])
    serie(A, [(120,), (480,), (600,), (240,), (960,), (1200,), (360,)], f)

    def f(Q1, eta):
        return (f'Una macchina termica con rendimento del {eta}% assorbe {n(Q1)} J a ogni ciclo. Quanto calore cede alla sorgente fredda?', Q1 * (1 - eta / 100), 'J',
                [Q1 * eta / 100, Q1, Q1 * (1 + eta / 100)], f'Il {eta}% diventa lavoro, il resto si cede: {n(Q1)} − {n(Q1 * eta / 100)} = {n(Q1 * (1 - eta / 100))} J.',
                [f'Lavoro: {n(Q1 * eta / 100)} J.', f'{n(Q1)} − {n(Q1 * eta / 100)} = {n(Q1 * (1 - eta / 100))}.'])
    serie(A, [(800, 25), (500, 30), (1200, 40), (2000, 35), (600, 20), (900, 45), (1500, 28), (400, 15)], f)

    def f(t1, t2):
        r = (1 - (t2 + 273) / (t1 + 273)) * 100
        return (f'Qual è il rendimento massimo di una macchina termica che lavora fra {t1} °C e {t2} °C (0 °C = 273 K)?', r, '%',
                [(1 - t2 / t1) * 100, (t2 + 273) / (t1 + 273) * 100, r / 2], f'Il limite è quello di Carnot, con le temperature in kelvin: 1 − {t2 + 273} : {t1 + 273}.',
                [f'{t2 + 273} : {t1 + 273} = {n((t2 + 273) / (t1 + 273))}.', f'Il rendimento è {n(r)}%.'])
    serie(A, [(227, 27), (327, 27), (127, 27), (477, 27), (527, 127), (727, 27), (102, 27)], f)

    def f(Q, T):
        r = Q / T
        return (f'Un corpo mantenuto a {T} K riceve lentamente {n(Q)} J di calore. Di quanto aumenta la sua entropia?', r, 'J/K',
                [Q * T / 1000, T / Q, r * 2], f'A temperatura costante ΔS = Q/T = {n(Q)} : {T} = {n(r)} J/K.', ['ΔS = Q/T, con T in kelvin.', f'{n(Q)} : {T} = {n(r)}.'])
    serie(A, [(600, 300), (1200, 400), (900, 300), (1500, 250), (2730, 273), (750, 500), (3000, 400)], f)

    def f(Q2, L):
        return (f'Un frigorifero toglie {Q2} J dall’interno usando {L} J di energia elettrica. Quanto calore cede alla cucina?', Q2 + L, 'J',
                [Q2 - L, Q2, L], f'L’energia si conserva: alla cucina arrivano il calore tolto e il lavoro speso, {Q2} + {L}.', ['Il frigorifero non distrugge calore, lo sposta.', f'{Q2} + {L} = {Q2 + L} J.'])
    serie(A, [(300, 100), (500, 150), (240, 80), (450, 120), (600, 250), (350, 90), (800, 200)], f)

    quiz(A, [
        ('Si lascia aperto lo sportello di un frigorifero in una stanza chiusa. Con il passare del tempo la stanza:', 'Si scalda, perché il motore aggiunge energia',
         ['Si raffredda, perché esce l’aria fredda', 'Resta uguale, perché calore tolto e ceduto sono uguali', 'Si raffredda finché il motore è acceso', 'Si scalda solo vicino al frigorifero e altrove si raffredda'],
         'Il calore ceduto dietro è quello tolto davanti più il lavoro del motore: nel complesso la stanza riceve energia.'),
        ('Un pavimento di piastrelle sembra più freddo di un tappeto alla stessa temperatura perché:', 'Le piastrelle portano via calore dal piede più in fretta',
         ['Le piastrelle hanno una temperatura più bassa', 'Il tappeto produce calore quando lo si calpesta', 'Le piastrelle hanno un calore specifico più alto', 'Il tappeto cede calore al piede più in fretta'],
         'Il corpo sente il calore che perde, non la temperatura dell’oggetto. La ceramica conduce meglio del tessuto.'),
        ('Una scottatura da vapore a 100 °C è più grave di una da acqua a 100 °C perché il vapore:', 'Condensando cede anche il calore latente',
         ['Ha una temperatura più alta dell’acqua', 'Ha un calore specifico più alto dell’acqua', 'Resta più a lungo a contatto con la pelle', 'Conduce il calore meglio dell’acqua'],
         'Un grammo di vapore che condensa cede circa 2260 J, prima ancora di raffreddarsi.'),
        ('Vicino al mare le temperature cambiano meno che nell’entroterra perché l’acqua:', 'Ha un calore specifico molto alto', ['Ha un calore specifico molto basso', 'Riflette quasi tutta la luce del Sole', 'Ha sempre la stessa temperatura', 'Conduce il calore meglio delle rocce'],
         'Per scaldarla o raffreddarla di un grado serve molta energia: il mare accumula e restituisce calore lentamente.'),
        ('Un gas perfetto si espande a temperatura costante. La sua energia interna:', 'Non cambia', ['Aumenta', 'Diminuisce', 'Dipende dal lavoro compiuto', 'Diventa zero'],
         'Per un gas perfetto l’energia interna dipende solo dalla temperatura: il calore assorbito diventa tutto lavoro.'),
        ('Gonfiando in fretta una gomma con la pompa, la pompa si scalda soprattutto perché:', 'Il lavoro di compressione aumenta l’energia interna dell’aria',
         ['L’aria cede calore quando entra nella gomma', 'L’aria compressa ha meno energia interna di prima', 'La mano che spinge trasmette calore al metallo della pompa', 'La pressione della gomma spinge indietro il calore'],
         'La compressione è così rapida che il calore non fa in tempo a uscire: il lavoro scalda l’aria.'),
        ('Perché nessun motore può trasformare in lavoro tutto il calore che riceve in un ciclo?', 'Una parte deve essere ceduta a una sorgente più fredda',
         ['Gli attriti non si possono eliminare del tutto', 'L’energia totale non si conserva in un ciclo', 'I metalli del motore si dilatano con il calore', 'Il calore specifico dei gas cambia con la temperatura'],
         'È il secondo principio: vale anche per una macchina ideale senza attriti.'),
        ('Due corpi hanno la stessa temperatura. Messi a contatto:', 'Non si scambiano calore', ['Quello più grande cede calore', 'Quello più piccolo cede calore', 'Quello con più energia interna cede calore', 'Quello con più calore specifico cede calore'],
         'A decidere il passaggio di calore è solo la differenza di temperatura, non la quantità di energia contenuta.'),
    ])

    # ============================================================ elettricità
    A = 'elettricita'

    def f(R1, R2, R3):
        p = R2 * R3 / (R2 + R3)
        return (f'Una resistenza di {R1} Ω è in serie a due resistenze di {R2} Ω e {R3} Ω in parallelo fra loro. Quanto vale la resistenza totale?', R1 + p, 'Ω',
                [R1 + R2 + R3, p, R1 * p / (R1 + p)], f'Il parallelo vale {n(p)} Ω e si somma a {R1} Ω.', [f'{R2} · {R3} : ({R2} + {R3}) = {n(p)} Ω.', f'{R1} + {n(p)} = {n(R1 + p)} Ω.'])
    serie(A, [(4, 6, 3), (10, 20, 20), (5, 12, 6), (8, 15, 10), (2, 30, 6), (7, 4, 12), (3, 10, 40), (6, 9, 18)], f)

    def f(V, R1, R2):
        r = V * R1 / (R1 + R2)
        return (f'Due resistenze di {R1} Ω e {R2} Ω sono in serie con una batteria da {V} V. Quale tensione c’è ai capi di quella da {R1} Ω?', r, 'V',
                [V * R2 / (R1 + R2), V, V / 2], f'La corrente è la stessa, {n(V / (R1 + R2))} A, e la tensione si divide in proporzione alle resistenze.',
                [f'I = {V} : {R1 + R2} = {n(V / (R1 + R2))} A.', f'{R1} · {n(V / (R1 + R2))} = {n(r)} V.'])
    serie(A, [(12, 4, 8), (9, 6, 3), (24, 10, 2), (6, 5, 10), (20, 15, 5), (12, 20, 40), (30, 7, 3), (18, 2, 7)], f)

    def f(E, R, r):
        i = E / (R + r)
        return (f'Una pila da {n(E)} V ha resistenza interna {n(r)} Ω ed è collegata a {n(R)} Ω. Quanta corrente passa?', i, 'A',
                [E / R, E / r, E * (R + r)], f'La resistenza interna si somma a quella esterna: {n(E)} : {n(R + r)} = {n(i)} A.', [f'{n(R)} + {n(r)} = {n(R + r)} Ω.', f'{n(E)} : {n(R + r)} = {n(i)}.'])
    serie(A, [(9, 4, 0.5), (12, 5.5, 0.5), (4.5, 4, 0.5), (6, 11, 1), (1.5, 2.8, 0.2), (12, 23, 1), (9, 17, 1), (24, 9, 1)], f)

    def f(C, V):
        E = C * 1e-6 * V * V / 2
        return (f'Un condensatore da {C} μF è carico a {n(V)} V. Quanta energia contiene?', E, 'J', [2 * E, C * V / 1e6, E / 2],
                f'E = ½CV² = ½ · {C} · 10⁻⁶ · {n(V)}² = {n(E)} J.', [f'{n(V)}² = {n(V * V)}.', f'½ · {C} · 10⁻⁶ · {n(V * V)} = {n(E)}.'])
    serie(A, [(100, 200), (50, 400), (32, 5000), (200, 100), (40, 3000), (80, 500), (20, 1000)], f)

    def f(c1, c2):
        r = c1 * c2 / (c1 + c2)
        return (f'Due condensatori da {c1} μF e {c2} μF sono collegati in serie. Quanto vale la capacità equivalente?', r, 'μF',
                [c1 + c2, abs(c1 - c2) or c1 / 4, (c1 + c2) / 2], f'In serie si sommano gli inversi: {c1} · {c2} : ({c1} + {c2}) = {n(r)} μF, meno del più piccolo.', [f'{c1} · {c2} = {c1 * c2}.', f'{c1 * c2} : {c1 + c2} = {n(r)}.'])
    serie(A, [(3, 6), (4, 12), (10, 15), (20, 5), (6, 12), (30, 60), (2, 8), (24, 8)], f)

    def f(F, k):
        r = F / k ** 2
        return (f'Due cariche si respingono con {n(F)} N. Quanto diventa la forza se la distanza diventa {k} volte più grande?', r, 'N', [F / k, F * k, F * k ** 2],
                f'La forza di Coulomb dipende dall’inverso del quadrato della distanza: {n(F)} : {k}² = {n(r)} N.', [f'{k}² = {k * k}.', f'{n(F)} : {k * k} = {n(r)}.'])
    serie(A, [(18, 3), (20, 2), (8, 4), (50, 5), (12, 2), (4.5, 3), (3.6, 6), (32, 4)], f)

    def f(R, kl, ks):
        r = R * kl / ks
        lung = 'della stessa lunghezza' if kl == 1 else f'{kl} volte più lungo'
        return (f'Un filo ha resistenza {n(R)} Ω. Quanto vale quella di un filo dello stesso materiale, {lung} e con sezione {ks} volte più grande?', r, 'Ω',
                [R * kl * ks, R * ks / kl, R * kl], f'La resistenza cresce con la lunghezza e diminuisce con la sezione: {n(R)} · {kl} : {ks} = {n(r)} Ω.', ['R = ρL/S.', f'{n(R)} · {kl} : {ks} = {n(r)}.'])
    serie(A, [(6, 3, 2), (10, 2, 4), (12, 1, 3), (8, 5, 2), (20, 3, 5), (4, 6, 3), (15, 2, 6)], f)

    def f(mV, nm):
        r = mV / nm
        return (f'Fra le due facce di una membrana cellulare spessa {n(nm)} nm c’è una tensione di {mV} mV. Quanto vale il campo elettrico, in milioni di volt al metro?', r, 'MV/m',
                [mV * nm / 10, nm / mV, r / 10], f'E = V/d = {mV} · 10⁻³ : ({n(nm)} · 10⁻⁹) = {n(r)} · 10⁶ V/m: la tensione è piccola, ma la distanza lo è molto di più.', [f'{mV} : {n(nm)} = {n(r)}.', '10⁻³ : 10⁻⁹ = 10⁶.'])
    serie(A, [(70, 7), (80, 8), (90, 7.5), (60, 8), (70, 5), (90, 9), (84, 7)], f)

    def f(P, i):
        r = P / i ** 2
        return (f'Una stufetta da {P} W è attraversata da {n(i)} A. Quanto vale la sua resistenza?', r, 'Ω', [P / i, P * i, i / P * 1000],
                f'P = RI², quindi R = {P} : {n(i)}² = {n(r)} Ω.', [f'{n(i)}² = {n(i * i)}.', f'{P} : {n(i * i)} = {n(r)}.'])
    serie(A, [(1000, 5), (800, 4), (1800, 6), (450, 3), (2000, 8), (90, 1.5), (500, 2.5)], f)

    def f(I, t):
        r = I * t / 1000 / 1.6
        return (f'In un filo passano {n(I)} mA per {t} s. Quanti elettroni attraversano una sezione, in unità di 10¹⁹ (e = 1,6 · 10⁻¹⁹ C)?', r, '',
                [r * 1.6, r * 2.56, r * 10], f'La carica passata è {n(I * t / 1000)} C, da dividere per quella di un elettrone.', [f'{n(I / 1000, 4)} · {t} = {n(I * t / 1000)} C.', f'{n(I * t / 1000)} : (1,6 · 10⁻¹⁹) = {n(r)} · 10¹⁹.'])
    serie(A, [(160, 10), (80, 40), (320, 5), (400, 20), (100, 32), (16, 200)], f)

    quiz(A, [
        ('Tre lampadine uguali sono in parallelo. Se una si brucia, le altre due:', 'Restano accese con la stessa luminosità', ['Si spengono anche loro', 'Restano accese ma più deboli', 'Restano accese ma più luminose', 'Si alternano ad accendersi'],
         'In parallelo ognuna ha la tensione piena della sorgente, qualunque cosa succeda alle altre.'),
        ('Due lampadine uguali passano da un collegamento in parallelo a uno in serie, con la stessa batteria. La luce totale:', 'Diminuisce, perché la resistenza totale è maggiore',
         ['Aumenta, perché la resistenza totale è maggiore', 'Resta uguale, perché la batteria è la stessa', 'Aumenta, perché la corrente le attraversa due volte', 'Diminuisce, perché la seconda riceve meno corrente'],
         'In serie la resistenza è 4 volte quella in parallelo, quindi la potenza totale è un quarto. La corrente è la stessa in tutte e due.'),
        ('Un uccello può posarsi su un cavo ad alta tensione senza danni perché:', 'Fra le sue zampe la differenza di potenziale è piccolissima',
         ['Le sue zampe sono fatte di materiale isolante', 'La corrente nei cavi scorre soltanto all’interno', 'Il suo corpo ha una resistenza praticamente nulla', 'La tensione del cavo è zero rispetto alla terra e all’aria intorno'],
         'La corrente passa se c’è una differenza di potenziale. Se toccasse anche un altro cavo o il palo sarebbe diverso.'),
        ('Una carica negativa libera, ferma in un campo elettrico, si muove:', 'In verso opposto alle linee di campo', ['Nel verso delle linee di campo', 'Perpendicolarmente alle linee', 'In cerchio attorno alle linee', 'Non si muove, perché è ferma'],
         'Il campo indica la forza su una carica positiva: su una negativa la forza è opposta.'),
        ('Dentro un conduttore carico in equilibrio il campo elettrico è:', 'Nullo, e la carica in eccesso sta sulla superficie',
         ['Massimo al centro, dove si raccoglie la carica', 'Uniforme, e la carica è distribuita nel volume', 'Nullo, e la carica in eccesso sta al centro', 'Uguale a quello subito fuori dalla superficie'],
         'Se ci fosse un campo le cariche si muoverebbero ancora. È il motivo per cui un’auto protegge dai fulmini.'),
        ('Per trasportare energia a grande distanza si usa l’alta tensione perché:', 'A parità di potenza la corrente è minore e i cavi scaldano meno',
         ['A parità di potenza la corrente è maggiore e arriva prima', 'La resistenza dei cavi diminuisce quando la tensione è alta', 'Gli elettroni viaggiano più veloci e perdono meno energia', 'La potenza trasportata non dipende più dalla corrente'],
         'La perdita nei cavi è RI²: con una tensione 10 volte più alta la corrente è un decimo e la perdita un centesimo.'),
        ('Si inserisce un isolante fra le piastre di un condensatore staccato dalla batteria. La tensione:', 'Diminuisce, perché la capacità aumenta', ['Aumenta, perché la capacità aumenta', 'Resta uguale, perché la carica è la stessa', 'Diminuisce, perché la carica diminuisce', 'Diventa zero, perché l’isolante blocca il campo'],
         'La carica non può andare via; siccome V = Q/C, se C cresce V scende.'),
        ('Raddoppia la tensione ai capi di una resistenza costante. La potenza dissipata:', 'Diventa quattro volte più grande', ['Diventa due volte più grande', 'Resta uguale', 'Diventa la metà', 'Diventa otto volte più grande'],
         'P = V²/R: raddoppia anche la corrente, quindi i due effetti si moltiplicano.'),
    ])

    # ============================================================ magnetismo
    A = 'magnetismo'

    def f(E, B):
        r = E / B
        return (f'Un fascio di ioni attraversa senza deviare un campo elettrico di {n(E)} N/C e uno magnetico di {n(B)} T, perpendicolari fra loro. A che velocità vanno gli ioni?', r, 'm/s',
                [E * B, r / 2, r * 10], f'Le due forze si equilibrano: qE = qvB, quindi v = E/B = {n(r)} m/s, qualunque sia la carica.', ['La carica si semplifica.', f'{n(E)} : {n(B)} = {n(r)}.'])
    serie(A, [(1000, 0.5), (3000, 0.2), (600, 0.3), (5000, 0.1), (800, 0.4), (4500, 0.9), (1200, 0.05)], f)

    def f(v, B):
        r = v / B
        return (f'Una particella con rapporto massa/carica di 10⁻⁸ kg/C entra a {n(v)} · 10⁶ m/s in un campo di {n(B)} T, perpendicolare alla velocità. Quanto vale il raggio della traiettoria?', r, 'cm',
                [v * B, r / 10, r * 2], f'La forza di Lorentz fa da forza centripeta: r = mv/(qB) = {n(r / 100, 4)} m.', [f'10⁻⁸ · {n(v)} · 10⁶ = {n(v / 100, 4)}.', f'{n(v / 100, 4)} : {n(B)} = {n(r / 100, 4)} m, cioè {n(r)} cm.'])
    serie(A, [(2, 0.5), (3, 0.2), (1, 0.1), (4, 0.8), (6, 0.3), (5, 0.4), (1.5, 0.25)], f)

    def f(N, dphi, dt):
        r = N * dphi / 1000 / dt
        return (f'In una bobina di {N} spire il flusso attraverso ogni spira cambia di {n(dphi)} mWb in {n(dt)} s. Quanto vale la forza elettromotrice indotta?', r, 'V',
                [r / N, r * 10, N * dphi * dt / 1000], f'Ogni spira dà il suo contributo: N · ΔΦ/Δt = {n(r)} V.', [f'{N} · {n(dphi)} mWb = {n(N * dphi / 1000)} Wb.', f'{n(N * dphi / 1000)} : {n(dt)} = {n(r)}.'])
    serie(A, [(100, 2, 0.1), (200, 5, 0.5), (50, 4, 0.02), (500, 1, 0.25), (300, 3, 0.3), (80, 5, 0.1), (400, 0.5, 0.05)], f)

    def f(B, L, v, R):
        r = B * L * v / R
        return (f'Una sbarra lunga {n(L)} m scorre a {n(v)} m/s su due binari, perpendicolare a un campo di {n(B)} T. Il circuito ha una resistenza di {n(R)} Ω. Quanta corrente passa?', r, 'A',
                [B * L * v, B * L * v * R, B * v / R if L != 1 else r * 4], f'La f.e.m. indotta è BLv = {n(B * L * v)} V; la corrente è {n(B * L * v)} : {n(R)} = {n(r)} A.', [f'{n(B)} · {n(L)} · {n(v)} = {n(B * L * v)} V.', f'{n(B * L * v)} : {n(R)} = {n(r)}.'])
    serie(A, [(0.5, 0.4, 10, 2), (0.8, 0.5, 5, 4), (1, 0.2, 6, 3), (0.4, 1, 10, 8), (0.6, 0.5, 4, 0.6), (2, 0.3, 5, 6), (0.5, 0.6, 20, 3)], f)

    def f(V1, V2, i2):
        r = V2 * i2 / V1
        return (f'Un trasformatore ideale porta da {V1} V a {V2} V e alimenta un apparecchio che assorbe {n(i2)} A. Quanta corrente entra dal lato a {V1} V?', r, 'A',
                [i2, i2 * V1 / V2, r * 2], f'La potenza resta la stessa: {V2} · {n(i2)} = {n(V2 * i2)} W, divisi per {V1} V.', [f'{V2} · {n(i2)} = {n(V2 * i2)} W.', f'{n(V2 * i2)} : {V1} = {n(r)} A.'])
    serie(A, [(230, 23, 5), (240, 12, 10), (200, 10, 8), (220, 11, 4), (120, 24, 2.5), (250, 5, 20), (100, 400, 0.5)], f)

    def f(m, B, L):
        r = m * 10 / (B * L)
        return (f'Un filo orizzontale lungo {n(L)} m ha massa {n(m * 1000)} g e sta in un campo orizzontale di {n(B)} T, perpendicolare al filo. Quale corrente lo tiene sospeso (g = 10 m/s²)?', r, 'A',
                [m / (B * L), m * 10 * B * L, r * 2], f'La forza magnetica deve uguagliare il peso, {n(m * 10)} N: I = {n(m * 10)} : ({n(B)} · {n(L)}).', [f'{n(B)} · {n(L)} = {n(B * L)}.', f'{n(m * 10)} : {n(B * L)} = {n(r)} A.'])
    serie(A, [(0.02, 0.5, 0.4), (0.01, 0.2, 0.5), (0.05, 0.5, 1), (0.03, 0.4, 0.5), (0.008, 0.1, 0.4), (0.06, 0.8, 0.25)], f)

    def f(i1, i2, d):
        r = 0.2 * (i1 - i2) / (d / 100)
        return (f'Due fili paralleli sono percorsi nello stesso verso da {i1} A e {i2} A. Quanto vale il campo magnetico nel punto a metà, a {d} cm da ciascuno? (B = 2 · 10⁻⁷ · I/r)', r, 'μT',
                [0.2 * (i1 + i2) / (d / 100), 0.2 * i1 / (d / 100), 0.2 * i2 / (d / 100)], f'A metà strada i due campi hanno versi opposti e si sottraggono: {n(0.2 * i1 / (d / 100))} − {n(0.2 * i2 / (d / 100))} = {n(r)} μT.',
                [f'Primo filo: {n(0.2 * i1 / (d / 100))} μT.', f'Secondo filo: {n(0.2 * i2 / (d / 100))} μT.', f'La differenza è {n(r)} μT.'])
    serie(A, [(10, 5, 5), (8, 3, 10), (12, 4, 4), (20, 15, 10), (6, 2, 2), (9, 4, 5), (30, 10, 20)], f)

    def f(L, dI, dt):
        r = L / 1000 * dI / dt
        return (f'In una bobina con induttanza di {n(L)} mH la corrente cambia di {n(dI)} A in {n(dt)} s. Quanto vale la f.e.m. autoindotta?', r, 'V',
                [r * 1000, L / 1000 * dI * dt, r * 10], f'f.e.m. = L · ΔI/Δt = {n(L / 1000, 4)} · {n(dI)} : {n(dt)} = {n(r)} V, e si oppone al cambiamento.', [f'{n(L)} mH = {n(L / 1000, 4)} H.', f'{n(L / 1000 * dI, 4)} : {n(dt)} = {n(r)}.'])
    serie(A, [(20, 5, 0.1), (50, 2, 0.05), (100, 3, 0.2), (10, 8, 0.01), (200, 1.5, 0.5), (40, 6, 0.4), (5, 4, 0.02)], f)

    def f(N, I, S, B):
        r = N * I * S / 10000 * B
        return (f'Una bobina di {N} spire da {S} cm² è percorsa da {n(I)} A in un campo di {n(B)} T parallelo al piano delle spire. Quanto vale il momento che la fa ruotare?', r, 'N·m',
                [r / N, r * 10, r / 2], f'Il momento è massimo in questa posizione: N · I · S · B = {n(r, 4)} N·m.', [f'{S} cm² = {n(S / 10000, 4)} m².', f'{N} · {n(I)} · {n(S / 10000, 4)} · {n(B)} = {n(r, 4)}.'])
    serie(A, [(100, 2, 50, 0.5), (200, 1, 20, 0.5), (50, 4, 100, 0.2), (150, 2, 40, 0.5), (80, 5, 25, 0.4), (300, 0.5, 40, 1)], f)

    quiz(A, [
        ('Una particella carica entra perpendicolarmente in un campo magnetico uniforme. La sua energia cinetica:', 'Resta costante, perché la forza non compie lavoro',
         ['Aumenta, perché la forza la accelera di continuo', 'Diminuisce, perché la forza si oppone al moto', 'Resta costante, perché la forza su di lei è nulla', 'Oscilla, perché la traiettoria è circolare'],
         'La forza di Lorentz è sempre perpendicolare alla velocità: cambia la direzione, non il modulo.'),
        ('Un elettrone e un protone entrano con la stessa velocità nello stesso campo magnetico. L’elettrone:', 'Curva dalla parte opposta e con raggio molto più piccolo',
         ['Curva dalla stessa parte e con raggio molto più piccolo', 'Curva dalla parte opposta e con lo stesso raggio', 'Curva dalla parte opposta e con raggio molto più grande', 'Prosegue diritto, perché ha una massa trascurabile'],
         'Il segno della carica decide il verso; il raggio è mv/(qB) e la massa dell’elettrone è circa 1800 volte minore.'),
        ('Si lascia cadere una calamita dentro un tubo di rame, che non viene attirato dai magneti. La calamita:', 'Scende lentamente, frenata dalle correnti indotte',
         ['Scende come se il tubo non ci fosse', 'Resta attaccata alla parete del tubo', 'Scende più in fretta, spinta dalle correnti indotte', 'Si ferma a metà del tubo, in equilibrio'],
         'Il flusso cambia nel rame e nascono correnti che, per la legge di Lenz, si oppongono al movimento.'),
        ('Un trasformatore collegato a una pila non funziona perché:', 'La corrente è costante e il flusso non varia', ['La pila ha una tensione troppo bassa', 'La pila non ha un polo a terra', 'Il ferro del nucleo si oppone alla corrente continua', 'La corrente continua non produce campo magnetico'],
         'Il campo c’è, ma per indurre corrente nel secondario deve cambiare nel tempo.'),
        ('Due fili paralleli percorsi da correnti nello stesso verso:', 'Si attirano', ['Si respingono', 'Non si influenzano', 'Ruotano finché sono perpendicolari', 'Si attirano solo se le correnti sono uguali'],
         'Ognuno sta nel campo dell’altro e la forza è diretta verso l’altro filo. Con versi opposti si respingono.'),
        ('Una spira sta ferma in un campo magnetico molto intenso ma costante. La corrente indotta è:', 'Nulla', ['Molto intensa', 'Proporzionale al campo', 'Proporzionale all’area della spira', 'Intensa all’inizio, poi costante'],
         'Conta quanto in fretta cambia il flusso, non quanto è grande.'),
        ('Nella risonanza magnetica non si possono portare oggetti di ferro perché:', 'Il campo magnetizza il ferro e lo attira con molta forza',
         ['Il ferro produce raggi X quando è nel campo', 'Il ferro annulla il campo magnetico del macchinario', 'Il campo magnetico scalda il ferro fino a fonderlo', 'Il ferro si carica elettricamente e dà la scossa'],
         'Il campo è di 1,5-3 T, decine di migliaia di volte quello terrestre: un oggetto può diventare un proiettile.'),
        ('Per aumentare il campo di un elettromagnete senza cambiare corrente si può:', 'Inserire un nucleo di ferro nella bobina', ['Inserire un nucleo di rame nella bobina', 'Allungare la bobina con lo stesso numero di spire', 'Togliere metà delle spire della bobina', 'Usare un filo con resistenza maggiore'],
         'Il ferro si magnetizza e rinforza il campo anche di centinaia di volte. Il rame non ha questo effetto.'),
    ])

    # =================================================================== onde
    A = 'onde'

    def f(dB, k):
        return (f'Un suono ha un livello di {dB} dB. Che livello ha un suono con intensità {n(10 ** k)} volte più grande?', dB + 10 * k, 'dB',
                [dB * 10, dB + 10 ** k, dB + k], f'Ogni volta che l’intensità si moltiplica per 10 il livello sale di 10 dB: {dB} + {10 * k} = {dB + 10 * k} dB.', [f'Moltiplicare per {n(10 ** k)} vuol dire moltiplicare per 10 {"una volta sola" if k == 1 else f"per {k} volte"}.', f'{dB} + 10 · {k} = {dB + 10 * k}.'])
    serie(A, [(40, 2), (50, 1), (30, 3), (60, 2), (20, 4), (70, 1), (45, 3)], f)

    def f(L, chiuso):
        r = 340 / (4 * L if chiuso else 2 * L)
        tipo = 'chiusa a un’estremità' if chiuso else 'aperta alle due estremità'
        return (f'Una canna d’organo {tipo} è lunga {n(L)} m. Qual è la frequenza più bassa che può emettere (v = 340 m/s)?', r, 'Hz',
                [340 / (2 * L if chiuso else 4 * L), 340 / L, 340 * L], f'Nella canna {tipo} sta {"un quarto di" if chiuso else "mezza"} lunghezza d’onda: λ = {n(4 * L if chiuso else 2 * L)} m.', [f'λ = {4 if chiuso else 2} · {n(L)} = {n(4 * L if chiuso else 2 * L)} m.', f'340 : {n(4 * L if chiuso else 2 * L)} = {n(r)} Hz.'])
    serie(A, [(0.5, True), (0.5, False), (0.85, True), (1.7, False), (0.25, True), (0.34, False), (1, True), (0.2, False), (2, False)], f)

    def f(f1, k):
        return (f'La nota fondamentale di una corda è {f1} Hz. Quale frequenza ha la sua armonica numero {k}?', f1 * k, 'Hz', [f1 * (k + 1), f1 / k, f1 + k * 10],
                f'Le armoniche sono multipli interi della fondamentale: {k} · {f1} = {f1 * k} Hz.', ['La fondamentale è l’armonica numero 1.', f'{k} · {f1} = {f1 * k}.'])
    serie(A, [(110, 3), (220, 2), (196, 4), (330, 3), (82, 5), (147, 2), (440, 3)], f)

    def f(f0, vs, avv):
        r = f0 * 340 / (340 - vs if avv else 340 + vs)
        mot = 'si avvicina' if avv else 'si allontana'
        return (f'Un’ambulanza con sirena a {f0} Hz {mot} a {vs} m/s. Quale frequenza sente chi sta fermo (v = 340 m/s)?', r, 'Hz',
                [f0 * 340 / (340 + vs if avv else 340 - vs), f0, f0 + vs if avv else f0 - vs], f'Se la sorgente {mot} le onde arrivano più {"ravvicinate" if avv else "distanziate"}: {f0} · 340 : {340 - vs if avv else 340 + vs} = {n(r)} Hz.',
                [f'340 {"−" if avv else "+"} {vs} = {340 - vs if avv else 340 + vs}.', f'{f0} · 340 : {340 - vs if avv else 340 + vs} = {n(r)}.'])
    serie(A, [(640, 20, True), (900, 20, False), (750, 40, True), (760, 40, False), (610, 35, True), (750, 35, False), (930, 30, True), (740, 30, False)], f)

    def f(us):
        r = 1540 * us * 1e-6 / 2 * 100
        return (f'In un’ecografia l’eco torna dopo {us} μs. A quale profondità si trova la superficie che ha riflesso il suono (v = 1540 m/s)?', r, 'cm', [2 * r, r / 2, r * 10],
                f'Il suono fa andata e ritorno: si divide per due. {n(r)} cm.', [f'1540 · {us} · 10⁻⁶ = {n(1540 * us * 1e-6, 4)} m, andata e ritorno.', f'La metà è {n(r)} cm.'])
    serie(A, [(100,), (50,), (200,), (130,), (80,), (150,), (40,), (260,)], f)

    def f(T, k):
        return (f'Un pendolo ha un periodo di {n(T)} s. Quanto diventa se il filo è {k * k} volte più lungo?', T * k, 's', [T * k * k, T / k, T], f'Il periodo dipende dalla radice della lunghezza: √{k * k} = {k}.', ['T = 2π√(L/g).', f'{n(T)} · {k} = {n(T * k)} s.'])
    serie(A, [(1.5, 2), (2, 3), (1, 4), (0.8, 2), (1.2, 3), (0.5, 5), (2.5, 2)], f)

    def f(I, r1, r2):
        r = I * (r1 / r2) ** 2
        return (f'A {r1} m da un altoparlante che irradia in tutte le direzioni l’intensità del suono è {n(I)} W/m². Quanto vale a {r2} m?', r, 'W/m²', [I * r1 / r2, I * (r2 / r1), I / 2 if r2 / r1 != math.sqrt(2) else I / 3],
                f'L’energia si distribuisce su una sfera sempre più grande: l’intensità cala con il quadrato della distanza, ({r1} : {r2})².', [f'La distanza è {n(r2 / r1)} volte più grande.', f'{n(I)} : {n((r2 / r1) ** 2)} = {n(r)}.'])
    serie(A, [(0.9, 1, 3), (0.8, 2, 4), (0.5, 1, 5), (1.6, 2, 8), (0.2, 3, 6), (1.8, 1, 3), (0.4, 5, 10)], f)

    def f(d):
        return (f'In un’onda stazionaria due nodi vicini distano {n(d)} cm. Quanto vale la lunghezza d’onda?', 2 * d, 'cm', [d, d / 2, 4 * d], 'Fra due nodi vicini c’è mezza lunghezza d’onda.', ['λ/2 = distanza fra due nodi.', f'2 · {n(d)} = {n(2 * d)} cm.'])
    serie(A, [(15,), (20,), (8.5,), (30,), (12,), (25,), (42,)], f)

    def f(dt, vp, vs):
        r = dt / (1 / vs - 1 / vp)
        return (f'Un sismografo registra le onde P a {vp} km/s e, {dt} s dopo, le onde S a {vs} km/s. A che distanza è avvenuto il terremoto?', r, 'km',
                [dt * vp, dt * vs, dt * (vp + vs)], f'd/{vs} − d/{vp} = {dt}, da cui d = {n(r)} km.', [f'Per ogni chilometro le onde S perdono 1/{vs} − 1/{vp} s.', f'{dt} · {vp} · {vs} : ({vp} − {vs}) = {n(r)} km.'])
    serie(A, [(10, 6, 3), (20, 8, 4), (15, 6, 4), (30, 7, 4), (12, 8, 5), (25, 6, 3)], f)

    quiz(A, [
        ('Quando un’onda passa da un mezzo a un altro, che cosa non cambia?', 'La frequenza', ['La velocità', 'La lunghezza d’onda', 'L’ampiezza', 'La direzione, in ogni caso'], 'La frequenza è decisa dalla sorgente. Cambia la velocità e con lei la lunghezza d’onda.'),
        ('Si sente parlare una persona dietro l’angolo ma non la si vede perché:', 'Il suono ha lunghezze d’onda paragonabili agli ostacoli e si diffrange',
         ['Il suono viaggia nell’aria molto più velocemente della luce, che arriva dopo', 'La luce ha lunghezze d’onda più grandi e si diffrange', 'Il suono attraversa i muri e la luce viene riflessa', 'La luce ha bisogno di un mezzo per curvare'],
         'La diffrazione si nota quando la lunghezza d’onda è simile all’ostacolo: decimetri per la voce, meno di un millesimo di millimetro per la luce.'),
        ('Due altoparlanti emettono lo stesso suono e in un punto non si sente quasi nulla. Lì le due onde:', 'Arrivano con mezza lunghezza d’onda di differenza', ['Arrivano con una lunghezza d’onda di differenza', 'Arrivano esattamente insieme', 'Hanno frequenze molto diverse', 'Sono state assorbite dall’aria'],
         'La cresta di una incontra il ventre dell’altra: è interferenza distruttiva.'),
        ('Un pendolo viene portato sulla Luna, dove g è circa un sesto. Il suo periodo:', 'Aumenta', ['Diminuisce', 'Resta uguale', 'Diventa zero', 'Dipende dalla sua massa'], 'T = 2π√(L/g): se g diminuisce il pendolo oscilla più lentamente. La massa non conta.'),
        ('Un bicchiere si può rompere con un suono intenso se questo:', 'Ha la stessa frequenza propria del bicchiere', ['Ha una frequenza più alta di 20 000 Hz', 'Ha una lunghezza d’onda pari a zero', 'Viaggia nel vetro alla velocità della luce', 'Ha un timbro uguale a quello del vetro'],
         'È la risonanza: a ogni oscillazione il suono aggiunge un po’ di energia al momento giusto.'),
        ('In un’ecografia si spalma il gel sulla pelle perché:', 'Toglie l’aria, che rifletterebbe quasi tutto il suono', ['Raffredda la pelle, che gli ultrasuoni scalderebbero troppo', 'Aumenta la frequenza degli ultrasuoni', 'Rende la pelle trasparente alla luce', 'Rallenta il suono per vedere meglio'],
         'Fra aria e tessuti la differenza è così grande che il suono non passerebbe. Il gel ha proprietà simili ai tessuti.'),
        ('Pizzicando più forte la stessa corda di una chitarra cambia soprattutto:', 'L’ampiezza', ['La frequenza', 'La velocità delle onde', 'La lunghezza d’onda', 'Il periodo'], 'Il suono è più intenso ma la nota è la stessa: quella dipende da lunghezza, tensione e massa della corda.'),
        ('Per rendere più acuta la nota di una corda si può:', 'Tenderla di più', ['Allungarla', 'Usarne una più pesante', 'Pizzicarla con più forza', 'Allentarla'], 'Con più tensione le onde viaggiano più veloci e la frequenza sale. Allungare, appesantire o allentare la rende più grave.'),
    ])

    # ================================================================= ottica
    A = 'ottica'

    def f(f_cm):
        r = 100 / f_cm
        return (f'Una lente convergente ha una distanza focale di {n(f_cm)} cm. Quante diottrie ha?', r, '', [f_cm / 100, 1 / f_cm, f_cm * 10], f'Le diottrie sono l’inverso della focale in metri: 1 : {n(f_cm / 100)} = {n(r)}.', [f'{n(f_cm)} cm = {n(f_cm / 100)} m.', f'1 : {n(f_cm / 100)} = {n(r)}.'])
    serie(A, [(50,), (25,), (20,), (40,), (200,), (12.5,), (80,), (10,)], f)

    def f(d):
        r = -100 / d
        return (f'Una persona miope vede bene solo fino a {d} cm. Quante diottrie deve avere la lente che le permette di vedere lontano?', r, '', [100 / d, -d / 100, r / 2, r * 2], f'La lente deve portare a {d} cm l’immagine degli oggetti lontani: è divergente, con focale −{n(d / 100)} m.', [f'{d} cm = {n(d / 100)} m.', f'−1 : {n(d / 100)} = {n(r)}.'.replace('-', '−')])
    serie(A, [(50,), (25,), (40,), (20,), (100,), (80,), (10,)], f)

    def f(h, p, q):
        r = h * q / p
        return (f'Un oggetto alto {n(h)} cm sta a {p} cm da una lente, che ne forma l’immagine a {q} cm. Quanto è alta l’immagine?', r, 'cm', [h * p / q, h + q - p, h * q], f'L’ingrandimento è {q} : {p} = {n(q / p)}: l’altezza diventa {n(r)} cm.', [f'{q} : {p} = {n(q / p)}.', f'{n(h)} · {n(q / p)} = {n(r)}.'])
    serie(A, [(3, 20, 40), (5, 10, 30), (4, 30, 15), (2, 12, 60), (10, 50, 25), (6, 40, 20), (1.5, 8, 24), (8, 60, 15)], f)

    def f(f1, f2):
        r = f1 * f2 / (f1 + f2)
        return (f'Due lenti convergenti sottili, con focali di {f1} cm e {f2} cm, sono messe a contatto. Che focale ha l’insieme?', r, 'cm', [f1 + f2, (f1 + f2) / 2, abs(f1 - f2) or f1 / 4], f'Si sommano le diottrie, quindi gli inversi delle focali: {f1} · {f2} : ({f1} + {f2}) = {n(r)} cm.', [f'{f1} · {f2} = {f1 * f2}.', f'{f1 * f2} : {f1 + f2} = {n(r)}.'])
    serie(A, [(20, 30), (10, 40), (60, 30), (50, 50), (15, 60), (12, 24), (20, 80)], f)

    def f(nm):
        r = 1240 / nm
        return (f'Quanta energia ha un fotone con lunghezza d’onda di {nm} nm? (E = 1240/λ, con λ in nanometri ed E in eV)', r, 'eV', [nm / 1240, nm / 100, r * 2], f'1240 : {nm} = {n(r)} eV: più corta è l’onda, più energia ha il fotone.', ['Si usa E = hc/λ, con hc = 1240 eV·nm.', f'1240 : {nm} = {n(r)}.'])
    serie(A, [(620,), (400,), (500,), (310,), (124,), (248,), (775,), (10,)], f)

    def f(h, ind):
        r = h / ind
        return (f'Una moneta è sul fondo di una vasca piena di un liquido con indice {n(ind)}, a {n(h)} cm dalla superficie. A quale profondità sembra trovarsi, vista dall’alto?', r, 'cm', [h * ind, h, h * (ind - 1)], f'La luce si piega uscendo dal liquido e il fondo sembra più vicino: {n(h)} : {n(ind)} = {n(r)} cm.', ['Vista dalla verticale, la profondità apparente è h/n.', f'{n(h)} : {n(ind)} = {n(r)}.'])
    serie(A, [(30, 1.5), (26, 1.3), (45, 1.5), (56, 1.4), (39, 1.3), (60, 1.5), (28, 1.4)], f)

    def f(lam, L, d):
        r = lam * 1e-9 * L / (d * 1e-3) * 1000
        return (f'Luce di {lam} nm passa per due fenditure distanti {n(d)} mm e forma frange su uno schermo a {n(L)} m. Quanto distano due frange chiare vicine?', r, 'mm', [r / 2, r * 10, lam * d / L / 1000 * 10], f'Δx = λL/d = {n(r)} mm.', [f'λL = {lam} · 10⁻⁹ · {n(L)} m².', f'Diviso {n(d)} · 10⁻³ m dà {n(r)} mm.'])
    serie(A, [(500, 2, 0.5), (600, 1, 0.2), (650, 2, 0.5), (400, 3, 0.4), (550, 2, 0.1), (450, 4, 0.6), (700, 1, 0.35)], f)

    def f(I, ang, c2):
        return (f'Luce polarizzata di intensità {n(I)} W/m² attraversa un filtro con l’asse a {ang}° dalla sua polarizzazione. Che intensità esce?', I * c2, 'W/m²', [I * math.sqrt(c2), I * (1 - c2) if c2 != 0.5 else I / 4, I], f'Per la legge di Malus I = I₀ cos² {ang}° = {n(I)} · {n(c2)} = {n(I * c2)} W/m².', [f'cos² {ang}° = {n(c2)}.', f'{n(I)} · {n(c2)} = {n(I * c2)}.'])
    serie(A, [(20, 60, 0.25), (16, 45, 0.5), (40, 30, 0.75), (12, 60, 0.25), (30, 45, 0.5), (8, 30, 0.75), (50, 60, 0.25)], f)

    def f(d):
        return (f'Stai a {n(d)} m da uno specchio piano. Quanto dista da te la tua immagine?', 2 * d, 'm', [d, d / 2, 4 * d], 'L’immagine è dietro lo specchio, alla stessa distanza dall’altra parte.', [f'Da te allo specchio: {n(d)} m.', f'Dallo specchio all’immagine: altri {n(d)} m, in tutto {n(2 * d)} m.'])
    serie(A, [(1.5,), (2,), (0.8,), (3,), (2.5,), (0.6,)], f)

    def f(n1, n2):
        r = n2 / n1
        return (f'La luce passa da un mezzo con indice {n(n1)} a uno con indice {n(n2)}. Quanto vale il seno dell’angolo limite?', r, '', [n1 / n2, 1 - n2 / n1, n2 / n1 / 2], f'All’angolo limite il raggio esce radente: sin i = {n(n2)} : {n(n1)} = {n(r)}. Oltre quell’angolo si riflette tutto.', ['Nella legge di Snell si mette sin r = 1.', f'{n(n2)} : {n(n1)} = {n(r)}.'])
    serie(A, [(1.5, 1.2), (1.6, 1), (2, 1), (1.25, 1), (2.5, 1), (1.6, 1.2), (2, 1.5)], f)

    quiz(A, [
        ('Il cielo è azzurro perché l’aria:', 'Diffonde la luce blu molto più di quella rossa', ['Assorbe la luce blu e lascia passare la rossa', 'Riflette il colore dei mari e degli oceani', 'Rifrange la luce del Sole come un prisma', 'Emette luce blu quando viene scaldata'], 'La diffusione è molto più forte per le lunghezze d’onda corte. Al tramonto, dopo tanta aria, resta soprattutto il rosso.'),
        ('Un oggetto rosso illuminato solo con luce verde appare:', 'Quasi nero', ['Rosso', 'Verde', 'Giallo', 'Bianco'], 'Un oggetto rosso riflette solo la luce rossa e assorbe il resto: se arriva solo verde non torna quasi nulla.'),
        ('Coprendo con un cartoncino la metà superiore di una lente, l’immagine sullo schermo:', 'Resta intera ma meno luminosa', ['Perde la metà superiore', 'Perde la metà inferiore', 'Diventa più piccola della metà', 'Si raddrizza'], 'Ogni punto della lente contribuisce a tutta l’immagine: coprendone metà passa solo meno luce.'),
        ('Nelle fibre ottiche la luce resta dentro perché:', 'Il nucleo ha un indice maggiore del rivestimento e c’è riflessione totale', ['Il nucleo ha un indice minore del rivestimento e c’è riflessione totale', 'Le pareti sono coperte da uno strato di specchio metallico', 'La luce viaggia sempre in linea retta e non tocca le pareti', 'Il rivestimento assorbe la luce e la rimanda verso il centro'], 'La riflessione totale avviene solo passando da un mezzo più rifrangente a uno meno, con un angolo oltre quello limite.'),
        ('Una lente d’ingrandimento dà un’immagine diritta e più grande quando l’oggetto è:', 'Fra la lente e il fuoco', ['Esattamente nel fuoco', 'Fra il fuoco e il doppio della focale', 'Oltre il doppio della focale', 'A qualunque distanza dalla lente'], 'Più vicino del fuoco i raggi escono divergenti: si vede un’immagine virtuale, diritta e ingrandita.'),
        ('In un occhio miope l’immagine degli oggetti lontani si forma:', 'Davanti alla retina, e serve una lente divergente', ['Dietro la retina, e serve una lente convergente', 'Davanti alla retina, e serve una lente convergente', 'Dietro la retina, e serve una lente divergente', 'Sulla retina, ma capovolta, e serve un prisma'], 'L’occhio fa convergere troppo i raggi: la lente divergente li apre un poco e sposta l’immagine indietro.'),
        ('Nell’effetto fotoelettrico, aumentando l’intensità della luce senza cambiarne la frequenza:', 'Escono più elettroni, con la stessa energia massima', ['Escono gli stessi elettroni, ma più veloci', 'Escono più elettroni, e anche più veloci', 'Non cambia niente, conta solo il metallo', 'Escono meno elettroni, ma più veloci'], 'Più intensità vuol dire più fotoni, non fotoni più energetici: l’energia di ciascuno dipende dalla frequenza.'),
        ('Quale radiazione ha i fotoni con più energia?', 'I raggi X', ['Le microonde', 'La luce rossa', 'L’ultravioletto', 'Le onde radio'], 'L’energia cresce con la frequenza: radio, microonde, visibile, ultravioletto, raggi X.'),
    ])
