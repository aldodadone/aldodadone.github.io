"""Ultima passata sui testi, uguale per tutte le materie.

Si applica quando la banca è già costruita, subito prima di scriverla: così gli
id, l'ordine e l'estrazione degli esercizi non cambiano e chi ha un progresso
salvato non lo perde. Qui si sistemano la grafia (apici, singolari, virgole), le
uguaglianze arrotondate, il posto di «Nessuna delle precedenti» e i margini con
cui il player accetta un risultato numerico.
"""

import re
from decimal import Decimal, ROUND_HALF_UP

QUINTA = 'Nessuna delle precedenti'

# ---------------------------------------------------------------- grafia

_APICI = dict(zip('0123456789+-−nxabAB', '⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻⁻ⁿˣᵃᵇᴬᴮ'))


def _in_apice(testo):
    testo = testo.replace(' ', '')
    if testo and all(c in _APICI for c in testo):
        return ''.join(_APICI[c] for c in testo)
    return None


def _potenze(s):
    # 1.2e-05 → 1,2·10⁻⁵
    s = re.sub(
        r'(\d+)(?:\.(\d+))?e([+-])0*(\d+)',
        lambda m: f"{m[1]}{',' + m[2] if m[2] else ''}·10{'⁻' if m[3] == '-' else ''}{_in_apice(m[4])}",
        s,
    )
    s = re.sub(r'\^\(([^()]+)\)', lambda m: _in_apice(m[1]) or m[0], s)
    s = re.sub(r'\^([-−]?\d+|[nxAB](?![A-Za-z]))', lambda m: _in_apice(m[1]) or m[0], s)
    # 10⁻7 → 10⁻⁷
    return re.sub(r'⁻(\d+)', lambda m: '⁻' + _in_apice(m[1]), s)


_SINGOLARI = {
    'elettroni': 'elettrone', 'neutroni': 'neutrone', 'protoni': 'protone', 'legami': 'legame',
    'atomi': 'atomo', 'molecole': 'molecola', 'moli': 'mole', 'ioni': 'ione', 'coppie': 'coppia',
    'cromosomi': 'cromosoma', 'gruppi': 'gruppo', 'cellule': 'cellula', 'batteri': 'batterio',
    'individui': 'individuo', 'figli': 'figlio', 'generazioni': 'generazione', 'ore': 'ora',
    'giorni': 'giorno', 'basi': 'base', 'amminoacidi': 'amminoacido', 'nucleotidi': 'nucleotide',
    'milioni': 'milione', 'strati': 'strato', 'gameti': 'gamete', 'doppietti': 'doppietto',
    'isomeri': 'isomero', 'litri': 'litro', 'grammi': 'grammo', 'cicli': 'ciclo', 'prove': 'prova',
    'compresse': 'compressa', 'flaconi': 'flacone',
}
_RE_SINGOLARE = re.compile(r'(?<![\d,.\-−+:·×/])(?<!\d )1 (' + '|'.join(_SINGOLARI) + r')\b')


# «restano 1 coppia non condivise» → «resta 1 coppia non condivisa»
_UNO = [
    (r'\b([Rr])estano 1 (?=[a-z])', r'\1esta 1 '),
    (r'\bci sono 1 (?=[a-z])', 'c\'è 1 '),
    (r'\bCi sono 1 (?=[a-z])', 'C\'è 1 '),
    (r'\b([Ss])ervono 1 (?=[a-z])', r'\1erve 1 '),
    (r'\bsi contano 1 (?=[a-z])', 'si conta 1 '),
    (r'\bsi formano 1 (?=[a-z])', 'si forma 1 '),
    (r'\b1 coppia non condivise', '1 coppia non condivisa'),
    (r'\b1 legame (peptidic|covalent)i', lambda m: '1 legame ' + ('peptidico' if m[1] == 'peptidic' else 'covalente')),
]


# «il 80%» → «l’80%», «nel acqua» → «nell’acqua», «di il raggio» → «del raggio»
_ELISE = {'il': 'l’', 'del': 'dell’', 'al': 'all’', 'dal': 'dall’', 'nel': 'nell’', 'sul': 'sull’'}
_DI = {'il ': 'del ', 'lo ': 'dello ', 'la ': 'della ', "l'": "dell'", 'l’': 'dell’'}


