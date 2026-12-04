"""Equilibri e cinetica: circa 175 esercizi (13 a scelta + 7 a completamento per generatore)."""

import math

from comune import numero_it


def aggiungi(b):
    arg = b.argomento(
        'equilibrio',
        'Equilibri e cinetica',
        'Triennio',
        'Costante di equilibrio, principio di Le Chatelier, acidi deboli, velocità di reazione e catalizzatori.',
    )

    def forma(i):
        return 'completamento' if i % 3 == 0 else 'scelta'

    # 1. espressione della costante di equilibrio
    espressioni = [
        ('N₂ + 3 H₂ ⇌ 2 NH₃', '[NH₃]² / ([N₂]·[H₂]³)',
         ['[NH₃]² / ([N₂]·[H₂])', '([N₂]·[H₂]³) / [NH₃]²', '[NH₃] / ([N₂]·[H₂])'],
         'Le concentrazioni dei prodotti vanno al numeratore, elevate al coefficiente; quelle dei reagenti al denominatore.'),
        ('H₂ + I₂ ⇌ 2 HI', '[HI]² / ([H₂]·[I₂])',
         ['[HI] / ([H₂]·[I₂])', '([H₂]·[I₂]) / [HI]²', '[HI]² / ([H₂] + [I₂])'],
         'Il coefficiente 2 dell\'acido iodidrico diventa l\'esponente al numeratore.'),
        ('N₂O₄ ⇌ 2 NO₂', '[NO₂]² / [N₂O₄]',
         ['[NO₂] / [N₂O₄]', '[N₂O₄] / [NO₂]²', '[NO₂]² · [N₂O₄]'],
         'Due moli di prodotto danno l\'esponente quadrato; il reagente resta al denominatore.'),
        ('PCl₅ ⇌ PCl₃ + Cl₂', '([PCl₃]·[Cl₂]) / [PCl₅]',
         ['[PCl₅] / ([PCl₃]·[Cl₂])', '([PCl₃] + [Cl₂]) / [PCl₅]', '[PCl₃]·[Cl₂]·[PCl₅]'],
         'Due prodotti al numeratore, un reagente al denominatore.'),
        ('CO + H₂O ⇌ CO₂ + H₂', '([CO₂]·[H₂]) / ([CO]·[H₂O])',
         ['([CO]·[H₂O]) / ([CO₂]·[H₂])', '[CO₂] / [CO]', '([CO₂] + [H₂]) / ([CO] + [H₂O])'],
         'Tutti i coefficienti sono 1: ogni specie compare con la sua concentrazione.'),
        ('2 SO₂ + O₂ ⇌ 2 SO₃', '[SO₃]² / ([SO₂]²·[O₂])',
         ['[SO₃]² / ([SO₂]·[O₂])', '([SO₂]²·[O₂]) / [SO₃]²', '[SO₃] / ([SO₂]·[O₂])'],
         'Gli esponenti sono i coefficienti: 2 per SO₃ e SO₂, 1 per O₂.'),
        ('CaCO₃(s) ⇌ CaO(s) + CO₂(g)', '[CO₂]',
         ['[CO₂] / [CaCO₃]', '[CaO]·[CO₂] / [CaCO₃]', '[CaO]·[CO₂]'],
         'I solidi non compaiono nell\'espressione: conta solo la concentrazione del gas.'),
        ('2 NO + O₂ ⇌ 2 NO₂', '[NO₂]² / ([NO]²·[O₂])',
         ['[NO₂]² / ([NO]·[O₂])', '([NO]²·[O₂]) / [NO₂]²', '[NO₂] / ([NO]·[O₂])'],
         'Le concentrazioni dei prodotti al numeratore con i loro coefficienti come esponenti.'),
        ('H₂ + Cl₂ ⇌ 2 HCl', '[HCl]² / ([H₂]·[Cl₂])',
         ['[HCl] / ([H₂]·[Cl₂])', '([H₂]·[Cl₂]) / [HCl]²', '[HCl]² / ([H₂] + [Cl₂])'],
         'Due moli di HCl danno il quadrato al numeratore.'),
        ('CH₄ + H₂O ⇌ CO + 3 H₂', '([CO]·[H₂]³) / ([CH₄]·[H₂O])',
         ['([CO]·[H₂]) / ([CH₄]·[H₂O])', '([CH₄]·[H₂O]) / ([CO]·[H₂]³)', '[CO] / ([CH₄]·[H₂O])'],
         'L\'idrogeno ha coefficiente 3 e quindi esponente 3.'),
        ('N₂ + O₂ ⇌ 2 NO', '[NO]² / ([N₂]·[O₂])',
         ['[NO] / ([N₂]·[O₂])', '([N₂]·[O₂]) / [NO]²', '[NO]² / ([N₂] + [O₂])'],
         'Un unico prodotto con coefficiente 2 al numeratore.'),
        ('2 H₂O₂ ⇌ 2 H₂O + O₂', '([H₂O]²·[O₂]) / [H₂O₂]²',
         ['([H₂O]·[O₂]) / [H₂O₂]', '([H₂O₂]²) / ([H₂O]²·[O₂])', '[O₂] / [H₂O₂]'],
         'Anche l\'acqua, se liquida, non comparirebbe; qui la si considera gas e i coefficienti diventano esponenti.'),
    ]
    for domanda, giusta, sbagliate, spiegazione in espressioni:
        arg.scelta(
            f'Qual è l\'espressione della costante di equilibrio Kc per la reazione {domanda}?',
            [giusta] + sbagliate,
            giusta,
            spiegazione,
            ['I prodotti stanno al numeratore, i reagenti al denominatore.', 'I coefficienti diventano esponenti.', 'Le specie solide e i liquidi puri non compaiono.'],
        )

    # 2. calcolo di Kc da concentrazioni
    casi = [
        ('H₂ + I₂ ⇌ 2 HI', 'Kc = [HI]² / ([H₂]·[I₂])', {'H₂': 0.1, 'I₂': 0.1, 'HI': 0.4}, round(0.4 ** 2 / (0.1 * 0.1), 2)),
        ('H₂ + I₂ ⇌ 2 HI', 'Kc = [HI]² / ([H₂]·[I₂])', {'H₂': 0.2, 'I₂': 0.2, 'HI': 0.4}, round(0.4 ** 2 / (0.2 * 0.2), 2)),
        ('H₂ + I₂ ⇌ 2 HI', 'Kc = [HI]² / ([H₂]·[I₂])', {'H₂': 0.5, 'I₂': 0.5, 'HI': 1.0}, round(1.0 ** 2 / (0.5 * 0.5), 2)),
        ('PCl₅ ⇌ PCl₃ + Cl₂', 'Kc = ([PCl₃]·[Cl₂]) / [PCl₅]', {'PCl₅': 0.2, 'PCl₃': 0.4, 'Cl₂': 0.4}, round(0.4 * 0.4 / 0.2, 2)),
        ('PCl₅ ⇌ PCl₃ + Cl₂', 'Kc = ([PCl₃]·[Cl₂]) / [PCl₅]', {'PCl₅': 0.5, 'PCl₃': 0.5, 'Cl₂': 0.5}, round(0.5 * 0.5 / 0.5, 2)),
        ('CO + H₂O ⇌ CO₂ + H₂', 'Kc = ([CO₂]·[H₂]) / ([CO]·[H₂O])', {'CO': 0.1, 'H₂O': 0.1, 'CO₂': 0.3, 'H₂': 0.3}, round(0.3 * 0.3 / (0.1 * 0.1), 2)),
        ('CO + H₂O ⇌ CO₂ + H₂', 'Kc = ([CO₂]·[H₂]) / ([CO]·[H₂O])', {'CO': 0.2, 'H₂O': 0.4, 'CO₂': 0.4, 'H₂': 0.4}, round(0.4 * 0.4 / (0.2 * 0.4), 2)),
        ('N₂O₄ ⇌ 2 NO₂', 'Kc = [NO₂]² / [N₂O₄]', {'N₂O₄': 0.5, 'NO₂': 0.5}, round(0.5 ** 2 / 0.5, 2)),
        ('N₂O₄ ⇌ 2 NO₂', 'Kc = [NO₂]² / [N₂O₄]', {'N₂O₄': 0.2, 'NO₂': 0.4}, round(0.4 ** 2 / 0.2, 2)),
        ('2 NO + O₂ ⇌ 2 NO₂', 'Kc = [NO₂]² / ([NO]²·[O₂])', {'NO': 0.2, 'O₂': 0.1, 'NO₂': 0.4}, round(0.4 ** 2 / (0.2 ** 2 * 0.1), 2)),
        ('2 SO₂ + O₂ ⇌ 2 SO₃', 'Kc = [SO₃]² / ([SO₂]²·[O₂])', {'SO₂': 0.2, 'O₂': 0.2, 'SO₃': 0.4}, round(0.4 ** 2 / (0.2 ** 2 * 0.2), 2)),
        ('H₂ + Cl₂ ⇌ 2 HCl', 'Kc = [HCl]² / ([H₂]·[Cl₂])', {'H₂': 0.25, 'Cl₂': 0.25, 'HCl': 0.5}, round(0.5 ** 2 / (0.25 * 0.25), 2)),
        ('N₂ + O₂ ⇌ 2 NO', 'Kc = [NO]² / ([N₂]·[O₂])', {'N₂': 0.4, 'O₂': 0.1, 'NO': 0.2}, round(0.2 ** 2 / (0.4 * 0.1), 2)),
        ('H₂ + I₂ ⇌ 2 HI', 'Kc = [HI]² / ([H₂]·[I₂])', {'H₂': 0.4, 'I₂': 0.1, 'HI': 0.6}, round(0.6 ** 2 / (0.4 * 0.1), 2)),
        ('PCl₅ ⇌ PCl₃ + Cl₂', 'Kc = ([PCl₃]·[Cl₂]) / [PCl₅]', {'PCl₅': 0.4, 'PCl₃': 0.2, 'Cl₂': 0.2}, round(0.2 * 0.2 / 0.4, 2)),
        ('CO + H₂O ⇌ CO₂ + H₂', 'Kc = ([CO₂]·[H₂]) / ([CO]·[H₂O])', {'CO': 0.5, 'H₂O': 0.1, 'CO₂': 0.5, 'H₂': 0.1}, round(0.5 * 0.1 / (0.5 * 0.1), 2)),
    ]
    for i, (reazione, formula, valori, kc) in enumerate(casi):
        concentrazioni = ', '.join(f'[{specie}] = {numero_it(v)} mol/L' for specie, v in valori.items())
        arg.quantita(
            f'All\'equilibrio, per la reazione {reazione} si hanno {concentrazioni}. Quanto vale Kc? ({formula})',
            kc, '',
            [round(kc * 2, 2), round(kc / 2, 2), round(kc * 10, 2), round(sum(valori.values()), 2)],
            f'Sostituendo nell\'espressione {formula} si ottiene Kc = {numero_it(kc)}.',
            ['Sostituisci le concentrazioni nell\'espressione della costante.', f'{formula}.', f'Kc = {numero_it(kc)}.'],
            'scelta',
        )

    # 3. quoziente di reazione e costante
    quoziente = [
        ('Se Q < K, la reazione:', 'Procede verso i prodotti', ['Procede verso i reagenti', 'È già all\'equilibrio', 'Si ferma'], 'Con Q minore di K ci sono troppi reagenti: la reazione si sposta a destra.'),
        ('Se Q > K, la reazione:', 'Procede verso i reagenti', ['Procede verso i prodotti', 'È all\'equilibrio', 'Non avviene'], 'Con Q maggiore di K ci sono troppi prodotti: la reazione torna indietro.'),
        ('Se Q = K, la reazione:', 'È all\'equilibrio', ['Va verso i prodotti', 'Va verso i reagenti', 'Non esiste'], 'Le velocità delle due direzioni sono uguali.'),
        ('All\'equilibrio, le concentrazioni di reagenti e prodotti:', 'Restano costanti nel tempo', ['Sono uguali fra loro', 'Diventano zero', 'Cambiano continuamente'], 'Le reazioni diretta e inversa continuano, ma con lo stesso ritmo.'),
        ('Una costante di equilibrio molto grande indica che:', 'All\'equilibrio prevalgono i prodotti', ['Prevalgono i reagenti', 'La reazione non avviene', 'La reazione è lenta'], 'K grande significa che la posizione di equilibrio è spostata a destra.'),
        ('Una costante di equilibrio molto piccola indica che:', 'All\'equilibrio prevalgono i reagenti', ['Prevalgono i prodotti', 'La reazione è veloce', 'Non c\'è equilibrio'], 'K piccola significa che la reazione resta in gran parte a sinistra.'),
        ('La costante di equilibrio dipende da:', 'Dalla temperatura', ['Dalle concentrazioni iniziali', 'Dalla pressione del recipiente', 'Dal catalizzatore'], 'Solo la temperatura modifica K; le concentrazioni cambiano ma K resta.'),
        ('Aggiungendo un catalizzatore, la costante di equilibrio:', 'Non cambia', ['Aumenta', 'Diminuisce', 'Diventa zero'], 'Il catalizzatore accelera sia la reazione diretta sia quella inversa.'),
        ('Se Q viene calcolato con le concentrazioni iniziali, serve a:', 'Capire in che direzione procede la reazione', ['Calcolare la massa molare', 'Misurare il pH', 'Trovare la temperatura'], 'Confrontando Q con K si prevede lo spostamento.'),
        ('Per la reazione N₂ + 3 H₂ ⇌ 2 NH₃, se si aumenta la pressione:', 'L\'equilibrio si sposta verso NH₃', ['Si sposta verso i reagenti', 'Non cambia', 'La reazione si ferma'], 'Si va verso il lato con meno moli di gas, cioè 2 invece di 4.'),
        ('All\'equilibrio la velocità della reazione diretta:', 'È uguale a quella della reazione inversa', ['È maggiore', 'È minore', 'È zero'], 'È la definizione dinamica di equilibrio chimico.'),
        ('Un equilibrio eterogeneo è quello in cui:', 'Le specie non sono tutte nella stessa fase', ['Tutte le specie sono gas', 'Tutte le specie sono in soluzione', 'Non ci sono prodotti'], 'Per esempio CaCO₃ solido in equilibrio con CO₂ gassoso.'),
    ]
    for domanda, giusta, sbagliate, spiegazione in quoziente:
        arg.scelta(
            domanda,
            [giusta] + sbagliate,
            giusta,
            spiegazione,
            ['Confronta Q con K.', 'K dipende solo dalla temperatura.', 'All\'equilibrio le due velocità coincidono.'],
        )

    # 4. principio di Le Chatelier
    chatelier = [
        ('Un aumento di temperatura sposta l\'equilibrio di una reazione esotermica:',
         'Verso i reagenti', ['Verso i prodotti', 'Non lo sposta', 'Lo blocca'],
         'Il sistema assorbe calore favorendo la direzione endotermica, cioè quella inversa.'),
        ('Un aumento di temperatura sposta l\'equilibrio di una reazione endotermica:',
         'Verso i prodotti', ['Verso i reagenti', 'Non lo sposta', 'Lo rende impossibile'],
         'Il calore è un reagente della direzione endotermica: aggiungerlo sposta a destra.'),
        ('Aggiungendo altro reagente a un sistema all\'equilibrio:',
         'L\'equilibrio si sposta verso i prodotti', ['Verso i reagenti', 'Non cambia', 'La costante aumenta'],
         'Il sistema consuma parte del reagente aggiunto per ristabilire il rapporto di equilibrio.'),
        ('Sottraendo un prodotto a un sistema all\'equilibrio:',
         'L\'equilibrio si sposta verso i prodotti', ['Verso i reagenti', 'Non cambia', 'La reazione si ferma'],
         'Togliendo prodotto il sistema ne forma altro per compensare.'),
        ('In una reazione fra gas, un aumento di pressione sposta l\'equilibrio:',
         'Verso il lato con meno moli di gas', ['Verso il lato con più moli di gas', 'Non lo sposta', 'Verso i solidi'],
         'Il sistema reagisce riducendo il numero di particelle gassose.'),
        ('Una diminuzione di pressione in una reazione fra gas sposta l\'equilibrio:',
         'Verso il lato con più moli di gas', ['Verso il lato con meno moli', 'Non lo sposta', 'Verso l\'acqua'],
         'Con meno pressione il sistema tende ad aumentare il numero di particelle.'),
        ('Per la reazione H₂ + I₂ ⇌ 2 HI, un aumento di pressione:',
         'Non sposta l\'equilibrio', ['Sposta verso HI', 'Sposta verso i reagenti', 'Cambia K'],
         'Ci sono 2 moli di gas da entrambe le parti: la pressione non ha effetto.'),
        ('L\'aggiunta di un catalizzatore a un sistema all\'equilibrio:',
         'Non sposta l\'equilibrio, ma lo raggiunge prima', ['Sposta verso i prodotti', 'Sposta verso i reagenti', 'Aumenta K'],
         'Accelera entrambe le direzioni allo stesso modo.'),
        ('Il principio di Le Chatelier afferma che un sistema all\'equilibrio:',
         'Reagisce a una perturbazione per ridurne l\'effetto', ['Resta sempre fermo', 'Aumenta sempre la temperatura', 'Cambia K'],
         'È una risposta del sistema per compensare la variazione imposta.'),
        ('In una reazione esotermica, raffreddando il sistema:',
         'L\'equilibrio si sposta verso i prodotti', ['Verso i reagenti', 'Non cambia', 'K diminuisce'],
         'Togliendo calore il sistema favorisce la direzione che lo libera, cioè quella diretta.'),
        ('Aggiungendo un gas inerte a volume costante:',
         'L\'equilibrio non si sposta', ['Si sposta verso i prodotti', 'Si sposta verso i reagenti', 'K cambia'],
         'Le pressioni parziali dei reagenti restano le stesse: nessun effetto.'),
        ('Per la sintesi dell\'ammoniaca, pressioni alte sono vantaggiose perché:',
         'Spostano l\'equilibrio verso NH₃', ['Aumentano la temperatura', 'Distruggono il catalizzatore', 'Riducono la resa'],
         'Si passa da 4 moli di gas a 2: la pressione favorisce il prodotto.'),
        ('Se si aumenta il volume del recipiente di una reazione fra gas:',
         'La pressione cala e l\'equilibrio va verso più moli di gas', ['La pressione sale', 'L\'equilibrio non cambia', 'K diminuisce'],
         'Volume maggiore significa pressione minore: il sistema aumenta le particelle gassose.'),
        ('Sottraendo continuamente il prodotto da un sistema:',
         'La reazione procede quasi completamente', ['Si ferma subito', 'Torna ai reagenti', 'Cambia la costante'],
         'È il principio su cui si basano molti processi industriali.'),
        ('Il principio di Le Chatelier si applica:',
         'Solo a sistemi all\'equilibrio', ['A qualsiasi reazione', 'Solo alle reazioni veloci', 'Solo ai gas'],
         'Descrive la risposta di un equilibrio a una perturbazione.'),
        ('Aggiungendo acqua a un equilibrio in soluzione acquosa:',
         'Diluisce e può spostare l\'equilibrio verso il lato con più particelle', ['Non ha effetto', 'Sposta sempre a destra', 'Cambia K'],
         'La diluizione riduce le concentrazioni e il sistema reagisce secondo il numero di particelle.'),
        ('Un aumento di pressione favorisce:', 'Le reazioni che riducono il numero di moli gassose', ['Le reazioni che lo aumentano', 'Le reazioni senza gas', 'Nessuna reazione'], 'Il sistema cerca di occupare meno volume.'),
        ('Per la reazione N₂O₄ ⇌ 2 NO₂, un aumento di pressione:',
         'Favorisce N₂O₄', ['Favorisce NO₂', 'Non cambia nulla', 'Aumenta K'],
         'Si va verso il lato con una sola mole di gas.'),
        ('Un sistema all\'equilibrio viene perturbato aggiungendo prodotto:',
         'La reazione inversa diventa momentaneamente più veloce', ['La reazione diretta si accelera', 'Niente cambia', 'K aumenta'],
         'Il sistema consuma il prodotto in eccesso tornando a un nuovo equilibrio.'),
        ('Se la temperatura aumenta e K diminuisce, la reazione diretta è:',
         'Esotermica', ['Endotermica', 'Atermica', 'Impossibile'],
         'Solo per una reazione esotermica K cala con la temperatura.'),
    ]
    for domanda, giusta, sbagliate, spiegazione in chatelier:
        arg.scelta(
            domanda,
            [giusta] + sbagliate,
            giusta,
            spiegazione,
            ['Chiediti quale lato è favorito dalla perturbazione.', 'Conta le moli di gas per gli effetti della pressione.', 'Il catalizzatore non sposta l\'equilibrio.'],
        )

    # 5. percentuale di dissociazione da Ka e concentrazione
    deboli = [(mantissa, esponente, c) for mantissa in (1.8, 3.0, 4.0, 5.6, 6.5)
              for esponente in (3, 4, 5, 6) for c in (0.01, 0.1, 0.5, 1)
              if math.sqrt(mantissa * 10 ** -esponente / c) < 0.15]
    for i, (mantissa, esponente, c) in enumerate(b.campione(deboli, 15)):
        ka = mantissa * 10 ** -esponente
        alfa = round(math.sqrt(ka / c) * 100, 2)
        arg.quantita(
            f"Un acido debole ha Ka = {numero_it(mantissa)}×10⁻{esponente} e viene sciolto in acqua fino a {numero_it(c)} mol/L. Quale percentuale delle molecole è dissociata? (usa [H⁺] = √(Ka·C))",
            alfa, '%',
            [round(math.sqrt(ka * c) * 100, 2), round(alfa * 2, 2), round(alfa / 2, 2), round(100 - alfa, 2)],
            f"[H⁺] = √({numero_it(mantissa)}×10⁻{esponente} · {numero_it(c)}) = {numero_it(round(math.sqrt(ka * c), 6))} mol/L; il grado di dissociazione è {numero_it(round(math.sqrt(ka / c), 6))}, cioè {numero_it(alfa)}%.",
            ['α = [H⁺]/C, con [H⁺] = √(Ka·C) per un acido debole.', f"[H⁺] = {numero_it(round(math.sqrt(ka * c), 6))} mol/L.", f"α = {numero_it(round(math.sqrt(ka / c), 6))} = {numero_it(alfa)}%."],
            forma(i),
        )
    # 6. prodotto di solubilità da una solubilità misurata
    sali = [
        ("cloruro di argento AgCl", "AgCl"), ("bromuro di argento AgBr", "AgBr"),
        ("ioduro di argento AgI", "AgI"), ("solfato di bario BaSO₄", "BaSO₄"),
        ("carbonato di calcio CaCO₃", "CaCO₃"), ("solfuro di rame CuS", "CuS"),
        ("solfuro di zinco ZnS", "ZnS"), ("solfuro di ferro FeS", "FeS"),
        ("solfato di calcio CaSO₄", "CaSO₄"), ("solfato di stronzio SrSO₄", "SrSO₄"),
        ("solfuro di mercurio HgS", "HgS"), ("solfuro di nichel NiS", "NiS"),
    ]
    for i, (nome, formula) in enumerate(b.campione(sali, 12)):
        s = [0.1, 0.05, 0.02, 0.01][i % 4]
        kps = round(s * s, 6)
        arg.quantita(
            f"In una soluzione satura di {nome} la solubilità è {numero_it(s)} mol/L. Ogni formula libera uno ione positivo e uno negativo. Quanto vale il prodotto di solubilità?",
            kps, '',
            [round(2 * s, 4), round(s / 2, 4), round(4 * s * s, 6), round(s, 4)],
            f"All\'equilibrio {formula}(s) ⇌ ione⁺ + ione⁻, quindi [ione⁺] = [ione⁻] = {numero_it(s)} mol/L e Kps = {numero_it(s)}² = {numero_it(kps)}.",
            ['Con due ioni in rapporto 1 : 1 il Kps è il quadrato della solubilità.', f"[ione⁺] = [ione⁻] = {numero_it(s)} mol/L.", f"Kps = {numero_it(s)}² = {numero_it(kps)}."],
            forma(i),
        )
    # 7. pH di un acido debole dopo diluizione
    casi = [(ph, f) for ph in (2.0, 2.5, 3.0, 3.5, 4.0, 4.5) for f in (10, 100)]
    for i, (ph, f) in enumerate(b.campione(casi, 12)):
        ph_nuovo = round(ph + math.log10(f) / 2, 2)
        arg.quantita(
            f"Una soluzione di un acido debole poco dissociato ha pH {numero_it(ph)}. Viene diluita {numero_it(f)} volte con acqua. Quale pH si misura?",
            ph_nuovo, '',
            [round(ph + math.log10(f), 2), round(ph, 2), round(ph + f / 10, 2), round(ph - math.log10(f), 2)],
            f"Per un acido debole [H⁺] ∝ 1/√V: diluendo {numero_it(f)} volte, [H⁺] si divide per √{numero_it(f)} e il pH cresce di metà del logaritmo, cioè di {numero_it(round(math.log10(f) / 2, 2))}: pH = {numero_it(ph)} + {numero_it(round(math.log10(f) / 2, 2))} = {numero_it(ph_nuovo)}.",
            ['Diluendo un acido debole il pH cresce di meno che per un acido forte.', f"[H⁺] si divide per √{numero_it(f)}, cioè per {numero_it(round(math.sqrt(f), 2))}.", f"pH = {numero_it(ph)} + {numero_it(round(math.log10(f) / 2, 2))} = {numero_it(ph_nuovo)}."],
            forma(i),
        )
    # 8. velocità di reazione
    velocita = [
        ('La velocità di una reazione chimica aumenta se:', 'La temperatura cresce', ['La temperatura scende', 'Si aggiunge acqua', 'Si raffredda il recipiente'], 'Più energia cinetica significa più urti efficaci fra le particelle.'),
        ('La velocità di reazione dipende dalla concentrazione dei reagenti perché:', 'Più particelle si urtano più spesso', ['Le particelle diventano più pesanti', 'La temperatura sale', 'Il volume diminuisce da solo'], 'La frequenza degli urti cresce con la concentrazione.'),
        ('Aumentando la superficie di contatto di un solido:', 'La velocità aumenta', ['La velocità diminuisce', 'Non cambia', 'La reazione si inverte'], 'Più superficie offre più punti di attacco alle altre particelle.'),
        ('La velocità di reazione si misura in:', 'Moli per litro al secondo', ['Grammi', 'Joule', 'Moli'], 'È la variazione di concentrazione nell\'unità di tempo.'),
        ('Una reazione è tanto più veloce quanto:', 'Minore è l\'energia di attivazione', ['Maggiore è l\'energia di attivazione', 'Maggiore è la massa molare', 'Minore è la temperatura'], 'Una barriera energetica bassa è superata da più molecole.'),
        ('Per una reazione fra due gas, comprimere il recipiente:', 'Aumenta la velocità', ['La diminuisce', 'Non la cambia', 'La blocca'], 'Le particelle sono più vicine e si urtano più spesso.'),
        ('La teoria degli urti dice che una reazione avviene quando le molecole:', 'Si urtano con energia sufficiente e orientamento adatto', ['Si incontrano casualmente', 'Si allontanano', 'Cambiano massa'], 'Non basta urtarsi: serve energia sufficiente e geometria favorevole.'),
        ('Raffreddando una reazione, la velocità:', 'Diminuisce', ['Aumenta', 'Resta uguale', 'Diventa negativa'], 'Meno energia cinetica significa meno urti efficaci.'),
        ('La polvere di un solido reagisce più in fretta del blocco compatto perché:', 'Ha una superficie maggiore', ['Ha una massa maggiore', 'Ha una densità minore', 'Contiene più impurità'], 'La superficie è il luogo dove avviene la reazione.'),
        ('In una reazione la velocità diminuisce col tempo perché:', 'I reagenti si consumano', ['La temperatura scende sempre', 'Il catalizzatore si consuma', 'La costante K cambia'], 'Con meno reagenti ci sono meno urti efficaci.'),
        ('L\'energia di attivazione è:', 'L\'energia minima per far avvenire la reazione', ['L\'energia dei prodotti', 'L\'energia sprigionata', 'L\'energia dei reagenti'], 'È la barriera che le molecole devono superare.'),
        ('Una reazione esplosiva ha di solito:', 'Energia di attivazione bassa e reazione molto esotermica', ['Energia di attivazione alta', 'Reazione endotermica', 'Velocità nulla'], 'Superata la piccola barriera, il calore liberato accelera la reazione.'),
        ('La velocità di reazione è massima:', 'All\'inizio, quando i reagenti sono più concentrati', ['Alla fine', 'A metà sempre', 'Non cambia'], 'Poi cala man mano che i reagenti si esauriscono.'),
        ('La legge cinetica esprime:', 'Come la velocità dipende dalle concentrazioni', ['La massa dei prodotti', 'Il pH della soluzione', 'La costante di equilibrio'], 'Si determina sperimentalmente e contiene le concentrazioni elevate a esponenti.'),
        ('Se raddoppi la concentrazione di un reagente e la velocità raddoppia, la reazione è:', 'Del primo ordine rispetto a quel reagente', ['Del secondo ordine', 'Di ordine zero', 'Di ordine negativo'], 'L\'esponente nella legge cinetica è 1.'),
        ('Un inibitore è una sostanza che:', 'Rallenta la reazione', ['Accelera la reazione', 'Non ha effetto', 'Aumenta la temperatura'], 'Blocca parzialmente i siti attivi o interferisce con il meccanismo.'),
        ('La velocità di una reazione eterogenea dipende soprattutto da:', 'La superficie di contatto fra le fasi', ['Il colore dei reagenti', 'La massa molare', 'Il numero di neutroni'], 'La reazione avviene all\'interfaccia fra le fasi.'),
        ('Aggiungere acqua a una soluzione abbassa la velocità perché:', 'Diminuisce la concentrazione dei reagenti', ['Aumenta la temperatura', 'Aumenta la superficie', 'Il catalizzatore si diluisce'], 'Meno particelle per unità di volume, meno urti.'),
        ('Il tempo di dimezzamento di una reazione del primo ordine:', 'Non dipende dalla concentrazione iniziale', ['Dipende dalla concentrazione', 'È sempre zero', 'Coincide con K'], 'Per il primo ordine t½ = 0,693/k.'),
        ('La velocità di reazione si può seguire misurando:', 'La scomparsa di un reagente nel tempo', ['La massa molare', 'Il numero atomico', 'La costante di Avogadro'], 'Si misura una proprietà che cambia col procedere della reazione.'),
    ]
    for domanda, giusta, sbagliate, spiegazione in velocita:
        arg.scelta(
            domanda,
            [giusta] + sbagliate,
            giusta,
            spiegazione,
            ['Pensa agli urti fra le particelle.', 'Temperatura, concentrazione e superficie cambiano la velocità.', 'L\'energia di attivazione è la barriera da superare.'],
        )

    # 9. catalizzatori
    catalisi = [
        ('Un catalizzatore è una sostanza che:', 'Accelera la reazione senza consumarsi', ['Si consuma durante la reazione', 'Rallenta la reazione', 'Cambia i prodotti'], 'Partecipa al meccanismo ma viene rigenerato alla fine.'),
        ('Un catalizzatore agisce:', 'Abbassando l\'energia di attivazione', ['Aumentando l\'energia di attivazione', 'Aumentando la temperatura', 'Cambiando K'], 'Offre un percorso alternativo con barriera più bassa.'),
        ('I catalizzatori biologici si chiamano:', 'Enzimi', ['Indicatori', 'Reagenti', 'Solventi'], 'Gli enzimi sono proteine che catalizzano le reazioni negli organismi.'),
        ('Un catalizzatore eterogeneo è:', 'In una fase diversa dai reagenti', ['Nella stessa fase dei reagenti', 'Sempre gassoso', 'Sempre liquido'], 'Per esempio un metallo solido che catalizza una reazione fra gas.'),
        ('Un catalizzatore può aumentare la resa di un processo industriale perché:', 'Permette di lavorare a temperature più basse', ['Sposta l\'equilibrio', 'Aumenta K', 'Consuma i prodotti'], 'Meno calore significa meno costi e meno reazioni indesiderate.'),
        ('Un veleno per catalizzatore è una sostanza che:', 'Blocca l\'attività del catalizzatore', ['Lo rende più attivo', 'Lo trasforma in prodotto', 'Aumenta la temperatura'], 'Si lega ai siti attivi e impedisce la catalisi.'),
        ('Il catalizzatore in una reazione reversibile:', 'Accelera sia la diretta sia l\'inversa', ['Accelera solo la diretta', 'Accelera solo l\'inversa', 'Non ha effetto'], 'Per questo non cambia la posizione di equilibrio.'),
        ('Nelle automobili il catalizzatore converte:', 'Gas di scarico nocivi in sostanze meno dannose', ['Benzina in acqua', 'Ossigeno in azoto', 'Anidride carbonica in carbonio'], 'Platino e rodio favoriscono ossidazione di CO e idrocarburi e riduzione degli NOx.'),
        ('La catalisi omogenea avviene quando catalizzatore e reagenti:', 'Sono nella stessa fase', ['Sono in fasi diverse', 'Sono solidi', 'Non si incontrano'], 'Per esempio un acido disciolto che catalizza una reazione in soluzione.'),
        ('Un catalizzatore influenza:', 'La velocità, non la termodinamica della reazione', ['La termodinamica, non la velocità', 'Solo i prodotti', 'Solo i reagenti'], 'Non cambia né ΔH né K, solo il percorso cinetico.'),
    ]
    for domanda, giusta, sbagliate, spiegazione in catalisi:
        arg.scelta(
            domanda,
            [giusta] + sbagliate,
            giusta,
            spiegazione,
            ['Il catalizzatore non si consuma.', 'Abbassa l\'energia di attivazione.', 'Non sposta l\'equilibrio e non cambia K.'],
        )

    # 10. Kp e Kc
    variazioni = [
        ('N₂ + 3 H₂ ⇌ 2 NH₃', -2), ('H₂ + I₂ ⇌ 2 HI', 0), ('N₂O₄ ⇌ 2 NO₂', 1),
        ('PCl₅ ⇌ PCl₃ + Cl₂', 1), ('2 SO₂ + O₂ ⇌ 2 SO₃', -1), ('CO + H₂O ⇌ CO₂ + H₂', 0),
        ('C(s) + CO₂ ⇌ 2 CO', 1), ('CaCO₃(s) ⇌ CaO(s) + CO₂', 1), ('2 NO + O₂ ⇌ 2 NO₂', -1),
        ('H₂ + Cl₂ ⇌ 2 HCl', 0), ('N₂ + O₂ ⇌ 2 NO', 0), ('2 H₂O₂ ⇌ 2 H₂O + O₂', 1),
    ]
    for i, (reazione, dn) in enumerate(b.campione(variazioni, 12)):
        arg.quantita(
            f'Quanto vale Δn (moli di gas dei prodotti meno moli di gas dei reagenti) per la reazione {reazione}?',
            dn, '',
            [dn + 1, dn - 1, -dn if dn != 0 else 2, dn + 2],
            f'Contando solo le specie gassose, Δn = {numero_it(dn)}: per questo Kp = Kc · (RT)^{numero_it(dn)}.',
            ['Conta soltanto le specie gassose.', 'Δn = moli gassose dei prodotti − moli gassose dei reagenti.', f'Δn = {numero_it(dn)}.'],
            forma(i),
        )

    # 11. temperatura e costante
    temperatura = [
        ('Per una reazione esotermica, aumentando la temperatura K:', 'Diminuisce', ['Aumenta', 'Resta uguale', 'Diventa zero'], 'Il sistema favorisce la direzione inversa, endotermica.'),
        ('Per una reazione endotermica, aumentando la temperatura K:', 'Aumenta', ['Diminuisce', 'Resta uguale', 'Diventa infinita'], 'Il calore è un reagente: scaldando si favoriscono i prodotti.'),
        ('La costante di equilibrio cambia se cambia:', 'La temperatura', ['La concentrazione', 'La pressione', 'Il catalizzatore'], 'Solo la temperatura modifica il valore di K.'),
        ('Per una reazione con ΔH negativo, scaldando il sistema:', 'La resa in prodotti diminuisce', ['Aumenta', 'Non cambia', 'Diventa totale'], 'La reazione esotermica è sfavorita dalle temperature alte.'),
        ('La sintesi dell\'ammoniaca è esotermica: temperature basse:', 'Favoriscono la resa ma rallentano la reazione', ['Riducono la resa', 'Non hanno effetto', 'Distruggono il catalizzatore'], 'Serve un compromesso, intorno ai 450 °C con catalizzatore.'),
        ('Se K aumenta con la temperatura, la reazione diretta è:', 'Endotermica', ['Esotermica', 'Atermica', 'Impossibile'], 'K cresce quando la direzione favorita assorbe calore.'),
        ('Una reazione con K = 1 a una certa temperatura ha all\'equilibrio:', 'Concentrazioni di prodotti e reagenti confrontabili', ['Solo prodotti', 'Solo reagenti', 'Nessuna specie'], 'Né prodotti né reagenti prevalgono nettamente.'),
        ('L\'equazione di van\'t Hoff mette in relazione:', 'K con la temperatura e ΔH', ['K con la pressione', 'K con il volume', 'K con il catalizzatore'], 'Permette di prevedere come varia K al variare di T.'),
        ('Riscaldando una reazione esotermica, l\'equilibrio si sposta:', 'Verso i reagenti', ['Verso i prodotti', 'Non si sposta', 'Verso il catalizzatore'], 'Il sistema assorbe calore nella direzione inversa.'),
        ('La costante K di una reazione è indipendente da:', 'Pressione e concentrazioni iniziali', ['Temperatura', 'Natura dei reagenti', 'Stechiometria'], 'Dipende solo dalla temperatura e dalla reazione considerata.'),
        ('Per una reazione in fase gassosa, Kp e Kc coincidono quando:', 'Δn = 0', ['Δn = 1', 'Δn = −1', 'La pressione è alta'], 'Se il numero di moli gassose non cambia, il fattore (RT)^Δn vale 1.'),
        ('Una reazione con ΔH positivo è favorita:', 'Dalle temperature alte', ['Dalle temperature basse', 'Dalla pressione alta', 'Dai catalizzatori'], 'L\'energia fornita come calore spinge la reazione endotermica.'),
    ]
    for domanda, giusta, sbagliate, spiegazione in temperatura:
        arg.scelta(
            domanda,
            [giusta] + sbagliate,
            giusta,
            spiegazione,
            ['K dipende solo dalla temperatura.', 'Esotermica: K cala scaldando.', 'Endotermica: K cresce scaldando.'],
        )

    # 12. concettuali
    concetti = [
        ('Un equilibrio chimico è detto dinamico perché:', 'Le due reazioni opposte continuano con la stessa velocità', ['Le reazioni si fermano', 'I reagenti finiscono', 'Cambia la temperatura'], 'A livello microscopico nulla si ferma: cambia solo il bilancio.'),
        ('All\'equilibrio la concentrazione dei prodotti:', 'Resta costante nel tempo', ['Cresce sempre', 'Diminuisce sempre', 'È zero'], 'Le quantità non cambiano più perché i due processi si compensano.'),
        ('La costante di equilibrio si indica con Kc quando si usano:', 'Concentrazioni molari', ['Pressioni parziali', 'Masse in grammi', 'Moli di solidi'], 'Kp usa invece le pressioni parziali dei gas.'),
        ('Un acido debole in acqua è un esempio di:', 'Equilibrio chimico', ['Reazione completa', 'Reazione redox', 'Miscuglio eterogeneo'], 'La dissociazione è parziale e raggiunge un equilibrio.'),
        ('La costante Ka di un acido debole misura:', 'Quanto l\'acido si dissocia', ['La sua massa molare', 'La sua densità', 'La sua temperatura'], 'Ka grande significa acido relativamente forte.'),
        ('Un equilibrio di solubilità riguarda:', 'Un sale poco solubile in acqua', ['Un gas in un gas', 'Un metallo fuso', 'Un acido forte'], 'Si scrive Kps = prodotto delle concentrazioni degli ioni.'),
        ('Se in una soluzione satura si aggiunge altro sale solido:', 'La concentrazione degli ioni resta la stessa', ['Aumenta', 'Diminuisce', 'Il sale si trasforma'], 'L\'equilibrio di solubilità è già raggiunto.'),
        ('Un sistema chiuso all\'equilibrio:', 'Scambia energia ma non materia con l\'esterno', ['Scambia materia', 'Non scambia nulla', 'Non ha equilibrio'], 'Il sistema chiuso può scambiare calore e lavoro, non massa.'),
        ('La velocità di reazione e la costante di equilibrio:', 'Sono concetti diversi: una riguarda il tempo, l\'altra la posizione finale', ['Coincidono', 'Sono inversamente proporzionali', 'Dipendono entrambe dalla pressione'], 'Una reazione può essere lentissima e avere K enorme.'),
        ('In una reazione catalizzata, il meccanismo:', 'Passa per uno stadio intermedio a energia più bassa', ['Non cambia', 'Ha energia di attivazione più alta', 'Elimina i prodotti'], 'Il catalizzatore apre un percorso alternativo.'),
        ('Una reazione all\'equilibrio con K molto piccola:', 'Dà poco prodotto', ['Dà solo prodotto', 'Non avviene affatto', 'È sempre veloce'], 'La posizione è spostata verso i reagenti.'),
        ('Il quoziente di reazione Q si calcola:', 'Con le stesse formule di K ma con le concentrazioni attuali', ['Con le masse molari', 'Con le pressioni standard', 'Con la temperatura'], 'Serve a capire in che direzione il sistema si muoverà.'),
        ('In un equilibrio eterogeneo, i solidi puri:', 'Non compaiono nell\'espressione di K', ['Hanno concentrazione 1', 'Compaiono al numeratore', 'Sono sempre reagenti'], 'La loro attività è costante e viene inglobata nella costante.'),
        ('La resa di una reazione all\'equilibrio può essere aumentata:', 'Rimuovendo i prodotti man mano che si formano', ['Aggiungendo prodotti', 'Aggiungendo un catalizzatore', 'Raffreddando sempre'], 'Sottrarre prodotto sposta l\'equilibrio a destra.'),
        ('Un acido debole diluito con acqua:', 'Si dissocia in percentuale maggiore ma ha pH più alto', ['Si dissocia meno', 'Ha pH più basso', 'Non cambia nulla'], 'Il grado di dissociazione cresce, ma la concentrazione di H⁺ diminuisce.'),
        ('L\'equilibrio si definisce anche «stato stazionario» perché:', 'Le proprietà macroscopiche non cambiano', ['Non avviene nulla', 'La temperatura è zero', 'Non ci sono urti'], 'Le proprietà restano costanti anche se le reazioni continuano.'),
    ]
    for domanda, giusta, sbagliate, spiegazione in concetti:
        arg.scelta(
            domanda,
            [giusta] + sbagliate,
            giusta,
            spiegazione,
            ['L\'equilibrio è dinamico, non statico.', 'K descrive la posizione, non la velocità.', 'La temperatura è l\'unica variabile che cambia K.'],
        )

    # 13. concentrazione all\'equilibrio dalla costante
    equilibri = [
        (4, 0.5, 1), (2, 0.5, 1), (0.5, 2, 1), (1, 0.4, 0.8), (3, 0.2, 0.3),
        (0.2, 1, 0.4), (5, 0.4, 2), (0.4, 0.5, 0.2), (2, 0.3, 0.2), (1.5, 0.4, 0.6),
        (0.8, 0.5, 0.4), (6, 0.5, 3), (0.3, 0.6, 0.2), (2.5, 0.8, 2),
    ]
    for i, (kc, pcl5, cl2) in enumerate(b.campione(equilibri, 14)):
        pcl3 = round(kc * pcl5 / cl2, 2)
        arg.quantita(
            f'Per l\'equilibrio PCl₅ ⇌ PCl₃ + Cl₂ si ha Kc = {numero_it(kc)}. All\'equilibrio [PCl₅] = {numero_it(pcl5)} mol/L e [Cl₂] = {numero_it(cl2)} mol/L. Quanto vale [PCl₃]?',
            pcl3, 'mol/L',
            [round(pcl3 * 2, 2), round(pcl3 / 2, 2), round(kc * pcl5, 2), round(pcl3 * 10, 2)],
            f'Da Kc = [PCl₃]·[Cl₂]/[PCl₅] ricavo [PCl₃] = Kc · [PCl₅] : [Cl₂] = {numero_it(kc)} · {numero_it(pcl5)} : {numero_it(cl2)} = {numero_it(pcl3)} mol/L.',
            ['Isola la concentrazione incognita nell\'espressione di Kc.', f'[PCl₃] = {numero_it(kc)} · {numero_it(pcl5)} : {numero_it(cl2)}.', f'[PCl₃] = {numero_it(pcl3)} mol/L.'],
            forma(i),
        )

    return arg
