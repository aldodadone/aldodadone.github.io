"""Costruisce studenti/dati/biologia.json dai moduli degli argomenti."""

import sys
from pathlib import Path

QUI = Path(__file__).resolve().parent
sys.path.insert(0, str(QUI))

from comune import Banco  # noqa: E402

MODULI = [
    'biologia_biomolecole',
    'biologia_cellula',
    'biologia_membrana',
    'biologia_metabolismo',
    'biologia_genetica',
    'biologia_ereditarieta',
    'biologia_evoluzione',
    'biologia_animali',
    'biologia_piante',
    'biologia_ecologia',
    'biologia_microbi',
    'biologia_estesa',
    'biologia_estesa2',
    'biologia_estesa3',
    'biologia_nuovi',
    'biologia_testi',
]


def main():
    b = Banco('biologia', 'Biologia')
    for nome in MODULI:
        modulo = __import__(nome)
        modulo.aggiungi(b)
    errori = b.controlla()
    if errori:
        print('ERRORI:')
        for e in errori[:40]:
            print(' -', e)
        return 1
    b.scrivi()
    return 0


if __name__ == '__main__':
    sys.exit(main())
