/* ==========================================================================
   I due spazi dell'applicazione. Ognuno ha i suoi testi e i suoi strumenti;
   il linguaggio inclusivo c'è sempre, in tutti e due.
   Lo spazio aperto è scritto in <html data-spazio>.
   ========================================================================== */
(function () {
  'use strict';
  window.ScritturaSpazi = {
    creativa: {
      nome: 'Scrittura creativa', breve: 'Creativa', testi: 'Storie', progetto: 'Storia', nuovo: 'Nuova', capitoli: 'Capitoli', questo: 'Questa storia', altriTesti: 'Cambiare o cominciare', cambia: 'Cambia storia', nuovoLungo: 'Nuova storia',
      struttura: { uno: 'Capitolo', sotto: 'Scena', nuovo: 'Nuovo capitolo', nuovoSotto: 'Nuova scena', vuoto: 'Dividi la storia in capitoli, e i capitoli in scene. Poi li riordini da qui.' },
      invito: 'Comincia la tua storia, o incolla un testo.',
      promemoria: 'Sono suggerimenti, non correzioni. Il controllo riconosce le parole, ma non il contesto: un personaggio può parlare come vuole.',
      esempio: ['La finestra di Marta (esempio)', '<p>La finestra di Marta dava sul cortile. Ogni sera, dalla finestra, contava le luci accese: quella dei vicini, quella dell’anziano del terzo piano, quella che non si spegneva mai.</p><p>Quella sera la finestra era rimasta aperta. Qualcuno, in cortile, parlava a bassa voce.</p><blockquote><p>«Ciao a tutti», disse Nadir. «Scusate il ritardo.»</p></blockquote><p>Marta chiuse la finestra, poi la riaprì. I ragazzi del palazzo erano già scesi, e con loro la ragazza costretta in sedia a rotelle che ogni giovedì vinceva a carte.</p>']
    },
    accademica: {
      nome: 'Scrittura accademica', breve: 'Accademica', testi: 'Lavori', progetto: 'Lavoro', nuovo: 'Nuovo', capitoli: 'Sezioni', questo: 'Questo lavoro', altriTesti: 'Cambiare o cominciare', cambia: 'Cambia lavoro', nuovoLungo: 'Nuovo lavoro',
      struttura: { uno: 'Sezione', sotto: 'Sottosezione', nuovo: 'Nuova sezione', nuovoSotto: 'Nuova sottosezione', vuoto: 'Dividi il lavoro in sezioni e sottosezioni. Poi le riordini da qui.' },
      invito: 'Comincia a scrivere, o incolla un testo. Una riga breve diventa un titolo. Apri una parentesi, e cerco fra le tue fonti.',
      promemoria: 'Sono suggerimenti, non correzioni. Il controllo riconosce le parole, ma non il contesto: in una citazione restano quelle della fonte.',
      esempio: ['La partecipazione a scuola (esempio)', '<h2>Introduzione</h2><p>Gli studenti imparano meglio quando possono prendere parte alle decisioni che li riguardano. Questo lavoro osserva come cambia la vita di una classe quando le regole si scrivono insieme, e quali condizioni servono perché la partecipazione non resti una parola scritta in un regolamento che nessuno legge più dopo la prima settimana di lezione.</p><h2>Il contesto</h2><p>La ricerca coinvolge due classi. Gli insegnanti hanno raccolto le osservazioni in un diario. Nella prima classe ci sono anche tre alunni disabili, seguiti da un’educatrice.</p>']
    }
  };
})();
