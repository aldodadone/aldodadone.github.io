/* ==========================================================================
   Continuare a scrivere su un altro dispositivo.
   Un progetto, o tutti, viaggiano in un file con schede e fonti. Ogni testo si
   porta dietro il suo id: riaprendo il file, un testo che c'è già si aggiorna
   invece di raddoppiare. Vale la stesura più recente, l'altra va fra le versioni.
   ========================================================================== */
(function () {
  'use strict';
  var A = window.ScritturaArchivio, D = window.ScritturaDocumento, V = window.ScritturaDeposito, SPAZI = window.ScritturaSpazi;
  var FORMATO = 'aldodadone.scrittura';

  /* ---------- il file ---------- */
  function pacchetto(testi) {
    var studio = testi.some(function (t) { return t.spazio === 'accademica'; });
    return JSON.stringify({
      formato: FORMATO, versione: 3,
      testi: testi.map(function (t) {
        return { id: t.id, spazio: t.spazio, titolo: t.titolo, creato: t.creato, modificato: t.modificato, parole: t.parole, html: A.contenuto(t.id), schede: A.schede(t.id), aspetto: t.aspetto };
      }),
      fonti: studio ? A.fonti() : []
    });
  }

  /* Il contenuto conta più del nome: su Android il file si condivide come .txt */
  function interpreta(t, nome) {
    var d = null;
    t = t.replace(/^\uFEFF/, '');
    if (/^\s*\{/.test(t)) { try { d = JSON.parse(t); } catch (e) { d = null; } }
    if (!d || d.formato !== FORMATO) {
      if (/\.json$/i.test(nome) || t.slice(0, 200).indexOf('"' + FORMATO + '"') > 0) throw new Error('formato');
      return { testi: [{ spazio: A.spazio, titolo: nome.replace(/\.[^.]+$/, ''), creato: Date.now(), modificato: Date.now(), html: D.daTesto(t), schede: [] }], fonti: [] };
    }
    if (!Array.isArray(d.testi) || !d.testi.length) throw new Error('vuoto');
    return {
      testi: d.testi.filter(function (x) { return x && typeof x === 'object'; }).map(function (x) {
        var schede = Array.isArray(x.schede) ? x.schede.filter(function (y) { return y && typeof y.id === 'string' && typeof y.nome === 'string'; }) : [];
        return {
          id: typeof x.id === 'string' && /^[a-z0-9]{6,40}$/.test(x.id) ? x.id : null,
          spazio: Object.prototype.hasOwnProperty.call(SPAZI, x.spazio) ? x.spazio : schede.length ? 'creativa' : A.spazio,
          titolo: String(x.titolo || ''), creato: +x.creato || Date.now(), modificato: +x.modificato || Date.now(),
          html: D.pulisci(String(x.html || '')), schede: schede, aspetto: window.ScritturaAspetto.pulisci(x.aspetto)
        };
      }),
      fonti: Array.isArray(d.fonti) ? d.fonti.filter(function (f) { return f && typeof f.id === 'string' && window.ScritturaFonti.TIPI[f.tipo]; }) : []
    };
  }

  /* ---------- unire quello che arriva a quello che c'è ---------- */
  function aggiungi(x) {
    x.id = x.id && !A.voce(x.id) ? x.id : A.nuovoId();
    x.parole = V.quante(x.html);
    A.salva(x, x.html);
    if (x.schede.length) A.cambiaSchede(x.id, x.schede);
    return { id: x.id, spazio: x.spazio, modificato: x.modificato, esito: 'nuovo' };
  }
  /* mette da parte la stesura che non vale più; se le versioni qui non durano, ne fa un testo a sé */
  function daParte(c, quando, nome, spazio) {
    if (!c.html.trim()) return Promise.resolve();
    return V.dura().then(function (dura) {
      if (!dura) throw new Error('non dura');
      return V.elenco(c.id);
    }).then(function (l) {
      return l.some(function (v) { return v.html === c.html && v.titolo === c.titolo; }) ? null : V.aggiungi(c, quando, nome);
    }).catch(function () {
      aggiungi({ id: null, spazio: spazio, titolo: (c.titolo || 'Senza titolo') + ' (altra stesura)', creato: quando, modificato: quando, html: c.html, schede: [] });
    });
  }
  function unisci(x) {
    var v = x.id && A.voce(x.id);
    if (!v) return Promise.resolve().then(function () { return aggiungi(x); });
    var qui = { id: v.id, titolo: v.titolo || '', html: A.contenuto(v.id) };
    var uguale = D.pulisci(qui.html) === x.html && qui.titolo === x.titolo, arriva = x.modificato > (v.modificato || 0);
    var esito = { id: v.id, spazio: arriva ? x.spazio : v.spazio, modificato: Math.max(x.modificato, v.modificato || 0), esito: uguale ? 'uguale' : arriva ? 'aggiornato' : 'tenuto' };
    var prima = uguale ? Promise.resolve()
      : arriva ? daParte(qui, v.modificato, '', v.spazio)
      : daParte({ id: v.id, titolo: x.titolo, html: x.html }, x.modificato, 'Da un altro dispositivo', v.spazio);
    return prima.then(function () {
      if (arriva) {
        if (v.spazio !== x.spazio) A.sposta(v.id, x.spazio);
        x.parole = V.quante(x.html);
        A.salva(x, x.html);
        A.aspetto(v.id, x.aspetto);
      }
      /* nessuna scheda si perde: di quelle presenti in tutti e due vale la più recente */
      var mie = A.schede(v.id), una = arriva ? x.schede : mie, altra = arriva ? mie : x.schede;
      var tutte = una.concat(altra.filter(function (s) { return !una.some(function (y) { return y.id === s.id; }); }));
      if (JSON.stringify(tutte) !== JSON.stringify(mie)) A.cambiaSchede(v.id, tutte);
      return esito;
    });
  }
  function accogli(dati) {
    var esiti = [];
    return dati.testi.reduce(function (p, x) {
      return p.then(function () { return unisci(x); }).then(function (e) { esiti.push(e); });
    }, Promise.resolve()).then(function () {
      /* le fonti che ci sono già restano come sono */
      if (dati.fonti.length) A.cambiaFonti(function (l) {
        return l.concat(dati.fonti.filter(function (f) { return !l.some(function (y) { return y.id === f.id; }); }));
      });
      return esiti;
    });
  }
  function racconta(esiti, plurale) {
    function n(e) { return esiti.filter(function (x) { return x.esito === e; }).length; }
    var nuovi = n('nuovo'), agg = n('aggiornato'), tenuti = n('tenuto'), frasi = [];
    if (esiti.length === 1) return { nuovo: 'Testo aperto.', aggiornato: 'Testo aggiornato. La stesura di prima è fra le versioni.', tenuto: 'La stesura di qui è più recente: l’altra è fra le versioni.', uguale: 'È già uguale a quello che hai qui.' }[esiti[0].esito];
    if (nuovi) frasi.push(plurale(nuovi, 'testo aggiunto', 'testi aggiunti'));
    if (agg) frasi.push(plurale(agg, 'aggiornato', 'aggiornati'));
    if (tenuti) frasi.push(plurale(tenuti, 'già più recente qui', 'già più recenti qui'));
    if (!frasi.length) return 'Qui hai già tutto.';
    return frasi.join(', ') + '.' + (agg || tenuti ? ' Le altre stesure sono fra le versioni.' : '');
  }
  window.ScritturaTrasferisci = { pacchetto: pacchetto, interpreta: interpreta, accogli: accogli, racconta: racconta };

  /* ---------- finestra, sul foglio e nella home ---------- */
  var P = window.ScritturaFoglio || window.ScritturaCasa;
  if (!P) return;
  function $(id) { return document.getElementById(id); }
  var finestra = $('finestra-dispositivo'), condividi = $('porta-condividi'), scarica = $('porta-scarica');

  function scelti() {
    var uno = document.querySelector('input[name="porta"]:checked').value === 'uno';
    return A.tutti().filter(function (t) { return !uno || t.id === P.testoId(); });
  }
  function nome() {
    return document.querySelector('input[name="porta"]:checked').value === 'uno' ? P.nomeFile('') : 'Semargine ' + new Date().toLocaleDateString('sv');
  }
  function file() { return new File([pacchetto(scelti())], nome() + '.semargine.txt', { type: 'text/plain' }); }
  function descrivi() {
    var l = scelti(), schede = l.some(function (t) { return A.schede(t.id).length; }), fonti = l.some(function (t) { return t.spazio === 'accademica'; }) && A.fonti().length;
    var con = [schede && 'personaggi e luoghi', fonti && 'fonti'].filter(Boolean).join(', ');
    $('porta-dati').textContent = !l.length ? 'Qui non c’è ancora niente da portare: scrivi qualcosa e torna.'
      : (l.length === 1 ? '«' + (l[0].titolo || 'Senza titolo') + '»' : 'Storie e lavori, ' + P.plurale(l.length, 'testo', 'testi') + ' in tutto') + (con ? ', con ' + con : '') + '.';
    condividi.disabled = scarica.disabled = !l.length;
  }
  var puo = false;
  try { puo = !!navigator.canShare && navigator.canShare({ files: [new File(['a'], 'a.txt', { type: 'text/plain' })] }); } catch (e) { puo = false; }
  condividi.hidden = !puo;
  scarica.className = puo ? 'btn btn-vuoto' : 'btn btn-pieno';

  function mostra() {
    var aperta = document.querySelector('dialog[open]');
    window.ScritturaPassaggi.apri(finestra, aperta || this, prepara);
  }
  function prepara() {
    P.salva();
    var ce = !!A.voce(P.testoId()), uno = document.querySelector('input[name="porta"][value="uno"]');
    uno.disabled = !ce;
    uno.closest('fieldset').hidden = !ce;
    document.querySelector('input[name="porta"][value="' + (ce ? 'uno' : 'tutto') + '"]').checked = true;
    descrivi();
    chiudi();
  }
  [].forEach.call(document.querySelectorAll('input[name="porta"]'), function (r) { r.addEventListener('change', descrivi); });
  $('apri-dispositivo').addEventListener('click', mostra);
  $('chiudi-dispositivo').addEventListener('click', function () { window.ScritturaPassaggi.chiudi(finestra); });
  window.ScritturaPassaggi.segui(finestra);

  function salvaFile() { P.scarica([pacchetto(scelti())], 'application/json', nome() + '.json'); }
  scarica.addEventListener('click', function () { salvaFile(); finestra.close(); P.avvisa('File scaricato. Mandalo all’altro dispositivo e aprilo da lì.'); });
  condividi.addEventListener('click', function () {
    navigator.share({ files: [file()] }).then(function () { finestra.close(); }, function (e) {
      if (e && e.name === 'AbortError') return;
      salvaFile();
      finestra.close();
      P.avvisa('Qui non riesco a condividerlo, quindi l’ho scaricato.');
    });
  });

  function chiudi() { [finestra, $('finestra-testi'), $('finestra-progetto')].forEach(function (f) { if (f && f.open) f.close(); }); }
  [].forEach.call(document.querySelectorAll('[data-apri-file]'), function (campo) {
    campo.addEventListener('change', function () {
      var f = campo.files[0];
      campo.value = '';
      if (!f || !P.salva()) return;
      f.text().then(function (t) { return interpreta(t, f.name); }).then(function (dati) {
        return accogli(dati).then(function (esiti) {
          if (P.arrivati) { chiudi(); P.arrivati(esiti); P.avvisa(racconta(esiti, P.plurale)); return; }
          /* si continua dal più recente dei testi arrivati in questo spazio */
          var qui = esiti.filter(function (e) { return e.spazio === A.spazio; }).sort(function (a, b) { return b.modificato - a.modificato; });
          chiudi();
          if (qui.length) P.apri(qui[0].id);
          else if (!A.voce(P.testoId()) || A.voce(P.testoId()).spazio !== A.spazio) P.apri(null);
          else P.apri(P.testoId());
          var altrove = esiti.length - qui.length, altro = SPAZI[A.spazio === 'creativa' ? 'accademica' : 'creativa'].nome;
          P.avvisa(racconta(esiti, P.plurale) + (altrove ? ' ' + (altrove === esiti.length ? (altrove === 1 ? 'È' : 'Sono') : altrove === 1 ? 'Uno è' : altrove.toLocaleString('it-IT') + ' sono') + ' in ' + altro + '.' : ''));
        }, function () { chiudi(); P.avvisa('Non c’è abbastanza spazio in questo browser per aprirli tutti.'); });
      }).catch(function () { chiudi(); P.avvisa('Non riesco a leggere questo file. Funzionano i .txt e i file creati da Semargine.'); });
    });
  });
})();
