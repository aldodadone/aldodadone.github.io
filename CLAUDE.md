# Istruzioni per Claude

## Web sostenibile
Ogni modifica al sito segue le [Web Sustainability Guidelines](https://www.w3.org/TR/web-sustainability-guidelines/) del W3C. In pratica:

- **Prima di aggiungere, togliere.** Una funzione, un'immagine o un effetto entra solo se aiuta chi usa la pagina.
- **Animazioni sobrie** (2.10): servono a far capire, durano poco, si possono spegnere e rispettano `prefers-reduced-motion`. Muovono solo `transform` e `opacity` quando si può. Niente animazioni senza fine, salvo un unico indicatore di posizione. Niente sfocature a tutto schermo.
- **Pagine leggere** (3.1, 3.2): HTML, CSS e JavaScript semplici, senza librerie. Il codice che non serve più si cancella. Prima e dopo una modifica si confronta il peso scaricato.
- **Immagini** (2.9): WebP o SVG, alla misura in cui si vedono, con `width` e `height`, e `loading="lazy"` se non sono in apertura.
- **Caratteri** (2.11): solo quelli già in `fonts/`, solo i pesi usati.
- **Rete** (3.7, 4.2): si scarica quando serve, i file hanno `?v=` e restano in copia. Audio e servizi esterni partono solo se chi usa la pagina lo chiede.
- **Percorsi brevi** (2.4, 2.5): meno passaggi, niente che distragga o insista.
- **Per chiunque** (2.17, 3.6, 3.9, 3.10): HTML semantico, tastiera, lettori di schermo, chiaro e scuro, telefoni vecchi e schermi piccoli.

## Chi esce e torna ritrova tutto
Vale per ogni pagina, anche nuova: quello che si scrive, si sceglie o si completa non si perde cambiando pagina, tornando indietro o ricaricando.

- Ogni pagina carica `js/memoria.js` prima degli altri script: tiene da sé moduli, riquadri `<details>` e file che scorrono. Filtri, caroselli e simili chiamano `Memoria.ricorda()` e `Memoria.leggi()`.
- Testi, esercizi e lezioni si salvano mentre si lavora, in `localStorage`. Le chiavi già in uso non si rinominano.
- Prima di finire si prova: si cambia qualcosa, si va su un'altra pagina e si torna da un link, con Indietro e ricaricando.
