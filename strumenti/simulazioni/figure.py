"""Domande di logica con le figure, disegnate qui in SVG e in due lingue.

Ogni funzione `d_*` restituisce una domanda. Le risposte che si possono calcolare
(rotazioni, sviluppi del cubo, viste) si ricavano dal disegno, non si scrivono a mano.
I colori sono classi CSS (`f0` chiaro, `f1` medio, `f2` scuro): seguono il tema.
Ogni figura ha una descrizione a parole per chi usa un lettore di schermo.
"""
import math


def svg(w, h, corpo):
    return f'<svg viewBox="0 0 {w} {h}" aria-hidden="true">{corpo}</svg>'


def n(v):
    return f'{v:.1f}'.rstrip('0').rstrip('.')


def poligono(punti, classe='f0'):
    return f'<polygon class="{classe}" points="{" ".join(f"{n(x)},{n(y)}" for x, y in punti)}"/>'


def rett(x, y, w, h, classe='f0'):
    return f'<rect class="{classe}" x="{n(x)}" y="{n(y)}" width="{n(w)}" height="{n(h)}"/>'


def cerchio(x, y, r, classe='f0'):
    return f'<circle class="{classe}" cx="{n(x)}" cy="{n(y)}" r="{n(r)}"/>'


def linea(x1, y1, x2, y2, classe='tratto'):
    return f'<line class="{classe}" x1="{n(x1)}" y1="{n(y1)}" x2="{n(x2)}" y2="{n(y2)}"/>'


def scritta(x, y, t, classe='', corpo=14):
    return f'<text class="{classe}" x="{n(x)}" y="{n(y)}" font-size="{corpo}">{t}</text>'


def freccia(x1, y1, x2, y2):
    a = math.atan2(y2 - y1, x2 - x1)
    punta = [(x2, y2)] + [(x2 - 9 * math.cos(a + s), y2 - 9 * math.sin(a + s)) for s in (.45, -.45)]
    return linea(x1, y1, x2, y2) + poligono(punta, 'f2')


# --- griglie di caselle colorate: 0 chiara, 1 media, 2 scura ---

def ruota(g):
    """Un quarto di giro in senso orario."""
    return tuple(zip(*g[::-1]))


def specchia(g):
    return tuple(r[::-1] for r in g)


def griglia(g, vuote=True):
    lato, m = 20, 4
    corpo = ''.join(
        rett(m + x * lato, m + y * lato, lato, lato, f'f{c}')
        for y, r in enumerate(g) for x, c in enumerate(r) if c or vuote)
    return svg(m * 2 + lato * len(g[0]), m * 2 + lato * len(g), corpo)


COLORI = {'it': ('bianca', 'grigia', 'nera'), 'en': ('white', 'grey', 'black')}


def in_parole(g):
    righe = {l: '; '.join(('riga' if l == 'it' else 'row') + f' {k + 1}: ' + ', '.join(COLORI[l][c] for c in r) for k, r in enumerate(g))
             for l in COLORI}
    return righe['it'], righe['en']


def di_griglie(giusta, sbagliate, **resto):
    return dict(giusta=(griglia(giusta), in_parole(giusta)), sbagliate=[(griglia(g), in_parole(g)) for g in sbagliate], **resto)


F = ((0, 2, 2), (2, 2, 0), (0, 2, 0))


def d_rotazione():
    ribaltata = specchia(F)
    giri = [ribaltata]
    for _ in range(3):
        giri.append(ruota(giri[-1]))
    return di_griglie(
        ruota(ruota(ruota(F))), giri, figura=griglia(F), alt=in_parole(F),
        domanda=('Quale figura si ottiene ruotando quella in alto, senza ribaltarla?', 'Which figure is obtained by rotating the one above, without flipping it?'),
        spiegazione=('È la figura di partenza dopo un quarto di giro in senso antiorario. Le altre quattro sono la sua immagine allo specchio, ruotata in quattro modi: per ottenerle bisognerebbe ribaltarla.',
                     'It is the starting figure after a quarter turn anticlockwise. The other four are its mirror image, rotated in four ways: to get them you would have to flip it.'))


G = ((2, 0, 1), (0, 0, 2), (0, 1, 0))


