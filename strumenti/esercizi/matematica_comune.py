"""Strumenti per la banca di matematica, che ha un formato suo.

Le scienze usano le domande del semestre filtro: cinque opzioni oppure un
completamento. In matematica il risultato di un calcolo si scrive: l'esercizio
numerico ha un campo con la tolleranza, e le scelte restano a quattro opzioni
perché una quinta opzione di riserva non avrebbe senso davanti a un risultato
che si può calcolare.

Gli esercizi già pubblicati restano in testa alla banca, con gli stessi id:
chi ha un progresso salvato non lo perde.

Uso tipico:

    from matematica_comune import Banco
    m = Banco()
    arg = m.argomento('derivate', 'Derivate', 'Triennio', '...')
    arg.numero('Quanto vale f\\'(2) se f(x) = x²?', 4, spiegazione='...', passaggi=[...])
    arg.scelta('Qual è la derivata di x³?', ['3x²', 'x²', '3x', 'x³/3'], '3x²', '...', [...])
    m.scrivi()
"""

import json
import random
from pathlib import Path

from rifinitura import rifinisci

RADICE = Path(__file__).resolve().parents[2]
DATI = RADICE / 'studenti' / 'dati'
SNAPSHOT = Path(__file__).resolve().parent / 'matematica-storica.json'


def apice(n):
    """Esponente in apice: 2⁵, x³, 10⁻²."""
    cifre = '⁰¹²³⁴⁵⁶⁷⁸⁹'
    segno = '⁻' if n < 0 else ''
    return segno + ''.join(cifre[int(c)] for c in str(abs(n)))


class Argomento:
    def __init__(self, banca, id, nome, livello, descr):
        self.banca = banca
        self.id = id
        self.nome = nome
        self.livello = livello
        self.descr = descr
        self.esercizi = []
        self._viste = set()
        self.scartate = 0

    def _aggiungi(self, esercizio, domanda):
        chiave = ' '.join(domanda.lower().split())
        if chiave in self._viste:
            self.scartate += 1
            return
        self._viste.add(chiave)
        self.esercizi.append(esercizio)

    def scelta(self, domanda, opzioni, giusta, spiegazione, passaggi=None):
        opzioni = [str(o).strip() for o in opzioni]
        if len(opzioni) != 4:
            raise ValueError(f'{self.id}: servono quattro opzioni: {domanda[:60]}')
        if giusta not in opzioni:
            raise ValueError(f'{self.id}: la risposta non è fra le opzioni: {domanda[:60]}')
        if len(set(opzioni)) != 4:
            raise ValueError(f'{self.id}: opzioni ripetute: {domanda[:60]}')
        if passaggi is None:
            passaggi = ['Rileggi la richiesta e isola la grandezza che serve.', 'Controlla il risultato con un caso semplice.']
        mescolate = opzioni[:]
        self.banca.rng.shuffle(mescolate)
        self._aggiungi(
            {
                'id': None,
                'tipo': 'scelta',
                'domanda': domanda,
                'opzioni': mescolate,
                'risposta': mescolate.index(giusta),
                'spiegazione': spiegazione,
                'passaggi': list(passaggi),
            },
            domanda,
        )

    def numero(self, domanda, valore, unita='', tolleranza=0.001, spiegazione='', passaggi=None):
        if not isinstance(valore, (int, float)):
            raise ValueError(f'{self.id}: risposta non numerica: {domanda[:60]}')
        if not passaggi:
            passaggi = ['Svolgi i calcoli un passo alla volta.', 'Rileggi il risultato: segno, unità e ordine di grandezza.']
        voce = {
            'id': None,
            'tipo': 'numero',
            'domanda': domanda,
            'risposta': valore,
            'tolleranza': tolleranza,
            'spiegazione': spiegazione,
            'passaggi': list(passaggi),
        }
        if unita:
            voce['unita'] = unita
        self._aggiungi(voce, domanda)


