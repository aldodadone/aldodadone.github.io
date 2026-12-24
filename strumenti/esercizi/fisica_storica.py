"""Riscrive nel formato esame i 120 esercizi già pubblicati.

Il semestre filtro ha domande a scelta multipla con cinque opzioni e domande a
completamento: le risposte numeriche diventano completamenti (con le forme
accettate, comprese unità e arrotondamenti) e le scelte con quattro opzioni
ricevono la quinta opzione «Nessuna delle precedenti». Il testo delle domande
resta quello scritto a mano, con spiegazione e passaggi.
"""

import json
from pathlib import Path

from comune import forme_numeriche, quarta_variante

SNAPSHOT = Path(__file__).resolve().parent / 'fisica-storica.json'
QUINTA = 'Nessuna delle precedenti'


def aggiungi(b):
    dati = json.loads(SNAPSHOT.read_text(encoding='utf-8'))
    argomenti = {a.id: a for a in b.argomenti}
    saltati = []

    for vecchio in dati['argomenti']:
        arg = argomenti.get(vecchio['id'])
        if not arg:
            continue
        for e in vecchio['esercizi']:
            if e['tipo'] == 'numero':
                esercizio = {
                    'tipo': 'testo',
                    'domanda': e['domanda'],
                    'risposte': forme_numeriche(e['risposta'], e.get('unita', '')),
                    'spiegazione': e['spiegazione'],
                    'passaggi': e['passaggi'],
                }
            elif e['tipo'] == 'scelta':
                opzioni = list(e['opzioni'])
                giusta = opzioni[e['risposta']] if 0 <= e['risposta'] < len(opzioni) else opzioni[0]
                if QUINTA not in opzioni:
                    opzioni.append(QUINTA)
                vera = giusta
                opzioni, giusta = quarta_variante(e['domanda'], opzioni, giusta)
                esercizio = {
                    'tipo': 'scelta',
                    'domanda': e['domanda'],
                    'opzioni': opzioni,
                    'risposta': opzioni.index(giusta),
                    'vera': vera,
                    'spiegazione': e['spiegazione'],
                    'passaggi': e['passaggi'],
                }
            else:
                continue
            try:
                arg._aggiungi(esercizio, e['domanda'])
            except ValueError:
                saltati.append(e['domanda'])

    if saltati:
        print(f'  storici saltati: {len(saltati)} (già presenti nel formato nuovo)')
        for domanda in saltati[:5]:
            print('   ·', domanda[:70])