def _articoli(s):
    def elidi(m):
        nuovo = _ELISE[m[1].lower()]
        return nuovo.capitalize() if m[1][0].isupper() else nuovo
    s = re.sub(r'\b([Ii]l|del|al|dal|nel|sul) (?=(?:1|11|8|8\d|8\d\d)(?:,\d+)?\s?%)', elidi, s)
    s = re.sub(r'\b([Ii]l|nel|del) (?=iodio)', lambda m: {'il': 'lo ', 'Il': 'Lo ', 'nel': 'nello ', 'del': 'dello '}[m[1]], s)
    s = re.sub(r'\b([Ii]l|nel|del) (?=z[a-z]{3})', lambda m: {'il': 'lo ', 'Il': 'Lo ', 'nel': 'nello ', 'del': 'dello '}[m[1]], s)
    s = re.sub(r'\b([Ii]l|del|al|dal|nel|sul) (?=[aeou][a-z]{3})', elidi, s)
    s = s.replace('nel glicerina', 'nella glicerina')
    return re.sub(r"(?<=ordine di grandezza )di (il |lo |la |l['’])", lambda m: _DI[m[1]], s)


def _comune(s):
    s = _articoli(_potenze(s))
    s = _RE_SINGOLARE.sub(lambda m: f'1 {_SINGOLARI[m[1]]}', s)
    for plurale, singolare in _UNO:
        s = re.sub(plurale, singolare, s)
    s = re.sub(r'^(\d+) periodo$', r'\1° periodo', s)
    # il segno meno vero davanti ai numeri negativi
    return re.sub(r'(?<![\w)°])-(?=\d)', '−', s)


def _matematica(s):
    s = _articoli(_potenze(s))
    # i decimali con la virgola, senza zeri inutili: 200.0 → 200 · 0.50 → 0,5
    s = re.sub(r'(\d+)\.(\d+)', lambda m: m[1] + (',' + m[2].rstrip('0') if m[2].strip('0') else ''), s)
    # 1x → x · 1 sin x → sin x
    s = re.sub(r'(?<![\d,.\w²³⁰¹⁴-⁹/])1(?=[xyt](?![a-z])|[a-z]?ˣ|eˣ|e⁻|e\^)', '', s)
    s = re.sub(r'(?<![\d,.\w²³⁰¹⁴-⁹/])1 (?=(sin|cos|ln|tan)\b|√|eˣ|e⁻|e\^)', '', s)
    # x − -3 → x + 3 · x + -3 → x − 3 · 2 · -3 → 2 · (−3)
    s = re.sub(r'− [-−](?=[\dxy])', '+ ', s)
    s = re.sub(r'\+ [-−](?=[\dxy])', '− ', s)
    s = re.sub(r'· [-−](\d+(?:,\d+)?)', r'· (−\1)', s)
    s = re.sub(r'(?<![\w)])-(?=[\dxy(eˣsc])', '−', s)
    # e¹ˣ → eˣ
    s = s.replace('e⁻¹ˣ', 'e⁻ˣ').replace('1e¹ˣ', 'eˣ').replace('e¹ˣ', 'eˣ')
    # il quadrato di un numero negativo vuole le parentesi: (−5)² − 4 · 1 · 6
    s = re.sub(r'(vale|=) −(\d+)² (?=[+−])', r'\1 (−\2)² ', s)
    s = re.sub(r'(?<=[x²]) \+ 0(?![\d,])', '', s)
    s = re.sub(r'\b(x = [−\d,]+)(?:, quindi| e) \1(?![\d,])', r'\1', s)
    return s


# ---------------------------------------------------------------- uguaglianze

_NUM = r'\(?[−-]?\d+(?:,\d+)?\)?'
_CONTO = re.compile(
    r'(?:^|(?<=[=≈(;] )|(?<=: )|(?<=[a-zà] )|(?<=, ))(' + _NUM + r'(?:(?: : | ?[·+−×] ?)' + _NUM + r')+) ?= ?'
    r'([−-]?\d+(?:,\d+)?)(?![\d×,⁰¹²³⁴-⁹^])(?! ?[·:/+×−] ?\d)'
)
_CONTINUA = re.compile(r'\d(?: ?[·+−×] ?| : )$')


