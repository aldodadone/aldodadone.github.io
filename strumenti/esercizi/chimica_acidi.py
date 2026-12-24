"""Acidi, basi e pH: circa 190 esercizi (13 a scelta + 7 a completamento per generatore)."""

import math

from comune import numero_it


def aggiungi(b):
    arg = b.argomento(
        'acidi',
        'Acidi, basi e pH',
        'Triennio',
        'Acidi e basi, pH e pOH, neutralizzazione, indicatori.',
    )

    def forma(i):
        return 'completamento' if i % 3 == 0 else 'scelta'

    # 1. pH di soluzioni di uso quotidiano
    acidi_comuni = [
        ("succo di limone", 5.0, 3), ("aceto", 1.3, 3), ("succo gastrico", 4.0, 2),
        ("cola", 3.2, 3), ("vino", 2.5, 4), ("latte", 4.0, 7),
        ("caffè", 5.0, 6), ("pioggia acida", 3.0, 5), ("succo d'arancia", 2.0, 4),
        ("succo di pomodoro", 4.0, 5), ("birra", 2.0, 5), ("tè", 3.0, 6),
        ("urina", 2.0, 6), ("saliva", 2.0, 7),
    ]
    for i, (liquido, mantissa, esponente) in enumerate(b.campione(acidi_comuni, 14)):
        ph = round(-math.log10(mantissa * 10 ** -esponente), 2)
        arg.quantita(
            f"In un campione di {liquido} la concentrazione di ioni H⁺ è {numero_it(mantissa)}×10⁻{esponente} mol/L. Quanto vale il pH?",
            ph, '',
            [round(esponente, 2), round(14 - ph, 2), round(ph + 1, 2), round(ph - 1, 2)],
            f"pH = −log({numero_it(mantissa)}×10⁻{esponente}) = {esponente} − log {numero_it(mantissa)} ≈ {numero_it(ph)}.",
            ['pH = −log[H⁺]: conta sia l\'esponente sia il coefficiente.', f"[H⁺] = {numero_it(mantissa)}×10⁻{esponente} mol/L.", f"pH ≈ {numero_it(ph)}."],
            forma(i),
        )
    basi_comuni = [
        ("ammoniaca per i vetri", 2.0, 3), ("latte di magnesia", 4.0, 4),
        ("soda caustica", 5.0, 2), ("detersivo per piatti", 3.0, 3),
        ("acqua di calce", 2.0, 2), ("bicarbonato in acqua", 5.0, 6),
    ]
    for i, (prodotto, mantissa, esponente) in enumerate(b.campione(basi_comuni, 6)):
        poh = round(esponente - math.log10(mantissa), 2)
        ph = round(14 - poh, 2)
        arg.quantita(
            f"In un campione di {prodotto} la concentrazione di ioni OH⁻ è {numero_it(mantissa)}×10⁻{esponente} mol/L a 25 °C. Quanto vale il pH?",
            ph, '',
            [round(poh, 2), round(14 + poh, 2), round(ph + 1, 2), round(ph - 1, 2)],
            f"pOH = −log({numero_it(mantissa)}×10⁻{esponente}) ≈ {numero_it(poh)}; poiché pH + pOH = 14, il pH è {numero_it(ph)}.",
            ['Da [OH⁻] si ricava prima il pOH, poi il pH con pH + pOH = 14.', f"pOH ≈ {numero_it(poh)}.", f"pH = 14 − {numero_it(poh)} = {numero_it(ph)}."],
            forma(i),
        )
    # 2. pH di una base forte dalla sua concentrazione
    basi_forti = [
        ("idrossido di sodio", 0.1), ("idrossido di potassio", 0.01), ("idrossido di sodio", 0.001),
        ("idrossido di litio", 0.05), ("idrossido di sodio", 0.02), ("idrossido di potassio", 0.005),
        ("idrossido di sodio", 0.002), ("idrossido di potassio", 0.0001), ("idrossido di sodio", 1),
        ("idrossido di litio", 0.5), ("idrossido di sodio", 0.004), ("idrossido di potassio", 0.0005),
    ]
    for i, (base, c) in enumerate(b.campione(basi_forti, 12)):
        poh = round(-math.log10(c), 2)
        ph = round(14 - poh, 2)
        arg.quantita(
            f"Una soluzione di {base} ha concentrazione {numero_it(c)} mol/L ed è completamente dissociata (un solo OH⁻ per formula). Qual è il pH a 25 °C?",
            ph, '',
            [round(poh, 2), round(14 + poh, 2), round(ph - 1, 2), round(-math.log10(c) + 1, 2)],
            f"La base è forte, quindi [OH⁻] = {numero_it(c)} mol/L: pOH = {numero_it(poh)} e pH = 14 − {numero_it(poh)} = {numero_it(ph)}.",
            ['Per una base forte [OH⁻] coincide con la concentrazione della base.', f"pOH = −log {numero_it(c)} = {numero_it(poh)}.", f"pH = 14 − {numero_it(poh)} = {numero_it(ph)}."],
            forma(i),
        )
    # 3. pH di una soluzione tampone
    tamponi = [(pka, rapporto) for pka in (3.75, 4.76, 6.35, 7.2, 9.25) for rapporto in (0.1, 1, 10)]
    for i, (pka, rapporto) in enumerate(b.campione(tamponi, 12)):
        ph = round(pka + math.log10(rapporto), 2)
        log_r = round(math.log10(rapporto), 2)
        segno = '+ ' if log_r >= 0 else '− '
        arg.quantita(
            f"Una soluzione tampone contiene un acido debole con pKa = {numero_it(pka)} e la sua base coniugata in rapporto {numero_it(rapporto)} : 1. Qual è il pH?",
            ph, '',
            [round(pka, 2), round(pka - math.log10(rapporto), 2), round(14 - ph, 2), round(ph + 1, 2)],
            f"Per l\'equazione di Henderson-Hasselbalch pH = pKa + log([base]/[acido]) = {numero_it(pka)} {segno}{numero_it(abs(log_r))} = {numero_it(ph)}.",
            ['In un tampone pH = pKa + log([base coniugata]/[acido]).', f"log({numero_it(rapporto)}) = {numero_it(log_r)}.", f"pH = {numero_it(pka)} {segno}{numero_it(abs(log_r))} = {numero_it(ph)}."],
            forma(i),
        )
    # 4. effetto della diluizione sul pH di un acido forte
    casi_diluizione = [(ph, f) for ph in (2.0, 2.5, 3.0, 3.5, 4.0, 4.5) for f in (10, 100, 1000)]
    for i, (ph, f) in enumerate(b.campione(casi_diluizione, 12)):
        aumento = round(math.log10(f), 2)
        arg.quantita(
            f"Una soluzione di acido forte ha pH {numero_it(ph)}. Viene diluita {numero_it(f)} volte con acqua. Di quanto aumenta il pH?",
            aumento, '',
            [round(ph + f, 2), round(f / 10, 2), round(aumento * 2, 2), round(14 - ph, 2)],
            f"Diluendo {numero_it(f)} volte, [H⁺] si divide per {numero_it(f)} e il pH cresce di log {numero_it(f)} = {numero_it(aumento)}.",
            ['Diluire un acido forte di un fattore f fa crescere il pH di log f.', f"[H⁺] diventa {numero_it(round(1 / f, 6))} volte quella iniziale.", f"Il pH aumenta di {numero_it(aumento)}."],
            forma(i),
        )
    # 5. pH di un acido forte
    for i, concentrazione in enumerate(b.campione([0.1, 0.01, 0.001, 0.05, 0.02, 0.005, 0.002, 0.0001, 1, 0.5, 0.004, 0.0005], 12)):
        ph = round(-math.log10(concentrazione), 1)
        arg.quantita(
            f'Una soluzione di acido cloridrico ha concentrazione {numero_it(concentrazione)} mol/L. Qual è il pH? (l\'acido è forte, completamente dissociato)',
            ph, '',
            [14 - ph, round(ph + 1, 1), round(ph * 2, 1), round(concentrazione, 4)],
            f'Essendo un acido forte, [H⁺] = {numero_it(concentrazione)} mol/L e pH = −log {numero_it(concentrazione)} = {numero_it(ph)}.',
            ['Per un acido forte [H⁺] coincide con la concentrazione dell\'acido.', f'pH = −log {numero_it(concentrazione)}.', f'pH = {numero_it(ph)}.'],
            forma(i),
        )

    # 6. pH dopo diluizione
    for i, (ph, fattore) in enumerate(b.campione([(p, f) for p in (1, 2, 3, 4) for f in (10, 100)], 8)):
        nuovo = round(ph + math.log10(fattore), 1)
        arg.quantita(
            f'Una soluzione acida con pH {numero_it(ph)} viene diluita {numero_it(fattore)} volte con acqua. Qual è il nuovo pH?',
            nuovo, '',
            [ph, 14 - nuovo, round(nuovo + 1, 1), round(nuovo - 1, 1)],
            f'Diluire di {numero_it(fattore)} volte riduce [H⁺] di {numero_it(fattore)} volte e aumenta il pH di {numero_it(round(math.log10(fattore), 2))}: nuovo pH = {numero_it(nuovo)}.',
            ['La diluizione riduce la concentrazione di H⁺.', f'[H⁺] diventa {numero_it(fattore)} volte più piccola.', f'Il pH sale di {numero_it(round(math.log10(fattore), 2))}, quindi diventa {numero_it(nuovo)}.'],
            forma(i),
        )

    # 7. moli per la neutralizzazione
    acidi = [('HCl', 1), ('H₂SO₄', 2), ('H₃PO₄', 3), ('HNO₃', 1), ('CH₃COOH', 1)]
    for i, (acido, protoni) in enumerate(b.campione([(a, p) for a, p in acidi for _ in range(6)], 16)):
        moli = [0.5, 1, 1.5, 2][i % 4]
        risposta = round(moli * protoni, 2)
        arg.quantita(
            f'Quante moli di NaOH servono per neutralizzare completamente {numero_it(moli)} mol di {acido}?',
            risposta, 'mol',
            [round(moli, 2), round(risposta * 2, 2), round(risposta / 2, 2), round(moli + protoni, 2)],
            f'Ogni mole di {acido} libera {protoni} H⁺, quindi servono {numero_it(moli)} · {protoni} = {numero_it(risposta)} mol di OH⁻.',
            ['La neutralizzazione consuma H⁺ e OH⁻ in rapporto 1 : 1.', f'{acido} libera {protoni} H⁺ per mole.', f'Servono {numero_it(risposta)} mol di NaOH.'],
            forma(i),
        )

    # 8. volume di base per neutralizzare
    for i, (ma, va, mb, ratio) in enumerate(b.campione([
        (0.1, 25, 0.1, 1), (0.2, 20, 0.1, 1), (0.1, 50, 0.2, 1), (0.5, 10, 0.1, 1),
        (0.05, 40, 0.2, 1), (0.1, 30, 0.15, 1), (0.2, 25, 0.1, 2), (0.1, 20, 0.2, 2),
        (0.3, 10, 0.1, 1), (0.1, 15, 0.05, 1), (0.4, 25, 0.2, 2), (0.2, 50, 0.4, 1),
        (0.1, 100, 0.5, 1), (0.05, 50, 0.05, 2),
    ], 14)):
        volume_base = round(ma * va * ratio / mb, 2)
        # due H⁺ per mole vogliono un acido diprotico, non HCl
        acido = 'H₂SO₄' if ratio == 2 else 'HCl'
        moli_acido = numero_it(round(ma * va / 1000, 4))
        moli_base = numero_it(round(ma * va * ratio / 1000, 4))
        rapporto = f'ogni mole di {acido} libera 2 H⁺, quindi servono {moli_base} mol di base' if ratio == 2 else 'servono altrettante moli di base'
        arg.quantita(
            f'Quanti mL di NaOH {numero_it(mb)} M servono per neutralizzare {numero_it(va)} mL di {acido} {numero_it(ma)} M?',
            volume_base, 'mL',
            [round(volume_base * 2, 2), round(volume_base / 2, 2), round(va, 2), round(volume_base * 10, 2)],
            f'Le moli di acido sono {moli_acido} mol; {rapporto}, cioè {numero_it(volume_base)} mL di NaOH {numero_it(mb)} M.',
            ['Si uguagliano le moli di H⁺ e di OH⁻.', f'n({acido}) = {numero_it(ma)} mol/L · {numero_it(round(va / 1000, 3))} L = {numero_it(round(ma * va / 1000, 4))} mol.', f'V(base) = {moli_base} : {numero_it(mb)} = {numero_it(round(volume_base / 1000, 4))} L = {numero_it(volume_base)} mL.'],
            forma(i),
        )

    # 9. confronto della forza di due acidi dai loro pKa
    coppie_pka = [(2.0, 4.0), (3.0, 5.0), (4.0, 6.0), (5.0, 7.0), (2.0, 5.0), (3.0, 6.0),
                  (4.0, 8.0), (5.0, 9.0)]
    for i, (p, q) in enumerate(b.campione(coppie_pka, 8)):
        volte = round(10 ** (q - p), 0)
        arg.quantita(
            f"L\'acido A ha pKa = {numero_it(p)}, l\'acido B ha pKa = {numero_it(q)}. Quante volte B è più forte di A?",
            volte, '',
            [round(q - p, 2), round(volte * 2, 0), round(volte / 10, 2), round(p + q, 2)],
            f"La differenza di pKa è {numero_it(round(q - p, 2))}; ogni unità di pKa corrisponde a un fattore 10 nella costante, quindi B è 10^{numero_it(round(q - p, 2))} = {numero_it(volte)} volte più forte.",
            ['pKa = −log Ka: più basso è il pKa, più forte è l\'acido.', f"ΔpKa = {numero_it(q)} − {numero_it(p)} = {numero_it(round(q - p, 2))}.", f"Ka(B)/Ka(A) = 10^{numero_it(round(q - p, 2))} = {numero_it(volte)}."],
            forma(i),
        )
    casi_rapporto = [(4.76, 5.76), (4.76, 3.76), (6.35, 7.35), (9.25, 8.25), (3.75, 5.75), (7.2, 6.2)]
    for i, (pka, ph) in enumerate(b.campione(casi_rapporto, 6)):
        rapporto = round(10 ** (ph - pka), 2)
        arg.quantita(
            f"Una soluzione tampone ha pH {numero_it(ph)} e l\'acido che contiene ha pKa {numero_it(pka)}. Quanto vale il rapporto [base coniugata]/[acido]?",
            rapporto, '',
            [round(abs(ph - pka), 2), round(pka - ph, 2), round(min(14 - ph, ph), 2), round(rapporto * 2, 2)],
            f"Da pH = pKa + log([base]/[acido]) si ricava log([base]/[acido]) = {numero_it(ph)} − {numero_it(pka)} = {numero_it(round(ph - pka, 2))}, quindi il rapporto è {numero_it(rapporto)}.",
            ['Isola il logaritmo e poi applica la potenza di 10.', f"log([base]/[acido]) = {numero_it(round(ph - pka, 2))}.", f"Rapporto = 10^{numero_it(round(ph - pka, 2))} = {numero_it(rapporto)}."],
            forma(i),
        )
    # 10. quante volte più acida
    for i, (a, c) in enumerate(b.campione([(p, p + d) for p in (1, 2, 3, 4, 5, 6) for d in (1, 2, 3, 4)], 12)):
        volte = 10 ** (c - a)
        arg.quantita(
            f'Quante volte è più acida una soluzione con pH {numero_it(a)} rispetto a una con pH {numero_it(c)}?',
            volte, '',
            [c - a, volte * 10, volte / 10, volte * 2],
            f'La concentrazione di H⁺ varia di 10 per ogni unità di pH: il rapporto è 10^({numero_it(c)} − {numero_it(a)}) = {numero_it(volte)}.',
            ['Ogni unità di pH corrisponde a un fattore 10 nella concentrazione di H⁺.', f'ΔpH = {numero_it(c - a)}.', f'Il rapporto è 10^{numero_it(c - a)} = {numero_it(volte)}.'],
            forma(i),
        )

    # 11. pH da massa di acido in soluzione
    for i, (massa, volume) in enumerate(b.campione([(3.65, 1), (3.65, 10), (0.365, 1), (36.5, 1), (7.3, 1),
                                                     (1.825, 1), (0.73, 1), (0.0365, 1), (14.6, 2), (7.3, 2)], 10)):
        concentrazione = (massa / 36.5) / volume
        ph = round(-math.log10(concentrazione), 1)
        arg.quantita(
            f'Si sciolgono {numero_it(massa)} g di HCl (massa molare 36,5 g/mol) in acqua fino a {numero_it(volume)} L di soluzione. Qual è il pH?',
            ph, '',
            [14 - ph, round(ph + 1, 1), round(ph + 2, 1), round(concentrazione, 4)],
            f'Le moli sono {numero_it(massa)} : 36,5 = {numero_it(round(massa / 36.5, 3))} mol, la concentrazione è {numero_it(round(concentrazione, 4))} mol/L e pH = −log {numero_it(round(concentrazione, 4))} = {numero_it(ph)}.',
            ['Si convertono i grammi in moli.', f'n = {numero_it(massa)} : 36,5 = {numero_it(round(massa / 36.5, 3))} mol in {numero_it(volume)} L.', f'[H⁺] = {numero_it(round(concentrazione, 4))} mol/L e pH = {numero_it(ph)}.'],
            forma(i),
        )

    # 12. concettuali
    concetti = [
        ('Una soluzione con pH 3 è:',
         'Acida',
         ['Neutra', 'Basica', 'Impossibile: il pH va da 1 a 7'],
         'Con pH minore di 7 la soluzione è acida; a 25 °C il neutro è pH 7.'),
        ('Che cosa si forma in una reazione di neutralizzazione fra un acido e una base?',
         'Un sale e acqua',
         ['Un acido e una base', 'Ossigeno e idrogeno', 'Solo acqua'],
         'Acido + base → sale + acqua: per esempio HCl + NaOH → NaCl + H₂O.'),
        ('Secondo la teoria di Brønsted e Lowry un acido è:',
         'Una specie che cede protoni H⁺',
         ['Una specie che accetta protoni', 'Una sostanza che contiene ossigeno', 'Una specie che cede elettroni'],
         'La base è la specie che accetta il protone: insieme formano una coppia coniugata.'),
        ('Un acido forte in acqua:',
         'Si dissocia completamente',
         ['Si dissocia solo in parte', 'Non si dissocia', 'Diventa una base'],
         'HCl, HNO₃ e H₂SO₄ sono forti: in soluzione resta solo lo ione H⁺ (H₃O⁺) e l\'anione.'),
        ('Un acido debole rispetto a uno forte, a parità di concentrazione, ha:',
         'pH più alto',
         ['pH più basso', 'Lo stesso pH', 'pH sempre 7'],
         'Si dissocia poco, quindi libera meno H⁺ e la soluzione è meno acida.'),
        ('Il prodotto ionico dell\'acqua a 25 °C vale:',
         '1,0×10⁻¹⁴',
         ['1,0×10⁻⁷', '1,0×10⁻¹', '14'],
         'Kw = [H⁺][OH⁻] = 1,0×10⁻¹⁴: da qui pH + pOH = 14.'),
        ('In una soluzione basica:',
         '[OH⁻] è maggiore di [H⁺]',
         ['[H⁺] è maggiore di [OH⁻]', 'Le due concentrazioni sono uguali', 'Non ci sono ioni'],
         'Con pH maggiore di 7 gli ioni OH⁻ superano gli H⁺.'),
        ('Il pH di una soluzione neutra a 25 °C è:',
         '7',
         ['0', '14', '1'],
         'In acqua pura [H⁺] = [OH⁻] = 1,0×10⁻⁷ mol/L, quindi pH 7.'),
        ('Che cosa indica un pH molto basso?',
         'Una concentrazione alta di ioni H⁺',
         ['Una concentrazione bassa di H⁺', 'Una soluzione basica', 'Una soluzione neutra'],
         'pH = −log[H⁺]: più H⁺ ci sono, più il pH è basso.'),
        ('Un anfotero è una specie che:',
         'Si comporta sia da acido sia da base',
         ['È sempre acida', 'È sempre basica', 'Non reagisce con l\'acqua'],
         'L\'acqua stessa è anfotera: può cedere o accettare un protone.'),
        ('La scala del pH a temperatura ambiente va in genere da:',
         '0 a 14',
         ['1 a 7', '0 a 7', '1 a 10'],
         'Valori sotto 7 sono acidi, sopra 7 basici.'),
        ('Che cosa succede al pH aggiungendo una base a una soluzione acida?',
         'Aumenta',
         ['Diminuisce', 'Resta uguale', 'Diventa negativo'],
         'Gli OH⁻ della base neutralizzano gli H⁺: la soluzione diventa meno acida.'),
        ('Un acido poliprotico come H₂SO₄ può cedere:',
         'Due protoni',
         ['Un solo protone', 'Tre protoni', 'Nessun protone'],
         'H₂SO₄ è diprotico: in acqua cede due H⁺ (il secondo con più difficoltà).'),
        ('La forza di un acido si misura:',
         'Dalla sua costante di dissociazione Ka',
         ['Dalla sua concentrazione', 'Dal suo colore', 'Dalla sua massa molare'],
         'Più grande è Ka (o più piccolo il pKa), più l\'acido è forte.'),
        ('Un sale formato da acido forte e base forte in acqua dà:',
         'Una soluzione neutra',
         ['Una soluzione acida', 'Una soluzione basica', 'Una soluzione colorata'],
         'Né il catione né l\'anione idrolizzano: per esempio NaCl dà pH 7.'),
        ('Un sale di acido debole e base forte, come CH₃COONa, in acqua dà:',
         'Una soluzione basica',
         ['Una soluzione acida', 'Una soluzione neutra', 'Una soluzione sempre acida'],
         'L\'anione acetato idrolizza e libera OH⁻, quindi il pH sale sopra 7.'),
        ('Il pH di una soluzione di HCl 0,01 M è:',
         '2',
         ['1', '12', '7'],
         'Acido forte: [H⁺] = 0,01 = 10⁻², quindi pH 2.'),
        ('Per misurare il pH in laboratorio si può usare:',
         'Un pH-metro o un indicatore universale',
         ['Una bilancia', 'Un termometro', 'Un densimetro'],
         'Il pH-metro misura il potenziale, l\'indicatore universale cambia colore.'),
        ('Acido e base coniugata di una coppia differiscono per:',
         'Un protone',
         ['Un elettrone', 'Un neutrone', 'Un atomo di ossigeno'],
         'NH₄⁺/NH₃ e CH₃COOH/CH₃COO⁻ sono coppie coniugate.'),
        ('Il pOH di una soluzione con pH 10 è:',
         '4',
         ['10', '24', '14'],
         'pH + pOH = 14, quindi pOH = 14 − 10 = 4.'),
    ]
    for domanda, giusta, sbagliate, spiegazione in concetti:
        arg.scelta(
            domanda,
            [giusta] + sbagliate,
            giusta,
            spiegazione,
            ['Ricorda pH + pOH = 14 a 25 °C.', 'Acido forte: dissociazione completa; debole: parziale.', 'Un sale può rendere la soluzione acida o basica per idrolisi.'],
        )

    # 13. indicatori
    indicatori = [
        ('L\'indicatore universale in una soluzione basica diventa:',
         'Blu-violetto',
         ['Rosso', 'Giallo-verde', 'Incolore'],
         'È rosso in ambiente acido, giallo-verde intorno a pH 7 e blu-violetto in ambiente basico.'),
        ('La fenolftaleina in una soluzione basica è:',
         'Rosa-fucsia',
         ['Incolore', 'Gialla', 'Blu'],
         'Vira fra pH 8,2 e 10: resta incolore in ambiente acido.'),
        ('La fenolftaleina in una soluzione acida è:',
         'Incolore',
         ['Rosa', 'Rossa', 'Blu'],
         'Sotto pH 8,2 la fenolftaleina non è colorata.'),
        ('Il tornasole in una soluzione acida diventa:',
         'Rosso',
         ['Blu', 'Incolore', 'Giallo'],
         'Il tornasole è il più semplice indicatore: rosso in acido, blu in base.'),
        ('Il tornasole in una soluzione basica diventa:',
         'Blu',
         ['Rosso', 'Incolore', 'Bianco'],
         'Il viraggio del tornasole è fra pH 5 e 8.'),
        ('Il metilarancio in ambiente acido è:',
         'Rosso',
         ['Giallo', 'Verde', 'Blu'],
         'Vira dal rosso al giallo fra pH 3,1 e 4,4.'),
        ('Un indicatore è utile per:',
         'Stimare il pH dal colore della soluzione',
         ['Misurare la massa del soluto', 'Calcolare la molarità esatta', 'Separare i miscugli'],
         'Ogni indicatore cambia colore in un intervallo di pH caratteristico.'),
        ('Per una titolazione acido forte–base forte si usa spesso:',
         'Fenolftaleina o blu di bromotimolo',
         ['Solo acqua', 'Un catalizzatore', 'Un solvente apolare'],
         'L\'indicatore deve virare vicino al punto equivalente, cioè a pH 7.'),
    ]
    for domanda, giusta, sbagliate, spiegazione in indicatori:
        arg.scelta(
            domanda,
            [giusta] + sbagliate,
            giusta,
            spiegazione,
            ['Ogni indicatore ha un intervallo di viraggio.', 'Fenolftaleina: incolore in acido, rosa in base.', 'Il tornasole è rosso in acido e blu in base.'],
        )

    # 14. idrolisi dei sali
    sali = [
        ('Una soluzione di NaCl in acqua ha pH:', '7', ['1', '13', '3'], 'NaCl deriva da acido forte e base forte: nessuno ione idrolizza.'),
        ('Una soluzione di NH₄Cl in acqua è:', 'Acida', ['Basica', 'Neutra', 'Sempre basica'], 'Il catione NH₄⁺ cede un protone all\'acqua e libera H⁺.'),
        ('Una soluzione di CH₃COONa in acqua è:', 'Basica', ['Acida', 'Neutra', 'Fortemente acida'], 'L\'anione acetato idrolizza e produce OH⁻.'),
        ('Una soluzione di KNO₃ in acqua è:', 'Neutra', ['Acida', 'Basica', 'Colorata'], 'Deriva da acido forte e base forte: gli ioni non idrolizzano.'),
        ('Una soluzione di Na₂CO₃ in acqua è:', 'Basica', ['Acida', 'Neutra', 'Non conduce'], 'Il carbonato è la base coniugata di un acido debole e idrolizza.'),
        ('Una soluzione di NH₄NO₃ in acqua è:', 'Acida', ['Basica', 'Neutra', 'Sempre basica'], 'Il catione ammonio idrolizza liberando H⁺.'),
        ('In una soluzione di un sale che idrolizza, il pH dipende da:', 'Dalla forza relativa dell\'acido e della base da cui deriva', ['Solo dalla massa del sale', 'Solo dal volume', 'Dalla forma del recipiente'], 'Se l\'acido è più debole della base, la soluzione risulta basica e viceversa.'),
        ('Una soluzione di KCl in acqua:', 'Non cambia il pH', ['È fortemente acida', 'È fortemente basica', 'Decolora il tornasole'], 'KCl viene da HCl e KOH, entrambi forti: la soluzione resta neutra.'),
    ]
    for domanda, giusta, sbagliate, spiegazione in sali:
        arg.scelta(
            domanda,
            [giusta] + sbagliate,
            giusta,
            spiegazione,
            ['Guarda da quale acido e da quale base deriva il sale.', 'Un catione di base debole rende la soluzione acida.', 'Un anione di acido debole rende la soluzione basica.'],
        )

    return arg