def d_quarto_di_giro():
    return di_griglie(
        ruota(G), [ruota(ruota(G)), ruota(ruota(ruota(G))), specchia(G), ruota(specchia(G))], figura=griglia(G), alt=in_parole(G),
        domanda=('La griglia fa un quarto di giro in senso orario. Come diventa?', 'The grid makes a quarter turn clockwise. What does it look like?'),
        spiegazione=('Con un quarto di giro in senso orario la riga in alto diventa la colonna di destra: il nero dell’angolo in alto a sinistra va in alto a destra e il grigio in alto a destra va in basso a destra.',
                     'With a quarter turn clockwise the top row becomes the right-hand column: the black square in the top left corner goes to the top right, and the grey one in the top right goes to the bottom right.'))


P = ((2, 0, 0, 0), (2, 2, 0, 1), (0, 2, 0, 0), (0, 2, 2, 0))


def d_specchio():
    return di_griglie(
        specchia(P), [P[::-1], ruota(ruota(P)), ruota(P), ruota(specchia(P))], figura=griglia(P), alt=in_parole(P),
        domanda=('Uno specchio verticale è appoggiato al lato destro della griglia. Quale immagine si vede nello specchio?',
                 'A vertical mirror stands against the right side of the grid. Which image appears in the mirror?'),
        spiegazione=('Lo specchio verticale scambia destra e sinistra, ma ogni casella resta alla stessa altezza. Se cambia l’altezza delle caselle, la figura è stata ruotata o ribaltata in un altro verso.',
                     'A vertical mirror swaps left and right, but every square stays at the same height. If the height changes, the figure has been rotated or flipped the other way.'))


# --- serie ---

ORE = {'it': ['in alto', 'in alto a destra', 'a destra', 'in basso a destra', 'in basso', 'in basso a sinistra', 'a sinistra', 'in alto a sinistra'],
       'en': ['top', 'top right', 'right', 'bottom right', 'bottom', 'bottom left', 'left', 'top left']}


def fila(pezzi, passo=88):
    """Più riquadri uno accanto all'altro e un punto di domanda alla fine."""
    corpo = ''.join(f'<g transform="translate({k * passo} 0)">{p}</g>' for k, p in enumerate(pezzi))
    return svg(passo * len(pezzi) + 50, 80, corpo + scritta(passo * len(pezzi) + 25, 50, '?', 'forte', 30))


def giostra(nero, bianco):
    def posto(k):
        a = math.radians(45 * k - 90)
        return 40 + 28 * math.cos(a), 40 + 28 * math.sin(a)
    return cerchio(40, 40, 28) + cerchio(*posto(nero), 8, 'f2') + cerchio(*posto(bianco), 8, 'f0')


def dire_giostra(a, b):
    return f'pallino nero {ORE["it"][a]}, pallino bianco {ORE["it"][b]}', f'black dot {ORE["en"][a]}, white dot {ORE["en"][b]}'


def unisci(descrizioni):
    return tuple('. '.join(f'{k + 1}: {d[l]}' for k, d in enumerate(descrizioni)) for l in (0, 1))


def d_giostra():
    passi = [(2 * k % 8, (5 - k) % 8) for k in range(5)]
    dopo = passi.pop()
    return dict(
        figura=fila([giostra(*p) for p in passi]), larga=True, alt=unisci([dire_giostra(*p) for p in passi]),
        giusta=(svg(80, 80, giostra(*dopo)), dire_giostra(*dopo)),
        sbagliate=[(svg(80, 80, giostra(*p)), dire_giostra(*p)) for p in ((2, 1), (0, 7), (0, 2), (7, 1))],
        domanda=('Quale figura continua la serie?', 'Which figure continues the series?'),
        spiegazione=('Conviene seguire un pallino alla volta. Quello nero avanza di due posti in senso orario e torna in alto. Quello bianco va indietro di un posto e arriva in alto a destra.',
                     'It helps to follow one dot at a time. The black one moves two places clockwise and is back at the top. The white one moves one place back and reaches the top right.'))


def lati(quanti, punti, colore):
    vertici = [(40 + 32 * math.sin(2 * math.pi * k / quanti), 42 - 32 * math.cos(2 * math.pi * k / quanti)) for k in range(quanti)]
    dentro = {1: [(0, 0)], 2: [(-7, 0), (7, 0)], 3: [(-7, 5), (7, 5), (0, -7)], 4: [(-6, -6), (6, -6), (-6, 6), (6, 6)], 5: [(-10, 9), (10, 9), (0, 9), (-5, -1), (5, -1)]}
    return poligono(vertici, f'f{colore}') + ''.join(cerchio(40 + x, 42 + y, 3.5, 'f2') for x, y in dentro[punti])


def dire_lati(q, p, c):
    return f'figura {COLORI["it"][c]} con {q} lati e {p} {"punto" if p == 1 else "punti"}', f'{COLORI["en"][c]} shape with {q} sides and {p} {"dot" if p == 1 else "dots"}'


