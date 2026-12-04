"""Ritocchi finali alle banche di fisica."""

from comune import numero_it


def q(arg, i, domanda, valore, unita, distrattori, spiegazione, passaggi):
    arg.quantita(
        domanda, valore, unita, distrattori, spiegazione, passaggi,
        'completamento' if i % 3 == 0 else 'scelta',
    )


def aggiungi(b):
    # media di misure
    arg = b.argomento_esistente('misure')
    for i, (a, c, d) in enumerate([(10.2, 10.4, 10.0), (5.1, 5.3, 5.2), (20.5, 20.7, 20.6), (3.2, 3.4, 3.0),
                                    (15.1, 15.3, 15.5), (8.8, 9.0, 8.6), (12.4, 12.2, 12.6), (7.5, 7.7, 7.3),
                                    (25.2, 25.4, 25.0), (4.6, 4.8, 4.4), (18.3, 18.5, 18.1), (30.4, 30.6, 30.2),
                                    (2.2, 2.4, 2.6), (50.1, 50.3, 50.5), (6.0, 6.2, 5.8)]):
        q(arg, i, f'Tre misure di lunghezza danno {numero_it(a)} cm, {numero_it(c)} cm e {numero_it(d)} cm. Qual è la media?',
          round((a + c + d) / 3, 2), 'cm', [round(a + c + d, 2), round((a + c + d) / 2, 2), round((a + c) / 2, 2)],
          f'La media è la somma divisa per il numero di misure: ({numero_it(a)} + {numero_it(c)} + {numero_it(d)}) : 3 = {numero_it(round((a + c + d) / 3, 2))} cm.',
          ['Si sommano le misure.', 'Si divide per il numero delle misure.', f'La media è {numero_it(round((a + c + d) / 3, 2))} cm.'])

    for i, v in enumerate([1, 2, 3, 5, 8, 10, 12, 15, 20, 25, 30, 36, 50, 72, 90]):
        q(arg, i, f'Un corpo si muove a {numero_it(v)} m/s. Quanto vale la velocità in km/h?',
          round(v * 3.6, 2), 'km/h', [round(v / 3.6, 2), v * 10, v * 60, round(v * 3.6 / 2, 2)],
          f'Per passare da m/s a km/h si moltiplica per 3,6: {numero_it(v)} · 3,6 = {numero_it(round(v * 3.6, 2))} km/h.',
          ['1 m/s vale 3,6 km/h.', f'{numero_it(v)} · 3,6.', f'Sono {numero_it(round(v * 3.6, 2))} km/h.'])

    # primo principio
    arg = b.argomento_esistente('termodinamica')
    for i, (calore, lavoro) in enumerate([(500, 200), (300, 100), (800, 350), (150, 50), (1000, 400),
                                           (600, 250), (250, 80), (1200, 700), (450, 150), (900, 300),
                                           (700, 500), (350, 120)]):
        q(arg, i, f'Un gas assorbe {numero_it(calore)} J di calore e compie {numero_it(lavoro)} J di lavoro. Quanto vale la variazione di energia interna?',
          calore - lavoro, 'J', [calore + lavoro, lavoro - calore, round(calore / lavoro, 2), calore],
          f'Per il primo principio ΔU = Q − L = {numero_it(calore)} − {numero_it(lavoro)} = {numero_it(calore - lavoro)} J.',
          ['ΔU = Q − L.', f'{numero_it(calore)} − {numero_it(lavoro)}.', f'La variazione è {numero_it(calore - lavoro)} J.'])

    for i, (massa, calore, dt) in enumerate([(2, 4186, 10), (1, 4186, 20), (0.5, 4186, 40), (5, 4186, 2),
                                              (3, 4186, 5), (10, 4186, 1), (4, 4186, 15), (2.5, 4186, 4),
                                              (6, 4186, 2), (1.5, 4186, 8)]):
        energia = round(massa * calore * dt, 2)
        q(arg, i, f'Per scaldare {numero_it(massa)} kg di acqua di {numero_it(dt)} °C servono quanti joule? (c = 4186 J/(kg·°C))',
          energia, 'J', [round(massa * dt, 2), round(calore * dt, 2), round(energia / 2, 2)],
          f'Q = m c ΔT = {numero_it(massa)} · 4186 · {numero_it(dt)} = {numero_it(energia)} J.',
          ['Q = m c ΔT.', f'{numero_it(massa)} · 4186 · {numero_it(dt)}.', f'Servono {numero_it(energia)} J.'])

    for i, kelvin in enumerate([273.15, 300, 373.15, 250, 310, 200, 350, 450, 100, 500]):
        q(arg, i, f'A quanti gradi Celsius corrispondono {numero_it(kelvin)} K?',
          round(kelvin - 273.15, 2), '°C', [round(kelvin + 273.15, 2), round(273.15 - kelvin, 2), kelvin],
          f'Si toglie 273,15: {numero_it(kelvin)} − 273,15 = {numero_it(round(kelvin - 273.15, 2))} °C.',
          ['t(°C) = T(K) − 273,15.', f'{numero_it(kelvin)} − 273,15.', f'Sono {numero_it(round(kelvin - 273.15, 2))} °C.'])

    # ottica
    arg = b.argomento_esistente('ottica')
    for i, (p, qv) in enumerate([(20, 20), (30, 15), (10, 10), (40, 20), (15, 30), (25, 25), (12, 24),
                                  (50, 50), (18, 36), (60, 30), (8, 8), (45, 45)]):
        focale = round(p * qv / (p + qv), 2)
        q(arg, i, f'Un oggetto a {numero_it(p)} cm da una lente forma un’immagine a {numero_it(qv)} cm. Qual è la distanza focale?',
          focale, 'cm', [round(p + qv, 2), round(p * qv, 2), round(abs(p - qv), 2) if p != qv else round(p / 4, 2)],
          f'1/f = 1/p + 1/q dà f = pq/(p + q) = {numero_it(p)} · {numero_it(qv)}/{numero_it(p + qv)} = {numero_it(focale)} cm.',
          ['Si usa 1/f = 1/p + 1/q.', f'f = {numero_it(p)} · {numero_it(qv)} / {numero_it(p + qv)}.', f'La focale è {numero_it(focale)} cm.'])

    for i, (v, c) in enumerate([(2e8, 3e8), (1.5e8, 3e8), (1e8, 3e8), (2.25e8, 3e8), (1.24e8, 3e8),
                                 (1.8e8, 3e8), (1.2e8, 3e8)]):
        q(arg, i, f'In un mezzo la luce viaggia a {numero_it(v)} m/s. Quanto vale l’indice di rifrazione? (c = 3 · 10⁸ m/s)',
          round(c / v, 2), '', [round(v / c, 3), round(c / v * 2, 2), round(v / 1000, 2)],
          f'L’indice è il rapporto fra la velocità nel vuoto e quella nel mezzo: n = c/v = {numero_it(round(c / v, 2))}.',
          ['n = c / v.', f'3 · 10⁸ : {numero_it(v)}.', f'L’indice è {numero_it(round(c / v, 2))}.'])
