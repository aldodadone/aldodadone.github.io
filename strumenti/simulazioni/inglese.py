"""Domande di scienze in inglese per i test delle università private.

Nascono da tre cose, tutte al livello delle superiori:
- `private/en/ragionamento-*.txt`: domande scritte una a una, come negli altri testi;
- `private/en/schede-*.txt`: gruppi di termini confrontabili (`# Which … | …`), ognuno
  con una descrizione che vale solo per lui; ogni termine dà due domande;
- i calcoli qui sotto, ognuno provato su più dati: il risultato lo fa il computer.
Le domande nate dallo stesso termine o dallo stesso calcolo hanno la stessa chiave,
quindi in una prova ne esce una sola.
"""
import math
import random
from fractions import Fraction
from pathlib import Path

QUI = Path(__file__).parent / 'private' / 'en'


def grande(t):
    return t[:1].upper() + t[1:]


# --- schede ---

def schede(materia):
    fuori = []
    for blocco in (QUI / f'schede-{materia}.txt').read_text(encoding='utf-8').strip().split('\n\n'):
        testata, *righe = blocco.split('\n')
        quale = testata[2:].split(' | ')[0]
        voci = [tuple(r.split(' | ')) for r in righe]
        assert len(voci) >= 5 and all(len(v) == 2 for v in voci), testata
        assert len({v[0] for v in voci}) == len({v[1] for v in voci}) == len(voci), testata
        for nome, dice in voci:
            chiave = f'{quale}|{nome}'
            rng = random.Random(chiave)
            altri = [v for v in voci if v[0] != nome]
            a, b = rng.sample(altri, 4), rng.sample(altri, 4)
            spiega = lambda v: f'{grande(nome)} {dice}. By contrast, {v[0]} {v[1]}.'
            if quale.startswith('Which term') and dice.startswith('is '):
                domanda = f'What do we call {dice[3:]}?'
            else:
                domanda = f'{"Which of these" if quale.startswith("Which term") else quale} {dice}?'
            fuori.append((chiave, {'domanda': domanda, 'giusta': grande(nome), 'sbagliate': [grande(v[0]) for v in a], 'spiegazione': spiega(a[0])}))
            frase = lambda v: grande(v[1].removeprefix('is '))
            fuori.append((chiave, {'domanda': f'Which description fits {nome}?', 'giusta': frase((nome, dice)), 'sbagliate': [frase(v) for v in b], 'spiegazione': spiega(b[0])}))
    return fuori


# --- calcoli ---

def en(v, cifre=4):
    """Numero all'inglese, senza zeri inutili e con le migliaia staccate da 10 000 in su."""
    t = f'{round(v, cifre):.{cifre}f}'.rstrip('0').rstrip('.')
    intero, punto, resto = t.partition('.')
    if len(intero) > 4:
        intero = f'{int(intero):,}'.replace(',', ' ')
    return intero + punto + resto


def calcolo(tema, casi, funzione):
    """funzione(*caso) → (domanda, risultato, errori tipici, misura, spiegazione)."""
    fuori = []
    for caso in casi:
        domanda, giusto, errori, misura, spiega = funzione(*caso)
        coda = misura if misura in ('', '%', '×') else f' {misura}'
        assert abs(round(giusto, 3) - giusto) < 1e-9 and giusto > 0, (tema, caso, giusto)
        sbagliate = []
        for e in [*errori, giusto * 2, giusto / 2, giusto * 10, giusto / 10, giusto * 4, giusto * 3, giusto * 5]:
            t = en(e) + coda
            if e > 0 and abs(round(e, 3) - e) < 1e-9 and t != en(giusto) + coda and t not in sbagliate and not (misura == '%' and e >= 100):
                sbagliate.append(t)
        fuori.append((f'calcolo|{tema}', {'domanda': domanda, 'giusta': en(giusto) + coda, 'sbagliate': sbagliate[:4], 'spiegazione': spiega}))
    return fuori


def frazione(tema, casi, funzione):
    """Come `calcolo`, ma con probabilità scritte come frazioni."""
    fuori = []
    for caso in casi:
        domanda, giusta, sbagliate, spiega = funzione(*caso)
        assert len({giusta, *sbagliate}) == 5, (tema, caso)
        fuori.append((f'calcolo|{tema}', {'domanda': domanda, 'giusta': str(giusta), 'sbagliate': [str(s) for s in sbagliate], 'spiegazione': spiega}))
    return fuori


C = calcolo
Q = Fraction