def d_lati():
    passi = [(3 + k, 5 - k, k % 2) for k in range(5)]
    dopo = passi.pop()
    return dict(
        figura=fila([lati(*p) for p in passi]), larga=True, alt=unisci([dire_lati(*p) for p in passi]),
        giusta=(svg(80, 80, lati(*dopo)), dire_lati(*dopo)),
        sbagliate=[(svg(80, 80, lati(*p)), dire_lati(*p)) for p in ((7, 1, 1), (7, 2, 0), (6, 1, 0), (5, 1, 0))],
        domanda=('Quale figura viene dopo?', 'Which figure comes next?'),
        spiegazione=('Cambiano tre cose insieme: i lati aumentano di uno, i punti diminuiscono di uno, il colore si alterna. Dopo l’esagono grigio con due punti viene un ettagono bianco con un punto.',
                     'Three things change together: the sides go up by one, the dots go down by one, and the colour alternates. After the grey hexagon with two dots comes a white heptagon with one dot.'))


# --- matrici ---

FORME = {'it': ('cerchio', 'quadrato', 'triangolo'), 'en': ('circle', 'square', 'triangle')}
TINTE = {'it': ('bianco', 'grigio', 'nero'), 'en': COLORI['en']}


def forma(quale, colore):
    c = f'f{colore}'
    return (cerchio(30, 30, 19, c), rett(12, 12, 36, 36, c), poligono([(30, 9), (51, 47), (9, 47)], c))[quale]


def dire_forma(q, c):
    return f'{FORME["it"][q]} {TINTE["it"][c]}', f'{TINTE["en"][c]} {FORME["en"][q]}'


def tabella(celle):
    corpo = ''.join(rett(2 + 60 * x, 2 + 60 * y, 60, 60, 'casella') + f'<g transform="translate({2 + 60 * x} {2 + 60 * y})">{c or scritta(30, 40, "?", "forte", 30)}</g>'
                    for y, r in enumerate(celle) for x, c in enumerate(r))
    return svg(184, 184, corpo)


def per_righe(descrizioni):
    return tuple('. '.join((('riga', 'row')[l]) + f' {k + 1}: ' + ', '.join(d[l] if d else ('manca', 'missing')[l] for d in r) for k, r in enumerate(descrizioni)) for l in (0, 1))


def d_matrice():
    celle = [[((r + c) % 3, (r + 2 * c) % 3) for c in range(3)] for r in range(3)]
    manca = celle[2][2]
    celle[2][2] = None
    altre = [(manca[0], (manca[1] + 1) % 3), (manca[0], (manca[1] + 2) % 3), ((manca[0] + 1) % 3, manca[1]), ((manca[0] + 2) % 3, manca[1])]
    return dict(
        figura=tabella([[forma(*x) if x else None for x in r] for r in celle]), alt=per_righe([[x and dire_forma(*x) for x in r] for r in celle]),
        giusta=(svg(60, 60, forma(*manca)), dire_forma(*manca)), sbagliate=[(svg(60, 60, forma(*x)), dire_forma(*x)) for x in altre],
        domanda=('Quale figura completa la tabella?', 'Which figure completes the grid?'),
        spiegazione=(f'In ogni riga e in ogni colonna ci sono tutte e tre le forme e tutti e tre i colori. Nell’ultima riga mancano il {FORME["it"][manca[0]]} e il {TINTE["it"][manca[1]]}.',
                     f'Every row and every column has all three shapes and all three colours. The last row is missing the {FORME["en"][manca[0]]} and the colour {TINTE["en"][manca[1]]}.'))


TRATTI = {'v': (30, 8, 30, 52), 'o': (8, 30, 52, 30), 'd': (10, 50, 50, 10), 's': (10, 10, 50, 50)}
NOMI_TRATTI = {'v': ('verticale', 'vertical'), 'o': ('orizzontale', 'horizontal'), 'd': ('diagonale che sale', 'rising diagonal'), 's': ('diagonale che scende', 'falling diagonal')}


def tratti(quali):
    return ''.join(linea(*TRATTI[t], 'tratto grosso') for t in 'vods' if t in quali)


def dire_tratti(quali):
    return tuple(('linee: ', 'lines: ')[l] + ' + '.join(NOMI_TRATTI[t][l] for t in 'vods' if t in quali) for l in (0, 1))


