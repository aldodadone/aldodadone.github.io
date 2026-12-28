"""Costruisce studenti/dati/matematica.json dai moduli degli argomenti."""

import sys
from pathlib import Path

QUI = Path(__file__).resolve().parent
sys.path.insert(0, str(QUI))

from matematica_comune import Banco  # noqa: E402

MODULI = [
    'matematica_insiemi',
    'matematica_equazioni',
    'matematica_funzioni',
    'matematica_derivate',
    'matematica_limiti',
    'matematica_integrali',
    'matematica_rinforzi',
    'matematica_rinforzi2',
    'matematica_nuovi',
]


def main():
    m = Banco()
    for nome in MODULI:
        modulo = __import__(nome)
        modulo.aggiungi(m)
    errori = m.controlla()
    if errori:
        print('ERRORI:')
        for e in errori[:40]:
            print(' -', e)
        return 1
    m.scrivi()
    return 0


if __name__ == '__main__':
    sys.exit(main())