def biologia():
    basi = {'adenine': 'thymine', 'guanine': 'cytosine', 'thymine': 'adenine', 'cytosine': 'guanine'}
    yield from C('complementary bases', [(18, 'adenine', 'guanine'), (22, 'thymine', 'cytosine'), (35, 'guanine', 'adenine'), (28, 'cytosine', 'thymine'), (12, 'adenine', 'cytosine')],
                 lambda p, x, y: (f'In a double-stranded DNA, {x} makes up {p}% of the bases. What percentage is {y}?', 50 - p, [p, 100 - 2 * p, 100 - p, 2 * p], '%',
                                  f'{grande(x)} pairs with {basi[x]}, so together they are {2 * p}%. The other two bases share the remaining {100 - 2 * p}% equally: {50 - p}% each.'))
    yield from C('codons', [(300,), (450,), (900,), (1200,), (150,)],
                 lambda b: (f'The coding part of an mRNA has {b} bases, including the stop codon. How many amino acids does the protein have at first?', b / 3 - 1, [b / 3, b, b * 3, b / 3 + 1], '',
                            f'Every codon has three bases: {b} ÷ 3 = {b // 3} codons. The last one is a stop codon and adds no amino acid, so there are {b // 3 - 1}.'))
    yield from C('cell divisions', [(3, 20), (4, 30), (5, 20), (6, 10), (7, 20)],
                 lambda g, m: (f'A bacterium divides every {m} minutes. Starting from one cell, how many are there after {g * m} minutes?', 2 ** g, [2 * g, 2 ** (g - 1), 2 ** (g + 1), g * m], '',
                               f'There are {g * m} ÷ {m} = {g} divisions, and each one doubles the number: 2 multiplied by itself {g} times gives {2 ** g}.'))
    yield from C('cardiac output', [(70, 70), (60, 80), (75, 60), (80, 75), (50, 90)],
                 lambda f, v: (f'A heart beats {f} times a minute and each ventricle pumps {v} mL per beat. How many litres does each ventricle pump in a minute?', f * v / 1000, [f + v, f * v / 100, f * v / 500, f * v / 10000], 'L',
                               f'{f} × {v} mL = {en(f * v)} mL per minute, that is {en(f * v / 1000)} L.'))
    yield from C('chromosome numbers', [(46, 'human'), (78, 'dog'), (38, 'cat'), (8, 'fruit fly'), (64, 'horse')],
                 lambda n, a: (f'A {a} body cell has {n} chromosomes. How many chromosomes come from only one of the two parents?', n / 2, [n, 2 * n, n / 2 - 1, n / 2 + 1], '',
                               f'Each parent contributes one haploid gamete, with half of the chromosomes: {n} ÷ 2 = {n // 2}.'))
    yield from C('magnification', [(40, 10), (20, 10), (100, 10), (10, 15), (60, 10)],
                 lambda o, l: (f'A microscope has a {l}× eyepiece and a {o}× objective. What is the total magnification?', o * l, [o + l, o / l, o * l * 10, o], '×',
                               f'The two magnifications are multiplied, not added: {l} × {o} = {o * l}.'))
    yield from C('real size', [(50, 1000), (20, 400), (40, 800), (30, 600), (12, 400)],
                 lambda mm, x: (f'In a photograph taken at {x}× magnification a cell is {mm} mm long. What is its real length?', mm * 1000 / x, [mm * 100 / x, mm * 10000 / x, mm * 2000 / x, mm * 500 / x], 'µm',
                                f'{mm} mm is {en(mm * 1000)} µm. Dividing by the magnification: {en(mm * 1000)} ÷ {x} = {en(mm * 1000 / x)} µm.'))
    yield from C('energy in food', [(10, 5, 20), (20, 10, 10), (5, 10, 30), (30, 10, 40), (15, 20, 25)],
                 lambda g, p, c: (f'A snack contains {g} g of fat, {p} g of protein and {c} g of carbohydrate. How many kcal does it provide? (fat 9 kcal/g, protein and carbohydrate 4 kcal/g)',
                                  9 * g + 4 * (p + c), [4 * (g + p + c), 9 * (g + p + c), 9 * g + 4 * c, 4 * g + 9 * (p + c)], 'kcal',
                                  f'Fat gives 9 × {g} = {9 * g} kcal, protein and carbohydrate 4 × {p + c} = {4 * (p + c)} kcal. In all {9 * g + 4 * (p + c)} kcal.'))
    incroci = [('Aa × Aa', 'the recessive trait', Q(1, 4), 'Only aa shows it: one combination out of four.'), ('Aa × aa', 'the recessive trait', Q(1, 2), 'Half of the offspring receive a from both parents.'),
               ('Aa × Aa', 'the heterozygous genotype', Q(1, 2), 'Aa can come about in two ways out of four.'), ('Aa × Aa', 'the dominant trait', Q(3, 4), 'AA and Aa both show it: three combinations out of four.')]
    tutte = [Q(1, 4), Q(1, 2), Q(3, 4), Q(1, 3), Q(1, 8), Q(2, 3)]
    yield from frazione('one gene', incroci, lambda i, t, g, s: (f'Allele A is dominant over a. In the cross {i}, what is the probability of {t} in one offspring?', g, [x for x in tutte if x != g][:4], s))
    due = [('AaBb × AaBb', 'both recessive traits', Q(1, 16), '1/4 × 1/4 = 1/16'), ('AaBb × AaBb', 'both dominant traits', Q(9, 16), '3/4 × 3/4 = 9/16'),
           ('AaBb × aabb', 'both recessive traits', Q(1, 4), '1/2 × 1/2 = 1/4'), ('AaBb × AaBb', 'the dominant trait of the first gene and the recessive one of the second', Q(3, 16), '3/4 × 1/4 = 3/16')]
    tutte2 = [Q(1, 16), Q(3, 16), Q(1, 4), Q(9, 16), Q(1, 2), Q(1, 8)]
    yield from frazione('two genes', due, lambda i, t, g, s: (f'Two genes are on different chromosomes, and A and B are dominant. In the cross {i}, what is the probability of {t}?', g, [x for x in tutte2 if x != g][:4], f'The two genes are independent, so the probabilities are multiplied: {s}.'))


MOLARI = {'H₂O': 18, 'CO₂': 44, 'NaOH': 40, 'CaCO₃': 100, 'NH₃': 17, 'CH₄': 16, 'O₂': 32, 'NaCl': 58.5, 'HCl': 36.5, 'H₂SO₄': 98, 'N₂': 28, 'C₆H₁₂O₆': 180}


