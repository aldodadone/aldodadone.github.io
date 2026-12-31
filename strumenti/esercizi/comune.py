"""Strumenti per costruire le banche di esercizi nel formato del semestre filtro.

Il formato degli esami è: domande a scelta multipla con cinque opzioni (una sola
corretta) e domande a completamento, dove si scrive la parola o il numero che manca.
La banca generata viene scritta in studenti/dati/<materia>.json.

La quinta opzione «Nessuna delle precedenti» non è una riserva da scartare: negli
esercizi numerici compare sempre, e in uno su cinque la risposta giusta non è fra
le altre opzioni, così rispondere è davvero quella. Fuori dai gruppi numerici con
la stessa unità resta l'opzione di riserva, sempre sbagliata: per renderla giusta
servirebbe inventare una quarta affermazione, e un'opzione scritta apposta si
riconosce.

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
from decimal import Decimal, ROUND_HALF_UP
from pathlib import Path

from quarta import QUARTA, TABELLE
from rifinitura import rifinisci

RADICE = Path(__file__).resolve().parents[2]
DATI = RADICE / 'studenti' / 'dati'


def numero_it(x, decimali=2):
    """Numero all'italiana, senza zeri inutili: 58,8 · 3 · 1,25."""
    if isinstance(x, str):
        return x
    if abs(x - round(x)) < 1e-9 and (round(x) != 0 or abs(x) < 1e-15):
        return str(int(round(x)))
    if decimali == 2 and 0.005 <= abs(x) < 10 and abs(round(x, 3) - x) < 1e-9:
        # 0,125 e 1,875 si scrivono per intero: arrotondarli farebbe sbagliare i conti
        decimali = 3
    if decimali == 2:
        # i valori piccoli (0,001 m³ · 10⁻¹³ mol/L) non devono diventare «0» né
        # perdere cifre: 0,0000007 non è 0,000001
        if 0 < abs(x) < 0.005:
            decimali = 4
            while decimali < 15 and abs(round(x, decimali) - x) > 0.01 * abs(x):
                decimali += 1
        elif abs(x) < 0.05 and abs(round(x, 2) - x) > 0.1 * abs(x):
            # fra 0,005 e 0,05 due decimali cambiano il valore: 0,005 diventerebbe
            # «0,01», un errore del 100%. Meglio una cifra in più, 0,005.
            decimali = 3
    # 0,125 diventa 0,13: a scuola il 5 si arrotonda per eccesso
    arrotondato = Decimal(repr(round(float(x), 15))).quantize(Decimal(1).scaleb(-decimali), rounding=ROUND_HALF_UP)
    testo = f'{arrotondato:f}'.rstrip('0').rstrip('.')
    return testo.replace('.', ',')


def arrotonda(x, decimali=2):
    return round(x + 0.0, decimali)


QUINTA = 'Nessuna delle precedenti'
# le voci della tabella che hanno trovato la loro domanda durante la costruzione
QUARTE_USATE = set()
# Quota degli esercizi numerici in cui la risposta giusta non compare fra le
# opzioni e la risposta è davvero «Nessuna delle precedenti». Con cinque
# opzioni il caso giusto è uno su cinque, quindi la quinta opzione non diventa
# né un regalo né una certezza.
QUOTA_QUINTA = 0.2
# Di quanto vengono estesi i gruppi numerici già esistenti: le domande
# estratte finora restano le stesse (il primo sorteggio non cambia), le altre
# arrivano da un generatore separato. Vedi Banco.campione.
SCALA = 2.0

_RE_OPZIONE = re.compile(r'^(-?\d+(?:[.,]\d+)?)\s*(.*)$')


def opzione_numerica(testo):
    """(numero, unità) se l'opzione è «12,5 m/s», altrimenti None."""
    m = _RE_OPZIONE.match(str(testo).strip())
    if not m:
        return None
    return float(m.group(1).replace(',', '.')), m.group(2).strip()


def quarta_variante(domanda, opzioni, giusta):
    """La variante «Nessuna delle precedenti» con la quarta opzione scritta a mano.

    Se la domanda è in quarta.QUARTA la risposta giusta esce dalle opzioni e al
    suo posto entra quella sbagliata scritta a mano: restano quattro opzioni
    tutte sbagliate e la quinta, che ora è davvero la risposta.
    """
    extra = QUARTA.get(domanda)
    if not extra or giusta == QUINTA:
        return opzioni, giusta
    sbagliate = [o for o in opzioni if o != giusta and o != QUINTA]
    if len(sbagliate) != 3 or extra in opzioni:
        return opzioni, giusta
    QUARTE_USATE.add(domanda)
    return sbagliate + [extra, QUINTA], QUINTA


