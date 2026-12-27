// Aiuti alla lettura: testo, spazi, carattere, ascolto e parole difficili.
// Si carica nell'<head>, così le scelte valgono prima che la pagina si veda.
// Le scelte restano su questo dispositivo.
(function () {
  'use strict';
  var CHIAVE = 'aldodadone.lettura.v1';
  var radice = document.documentElement;
  var qui = document.currentScript ? document.currentScript.src : '';
  var voce = 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
  // [nome, etichetta, scelte]: etichette e scelte brevi, ogni voce sta su una riga.
  // Le grandezze del testo si mostrano con una A sempre più grande.
  var GRUPPI = [
    ['vista', 'Interfaccia', [['', 'Normale'], ['compatta', 'Compatta']]],
    ['testo', 'Testo', [['piccolo', 'Piccolo', 13], ['', 'Normale', 16], ['grande', 'Grande', 20], ['massimo', 'Massimo', 25]]],
    ['spazi', 'Spazi', [['stretti', 'Stretti'], ['', 'Normali'], ['ampi', 'Ampi']]],
    ['carattere', 'Lettere', [['', 'Del sito'], ['chiaro', 'Più distinte']]],
    ['ascolta', 'Ascolto', [['', 'No'], ['normale', 'Sì'], ['lenta', 'Piano']]],
    ['parole', 'Parole difficili', [['', 'No'], ['si', 'Spiega']]],
    ['moto', 'Animazioni', [['', 'Sì'], ['fermo', 'No']]]
  ];

  var scelte = {};
  try {
    var lette = JSON.parse(localStorage.getItem(CHIAVE) || '{}') || {};
    GRUPPI.forEach(function (g) {
      if (g[2].some(function (v) { return v[0] && v[0] === lette[g[0]]; })) scelte[g[0]] = lette[g[0]];
    });
  } catch (e) { /* senza memoria valgono solo per questa pagina */ }

  function applica() {
    ['vista', 'testo', 'spazi', 'carattere', 'moto'].forEach(function (nome) {
      if (scelte[nome]) radice.dataset[nome] = scelte[nome];
      else delete radice.dataset[nome];
    });
  }
  // i browser dentro altre app spesso non hanno la voce
  if (!voce) delete scelte.ascolta;
  applica();

  // --- ascolto ---
  var SU = '⁰¹²³⁴⁵⁶⁷⁸⁹';
  var GIU = '₀₁₂₃₄₅₆₇₈₉';
  function inInglese(el) {
    var vicino = el && el.closest('[lang]');
    return !!vicino && vicino.lang === 'en';
  }
  function daLeggere(testo, inglese) {
    if (inglese) {
      return testo
        .replace(/10([⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+)/g, function (_, e) {
          return '10 to the ' + e.replace('⁻', 'minus ').replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]/g, function (c) { return SU.indexOf(c); });
        })
        .replace(/²/g, ' squared').replace(/³/g, ' cubed')
        .replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]/g, function (c) { return ' ' + SU.indexOf(c); })
        .replace(/[₀₁₂₃₄₅₆₇₈₉]/g, function (c) { return ' ' + GIU.indexOf(c) + ' '; })
        .replace(/⁺/g, ' plus').replace(/⁻/g, ' minus').replace(/→/g, ' gives ')
        .replace(/·/g, ' times ').replace(/×/g, ' times ').replace(/÷/g, ' divided by ')
        .replace(/−/g, ' minus ').replace(/√/g, ' square root of ').replace(/ = /g, ' equals ')
        .replace(/°C/g, ' degrees').replace(/Ω/g, ' ohms')
        .replace(/\s+/g, ' ').trim();
    }
    return testo
      .replace(/_{2,}/g, ' spazio vuoto ')
      .replace(/10([⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+)/g, function (_, e) {
        return '10 alla ' + e.replace('⁻', 'meno ').replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]/g, function (c) { return SU.indexOf(c); });
      })
      .replace(/([a-zà-ù)])²/g, '$1 al quadrato').replace(/([a-zà-ù)])³/g, '$1 al cubo')
      .replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]/g, function (c) { return ' ' + SU.indexOf(c); })
      .replace(/[₀₁₂₃₄₅₆₇₈₉]/g, function (c) { return ' ' + GIU.indexOf(c) + ' '; })
      .replace(/⁺/g, ' più').replace(/⁻/g, ' meno')
      .replace(/⇌/g, ' in equilibrio con ').replace(/→/g, ' dà ')
      .replace(/·/g, ' per ').replace(/×/g, ' per ').replace(/(\d) : (\d)/g, '$1 diviso $2')
      .replace(/−/g, ' meno ').replace(/√/g, ' radice di ').replace(/ = /g, ' uguale a ')
      .replace(/Δ/g, 'delta ').replace(/°C/g, ' gradi').replace(/Ω/g, ' ohm').replace(/µ/g, 'micro')
      .replace(/5’/g, '5 primo').replace(/3’/g, '3 primo')
      .replace(/\s+/g, ' ').trim();
  }
  var inCorso = null;
  var tenute = []; // alcuni browser perdono le frasi se nessuno le conserva
  function ferma() {
    if (voce) window.speechSynthesis.cancel();
    if (inCorso) {
      inCorso.textContent = inCorso.dataset.nome;
      inCorso = null;
    }
    tenute = [];
  }
  function leggi(bottone, testi, inglese) {
    var eraLui = inCorso === bottone;
    ferma();
    if (eraLui) return;
    inCorso = bottone;
    bottone.textContent = 'Ferma';
    // una frase per volta: quelle lunghe, su alcuni telefoni, si interrompono
    var frasi = [];
    testi.forEach(function (t) {
      frasi = frasi.concat(daLeggere(t, inglese).match(/[^.?!;]+(?:[.?!;](?!\s)[^.?!;]+)*[.?!;]*/g) || []);
    });
    var adatta = window.speechSynthesis.getVoices().filter(function (v) { return (inglese ? /^en/i : /^it/i).test(v.lang); })[0];
    frasi.forEach(function (f, k) {
      var u = new SpeechSynthesisUtterance(f);
      u.lang = inglese ? 'en-GB' : 'it-IT';
      if (adatta) u.voice = adatta;
      u.rate = scelte.ascolta === 'lenta' ? 0.7 : 0.95;
      u.onend = function () { if (k === frasi.length - 1 && inCorso === bottone) ferma(); };
      u.onerror = function () { if (inCorso === bottone) ferma(); };
      tenute.push(u);
      window.speechSynthesis.speak(u);
    });
  }
  function bottoneAscolta(nome, testi) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'ascolta';
    b.lang = 'it';
    b.textContent = b.dataset.nome = nome;
    b.addEventListener('click', function () { leggi(b, testi(), inInglese(b.parentElement)); });
    return b;
  }

  // --- parole difficili ---
  var parole = null;
  function caricaParole() {
    if (!parole) {
      parole = fetch(new URL('../dati/parole.json', qui)).then(function (r) {
        if (!r.ok) throw new Error('parole');
        return r.json();
      }).then(function (voci) {
        return voci.map(function (v) {
          return { nome: v.nome, vuol: v.vuol, cerca: new RegExp('(?<![\\p{L}])(?:' + v.cerca + ')(?![\\p{L}])', 'iu') };
        });
      }).catch(function () { parole = null; return []; });
    }
    return parole;
  }

  // --- sulla domanda ---
  function testo(el) { return el ? el.textContent.replace(/\s+/g, ' ').trim() : ''; }
  function opzioni(scheda) {
    return Array.prototype.map.call(scheda.querySelectorAll('.opzione'), function (o) {
      return testo(o.querySelector('.tasto')) + ': ' + testo(o.lastElementChild) + '.';
    });
  }
  function aggiorna() {
    if (inCorso && !inCorso.isConnected) ferma();
    var domanda = document.querySelector('.esercizio #domanda');
    if (!domanda) return;
    var scheda = domanda.closest('.esercizio');

    var ascolta = scheda.querySelector('.ascolta-domanda');
    if (scelte.ascolta && !ascolta) {
      ascolta = bottoneAscolta('Ascolta', function () { return [testo(domanda)].concat(opzioni(scheda)); });
      ascolta.classList.add('ascolta-domanda');
      domanda.after(ascolta);
    } else if (!scelte.ascolta && ascolta) ascolta.remove();

    var brano = scheda.querySelector('.brano');
    var ascoltaBrano = brano && brano.querySelector('.ascolta');
    if (brano && scelte.ascolta && !ascoltaBrano) {
      brano.append(bottoneAscolta('Ascolta il testo', function () {
        return Array.prototype.map.call(brano.querySelectorAll('p'), testo);
      }));
    } else if (ascoltaBrano && !scelte.ascolta) ascoltaBrano.remove();

    var feedback = scheda.querySelector('.feedback');
    var spiega = feedback && feedback.querySelector('.ascolta');
    if (feedback && scelte.ascolta && !spiega) {
      feedback.append(bottoneAscolta('Ascolta la spiegazione', function () {
        return Array.prototype.filter.call(feedback.children, function (c) { return !c.matches('button'); }).map(testo);
      }));
    } else if (spiega && !scelte.ascolta) spiega.remove();

    var box = scheda.querySelector('.parole');
    if (!scelte.parole) {
      if (box) box.remove();
      return;
    }
    if (box || scheda.dataset.parole) return;
    scheda.dataset.parole = 'si';
    caricaParole().then(function (voci) {
      if (!scheda.isConnected || !scelte.parole) { delete scheda.dataset.parole; return; }
      var tutto = [testo(domanda)].concat(opzioni(scheda)).join(' ');
      var trovate = voci.filter(function (v) { return v.cerca.test(tutto); });
      if (!trovate.length) return;
      var dl = document.createElement('dl');
      dl.className = 'parole';
      dl.setAttribute('aria-label', 'Parole difficili');
      trovate.forEach(function (v) {
        var div = document.createElement('div');
        var dt = document.createElement('dt');
        var dd = document.createElement('dd');
        dt.textContent = v.nome;
        dd.textContent = v.vuol;
        div.append(dt, dd);
        dl.append(div);
      });
      (scheda.querySelector('.ascolta-domanda') || domanda).after(dl);
    });
  }

  // --- pannello ---
  function salvati() {
    try {
      return Object.keys(localStorage).filter(function (k) {
        return /^aldodadone\./.test(k) && !/^aldodadone\.(tema|scrittura)/.test(k);
      }).sort().map(function (k) { return k + localStorage.getItem(k); }).join();
    } catch (e) { return ''; }
  }
  function costruisci() {
    var testata = document.querySelector('.testata');
    var tema = testata && testata.querySelector('.tema');
    if (!tema) return;
    var d = document.createElement('details');
    d.className = 'lettura';
    d.innerHTML = '<summary title="Aiuti alla lettura"><span aria-hidden="true">Aa</span><span class="solo-lettori">Aiuti alla lettura</span></summary>' +
      '<form class="lettura-pannello" data-memoria="no">' + GRUPPI.map(function (g) {
        var etichetta = '<span class="etichetta"' + (g[0] === 'ascolta' && !voce ? '' : ' aria-hidden="true"') + '>' + g[1] + '</span>';
        if (g[0] === 'ascolta' && !voce) {
          return '<fieldset>' + etichetta + '<p>Qui la voce non è disponibile. Apri questa pagina in un browser, per esempio Chrome o Safari.</p></fieldset>';
        }
        return '<fieldset aria-label="' + g[1] + '">' + etichetta + '<div class="scelta-fila">' + g[2].map(function (v) {
          return '<label class="scelta-voce"><input type="radio" name="' + g[0] + '" value="' + v[0] + '"' +
            ((scelte[g[0]] || '') === v[0] ? ' checked' : '') + '><span>' +
            (v[2] ? '<i aria-hidden="true" style="font-size:' + v[2] + 'px">A</i><small class="solo-lettori">' + v[1] + '</small>' : v[1]) + '</span></label>';
        }).join('') + '</div></fieldset>';
      }).join('') + '</form>';
    tema.before(d);
    d.querySelector('form').addEventListener('change', function (ev) {
      if (ev.target.value) scelte[ev.target.name] = ev.target.value;
      else delete scelte[ev.target.name];
      try { localStorage.setItem(CHIAVE, JSON.stringify(scelte)); } catch (e) { /* solo per ora */ }
      if (ev.target.name === 'ascolta') ferma();
      if (ev.target.name === 'parole') {
        Array.prototype.forEach.call(document.querySelectorAll('[data-parole]'), function (s) { delete s.dataset.parole; });
      }
      // la pagina si ridispone sotto gli occhi, senza scatti
      if (/^(vista|testo|spazi|carattere)$/.test(ev.target.name)) window.passaggio('riordina', applica);
      else applica();
      aggiorna();
    });
    d.querySelector('form').addEventListener('submit', function (ev) { ev.preventDefault(); });
    document.addEventListener('click', function (ev) { if (d.open && !d.contains(ev.target)) d.open = false; });
    d.addEventListener('keydown', function (ev) {
      if (ev.key !== 'Escape' || !d.open) return;
      d.open = false;
      d.querySelector('summary').focus();
    });

    var palco = document.getElementById('palco');
    if (palco) {
      new MutationObserver(aggiorna).observe(palco, { childList: true, subtree: true });
      aggiorna();
    }
    window.addEventListener('pagehide', ferma);
    // tornando indietro il browser può rimettere la pagina com'era: se intanto
    // progressi o scelte sono cambiati, si rilegge tutto
    var firma = '';
    window.addEventListener('pagehide', function () { firma = salvati(); });
    window.addEventListener('pageshow', function (ev) { if (ev.persisted && firma !== salvati()) location.reload(); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', costruisci);
  else costruisci();
})();
