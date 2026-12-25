"""Scrive i gruppi 3 e 4 delle domande d'esame: `studenti/dati/simulazione/{materia}-{3,4}.json`.

Ogni gruppo ha 31 domande con la stessa divisione per unità e tipo della prova vera.
Uso: python3 strumenti/simulazioni/nuove_prove.py
"""
import nuove_biologia
import nuove_chimica
import nuove_fisica
from seconda_prova import costruisci

if __name__ == '__main__':
    for nome, modulo in (('biologia', nuove_biologia), ('chimica', nuove_chimica), ('fisica', nuove_fisica)):
        for numero, domande in ((3, modulo.TERZO), (4, modulo.QUARTO)):
            print(nome, numero, len(costruisci(nome, domande, numero)['domande']))
