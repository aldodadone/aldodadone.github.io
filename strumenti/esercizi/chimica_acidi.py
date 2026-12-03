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

    # 1. pH da concentrazione di ioni H+
    for i, esponente in enumerate(b.campione(list(range(1, 15)), 14)):
        arg.quantita(
            f'Una soluzione ha [H⁺] = 1,0×10⁻{esponente} mol/L. Quanto vale il pH?',
            esponente, '',
            [14 - esponente, esponente * 2, esponente + 1, max(0, esponente - 1)],
            f'Il pH è l\'esponente cambiato di segno: pH = −log(1,0×10⁻{esponente}) = {esponente}.',
            ['pH = −log[H⁺].', f'[H⁺] = 10⁻{esponente} mol/L.', f'pH = {esponente}.'],
            forma(i),
        )
    for i, (mantissa, esponente) in enumerate(b.campione([(2.0, 5), (5.0, 4), (4.0, 3), (2.5, 6), (8.0, 3), (3.0, 2)], 6)):
        ph = round(-math.log10(mantissa * 10 ** -esponente), 1)
        arg.quantita(
            f'Una soluzione ha [H⁺] = {numero_it(mantissa)}×10⁻{esponente} mol/L. Quanto vale il pH?',
            ph, '',
            [esponente, 14 - ph, round(ph + 1, 1), round(ph - 1, 1)],
            f'pH = −log({numero_it(mantissa)}×10⁻{esponente}) = {esponente} − log {numero_it(mantissa)} ≈ {numero_it(ph)}.',
            ['pH = −log[H⁺].', f'−log({numero_it(mantissa)}×10⁻{esponente}) = {esponente} − {numero_it(round(math.log10(mantissa), 2))}.', f'pH ≈ {numero_it(ph)}.'],
            forma(i),
        )

    # 2. pOH da concentrazione di ioni OH-
    for i, esponente in enumerate(b.campione(list(range(1, 13)), 12)):
        arg.quantita(
            f'Una soluzione ha [OH⁻] = 1,0×10⁻{esponente} mol/L. Quanto vale il pOH?',
            esponente, '',
            [14 - esponente, esponente * 2, esponente + 1, max(0, esponente - 1)],
            f'pOH = −log[OH⁻] = −log(1,0×10⁻{esponente}) = {esponente}.',
            ['pOH = −log[OH⁻].', f'[OH⁻] = 10⁻{esponente} mol/L.', f'pOH = {esponente}.'],
            forma(i),
        )

    # 3. pH da pOH
    for i, poh in enumerate(b.campione([1, 2, 3, 4, 5, 6, 8, 9, 10, 11, 12, 13], 12)):
        arg.quantita(
            f'Una soluzione ha pOH {numero_it(poh)} a 25 °C. Quanto vale il pH?',
            14 - poh, '',
            [poh, 14 + poh, 7 + poh, abs(14 - poh * 2)],
            f'A 25 °C pH + pOH = 14, quindi pH = 14 − {numero_it(poh)} = {numero_it(14 - poh)}.',
            ['pH + pOH = 14 a 25 °C.', f'pH = 14 − {numero_it(poh)}.', f'pH = {numero_it(14 - poh)}.'],
            forma(i),
        )

    # 4. pOH da pH
    for i, ph in enumerate(b.campione([1, 2, 3, 4, 5, 6, 8, 9, 10, 11, 12, 13], 12)):
        arg.quantita(
            f'Una soluzione ha pH {numero_it(ph)} a 25 °C. Quanto vale il pOH?',
            14 - ph, '',
            [ph, 14 + ph, abs(ph - 7), abs(14 - ph * 2)],
            f'A 25 °C pH + pOH = 14, quindi pOH = 14 − {numero_it(ph)} = {numero_it(14 - ph)}.',
            ['pH + pOH = 14 a 25 °C.', f'pOH = 14 − {numero_it(ph)}.', f'pOH = {numero_it(14 - ph)}.'],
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
        arg.quantita(
            f'Quanti mL di NaOH {numero_it(mb)} M servono per neutralizzare {numero_it(va)} mL di HCl {numero_it(ma)} M?',
            volume_base, 'mL',
            [round(volume_base * 2, 2), round(volume_base / 2, 2), round(va, 2), round(volume_base * 10, 2)],
            f'Le moli di acido sono {numero_it(round(ma * va / 1000, 4))} mol; servono altrettante moli di base, cioè {numero_it(volume_base)} mL di NaOH {numero_it(mb)} M.',
            ['Si uguagliano le moli di H⁺ e di OH⁻.', f'n(HCl) = {numero_it(ma)} mol/L · {numero_it(round(va / 1000, 3))} L = {numero_it(round(ma * va / 1000, 4))} mol.', f'V(base) = {numero_it(round(ma * va / 1000, 4))} : {numero_it(mb)} = {numero_it(round(volume_base / 1000, 4))} L = {numero_it(volume_base)} mL.'],
            forma(i),
        )

    # 9. pKa da Ka
    for i, esponente in enumerate(b.campione(list(range(3, 11)), 8)):
        arg.quantita(
            f'Un acido debole ha Ka = 1,0×10⁻{esponente}. Quanto vale il pKa?',
            esponente, '',
            [14 - esponente, esponente * 2, esponente + 1, max(0, esponente - 1)],
            f'pKa = −log Ka = −log(1,0×10⁻{esponente}) = {esponente}. Più alto è il pKa, più debole è l\'acido.',
            ['pKa = −log Ka.', f'Ka = 10⁻{esponente}.', f'pKa = {esponente}.'],
            forma(i),
        )
    for i, (mantissa, esponente) in enumerate(b.campione([(1.8, 5), (1.8, 4), (4.0, 4), (2.5, 3), (5.6, 10), (1.0, 7)], 6)):
        pka = round(esponente - math.log10(mantissa), 2)
        arg.quantita(
            f'Un acido debole ha Ka = {numero_it(mantissa)}×10⁻{esponente}. Quanto vale il pKa?',
            pka, '',
            [esponente, round(pka + 1, 2), round(pka - 1, 2), 14 - pka],
            f'pKa = −log({numero_it(mantissa)}×10⁻{esponente}) = {esponente} − {numero_it(round(math.log10(mantissa), 2))} = {numero_it(pka)}.',
            ['pKa = −log Ka.', f'−log({numero_it(mantissa)}×10⁻{esponente}) = {esponente} − {numero_it(round(math.log10(mantissa), 2))}.', f'pKa = {numero_it(pka)}.'],
            forma(i),
        )

    # 10. quante volte più acida
    for i, (a, c) in enumerate(b.campione([(p, p + d) for p in (1, 2, 3, 4, 5, 6) for d in (1, 2, 3, 4)], 12)):
        volte = 10 ** (c - a)
        arg.quantita(
            f'Quante volte è più acida una soluzione con pH {numero_it(a)} rispetto a una con pH {numero_it(c)}?',
            volte, 'volte',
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