def chimica():
    M = MOLARI
    yield from C('mass to moles', [('H₂O', 54), ('CO₂', 88), ('NaOH', 20), ('CaCO₃', 25), ('CH₄', 80), ('O₂', 16), ('C₆H₁₂O₆', 90)],
                 lambda f, g: (f'How many moles are there in {g} g of {f}? (molar mass {en(M[f])} g/mol)', g / M[f], [M[f] / g, g * M[f], g / M[f] + 1], 'mol', f'Moles are mass divided by molar mass: {g} ÷ {en(M[f])} = {en(g / M[f])} mol.'))
    yield from C('moles to mass', [('H₂O', 2.5), ('NaCl', 2), ('NH₃', 3), ('CO₂', .5), ('H₂SO₄', .5), ('NaOH', .25), ('N₂', 1.5)],
                 lambda f, n: (f'What is the mass of {en(n)} mol of {f}? (molar mass {en(M[f])} g/mol)', n * M[f], [M[f] / n, M[f], M[f] + n], 'g', f'Mass is moles times molar mass: {en(n)} × {en(M[f])} = {en(n * M[f])} g.'))
    atomi = 'H = 1, C = 12, N = 14, O = 16, Na = 23, S = 32, Ca = 40'
    yield from C('molar mass', [('C₂H₅OH', 46, '2 × 12 + 6 × 1 + 16'), ('Ca(OH)₂', 74, '40 + 2 × (16 + 1)'), ('Na₂SO₄', 142, '2 × 23 + 32 + 4 × 16'), ('HNO₃', 63, '1 + 14 + 3 × 16'), ('CH₃COOH', 60, '2 × 12 + 4 × 1 + 2 × 16'), ('CO(NH₂)₂', 60, '12 + 16 + 2 × (14 + 2 × 1)'), ('Na₂CO₃', 106, '2 × 23 + 12 + 3 × 16')],
                 lambda f, m, c: (f'What is the molar mass of {f}? ({atomi})', m, [m - 16, m + 16, m - 12, m + 1], 'g/mol', f'Add up the atomic masses, taking the subscripts into account: {c} = {m} g/mol.'))
    yield from C('molarity', [(2, 4), (.5, .25), (3, 2), (.2, .5), (1.5, .5), (.3, 2)],
                 lambda n, v: (f'{en(n)} mol of a salt are dissolved to make {en(v)} L of solution. What is the molarity?', n / v, [n * v, v / n, n + v], 'mol/L', f'Molarity is moles divided by litres of solution: {en(n)} ÷ {en(v)} = {en(n / v)} mol/L.'))
    yield from C('moles in a volume', [(.5, 200), (2, 250), (.1, 500), (1.5, 100), (.4, 50), (3, 300)],
                 lambda m, v: (f'How many moles of solute are there in {v} mL of a {en(m)} M solution?', m * v / 1000, [m * v, m * 1000 / v, m * v / 100], 'mol', f'Turn the volume into litres: {en(v / 1000)} L. Then {en(m)} × {en(v / 1000)} = {en(m * v / 1000)} mol.'))
    yield from C('dilution', [(2, 50, 200), (6, 10, 100), (1, 25, 250), (3, 100, 300), (5, 20, 400), (.8, 50, 100)],
                 lambda c, a, b: (f'{a} mL of a {en(c)} M solution are diluted with water to a final volume of {b} mL. What is the new concentration?', c * a / b, [c * b / a, c * a / (a + b), c, c * a / b * 2], 'M', f'The moles do not change, so C₁V₁ = C₂V₂: {en(c)} × {a} ÷ {b} = {en(c * a / b)} M.'))
    yield from C('percentage by mass', [(20, 180), (15, 135), (30, 90), (25, 475), (12, 88), (40, 160)],
                 lambda s, w: (f'{s} g of sugar are dissolved in {w} g of water. What is the percentage by mass of sugar?', 100 * s / (s + w), [100 * s / w, s, 100 * w / (s + w)], '%', f'The solution has a mass of {s} + {w} = {s + w} g, not {w} g. So {s} ÷ {s + w} × 100 = {en(100 * s / (s + w))}%.'))
    yield from C('pH of a strong acid', [(1,), (2,), (3,), (4,), (5,)],
                 lambda k: (f'What is the pH of a solution of HCl with a concentration of {en(10.0 ** -k, 6)} mol/L?', k, [14 - k, 7, k + 1, 10 - k, 14], '', f'HCl is a strong acid, so [H⁺] = 10 to the power −{k} mol/L. The pH is the exponent with the sign changed: {k}.'))
    yield from C('pH of a strong base', [(1,), (2,), (3,), (4,)],
                 lambda k: (f'What is the pH of a solution of NaOH with a concentration of {en(10.0 ** -k, 6)} mol/L at 25 °C?', 14 - k, [k, 7, 14, 13 - k, 10 - k], '', f'NaOH is a strong base, so pOH = {k}. At 25 °C pH + pOH = 14, so the pH is 14 − {k} = {14 - k}.'))
    yield from C('titration', [(20, .1, .2), (25, .2, .1), (30, .5, .25), (40, .1, .4), (10, .3, .1), (50, .2, .5)],
                 lambda v, a, b: (f'How many mL of {en(b)} M NaOH are needed to neutralise {v} mL of {en(a)} M HCl?', v * a / b, [v, v * b / a, v * a * b, v + 10], 'mL', f'One mole of NaOH reacts with one mole of HCl, so {v} × {en(a)} ÷ {en(b)} = {en(v * a / b)} mL.'))
    yield from C('neutrons', [('sodium-23', 23, 11), ('iron-56', 56, 26), ('chlorine-37', 37, 17), ('carbon-14', 14, 6), ('uranium-238', 238, 92), ('iodine-131', 131, 53)],
                 lambda x, a, z: (f'How many neutrons are there in an atom of {x}? (Z = {z})', a - z, [z, a, a + z, a - z + 1], '', f'The number after the name is the mass number. Neutrons are {a} − {z} = {a - z}.'))
    yield from C('electrons in ions', [('Ca²⁺', 20, 2), ('Al³⁺', 13, 3), ('S²⁻', 16, -2), ('Br⁻', 35, -1), ('K⁺', 19, 1), ('N³⁻', 7, -3), ('Fe³⁺', 26, 3)],
                 lambda x, z, q: (f'How many electrons does the ion {x} have? (Z = {z})', z - q, [z, z + q, z - q + 1, 2 * z], '', f'The neutral atom has {z} electrons. A charge of {abs(q)}{"+" if q > 0 else "−"} means that {abs(q)} {"has" if abs(q) == 1 else "have"} been {"lost" if q > 0 else "gained"}: {z - q}.'))
    yield from C('oxidation number', [('manganese', 'KMnO₄', 7, 'K is +1 and the four O add up to −8'), ('chromium', 'K₂Cr₂O₇', 6, 'the two K add up to +2 and the seven O to −14, so the two Cr share +12'), ('nitrogen', 'HNO₃', 5, 'H is +1 and the three O add up to −6'), ('carbon', 'CO₂', 4, 'the two O add up to −4'), ('iron', 'Fe₂O₃', 3, 'the three O add up to −6, shared by two Fe'), ('chlorine', 'HClO', 1, 'H is +1 and O is −2')],
                 lambda e, f, n, s: (f'The oxidation number of {e} in {f} is positive. What is it?', n, [x for x in (2, 3, 4, 5, 6, 7) if x != n], '', f'In a neutral compound the oxidation numbers add up to zero: {s}. So {e} is +{n}.'))
    yield from C('Boyle', [(2, 3, 6), (1, 10, 5), (4, 6, 8), (3, 4, 2), (5, 2, 1), (1.5, 8, 4)],
                 lambda p, v, w: (f'A gas occupies {v} L at {en(p)} atm. At constant temperature its volume becomes {w} L. What is the new pressure?', p * v / w, [p * w / v, p, p * v, p + v], 'atm', f'At constant temperature P × V does not change: {en(p)} × {v} ÷ {w} = {en(p * v / w)} atm.'))
    yield from C('Charles', [(2, 300, 450), (4, 200, 300), (6, 300, 400), (5, 250, 500), (3, 270, 360), (8, 400, 300)],
                 lambda v, a, b: (f'At constant pressure, {v} L of gas are brought from {a} K to {b} K. What is the new volume?', v * b / a, [v * a / b, v, v + 1, v * 2], 'L', f'At constant pressure the volume is proportional to the temperature in kelvin: {v} × {b} ÷ {a} = {en(v * b / a)} L.'))
    yield from C('molar volume', [(.5,), (2,), (3,), (.25,), (1.5,)],
                 lambda n: (f'What volume do {en(n)} mol of an ideal gas occupy at 0 °C and 1 atm? (molar volume 22.4 L/mol)', n * 22.4, [22.4 / n, 22.4, n * 24, 22.4 + n], 'L', f'{en(n)} × 22.4 = {en(n * 22.4)} L, whatever the gas.'))
    yield from C('stoichiometry of water', [(4,), (6,), (3,), (10,), (1,)],
                 lambda n: (f'In 2 H₂ + O₂ → 2 H₂O, how many moles of O₂ react with {n} mol of H₂?', n / 2, [n, 2 * n, n + 1, n / 4], 'mol', f'The coefficients say that 1 mol of O₂ reacts with 2 mol of H₂: {n} ÷ 2 = {en(n / 2)} mol.'))
    yield from C('stoichiometry of ammonia', [(6,), (9,), (3,), (12,), (1.5,)],
                 lambda n: (f'In N₂ + 3 H₂ → 2 NH₃, how many moles of NH₃ form from {en(n)} mol of H₂ with excess N₂?', n * 2 / 3, [n, n * 3 / 2, n / 3, 2 * n], 'mol', f'3 mol of H₂ give 2 mol of NH₃: {en(n)} × 2 ÷ 3 = {en(n * 2 / 3)} mol.'))
    yield from C('mass from an equation', [(50,), (25,), (200,), (10,), (75,)],
                 lambda g: (f'Heating CaCO₃ gives CaO + CO₂. What mass of CO₂ comes from {g} g of CaCO₃? (CaCO₃ = 100 g/mol, CO₂ = 44 g/mol)', g * .44, [g * .56, g, g / 2, 44], 'g', f'{g} g of CaCO₃ are {en(g / 100)} mol and give the same number of moles of CO₂: {en(g / 100)} × 44 = {en(g * .44)} g.'))
    yield from C('percentage yield', [(20, 15), (50, 40), (80, 60), (25, 10), (40, 36), (200, 130)],
                 lambda t, r: (f'A reaction should give {t} g of product, but only {r} g are obtained. What is the percentage yield?', 100 * r / t, [100 - 100 * r / t, r, t - r, 100 * r / (t + r)], '%', f'The yield compares what is obtained with the theoretical value: {r} ÷ {t} × 100 = {en(100 * r / t)}%.'))
    yield from C('percentage composition', [('carbon', 'CH₄', 12, 16), ('sulfur', 'SO₂', 32, 64), ('oxygen', 'CaCO₃', 48, 100), ('nitrogen', 'NH₄NO₃', 28, 80), ('carbon', 'C₆H₁₂O₆', 72, 180), ('oxygen', 'SO₃', 48, 80)],
                 lambda e, f, p, t: (f'What percentage of the mass of {f} is {e}? ({e}: {p} g per mole of compound, molar mass {t} g/mol)', 100 * p / t, [100 - 100 * p / t, p, t - p, 50, 25, 10], '%', f'{p} ÷ {t} × 100 = {en(100 * p / t)}%.'))
    yield from C('density', [(54, 20), (39, 5), (193, 10), (80, 100), (23, 2.5), (135, 50)],
                 lambda m, v: (f'A solid has a mass of {m} g and a volume of {en(v)} cm³. What is its density?', m / v, [v / m, m * v, m + v, m - v], 'g/cm³', f'Density is mass divided by volume: {m} ÷ {en(v)} = {en(m / v)} g/cm³.'))
    yield from C('half-life', [(80, 3, 8), (160, 4, 5), (40, 2, 6), (200, 3, 10), (64, 5, 2)],
                 lambda g, k, d: (f'A radioactive isotope has a half-life of {d} days. Of {g} g, how much is left after {k * d} days?', g / 2 ** k, [g / k, g / 2, g - g / 2 ** k, g / 2 ** (k - 1)], 'g', f'{k * d} days are {k} half-lives. The mass halves {k} times: {g} ÷ {2 ** k} = {en(g / 2 ** k)} g.'))
    yield from C('hydrogen atoms', [('alkane', 5, 12), ('alkane', 8, 18), ('alkene', 4, 8), ('alkene', 6, 12), ('alkyne', 5, 8), ('alkyne', 3, 4)],
                 lambda f, n, h: (f'An open-chain {f} with one {"double" if f == "alkene" else "triple"} bond has {n} carbon atoms. How many hydrogen atoms does it have?' if f != 'alkane' else f'An open-chain alkane has {n} carbon atoms. How many hydrogen atoms does it have?', h, [2 * n, 2 * n + 2, 2 * n - 2, n, 4 * n], '',
                                  {'alkane': f'The general formula is CₙH₂ₙ₊₂: 2 × {n} + 2 = {h}.', 'alkene': f'With one double bond the formula is CₙH₂ₙ: 2 × {n} = {h}.', 'alkyne': f'With one triple bond the formula is CₙH₂ₙ₋₂: 2 × {n} − 2 = {h}.'}[f]))
    yield from C('Avogadro', [(2, 12.04), (.5, 3.01), (3, 18.06), (.25, 1.505), (1.5, 9.03)],
                 lambda n, x: (f'How many molecules are there in {en(n)} mol of a gas, in units of 10²³? (Avogadro’s constant 6.02 × 10²³ mol⁻¹)', x, [6.02, 6.02 / n, 6.02 + n], '', f'{en(n)} × 6.02 = {en(x)}, so there are {en(x)} × 10²³ molecules.'))