def forme_numeriche(valore, unita='', decimali=2):
    """Le forme accettate per una risposta numerica scritta a mano.

    Comprende il valore esatto, gli arrotondamenti a una e due cifre e le stesse
    forme con l'unità di misura attaccata, perché lo studente può scriverla.
    """
    if not isinstance(valore, (int, float)):
        return [str(valore)]
    forme = []
    # il valore esatto, con i decimali che servono (0,194 e non 0,19)
    esatto = numero_it(valore, 4 if abs(valore) >= 0.005 else 2)
    forme.extend([esatto, esatto.replace(',', '.')])
    for d in (2, 1, 0):
        arrotondato = arrotonda(valore, d)
        if arrotondato != valore:
            # un arrotondamento vale come risposta solo se resta vicino al valore
            if abs(arrotondato - valore) > 0.02 * abs(valore):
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
        # la risposta vera si conserva: se esce dalle opzioni, il player la mostra
        vera = giusta
        if len(opzioni) == 4 and QUINTA not in opzioni:
            # nel formato esame le opzioni sono cinque: la quinta è di riserva
            # (negli esercizi numerici la aggiunge comunque il passo seguente)
            opzioni.append(QUINTA)
        if len(opzioni) != 5:
            raise ValueError(f'{self.id}: servono cinque opzioni, non {len(opzioni)}: {domanda[:60]}')
        if giusta not in opzioni:
            raise ValueError(f'{self.id}: la risposta giusta non è fra le opzioni: {domanda[:60]}')
        if opzioni.count(giusta) != 1:
            raise ValueError(f'{self.id}: opzione giusta ripetuta: {domanda[:60]}')
        if len(set(opzioni)) != 5:
            raise ValueError(f'{self.id}: opzioni ripetute: {domanda[:60]}')
        # la quarta opzione sbagliata, quando è scritta a mano, rende la quinta
        # la vera risposta
        opzioni, giusta = quarta_variante(domanda, opzioni, giusta)
        if len(set(opzioni)) != 5:
            raise ValueError(f'{self.id}: opzioni ripetute: {domanda[:60]}')
        if giusta != QUINTA:
            candidato = opzioni if QUINTA in opzioni else opzioni + [QUINTA]
            sbagliate = self._senza_la_giusta(candidato, giusta)
            if sbagliate:
                if self.banca.quinta.random() < QUOTA_QUINTA:
                    # la risposta giusta esce dalle opzioni e la quinta diventa
                    # quella davvero corretta
                    opzioni = sbagliate + [QUINTA]
                    giusta = QUINTA
                else:
                    # negli esercizi numerici la quinta opzione si vede sempre:
                    # se non è la risposta, la risposta deve restare fra le
                    # opzioni e si rinuncia all'ultimo distrattore
                    opzioni = [giusta] + sbagliate[:-1] + [QUINTA]
                if len(set(opzioni)) != 5:
                    raise ValueError(f'{self.id}: opzioni ripetute: {domanda[:60]}')
        self._consegna(domanda, opzioni, giusta, spiegazione, passaggi, vera)

    def scelta_quinta(self, domanda, giusta, sbagliate, spiegazione, passaggi=None):
        """Scelta con quattro distrattori omogenei alla risposta.

        Serve per le domande con opzioni a parole prese da uno stesso elenco
        (altri organuli, altri composti, altri strumenti): i distrattori sono
        valori veri della stessa tabella, non frasi scritte apposta per
        l'esercizio. Come nei gruppi numerici, in un esercizio su cinque la
        risposta giusta esce dalle opzioni e la quinta diventa quella davvero
        corretta; negli altri casi la quinta è l'opzione di riserva.
        """
        if len(set([giusta] + list(sbagliate))) != 5:
            raise ValueError(f'{self.id}: servono quattro distrattori diversi: {domanda[:60]}')
        vera = giusta
        if self.banca.quinta.random() < QUOTA_QUINTA:
            opzioni = list(sbagliate) + [QUINTA]
            giusta = QUINTA
        else:
            opzioni = [giusta] + list(sbagliate)[:3] + [QUINTA]
        self._consegna(domanda, opzioni, giusta, spiegazione, passaggi, vera)

    def _consegna(self, domanda, opzioni, giusta, spiegazione, passaggi, vera):
        mescolate = opzioni[:]
        self.banca.rng.shuffle(mescolate)
        self._aggiungi(
            {
                'tipo': 'scelta',
                'domanda': domanda,
                'opzioni': mescolate,
                'risposta': mescolate.index(giusta),
                'vera': vera,
                'spiegazione': spiegazione,
                'passaggi': passaggi,
            },
            domanda,
        )

    def _senza_la_giusta(self, opzioni, giusta):
        """Le quattro opzioni sbagliate della variante «Nessuna delle precedenti».

        Vale solo per i gruppi numerici con la stessa unità: lì si controlla che
        nessuna opzione valga quanto la risposta giusta e, se ne manca una, si
        aggiunge un errore di calcolo dello stesso tipo degli altri distrattori.
        Per le domande con opzioni a parole non si inventa niente: un'opzione
        scritta male si riconosce e non misura più nulla.
        """
        coppie = [opzione_numerica(o) for o in opzioni if o != QUINTA]
        if any(c is None for c in coppie):
            return None
        unita = {c[1] for c in coppie}
        numeri = [c[0] for c in coppie]
        if len(unita) != 1 or len(set(numeri)) != len(numeri):
            return None
        unita = unita.pop()
        corretto = opzione_numerica(giusta)
        if corretto is None or abs(corretto[0]) < 1e-12:
            return None
        sbagliate = [o for o in opzioni if o != giusta and o != QUINTA]
        for o in sbagliate:
            if abs(opzione_numerica(o)[0] - corretto[0]) <= 1e-9 * max(1, abs(corretto[0])):
                # un «distrattore» che vale quanto la risposta non è sbagliato
                return None
        if len(sbagliate) == 3:
            for fattore in (2, 0.5, 3, 1 / 3, 10, 0.1, 1.5, 4, 0.25):
                nuovo = corretto[0] * fattore
                if any(abs(nuovo - n) <= 1e-9 * max(1, abs(nuovo)) for n in numeri):
                    continue
                testo = f'{numero_it(nuovo)} {unita}'.strip()
                if testo not in opzioni:
                    sbagliate.append(testo)
                    break
            else:
                return None
        if len(sbagliate) != 4:
            return None
        return sbagliate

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
        # generatore separato: la scelta della quinta opzione non deve spostare
        # l'estrazione e il mescolamento del resto della banca
        self.quinta = random.Random(seed + 977)
        # generatore separato anche per l'estensione: le domande estratte con
        # rng restano identiche, il resto arriva senza spostare la sequenza
        self.extra = random.Random(seed + 4001)

    def campione(self, pool, n):
        """Estrae n casi distinti dal pool; se il pool è più corto, li usa tutti.

        Le banche crescono di SCALA volte: i primi n casi sono quelli di sempre,
        gli altri si aggiungono con un generatore separato così le domande già
        pubblicate non cambiano.
        """
        casi = list(pool)
        primo = self.rng.sample(casi, min(n, len(casi)))
        if SCALA <= 1 or len(casi) <= len(primo):
            return primo
        obiettivo = min(len(casi), max(len(primo), round(n * SCALA)))
        resto = casi[:]
        for p in primo:
            # toglie una sola copia: nel pool lo stesso caso può ripetersi
            try:
                resto.remove(p)
            except ValueError:
                pass
        return primo + self.extra.sample(resto, obiettivo - len(primo))

    def argomento(self, id, nome, livello, descr):
        a = Argomento(self, id, nome, livello, descr)
        self.argomenti.append(a)
        return a

    def argomento_esistente(self, id):
        """L'argomento già creato da un modulo, per aggiungervi esercizi."""
        for a in self.argomenti:
            if a.id == id:
                return a
        raise KeyError(f'argomento {id} non ancora creato')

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
                {chiave: e[chiave] for chiave in ('id', 'tipo', 'domanda', 'opzioni', 'risposta', 'vera', 'risposte', 'valore', 'unita', 'tolleranza', 'spiegazione', 'passaggi', 'r') if chiave in e}
                for e in map(rifinisci, a.esercizi)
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
        con = [e for a in self.argomenti for e in a.esercizi if e['tipo'] == 'scelta' and QUINTA in e['opzioni']]
        giuste = sum(1 for e in con if e['opzioni'][e['risposta']] == QUINTA)
        if con:
            print(f'  «{QUINTA}»: {giuste} risposte giuste su {len(con)} esercizi che la contengono ({giuste / len(con):.0%})')
        mia = TABELLE.get(self.materia_id)
        if mia:
            abbinate = sum(1 for k in mia if k in QUARTE_USATE)
            print(f'  quarte opzioni scritte a mano: {abbinate} su {len(mia)} abbinate')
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
                if not e['spiegazione'] or len(e['passaggi']) == 1:
                    errori.append(f"{e['id']}: spiegazione o passaggi mancanti")
        # la quinta opzione non deve tornare a essere un'opzione da scartare
        # sempre, né diventare la risposta in modo prevedibile
        for a in self.argomenti:
            con = [e for e in a.esercizi if e['tipo'] == 'scelta' and QUINTA in e['opzioni']]
            if not con:
                continue
            giuste = sum(1 for e in con if e['opzioni'][e['risposta']] == QUINTA)
            if giuste / len(con) > 0.35:
                errori.append(f'{a.id}: «{QUINTA}» è la risposta nel {giuste / len(con):.0%} degli esercizi che la contengono')
        tutte = [e for a in self.argomenti for e in a.esercizi if e['tipo'] == 'scelta' and QUINTA in e['opzioni']]
        if tutte:
            giuste = sum(1 for e in tutte if e['opzioni'][e['risposta']] == QUINTA)
            if giuste / len(tutte) < 0.08:
                errori.append(f'«{QUINTA}» è quasi sempre sbagliata: {giuste} su {len(tutte)}')
        # ogni voce scritta a mano deve trovare la sua domanda: se una domanda
        # cambia, la variante sparirebbe senza dire niente
        mia = TABELLE.get(self.materia_id)
        if mia:
            mancate = [k for k in mia if k not in QUARTE_USATE]
            if mancate:
                errori.append(
                    f'quarta.py ({self.materia_id}): {len(mancate)} voci su {len(mia)} non trovano la domanda'
                )
                for k in mancate:
                    errori.append(f'  · {k[:80]}')
        return errori