def _valuta(testo):
    x = testo.replace(' ', '').replace(',', '.').replace('−', '-').replace('·', '*').replace('×', '*').replace(':', '/')
    if not re.fullmatch(r'[\d.+\-*/()]+', x):
        return None
    try:
        return eval(x, {'__builtins__': {}})  # solo cifre e operatori, controllati sopra
    except (SyntaxError, ZeroDivisionError, TypeError):
        return None


def _num(testo):
    return float(testo.replace(',', '.').replace('−', '-'))


def _cifre(x, decimali):
    t = str(Decimal(repr(x)).quantize(Decimal(1).scaleb(-decimali), rounding=ROUND_HALF_UP))
    return (t.rstrip('0').rstrip('.') if '.' in t else t).replace('.', ',')


def conti(s):
    """Le uguaglianze scritte nel testo: (match, valore esatto, valore scritto)."""
    for m in _CONTO.finditer(s):
        if _CONTINUA.search(s[max(0, m.start() - 5):m.start()]):
            continue
        espressione = m[1]
        # «su 200: 97 : 200» il primo numero sta prima dei due punti della frase
        v = _valuta(espressione)
        if v is not None:
            yield m, v, _num(m[2])


def _primo_arrotondato(testi, finali):
    """Il primo risultato intermedio troppo arrotondato, con il suo valore preciso."""
    for s in testi:
        for m, v, r in conti(s):
            scarto = abs(v - r) / max(abs(v), 1e-12)
            if not 0.003 < scarto < 0.35 or ',' not in m[2] or m[2] in finali:
                continue
            cifre = len(m[2].split(',')[1])
            nuovo = _cifre(v, 4 if abs(v) >= 0.01 else 6)
            # solo se quello scritto è davvero l'arrotondamento del conto
            if abs(v - r) <= 0.5001 * 10 ** -cifre and nuovo != m[2]:
                return m[2], nuovo
    return None


_CIRCA = re.compile(
    r'(?<![\d·:×/^+−-])(?<![·:×/+−-] )(\d+(?:,\d+)?) ([:·×]) (\d+(?:,\d+)?) ≈ (\d+(?:,\d+)?)(?![\d·]| ?·)'
)


def _esatto(m):
    """12000 : 1200 ≈ 10 → 12000 : 1200 = 10, perché il conto torna preciso."""
    a, b, c = _num(m[1]), _num(m[3]), _num(m[4])
    if m[2] == ':' and b == 0:
        return m[0]
    v = a / b if m[2] == ':' else a * b
    return m[0].replace('≈', '=') if abs(v - c) < 1e-9 * max(1, v) else m[0]


def _uguaglianze(testi, finali):
    """Usa valori intermedi precisi e scrive «≈» solo dove il conto è arrotondato."""
    testi = [_CIRCA.sub(_esatto, s) for s in testi]
    for _ in range(8):
        cambio = _primo_arrotondato(testi, finali)
        if not cambio:
            break
        vecchio, nuovo = cambio
        testi = [re.sub(r'(?<![\d,.])' + re.escape(vecchio) + r'(?![\d,]\d|\d)', nuovo, s) for s in testi]
    out = []
    for s in testi:
        pezzi, fine = [], 0
        for m, v, r in conti(s):
            if 1e-9 < abs(v - r) / max(abs(v), 1e-12) < 0.05:
                taglio = s.rindex('=', m.start(), m.start(2))
                pezzi += [s[fine:taglio], '≈']
                fine = taglio + 1
        out.append(''.join(pezzi) + s[fine:])
    return out


# ---------------------------------------------------------------- risposte