def d_sovrapponi():
    righe = [[set('vo'), set('od')], [set('dso'), set('ov')], [set('vd'), set('dos')]]
    celle = [[a, b, a ^ b] for a, b in righe]
    a, b, giusta = celle[2]
    celle[2][2] = None
    return dict(
        figura=tabella([[tratti(x) if x else None for x in r] for r in celle]), alt=per_righe([[x and dire_tratti(x) for x in r] for r in celle]),
        giusta=(svg(60, 60, tratti(giusta)), dire_tratti(giusta)),
        sbagliate=[(svg(60, 60, tratti(x)), dire_tratti(x)) for x in (a | b, a & b, set('vo'), set('os'))],
        domanda=('In ogni riga la terza casella nasce dalle prime due, con la stessa regola. Quale figura manca?',
                 'In each row the third box comes from the first two, following the same rule. Which figure is missing?'),
        spiegazione=('Si sovrappongono le prime due caselle e si cancellano le linee presenti in tutte e due. Nell’ultima riga sparisce la diagonale in comune e restano la verticale, l’orizzontale e l’altra diagonale.',
                     'Overlay the first two boxes and delete the lines that appear in both. In the last row the shared diagonal disappears, leaving the vertical, the horizontal and the other diagonal.'))


# --- cubi ---

def piega(celle):
    """Piega uno sviluppo a cubo: per ogni casella la faccia su cui finisce."""
    celle = set(celle)
    prima = min(celle)
    facce, coda = {}, [(prima, (0, 0, -1), (1, 0, 0), (0, 1, 0))]
    meno = lambda v: tuple(-x for x in v)
    while coda:
        (x, y), giu, dx, dy = coda.pop()
        if (x, y) in facce:
            continue
        facce[x, y] = giu
        # rotolando in una direzione, la faccia laterale diventa quella di sotto
        for vicino, stato in (((x + 1, y), (dx, meno(giu), dy)), ((x - 1, y), (meno(dx), giu, dy)),
                              ((x, y + 1), (dy, dx, meno(giu))), ((x, y - 1), (meno(dy), dx, giu))):
            if vicino in celle:
                coda.append((vicino, *stato))
    return facce


def cubo_intero(celle):
    return len(set(piega(celle).values())) == 6


def sviluppo(celle, lettere=''):
    lato = 30
    larghe, alte = max(x for x, _ in celle) + 1, max(y for _, y in celle) + 1
    corpo = ''.join(rett(4 + x * lato, 4 + y * lato, lato, lato, 'f0') + (scritta(4 + x * lato + 15, 4 + y * lato + 21, lettere[k], 'forte', 16) if lettere else '')
                    for k, (x, y) in enumerate(celle))
    return svg(8 + larghe * lato, 8 + alte * lato, corpo)


def dire_sviluppo(celle, lettere=''):
    larghe, alte = max(x for x, _ in celle) + 1, max(y for _, y in celle) + 1
    def testo(riga, vuoto, pieno):
        return '; '.join(f'{riga} {y + 1}: ' + ', '.join((lettere[celle.index((x, y))] if lettere else pieno) if (x, y) in celle else vuoto for x in range(larghe)) for y in range(alte))
    return testo('riga', 'vuoto', 'quadrato'), testo('row', 'empty', 'square')


def d_faccia_opposta():
    celle, lettere = [(0, 0), (1, 0), (1, 1), (2, 1), (3, 1), (3, 2)], 'ABCDEF'
    facce = piega(celle)
    assert cubo_intero(celle)
    chiesta = 'B'
    contro = tuple(-v for v in facce[celle[lettere.index(chiesta)]])
    giusta = lettere[[facce[c] for c in celle].index(contro)]
    return dict(
        figura=sviluppo(celle, lettere), alt=dire_sviluppo(celle, lettere), giusta=(giusta, giusta),
        sbagliate=[(l, l) for l in lettere if l not in (giusta, chiesta)],
        domanda=(f'Piegando questo sviluppo si ottiene un cubo. Quale faccia sta di fronte alla {chiesta}?', f'This net folds into a cube. Which face is opposite {chiesta}?'),
        spiegazione=CONTRO)


CONTRO = ('Tieni ferma la C come base: la B si alza dietro, la D a destra e la E, che viene dopo la D, diventa il coperchio. La F è attaccata sotto la E e chiude davanti, proprio di fronte alla B. La A chiude il lato sinistro.',
          'Keep C still as the base: B folds up at the back, D on the right, and E, which follows D, becomes the lid. F is attached below E and closes the front, directly opposite B. A closes the left side.')


