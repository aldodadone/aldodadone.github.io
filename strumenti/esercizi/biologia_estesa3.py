"""Ultimi esercizi di biologia, per portare ogni argomento alla stessa altezza."""

from biologia_estesa import q
from comune import numero_it


def aggiungi(b):
    # mitosi da più cellule
    arg = b.argomento_esistente('cellula')
    for i, (iniziali, divisioni) in enumerate([(2, 3), (2, 4), (4, 2), (4, 3), (5, 2), (3, 4), (8, 2),
                                               (10, 3), (1, 6), (6, 3), (7, 2), (12, 2), (2, 8), (3, 5), (9, 3)]):
        q(arg, i, f'Da {numero_it(iniziali)} cellule quante se ne ottengono dopo {numero_it(divisioni)} mitosi?',
          iniziali * 2 ** divisioni, 'cellule', [iniziali * divisioni, iniziali + divisioni, iniziali * 2 ** (divisioni - 1), 2 ** divisioni],
          f'Ogni mitosi raddoppia il numero: {numero_it(iniziali)} · 2{_apice(divisioni)} = {numero_it(iniziali * 2 ** divisioni)} cellule.',
          ['Ogni divisione raddoppia le cellule presenti.', f'{numero_it(iniziali)} · {2 ** divisioni}.', f'Si ottengono {numero_it(iniziali * 2 ** divisioni)} cellule.'])

    # energia dell'alcol
    arg = b.argomento_esistente('biomolecole')
    for i, grammi in enumerate([10, 20, 5, 30, 15, 40, 8, 25, 50, 12, 18, 35, 45, 6, 60]):
        q(arg, i, f'Quante chilocalorie forniscono {numero_it(grammi)} g di alcol etilico? (7 kcal/g)',
          grammi * 7, 'kcal', [grammi * 4, grammi * 9, grammi * 7 / 2, grammi],
          f'L’alcol dà 7 kcal per grammo: {numero_it(grammi)} · 7 = {numero_it(grammi * 7)} kcal.',
          ['Ogni grammo di alcol fornisce 7 kcal.', f'{numero_it(grammi)} · 7.', f'Si ottengono {numero_it(grammi * 7)} kcal.'])

    # pompa del potassio
    arg = b.argomento_esistente('membrana')
    for i, cicli in enumerate([2, 4, 6, 9, 12, 15, 30, 45, 60, 90, 120, 150, 300, 15, 6]):
        q(arg, i, f'La pompa sodio-potassio porta dentro 2 ioni K⁺ per ogni ATP consumato. Quanti ioni K⁺ entrano con {numero_it(cicli)} molecole di ATP?',
          2 * cicli, 'ioni', [cicli, cicli * 3, cicli * 4, 2 * cicli + 2],
          f'Ogni ATP sposta 2 ioni K⁺: {numero_it(cicli)} · 2 = {numero_it(2 * cicli)} ioni.',
          ['Un ciclo della pompa consuma un ATP e porta dentro 2 K⁺.', f'{numero_it(cicli)} · 2.', f'Entrano {numero_it(2 * cicli)} ioni.'])

    # portatore per malato
    arg = b.argomento_esistente('ereditarieta')
    for i, (n, malati) in enumerate([(8, 4), (16, 8), (20, 10), (40, 20), (100, 50), (12, 6), (24, 12),
                                      (32, 16), (60, 30), (80, 40), (6, 3), (200, 100)]):
        q(arg, i, f'Un portatore sano (Aa) ha figli con una persona malata (aa). Su {numero_it(n)} figli, quanti si attendono malati?',
          malati, 'figli', [round(n / 4, 2), round(n * 3 / 4, 2), n, round(malati / 2, 2)],
          f'L’incrocio Aa × aa dà metà figli aa: {numero_it(n)} : 2 = {numero_it(malati)}.',
          ['Un genitore trasmette sempre a, l’altro a caso.', 'La probabilità del genotipo aa è 1/2.', f'Ci si attendono {numero_it(malati)} figli malati.'])


def _apice(n):
    cifre = '⁰¹²³⁴⁵⁶⁷⁸⁹'
    return ''.join(cifre[int(c)] for c in str(n))