# quantità che si contano: qui un numero vicino non basta
_SI_MISURA = re.compile(
    r'^(m|cm|mm|km|nm|µm|μm|g|kg|mg|µg|t|pg|L|mL|s|ms|min|h|ore|minuti|giorni|anni|N|J|kJ|MJ|kWh|W|kW|V|mV|kV|A|mA|C|mC|µC|μC|nC|Ω|F|µF|μF|nF|'
    r'T|mT|µT|μT|Wb|mWb|H|mH|Hz|kHz|MHz|dB|Pa|kPa|MPa|hPa|bar|atm|K|°C|°|D|%|mol|mmol|kcal|cal|osmol|u|kmol|ppm|mW|µJ|μJ|mJ|M|volte|milioni di anni)$|/|²|³|⁻|10|·|×'
)


def _margine(e):
    prima = str(e['risposte'][0])
    if not re.fullmatch(r'[-−]?\d+(?:[.,]\d+)?', prima):
        return
    valore = _num(prima)
    unita = ''
    for r in e['risposte']:
        if str(r).startswith(prima + ' '):
            unita = str(r)[len(prima) + 1:]
            break
    e['valore'] = int(valore) if valore == int(valore) else valore
    if unita and unita != 'periodo':
        e['unita'] = unita
    misura = valore != int(valore) or bool(unita and _SI_MISURA.search(unita))
    e['tolleranza'] = margine(valore) if misura else 0


def margine(valore):
    """L'1%, o l'arrotondamento a due decimali quando pesa di più."""
    v = abs(valore)
    return float(f'{max(0.0101 * v, min(0.0051, 0.05 * v)):.3g}')


def _scientifica(s):
    """0,00002 T → 2·10⁻⁵ T: gli zeri in fila si contano male."""
    # dopo una potenza di dieci il numero per esteso non aggiunge nulla
    s = re.sub(r'(10⁻[⁰¹²³⁴-⁹]+) = 0,0+1(?!\d)', r'\1', s)

    def cambia(m):
        zeri, cifre = m[1], m[2]
        mantissa = cifre[0] + (',' + cifre[1:] if len(cifre) > 1 else '')
        return f'{mantissa}·10⁻{_in_apice(str(len(zeri) + 1))}'

    return re.sub(r'(?<![\d,])0,(0{4,})([1-9]\d*)', cambia, s)


def rifinisci(e, matematica=False):
    """Sistema un esercizio sul posto."""
    grafia = _matematica if matematica else _comune
    if e['tipo'] == 'testo' and not matematica:
        _margine(e)
        e['risposte'] = [re.sub(r'^(\d+) periodo$', r'\1° periodo', str(r)) for r in e['risposte']]
    if e['tipo'] == 'numero':
        v = e['risposta']
        if isinstance(v, float) and v == int(v):
            e['risposta'] = int(v)
        elif round(v, 2) != v:
            e['tolleranza'] = max(e['tolleranza'], round(min(0.0051, 0.05 * abs(v)), 6))
    e['domanda'] = grafia(e['domanda'])
    testi = [grafia(s) for s in [e['spiegazione'], *e['passaggi']]]
    if not matematica:
        finali = set()
        giuste = [e['opzioni'][e['risposta']]] if e['tipo'] == 'scelta' else e['risposte']
        for o in [*giuste, e.get('vera', '')]:
            finali.update(re.findall(r'\d+(?:,\d+)?', str(o)))
        testi = [_scientifica(s) for s in _uguaglianze(testi, finali)]
        for campo in ('opzioni', 'risposte'):
            if campo in e:
                e[campo] = [_scientifica(str(o)) for o in e[campo]]
        if 'vera' in e:
            e['vera'] = _scientifica(e['vera'])
    e['spiegazione'], e['passaggi'] = testi[0], testi[1:]
    if e['tipo'] == 'scelta':
        opzioni = [grafia(o) for o in e['opzioni']]
        giusta = opzioni[e['risposta']]
        if QUINTA in opzioni:
            opzioni.remove(QUINTA)
            opzioni.append(QUINTA)
        if len(set(opzioni)) != len(opzioni):
            raise ValueError(f"opzioni ripetute dopo la rifinitura: {e['domanda'][:60]}")
        e['opzioni'] = opzioni
        e['risposta'] = opzioni.index(giusta)
        if 'vera' in e:
            if giusta == QUINTA:
                e['vera'] = grafia(e['vera'])
            else:
                del e['vera']
    return e
