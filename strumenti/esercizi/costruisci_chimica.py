"""Costruisce studenti/dati/chimica.json dai moduli degli argomenti."""

import sys
from pathlib import Path

QUI = Path(__file__).resolve().parent
sys.path.insert(0, str(QUI))

from comune import Banco  # noqa: E402

MODULI = [
    'chimica_materia',
    'chimica_atomo',
    'chimica_legami',
    'chimica_moli',
    'chimica_gas',
    'chimica_soluzioni',
    'chimica_acidi',
    'chimica_redox',
    'chimica_equilibrio',
    'chimica_termochimica',
    'chimica_organica',
    'chimica_storica',
    'chimica_estesa',
    'chimica_estesa2',
    'chimica_estesa3',
    'chimica_estesa4',
    'chimica_nuovi',
    'chimica_testi',
]


def main():
    b = Banco('chimica', 'Chimica')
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
