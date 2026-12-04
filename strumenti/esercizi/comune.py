"""Strumenti per costruire le banche di esercizi nel formato del semestre filtro.

Il formato degli esami è: domande a scelta multipla con cinque opzioni (una sola
corretta) e domande a completamento, dove si scrive la parola o il numero che manca.
La banca generata viene scritta in studenti/dati/<materia>.json.

Uso tipico, dentro un modulo di materia:

    from comune import Banco, numero_it
    b = Banco('fisica', 'Fisica')
    arg = b.argomento('cinematica', 'Cinematica', 'Biennio', '...')
    arg.scelta('Domanda ...?', ['giusta', 'sbagliata 1', ...], 'giusta', 'Spiegazione', ['passo 1', 'passo 2'])
    arg.completamento('Completa: ...', ['risposta'], 'Spiegazione', ['passo 1', 'passo 2'])
    b.scrivi()
"""

import json
import random
import re
from pathlib import Path

RADICE = Path(__file__).resolve().parents[2]
DATI = RADICE / 'studenti' / 'dati'


def numero_it(x, decimali=2):
    """Numero all'italiana, senza zeri inutili: 58,8 · 3 · 1,25."""
    if isinstance(x, str):
        return x
    if abs(x - round(x)) < 1e-9:
        return str(int(round(x)))
    if decimali == 2:
        # i valori piccoli (0,001 m³) non devono diventare «0»
        if abs(x) < 0.00005:
            decimali = 6
            # un valore che non è zero non deve stampare «0»
            while decimali < 10 and abs(round(x, decimali)) < 1e-12:
                decimali += 1
        elif abs(x) < 0.005:
            decimali = 4
            # anche qui una cifra in più serve se quattro decimali sbagliano
            # il valore di oltre il 10% (0,00013 diventerebbe «0,0001»)
            if abs(x) >= 0.00005 and abs(round(x, 4) - x) > 0.1 * abs(x):
                decimali = 6 if abs(round(x, 5) - x) > 0.1 * abs(x) else 5
        elif abs(x) < 0.05 and abs(round(x, 2) - x) > 0.1 * abs(x):
            # fra 0,005 e 0,05 due decimali cambiano il valore: 0,005 diventerebbe
            # «0,01», un errore del 100%. Meglio una cifra in più, 0,005.
            decimali = 3
    testo = f'{x:.{decimali}f}'.rstrip('0').rstrip('.')
    return testo.replace('.', ',')


def arrotonda(x, decimali=2):
    return round(x + 0.0, decimali)


def forme_numeriche(valore, unita='', decimali=2):
    """Le forme accettate per una risposta numerica scritta a mano.

    Comprende il valore esatto, gli arrotondamenti a una e due cifre e le stesse
    forme con l'unità di misura attaccata, perché lo studente può scriverla.
    """
    if not isinstance(valore, (int, float)):
        return [str(valore)]
    forme = []
    # il valore esatto, con i decimali che servono (0,194 e non 0,19)
    esatto = numero_it(valore, 4)
    forme.extend([esatto, esatto.replace(',', '.')])
    for d in (2, 1, 0):
        arrotondato = arrotonda(valore, d)
        if abs(arrotondato - valore) > 1e-9:
            # un arrotondamento vale come risposta solo se resta vicino al valore
            if abs(arrotondato - valore) > 0.02 * abs(valore) + 1e-9:
                continue
        testo = numero_it(arrotondato, d)
        for f in (testo, testo.replace(',', '.')):
            if f not in forme:
                forme.append(f)
    if unita:
        forme += [f'{f} {unita}' for f in list(forme)]
    # deduplica come le confronta il player, mantenendo l'ordine
    viste = set()
    finali = []
    for f in forme:
        chiave = normalizza(f)
        if chiave not in viste:
            viste.add(chiave)
            finali.append(f)
    return finali


