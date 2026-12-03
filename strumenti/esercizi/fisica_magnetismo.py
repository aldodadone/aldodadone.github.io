"""Magnetismo: 200 esercizi (13 a scelta + 7 a completamento per generatore)."""

from comune import numero_it


def aggiungi(b):
    rng = b.rng
    arg = b.argomento(
        'magnetismo',
        'Magnetismo',
        'Triennio',
        'Campo magnetico, forza su un filo, flusso, induzione, trasformatore.',
    )

    def forma(i):
        return 'scelta' if i < 13 else 'completamento'

    # 1. F = B I L
    for i, (b_field, corrente, lunghezza) in enumerate(b.campione([(bb, c, l) for bb in (0.1, 0.2, 0.4, 0.5, 0.8, 1.0) for c in (1, 2, 3, 4, 5) for l in (0.2, 0.4, 0.5, 1.0)], 20)):
        f = round(b_field * corrente * lunghezza, 2)
        arg.quantita(
            f"Un filo lungo {numero_it(lunghezza)} m, perpendicolare a un campo di {numero_it(b_field)} T, è percorso da {numero_it(corrente)} A. Quanto vale la forza su di esso?",
            f, 'N',
            [round(b_field * corrente / lunghezza, 2), round(f * 2, 2), round(f / 2, 2), round(b_field + corrente + lunghezza, 2)],
            f"F = B I L = {numero_it(b_field)} · {numero_it(corrente)} · {numero_it(lunghezza)} = {numero_it(f)} N.",
            ['Con il filo perpendicolare al campo, F = B · I · L.', f'F = {numero_it(b_field)} · {numero_it(corrente)} · {numero_it(lunghezza)}.', f'F = {numero_it(f)} N.'],
            forma(i),
        )

    # 2. I = F / (B L)
    for i, (b_field, lunghezza) in enumerate(b.campione([(bb, l) for bb in (0.2, 0.5, 1.0, 0.4) for l in (0.5, 1.0, 2.0)], 20)):
        corrente_giusta = 2
        f = round(b_field * corrente_giusta * lunghezza, 2)
        arg.quantita(
            f"Un filo lungo {numero_it(lunghezza)} m subisce una forza di {numero_it(f)} N in un campo di {numero_it(b_field)} T. Quanta corrente lo attraversa?",
            corrente_giusta, 'A',
            [round(f / b_field, 2), round(f * b_field, 2), round(corrente_giusta * 2, 1), round(corrente_giusta / 2, 2)],
            f"Da F = B I L ricavo I = F / (B L) = {numero_it(f)} : ({numero_it(b_field)} · {numero_it(lunghezza)}) = {numero_it(corrente_giusta)} A.",
            ['F = B · I · L.', 'Ricavo I = F / (B · L).', f'I = {numero_it(f)} : {numero_it(round(b_field * lunghezza, 2))} = {numero_it(corrente_giusta)} A.'],
            forma(i),
        )

    # 3. legge di Faraday
    for i, (delta, t) in enumerate(b.campione([(d, t) for d in (0.2, 0.4, 0.6, 1.0, 2.0, 4.0) for t in (0.1, 0.2, 0.5, 1.0, 2.0)], 20)):
        fem = round(delta / t, 2)
        arg.quantita(
            f"In una spira il flusso magnetico cambia di {numero_it(delta)} Wb in {numero_it(t)} s. Quanto vale la forza elettromotrice indotta?",
            fem, 'V',
            [round(delta * t, 2), round(fem * 2, 2), round(delta + t, 2), round(t / delta, 2)],
            f"Legge di Faraday: f.e.m. = ΔΦ / Δt = {numero_it(delta)} : {numero_it(t)} = {numero_it(fem)} V.",
            ['La f.e.m. indotta è la variazione di flusso diviso il tempo.', f'ΔΦ/Δt = {numero_it(delta)} : {numero_it(t)}.', f'f.e.m. = {numero_it(fem)} V.'],
            forma(i),
        )

    # 4. trasformatore
    for i, (v1, n1, n2) in enumerate(b.campione([(v1, n1, n2) for v1 in (120, 220, 240) for n1 in (1000, 1100, 1200) for n2 in (100, 50, 200, 25)], 20)):
        v2 = round(v1 * n2 / n1, 1)
        arg.quantita(
            f"Un trasformatore ha {numero_it(n1)} spire nel primario a {numero_it(v1)} V e {numero_it(n2)} spire nel secondario. Quanto vale la tensione in uscita?",
            v2, 'V',
            [round(v1 * n1 / n2, 1), round(v1 + n2, 1), round(v2 * 2, 1), round(v2 / 2, 1)],
            f"V₂ = V₁ · N₂ / N₁ = {numero_it(v1)} · {numero_it(n2)} / {numero_it(n1)} = {numero_it(v2)} V.",
            ['Nel trasformatore ideale le tensioni stanno come le spire.', f'V₂ = {numero_it(v1)} · {numero_it(n2)} / {numero_it(n1)}.', f'V₂ = {numero_it(v2)} V.'],
            forma(i),
        )

    # 5. flusso
    for i, (campo, area) in enumerate(b.campione([(bb, a) for bb in (0.2, 0.4, 0.5, 1.0, 1.5) for a in (0.1, 0.2, 0.4, 0.5, 1.0)], 20)):
        flusso = round(campo * area, 2)
        arg.quantita(
            f"Una spira di area {numero_it(area)} m² è perpendicolare a un campo magnetico di {numero_it(campo)} T. Quanto vale il flusso che la attraversa?",
            flusso, 'Wb',
            [round(campo / area, 2), round(flusso * 2, 2), round(flusso / 2, 2), round(campo + area, 2)],
            f"Con la spira perpendicolare al campo Φ = B · A = {numero_it(campo)} · {numero_it(area)} = {numero_it(flusso)} Wb.",
            ['Il flusso è Φ = B · A · cos θ, con θ l\'angolo fra campo e normale alla superficie.', 'Qui θ = 0 e cos θ = 1.', f'Φ = {numero_it(campo)} · {numero_it(area)} = {numero_it(flusso)} Wb.'],
            forma(i),
        )

    # 6. campo di un filo rettilineo
    for i, (corrente, raggio) in enumerate(b.campione([(c, r) for c in (10, 20, 30, 40, 50) for r in (0.05, 0.1, 0.2, 0.25)], 20)):
        campo_t = round(2e-7 * corrente / raggio, 8)
        campo = round(campo_t * 1e6, 2)
        arg.quantita(
            f"Quanto vale il campo magnetico a {numero_it(raggio)} m da un filo rettilineo percorso da {numero_it(corrente)} A? Rispondi in μT.",
            campo, 'μT',
            [round(campo * 2, 2), round(campo / 2, 2), round(campo * raggio, 2), round(2e-7 * corrente * raggio * 1e6, 4)],
            f"B = μ₀ I / (2π r) = 2×10⁻⁷ · {numero_it(corrente)} / {numero_it(raggio)} = {numero_it(campo)}×10⁻⁶ T = {numero_it(campo)} μT.",
            ['μ₀ / (2π) = 2×10⁻⁷ N/A².', f'B = 2×10⁻⁷ · {numero_it(corrente)} : {numero_it(raggio)}.', f'B ≈ {numero_it(campo)} μT.'],
            forma(i),
        )

    # 7. concettuali numeriche semplici: campo di un magnete
    for i, distanza in enumerate(b.campione([0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.8, 1.0], 20)):
        arg.quantita(
            f"Un magnete a barra produce un campo di 40 μT a 0,10 m. Quanto vale il campo a {numero_it(distanza)} m, con la stessa approssimazione?",
            round(40 * 0.01 / (distanza * distanza), 2), 'μT',
            [round(40 * distanza, 2), round(40 / distanza, 2), round(40 * 0.1 / distanza, 2), round(40, 2)],
            f"Lontano da un dipolo il campo va come 1/r²: a {numero_it(distanza)} m vale 40 · (0,10 : {numero_it(distanza)})² ≈ {numero_it(round(40 * 0.01 / (distanza * distanza), 2))} μT.",
            ['Il campo di un dipolo diminuisce con il quadrato della distanza.', f'B = 40 · (0,10 / {numero_it(distanza)})².', f'B ≈ {numero_it(round(40 * 0.01 / (distanza * distanza), 2))} μT.'],
            forma(i),
        )

    # 8-11. scelte concettuali
    casi = [
        ('Come sono le linee del campo magnetico attorno a un filo rettilineo percorso da corrente?',
         'Circonferenze concentriche al filo, sempre più rade allontanandosi',
         ['Rette parallele al filo', 'Rette che partono dal filo come raggi', 'Non esiste campo attorno al filo'],
         'Il campo forma circonferenze attorno al filo; l\'intensità cala con la distanza secondo B = μ₀ I / (2π r).'),
        ('Spezzi un magnete a barra in due. Che cosa ottieni?',
         'Due magneti, ciascuno con un polo nord e un polo sud',
         ['Un pezzo con solo il nord e uno con solo il sud', 'Due pezzi smagnetizzati', 'Un magnete e un pezzo di ferro'],
         'Non esistono poli magnetici isolati: ogni frammento acquista un nord e un sud.'),
        ('In quale caso in una spira si genera una corrente indotta?',
         'Quando il flusso magnetico che la attraversa cambia nel tempo',
         ['Quando la spira è ferma in un campo costante', 'Quando la spira è di materiale isolante', 'Quando non c\'è campo magnetico'],
         'Serve una variazione di flusso: muovendo la spira, ruotandola o variando il campo.'),
        ('Qual è l\'unità di misura del campo magnetico nel SI?',
         'Tesla (T)',
         ['Weber (Wb)', 'Henry (H)', 'Coulomb (C)'],
         'Il campo si misura in tesla; il weber misura il flusso magnetico.'),
        ('Quale di questi materiali viene attirato con forza da un magnete?',
         'Il ferro',
         ['Il rame', 'L\'alluminio', 'La plastica'],
         'Il ferro è ferromagnetico: i suoi domini si allineano nel campo esterno.'),
        ('Perché l\'ago di una bussola si orienta verso nord?',
         'Perché si allinea con il campo magnetico terrestre',
         ['Perché è attirato dal Polo Nord come da una calamita di ferro', 'Perché ruota con la rotazione terrestre', 'Perché il nord è più freddo'],
         'La Terra si comporta come un grande magnete: l\'ago libero di ruotare si dispone lungo le sue linee di campo.'),
        ('Se raddoppi la corrente in un filo, il campo magnetico a una certa distanza:',
         'Raddoppia',
         ['Dimezza', 'Resta uguale', 'Diventa un quarto'],
         'B è proporzionale alla corrente: B = μ₀ I / (2π r).'),
        ('Se raddoppi la distanza da un filo percorso da corrente, il campo magnetico:',
         'Dimezza',
         ['Raddoppia', 'Resta uguale', 'Diventa un quarto'],
         'Il campo di un filo va come 1/r: raddoppiando r, B si dimezza.'),
        ('Una calamita spezzata in quattro pezzi dà:',
         'Quattro magneti completi, ciascuno con due poli',
         ['Quattro poli nord separati', 'Un solo magnete e tre pezzi di ferro', 'Quattro pezzi non magnetici'],
         'I poli magnetici si presentano sempre in coppia, anche nei frammenti.'),
        ('Il funzionamento del trasformatore si basa:',
         'Sull\'induzione elettromagnetica fra due avvolgimenti',
         ['Sull\'attrito fra i fili', 'Sul riscaldamento dei fili', 'Sulla legge di Coulomb fra le spire'],
         'La corrente alternata nel primario genera un flusso variabile che induce una f.e.m. nel secondario.'),
    ]
    for domanda, giusta, sbagliate, spiegazione in casi:
        arg.scelta(
            domanda,
            [giusta] + sbagliate,
            giusta,
            spiegazione,
            ['Rileggi le regole del campo magnetico e dell\'induzione.', 'Controlla come cambia il campo con la distanza e con la corrente.', 'Il campo magnetico non ha poli isolati.'],
        )

    return arg