def fisica():
    yield from C('average speed', [(180, 2), (150, 2.5), (90, 1.5), (240, 3), (100, .5), (315, 3.5)],
                 lambda s, t: (f'A train covers {s} km in {en(t)} h. What is its average speed?', s / t, [s * t, s - t, t / s, s / t + 10], 'km/h', f'Average speed is distance divided by time: {s} ÷ {en(t)} = {en(s / t)} km/h.'))
    yield from C('km/h to m/s', [(36,), (54,), (108,), (18,), (126,), (144,)],
                 lambda v: (f'How many m/s are {v} km/h?', v / 3.6, [v * 3.6, v / 6, v / 36, v / 1.8], 'm/s', f'Divide by 3.6: {v} ÷ 3.6 = {en(v / 3.6)} m/s.'))
    yield from C('acceleration', [(0, 20, 5), (10, 30, 4), (5, 25, 10), (0, 27, 9), (12, 30, 6), (8, 20, 3)],
                 lambda a, b, t: (f'A car goes from {a} m/s to {b} m/s in {t} s. What is its average acceleration?', (b - a) / t, [b / t, (a + b) / t, (b - a) * t, b - a], 'm/s²', f'Divide the change in velocity by the time: ({b} − {a}) ÷ {t} = {en((b - a) / t)} m/s².'))
    yield from C('distance from rest', [(2, 5), (3, 4), (4, 3), (1, 10), (5, 6), (1.5, 4)],
                 lambda a, t: (f'A body starts from rest with a constant acceleration of {en(a)} m/s². How far does it travel in {t} s?', a * t * t / 2, [a * t, a * t * t, a * t / 2, a + t], 'm', f'From rest s = ½at²: ½ × {en(a)} × {t * t} = {en(a * t * t / 2)} m. Leaving out the ½ gives twice as much.'))
    yield from C('free fall speed', [(2,), (3,), (1.5,), (4,), (.5,)],
                 lambda t: (f'A stone falls from rest. Ignoring the air, how fast is it going after {en(t)} s? (g = 10 m/s²)', 10 * t, [5 * t * t, 5 * t, 10, 10 * t * t], 'm/s', f'v = gt = 10 × {en(t)} = {en(10 * t)} m/s, whatever its mass.'))
    yield from C('free fall height', [(2,), (3,), (4,), (1,), (5,)],
                 lambda t: (f'A stone dropped from a bridge hits the water after {t} s. How high is the bridge, ignoring the air? (g = 10 m/s²)', 5 * t * t, [10 * t, 10 * t * t, 5 * t, 15 * t], 'm', f'h = ½gt² = ½ × 10 × {t * t} = {5 * t * t} m.'))
    yield from C('second law', [(12, 3), (50, 10), (90, 15), (7, 2), (200, 40), (36, 8)],
                 lambda f, m: (f'A resultant force of {f} N acts on a body of {m} kg. What is its acceleration?', f / m, [f * m, m / f, f - m, f + m], 'm/s²', f'a = F/m = {f} ÷ {m} = {en(f / m)} m/s².'))
    yield from C('resultant with friction', [(50, 20, 10), (80, 30, 25), (30, 6, 8), (100, 40, 20), (45, 15, 5)],
                 lambda f, a, m: (f'A {m} kg box is pushed with a horizontal force of {f} N while friction is {a} N. What is its acceleration?', (f - a) / m, [f / m, (f + a) / m, a / m, f - a], 'm/s²', f'The resultant force is {f} − {a} = {f - a} N. Dividing by the mass: {f - a} ÷ {m} = {en((f - a) / m)} m/s².'))
    yield from C('weight', [(5,), (70,), (.4,), (12,), (.25,)],
                 lambda m: (f'What is the weight on Earth of a body with a mass of {en(m)} kg? (g = 10 m/s²)', 10 * m, [m, m / 10, 100 * m, 5 * m], 'N', f'Weight is a force: mg = {en(m)} × 10 = {en(10 * m)} N. Mass is measured in kg and does not change with place.'))
    yield from C('spring', [(200, .1), (50, .2), (400, .05), (150, .04), (80, .25)],
                 lambda k, x: (f'A spring has a constant of {k} N/m. What force stretches it by {en(100 * x)} cm?', k * x, [k * x * 100, k / x / 100, k * x / 2, k * x * x], 'N', f'Turn cm into metres: {en(x)} m. Then F = kx = {k} × {en(x)} = {en(k * x)} N.'))
    yield from C('perpendicular forces', [(6, 8, 10), (5, 12, 13), (9, 12, 15), (8, 15, 17), (3, 4, 5)],
                 lambda a, b, c: (f'Two perpendicular forces of {a} N and {b} N act on the same point. What is the magnitude of the resultant?', c, [a + b, b - a, a * b, a * a + b * b], 'N', f'Use Pythagoras’ theorem: the square root of {a}² + {b}² = {a * a + b * b} is {c} N.'))
    yield from C('kinetic energy', [(2, 5), (4, 3), (1000, 10), (.5, 8), (60, 2), (3, 6)],
                 lambda m, v: (f'What is the kinetic energy of a body of {en(m)} kg moving at {v} m/s?', m * v * v / 2, [m * v, m * v * v, m * v / 2, m * m * v / 2], 'J', f'½mv² = ½ × {en(m)} × {v * v} = {en(m * v * v / 2)} J. Remember to square the speed.'))
    yield from C('potential energy', [(3, 4), (50, 2), (.2, 15), (10, 7), (75, 6)],
                 lambda m, h: (f'A body of {en(m)} kg is raised by {h} m. How much gravitational potential energy does it gain? (g = 10 m/s²)', 10 * m * h, [m * h, 5 * m * h, 10 * m, 10 * m + h], 'J', f'mgh = {en(m)} × 10 × {h} = {en(10 * m * h)} J.'))
    yield from C('energy conservation', [(5, 10), (20, 20), (45, 30), (1.25, 5), (80, 40)],
                 lambda h, v: (f'A ball falls from rest from a height of {en(h)} m. With no air, how fast is it going just before landing? (g = 10 m/s²)', v, [10 * h, v / 2, 2 * v, h, v * v], 'm/s', f'mgh becomes ½mv², so v² = 2gh = 2 × 10 × {en(h)} = {v * v} and v = {v} m/s. The mass cancels out.'))
    yield from C('work', [(20, 5), (150, 3), (45, 10), (8, 2.5), (300, .5)],
                 lambda f, s: (f'A force of {f} N moves a box by {en(s)} m in the direction of the force. How much work does it do?', f * s, [f / s, f + s, f * s * 10, f * s / 2], 'J', f'W = F × s = {f} × {en(s)} = {en(f * s)} J.'))
    yield from C('power', [(600, 30), (1500, 5), (9000, 60), (240, 8), (3600, 12)],
                 lambda l, t: (f'A motor does {l} J of work in {t} s. What is its power?', l / t, [l * t, t / l, l - t, l / t * 60], 'W', f'P = W/t = {l} ÷ {t} = {en(l / t)} W.'))
    yield from C('momentum', [(2, 7), (.4, 20), (1200, 15), (70, 3), (.05, 300)],
                 lambda m, v: (f'What is the momentum of a body of {en(m)} kg moving at {v} m/s?', m * v, [m * v * v / 2, v / m, m * v * v, m + v], 'kg·m/s', f'p = mv = {en(m)} × {v} = {en(m * v)} kg·m/s.'))
    yield from C('collision', [(2, 6, 1), (3, 4, 1), (1, 10, 4), (4, 5, 6), (5, 8, 3)],
                 lambda m, v, n: (f'A {m} kg trolley moving at {v} m/s hits a stationary {n} kg trolley and they stick together. What is their speed afterwards?', m * v / (m + n), [v, v / 2, m * v / n, m * v], 'm/s', f'Momentum is conserved: {m} × {v} = {m * v} kg·m/s, shared by {m + n} kg. So the speed is {m * v} ÷ {m + n} = {en(m * v / (m + n))} m/s.'))
    yield from C('lever', [(200, .5, 2), (300, 1, 3), (120, 2, .5), (60, 1.5, 1), (400, .25, 1)],
                 lambda f, a, b: (f'On a lever, a load of {f} N sits {en(a)} m from the fulcrum. What force balances it at {en(b)} m on the other side?', f * a / b, [f, f * b / a, f * a * b, f / 2], 'N', f'The two moments must be equal: {f} × {en(a)} = F × {en(b)}, so F = {en(f * a / b)} N.'))
    yield from C('pressure', [(600, .02), (50, .001), (800, .4), (1200, .3), (30, .0005)],
                 lambda f, a: (f'A force of {f} N acts at right angles on an area of {en(a)} m². What is the pressure?', f / a, [f * a, f, f / a / 100, f / a / 10], 'Pa', f'p = F/A = {f} ÷ {en(a)} = {en(f / a)} Pa.'))
    yield from C('hydrostatic pressure', [(2,), (5,), (10,), (3.5,), (20,)],
                 lambda h: (f'What pressure, in kPa, does fresh water alone exert at a depth of {en(h)} m? (density 1000 kg/m³, g = 10 m/s²)', 10 * h, [h, 100 * h, 10 * h + 100, 5 * h], 'kPa', f'p = density × g × depth = 1000 × 10 × {en(h)} = {en(10000 * h)} Pa, that is {en(10 * h)} kPa. Atmospheric pressure is not included.'))
    yield from C('hydraulic press', [(40, 5, 200), (100, 10, 50), (25, 4, 80), (60, 20, 100), (15, 2, 120)],
                 lambda f, a, b: (f'In a hydraulic press, {f} N act on a piston of {a} cm². What force acts on the other piston, of {b} cm²?', f * b / a, [f, f * a / b, f + b, f * b], 'N', f'The pressure is the same, so the force grows with the area: {f} × {b} ÷ {a} = {en(f * b / a)} N.'))
    yield from C('buoyancy', [(2,), (.5,), (10,), (.03,), (4,)],
                 lambda v: (f'A body is completely submerged in water and displaces {en(v)} L. What is the buoyant force? (1 L of water has a mass of 1 kg, g = 10 m/s²)', 10 * v, [v, 100 * v, v / 10, 5 * v], 'N', f'The force equals the weight of the displaced water: {en(v)} kg × 10 = {en(10 * v)} N.'))
    yield from C('continuity', [(2, 30, 10), (1, 40, 8), (3, 20, 5), (.5, 60, 20), (4, 15, 6)],
                 lambda v, a, b: (f'Water flows at {en(v)} m/s in a pipe with a cross-section of {a} cm². How fast does it flow where the section is {b} cm²?', v * a / b, [v * b / a, v, v * a, v + 1], 'm/s', f'The flow rate is the same: {en(v)} × {a} ÷ {b} = {en(v * a / b)} m/s. It is faster where the pipe is narrower.'))
    yield from C('heating water', [(1, 10), (2, 5), (.5, 20), (3, 10), (.2, 50)],
                 lambda m, d: (f'How much heat, in kJ, raises the temperature of {en(m)} kg of water by {d} °C? (specific heat 4.2 kJ/(kg·K))', 4.2 * m * d, [m * d, 4.2 * d, 4.2 * m, 4.2 * m * d / 10], 'kJ', f'Q = mcΔT = {en(m)} × 4.2 × {d} = {en(4.2 * m * d)} kJ.'))
    yield from C('melting', [(2,), (.5,), (3,), (.1,), (5,)],
                 lambda m: (f'How much heat melts {en(m)} kg of ice at 0 °C? (latent heat of fusion 334 kJ/kg)', 334 * m, [334 / m, 334, 4.2 * m, 334 + m], 'kJ', f'Q = mL = {en(m)} × 334 = {en(334 * m)} kJ. The temperature does not change while the ice melts.'))
    yield from C('mixing water', [(1, 80, 3, 20), (2, 60, 2, 20), (1, 90, 2, 30), (3, 40, 1, 80), (1, 70, 4, 20)],
                 lambda a, s, b, t: (f'You mix {a} kg of water at {s} °C with {b} kg at {t} °C. With no heat loss, what is the final temperature?', (a * s + b * t) / (a + b), [(s + t) / 2, s - t, s + t, (a * t + b * s) / (a + b), s, t], '°C', f'It is the average weighted by the masses: ({a} × {s} + {b} × {t}) ÷ {a + b} = {en((a * s + b * t) / (a + b))} °C.'))
    yield from C('gas law', [(2, 300, 600), (1, 200, 300), (3, 300, 400), (4, 250, 500), (1.5, 300, 360)],
                 lambda p, a, b: (f'A gas in a rigid container is at {en(p)} atm and {a} K. What is its pressure at {b} K?', p * b / a, [p * a / b, p, p + 1, p * 3], 'atm', f'At constant volume pressure is proportional to the temperature in kelvin: {en(p)} × {b} ÷ {a} = {en(p * b / a)} atm.'))
    yield from C('first law', [(500, 200), (800, 300), (150, 50), (1000, 650), (90, 40)],
                 lambda q, l: (f'A gas absorbs {q} J of heat and does {l} J of work on its surroundings. By how much does its internal energy increase?', q - l, [q + l, q, l, q * 2], 'J', f'ΔU = Q − W = {q} − {l} = {q - l} J.'))
    yield from C('efficiency', [(500, 150), (2000, 600), (800, 200), (1200, 480), (400, 100)],
                 lambda q, l: (f'An engine absorbs {q} J of heat and does {l} J of work in each cycle. What is its efficiency?', 100 * l / q, [100 - 100 * l / q, 100 * l / q * 2, 100 * l / q / 2, 50, 10], '%', f'Efficiency is useful work divided by heat absorbed: {l} ÷ {q} × 100 = {en(100 * l / q)}%.'))
    yield from C('Ohm', [(12, 4), (230, 46), (9, 18), (24, 8), (6, 120)],
                 lambda v, r: (f'A resistor of {r} Ω is connected to {v} V. What current flows through it?', v / r, [v * r, r / v, v + r, v - r], 'A', f'I = V/R = {v} ÷ {r} = {en(v / r)} A.'))
    yield from C('series', [(2, 3, 5), (10, 20, 30), (4, 6, 14), (1.5, 2.5, 6), (100, 50, 25)],
                 lambda a, b, c: (f'Three resistors of {en(a)} Ω, {en(b)} Ω and {en(c)} Ω are connected in series. What is the total resistance?', a + b + c, [a * b * c, (a + b + c) / 3, (a + b + c) / 2, a + b], 'Ω', f'In series resistances are added: {en(a + b + c)} Ω.'))
    yield from C('parallel', [(6, 3), (4, 4), (12, 6), (20, 30), (10, 40), (12, 4)],
                 lambda a, b: (f'Two resistors of {a} Ω and {b} Ω are connected in parallel. What is the equivalent resistance?', a * b / (a + b), [a + b, (a + b) / 2, a * b, max(a, b)], 'Ω', f'In parallel R = R₁R₂/(R₁ + R₂) = {a * b} ÷ {a + b} = {en(a * b / (a + b))} Ω. It is always lower than the smaller of the two.'))
    yield from C('electric power', [(230, 2), (12, 5), (9, .5), (110, 4), (5, 2.4)],
                 lambda v, i: (f'A device works at {v} V with a current of {en(i)} A. What is its power?', v * i, [v / i, v + i, v * i * i, v * i / 2], 'W', f'P = VI = {v} × {en(i)} = {en(v * i)} W.'))
    yield from C('electric energy', [(2000, 3), (100, 5), (1500, 2), (60, 10), (800, .5)],
                 lambda p, t: (f'How many kWh does a {p} W appliance use in {en(t)} h?', p * t / 1000, [p * t, p / t / 1000, p * t / 100, p / 1000], 'kWh', f'{p} W is {en(p / 1000)} kW. Then {en(p / 1000)} × {en(t)} = {en(p * t / 1000)} kWh.'))
    yield from C('charge', [(2, 30), (.5, 60), (3, 20), (1.5, 120), (.2, 300)],
                 lambda i, t: (f'A current of {en(i)} A flows for {t} s. How much charge passes?', i * t, [t / i, i / t, i + t, i * t / 60], 'C', f'Q = It = {en(i)} × {t} = {en(i * t)} C.'))
    yield from C('capacitor', [(10, 12), (5, 20), (100, 9), (2.2, 50), (47, 10)],
                 lambda c, v: (f'A capacitor of {en(c)} µF is charged to {v} V. How much charge does it store?', c * v, [c / v, v / c, c * v / 2, c + v], 'µC', f'Q = CV = {en(c)} × {v} = {en(c * v)} µC.'))
    yield from C('wave speed', [(60, 5), (440, .75), (2, 1.5), (100, 3.4), (20, 17)],
                 lambda f, l: (f'A wave has a frequency of {f} Hz and a wavelength of {en(l)} m. What is its speed?', f * l, [f / l, l / f, f + l, f * l / 2], 'm/s', f'v = fλ = {f} × {en(l)} = {en(f * l)} m/s.'))
    yield from C('period', [(50,), (4,), (20,), (100,), (2.5,)],
                 lambda f: (f'What is the period of an oscillation with a frequency of {en(f)} Hz?', 1 / f, [f, 10 / f, 2 / f, 1 / f / 2], 's', f'The period is the inverse of the frequency: 1 ÷ {en(f)} = {en(1 / f)} s.'))
    yield from C('echo', [(2,), (.5,), (3,), (1,), (4,)],
                 lambda t: (f'You shout towards a cliff and hear the echo after {en(t)} s. How far away is the cliff? (speed of sound 340 m/s)', 170 * t, [340 * t, 340 / t, 340, 85 * t], 'm', f'The sound travels there and back: 340 × {en(t)} = {en(340 * t)} m, and the distance is half of that, {en(170 * t)} m.'))
    yield from C('refractive index', [(1.5, 2), (1.25, 2.4), (2, 1.5), (2.5, 1.2), (1.2, 2.5)],
                 lambda n, v: (f'Light travels at 3 × 10⁸ m/s in a vacuum and at {en(v)} × 10⁸ m/s in a material. What is the refractive index of the material?', n, [1 / n, 3 * v, 3 - v, 1], '', f'n = c/v = 3 ÷ {en(v)} = {en(n)}. It has no unit and is never less than 1 for ordinary transparent materials.'))
    yield from C('lens power', [(.5,), (.25,), (.2,), (2,), (.1,)],
                 lambda f: (f'A converging lens has a focal length of {en(100 * f)} cm. What is its power?', 1 / f, [f, 100 * f, 10 / f, 1 / f + 1], 'dioptres', f'Power is the inverse of the focal length in metres: 1 ÷ {en(f)} = {en(1 / f)} dioptres.'))
    yield from C('nuclear half-life', [(800, 2, 3), (640, 5, 4), (1200, 6, 2), (320, 8, 5), (4000, 1, 3)],
                 lambda n, d, k: (f'A source has an activity of {n} Bq and a half-life of {d} {"hour" if d == 1 else "hours"}. What is its activity after {d * k} hours?', n / 2 ** k, [n / k, n / 2, n - n / 2 ** k, n / (2 * k)], 'Bq', f'{d * k} hours are {k} half-lives, so the activity halves {k} times: {n} ÷ {2 ** k} = {en(n / 2 ** k)} Bq.'))
    yield from C('centripetal acceleration', [(10, 5), (4, 2), (20, 50), (6, 9), (30, 100)],
                 lambda v, r: (f'A car travels at {v} m/s around a bend with a radius of {r} m. What is its centripetal acceleration?', v * v / r, [v / r, v * r, v * v, r / v], 'm/s²', f'a = v²/r = {v * v} ÷ {r} = {en(v * v / r)} m/s², directed towards the centre.'))
    yield from C('kelvin', [(27, 300), (127, 400), (-73, 200), (77, 350), (227, 500)],
                 lambda c, k: (f'What is {str(c).replace("-", "−")} °C in kelvin, to the nearest whole number? (0 °C = 273 K)', k, [abs(c), abs(273 - c), k + 73, k + 100], 'K', f'Add 273: {str(c).replace("-", "−")} + 273 = {k} K.'))


def domande(materia):
    """Coppie (chiave, domanda) di schede e calcoli; il ragionamento lo legge `private.py`."""
    return [*schede(materia), *globals()[materia]()]