def normalizza(testo):
    """La stessa normalizzazione del player, per controllare le risposte accettate."""
    return (
        str(testo)
        .lower()
        .replace('’', "'")
        .replace('–', '-')
        .replace('—', '-')
        .replace('−', '-')
        .replace(' ', '')
        .replace(',', '.')
    )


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
        chiave = normalizza(re.sub(r'\s+', ' ', domanda))
        if chiave in self._viste:
            # la stessa domanda non compare due volte nell'argomento
            self.scartate += 1
            return
        self._viste.add(chiave)
        self.esercizi.append(esercizio)

    def scelta(self, domanda, opzioni, giusta, spiegazione, passaggi=None):
        if not passaggi:
            passaggi = [
                'Rileggi la definizione e le formule collegate alla domanda.',
                'Escludi le opzioni che contraddicono la definizione.',
            ]
        opzioni = [o.strip() for o in opzioni]
        if len(opzioni) == 4 and 'Nessuna delle precedenti' not in opzioni:
            # nel formato esame le opzioni sono cinque: la quinta è di riserva
            opzioni.append('Nessuna delle precedenti')
        if len(opzioni) != 5:
            raise ValueError(f'{self.id}: servono cinque opzioni, non {len(opzioni)}: {domanda[:60]}')
        if giusta not in opzioni:
            raise ValueError(f'{self.id}: la risposta giusta non è fra le opzioni: {domanda[:60]}')
        if opzioni.count(giusta) != 1:
            raise ValueError(f'{self.id}: opzione giusta ripetuta: {domanda[:60]}')
        if len(set(opzioni)) != 5:
            raise ValueError(f'{self.id}: opzioni ripetute: {domanda[:60]}')
        mescolate = opzioni[:]
        self.banca.rng.shuffle(mescolate)
        self._aggiungi(
            {
                'tipo': 'scelta',
                'domanda': domanda,
                'opzioni': mescolate,
                'risposta': mescolate.index(giusta),
                'spiegazione': spiegazione,
                'passaggi': passaggi,
            },
            domanda,
        )

    def quantita(self, domanda, valore, unita, distrattori, spiegazione, passaggi, forma='scelta'):
        """Esercizio su un valore numerico, a scelta (cinque opzioni) o a completamento.

        valore: la risposta giusta. distrattori: altri valori plausibili, dai quali
        si ricavano le opzioni sbagliate. Le spiegazioni sono già formattate da chi
        chiama, perché cambiano da caso a caso.
        """
        def etichetta(v):
            return f'{numero_it(v)} {unita}'.strip()

        giusta = etichetta(valore)
        if forma == 'completamento':
            self.completamento(domanda, forme_numeriche(valore, unita), spiegazione, passaggi)
            return
        opzioni = [giusta]
        # alcuni distrattori possono coincidere con la risposta o fra loro:
        # si scartano e si completa con gli errori tipici di calcolo.
        candidati = list(distrattori) + [
            valore * 2,
            valore / 2,
            valore * 10,
            valore / 10,
            valore * 3,
            valore / 3,
            valore + 10,
            valore - 10,
        ]
        for d in candidati:
            if not isinstance(d, (int, float)) or d == valore:
                continue
            if abs(d) < 1e-9 and abs(valore) > 1e-9:
                # «0 unità» come opzione sbagliata confonde, non aiuta
                continue
            testo = etichetta(d)
            if testo not in opzioni:
                opzioni.append(testo)
            if len(opzioni) == 5:
                break
        if len(opzioni) < 5:
            raise ValueError(f'{self.id}: distrattori insufficienti per «{domanda[:50]}»')
        self.scelta(domanda, opzioni, giusta, spiegazione, passaggi)

    def completamento(self, domanda, risposte, spiegazione, passaggi):
        risposte = [r for r in risposte if str(r).strip()]
        if not risposte:
            raise ValueError(f'{self.id}: completamento senza risposte: {domanda[:60]}')
        self._aggiungi(
            {
                'tipo': 'testo',
                'domanda': domanda,
                'risposte': risposte,
                'spiegazione': spiegazione,
                'passaggi': passaggi,
            },
            domanda,
        )


class Banco:
    def __init__(self, materia_id, nome, seed=20261203):
        self.materia_id = materia_id
        self.nome = nome
        self.argomenti = []
        self.rng = random.Random(seed)

    def campione(self, pool, n):
        """Estrae n casi distinti dal pool; se il pool è più corto, li usa tutti."""
        return self.rng.sample(pool, min(n, len(pool)))

    def argomento(self, id, nome, livello, descr):
        a = Argomento(self, id, nome, livello, descr)
        self.argomenti.append(a)
        return a

    def _assegna_id(self):
        for a in self.argomenti:
            prefisso = a.id[:3]
            for k, e in enumerate(a.esercizi, start=1):
                e['id'] = f'{prefisso}-{k:04d}'

    def scrivi(self):
        self._assegna_id()
        for a in self.argomenti:
            # le chiavi in ordine stabile, per diff leggibili
            a.esercizi = [
                {chiave: e[chiave] for chiave in ('id', 'tipo', 'domanda', 'opzioni', 'risposta', 'risposte', 'spiegazione', 'passaggi') if chiave in e}
                for e in a.esercizi
            ]
        dati = {
            'versione': 2,
            'materia': {'id': self.materia_id, 'nome': self.nome, 'categoria': 'scienze'},
            'argomenti': [
                {'id': a.id, 'nome': a.nome, 'livello': a.livello, 'descr': a.descr, 'esercizi': a.esercizi}
                for a in self.argomenti
            ],
        }
        percorso = DATI / f'{self.materia_id}.json'
        percorso.write_text(json.dumps(dati, ensure_ascii=False, indent=1) + '\n', encoding='utf-8')
        totale = sum(len(a.esercizi) for a in self.argomenti)
        print(f'{percorso.name}: {totale} esercizi · {len(self.argomenti)} argomenti')
        for a in self.argomenti:
            scelte = sum(1 for e in a.esercizi if e['tipo'] == 'scelta')
            print(f'  {a.id:<14} {len(a.esercizi):>4} esercizi ({scelte} scelta, {len(a.esercizi) - scelte} completamento)')
            if a.scartate:
                print(f'  {"":<14} {a.scartate:>4} domande ripetute, lasciate fuori')
        return percorso

    def controlla(self):
        """Ricontrolla la banca come la vede il player."""
        self._assegna_id()
        errori = []
        for a in self.argomenti:
            for e in a.esercizi:
                if e['tipo'] == 'scelta':
                    if len(e['opzioni']) != 5:
                        errori.append(f"{e['id']}: opzioni {len(e['opzioni'])}")
                    if not 0 <= e['risposta'] < len(e['opzioni']):
                        errori.append(f"{e['id']}: indice risposta")
                    if len(set(e['opzioni'])) != len(e['opzioni']):
                        errori.append(f"{e['id']}: opzioni duplicate")
                elif e['tipo'] == 'testo':
                    if not e['risposte']:
                        errori.append(f"{e['id']}: nessuna risposta accettata")
                    if len({normalizza(r) for r in e['risposte']}) != len(e['risposte']):
                        errori.append(f"{e['id']}: risposte equivalenti ripetute")
                if not e['spiegazione'] or len(e['passaggi']) < 2:
                    errori.append(f"{e['id']}: spiegazione o passaggi mancanti")
        return errori
