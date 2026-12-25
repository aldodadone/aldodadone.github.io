"""Costruisce molte domande d'esame da schede di fatti e da calcoli.

Una famiglia raccoglie termini confrontabili, ciascuno con una descrizione che
vale solo per lui: da ogni termine nascono domande di forma diversa, con gli
altri come risposte sbagliate. Un calcolo è una funzione provata su più dati.
Ogni domanda porta un `tema`: in una stessa prova non ne escono due uguali.
"""
import hashlib
import random

# schede e calcoli usati, un elemento per famiglia: servono per la rilettura
ELENCO = []
# unità in cui l'esame non ha completamenti: lì si fanno solo domande a scelta
SOLO_SCELTA = set()


def codice(testo):
    return hashlib.sha1(testo.encode()).hexdigest()[:8]


def maiuscola(t):
    return t[:1].upper() + t[1:]


def minuscola(t):
    # si abbassa solo l'articolo: le sigle restano come sono
    for a in ('Il ', 'Lo ', 'La ', 'L’', 'I ', 'Gli ', 'Le ', 'Un ', 'Una ', 'Aumentare ', 'Diminuire ', 'Aggiungere ', 'Ridurre '):
        if t.startswith(a):
            return t[:1].lower() + t[1:]
    return t


def scelta(unita, tema, domanda, giusta, sbagliate, spiegazione):
    assert len(sbagliate) == 4 and len({giusta, *sbagliate}) == 5, (domanda, giusta, sbagliate)
    rng = random.Random(domanda + giusta + tema)
    opzioni = list(sbagliate)
    rng.shuffle(opzioni)
    posto = rng.randrange(5)
    opzioni.insert(posto, giusta)
    return {'id': codice(domanda + '|' + '|'.join(sorted(opzioni))), 'unita': unita, 'tipo': 'scelta', 'domanda': domanda,
            'opzioni': opzioni, 'risposta': posto, 'spiegazione': spiegazione, 'tema': codice(tema)}


def testo(unita, tema, domanda, risposte, spiegazione, valore=None, tolleranza=None):
    assert '______' in domanda and not any(' ' in r for r in risposte), (domanda, risposte)
    d = {'id': codice(domanda), 'unita': unita, 'tipo': 'testo', 'domanda': domanda, 'risposte': risposte}
    if valore is not None:
        d['valore'] = valore
        d['tolleranza'] = abs(valore) * 0.011 if tolleranza is None else tolleranza
    d.update(spiegazione=spiegazione, tema=codice(tema))
    return d


def famiglia(unita, quale, la_cosa, abbinamento, voci, contesto=''):
    """voci: (nome con articolo, descrizione alla terza persona, risposte da scrivere)

    quale: «Quale proteina»; la_cosa: «La proteina che»; abbinamento: «proteina e funzione»."""
    voci = [(v + (None,))[:3] for v in voci]
    assert len(voci) >= 5 and len({v[0] for v in voci}) == len({v[1] for v in voci}) == len(voci), quale
    ELENCO.append({'unita': unita, 'titolo': maiuscola(abbinamento), 'voci': [[v[0], v[1]] for v in voci]})
    fuori = []
    for k, (nome, descrizione, scritte) in enumerate(voci):
        altri = [v for v in voci if v[0] != nome]
        rng = random.Random(nome + quale)
        frase = f'{nome} {descrizione}.'
        tema = quale + nome
        a = rng.sample(altri, 4)
        contro = f' Invece {minuscola(a[0][0])} {a[0][1]}.'
        fuori.append(scelta(unita, tema, f'{quale} {descrizione}?', nome, [v[0] for v in a], frase + contro))
        b = rng.sample(altri, 4)
        contro = f' Invece {minuscola(b[0][0])} {b[0][1]}.'
        fuori.append(scelta(unita, tema, maiuscola(f'{contesto}quale descrizione corrisponde a «{minuscola(nome)}»?'), maiuscola(descrizione),
                            [maiuscola(v[1]) for v in b], frase + contro))
        solo_scelta = unita in SOLO_SCELTA
        if scritte and not solo_scelta:
            fuori.append(testo(unita, tema, f'{la_cosa} {descrizione} si chiama ______.', scritte, frase))
        if k % 2 and not solo_scelta:
            continue
        # un termine sì e uno no: un abbinamento giusto e quattro con le descrizioni scambiate
        c = rng.sample(altri, 4)
        giro = c[1:] + c[:1]
        fuori.append(scelta(unita, tema, f'Quale abbinamento tra {abbinamento} è corretto?', f'{nome}: {descrizione}',
                            [f'{x[0]}: {y[1]}' for x, y in zip(c, giro)],
                            frase + ' Negli altri abbinamenti le descrizioni sono scambiate.'))
    return fuori


def it(n, cifre=6):
    """Numero all'italiana, senza zeri inutili."""
    t = f'{round(n, cifre):.{cifre}f}'.rstrip('0').rstrip('.')
    return t.replace('.', ',').replace('-', '−')


def calcolo(unita, tema, casi, funzione, come='alterna'):
    """funzione(*caso) -> (domanda, giusto, [errori tipici], misura, spiegazione).

    La domanda finisce con «?» e, se si risponde scrivendo, diventa «Risposta: ______ misura.»"""
    fuori = []
    for k, caso in enumerate(casi):
        domanda, giusto, errori, misura, spiega = funzione(*caso)
        coda = f' {misura}' if misura and misura != '%' else misura
        if come == 'scelta' or unita in SOLO_SCELTA or (come == 'alterna' and k % 2 == 0):
            sbagliate = []
            for e in [*errori, giusto * 2, giusto / 2, giusto * 10, giusto / 10, giusto * 4, giusto * 3]:
                s = it(e) + coda
                if s != it(giusto) + coda and s not in sbagliate and abs(e) > 1e-6 and (e > 0 or giusto < 0 or misura in ('kJ/mol', 'V')) and abs(round(e, 3) - e) < 1e-9:
                    sbagliate.append(s)
            fuori.append(scelta(unita, tema, domanda, it(giusto) + coda, sbagliate[:4], spiega))
        else:
            chiusa = f' Risposta: ______{coda}.'
            fuori.append(testo(unita, tema, domanda + chiusa, [it(giusto).replace('−', '-')], spiega, round(giusto, 6)))
        if k == 0:
            ELENCO.append({'unita': unita, 'titolo': 'Calcolo: ' + tema, 'dati': len(casi), 'domanda': domanda, 'risposta': it(giusto) + coda, 'spiegazione': spiega})
    return fuori