class Banco:
    def __init__(self, seed=20261204):
        self.argomenti = []
        self.rng = random.Random(seed)

    def argomento(self, id, nome, livello, descr):
        a = Argomento(self, id, nome, livello, descr)
        self.argomenti.append(a)
        return a

    def _storici(self):
        if not SNAPSHOT.exists():
            return {}
        dati = json.loads(SNAPSHOT.read_text(encoding='utf-8'))
        return {a['id']: a['esercizi'] for a in dati['argomenti']}

    def _uniti(self, argomento, storici):
        """Gli esercizi storici e quelli nuovi, senza domande ripetute."""
        esercizi = list(storici.get(argomento.id, []))
        viste = {' '.join(e['domanda'].lower().split()) for e in esercizi}
        for e in argomento.esercizi:
            chiave = ' '.join(e['domanda'].lower().split())
            if chiave in viste:
                continue
            viste.add(chiave)
            esercizi.append(e)
        return esercizi

    def controlla(self):
        storici = self._storici()
        errori = []
        viste = set()
        for a in self.argomenti:
            for e in self._uniti(a, storici):
                chiave = ' '.join(e['domanda'].lower().split())
                if chiave in viste:
                    errori.append(f"{a.id}: domanda ripetuta: {e['domanda'][:60]}")
                viste.add(chiave)
                if e['tipo'] == 'scelta':
                    if len(e['opzioni']) != 4:
                        errori.append(f"{a.id}: quattro opzioni attese in «{e['domanda'][:40]}»")
                    elif len(set(e['opzioni'])) != 4:
                        errori.append(f"{a.id}: opzioni ripetute in «{e['domanda'][:40]}»")
                    if not 0 <= e['risposta'] < len(e['opzioni']):
                        errori.append(f"{a.id}: indice della risposta in «{e['domanda'][:40]}»")
                elif e['tipo'] == 'numero':
                    if not isinstance(e['risposta'], (int, float)):
                        errori.append(f"{a.id}: risposta non numerica in «{e['domanda'][:40]}»")
                    if e.get('tolleranza', 0) <= 0:
                        errori.append(f"{a.id}: tolleranza mancante in «{e['domanda'][:40]}»")
                elif e['tipo'] == 'testo':
                    if not e.get('risposte'):
                        errori.append(f"{a.id}: risposta testuale mancante in «{e['domanda'][:40]}»")
                else:
                    errori.append(f"{a.id}: tipo sconosciuto in «{e['domanda'][:40]}»")
                if not e['spiegazione'] or len(e['passaggi']) == 1:
                    errori.append(f"{a.id}: spiegazione o passaggi mancanti in «{e['domanda'][:40]}»")
        return errori

    def scrivi(self):
        storici = self._storici()
        argomenti = []
        for a in self.argomenti:
            esercizi = self._uniti(a, storici)
            prefisso = a.id[:3]
            for k, e in enumerate(esercizi, start=1):
                e['id'] = f'{prefisso}-{k}'
                rifinisci(e, matematica=True)
            argomenti.append(
                {
                    'id': a.id,
                    'nome': a.nome,
                    'livello': a.livello,
                    'descr': a.descr,
                    'esercizi': esercizi,
                }
            )
        dati = {
            'versione': 1,
            'materia': {'id': 'matematica', 'nome': 'Matematica', 'sigla': 'M', 'categoria': 'scienze'},
            'argomenti': argomenti,
        }
        percorso = DATI / 'matematica.json'
        percorso.write_text(json.dumps(dati, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
        totale = sum(len(a['esercizi']) for a in argomenti)
        print(f'{percorso.name}: {totale} esercizi · {len(argomenti)} argomenti')
        for a in argomenti:
            numeri = sum(1 for e in a['esercizi'] if e['tipo'] == 'numero')
            print(f"  {a['id']:<12} {len(a['esercizi']):>4} esercizi ({len(a['esercizi']) - numeri} scelta, {numeri} numero)")
        return percorso
