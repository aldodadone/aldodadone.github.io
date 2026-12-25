"""Scrive `studenti/dati/simulazione/{materia}-schede.json` dalle schede di fatti e calcoli.

Uso: python3 strumenti/simulazioni/molte_domande.py
"""
import json

import motore
from seconda_prova import DATI

if __name__ == '__main__':
    elenco = {}
    for materia in ('biologia', 'chimica', 'fisica'):
        motore.ELENCO.clear()
        motore.SOLO_SCELTA.clear()
        prova = json.loads((DATI / f'{materia}.json').read_text(encoding='utf-8'))['domande']
        motore.SOLO_SCELTA.update({d['unita'] for d in prova} - {d['unita'] for d in prova if d['tipo'] == 'testo'})
        domande = __import__(f'schede_{materia}').DOMANDE
        elenco[materia] = list(motore.ELENCO)
        sigla = materia[:3]
        domande = [{**d, 'id': f"{sigla}-{d['id']}"} for d in domande]
        assert len({d['id'] for d in domande}) == len(domande), f'{materia}: domande uguali'
        (DATI / f'{materia}-schede.json').write_text(json.dumps({'domande': domande}, ensure_ascii=False, separators=(',', ':')), encoding='utf-8')
        print(materia, len(domande), len(elenco[materia]))
    (DATI.parents[2] / 'strumenti' / 'simulazioni' / 'elenco_schede.json').write_text(json.dumps(elenco, ensure_ascii=False, indent=1), encoding='utf-8')
