"""Scrive `studenti/dati/simulazione/{materia}-ragionamento.json`: domande scritte a mano, tutte diverse.

Uso: python3 strumenti/simulazioni/ragionamento.py
"""
import json
import random

import ragionamento_biologia
import ragionamento_chimica
import ragionamento_fisica
from motore import codice
from seconda_prova import DATI


def prepara(materia, domande):
    sigla = materia[:3]
    rng = random.Random(f'{materia}-ragionamento')
    posti = [k % 5 for k in range(sum(d['tipo'] == 'scelta' for d in domande))]
    rng.shuffle(posti)
    fuori = []
    for d in domande:
        # l'id dipende dal testo: si può aggiungere o spostare una domanda senza cambiare le altre
        nuovo = {'id': f"{sigla}-r-{codice(d['domanda'])}", **{c: d[c] for c in ('unita', 'tipo', 'domanda')}}
        if d['tipo'] == 'scelta':
            assert len(d['sbagliate']) == 4 and len({d['giusta'], *d['sbagliate']}) == 5, d['domanda']
            opzioni = rng.sample(d['sbagliate'], 4)
            posto = posti.pop()
            opzioni.insert(posto, d['giusta'])
            nuovo.update(opzioni=opzioni, risposta=posto)
        else:
            nuovo.update({c: d[c] for c in ('risposte', 'valore', 'tolleranza') if c in d})
        fuori.append({**nuovo, 'spiegazione': d['spiegazione']})
    assert len({d['id'] for d in fuori}) == len(fuori), materia
    return fuori


if __name__ == '__main__':
    for materia, modulo in (('biologia', ragionamento_biologia), ('chimica', ragionamento_chimica), ('fisica', ragionamento_fisica)):
        domande = prepara(materia, modulo.DOMANDE)
        (DATI / f'{materia}-ragionamento.json').write_text(json.dumps({'domande': domande}, ensure_ascii=False, separators=(',', ':')), encoding='utf-8')
        print(materia, len(domande))