def d_sviluppi():
    buoni = [[(1, 0), (0, 1), (1, 1), (2, 1), (3, 1), (1, 2)], [(0, 0), (1, 0), (1, 1), (2, 1), (2, 2), (3, 2)],
             [(0, 0), (1, 0), (2, 0), (2, 1), (3, 1), (4, 1)], [(0, 0), (0, 1), (1, 1), (2, 1), (3, 1), (2, 2)]]
    cattivo = [(0, 0), (1, 0), (0, 1), (1, 1), (2, 1), (3, 1)]
    assert all(cubo_intero(c) for c in buoni) and not cubo_intero(cattivo)
    return dict(
        giusta=(sviluppo(cattivo), dire_sviluppo(cattivo)), sbagliate=[(sviluppo(c), dire_sviluppo(c)) for c in buoni],
        domanda=('Quale di questi sviluppi NON si può piegare per formare un cubo?', 'Which of these nets can NOT be folded into a cube?'),
        spiegazione=('Quattro quadrati uniti a formare un quadrato più grande non si possono mai piegare in un cubo: attorno a un vertice del cubo si incontrano solo tre facce, non quattro.',
                     'Four squares joined into a larger square can never fold into a cube: only three faces meet at a vertex of a cube, not four.'))


def pila(alte, conFreccia=False):
    """Cubetti in assonometria. `alte[y][x]`: x cresce verso destra in basso, y verso sinistra in basso."""
    a, b, h = 24, 13, 28
    ox, oy = 84, 98
    p = lambda x, y, z: (ox + (x - y) * a, oy + (x + y) * b - z * h)
    corpo = ''
    for y, r in enumerate(alte):
        for x, quanti in enumerate(r):
            for z in range(quanti):
                corpo += poligono([p(x, y, z + 1), p(x + 1, y, z + 1), p(x + 1, y + 1, z + 1), p(x, y + 1, z + 1)], 'f0')
                corpo += poligono([p(x, y + 1, z + 1), p(x + 1, y + 1, z + 1), p(x + 1, y + 1, z), p(x, y + 1, z)], 'f1')
                corpo += poligono([p(x + 1, y, z + 1), p(x + 1, y + 1, z + 1), p(x + 1, y + 1, z), p(x + 1, y, z)], 'f3')
    if conFreccia:
        corpo += freccia(*p(1.5, 4.6, 0), *p(1.5, 3.5, 0))
    return svg(168, 200, corpo)


def d_conta_cubi():
    alte = [[3, 2, 1], [2, 2, 1], [1, 1, 0]]
    tutti = sum(map(sum, alte))
    assert tutti == 13
    return dict(
        figura=pila(alte), alt=('Pila di cubetti vista di lato e dall’alto. Altezze, dalla fila in fondo a quella davanti: 3, 2, 1; 2, 2, 1; 1, 1, 0.',
                                'Stack of small cubes seen from the side and above. Heights, from the back row to the front: 3, 2, 1; 2, 2, 1; 1, 1, 0.'),
        giusta=('13', '13'), sbagliate=[(v, v) for v in ('10', '11', '12', '15')],
        domanda=('Quanti cubetti ci sono in tutto? Sotto ogni cubetto che si vede non ci sono spazi vuoti.', 'How many small cubes are there in all? There are no gaps under the cubes you can see.'),
        spiegazione=('Conviene contare per colonne, guardando quanto è alta ognuna: 3 + 2 + 1 nella fila in fondo, 2 + 2 + 1 in quella di mezzo, 1 + 1 davanti. In tutto 13. Contando solo i cubetti visibili si dimenticano quelli nascosti.',
                     'It helps to count by columns, looking at the height of each: 3 + 2 + 1 in the back row, 2 + 2 + 1 in the middle, 1 + 1 at the front. That makes 13. Counting only the visible cubes misses the hidden ones.'))


def sagoma(alte):
    return svg(98, 98, ''.join(rett(4 + 30 * x, 94 - 30 * (z + 1), 30, 30, 'f1') for x, q in enumerate(alte) for z in range(q)))


def dire_sagoma(alte):
    t = ', '.join(map(str, alte))
    return f'colonne alte, da sinistra a destra: {t}', f'column heights, from left to right: {t}'


