"""Le due forme usate dai moduli «_nuovi» di fisica, chimica e biologia."""


def strumenti(b):
    """Restituisce serie (un tipo di problema su più dati) e quiz (domande di ragionamento)."""

    def serie(arg, casi, f):
        a = b.argomento_esistente(arg)
        for i, caso in enumerate(casi):
            domanda, valore, unita, errori, spiega, passaggi = f(*caso)
            valore = round(valore, 9)
            completa = i % 3 == 0
            if completa and unita:
                domanda += f' Rispondi in {unita}.'
            a.quantita(domanda, valore, unita, [round(e, 9) for e in errori if e > 0 or valore < 0], spiega, passaggi,
                       'completamento' if completa else 'scelta')

    def quiz(arg, voci):
        # quattro opzioni sbagliate scritte a mano: niente «Nessuna delle precedenti»
        a = b.argomento_esistente(arg)
        for domanda, giusta, sbagliate, spiega in voci:
            if len({giusta, *sbagliate}) != 5:
                raise ValueError(f'{arg}: servono cinque opzioni diverse: {domanda[:60]}')
            a._consegna(domanda, [giusta, *sbagliate], giusta, spiega, [], giusta)

    return serie, quiz
