"""Integrali: circa 220 esercizi in più (università)."""

import math


def aggiungi(m):
    arg = m.argomento(
        'integrali',
        'Integrali',
        'Università',
        'Integrali indefiniti immediati, integrali definiti, teorema fondamentale.',
    )

    # 1. integrale definito di una potenza
    for n, b in [(1, 2), (1, 4), (1, 6), (2, 3), (2, 6), (3, 2), (3, 4), (4, 1), (1, 8), (2, 9),
                 (3, 6), (1, 10), (2, 12), (3, 8), (4, 2), (5, 2), (1, 12), (2, 15), (3, 3), (4, 4)]:
        valore = round(b ** (n + 1) / (n + 1), 4)
        arg.numero(
            f'Quanto vale l\'integrale definito da 0 a {b} di x{_apice(n)} dx?',
            valore,
            tolleranza=0.001,
            spiegazione=f'Una primitiva è x{_apice(n + 1)}/{n + 1}; valutata fra 0 e {b} dà {b}{_apice(n + 1)}/{n + 1} = {valore}.',
            passaggi=[f'La primitiva di x{_apice(n)} è x{_apice(n + 1)}/{n + 1}.', f'Si calcola in {b}: {b ** (n + 1)}/{n + 1}.', f'In 0 vale zero: il risultato è {valore}.'],
        )

    # 2. integrale di una costante
    for k, a, b in [(3, 0, 4), (5, 1, 3), (2, 2, 7), (4, -1, 2), (6, 0, 5), (7, 1, 4), (8, -2, 3),
                    (10, 0, 2), (9, 2, 6), (12, 1, 5), (15, 0, 3), (20, 4, 9), (11, -3, 2), (6, 2, 8),
                    (14, 0, 10), (5, 4, 12), (3, 10, 15), (8, 1, 7), (16, 0, 6), (2, 5, 20)]:
        valore = k * (b - a)
        arg.numero(
            f'Quanto vale l\'integrale definito da {a} a {b} di {k} dx?',
            valore,
            spiegazione=f'L\'integrale di una costante è l\'area di un rettangolo: {k} · ({b} − {a}) = {valore}.',
            passaggi=['La primitiva di una costante k è kx.', f'Si valuta fra {a} e {b}.', f'Il risultato è {valore}.'],
        )

    # 3. integrale di 1/x
    for b in (2, 3, 4, 5, 10):
        valore = round(math.log(b), 4)
        arg.numero(
            f'Quanto vale l\'integrale definito da 1 a {b} di 1/x dx? Scrivi il risultato con almeno due decimali.',
            valore,
            tolleranza=0.01,
            spiegazione=f'Una primitiva di 1/x è ln x, quindi l\'integrale vale ln {b} − ln 1 = ln {b} ≈ {valore}.',
            passaggi=['ln x è la primitiva di 1/x nel dominio positivo.', f'Si valuta fra 1 e {b}.', f'ln {b} vale circa {valore}.'],
        )

    # 4. primitiva di una potenza
    for n in (2, 3, 4, 5, 6):
        giusta = f'x{_apice(n + 1)}/{n + 1} + c'
        arg.scelta(
            f'Quanto vale l\'integrale indefinito di x{_apice(n)}?',
            [giusta, f'{n}x{_apice(n - 1)} + c', f'x{_apice(n + 1)} + c', f'x{_apice(n)}/{n} + c'],
            giusta,
            f'Si alza l\'esponente di uno e si divide per il nuovo esponente: x{_apice(n + 1)}/{n + 1} + c.',
            ['L\'integrale è l\'operazione inversa della derivata.', f'La derivata di x{_apice(n + 1)}/{n + 1} è x{_apice(n)}.', f'Il risultato è {giusta}.'],
        )

    # 5. integrali notevoli
    notevoli = [
        ('1/x', 'ln|x| + c', ['−1/x² + c', 'x + c', '1/x + c'], 'Nel dominio positivo la primitiva è ln x.'),
        ('eˣ', 'eˣ + c', ['x·eˣ + c', 'e^(x+1) + c', 'ln x + c'], 'L\'esponenziale naturale è la primitiva di sé stesso.'),
        ('sin x', '−cos x + c', ['cos x + c', '−sin x + c', 'tan x + c'], 'Derivando −cos x si ottiene sin x.'),
        ('cos x', 'sin x + c', ['−sin x + c', 'cos x + c', 'tan x + c'], 'Derivando sin x si ottiene cos x.'),
        ('1/x²', '−1/x + c', ['1/x + c', 'ln x + c', '−2/x³ + c'], 'Si scrive x⁻² e si integra con la regola della potenza.'),
        ('e^(3x)', 'e^(3x)/3 + c', ['3e^(3x) + c', 'e^(3x) + c', 'e^(3x)/9 + c'], 'Con la sostituzione u = 3x compare il fattore 1/3.'),
        ('1/(2x)', 'ln|x|/2 + c', ['2ln|x| + c', 'ln|2x| + c', '−1/(2x²) + c'], 'La costante 1/2 esce dall\'integrale.'),
        ('√x', '2x√x/3 + c', ['2√x + c', 'x√x + c', '1/(2√x) + c'], 'Si integra x^(1/2): l\'esponente diventa 3/2.'),
        ('x + 1', 'x²/2 + x + c', ['x² + x + c', 'x²/2 + c', '1 + c'], 'Si integra termine per termine.'),
        ('cos(2x)', 'sin(2x)/2 + c', ['2sin(2x) + c', '−sin(2x)/2 + c', 'sin(2x) + c'], 'Con u = 2x serve il fattore 1/2.'),
    ]
    for funzione, giusta, sbagliate, nota in notevoli:
        arg.scelta(
            f'Quanto vale l\'integrale indefinito di {funzione}?',
            [giusta] + sbagliate,
            giusta,
            nota,
            ['Si cerca una funzione la cui derivata sia l\'integranda.', 'Non dimenticare la costante additiva c.', f'Il risultato è {giusta}.'],
        )

    # 6. integrale di k sin x su un quarto di periodo
    for k in (1, 2, 3, 4, 5, 6, 8, 10, 12, 15):
        arg.numero(
            f'Quanto vale l\'integrale definito da 0 a π/2 di {k} sin x dx?',
            k,
            spiegazione=f'Una primitiva di {k} sin x è −{k} cos x; da 0 a π/2 vale −{k}·0 + {k}·1 = {k}.',
            passaggi=['La primitiva di sin x è −cos x.', 'cos(π/2) = 0 e cos 0 = 1.', f'Il risultato è {k}.'],
        )

    # 7. integrale di un binomio di primo grado
    for m_, q, a, b in [(2, 1, 0, 3), (3, -2, 1, 2), (4, 5, 0, 2), (5, 1, 1, 4), (6, -3, -1, 2),
                        (2, 7, 2, 5), (3, 4, 0, 6), (4, -1, 1, 3), (5, 2, 2, 4), (8, 3, 0, 1),
                        (7, -4, -2, 1), (6, 2, 1, 5), (9, 1, 0, 2), (10, -5, 2, 3), (12, 4, 1, 2)]:
        valore = round(m_ * (b * b - a * a) / 2 + q * (b - a), 4)
        arg.numero(
            f'Quanto vale l\'integrale definito da {a} a {b} di ({m_}x {"+" if q >= 0 else "−"} {abs(q)}) dx?',
            valore,
            tolleranza=0.001,
            spiegazione=f'La primitiva è {m_}x²/2 {"+" if q >= 0 else "−"} {abs(q)}x; valutata fra {a} e {b} dà {valore}.',
            passaggi=[f'Si integra termine per termine: {m_}x²/2 {"+" if q >= 0 else "−"} {abs(q)}x.', f'Si sostituisce {b} e poi {a}.', f'La differenza vale {valore}.'],
        )

    # 8. area fra la parabola e l'asse delle ascisse
    for b in (3, 6, 9, 12):
        valore = round(b ** 3 / 3, 2)
        arg.numero(
            f'Quanto vale l\'area della regione compresa fra y = x², l\'asse delle ascisse e la retta x = {b} (da x = 0)?',
            valore,
            tolleranza=0.01,
            spiegazione=f'L\'area è l\'integrale di x² da 0 a {b}: {b}³/3 = {valore}.',
            passaggi=['L\'area sotto una curva positiva è l\'integrale definito.', f'La primitiva di x² è x³/3.', f'{b}³/3 = {valore}.'],
        )

    # 9. valor medio di una funzione
    for a, b, k in [(0, 2, 6), (0, 4, 8), (1, 3, 10), (0, 3, 9), (2, 6, 12), (0, 5, 15), (1, 5, 4),
                    (0, 1, 3), (2, 4, 14), (0, 6, 18), (3, 7, 20), (1, 4, 7)]:
        arg.numero(
            f'Quanto vale il valor medio di f(x) = {k}x sull\'intervallo [{a}; {b}]?',
            round(k * (a + b) / 2, 4),
            tolleranza=0.001,
            spiegazione=f'Il valor medio è l\'integrale diviso la lunghezza dell\'intervallo: {k} · ({a} + {b})/2 = {round(k * (a + b) / 2, 4)}.',
            passaggi=[f'L\'integrale di {k}x è {k}x²/2.', f'Si valuta fra {a} e {b} e si divide per {b - a}.', f'Il valor medio è {round(k * (a + b) / 2, 4)}.'],
        )

    # 10. integrale di un trinomio su [0, 1]
    for a, b, c in [(3, 2, 1), (6, 4, 2), (9, -6, 3), (12, 2, 5), (3, 8, -1), (6, -2, 7), (15, 4, 0),
                    (9, 10, 2), (12, -8, 3), (18, 6, 1), (3, 12, 4), (6, 10, -5)]:
        valore = round(a / 3 + b / 2 + c, 4)
        arg.numero(
            f'Quanto vale l\'integrale definito da 0 a 1 di ({a}x² {"+" if b >= 0 else "−"} {abs(b)}x {"+" if c >= 0 else "−"} {abs(c)}) dx?',
            valore,
            tolleranza=0.001,
            spiegazione=f'Le primitive sono {a}x³/3, {b}x²/2 e {c}x; in x = 1 la somma vale {valore}.',
            passaggi=['Si integra termine per termine.', 'In 0 tutti i termini si annullano.', f'Il risultato è {valore}.'],
        )

    # 11. teorema fondamentale
    affermazioni = [
        ('Per il teorema fondamentale del calcolo integrale, l\'integrale da a a b di f(x) dx è:', 'F(b) − F(a)', ['F(a) − F(b)', 'F(b) + F(a)', 'f(b) − f(a)'], 'Basta una primitiva F: l\'integrale è la differenza dei suoi valori agli estremi.'),
        ('La derivata della funzione integrale F(x) = integrale da a a x di f(t) dt è:', 'f(x)', ['F(x)', 'f(a)', 'zero'], 'È il cuore del teorema fondamentale del calcolo.'),
        ('L\'integrale definito di una funzione positiva su [a, b] rappresenta:', 'l\'area della regione sotto il grafico', ['la pendenza della tangente', 'il valor medio', 'la derivata seconda'], 'L\'area si ottiene come limite di somme di rettangoli.'),
        ('Se f è dispari e l\'intervallo è simmetrico rispetto all\'origine, l\'integrale:', 'vale zero', ['è sempre positivo', 'è doppio', 'non esiste'], 'Le due metà si cancellano.'),
        ('L\'integrale indefinito di f è:', 'l\'insieme delle primitive di f', ['un numero', 'la derivata di f', 'l\'area sotto il grafico'], 'Per questo si aggiunge la costante c.'),
        ('Integrare e derivare sono:', 'operazioni inverse (a meno della costante)', ['la stessa operazione', 'operazioni indipendenti', 'due tipi di limite'], 'Derivando una primitiva si torna alla funzione di partenza.'),
        ('Se f è pari e l\'intervallo è simmetrico, l\'integrale da −a ad a vale:', 'due volte l\'integrale da 0 ad a', ['zero', 'l\'integrale da 0 ad a', 'il doppio di f(a)'], 'Le due metà sono uguali e si sommano.'),
        ('L\'integrale definito di una funzione che cambia segno:', 'è la somma algebrica delle aree con segno', ['è sempre positiva', 'è sempre nulla', 'non è definito'], 'Le parti sotto l\'asse contano con il segno negativo.'),
    ]
    for domanda, giusta, sbagliate, nota in affermazioni:
        arg.scelta(domanda, [giusta] + sbagliate, giusta, nota, ['Si parte dal teorema fondamentale.', 'L\'integrale definito è un numero, quello indefinito un insieme di funzioni.', f'La risposta è: {giusta}.'])

    # 12. integrale di una funzione dispari su intervallo simmetrico
    for a in (1, 2, 3, 4, 5, 6, 8, 10, 12):
        arg.numero(
            f'Quanto vale l\'integrale definito da −{a} a {a} di x³ dx?',
            0,
            spiegazione='x³ è una funzione dispari e l\'intervallo è simmetrico: i due contributi si cancellano.',
            passaggi=['Una funzione dispari ha f(−x) = −f(x).', 'Su un intervallo simmetrico le due metà si annullano a vicenda.', 'Il risultato è 0.'],
        )

    # 13. integrale di 2x
    for b in (1, 2, 3, 4, 5, 6, 8, 10, 12, 15):
        arg.numero(
            f'Quanto vale l\'integrale definito da 0 a {b} di 2x dx?',
            b * b,
            spiegazione=f'Una primitiva di 2x è x², quindi l\'integrale vale {b}² = {b * b}.',
            passaggi=['La primitiva di 2x è x².', f'Si valuta fra 0 e {b}.', f'Il risultato è {b * b}.'],
        )

    # 14. integrale dell'esponenziale
    for b in (1, 2, 3):
        valore = round(math.e ** b - 1, 4)
        arg.numero(
            f'Quanto vale l\'integrale definito da 0 a {b} di eˣ dx? Scrivi il risultato con almeno due decimali.',
            valore,
            tolleranza=0.01,
            spiegazione=f'La primitiva di eˣ è eˣ: da 0 a {b} vale e{_apice(b)} − 1 ≈ {valore}.',
            passaggi=['eˣ è la primitiva di sé stesso.', f'Si valuta fra 0 e {b}.', f'e{_apice(b)} − 1 vale circa {valore}.'],
        )


def _apice(n):
    cifre = '⁰¹²³⁴⁵⁶⁷⁸⁹'
    return ''.join(cifre[int(c)] for c in str(n))