def d_vista():
    alte = [[1, 3, 1], [2, 1, 1], [1, 1, 0]]
    davanti = tuple(max(c) for c in zip(*alte))
    lato = tuple(max(r) for r in alte)
    return dict(
        figura=pila(alte, True), alt=('Pila di cubetti con una freccia che indica il davanti. Altezze da sinistra a destra, dalla fila in fondo a quella davanti: 1, 3, 1; 2, 1, 1; 1, 1, 0.',
                                      'Stack of small cubes with an arrow pointing at the front. Heights from left to right, from the back row to the front: 1, 3, 1; 2, 1, 1; 1, 1, 0.'),
        giusta=(sagoma(davanti), dire_sagoma(davanti)), sbagliate=[(sagoma(s), dire_sagoma(s)) for s in (davanti[::-1], lato, lato[::-1], (2, 3, 2))],
        domanda=('Quale sagoma si vede guardando la pila nella direzione della freccia?', 'Which outline do you see when looking at the stack in the direction of the arrow?'),
        spiegazione=('Di ogni colonna si vede il punto più alto, anche se è in fondo. Da sinistra a destra le altezze massime sono 2, 3 e 1.',
                     'For each column you see its highest point, even if it is at the back. From left to right the maximum heights are 2, 3 and 1.'))


# --- grafici ---

def assi(w, h, tacche, scala):
    return ''.join(linea(40, h - 30 - t * scala, w - 8, h - 30 - t * scala, 'guida') + scritta(34, h - 25 - t * scala, t, 'destra', 13) for t in tacche)


def d_barre():
    anni, sedi = range(2021, 2026), {'A': (120, 150, 160, 200, 180), 'B': (80, 90, 120, 110, 150)}
    prima, dopo = (sum(s[k] for s in sedi.values()) for k in (0, -1))
    assert (prima, dopo) == (200, 330)
    corpo = assi(360, 230, (0, 50, 100, 150, 200), .85)
    for k, anno in enumerate(anni):
        for j, valori in enumerate(sedi.values()):
            x, alta = 50 + k * 60 + j * 24, valori[k] * .85
            corpo += rett(x, 200 - alta, 24, alta, ('f2', 'f1')[j]) + scritta(x + 12, 195 - alta, valori[k], '', 11)
        corpo += scritta(74 + k * 60, 219, anno, '', 13)
    corpo = f'<g transform="translate(0 24)">{corpo}</g>' + rett(50, 4, 13, 13, 'f2') + scritta(69, 16, 'A', 'sinistra', 13) + rett(100, 4, 13, 13, 'f1') + scritta(119, 16, 'B', 'sinistra', 13)
    dati = '; '.join(f'{anno}: A {a}, B {b}' for anno, a, b in zip(anni, *sedi.values()))
    return dict(
        figura=svg(360, 254, corpo), alt=(f'Grafico a barre. {dati}.', f'Bar chart. {dati}.'), larga=True,
        giusta=('65%', '65%'), sbagliate=[(v, v) for v in ('50%', '60%', '130%', '40%')],
        domanda=('Il grafico mostra le persone iscritte in due sedi, A e B. Di quanto è cresciuto il totale delle iscrizioni dal 2021 al 2025?',
                 'The chart shows the number of people enrolled at two sites, A and B. By how much did total enrolment grow from 2021 to 2025?'),
        spiegazione=('Nel 2021 il totale è 120 + 80 = 200, nel 2025 è 180 + 150 = 330. L’aumento è di 130 persone su 200, cioè il 65%. 130 è il numero di persone in più, non la percentuale, mentre 50% è la crescita della sola sede A.',
                     'In 2021 the total is 120 + 80 = 200, in 2025 it is 180 + 150 = 330. The increase is 130 people on 200, which is 65%. 130 is the number of extra people, not the percentage, while 50% is the growth of site A alone.'))


