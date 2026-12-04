"""Termodinamica: 200 esercizi (13 a scelta + 7 a completamento per generatore)."""

from comune import numero_it


def aggiungi(b):
    rng = b.rng
    arg = b.argomento(
        'termodinamica',
        'Termodinamica',
        'Triennio',
        'Calore specifico, temperatura assoluta, calore latente, lavoro dei gas, macchine termiche.',
    )

    def forma(i):
        return 'scelta' if i < 13 else 'completamento'

    # 1. Q = m c ΔT (acqua)
    for i, (m, delta) in enumerate(b.campione([(m, d) for m in (0.5, 1, 1.5, 2, 2.5, 3, 4) for d in (5, 10, 15, 20, 25, 30, 40, 50)], 20)):
        q = round(m * 4186 * delta / 1000, 1)
        arg.quantita(
            f"Quanto calore serve per scaldare {numero_it(m)} kg di acqua di {numero_it(delta)} K? Rispondi in kJ.",
            q, 'kJ',
            [round(m * delta, 2), round(q * 10, 1), round(q / 2, 1), round(m * 4186 * delta / 1000 / 4.186, 1)],
            f"Q = m c ΔT = {numero_it(m)} · 4186 · {delta} = {numero_it(q * 1000, 0)} J ≈ {numero_it(q)} kJ.",
            ['Q = m · c · ΔT, con c = 4186 J/(kg·K) per l\'acqua.', f'Q = {numero_it(m)} · 4186 · {delta} J.', f'Q ≈ {numero_it(q)} kJ.'],
            forma(i),
        )

    # 2. ΔT dal calore
    for i, (m, q) in enumerate(b.campione([(m, q) for m in (0.5, 1, 2, 3) for q in (4200, 8400, 12600, 21000, 42000, 63000)], 20)):
        delta = round(q / (m * 4186), 2)
        arg.quantita(
            f"A {numero_it(m)} kg di acqua vengono forniti {numero_it(q)} J. Di quanto sale la temperatura?",
            delta, 'K',
            [round(q / m, 1), round(delta * 2, 2), round(m * 4186 / q, 3), round(q / (m * 1000), 2)],
            f"ΔT = Q / (m c) = {numero_it(q)} : ({numero_it(m)} · 4186) ≈ {numero_it(delta)} K.",
            ['Da Q = m c ΔT ricavo ΔT = Q / (m c).', f'ΔT = {numero_it(q)} : {numero_it(round(m * 4186, 0))}.', f'ΔT ≈ {numero_it(delta)} K.'],
            forma(i),
        )

    # 3. equilibrio termico fra un metallo e l'acqua
    for i, (m_met, t_met, m_acqua, t_acqua, c_met, nome) in enumerate(b.campione([
        (0.5, 90, 2, 20, 900, 'alluminio'), (0.3, 100, 1, 20, 450, 'ferro'),
        (0.2, 200, 1.5, 25, 390, 'rame'), (0.4, 95, 2, 18, 900, 'alluminio'),
        (0.5, 120, 1.5, 22, 130, 'piombo'), (0.25, 80, 1, 20, 840, 'vetro'),
        (0.6, 150, 2, 25, 450, 'ferro'), (0.15, 180, 0.8, 20, 390, 'rame'),
        (0.8, 90, 3, 20, 900, 'alluminio'), (0.35, 110, 1.2, 24, 130, 'piombo'),
        (0.45, 130, 1.8, 21, 840, 'vetro'), (0.2, 160, 1, 19, 450, 'ferro'),
        (0.3, 140, 1.5, 23, 390, 'rame'), (0.5, 100, 2.5, 20, 900, 'alluminio'),
        (0.4, 170, 2, 22, 130, 'piombo'), (0.25, 150, 1.2, 20, 840, 'vetro'),
        (0.6, 120, 2.4, 25, 450, 'ferro'), (0.18, 190, 0.9, 21, 390, 'rame'),
        (0.7, 95, 2.2, 18, 900, 'alluminio'), (0.3, 115, 1, 26, 130, 'piombo'),
    ], 20)):
        capacita_met = m_met * c_met
        capacita_acqua = m_acqua * 4186
        t = round((capacita_met * t_met + capacita_acqua * t_acqua) / (capacita_met + capacita_acqua), 2)
        arg.quantita(
            f"Immergi {numero_it(m_met)} kg di {nome} a {numero_it(t_met)} °C in {numero_it(m_acqua)} kg di acqua a {numero_it(t_acqua)} °C. Qual è la temperatura di equilibrio (c {nome} = {numero_it(c_met, 0)} J/(kg·K), c acqua = 4186 J/(kg·K))?",
            t, '°C',
            [round((t_met + t_acqua) / 2, 2), round((m_met * t_met + m_acqua * t_acqua) / (m_met + m_acqua), 2), round(t_met - t_acqua, 2), round(t * 2, 2)],
            f"Il calore ceduto dal metallo scalda l'acqua: m₁ c₁ (T − t₁) + m₂ c₂ (T − t₂) = 0, da cui T = ({numero_it(round(capacita_met, 0), 0)} · {numero_it(t_met)} + {numero_it(round(capacita_acqua, 0), 0)} · {numero_it(t_acqua)}) : {numero_it(round(capacita_met + capacita_acqua, 0), 0)} ≈ {numero_it(t)} °C.",
            ['Uguaglia il calore ceduto dal corpo caldo a quello assorbito dall\'acqua.', f'Capacità termica del {nome}: {numero_it(round(capacita_met, 0), 0)} J/K; dell\'acqua: {numero_it(round(capacita_acqua, 0), 0)} J/K.', f'T ≈ {numero_it(t)} °C, molto vicina alla temperatura iniziale dell\'acqua.'],
            forma(i),
        )

    # 4. calore latente di fusione del ghiaccio
    for i, m in enumerate(b.campione([0.5, 1, 1.5, 2, 2.5, 3, 4, 5], 20)):
        q = round(m * 334, 0)
        arg.quantita(
            f"Quanto calore serve per fondere {numero_it(m)} kg di ghiaccio a 0 °C? Rispondi in kJ.",
            q, 'kJ',
            [round(m * 2260, 0), round(q * 2, 0), round(q / 2, 0), round(m * 4186 / 1000, 0)],
            f"Durante la fusione la temperatura resta 0 °C: Q = m λ = {numero_it(m)} · 334 = {numero_it(q)} kJ.",
            ['Nei cambiamenti di stato il calore rompe i legami senza scaldare.', f'λ di fusione del ghiaccio = 334 kJ/kg.', f'Q = {numero_it(m)} · 334 = {numero_it(q)} kJ.'],
            forma(i),
        )

    # 5. tempo per scaldare l'acqua con una potenza nota
    for i, (m, delta, potenza) in enumerate(b.campione([
        (1.5, 60, 800), (1, 40, 500), (2, 50, 1000), (0.5, 80, 750), (3, 30, 1200),
        (1.2, 70, 900), (2.5, 45, 1500),
    ], 7)):
        q = round(m * 4186 * delta, 0)
        secondi = round(q / potenza, 0)
        minuti = round(secondi / 60, 1)
        arg.quantita(
            f"Un fornelletto elettrico da {numero_it(potenza)} W scalda {numero_it(m)} kg di acqua di {numero_it(delta)} K, senza dispersioni. Quanto tempo impiega (c = 4186 J/(kg·K))? Rispondi in minuti.",
            minuti, 'min',
            [secondi, round(secondi / 3600, 2), round(minuti * 2, 1), round(secondi / 120, 1)],
            f"Serve Q = m c ΔT = {numero_it(m)} · 4186 · {numero_it(delta)} = {numero_it(q, 0)} J; poiché P = Q / t, t = Q : P = {numero_it(secondi, 0)} s ≈ {numero_it(minuti)} min.",
            ['L\'energia fornita è P · t e deve uguagliare m c ΔT.', f'Q = {numero_it(q, 0)} J.', f't = {numero_it(q, 0)} : {numero_it(potenza)} ≈ {numero_it(secondi, 0)} s ≈ {numero_it(minuti)} min.'],
            forma(i),
        )

    # 6. dilatazione termica lineare
    for i, (lunghezza, delta, lam, materiale) in enumerate(b.campione([
        (25, 40, 1.2e-5, 'acciaio'), (12, 30, 2.3e-5, 'alluminio'), (8, 50, 1.7e-5, 'rame'),
        (20, 35, 1.2e-5, 'ferro'), (5, 60, 9e-6, 'vetro'), (30, 25, 2.9e-5, 'piombo'),
        (15, 45, 1.2e-5, 'acciaio'), (10, 20, 2.3e-5, 'alluminio'), (40, 15, 1.7e-5, 'rame'),
        (6, 70, 9e-6, 'vetro'), (50, 10, 1.2e-5, 'ferro'), (4, 80, 2.9e-5, 'piombo'),
        (18, 55, 1.2e-5, 'acciaio'),
    ], 13)):
        metri = round(lam * lunghezza * delta, 5)
        millimetri = round(metri * 1000, 2)
        arg.quantita(
            f"Una sbarra di {materiale} lunga {numero_it(lunghezza)} m si scalda di {numero_it(delta)} K. Di quanto si allunga, in millimetri (λ = {numero_it(lam * 1e5, 1)}×10⁻⁵ K⁻¹)?",
            millimetri, 'mm',
            [metri, round(metri * 100, 2), round(lam * delta * 1000, 3), round(millimetri * 2, 2)],
            f"ΔL = λ L ΔT = {numero_it(lam * 1e5, 1)}×10⁻⁵ · {numero_it(lunghezza)} · {numero_it(delta)} = {numero_it(metri, 5)} m = {numero_it(millimetri)} mm.",
            ['La dilatazione lineare è ΔL = λ · L · ΔT.', f'λ L ΔT = {numero_it(metri, 5)} m.', f'In millimetri: {numero_it(millimetri)} mm.'],
            forma(i),
        )

    # 7. lavoro di un gas a pressione costante
    for i, (p, delta_v) in enumerate(b.campione([(p, v) for p in (1.0e5, 2.0e5, 1.5e5) for v in (0.001, 0.002, 0.003, 0.005, 0.01)], 20)):
        lavoro = round(p * delta_v, 1)
        arg.quantita(
            f"Un gas si espande a pressione costante di {numero_it(p, 0).replace('100000', '1,0×10⁵')} Pa aumentando il volume di {numero_it(delta_v)} m³. Quanto lavoro compie?",
            lavoro, 'J',
            [round(p * delta_v * 2, 1), round(lavoro / 2, 2), round(p * 0.001, 1), round(delta_v * 1000, 1)],
            f"L = p ΔV = {numero_it(delta_v)} m³ · {numero_it(p, 0)} Pa = {numero_it(lavoro)} J.",
            ['A pressione costante il lavoro è L = p · ΔV.', f'L = {numero_it(p, 0)} · {numero_it(delta_v)}.', f'L = {numero_it(lavoro)} J.'],
            forma(i),
        )

    # 8. primo principio
    for i, (q, lavoro) in enumerate(b.campione([(q, l) for q in (200, 400, 500, 800, 1000) for l in (50, 100, 200, 300)], 20)):
        delta_u = q - lavoro
        arg.quantita(
            f"Un gas assorbe {numero_it(q)} J di calore e compie {numero_it(lavoro)} J di lavoro. Quanto vale la variazione di energia interna?",
            delta_u, 'J',
            [q + lavoro, lavoro, -delta_u, round(lavoro / 2, 0)],
            f"ΔU = Q − L = {numero_it(q)} − {numero_it(lavoro)} = {numero_it(delta_u)} J.",
            ['Primo principio: ΔU = Q − L, con L fatto dal sistema.', f'ΔU = {numero_it(q)} − {numero_it(lavoro)}.', f'ΔU = {numero_it(delta_u)} J.'],
            forma(i),
        )

    # 9. rendimento di Carnot
    for i, (calda, fredda) in enumerate(b.campione([(c, f) for c in (400, 500, 600, 800, 1000) for f in (200, 250, 300, 400, 500) if f < c], 20)):
        eta = round((1 - fredda / calda) * 100, 1)
        arg.quantita(
            f"Una macchina di Carnot lavora fra {numero_it(calda)} K e {numero_it(fredda)} K. Qual è il suo rendimento in percentuale?",
            eta, '%',
            [round((1 - fredda / calda) * 100 * 2, 1), round(fredda / calda * 100, 1), round((calda - fredda) / 100, 1), round((1 - calda / fredda) * 100, 1)],
            f"η = 1 − T_fredda / T_calda = 1 − {numero_it(fredda)} : {numero_it(calda)} = {numero_it(round(1 - fredda / calda, 2))}, cioè {numero_it(eta)}%.",
            ['Per Carnot η = 1 − T₂ / T₁, con le temperature in kelvin.', f'η = 1 − {numero_it(fredda)} : {numero_it(calda)}.', f'η = {numero_it(eta)}%.'],
            forma(i),
        )

    # 10. equilibrio termico
    for i, (m1, t1, m2, t2) in enumerate(b.campione([(m1, t1, m2, t2) for m1 in (0.5, 1, 2) for m2 in (0.5, 1, 2) for t1, t2 in ((80, 20), (90, 10), (60, 20), (100, 0))], 20)):
        t = round((m1 * t1 + m2 * t2) / (m1 + m2), 1)
        arg.quantita(
            f"Mescoli {numero_it(m1)} kg di acqua a {numero_it(t1)} °C con {numero_it(m2)} kg di acqua a {numero_it(t2)} °C, senza dispersioni. Qual è la temperatura di equilibrio?",
            t, '°C',
            [round((t1 + t2) / 2, 1), round(t1 - t2, 1), round((m1 * t1 - m2 * t2) / (m1 + m2), 1), round(t * 2, 1)],
            f"Il calore ceduto uguaglia quello assorbito: la temperatura di equilibrio è {numero_it(t)} °C.",
            ['Il calore ceduto dall\'acqua calda è uguale a quello assorbito dalla fredda.', f'{numero_it(m1)} (T − {numero_it(t1)}) + {numero_it(m2)} (T − {numero_it(t2)}) = 0.', f'T = {numero_it(t)} °C.'],
            forma(i),
        )

    # 11. concettuali
    casi = [
        ('Che cosa afferma il primo principio della termodinamica?',
         'La variazione di energia interna è la differenza fra calore assorbito e lavoro compiuto',
         ['Il calore non può passare da un corpo freddo a uno caldo', 'L\'energia si crea dal nulla', 'Il rendimento di una macchina è sempre 1'],
         'ΔU = Q − L: il calore assorbito in parte scalda il sistema, in parte diventa lavoro.'),
        ('Perché due corpi a contatto raggiungono la stessa temperatura?',
         'Perché il calore passa dal più caldo al più freddo finché non si equilibrano',
         ['Perché si scambiano la massa', 'Perché l\'energia interna diventa zero', 'Perché il più freddo passa calore al più caldo'],
         'L\'equilibrio termico si raggiunge quando i due corpi hanno la stessa temperatura e non c\'è più passaggio netto di calore.'),
        ('Durante la fusione del ghiaccio la temperatura:',
         'Resta a 0 °C finché non è fuso tutto',
         ['Sale fino a 100 °C', 'Scende sotto zero', 'Oscilla'],
         'Il calore di fusione serve a rompere i legami, non a scaldare: la temperatura resta costante.'),
        ('Che cosa succede al calore specifico nella formula Q = m c ΔT?',
         'È l\'energia che scalda un kg di sostanza di un kelvin',
         ['È il calore totale assorbito', 'È la temperatura finale', 'È la massa della sostanza'],
         'c si misura in J/(kg·K) e dipende dal materiale.'),
        ('Il secondo principio della termodinamica vieta che:',
         'Tutto il calore assorbito diventi lavoro in un ciclo',
         ['Il calore passi da un corpo caldo a uno freddo', 'Una macchina compia lavoro', 'L\'energia interna cambi'],
         'Una parte del calore deve sempre essere ceduta alla sorgente fredda: il rendimento è minore di 1.'),
        ('Se un gas si espande compiendo lavoro senza ricevere calore, la sua energia interna:',
         'Diminuisce',
         ['Aumenta', 'Resta uguale', 'Diventa nulla'],
         'ΔU = Q − L: con Q = 0 e L positivo, ΔU è negativo e il gas si raffredda.'),
        ('Quale di queste è una trasformazione isoterma di un gas perfetto?',
         'A temperatura costante',
         ['A pressione costante', 'A volume costante', 'Senza scambio di calore'],
         'Isoterma significa stessa temperatura; isobara è a pressione costante, isocora a volume costante, adiabatica senza scambi di calore.'),
        ('Se raddoppi la temperatura assoluta di un gas a volume costante, la pressione:',
         'Raddoppia',
         ['Dimezza', 'Resta uguale', 'Quadruplica'],
         'A volume costante p è proporzionale a T: raddoppiando T raddoppia p.'),
        ('Il rendimento di una macchina termica reale è:',
         'Sempre minore di 1',
         ['Sempre uguale a 1', 'Sempre maggiore di 1', 'Sempre nullo'],
         'Per il secondo principio una parte del calore viene sempre ceduta alla sorgente fredda.'),
        ('Perché il manico di una padella di metallo si fa di plastica?',
         'Perché la plastica conduce male il calore',
         ['Perché la plastica è più pesante', 'Perché il metallo non si scalda', 'Perché la plastica è trasparente'],
         'La conduzione termica è il passaggio di calore per contatto; la plastica è un cattivo conduttore.'),
    ]
    for domanda, giusta, sbagliate, spiegazione in casi:
        arg.scelta(
            domanda,
            [giusta] + sbagliate,
            giusta,
            spiegazione,
            ['Rileggi la definizione di calore, temperatura ed energia interna.', 'Controlla se il processo è un cambiamento di stato.', 'Per i gas ricorda le trasformazioni isoterma, isobara, isocora.'],
        )

    return arg
