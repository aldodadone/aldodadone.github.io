"""Ritocchi finali alle banche di chimica: termochimica, organica, redox."""

from comune import numero_it


def q(arg, i, domanda, valore, unita, distrattori, spiegazione, passaggi):
    arg.quantita(
        domanda, valore, unita, distrattori, spiegazione, passaggi,
        'completamento' if i % 3 == 0 else 'scelta',
    )


def aggiungi(b):
    # energia per grammo
    arg = b.argomento_esistente('termochimica')
    for i, (kj, grammi) in enumerate([(890, 16), (1560, 120), (393, 12), (572, 4), (2800, 100), (1800, 60),
                                       (440, 20), (660, 30), (2900, 58), (1200, 48), (750, 25), (980, 35)]):
        q(arg, i, f'Una reazione libera {numero_it(kj)} kJ per {numero_it(grammi)} g di sostanza. Quanta energia per grammo?',
          round(kj / grammi, 2), 'kJ/g', [round(grammi / kj, 4), round(kj * grammi, 2), round(kj / grammi / 2, 2)],
          f'Si divide l’energia per la massa: {numero_it(kj)} : {numero_it(grammi)} = {numero_it(round(kj / grammi, 2))} kJ/g.',
          ['L’energia specifica è per unità di massa.', f'{numero_it(kj)} : {numero_it(grammi)}.', f'Vale {numero_it(round(kj / grammi, 2))} kJ/g.'])

    for i, (per_mole, moli) in enumerate([(890, 2), (1560, 3), (393, 4), (572, 1.5), (2800, 0.5), (1800, 2.5),
                                          (440, 5), (660, 3), (2900, 1), (1200, 4), (750, 6), (980, 2)]):
        q(arg, i, f'Una reazione libera {numero_it(per_mole)} kJ per mole. Quanta energia libera con {numero_it(moli)} mol?',
          round(per_mole * moli, 2), 'kJ', [round(per_mole / moli, 2), per_mole, round(per_mole * moli / 2, 2)],
          f'Si moltiplica l’energia molare per le moli: {numero_it(per_mole)} · {numero_it(moli)} = {numero_it(round(per_mole * moli, 2))} kJ.',
          ['L’energia molare si riferisce a una mole.', f'{numero_it(per_mole)} · {numero_it(moli)}.', f'Si liberano {numero_it(round(per_mole * moli, 2))} kJ.'])

    # grammi di CO2 e moli di acqua dalla combustione
    arg = b.argomento_esistente('organica')
    for i, (carboni, moli) in enumerate([(1, 1), (2, 2), (3, 1), (4, 0.5), (6, 1), (8, 0.25), (2, 3),
                                         (3, 2), (5, 1), (1, 4), (4, 2), (6, 0.5), (7, 1)]):
        q(arg, i, f'Quante moli di CO₂ si formano bruciando {numero_it(moli)} mol di un idrocarburo con {numero_it(carboni)} atomi di carbonio?',
          carboni * moli, 'mol', [moli, carboni, round(carboni * moli / 2, 2), carboni * moli * 2],
          f'Ogni atomo di carbonio dà una molecola di CO₂: {numero_it(carboni)} · {numero_it(moli)} = {numero_it(round(carboni * moli, 2))} mol.',
          ['Tutto il carbonio finisce nella CO₂.', f'{numero_it(carboni)} · {numero_it(moli)}.', f'Si formano {numero_it(round(carboni * moli, 2))} mol di CO₂.'])

    for i, (idrogeni, moli) in enumerate([(4, 1), (6, 2), (8, 1), (10, 0.5), (12, 1), (18, 0.25), (6, 3),
                                          (8, 2), (12, 0.5), (4, 2)]):
        q(arg, i, f'Quante moli di acqua si formano bruciando {numero_it(moli)} mol di un idrocarburo con {numero_it(idrogeni)} atomi di idrogeno?',
          round(idrogeni / 2 * moli, 2), 'mol', [round(idrogeni * moli, 2), moli, round(idrogeni * moli / 2, 2)],
          f'Ogni due atomi di idrogeno danno una molecola d’acqua: ({numero_it(idrogeni)} : 2) · {numero_it(moli)} = {numero_it(round(idrogeni / 2 * moli, 2))} mol.',
          ['Due atomi di idrogeno per molecola d’acqua.', f'{numero_it(round(idrogeni / 2, 2))} mol di H₂O per mole di idrocarburo.', f'Si formano {numero_it(round(idrogeni / 2 * moli, 2))} mol.'])

    # carica e tempo in elettrolisi
    arg = b.argomento_esistente('redox')
    for i, (corrente, secondi) in enumerate([(2, 100), (5, 60), (1, 500), (3, 200), (10, 30), (4, 250),
                                             (0.5, 1000), (6, 120), (8, 50), (2.5, 400), (15, 20), (1.5, 600)]):
        q(arg, i, f'Una corrente di {numero_it(corrente)} A passa per {numero_it(secondi)} s. Quanta carica attraversa il circuito?',
          round(corrente * secondi, 2), 'C', [round(corrente / secondi, 4), corrente + secondi, round(corrente * secondi / 2, 2)],
          f'La carica è corrente per tempo: {numero_it(corrente)} · {numero_it(secondi)} = {numero_it(round(corrente * secondi, 2))} C.',
          ['Q = I · t.', f'{numero_it(corrente)} · {numero_it(secondi)}.', f'La carica è {numero_it(round(corrente * secondi, 2))} C.'])

    for i, (carica, corrente) in enumerate([(96500, 1), (96500, 2), (193000, 5), (48250, 0.5), (9650, 1),
                                            (289500, 3), (96500, 10), (19300, 2), (9650, 0.5), (482500, 5)]):
        q(arg, i, f'Quanto tempo serve a una corrente di {numero_it(corrente)} A per trasportare {numero_it(carica)} C?',
          round(carica / corrente, 2), 's', [round(corrente / carica, 6), round(carica * corrente, 2), round(carica / corrente / 2, 2)],
          f'Il tempo è carica divisa corrente: {numero_it(carica)} : {numero_it(corrente)} = {numero_it(round(carica / corrente, 2))} s.',
          ['Q = I t, quindi t = Q/I.', f'{numero_it(carica)} : {numero_it(corrente)}.', f'Servono {numero_it(round(carica / corrente, 2))} s.'])