def d_spezzata():
    ore, persone = (8, 10, 12, 14, 16, 18), (10, 20, 30, 25, 40, 20)
    punti = [(66 + 54 * k, 200 - 4.2 * v) for k, v in enumerate(persone)]
    corpo = assi(360, 230, (0, 10, 20, 30, 40), 4.2) + ''.join(linea(*a, *b, 'tratto grosso') for a, b in zip(punti, punti[1:]))
    corpo += ''.join(cerchio(*p, 5, 'f2') + scritta(p[0], 219, o, '', 13) for p, o in zip(punti, ore))
    dati = '; '.join(f'{o}:00: {p}' for o, p in zip(ore, persone))
    return dict(
        figura=svg(360, 230, corpo), alt=(f'Grafico a linea. {dati}.', f'Line chart. {dati}.'), larga=True,
        giusta=('L’aumento più forte fra due rilevazioni è tra le 14 e le 16', 'The largest increase between two readings is from 14:00 to 16:00'),
        sbagliate=[('Il numero di persone cresce senza interruzioni dalle 8 alle 16', 'The number of people grows without a break from 8:00 to 16:00'),
                   ('Tra le 8 e le 10 le persone aumentano del 50%', 'Between 8:00 and 10:00 the number of people grows by 50%'),
                   ('Alle 18 ci sono più persone che alle 10', 'There are more people at 18:00 than at 10:00'),
                   ('Alle 12 le persone sono il doppio che alle 8', 'At 12:00 there are twice as many people as at 8:00')],
        domanda=('Il grafico mostra quante persone sono in una sala d’attesa, dalle 8 alle 18. Quale affermazione è corretta?',
                 'The chart shows how many people are in a waiting room, from 8:00 to 18:00. Which statement is correct?'),
        spiegazione=('Dalle 14 alle 16 si passa da 25 a 40, 15 persone in più; prima l’aumento era di 10 alla volta. Tra le 12 e le 14 c’è un calo, tra le 8 e le 10 il numero raddoppia (+100%), alle 18 sono 20 come alle 10, e alle 12 sono il triplo che alle 8.',
                     'From 14:00 to 16:00 the number goes from 25 to 40, 15 more; before that it rose by 10 at a time. Between 12:00 and 14:00 there is a drop, between 8:00 and 10:00 the number doubles (+100%), at 18:00 there are 20 as at 10:00, and at 12:00 there are three times as many as at 8:00.'))


# --- meccanismi ---

def d_cinghie():
    centri, r, y = (40, 130, 220, 310), 24, 52
    corpo = ''
    for k, (a, b) in enumerate(zip(centri, centri[1:])):
        if k == 1:  # cinghia incrociata: tangenti interne
            s = 2 * r / (b - a)
            dx, dy = r * s, r * math.sqrt(1 - s * s)
            corpo += linea(a + dx, y - dy, b - dx, y + dy) + linea(a + dx, y + dy, b - dx, y - dy)
        else:
            corpo += linea(a, y - r, b, y - r) + linea(a, y + r, b, y + r)
    corpo += ''.join(cerchio(c, y, r, 'f1' if l == 'A' else 'f0') + scritta(c, y + 6, l, 'forte', 17) for c, l in zip(centri, 'ABCD'))
    corpo += '<path class="tratto" fill="none" d="M20 16A42 42 0 0 1 58 15"/>' + freccia(56, 14.5, 64, 19)
    return dict(
        figura=svg(350, 92, corpo), larga=True,
        alt=('Quattro ruote in fila, A, B, C e D, collegate da cinghie. Fra A e B e fra C e D le cinghie sono dritte, fra B e C la cinghia è incrociata. A gira in senso orario.',
             'Four wheels in a row, A, B, C and D, joined by belts. The belts between A and B and between C and D are straight, the one between B and C is crossed. A turns clockwise.'),
        giusta=('Solo A e B', 'Only A and B'), sbagliate=[('Solo A', 'Only A'), ('Solo A e C', 'Only A and C'), ('Solo A, B e D', 'Only A, B and D'), ('Tutte', 'All of them')],
        domanda=('La ruota A gira in senso orario. Quali ruote girano in senso orario?', 'Wheel A turns clockwise. Which wheels turn clockwise?'),
        spiegazione=('Una cinghia dritta mantiene il verso, una incrociata lo inverte. B gira come A. Fra B e C la cinghia è incrociata, quindi C gira al contrario, e D gira come C.',
                     'A straight belt keeps the direction, a crossed one reverses it. B turns like A. The belt between B and C is crossed, so C turns the other way, and D turns like C.'))


def bilancia(ox, sinistra, destra):
    def piatto(cx, pezzi):
        largo = 24
        inizio = cx - largo * (len(pezzi) - 1) / 2
        fuori = linea(cx - 40, 50, cx + 40, 50, 'tratto grosso')
        for k, p in enumerate(pezzi):
            x = inizio + largo * k
            fuori += {'c': cerchio(x, 38, 10, 'f2'), 'q': rett(x - 9, 30, 18, 18, 'f1'), 't': poligono([(x, 29), (x + 10, 48), (x - 10, 48)], 'f0')}[p]
        return fuori
    return f'<g transform="translate({ox} 0)">{piatto(44, sinistra)}{piatto(136, destra)}' + linea(44, 50, 44, 60) + linea(136, 50, 136, 60) + linea(44, 60, 136, 60) + poligono([(90, 60), (102, 84), (78, 84)], 'f0') + '</g>'


