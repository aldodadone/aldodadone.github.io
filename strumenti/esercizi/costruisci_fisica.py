"""Costruisce studenti/dati/fisica.json dai moduli degli argomenti."""

import sys
from pathlib import Path

QUI = Path(__file__).resolve().parent
sys.path.insert(0, str(QUI))

from comune import Banco  # noqa: E402

MODULI = [
    'fisica_misure',
    'fisica_cinematica',
    'fisica_dinamica',
    'fisica_energia',
    'fisica_fluidi',
    'fisica_termodinamica',
    'fisica_elettricita',
    'fisica_magnetismo',
    'fisica_onde',
    'fisica_ottica',
    'fisica_storica',
    'fisica_estesa',
    'fisica_estesa2',
    'fisica_nuovi',
]


def main():
    b = Banco('fisica', 'Fisica')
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
