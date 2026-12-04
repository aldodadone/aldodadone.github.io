"""Derivate: circa 230 esercizi in più (triennio)."""

from matematica_comune import apice


def aggiungi(m):
    arg = m.argomento(
        'derivate',
        'Derivate',
        'Triennio',
        'Regole di derivazione, derivate notevoli, prodotto e quoziente, punti stazionari.',
    )

    # 1. derivata di una potenza in un punto
    for n in (1, 2, 3, 4):
        for a in (2, 3, 5):
            for k in (1, 2, 3):
                valore = a * n * k ** (n - 1)
                arg.numero(
                    f'Data f(x) = {a}x{apice(n)}, quanto vale f\'({k})?',
                    valore,
                    spiegazione=f'La derivata è {a * n}x{apice(n - 1)}; sostituendo x = {k} si ottiene {a * n} · {k}{apice(n - 1)} = {valore}.',
                    passaggi=[f'La derivata di x{apice(n)} è {n}x{apice(n - 1)}.', f'Quindi f\'(x) = {a * n}x{apice(n - 1)}.', f'f\'({k}) = {valore}.'],
                )

    # 2. derivata di un polinomio in un punto
    for b, c, d, k in [(3, 2, 1, 2), (-2, 4, 0, 3), (5, -1, 2, 1), (1, 6, -3, 4), (-4, 2, 5, 2),
                       (2, -5, 1, 3), (6, 3, 0, 1), (-1, 7, -2, 2), (4, -6, 3, 5), (3, 0, 9, 2),
                       (-5, 1, 4, 3), (7, -2, 1, 2), (2, 8, -6, 4), (-3, 5, 2, 1), (8, -4, 0, 3),
                       (1, -9, 7, 2), (5, 4, -1, 3), (-6, 2, 8, 2), (4, 1, -5, 4), (9, -3, 2, 1)]:
        valore = 3 * k * k + 2 * b * k + c
        arg.numero(
            f'Data f(x) = x³ {"+" if b >= 0 else "−"} {abs(b)}x² {"+" if c >= 0 else "−"} {abs(c)}x {"+" if d >= 0 else "−"} {abs(d)}, quanto vale f\'({k})?',
            valore,
            spiegazione=f'f\'(x) = 3x² {"+" if 2 * b >= 0 else "−"} {abs(2 * b)}x {"+" if c >= 0 else "−"} {abs(c)}; con x = {k} vale {3 * k * k} {"+" if 2 * b * k >= 0 else "−"} {abs(2 * b * k)} {"+" if c >= 0 else "−"} {abs(c)} = {valore}.',
            passaggi=[f'La derivata di x³ è 3x², di x² è 2x, di x è 1 e di una costante è 0.', f'f\'(x) = 3x² {"+" if 2 * b >= 0 else "−"} {abs(2 * b)}x {"+" if c >= 0 else "−"} {abs(c)}.', f'Sostituendo x = {k} si ottiene {valore}.'],
        )

    # 3. regola del prodotto
    for a, b, k in [(2, 1, 2), (3, 5, 1), (1, 4, 3), (5, -2, 2), (4, 3, 1), (6, 4, 2), (2, 7, 3),
                    (3, -1, 4), (7, 2, 1), (1, 8, 2), (5, 4, 3), (4, -6, 2), (2, 9, 1), (8, 3, 2), (3, 6, 3)]:
        valore = 2 * k * (k + b) + (k * k + a)
        arg.numero(
            f'Data f(x) = (x² + {a})(x {"+" if b >= 0 else "−"} {abs(b)}), quanto vale f\'({k})?',
            valore,
            spiegazione=f'Con la regola del prodotto f\'(x) = 2x(x {"+" if b >= 0 else "−"} {abs(b)}) + (x² + {a}); con x = {k} vale {2 * k} · {k + b} + {k * k + a} = {valore}.',
            passaggi=['La derivata di un prodotto è f\'g + fg\'.', f'f\'(x) = 2x(x {"+" if b >= 0 else "−"} {abs(b)}) + (x² + {a}).', f'f\'({k}) = {valore}.'],
        )

    # 4. derivata di una funzione con l'incognita al denominatore
    for a, k in [(1, 2), (2, 1), (3, 3), (4, 2), (5, 1), (6, 3), (8, 2), (9, 3), (10, 5), (12, 4),
                 (15, 5), (20, 10), (2, 4), (3, 6), (4, 8)]:
        valore = round(-a / (k * k), 4)
        arg.numero(
            f'Data f(x) = {a}/x, quanto vale f\'({k})?',
            valore,
            tolleranza=0.0005,
            spiegazione=f'La derivata di {a}/x è −{a}/x²; per x = {k} vale −{a}/{k * k} = {valore}.',
            passaggi=['La derivata di 1/x è −1/x².', f'Quindi f\'(x) = −{a}/x².', f'f\'({k}) = {valore}.'],
        )

    # 5. derivata del logaritmo
    for a, k in [(1, 1), (2, 2), (3, 1), (4, 2), (5, 5), (6, 3), (8, 4), (10, 2), (12, 6), (9, 3),
                 (15, 5), (20, 10)]:
        valore = round(a / k, 4)
        arg.numero(
            f'Data f(x) = {a} ln x, quanto vale f\'({k})?',
            valore,
            tolleranza=0.0005,
            spiegazione=f'La derivata di ln x è 1/x, quindi f\'(x) = {a}/x e f\'({k}) = {a}/{k} = {valore}.',
            passaggi=['La derivata di ln x è 1/x.', f'f\'(x) = {a}/x.', f'f\'({k}) = {valore}.'],
        )

    # 6. derivata dell'esponenziale nell'origine
    for a in (-3, -2, -1, 1, 2, 3, 4, 5, 6, 7, 8, 10):
        scritto = f'{"−" if a < 0 else ""}{abs(a)}x'
        arg.numero(
            f'Data f(x) = e^({scritto}), quanto vale f\'(0)?',
            a,
            spiegazione=f'La derivata di e^({scritto}) è {a}e^({scritto}); per x = 0 si ottiene {a}.',
            passaggi=[f'Derivando e{apice(a)}x si porta davanti l\'esponente {a}.', 'e⁰ = 1.', f'f\'(0) = {a}.'],
        )

    # 7. punti stazionari
    for a in (1, 2, 3, 4, 5, -1, -2, -3, -4, 6, 7, -5, 8, -6, 10):
        arg.numero(
            f'In quale punto si annulla la derivata di f(x) = x² {"+" if -2 * a >= 0 else "−"} {abs(2 * a)}x?',
            a,
            spiegazione=f'f\'(x) = 2x {"+" if -2 * a >= 0 else "−"} {abs(2 * a)}; ponendola uguale a zero si trova x = {a}.',
            passaggi=[f'La derivata è 2x {"+" if -2 * a >= 0 else "−"} {abs(2 * a)}.', 'Si pone f\'(x) = 0.', f'x = {a}.'],
        )

    # 8. derivate di seno e coseno
    for a in (2, 3, 4, 5, 6, 7, 8, 9, 10, 12):
        arg.numero(
            f'Data f(x) = {a} sin x, quanto vale f\'(0)?',
            a,
            spiegazione=f'La derivata di {a} sin x è {a} cos x; cos 0 = 1, quindi f\'(0) = {a}.',
            passaggi=['La derivata di sin x è cos x.', f'f\'(x) = {a} cos x.', f'f\'(0) = {a} · 1 = {a}.'],
        )

    # 9. pendenza della tangente
    for a in (1, 2, 3, 4, 5, 6, -1, -2, -3, -4, 7, 8, 10, -5, 12):
        arg.numero(
            f'Quanto vale la pendenza della tangente alla parabola y = x² nel punto di ascissa {a}?',
            a * 2 if a != 0 else 0,
            spiegazione=f'La derivata di x² è 2x, quindi in x = {a} la pendenza vale {a * 2}.',
            passaggi=['La pendenza della tangente è il valore della derivata.', 'y\' = 2x.', f'In x = {a} vale {a * 2}.'],
        )

    # 10. derivata seconda
    for a, k in [(1, 1), (2, 2), (3, 1), (4, 3), (5, 2), (1, 4), (2, 3), (3, 2), (6, 1), (4, 2),
                 (5, 1), (7, 2), (8, 3), (9, 1), (10, 2)]:
        valore = 6 * a * k
        arg.numero(
            f'Data f(x) = {a}x³, quanto vale f\'\'({k})?',
            valore,
            spiegazione=f'f\'(x) = {3 * a}x² e f\'\'(x) = {6 * a}x; con x = {k} vale {valore}.',
            passaggi=[f'Prima derivata: {3 * a}x².', f'Seconda derivata: {6 * a}x.', f'f\'\'({k}) = {valore}.'],
        )

    # 11. derivate notevoli
    notevoli = [
        ('x³', '3x²', ['x²', '3x', 'x³/3'], 'La regola della potenza porta l\'esponente davanti e lo abbassa di uno.'),
        ('x²', '2x', ['x', '2x²', 'x²/2'], 'Derivando x² si ottiene 2x.'),
        ('x⁵', '5x⁴', ['5x⁶', 'x⁴', '4x⁵'], 'L\'esponente scende da 5 a 4 e moltiplica.'),
        ('1/x', '−1/x²', ['1/x²', 'ln x', '−1/x'], 'Si scrive x⁻¹ e si applica la regola della potenza.'),
        ('√x', '1/(2√x)', ['2√x', '1/√x', '√x/2'], 'Si scrive x^(1/2): la derivata è (1/2)x^(−1/2).'),
        ('ln x', '1/x', ['x', 'eˣ', '1/x²'], 'Il logaritmo naturale ha per derivata 1/x.'),
        ('eˣ', 'eˣ', ['x·eˣ', 'eˣ/x', '1/eˣ'], 'L\'esponenziale naturale è la funzione uguale alla propria derivata.'),
        ('sin x', 'cos x', ['−cos x', '−sin x', 'tan x'], 'La derivata del seno è il coseno.'),
        ('cos x', '−sin x', ['sin x', '−cos x', '1/cos²x'], 'Derivando il coseno compare il segno meno.'),
        ('tan x', '1/cos²x', ['1/sin²x', '−1/cos²x', 'cos²x'], 'La tangente è sin x / cos x: con la regola del quoziente si ottiene 1/cos²x.'),
        ('e^(3x)', '3e^(3x)', ['e^(3x)', '3x·e^(3x)', 'e³'], 'Con la regola della catena scende il fattore 3.'),
        ('x·eˣ', 'eˣ(1 + x)', ['eˣ', 'x·eˣ', 'eˣ + x'], 'Regola del prodotto: 1 · eˣ + x · eˣ.'),
        ('x²·ln x', '2x·ln x + x', ['2x·ln x', '2x + 1/x', 'x²/x'], 'Regola del prodotto: 2x · ln x + x² · 1/x = 2x·ln x + x.'),
        ('ln(2x)', '1/x', ['2/x', '1/(2x)', '2 ln x'], 'ln(2x) = ln 2 + ln x: la costante sparisce nella derivata.'),
    ]
    for funzione, giusta, sbagliate, nota in notevoli:
        arg.scelta(
            f'Qual è la derivata di f(x) = {funzione}?',
            [giusta] + sbagliate,
            giusta,
            nota,
            ['Si riconosce la regola di derivazione che serve.', 'La derivata di una costante è zero; quella di xⁿ è nxⁿ⁻¹.', f'Si ottiene {giusta}.'],
        )

    # 12. significato del segno della derivata
    affermazioni = [
        ('Se f\'(x) > 0 in un intervallo, allora in quell\'intervallo f è:', 'crescente', ['decrescente', 'costante', 'concava'], 'Il segno della derivata prima dice se la funzione sale o scende.'),
        ('Se f\'(x) < 0 in un intervallo, allora in quell\'intervallo f è:', 'decrescente', ['crescente', 'costante', 'convessa'], 'Derivata negativa: la funzione scende.'),
        ('Se f\'(x₀) = 0 e f\'\'(x₀) > 0, in x₀ la funzione ha:', 'un minimo', ['un massimo', 'un flesso', 'un asintoto'], 'La derivata seconda positiva dice che la concavità è verso l\'alto.'),
        ('Se f\'(x₀) = 0 e f\'\'(x₀) < 0, in x₀ la funzione ha:', 'un massimo', ['un minimo', 'un flesso', 'un asintoto'], 'Concavità verso il basso: il punto stazionario è un massimo.'),
        ('La derivata di una funzione in un punto misura:', 'la pendenza della tangente in quel punto', ['l\'area sotto il grafico', 'il valore della funzione', 'la concavità'], 'È il limite del rapporto incrementale.'),
        ('Se una funzione è derivabile in un punto, allora lì è:', 'continua', ['discontinua', 'sempre crescente', 'sempre limitata'], 'La derivabilità è più forte della continuità.'),
        ('La derivata seconda misura:', 'la concavità della curva', ['la pendenza della tangente', 'l\'area fra curva e asse', 'il dominio'], 'Dove f\'\' > 0 la curva volge la concavità verso l\'alto.'),
        ('La derivata di una funzione costante è:', 'zero', ['uno', 'la costante stessa', 'non definita'], 'Il grafico è una retta orizzontale: la pendenza è nulla.'),
        ('Nel punto di massimo di una funzione derivabile:', 'la derivata prima si annulla', ['la derivata prima vale uno', 'la derivata seconda è positiva', 'la funzione non è definita'], 'Nei punti stazionari interni la tangente è orizzontale.'),
        ('La retta tangente al grafico in un punto ha pendenza:', 'uguale alla derivata in quel punto', ['uguale alla funzione in quel punto', 'sempre positiva', 'sempre nulla'], 'È la definizione di derivata come coefficiente angolare della tangente.'),
    ]
    for domanda, giusta, sbagliate, nota in affermazioni:
        arg.scelta(domanda, [giusta] + sbagliate, giusta, nota, ['Si parte dalla definizione di derivata.', 'Il segno della derivata prima descrive la crescenza.', f'La risposta è: {giusta}.'])

    # 13. derivata della radice
    for k in (1, 4, 9, 16, 25, 36, 49, 64, 100, 121, 144, 169):
        radice = int(k ** 0.5)
        valore = round(1 / (2 * radice), 4)
        arg.numero(
            f'Data f(x) = √x, quanto vale f\'({k})?',
            valore,
            tolleranza=0.0005,
            spiegazione=f'f\'(x) = 1/(2√x); per x = {k}, √{k} = {radice}, quindi f\'({k}) = 1/{2 * radice} = {valore}.',
            passaggi=['La derivata di √x è 1/(2√x).', f'√{k} = {radice}.', f'f\'({k}) = 1/{2 * radice} = {valore}.'],
        )

    # 14. derivata di x ln x
    for k in (1, 2, 3, 4, 5, 6, 8, 10, 12, 20):
        valore = round(__import__('math').log(k) + 1, 4)
        arg.numero(
            f'Data f(x) = x ln x, quanto vale f\'({k})?',
            valore,
            tolleranza=0.002,
            spiegazione=f'Con la regola del prodotto f\'(x) = ln x + 1; per x = {k} vale circa {valore}.',
            passaggi=['f\'(x) = 1 · ln x + x · 1/x.', 'Resta ln x + 1.', f'Per x = {k} si ottiene circa {valore}.'],
        )

    # 15. regola del quoziente
    for a, b, k in [(1, 2, 1), (3, 1, 2), (2, 5, 1), (4, 2, 3), (5, 3, 1), (6, 1, 2), (7, 4, 2),
                    (7, 2, 1), (8, 5, 3), (3, 4, 2), (9, 1, 4), (2, 6, 3), (1, 7, 2), (4, 5, 1), (10, 2, 4)]:
        valore = round((b - a) / ((k + b) ** 2), 4)
        arg.numero(
            f'Data f(x) = (x {"+" if a >= 0 else "−"} {abs(a)})/(x {"+" if b >= 0 else "−"} {abs(b)}), quanto vale f\'({k})?',
            valore,
            tolleranza=0.0005,
            spiegazione=f'Con la regola del quoziente f\'(x) = ({b} − {a})/(x {"+" if b >= 0 else "−"} {abs(b)})²; per x = {k} vale {valore}.',
            passaggi=['La derivata di un quoziente è (f\'g − fg\')/g².', 'Numeratore e denominatore hanno lo stesso grado: resta una costante.', f'f\'({k}) = {valore}.'],
        )