def d_bilance():
    return dict(
        figura=svg(180, 180, bilancia(0, 'cc', 'qqq') + f'<g transform="translate(0 92)">{bilancia(0, "q", "tt")}</g>'),
        alt=('Due bilance in equilibrio. Nella prima 2 cerchi pesano come 3 quadrati. Nella seconda 1 quadrato pesa come 2 triangoli.',
             'Two balanced scales. On the first, 2 circles weigh as much as 3 squares. On the second, 1 square weighs as much as 2 triangles.'),
        giusta=('3', '3'), sbagliate=[(v, v) for v in ('2', '4', '5', '6')],
        domanda=('Le due bilance sono in equilibrio. Quanti triangoli servono per equilibrare un solo cerchio?', 'Both scales are balanced. How many triangles are needed to balance a single circle?'),
        spiegazione=('Ogni quadrato vale 2 triangoli, quindi 3 quadrati ne valgono 6. Due cerchi pesano come 6 triangoli, uno solo come 3. Rispondere 6 vuol dire dimenticare che i cerchi sul piatto sono due.',
                     'Each square is worth 2 triangles, so 3 squares are worth 6. Two circles weigh as much as 6 triangles, one circle as much as 3. Answering 6 means forgetting that there are two circles on the scale.'))


def d_schema():
    v = 5
    while v <= 30:
        v *= 2
    assert v - 3 == 37
    def disegna(raddoppia, si, togli, scrivi):
        return svg(270, 292, freccia(120, 34, 120, 58) + rett(70, 4, 100, 30, 'f0') + scritta(120, 25, 'n = 5')
                   + rett(60, 58, 120, 32, 'f1') + scritta(120, 79, raddoppia) + freccia(120, 90, 120, 112)
                   + poligono([(120, 112), (185, 147), (120, 182), (55, 147)], 'f0') + scritta(120, 152, 'n &gt; 30?')
                   + linea(185, 147, 235, 147) + linea(235, 147, 235, 74) + freccia(235, 74, 181, 74) + scritta(208, 140, 'no')
                   + freccia(120, 182, 120, 208) + scritta(134, 200, si, 'sinistra') + rett(60, 208, 120, 32, 'f1') + scritta(120, 229, togli)
                   + freccia(120, 240, 120, 258) + scritta(120, 280, scrivi, 'forte'))
    return dict(
        figura=(disegna('raddoppia n', 'sì', 'togli 3 a n', 'risultato: n'), disegna('double n', 'yes', 'subtract 3', 'result: n')),
        alt=('Schema: si parte da n uguale a 5. Si raddoppia n. Se n non è maggiore di 30 si torna a raddoppiare. Se è maggiore di 30 si toglie 3 e si legge il risultato.',
             'Flow chart: start with n equal to 5. Double n. If n is not greater than 30, go back and double again. If it is greater than 30, subtract 3 and read the result.'),
        giusta=('37', '37'), sbagliate=[(v, v) for v in ('17', '27', '40', '77')],
        domanda=('Seguendo lo schema, quale risultato si ottiene?', 'Following the chart, what result do you get?'),
        spiegazione=('I valori di n sono 10, 20 e 40. Con 40 la risposta alla domanda è sì, quindi si esce dal giro e si toglie 3: 40 − 3 = 37.',
                     'The values of n are 10, 20 and 40. With 40 the answer to the question is yes, so you leave the loop and subtract 3: 40 − 3 = 37.'))


def domande():
    """Le domande in (chiave, lingua) → dati, con le opzioni come coppie figura e testo."""
    fuori = []
    for nome, crea in sorted(globals().items()):
        if not nome.startswith('d_'):
            continue
        d = crea()
        voci = [d['giusta'], *d['sbagliate']]
        disegnate = voci[0][0].startswith('<svg')
        versioni = []
        for l in (0, 1):
            testi = [t[l] for _, t in voci] if disegnate else [v[l] for v in voci]
            v = {'domanda': d['domanda'][l], 'giusta': testi[0], 'sbagliate': testi[1:], 'spiegazione': d['spiegazione'][l]}
            if 'figura' in d:
                v['figura'] = {'svg': d['figura'] if isinstance(d['figura'], str) else d['figura'][l], 'testo': d['alt'][l]}
                if d.get('larga'):
                    v['figura']['larga'] = True
            if disegnate:
                v['disegni'] = dict(zip(testi, (s for s, _ in voci)))
                assert len(set(v['disegni'].values())) == 5, nome
            versioni.append(v)
        fuori.append((nome[2:].replace('_', '-'), *versioni))
    return fuori
