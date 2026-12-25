# aldodadone.github.io

Il sito personale di Aldo Dadone, formatore e grafico a Roma.

**Online:** [aldodadone.github.io](https://aldodadone.github.io/)

## asvanorsk.

La cartella `asvanorsk/` contiene il corso di norvegese, online su [aldodadone.github.io/asvanorsk/](https://aldodadone.github.io/asvanorsk/).
È la versione già pronta (generata con `npm run build`): i sorgenti, i test e gli strumenti per l'audio stanno nel progetto `asvanorsk` a parte.
Per aggiornarla si sostituisce il contenuto della cartella con quello di `dist/`.

## pianopiano. · Italiano L2

La cartella `italiano/` contiene il corso di italiano L2 (A1–B2), online su [aldodadone.github.io/italiano/](https://aldodadone.github.io/italiano/).
© Jackeline Vanessa Herrera; progettato e realizzato da Aldo Dadone.
Anche qui è la versione già pronta (`dist/` del progetto `italiano-l2`): per aggiornarla si sostituisce il contenuto della cartella.
La firma dell'attestato va messa in `italiano/firma/firma.png` (istruzioni in `italiano/firma/LEGGIMI.md`).

## Assistente alla scrittura

La cartella `scrittura/` contiene la presentazione (`index.html`) e la pagina per scrivere (`foglio.html`), un editor con il controllo del linguaggio inclusivo, online su [aldodadone.github.io/scrittura/](https://aldodadone.github.io/scrittura/). Non usa librerie né servizi esterni: i testi restano nel browser di chi scrive.
Le parole segnalate, le spiegazioni e le alternative stanno tutte in `scrittura/js/regole.js`, con le istruzioni in cima al file. I temi di colore sono in `scrittura/colori.css`.
Le regole delle citazioni APA (settima edizione, con le forme italiane «A cura di» e «s.d.») stanno in `scrittura/js/fonti.js`; l'indice Gulpease e la soglia delle frasi lunghe in `scrittura/js/leggibilita.js`.
I suoni d'ambiente sono generati dal browser (`scrittura/js/suoni.js`). Le radio sono due, Nightride Chillsynth e Moss Garden: i loro indirizzi stanno in `scrittura/foglio.html`, negli attributi `data-radio`. Nessuna delle due pubblica condizioni per chi le inserisce in altri siti: se lo chiedono, vanno tolte. Party Vibe è stata tolta perché non partiva. SomaFM vieta l'uso senza un permesso scritto.

## Crediti

La mappa dell'Unione europea nella pagina Progetti è adattata da [MapSVG](https://mapsvg.com/) (pacchetto `@svg-maps/world`), con licenza [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.it): i 27 paesi sono stati uniti in un'unica forma e i contorni leggermente smussati.

## Muskoka

La cartella `muskoka/` contiene la pagina in inglese per i servizi rivolti al Muskoka, nel design system «Muskoka · Quattro stagioni» (la palette cambia con la stagione). Per ora non è collegata dal menù né dalla sitemap e chiede ai motori di ricerca di non indicizzarla.
I caratteri Fraunces e Nunito sono distribuiti con licenza [SIL Open Font License 1.1](https://openfontlicense.org/).
Lo sfondo della pagina Muskoka è una rielaborazione grafica dei dati [Natural Earth](https://www.naturalearthdata.com/) (pubblico dominio): laghi, baia e fiumi addolciti, con curve concentriche attorno all'acqua.
La stampa di esempio di Lake Muskoka nella pagina `muskoka/cottages/` usa la sagoma del lago e delle isole da OpenStreetMap: © OpenStreetMap contributors, licenza [ODbL](https://opendatacommons.org/licenses/odbl/).
Caratteri della stampa di esempio: Great Vibes e DM Mono, entrambi con licenza SIL Open Font License 1.1.
