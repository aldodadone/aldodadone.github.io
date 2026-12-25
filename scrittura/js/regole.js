/* ==========================================================================
   Linguaggio inclusivo · l'elenco delle segnalazioni
   È il file da aprire per aggiungere, togliere o riscrivere una voce.

   Ogni voce di VOCI ha:
     id       nome unico, senza spazi (serve a ricordare le voci ignorate)
     tema     una chiave di TEMI
     cerca    espressioni da trovare, in minuscolo; «|» separa le varianti
     prima    (facoltativo) la voce non scatta se subito prima c'è questo
     dopo     (facoltativo) la voce non scatta se subito dopo c'è questo
     perche   la spiegazione che si legge nella scheda
     prova    le alternative; una stringa sostituisce, { nota } dà un consiglio

   Ogni voce di PERSONE riguarda un gruppo di persone nominato con l'articolo
   («gli studenti», «dei disabili»): le alternative si accordano da sole con
   l'articolo o la preposizione trovati nel testo.
     dopo       (facoltativo) come sopra
     femminile  «le studentesse»: propone la doppia forma
     chi        «studia»: propone «chi studia»
     insieme    [genere, nome]: propone un nome collettivo
     persone    «con disabilità»: propone «le persone con disabilità»
   ========================================================================== */
(function (radice) {
  'use strict';

  var TEMI = {
    genere: 'Genere',
    disabilita: 'Disabilità e salute',
    lgbt: 'Persone LGBTQIA+',
    origine: 'Origini e migrazioni',
    eta: 'Età e condizioni di vita'
  };

  var MASCHILE = 'Il maschile plurale viene usato per tutte le persone, ma spesso fa pensare solo agli uomini. Se parli di un gruppo misto, puoi nominare più generi o scegliere una forma che non indichi il genere.';
  var PERSONA = 'Qui una caratteristica prende il posto della persona. Aggiungere «persone» rimette al centro chi sono, non un’etichetta.';

  var PERSONE = [
    { id: 'studenti', tema: 'genere', nomi: 'studenti', femminile: 'studentesse', chi: 'studia', insieme: ['f', 'comunità studentesca'], perche: MASCHILE },
    { id: 'alunni', tema: 'genere', nomi: 'alunni', femminile: 'alunne', insieme: ['f', 'classe'], perche: MASCHILE },
    { id: 'professori', tema: 'genere', nomi: 'professori', femminile: 'professoresse', chi: 'insegna', insieme: ['m', 'corpo docente'], perche: MASCHILE },
    { id: 'insegnanti', tema: 'genere', nomi: 'insegnanti|docenti', chi: 'insegna', insieme: ['m', 'personale docente'], perche: MASCHILE },
    { id: 'maestri', tema: 'genere', nomi: 'maestri', femminile: 'maestre', chi: 'insegna', perche: MASCHILE },
    { id: 'educatori', tema: 'genere', nomi: 'educatori', femminile: 'educatrici', insieme: ['m', 'personale educativo'], perche: MASCHILE },
    { id: 'formatori', tema: 'genere', nomi: 'formatori', femminile: 'formatrici', chi: 'fa formazione', perche: MASCHILE },
    { id: 'ricercatori', tema: 'genere', nomi: 'ricercatori', femminile: 'ricercatrici', chi: 'fa ricerca', perche: MASCHILE },
    { id: 'bambini', tema: 'genere', nomi: 'bambini', femminile: 'bambine', perche: MASCHILE },
    { id: 'ragazzi', tema: 'genere', nomi: 'ragazzi', femminile: 'ragazze', persone: 'giovani', perche: MASCHILE },
    { id: 'figli', tema: 'genere', nomi: 'figli', femminile: 'figlie', perche: MASCHILE },
    { id: 'cittadini', tema: 'genere', nomi: 'cittadini', femminile: 'cittadine', insieme: ['f', 'cittadinanza'], perche: MASCHILE },
    { id: 'lavoratori', tema: 'genere', nomi: 'lavoratori', femminile: 'lavoratrici', chi: 'lavora', perche: MASCHILE },
    { id: 'dipendenti', tema: 'genere', nomi: 'impiegati', femminile: 'impiegate', insieme: ['m', 'personale'], perche: MASCHILE },
    { id: 'utenti', tema: 'genere', nomi: 'utenti', chi: 'usa il servizio', insieme: ['f', 'utenza'], perche: MASCHILE },
    { id: 'partecipanti', tema: 'genere', nomi: 'partecipanti', chi: 'partecipa', persone: 'che partecipano', perche: MASCHILE },
    { id: 'candidati', tema: 'genere', nomi: 'candidati', femminile: 'candidate', chi: 'si candida', perche: MASCHILE },
    { id: 'volontari', tema: 'genere', nomi: 'volontari', femminile: 'volontarie', chi: 'fa volontariato', perche: MASCHILE },
    { id: 'attivisti', tema: 'genere', nomi: 'attivisti', femminile: 'attiviste', chi: 'fa attivismo', perche: MASCHILE },
    { id: 'autori', tema: 'genere', nomi: 'autori', femminile: 'autrici', chi: 'scrive', perche: MASCHILE },
    { id: 'lettori', tema: 'genere', nomi: 'lettori', femminile: 'lettrici', chi: 'legge', perche: MASCHILE },
    { id: 'colleghi', tema: 'genere', nomi: 'colleghi', femminile: 'colleghe', perche: MASCHILE },
    { id: 'amici', tema: 'genere', nomi: 'amici', femminile: 'amiche', perche: MASCHILE },

    { id: 'disabili', tema: 'disabilita', nomi: 'disabili|portatori di handicap|handicappati|invalidi|diversamente abili', persone: 'con disabilità|disabili', perche: PERSONA + ' «Persone con disabilità» è la formula della Convenzione ONU; c’è anche chi preferisce «persone disabili» e lo rivendica. Se scrivi di qualcuno in particolare, chiedi.' },
    { id: 'ciechi', tema: 'disabilita', nomi: 'ciechi|non vedenti', persone: 'cieche', perche: PERSONA + ' «Cieco» non è un’offesa: i giri di parole spesso servono più a chi scrive che a chi legge.' },
    { id: 'sordi', tema: 'disabilita', nomi: 'sordomuti|sordi|non udenti', persone: 'sorde', perche: PERSONA + ' «Sordomuto» è sbagliato, perché chi è sordo non è muto: in Italia una legge del 2006 l’ha sostituito con «sordo».' },
    { id: 'autistici', tema: 'disabilita', nomi: 'autistici', persone: 'autistiche|nello spettro autistico', perche: PERSONA },
    { id: 'normodotati', tema: 'disabilita', nomi: 'normodotati', persone: 'senza disabilità', perche: 'Definire «normale» qualcuno fa sembrare sbagliato chi resta fuori. Se il confronto serve davvero, di’ qual è la differenza.' },
    { id: 'tossici', tema: 'disabilita', nomi: 'tossicodipendenti|tossici|drogati|alcolizzati', persone: 'con una dipendenza', perche: PERSONA },
    { id: 'malati-mente', tema: 'disabilita', nomi: 'malati di mente|malati mentali|matti|pazzi', persone: 'con un disturbo mentale', perche: PERSONA },

    { id: 'gay', tema: 'lgbt', nomi: 'gay|omosessuali', persone: 'omosessuali|gay e lesbiche', perche: PERSONA + ' Controlla anche di chi stai parlando: «i gay» lascia fuori lesbiche, persone bisessuali e altre identità.' },
    { id: 'trans', tema: 'lgbt', nomi: 'trans|transessuali|transgender', persone: 'trans', perche: PERSONA + ' «Trans» è un aggettivo, e l’articolo maschile cancella il genere di molte persone.' },

    { id: 'extracomunitari', tema: 'origine', nomi: 'extracomunitari', persone: 'migranti|di origine straniera', perche: 'Nell’uso comune «extracomunitario» non indica un passaporto, ma chi viene percepito come diverso. Quasi mai lo si dice di chi viene dalla Svizzera.' },
    { id: 'clandestini', tema: 'origine', nomi: 'clandestini', persone: 'senza documenti|migranti', perche: 'La parola fa sembrare la persona stessa un reato. Se conta la situazione legale, descrivi quella.' },
    { id: 'immigrati', tema: 'origine', nomi: 'immigrati|migranti', persone: 'migranti|con background migratorio', perche: PERSONA + ' Attenzione a chi è nato o cresciuto in Italia: spesso non è migrato da nessuna parte.' },
    { id: 'neri', tema: 'origine', nomi: 'neri', persone: 'nere', perche: PERSONA },
    { id: 'zingari', tema: 'origine', nomi: 'zingari|nomadi', dopo: 'digitali', persone: 'rom|sinte', perche: '«Zingari» è vissuto come un insulto, e «nomadi» è quasi sempre falso: la gran parte delle persone rom e sinte in Italia vive stabilmente in un posto.' },

    { id: 'anziani', tema: 'eta', nomi: 'anziani', persone: 'anziane', perche: PERSONA + ' Se conta l’età, puoi indicarla: «le persone con più di 65 anni».' },
    { id: 'poveri', tema: 'eta', nomi: 'poveri', persone: 'in povertà', perche: PERSONA + ' La povertà è una condizione, non un’identità.' },
    { id: 'senzatetto', tema: 'eta', nomi: 'senzatetto|senza tetto|barboni|clochard', persone: 'senza dimora', perche: PERSONA },
    { id: 'detenuti', tema: 'eta', nomi: 'detenuti|carcerati', persone: 'detenute', perche: PERSONA }
  ];

  var VOCI = [
    /* genere */
    { id: 'uomo-generico', tema: 'genere', cerca: 'storia dell’uomo|evoluzione dell’uomo|origine dell’uomo|origini dell’uomo|l’uomo moderno|l’uomo contemporaneo|l’uomo primitivo|l’uomo preistorico|a misura d’uomo', perche: 'Se intendi l’umanità intera, «uomo» ne nomina metà.', prova: [{ nota: 'Prova con «l’umanità», «gli esseri umani» o «le persone».' }] },
    { id: 'diritti-uomo', tema: 'genere', cerca: 'diritti dell’uomo', prima: 'universale dei|europea dei|corte europea dei', perche: '«Diritti umani» dice la stessa cosa e comprende chiunque. Nei nomi ufficiali, come la Dichiarazione universale, lascia l’originale.', prova: ['diritti umani'] },
    { id: 'a-tutti', tema: 'genere', cerca: 'a tutti', dopo: 'i|gli|quei|quegli|questi|coloro|e|gli effetti|i costi', perche: MASCHILE, prova: ['a tutte le persone', 'a tutte e tutti', 'a chiunque'] },
    { id: 'benvenuti', tema: 'genere', cerca: 'benvenuti', prima: 'benvenute e', dopo: 'e benvenute', perche: MASCHILE, prova: ['vi diamo il benvenuto', 'benvenute e benvenuti'] },
    { id: 'cari-colleghi', tema: 'genere', cerca: 'cari tutti', perche: MASCHILE, prova: ['care tutte e cari tutti', 'ciao'] },
    { id: 'avvocatessa', tema: 'genere', cerca: 'avvocatessa|donna avvocato|avvocato donna', perche: 'Il femminile regolare è «avvocata». Il suffisso «-essa» è nato spesso con un tono ironico, ma c’è chi lo preferisce per sé.', prova: ['avvocata'] },
    { id: 'donna-medico', tema: 'genere', cerca: 'donna medico|medico donna', perche: 'Aggiungere «donna» fa sembrare la professione maschile per natura.', prova: ['medica', 'dottoressa'] },
    { id: 'donna-sindaco', tema: 'genere', cerca: 'donna sindaco|sindaco donna|sindachessa', perche: 'Aggiungere «donna» fa sembrare la carica maschile per natura. Il femminile esiste ed è regolare.', prova: ['sindaca'] },
    { id: 'donna-ministro', tema: 'genere', cerca: 'donna ministro|ministro donna', perche: 'Il femminile esiste ed è regolare, come maestro e maestra.', prova: ['ministra'] },
    { id: 'presidentessa', tema: 'genere', cerca: 'presidentessa', perche: '«Presidente» vale per qualsiasi genere: basta l’articolo, «la presidente».', prova: ['presidente'] },
    { id: 'sesso-debole', tema: 'genere', cerca: 'sesso debole|gentil sesso|sesso forte', perche: 'È uno stereotipo che descrive le donne come fragili e gli uomini come forti.', prova: [{ nota: 'Nomina direttamente le persone di cui parli: «le donne», «gli uomini».' }] },
    { id: 'sesso-opposto', tema: 'genere', cerca: 'sesso opposto|l’altro sesso', perche: 'Presuppone che i generi siano solo due e uno contrario dell’altro.', prova: ['un altro genere'] },
    { id: 'quote-rosa', tema: 'genere', cerca: 'quote rosa', perche: 'Il rosa le fa sembrare una gentile concessione. Sono una regola di equilibrio tra i generi.', prova: ['quote di genere'] },
    { id: 'festa-donna', tema: 'genere', cerca: 'festa della donna|festa delle donne', perche: 'L’8 marzo ricorda conquiste e diritti ancora da ottenere, più che una festa.', prova: ['Giornata internazionale dei diritti delle donne'] },
    { id: 'delitto-passionale', tema: 'genere', cerca: 'delitto passionale|omicidio passionale|raptus di gelosia|raptus di follia|raptus', perche: 'Passione e raptus trasformano la violenza in un eccesso d’amore o in un attimo di follia, e tolgono responsabilità a chi la commette.', prova: [{ nota: 'Racconta il fatto con soggetto e verbo: chi ha fatto che cosa. Se una donna è stata uccisa perché donna, la parola è «femminicidio».' }] },
    { id: 'zitella', tema: 'genere', cerca: 'zitella|zitelle', perche: 'È un giudizio sulle donne che non si sposano, e per gli uomini non ha un equivalente offensivo.', prova: ['single'] },
    { id: 'ragazza-madre', tema: 'genere', cerca: 'ragazza madre|ragazze madri', perche: 'Porta con sé un giudizio morale. Chiediti anche se il dettaglio serve davvero.', prova: [{ nota: 'Prova «madre single» o «genitore single».' }] },

    /* disabilità e salute */
    { id: 'disabile', tema: 'disabilita', cerca: 'un disabile|un portatore di handicap|un handicappato|un diversamente abile|una disabile|una handicappata|un’handicappata', perche: PERSONA, prova: ['una persona con disabilità', 'una persona disabile'] },
    { id: 'diversamente-abile', tema: 'disabilita', cerca: 'diversamente abile|diversamente abili|diversabile|diversabili', prima: 'un|i|gli|dei|ai', perche: 'Nasceva con buone intenzioni, ma gira intorno al punto e a molte persone suona paternalistico.', prova: ['con disabilità'] },
    { id: 'handicap', tema: 'disabilita', cerca: 'handicap', perche: 'È un termine superato, anche nelle norme più recenti. Parla di disabilità, oppure della barriera concreta che crea il problema.', prova: ['disabilità'] },
    { id: 'costretto-sedia', tema: 'disabilita', cerca: 'costretto in sedia a rotelle|costretto su una sedia a rotelle|costretto sulla sedia a rotelle|costretta in sedia a rotelle|costretta su una sedia a rotelle|costretta sulla sedia a rotelle|costretto in carrozzina|costretta in carrozzina|inchiodato alla sedia a rotelle|inchiodata alla sedia a rotelle', perche: 'La sedia a rotelle non costringe: permette di muoversi. A limitare sono scale e gradini.', prova: ['in sedia a rotelle'] },
    { id: 'affetto-da', tema: 'disabilita', cerca: 'affetto da autismo|affetta da autismo|malato di autismo|malata di autismo|soffre di autismo', perche: 'L’autismo non è una malattia da cui si è colpiti: è un modo di funzionare.', prova: [{ nota: 'Prova «persona autistica» o «nello spettro autistico».' }] },
    { id: 'down', tema: 'disabilita', cerca: 'mongoloide|mongoloidi|un down|i down|affetto da sindrome di down|affetta da sindrome di down', perche: 'Una sindrome non è un nome per la persona, e «mongoloide» è un insulto.', prova: [{ nota: 'Prova «persona con sindrome di Down».' }] },
    { id: 'suicidio', tema: 'disabilita', cerca: 'ha commesso suicidio|commettere suicidio|commesso suicidio', perche: '«Commettere» fa pensare a un reato o a una colpa, e pesa su chi resta.', prova: [{ nota: 'Prova «è morto per suicidio» o «si è tolto la vita». Meglio evitare i dettagli sul modo.' }] },
    { id: 'schizofrenico', tema: 'disabilita', cerca: 'schizofrenico|schizofrenica|schizofrenici|schizofreniche', prima: 'disturbo|spettro', perche: 'Se lo usi per dire «contraddittorio», una diagnosi diventa un insulto. Se parli di salute, metti prima la persona.', prova: ['incoerente', { nota: 'Per la salute: «persona con schizofrenia».' }] },
    { id: 'sieropositivo', tema: 'disabilita', cerca: 'sieropositivo|sieropositiva|sieropositivi|sieropositive', perche: 'Chi vive con l’HIV non coincide con un esame del sangue.', prova: [{ nota: 'Prova «persona che vive con l’HIV».' }] },

    /* LGBTQIA+ */
    { id: 'scelta-sessuale', tema: 'lgbt', cerca: 'scelta sessuale|scelte sessuali|preferenza sessuale|preferenze sessuali|gusti sessuali|tendenze sessuali|inclinazioni sessuali', perche: 'L’orientamento non è una scelta né un gusto.', prova: ['orientamento sessuale'] },
    { id: 'cambio-sesso', tema: 'lgbt', cerca: 'cambio di sesso|cambiare sesso|cambiato sesso|operazione per cambiare sesso', perche: 'Per molte persone trans non è un cambiamento, ma il riconoscimento di chi sono. E il percorso non passa per forza da un intervento.', prova: ['percorso di affermazione di genere'] },
    { id: 'nato-uomo', tema: 'lgbt', cerca: 'nato uomo|nata uomo|nato donna|nata donna|biologicamente uomo|biologicamente donna', perche: 'Mette in dubbio l’identità della persona. Chiediti prima se il dettaglio serve.', prova: [{ nota: 'Se serve, prova «persona a cui alla nascita è stato assegnato il genere maschile» (o femminile).' }] },
    { id: 'un-trans', tema: 'lgbt', cerca: 'un trans|un transessuale|un transgender', dopo: 'uomo', perche: '«Trans» è un aggettivo: ha bisogno di un nome. Rispetta il genere della persona, per esempio «una donna trans».', prova: ['una persona trans'] },
    { id: 'ideologia-gender', tema: 'lgbt', cerca: 'ideologia gender|teoria gender|teoria del gender|ideologia del gender', perche: 'È un’espressione nata per attaccare gli studi di genere: nessuno studio si definisce così.', prova: ['studi di genere'] },
    { id: 'omosessualismo', tema: 'lgbt', cerca: 'omosessualismo', perche: 'Il suffisso «-ismo» la fa sembrare una dottrina.', prova: ['omosessualità'] },
    { id: 'utero-affitto', tema: 'lgbt', cerca: 'utero in affitto', perche: 'Prende già posizione e riduce una donna a una parte del corpo. Il termine descrittivo lascia spazio a qualunque opinione.', prova: ['gestazione per altri'] },
    { id: 'ermafrodita', tema: 'lgbt', cerca: 'ermafrodita|ermafroditi', perche: 'Per le persone è un termine superato e spesso offensivo. In biologia, per piante e animali, è corretto.', prova: ['persona intersex'] },
    { id: 'insulti-lgbt', tema: 'lgbt', cerca: 'frocio|froci|ricchione|ricchioni|checca|checche|travello|travelli', perche: 'È un insulto. C’è chi lo usa per sé, con orgoglio, e in un dialogo può servire: l’importante è che sia una scelta voluta.', prova: [{ nota: 'Se non è una citazione o la voce di un personaggio, sostituiscilo.' }] },

    /* origini */
    { id: 'di-colore', tema: 'origine', cerca: 'persona di colore|persone di colore|uomo di colore|donna di colore|uomini di colore|donne di colore|ragazzo di colore|ragazza di colore|ragazzi di colore|gente di colore', perche: '«Di colore» tratta il bianco come se non fosse un colore. «Nero» non è un’offesa. Chiediti anche se il dettaglio serve.', prova: [{ nota: 'Prova «persona nera», «uomo nero», «donna nera», oppure «persona razzializzata».' }] },
    { id: 'n-word', tema: 'origine', cerca: 'negro|negra|negri|negre', perche: 'È un insulto razzista. Può avere senso solo in una citazione, e anche lì vale la pena avvisare chi legge.', prova: ['nero', 'nera', 'neri', 'nere'] },
    { id: 'un-clandestino', tema: 'origine', cerca: 'un clandestino|una clandestina|un extracomunitario|un’extracomunitaria|una extracomunitaria', perche: 'Fa sembrare la persona stessa un problema o un reato. Se conta la situazione legale, descrivi quella.', prova: ['una persona migrante', 'una persona senza documenti'] },
    { id: 'zingaro', tema: 'origine', cerca: 'zingaro|zingara|campo nomadi|campi nomadi', perche: 'È vissuto come un insulto. Usa il nome con cui le persone si definiscono.', prova: [{ nota: 'Prova «persona rom» o «persona sinta»; per i luoghi, «campo rom».' }] },
    { id: 'razza', tema: 'origine', cerca: 'di razza bianca|di razza nera|di razza ebraica|razza bianca|razza nera|razze umane', perche: 'Tra gli esseri umani le razze biologiche non esistono. Esiste il razzismo.', prova: [{ nota: 'Di solito basta togliere il riferimento, o parlare di origini.' }] },
    { id: 'terzo-mondo', tema: 'origine', cerca: 'terzo mondo|paesi sottosviluppati|paese sottosviluppato', perche: 'Mette i paesi in classifica. Meglio nominare il paese o l’area di cui parli.', prova: ['Sud globale', { nota: 'Se puoi, nomina direttamente il paese.' }] },
    { id: 'seconda-generazione', tema: 'origine', cerca: 'immigrati di seconda generazione|stranieri di seconda generazione|immigrato di seconda generazione', perche: 'Chi è nato o cresciuto qui non è immigrato.', prova: [{ nota: 'Prova «persone con background migratorio» o «figlie e figli di persone migranti».' }] },
    { id: 'vu-cumpra', tema: 'origine', cerca: 'vu cumprà|vu cumpra|marocchino da spiaggia', perche: 'Prende in giro il modo di parlare di chi lavora.', prova: ['venditore ambulante'] },

    /* età e condizioni di vita */
    { id: 'badante', tema: 'eta', cerca: 'badante|badanti', perche: '«Badare» si dice anche di animali e cose, e nasconde un lavoro di cura qualificato.', prova: ['assistente familiare'] },
    { id: 'barbone', tema: 'eta', cerca: 'un barbone|una barbona|un senzatetto|una senzatetto', perche: PERSONA, prova: ['una persona senza dimora'] }
  ];

  radice.ScritturaRegole = { TEMI: TEMI, PERSONE: PERSONE, VOCI: VOCI };
})(typeof window !== 'undefined' ? window : globalThis);
