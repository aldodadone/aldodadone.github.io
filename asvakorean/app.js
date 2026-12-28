/* asvakorean., il corso di coreano. © 2026 Aldo Dadone, contenuti CC BY-NC-SA 4.0 */
(function () {
  'use strict';
  var VER = '202612282400';
  var CHIAVE_PROG = 'asvakorean-progresso', CHIAVE_IMP = 'asvakorean-impostazioni';
  var HANGUL = /[\u1100-\u11FF\u3130-\u318F\uAC00-\uD7AF]/;

  /* ---------- piccoli aiuti ---------- */
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function langAttr(s) { return HANGUL.test(String(s)) ? ' lang="ko"' : ''; }
  function koHTML(s) { return '<span lang="ko" class="ko">' + esc(s) + '</span>'; }
  function clipAttr(clip) { return (clip && haClip(clip)) ? ' data-clip="' + esc(clip) + '"' : ''; }
  function parlaBtn(testo, etichetta, clip) {
    return '<button type="button" class="parla" data-parla="' + esc(testo) + '"' + clipAttr(clip) + ' aria-label="Ascolta: ' + esc(testo) + '">' +
      svg('audio') + (etichetta ? '<span>' + esc(etichetta) + '</span>' : '') + '</button>';
  }
  function parlaLenta(testo, clip) {
    return '<button type="button" class="parla parla-lenta" data-parla="' + esc(testo) + '"' + clipAttr(clip) + ' data-lenta aria-label="Ascolta lentamente: ' + esc(testo) + '">Lentamente</button>';
  }
  /* audio registrato (MP3) quando c’è; altrimenti voce del browser */
  function haClip(id) { return !!(id && window.VOCE && window.VOCE.indexOf(id) !== -1); }
  function clipURL(id) { return 'voce/' + id + '.mp3?v=' + VER; }
  function clipDiChiave(chiave) {
    var p = String(chiave).split(':');
    if (p[0] === 'hangul') return 'h-' + p[1] + '-e' + String(p[2] || '').replace(/^e/, '');
    if (!CORSO().unita || !CORSO().unita[p[0]]) return '';
    return 'u-' + p[0] + '-e' + String(p[1] || '').replace(/^e/, '');
  }
  /* luoghi del viaggio, mappa e cartoline */
  function LUOGHI() { return window.LUOGHI || { elenco: {}, intro: '', nota: '' }; }
  function luogoDi(id) { return LUOGHI().elenco[id] || null; }
  function numeroUnita(id) { return tuttiIds().indexOf(id) + 1; }
  function dataBreve(g) {
    var d = new Date(g * 86400000), m = ['gennaio', 'febbraio', 'marzo', 'aprile', 'maggio', 'giugno', 'luglio', 'agosto', 'settembre', 'ottobre', 'novembre', 'dicembre'];
    return d.getUTCDate() + ' ' + m[d.getUTCMonth()] + ' ' + d.getUTCFullYear();
  }
  function controllaCartolina(id) {
    if (!luogoDi(id) || P.cartoline[id] || contaSezioni(id) < ID_SEZ.length) return false;
    P.cartoline[id] = oggi();
    salvaP();
    return true;
  }
  function romHTML(s) { return s ? '<span class="rom" lang="ko-Latn">' + esc(s) + '</span>' : ''; }

  var IC = {
    audio: '<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    indietro: '<path d="M14.5 6l-6 6 6 6"/>',
    avanti: '<path d="M9.5 6l6 6-6 6"/>',
    sole: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M18.7 5.3l-1.8 1.8M7.1 16.9l-1.8 1.8"/>',
    libro: '<path d="M12 7c-2-1.6-5-2-8-1.5v12c3-.5 6-.1 8 1.5 2-1.6 5-2 8-1.5v-12c-3-.5-6-.1-8 1.5zM12 7v12"/>',
    regole: '<path d="M5 7h9M18 7h1M5 17h1M10 17h9"/><circle cx="16" cy="7" r="2.2"/><circle cx="8" cy="17" r="2.2"/>',
    parole: '<path d="M4 18L8.5 6 13 18M5.5 14h6"/><circle cx="17.5" cy="15" r="3"/><path d="M20.5 11.5V18"/>',
    occhio: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>',
    penna: '<path d="M5 19l1-4L16.5 4.5l3 3L9 18z"/><path d="M14.5 6.5l3 3"/>',
    matita: '<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8 9h8M8 13h8M8 17h5"/>',
    stella: '<path d="M12 3.5l2.6 5.5 6 .8-4.4 4.2 1.1 6L12 17.1 6.7 20l1.1-6L3.4 9.8l6-.8z"/>',
    diz: '<path d="M5 4.5h10a3 3 0 0 1 3 3V20H8a3 3 0 0 1-3-3z"/><path d="M5 17a3 3 0 0 1 3-3h10M9 8.5h5M9 12h3"/>',
    cultura: '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c3 3 3 14 0 17M12 3.5c-3 3-3 14 0 17"/>',
    esame: '<path d="M7 4h10a2 2 0 0 1 2 2v14l-7-3.5L5 20V6a2 2 0 0 1 2-2z"/><path d="M9 9h6M9 12.5h4"/>',
    guida: '<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5M12 7.8v.4"/>',
    freccia: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    stop: '<rect x="6.5" y="6.5" width="11" height="11" rx="2"/>',
    ripasso: '<path d="M19.5 12a7.5 7.5 0 1 1-2.2-5.3"/><path d="M19.5 4.5v4h-4"/>',
    offline: '<path d="M12 4v11M7.5 10.5L12 15l4.5-4.5M5 19.5h14"/>',
    mappa: '<path d="M12 21s6.5-6 6.5-11a6.5 6.5 0 1 0-13 0C5.5 15 12 21 12 21z"/><circle cx="12" cy="10" r="2.3"/>'
  };
  function svg(nome) { return '<svg class="i" viewBox="0 0 24 24" aria-hidden="true">' + (IC[nome] || '') + '</svg>'; }

  /* ---------- memoria ---------- */
  function leggiJSON(chiave, base) {
    try { var v = JSON.parse(localStorage.getItem(chiave) || 'null'); return (v && typeof v === 'object') ? v : base; } catch (e) { return base; }
  }
  var CHIAVI_P = ['sez', 'es', 'prove', 'esami', 'scritti', 'rip', 'err', 'cartoline'];
  function normalizzaP(obj) {
    var q = (obj && typeof obj === 'object') ? obj : {}, out = {};
    CHIAVI_P.forEach(function (k) { out[k] = (q[k] && typeof q[k] === 'object') ? q[k] : {}; });
    return out;
  }
  var P = normalizzaP(leggiJSON(CHIAVE_PROG, {}));
  var tSalva = null;
  function salvaP() {
    clearTimeout(tSalva);
    tSalva = setTimeout(function () { try { localStorage.setItem(CHIAVE_PROG, JSON.stringify(P)); } catch (e) {} }, 120);
  }
  function salvaPSubito() { clearTimeout(tSalva); try { localStorage.setItem(CHIAVE_PROG, JSON.stringify(P)); } catch (e) {} }

  /* ripasso nel tempo: sbagliato → domani; giusto → 2, 5, 12, 30, 75 giorni */
  var INTERVALLI = [2, 5, 12, 30, 75];
  function oggi() { var d = new Date(); return Math.floor((d.getTime() - d.getTimezoneOffset() * 60000) / 86400000); }
  function pianifica(chiave, ok) {
    var o = oggi(), cur = P.rip[chiave];
    if (ok) {
      var g = cur ? Math.min((cur.g || 0) + 1, INTERVALLI.length - 1) : 0;
      P.rip[chiave] = { g: g, d: o + INTERVALLI[g] };
      delete P.err[chiave];
    } else {
      P.rip[chiave] = { g: 0, d: o + 1 };
      P.err[chiave] = { n: ((P.err[chiave] && P.err[chiave].n) || 0) + 1 };
    }
    salvaP();
  }
  function dovuti() { var o = oggi(); return Object.keys(P.rip).filter(function (k) { return P.rip[k] && P.rip[k].d <= o; }); }
  function contaErrori() { return Object.keys(P.err).length; }
  function prossimoPasso() {
    var c = CORSO(), ids = tuttiIds();
    for (var i = 0; i < ids.length; i++) {
      for (var j = 0; j < SEZIONI.length; j++) {
        if (!P.sez[ids[i] + ':' + SEZIONI[j].id]) return { id: ids[i], sez: SEZIONI[j], m: c.unita[ids[i]] || {} };
      }
    }
    return null;
  }

  var IMP0 = { tema: 'auto', velocita: 1, romanizzazione: true, testo: 100, leggibile: false, interlinea: false, contrasto: false, movimento: true, autoAudio: true, traduzioni: true };
  var IMP = Object.assign({}, IMP0, leggiJSON(CHIAVE_IMP, {}));
  function salvaIMP() { try { localStorage.setItem(CHIAVE_IMP, JSON.stringify(IMP)); } catch (e) {} }

  /* ---------- tema, condiviso con il resto del sito ---------- */
  function temaEffettivo() {
    if (IMP.tema === 'chiaro') return 'light';
    if (IMP.tema === 'scuro') return 'dark';
    var g = null; try { g = localStorage.getItem('aldodadone.tema'); } catch (e) {}
    if (g === 'scuro') return 'dark';
    if (g === 'chiaro') return 'light';
    return null;
  }
  function applicaTema() {
    var t = temaEffettivo(), h = document.documentElement;
    if (t) h.dataset.theme = t; else delete h.dataset.theme;
    h.classList.toggle('senza-rom', IMP.romanizzazione === false);
    h.classList.toggle('senza-it', IMP.traduzioni === false);
    h.classList.toggle('leggibile', !!IMP.leggibile);
    h.classList.toggle('interlinea', !!IMP.interlinea);
    h.classList.toggle('contrasto', !!IMP.contrasto);
    h.classList.toggle('fermo', IMP.movimento === false);
    h.dataset.testo = String(IMP.testo || 100);
    $$('[data-toggle-it]').forEach(function (b) { b.textContent = IMP.traduzioni === false ? 'Mostra l’italiano' : 'Nascondi l’italiano'; });
    sincronizzaImp();
  }
  function sincronizzaImp() {
    $$('[data-imp]').forEach(function (b) {
      var k = b.getAttribute('data-imp'), cur = IMP[k];
      if (typeof cur === 'boolean') cur = cur ? 'true' : 'false';
      b.setAttribute('aria-pressed', String(cur) === b.getAttribute('data-val') ? 'true' : 'false');
    });
  }
  function itToggleBtn() {
    return '<button type="button" class="b2 imp-it" data-toggle-it>' + (IMP.traduzioni === false ? 'Mostra l’italiano' : 'Nascondi l’italiano') + '</button>';
  }
  function temaMostrato() {
    var t = document.documentElement.dataset.theme;
    if (t) return t;
    return (window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches) ? 'dark' : 'light';
  }

  /* ---------- voce del browser (coreano, ko-KR) ---------- */
  var voci = [], voceKo = null, avvisoVisto = false;
  function caricaVoci() {
    if (!('speechSynthesis' in window)) { aggiornaAvvisiVoce(); return; }
    try { voci = speechSynthesis.getVoices() || []; } catch (e) { voci = []; }
    voceKo = voci.filter(function (v) { return /^ko([-_]|$)/i.test(v.lang || ''); })
      .sort(function (a, b) { return (/KR/i.test(b.lang || '') ? 1 : 0) - (/KR/i.test(a.lang || '') ? 1 : 0); })[0] || null;
    aggiornaAvvisiVoce();
  }
  function avvisoVoceHTML() { return '<p class="avviso-voce" hidden></p>'; }
  function aggiornaAvvisiVoce() {
    var senzaAPI = !('speechSynthesis' in window);
    var manca = !senzaAPI && voci.length > 0 && !voceKo;
    $$('.avviso-voce').forEach(function (el) {
      if (senzaAPI) { el.hidden = false; el.innerHTML = 'Questo browser non può leggere i testi senza audio registrato. Gli audio MP3 del corso funzionano lo stesso; le parole restano leggibili con la romanizzazione.'; }
      else if (manca) { el.hidden = false; el.innerHTML = 'Su questo dispositivo non c’è una voce coreana (ko-KR): gli audio MP3 del corso funzionano lo stesso, mentre gli altri testi usano la voce del browser e possono leggere male il coreano. <a href="#/guida">Come aggiungere una voce coreana</a>.'; }
      else { el.hidden = true; el.innerHTML = ''; }
    });
  }
  function mostraAvviso(testo) {
    var v = $('#avviso-toast');
    if (!v) { v = document.createElement('div'); v.id = 'avviso-toast'; v.className = 'avviso-toast'; v.setAttribute('role', 'status'); document.body.appendChild(v); }
    v.textContent = testo; v.hidden = false;
    clearTimeout(mostraAvviso.t); mostraAvviso.t = setTimeout(function () { v.hidden = true; }, 5200);
  }
  var audioEl = null;
  function fermaAudio() {
    if (!audioEl) return;
    audioEl.onended = null; audioEl.onerror = null;
    try { audioEl.pause(); audioEl.currentTime = 0; } catch (e) {}
    audioEl.removeAttribute('src');
  }
  function suonaClip(id, lenta, fine) {
    var a = audioEl || (audioEl = new Audio());
    var finito = false;
    function chiudi(ok) { if (finito) return; finito = true; a.onended = a.onerror = null; if (fine) fine(ok); }
    a.onended = function () { chiudi(true); };
    a.onerror = function () { chiudi(false); };
    a.src = clipURL(id);
    a.playbackRate = lenta ? 0.65 : (IMP.velocita || 1);
    var p = a.play();
    if (p && p.catch) p.catch(function () { chiudi(false); });
  }
  function parla(testo, lenta, clip) {
    if (clip && haClip(clip)) { fermaSeq(); suonaClip(clip, lenta); return; }
    if (!('speechSynthesis' in window)) { mostraAvviso('Questo browser non può leggere il testo ad alta voce. Gli audio MP3 del corso funzionano lo stesso.'); return; }
    fermaSeq();
    if (!voceKo) caricaVoci();
    try { speechSynthesis.cancel(); } catch (e) {}
    var u = new SpeechSynthesisUtterance(testo);
    u.lang = 'ko-KR';
    if (voceKo) u.voice = voceKo;
    var base = (IMP.velocita || 1);
    u.rate = lenta ? 0.6 : base;
    try { speechSynthesis.speak(u); } catch (e) { mostraAvviso('La voce non parte su questo dispositivo.'); }
    if (voci.length > 0 && !voceKo && !avvisoVisto) { avvisoVisto = true; mostraAvviso('Nessuna voce coreana (ko-KR) trovata: il testo può essere letto male. Vedi la Guida.'); }
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-parla]');
    if (!b) return;
    parla(b.getAttribute('data-parla'), b.hasAttribute('data-lenta'), b.getAttribute('data-clip'));
  });

  /* ascolto di più frasi di seguito, con la frase in lettura evidenziata */
  var seqN = 0;
  function fermaSeq() {
    seqN++;
    fermaAudio();
    try { if ('speechSynthesis' in window) speechSynthesis.cancel(); } catch (e) {}
    $$('.in-ascolto').forEach(function (n) { n.classList.remove('in-ascolto'); });
    $$('[data-sequenza][aria-pressed="true"]').forEach(function (b) {
      b.setAttribute('aria-pressed', 'false');
      b.innerHTML = svg('audio') + '<span>' + esc(b.getAttribute('data-eti') || 'Ascolta tutto') + '</span>';
    });
  }
  function leggiSequenza(nodi, btn) {
    if (!nodi.length) return;
    fermaSeq();
    var mio = seqN;
    if (!voceKo && 'speechSynthesis' in window) caricaVoci();
    btn.setAttribute('aria-pressed', 'true');
    btn.innerHTML = svg('stop') + '<span>Ferma</span>';
    var i = 0;
    function passo() {
      if (mio !== seqN) return;
      if (i >= nodi.length) { fermaSeq(); return; }
      var n = nodi[i++], testo = n.getAttribute('data-ko') || n.textContent, clip = n.getAttribute('data-clip');
      n.classList.add('in-ascolto');
      try { n.scrollIntoView({ block: 'center', behavior: IMP.movimento === false ? 'auto' : 'smooth' }); } catch (e) {}
      var dopo = function (ok) { if (mio !== seqN) return; n.classList.remove('in-ascolto'); if (ok === false) { fermaSeq(); return; } passo(); };
      if (clip && haClip(clip)) { suonaClip(clip, false, dopo); return; }
      if (!('speechSynthesis' in window)) { dopo(false); return; }
      var u = new SpeechSynthesisUtterance(testo);
      u.lang = 'ko-KR';
      if (voceKo) u.voice = voceKo;
      u.rate = IMP.velocita || 1;
      u.onend = function () { dopo(true); };
      u.onerror = function () { dopo(true); };
      try { speechSynthesis.speak(u); } catch (e) { dopo(false); }
    }
    passo();
  }
  document.addEventListener('click', function (e) {
    var s = e.target.closest('[data-sequenza]');
    if (!s) return;
    if (s.getAttribute('aria-pressed') === 'true') { fermaSeq(); return; }
    leggiSequenza($$(s.getAttribute('data-sequenza')), s);
  });
  if ('speechSynthesis' in window) {
    try { speechSynthesis.addEventListener('voiceschanged', caricaVoci); } catch (e) {}
  }

  /* ---------- caricamento dei file su richiesta ---------- */
  var caricati = {};
  function caricaScript(src) {
    if (caricati[src]) return caricati[src];
    caricati[src] = new Promise(function (res, rej) {
      var s = document.createElement('script');
      s.src = src;
      s.onload = function () { res(); };
      s.onerror = function () { caricati[src] = null; rej(new Error('file non trovato')); };
      document.head.appendChild(s);
    });
    return caricati[src];
  }
  function caricaUnita(id) {
    window.UNITA = window.UNITA || {};
    if (window.UNITA[id]) return Promise.resolve(window.UNITA[id]);
    return caricaScript('unita/' + id + '.js?v=' + VER).then(function () { return window.UNITA[id]; });
  }

  /* ---------- utilità ---------- */
  function seme(str) { var h = 2166136261; str = String(str); for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function generatore(seed) {
    var s = seed >>> 0;
    return function () { s = (s + 0x6D2B79F5) >>> 0; var t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }
  function mescola(arr, seed) {
    var a = arr.slice(), r = generatore(seed), i, j, t;
    for (i = a.length - 1; i > 0; i--) { j = Math.floor(r() * (i + 1)); t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  function normalizza(s) { return String(s || '').normalize('NFC').trim().replace(/\s+/g, ' ').replace(/[.?!,。？！]+$/, '').trim(); }
  function perc(n, tot) { return tot ? Math.round(n / tot * 100) : 0; }

  var SEZIONI = [
    { id: 'lez', nome: 'Lezione', icona: 'libro', desc: 'Dialoghi e testi con traduzione e voce' },
    { id: 'gram', nome: 'Grammatica', icona: 'regole', desc: 'Regole, tabelle ed esempi' },
    { id: 'voc', nome: 'Vocabolario', icona: 'parole', desc: 'Parole, esempi e voce' },
    { id: 'lett', nome: 'Lettura', icona: 'occhio', desc: 'Lettura graduata con glossario' },
    { id: 'scritta', nome: 'Scrittura', icona: 'penna', desc: 'Consegna, frasi utili e il tuo testo' },
    { id: 'esercizi', nome: 'Esercizi', icona: 'matita', desc: 'Esercizi interattivi con correzione' },
    { id: 'prova', nome: 'Prova finale', icona: 'stella', desc: 'Domande ripescate dall’unità, con esito' }
  ];
  var ID_SEZ = SEZIONI.map(function (s) { return s.id; });

  function CORSO() { return window.CORSO || { livelli: [], unita: {} }; }
  function tuttiIds() { var ids = []; CORSO().livelli.forEach(function (l) { l.unita.forEach(function (id) { ids.push(id); }); }); return ids; }
  function livelloDi(id) { var r = null; CORSO().livelli.forEach(function (l) { if (l.unita.indexOf(id) !== -1) r = l; }); return r; }
  function contaSezioni(id) { var n = 0; ID_SEZ.forEach(function (s) { if (P.sez[id + ':' + s]) n++; }); return n; }
  function totaleSezioni() { return tuttiIds().length * ID_SEZ.length; }
  function fatteSezioni() { return tuttiIds().reduce(function (a, id) { return a + contaSezioni(id); }, 0); }

  /* ---------- montaggio delle viste ---------- */
  function barra(opts) {
    opts = opts || {};
    return '<div class="barra">' +
      (opts.indietro ? '<a class="tondo" href="' + opts.indietro + '" aria-label="' + esc(opts.indietroLabel || 'Torna indietro') + '">' + svg('indietro') + '</a>' : '') +
      '<p class="mk">' + (opts.titolo || '<i>asvakorean.</i>') + '</p>' +
      (opts.quando ? '<span class="quando">' + esc(opts.quando) + '</span>' : '') +
      (opts.mappa ? '<a class="tondo tondo-mappa" href="#/mappa" aria-label="Apri la mappa del viaggio" title="Mappa del viaggio">' + svg('mappa') + '</a>' : '') +
      '<button type="button" class="tondo" data-tema aria-label="Cambia il tema chiaro o scuro" title="Cambia il tema chiaro o scuro">' + svg('sole') + '</button>' +
      '</div>';
  }
  function pagina(html) { $('#casa').innerHTML = html; }
  function vaiInCima() { try { window.scrollTo({ top: 0, behavior: 'instant' }); } catch (e) { window.scrollTo(0, 0); } }

  var primaVolta = true;
  function disegna() {
    var r = (location.hash || '').replace(/^#\/?/, '').replace(/\/+$/, '');
    var p = r ? r.split('/') : [];
    if (!primaVolta) vaiInCima();
    if (p[0] === 'hangul') return vistaHangul(p[1]);
    if (p[0] === 'unita') return vistaUnita(p[1], p[2]);
    if (p[0] === 'esame') return vistaEsame(p[1]);
    if (p[0] === 'dizionario') return vistaDizionario();
    if (p[0] === 'letture') return vistaLetture();
    if (p[0] === 'ripasso') return vistaRipasso(p[1] === 'errori');
    if (p[0] === 'mappa') return vistaMappa();
    if (p[0] === 'cultura') return vistaCultura();
    if (p[0] === 'guida') return vistaGuida();
    if (p.length === 0) return vistaCasa();
    vistaNonTrovata();
    primaVolta = false;
    try { var h = $('#casa h1'); if (h && location.hash) h.focus({ preventScroll: true }); } catch (e) {}
  }
  function titoloDoc(t) { document.title = t ? t + ' · asvakorean.' : 'asvakorean. · Coreano dall’A1 al C1'; }

  /* ============================================================
     PAGINA INIZIALE
     ============================================================ */
  function vistaCasa() {
    titoloDoc('');
    var c = CORSO();
    var tot = totaleSezioni(), fatte = fatteSezioni();
    var hg = window.HANGUL ? window.HANGUL.lezioni : [];
    var hgFat = hg.filter(function (h) { return lezioneHangulFatta(h.id); }).length;
    var inizio = fatte === 0 && hgFat === 0;
    var pp = inizio ? null : prossimoPasso();
    var bottoniEro = '<div class="ero-bottoni">' + (inizio
      ? '<a class="b1" href="#/hangul">Comincia dall’Hangul ' + svg('avanti') + '</a><a class="b2" href="#livelli">Guarda i livelli</a>'
      : pp ? '<a class="b1" href="#/unita/' + pp.id + '/' + pp.sez.id + '">Continua: ' + esc(pp.sez.nome) + ' · ' + esc(pp.m.titolo || pp.id) + ' ' + svg('avanti') + '</a><a class="b2" href="#/hangul">Alfabeto Hangul</a><a class="b2" href="#livelli">Guarda i livelli</a>'
      : '<a class="b1" href="#/ripasso">Vai al ripasso ' + svg('avanti') + '</a><a class="b2" href="#livelli">Guarda i livelli</a>') + '</div>';
    var due = dovuti().length, errN = contaErrori();
    var ripassoBox = (due || errN) ? '<section class="ripasso-box" aria-labelledby="t-rip"><div class="rip-t"><p class="occhiello">Ripasso</p><h2 id="t-rip">' +
      (due ? 'Ripasso di oggi: ' + due + (due === 1 ? ' esercizio' : ' esercizi') : 'Ripasso degli errori') + '</h2><p>' +
      (due ? 'Rispondi agli esercizi che tornano oggi. Se sbagli tornano domani; se indovini tornano più tardi.' : 'Oggi non ci sono esercizi in scadenza. Puoi rifare quelli che hai sbagliato.') + '</p></div><div class="rip-az">' +
      (due ? '<a class="b1" href="#/ripasso">Inizia il ripasso ' + svg('avanti') + '</a>' : '') +
      (errN ? '<a class="b2" href="#/ripasso/errori">' + svg('ripasso') + 'Ripassa gli errori (' + errN + ')</a>' : '') + '</div></section>' : '';
    var html = barra({ mappa: true }) + '<header class="ero"><div class="dentro">' +
      '<p class="occhiello">Corso di coreano · A1–C1</p>' +
      '<h1>asva<i>korean</i>.</h1>' +
      '<p class="ko-sott" lang="ko">한국어를 배워요</p>' +
      '<p class="lead">Il coreano standard di Seoul, spiegato in italiano. Si parte dall’alfabeto Hangul e si arriva a leggere, scrivere e argomentare. Gratis, senza account, con i progressi salvati sul tuo dispositivo.</p>' +
      bottoniEro +
      '<p class="stato-avanzamento"><b>' + fatte + ' di ' + tot + ' sezioni</b> completate nelle unità · <b>' + hgFat + ' di ' + hg.length + '</b> lezioni Hangul</p>' +
      '</div></header>' +
      '<div class="in1">' + ripassoBox +
      '<section class="blocco" aria-labelledby="t-hg"><h2 id="t-hg">1. Prima di tutto: l’alfabeto Hangul</h2>' +
      '<p class="intro">Tre lezioni brevi con esercizi. Senza le lettere non si legge niente: partiamo da qui, come si fa a scuola. Si può fare anche prima di aprire il livello A1.</p>' +
      '<div class="indice-h">' + hg.map(function (h, i) {
        var f = lezioneHangulFatta(h.id);
        return '<a href="#/hangul/' + h.id + '"' + (f ? ' class="fatta"' : '') + '><span class="n" aria-hidden="true">' + (f ? '✓' : (i + 1)) + '</span><span><b>' + esc(h.titolo) + '</b><small>' + esc(h.sottotitolo) + (f ? ' · fatta' : '') + '</small></span></a>';
      }).join('') + '</div>' +
      '<p class="nota-pronta">Nell’alfabeto: vocali e consonanti, batchim (la consonante finale) e le regole di pronuncia che servono per leggere bene.</p>' +
      '</section>' +
      '<section class="blocco" id="livelli" aria-labelledby="t-liv"><h2 id="t-liv">2. Il percorso: dal livello A1 al C1</h2>' +
      '<p class="intro">Ogni unità ha sette tappe: lezione, grammatica, vocabolario, lettura, scrittura, esercizi e prova finale. Ogni unità è anche una tappa del viaggio in Corea: <a href="#/mappa">apri la mappa</a>.</p>' +
      c.livelli.map(function (l) {
        var done = l.unita.reduce(function (a, id) { return a + contaSezioni(id); }, 0);
        var totL = l.unita.length * ID_SEZ.length;
        var pc = perc(done, totL);
        return '<div class="livello"><div class="lv-testa"><span class="lv-id">' + esc(l.id) + '</span><div><h3>' + esc(l.titolo) + '</h3><p>' + esc(l.desc) + '</p></div><span class="lv-prog' + (pc === 100 ? ' fatto' : '') + '">' + pc + '%</span></div>' +
          '<div class="av' + (pc === 100 ? ' completo' : '') + '" role="progressbar" aria-label="Avanzamento ' + esc(l.id) + '" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + pc + '"><i style="transform:scaleX(' + (pc / 100) + ')"></i></div>' +
          '<div class="unita">' + l.unita.map(function (id) {
            var m = c.unita[id] || {};
            var f = contaSezioni(id), pcU = perc(f, ID_SEZ.length);
            return '<a class="unita-c' + (f === ID_SEZ.length ? ' fatta' : '') + '" href="#/unita/' + id + '"><span class="u-n">' + esc(m.n || '') + '</span><span class="u-t"><b>' + esc(m.titolo || id) + '</b><small lang="ko">' + esc(m.titoloKo || '') + '</small><em>' + f + ' di ' + ID_SEZ.length + ' sezioni</em></span><span class="u-av" aria-hidden="true"><i style="transform:scaleX(' + (pcU / 100) + ')"></i></span></a>';
          }).join('') + (l.presto || []).map(function (p) {
            return '<div class="unita-c presto"><span class="u-n">' + esc(p.n) + '</span><span class="u-t"><b>' + esc(p.titolo) + '</b><small>In preparazione' + (p.nota ? ' · ' + esc(p.nota) : '') + '</small></span></div>';
          }).join('') + '</div></div>';
      }).join('') +
      '</section>' +
      '<section class="blocco" aria-labelledby="t-oltre"><h2 id="t-oltre">3. Oltre le unità</h2>' +
      '<div class="carte">' +
      '<a class="carta" href="#/mappa"><span class="q">' + svg('mappa') + '</span><h3>La mappa del viaggio</h3><p>Diciotto tappe in diciotto luoghi della Corea, dal primo giorno a Seul all’ultimo a Mokpo. Con le cartoline raccolte.</p><span class="vai">Apri la mappa</span></a>' +
      '<a class="carta" href="#/esame"><span class="q">' + svg('esame') + '</span><h3>Esami e prove di livello</h3><p>Come funziona il TOPIK, le prove di livello A1–C1 del corso ed esempi di prove.</p><span class="vai">Vai agli esami</span></a>' +
      '<a class="carta" href="#/dizionario"><span class="q">' + svg('diz') + '</span><h3>Dizionario coreano–italiano</h3><p>Tutte le parole del corso, con romanizzazione, traduzione ed esempi. Cerca in coreano, romano o italiano.</p><span class="vai">Cerca una parola</span></a>' +
      '<a class="carta" href="#/letture"><span class="q">' + svg('libro') + '</span><h3>Letture e letteratura</h3><p>Letture graduate nelle unità e tre testi della tradizione coreana liberi da diritti, con traduzione e note.</p><span class="vai">Leggi i testi</span></a>' +
      '<a class="carta" href="#/cultura"><span class="q">' + svg('cultura') + '</span><h3>Cultura coreana</h3><p>Hangul, onorifici, tavola, feste, scuola e onda coreana: schede brevi per capire meglio la lingua.</p><span class="vai">Apri le schede</span></a>' +
      '<a class="carta" href="#/guida"><span class="q">' + svg('guida') + '</span><h3>Guida e impostazioni</h3><p>Tema, voce, accessibilità, ripasso, codice dei progressi, uso offline e stato dei contenuti.</p><span class="vai">Apri la guida</span></a>' +
      '</div>' +
      '<p class="nota-pronta">Contenuti didattici: © 2026 Aldo Dadone, licenza CC BY-NC-SA 4.0. I testi letterari sono di pubblico dominio (vedi <a href="#/letture">Letture</a>).</p>' +
      '</div>';
    pagina(html);
    aggiornaAvvisiVoce();
    primaVolta = false;
  }

  /* ============================================================
     HANGUL
     ============================================================ */
  function lezioneHangulFatta(id) { return !!(P.sez['hangul:' + id + ':testo'] && P.sez['hangul:' + id + ':esercizi']); }
  function vistaHangul(id) {
    var H = window.HANGUL;
    if (!H) { vistaNonTrovata(); return; }
    if (!id) {
      titoloDoc('Alfabeto Hangul');
      var fatte = H.lezioni.filter(function (h) { return lezioneHangulFatta(h.id); }).length;
      var html = barra({ indietro: '#/', indietroLabel: 'Torna alla pagina iniziale' }) +
        '<div class="in1"><header class="testata"><p class="occhiello">Alfabeto · 한글</p><h1>L’alfabeto Hangul</h1>' +
        '<p class="sott">' + esc(H.intro) + '</p></header>' +
        '<div class="riepilogo"><span>Lezioni fatte: <b>' + fatte + ' di ' + H.lezioni.length + '</b></span></div>' +
        '<div class="indice-h">' + H.lezioni.map(function (h, i) {
          var f = lezioneHangulFatta(h.id);
          return '<a href="#/hangul/' + h.id + '"' + (f ? ' class="fatta"' : '') + '><span class="n" aria-hidden="true">' + (f ? '✓' : (i + 1)) + '</span><span><b>' + esc(h.titolo) + '</b><small>' + esc(h.sottotitolo) + ' · ' + h.esercizi.length + ' esercizi' + (f ? ' · fatta' : '') + '</small></span></a>';
        }).join('') + '</div>' +
        '<section class="blocco"><h2>Tavola rapida</h2><p class="intro">Per ripassare: vocali semplici, consonanti di base e i sette suoni finali (batchim). Tocca una riga nelle lezioni per sentirne la pronuncia.</p>' +
        '<h3 style="font-size:17px;margin-top:12px">Vocali semplici (10)</h3><div class="griglia-suoni">' +
        H.rapida.vocali.map(function (s) { return '<div class="suono"><span class="ko" lang="ko">' + esc(s.ko) + '</span><span class="rom">' + esc(s.rom) + '</span></div>'; }).join('') + '</div>' +
        '<h3 style="font-size:17px;margin-top:18px">Consonanti di base (14)</h3><div class="griglia-suoni">' +
        H.rapida.consonanti.map(function (s) { return '<div class="suono"><span class="ko" lang="ko">' + esc(s.ko) + '</span><span class="rom">' + esc(s.rom) + '</span></div>'; }).join('') + '</div>' +
        '<h3 style="font-size:17px;margin-top:18px">Batchim: i 7 suoni finali</h3><div class="griglia-suoni">' +
        H.rapida.batchim.map(function (s) { return '<div class="suono"><span class="ko" lang="ko">' + esc(s.ko) + '</span><span class="rom">' + esc(s.rom) + '</span></div>'; }).join('') + '</div>' +
        '</section></div>';
      pagina(html); aggiornaAvvisiVoce(); primaVolta = false; return;
    }
    var h = H.lezioni.filter(function (x) { return x.id === id; })[0];
    if (!h) { vistaNonTrovata(); return; }
    titoloDoc(h.titolo);
    var fatta = !!P.sez['hangul:' + h.id + ':testo'];
    var hp = 0;
    var corpo = h.parti.map(function (p) {
      var s = '<section class="parte"><h2>' + esc(p.titolo) + '</h2><div class="corpo">' + p.testo.map(function (t) { return '<p>' + t + '</p>'; }).join('') + '</div>';
      if (p.tabella) {
        s += '<div class="tvs"><table class="tv"><thead><tr>' + p.tabella.cap.map(function (c) { return '<th scope="col">' + esc(c) + '</th>'; }).join('') + '</tr></thead><tbody>' +
          p.tabella.righe.map(function (r) { return '<tr>' + r.map(function (c, i) { return (i === 0 ? '<th scope="row"' : '<td') + (HANGUL.test(c) ? ' lang="ko"' : '') + '>' + esc(c) + (i === 0 ? '</th>' : '</td>'); }).join('') + '</tr>'; }).join('') +
          '</tbody></table></div>';
      }
      if (p.parole && p.parole.length) {
        s += '<div class="esempi">' + p.parole.map(function (w) {
          return '<div class="esempio"><div class="riga"><div><p class="ko" lang="ko">' + esc(w.ko) + '</p>' + romHTML(w.rom) + '<p class="it">' + esc(w.it) + '</p></div>' + parlaBtn(w.ko, null, 'h-' + h.id + '-w' + (hp++)) + '</div></div>';
        }).join('') + '</div>';
      }
      s += '</section>';
      return s;
    }).join('');
    var items = h.esercizi.map(function (ex, i) { return { ex: ex, chiave: 'hangul:' + h.id + ':e' + i }; });
    var html = barra({ indietro: '#/hangul', indietroLabel: 'Torna all’alfabeto', quando: 'Hangul' }) +
      '<div class="in1"><header class="testata"><p class="occhiello">Alfabeto Hangul · ' + esc(h.breve || '') + '</p><h1>' + esc(h.titolo) + '</h1><p class="sott">' + esc(h.sottotitolo) + '</p></header>' +
      avvisoVoceHTML() + corpo +
      '<div class="azioni"><button type="button" class="b2" data-segna="hangul:' + h.id + ':testo" aria-pressed="' + (fatta ? 'true' : 'false') + '" data-ok="Lezione letta" data-no="Segna come letta">' + (fatta ? svg('check') + 'Lezione letta' : 'Segna come letta') + '</button></div>' +
      '<section class="sez-h" aria-labelledby="t-es-h"><h2 id="t-es-h" style="font-size:22px">Esercizi della lezione</h2><div id="gioco-h"></div></section>' +
      '</div>';
    pagina(html);
    aggiornaAvvisiVoce();
    montaGiocatore($('#gioco-h'), { items: items, mode: 'esercizi', scope: 'hangul:' + h.id, rotta: '#/hangul/' + h.id, ritorno: '#/hangul', testoRitorno: 'Torna all’alfabeto' });
    primaVolta = false;
  }

  /* ============================================================
     UNITÀ E SEZIONI
     ============================================================ */
  function vistaNonTrovata() {
    titoloDoc('Pagina non trovata');
    pagina(barra({ indietro: '#/', indietroLabel: 'Torna alla pagina iniziale' }) +
      '<div class="in1"><div class="errore"><h1 style="font-size:24px">Pagina non trovata</h1><p style="margin-top:6px">Questo indirizzo non corrisponde a una sezione del corso. <a href="#/">Torna alla pagina iniziale</a>.</p></div></div>');
  }
  function vistaUnita(id, sezione) {
    if (!id) { vistaNonTrovata(); return; }
    caricaUnita(id).then(function (u) {
      if (!u) { vistaNonTrovata(); return; }
      if (sezione && ID_SEZ.indexOf(sezione) === -1) { vistaNonTrovata(); return; }
      if (sezione) disegnaSezione(u, sezione); else disegnaUnita(u);
      primaVolta = false;
      try { var h = $('#casa h1'); if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); } } catch (e) {}
    }).catch(function () {
      var lv = livelloDi(id), m = (CORSO().unita || {})[id];
      if (lv && lv.presto && m) { vistaInPreparazione(id); return; }
      vistaNonTrovata();
    });
  }
  function vistaInPreparazione(id) {
    var m = (CORSO().unita || {})[id] || {};
    titoloDoc(m.titolo || 'In preparazione');
    pagina(barra({ indietro: '#/', indietroLabel: 'Torna alla pagina iniziale' }) +
      '<div class="in1"><header class="testata"><p class="occhiello">Unità in preparazione</p><h1>' + esc(m.titolo || id) + '</h1></header>' +
      '<div class="avviso-box"><b>Questa unità non è ancora disponibile.</b>Il contenuto è in preparazione: nel frattempo scegli un’unità già pronta dalla <a href="#/">pagina iniziale</a>.</div></div>');
    primaVolta = false;
  }
  function disegnaUnita(u) {
    titoloDoc(u.livello + ' · ' + u.titolo);
    var ids = tuttiIds(), pos = ids.indexOf(u.id), prev = pos > 0 ? ids[pos - 1] : null, next = pos < ids.length - 1 ? ids[pos + 1] : null;
    var c = CORSO();
    var fatte = contaSezioni(u.id), pc = perc(fatte, ID_SEZ.length);
    var errU = Object.keys(P.err).filter(function (k) { return k.indexOf(u.id + ':') === 0; }).length;
    var luogo = luogoDi(u.id), nTappa = pos + 1;
    var nuovaCartolina = controllaCartolina(u.id);
    var html = barra({ indietro: '#/', indietroLabel: 'Torna alla pagina iniziale', quando: u.livello + ' · Unità ' + u.n }) +
      '<div class="in1"><header class="testata">' +
      '<p class="occhiello">Livello ' + esc(u.livello) + ' · Unità ' + esc(u.n) + '</p>' +
      '<h1>' + esc(u.titolo) + '</h1>' +
      '<p class="unit-ko"><span lang="ko">' + esc(u.titoloKo) + '</span>' + romHTML(u.rom) + '</p>' +
      '<p class="sott">' + esc(u.sottotitolo) + '</p>' +
      (u.obiettivi && u.obiettivi.length ? '<ul class="obiettivi">' + u.obiettivi.map(function (o) { return '<li>' + esc(o) + '</li>'; }).join('') + '</ul>' : '') +
      '<div class="prog-unita"><b>' + fatte + '/' + ID_SEZ.length + ' sezioni</b><div class="av' + (pc === 100 ? ' completo' : '') + '" role="progressbar" aria-label="Avanzamento dell’unità" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + pc + '"><i style="transform:scaleX(' + (pc / 100) + ')"></i></div></div>' +
      '</header>' + figuraHTML(luogo, nTappa) + '<div class="tappe">' +
      SEZIONI.map(function (s) {
        var fatta, extra = '';
        if (s.id === 'esercizi') {
          fatta = !!P.sez[u.id + ':esercizi'];
          var quanti = u.esercizi.filter(function (_, i) { return P.es[u.id + ':e' + i] !== undefined; }).length;
          extra = quanti > 0 ? ' · ' + quanti + ' risposti' : '';
        } else if (s.id === 'prova') {
          fatta = !!P.sez[u.id + ':prova'];
          if (P.prove[u.id]) extra = ' · esito ' + P.prove[u.id].punti + '/' + P.prove[u.id].tot;
        } else fatta = !!P.sez[u.id + ':' + s.id];
        var desc = s.id === 'esercizi' ? u.esercizi.length + ' esercizi interattivi' + extra : s.id === 'prova' ? Math.min(6, u.esercizi.length) + ' domande in ordine nuovo' + extra : s.id === 'voc' ? u.vocabolario.length + ' parole con esempi e voce' : s.desc;
        return '<a class="tappa' + (fatta ? ' fatta' : '') + '" href="#/unita/' + u.id + '/' + s.id + '"><span class="q">' + svg(s.icona) + '</span><span><b>' + s.nome + '</b><small>' + esc(desc) + '</small><span class="stato">' + (fatta ? svg('check') + 'Fatta' : 'Da fare') + '</span></span></a>';
      }).join('') +
      '</div>' + cartolinaHTML(u, luogo, nTappa) + (errU ? '<div class="azioni"><a class="b2" href="#/ripasso/errori">' + svg('ripasso') + 'Ripassa gli errori dell’unità (' + errU + ')</a></div>' : '') +
      '<nav class="nav-unita" aria-label="Altre unità">' +
      (prev ? '<a href="#/unita/' + prev + '"><span>← Unità precedente</span>' + esc((c.unita[prev] || {}).titolo || '') + '</a>' : '<span></span>') +
      (next ? '<a href="#/unita/' + next + '" style="text-align:right"><span>Unità successiva →</span>' + esc((c.unita[next] || {}).titolo || '') + '</a>' : '') +
      '</nav></div>';
    pagina(html); aggiornaAvvisiVoce();
    if (nuovaCartolina) mostraAvviso('Nuova cartolina da ' + luogo.it + ': la trovi in fondo alla pagina.');
  }
  function figuraHTML(l, n) {
    if (!l || !window.DISEGNI) return '';
    return '<figure class="figura-unita">' + DISEGNI.paesaggio(l) + '<figcaption><span lang="ko">' + esc(l.ko) + '</span> ' + esc(l.it) + ' · Tappa ' + n + ' di ' + tuttiIds().length + '</figcaption></figure>';
  }
  function cartolinaHTML(u, l, n) {
    if (!l) return '';
    var g = P.cartoline[u.id];
    if (!g) return '<p class="cart-bloccata">' + svg('mappa') + '<span>Cartolina da ' + esc(l.it) + ': completa tutte e sette le tappe per riceverla.</span></p>';
    return '<section class="cartolina" aria-labelledby="t-cart"><div class="cart-fig">' + DISEGNI.paesaggio(l) + '</div>' +
      '<div class="cart-testo"><p class="occhiello">Cartolina · Tappa ' + n + ' di 18</p><h2 id="t-cart"><span lang="ko">' + esc(l.ko) + '</span><span>' + esc(l.it) + '</span></h2>' +
      '<p>' + esc(l.testo) + '</p><p class="cart-data">Raccolta il ' + dataBreve(g) + '.</p></div>' +
      '<div class="cart-timbro">' + DISEGNI.timbro(l, n) + '</div></section>';
  }
  function regHTML(r, senzaEsempi) {
    var h = '<article class="reg"><h3>' + esc(r.titolo) + '</h3><div class="corpo">' + r.corpo.map(function (t) { return '<p>' + t + '</p>'; }).join('') + '</div>';
    if (r.tabella) {
      h += '<div class="tvs"><table class="tv"><thead><tr>' + r.tabella.cap.map(function (c) { return '<th scope="col">' + esc(c) + '</th>'; }).join('') + '</tr></thead><tbody>' +
        r.tabella.righe.map(function (riga) { return '<tr>' + riga.map(function (c, i) { return (i === 0 ? '<th scope="row"' : '<td') + langAttr(c) + '>' + esc(c) + (i === 0 ? '</th>' : '</td>'); }).join('') + '</tr>'; }).join('') + '</tbody></table></div>';
    }
    if (!senzaEsempi && r.esempi && r.esempi.length) {
      h += '<div class="esempi">' + r.esempi.map(function (e) {
        return '<div class="esempio"><div class="riga"><div><p class="ko" lang="ko">' + esc(e.ko) + '</p>' + romHTML(e.rom) + '<p class="it">' + esc(e.it) + '</p>' + (e.nota ? '<p class="nota">' + esc(e.nota) + '</p>' : '') + '</div>' + parlaBtn(e.ko) + '</div></div>';
      }).join('') + '</div>';
    }
    return h + '</article>';
  }
  function regolePanelHTML(regole) { return regole.map(function (r) { return regHTML(r, true); }).join(''); }
  var PARTICELLE = ['에서부터', '으로부터', '에서는', '에서도', '에게서', '까지', '에서', '에게', '한테', '으로', '로', '을', '를', '이', '가', '은', '는', '에', '와', '과', '도', '만', '의', '요'];
  function pulisciParola(w) { return String(w || '').replace(/^[^가-힣]+|[^가-힣]+$/g, ''); }
  function cercaGlossa(tok) {
    var D = window.__glossa || {}, w = pulisciParola(tok);
    if (!w) return null;
    var cand = [w];
    for (var i = 0; i < PARTICELLE.length; i++) { var p = PARTICELLE[i]; if (w.length > p.length + 1 && w.slice(-p.length) === p) cand.push(w.slice(0, -p.length)); }
    for (var j = 0; j < cand.length; j++) { if (D[cand[j]]) return { voce: D[cand[j]], forma: cand[j] !== w ? cand[j] : '' }; }
    return null;
  }
  function paroleCliccabili(ko) {
    return String(ko).split(/(\s+)/).map(function (t) {
      if (!t || /^\s+$/.test(t)) return t;
      return '<button type="button" class="par" data-parola-ko="' + esc(t) + '">' + esc(t) + '</button>';
    }).join('');
  }
  function barraSezione(u, s, titolo) {
    return barra({ indietro: '#/unita/' + u.id, indietroLabel: 'Torna all’unità', quando: u.livello + ' · ' + s.nome });
  }
  function segnaBtn(key, ok, no) {
    var f = !!P.sez[key];
    return '<div class="azioni"><button type="button" class="b2" data-segna="' + key + '" aria-pressed="' + (f ? 'true' : 'false') + '" data-ok="' + esc(ok) + '" data-no="' + esc(no) + '">' + (f ? svg('check') + esc(ok) : esc(no)) + '</button></div>';
  }
  function disegnaSezione(u, sez) {
    var s = SEZIONI.filter(function (x) { return x.id === sez; })[0];
    var html = '';
    if (sez === 'lez') {
      titoloDoc('Lezione · ' + u.titolo);
      var l = u.lezione;
      html = barraSezione(u, s) + '<div class="in1"><header class="testata"><p class="occhiello">' + esc(u.livello) + ' · Unità ' + esc(u.n) + ' · Lezione</p><h1>' + esc(l.titolo || u.titolo) + '</h1>' + (l.sottotitolo ? '<p class="sott">' + esc(l.sottotitolo) + '</p>' : '') + '</header>' +
        avvisoVoceHTML() +
        (l.intro ? '<div class="lettura"><p>' + l.intro + '</p></div>' : '') +
        '<div class="strumenti-voce"><button type="button" class="b1" data-sequenza=".battute .ko" data-eti="Ascolta tutto" aria-pressed="false">' + svg('audio') + '<span>Ascolta tutto</span></button>' + itToggleBtn() + '</div>' +
        '<div class="battute">' + l.battute.map(function (b, i) {
          var cl = 'u-' + u.id + '-lez-' + i;
          return '<div class="battuta"><span class="chi" aria-hidden="true">' + esc((b.chi || '·').slice(0, 1)) + '</span><div class="det"><div class="riga"><div>' + (b.chi ? '<p class="occhiello" style="font-size:12px;margin-bottom:2px">' + esc(b.chi) + '</p>' : '') + '<p class="ko" lang="ko" data-ko="' + esc(b.ko) + '"' + clipAttr(cl) + '>' + esc(b.ko) + '</p>' + romHTML(b.rom) + '<p class="it">' + esc(b.it) + '</p></div>' + parlaBtn(b.ko, null, cl) + '</div></div></div>';
        }).join('') + '</div>' +
        (l.note || []).map(function (n) { return '<div class="nota-cul"><b>' + esc(n.titolo) + '</b>' + n.testo + '</div>'; }).join('') +
        segnaBtn(u.id + ':lez', 'Lezione letta', 'Segna come letta') + '</div>';
    } else if (sez === 'gram') {
      titoloDoc('Grammatica · ' + u.titolo);
      html = barraSezione(u, s) + '<div class="in1"><header class="testata"><p class="occhiello">' + esc(u.livello) + ' · Unità ' + esc(u.n) + ' · Grammatica</p><h1>Grammatica: ' + esc(u.titolo) + '</h1></header>' +
        avvisoVoceHTML() +
        u.grammatica.map(function (r) { return regHTML(r); }).join('') +
        segnaBtn(u.id + ':gram', 'Grammatica studiata', 'Segna come studiata') + '</div>';
    } else if (sez === 'voc') {
      titoloDoc('Vocabolario · ' + u.titolo);
      html = barraSezione(u, s) + '<div class="in1"><header class="testata"><p class="occhiello">' + esc(u.livello) + ' · Unità ' + esc(u.n) + ' · Vocabolario</p><h1>Parole dell’unità</h1><p class="sott">' + u.vocabolario.length + ' parole con romanizzazione, traduzione ed esempio. Tocca il pulsante per sentire la pronuncia.</p></header>' +
        avvisoVoceHTML() +
        '<ul class="voci">' + u.vocabolario.map(function (v, i) {
          var clW = 'u-' + u.id + '-vw-' + i, clS = 'u-' + u.id + '-vs-' + i;
          return '<li class="voce"><div class="v-ko"><span class="ko" lang="ko">' + esc(v.ko) + '</span>' + romHTML(v.rom) + parlaBtn(v.ko, null, clW) + '</div><p class="v-it">' + esc(v.it) + '</p>' +
            (v.exKo ? '<div class="v-ex"><span class="ko" lang="ko">' + esc(v.exKo) + '</span>' + romHTML(v.exRom || '') + '<p class="it">' + esc(v.exIt || '') + '</p>' + (v.exExtra ? '<p class="it">' + v.exExtra + '</p>' : '') + '<div class="strumenti-voce">' + parlaBtn(v.exKo, 'Ascolta la frase', clS) + parlaLenta(v.exKo, clS) + '</div></div>' : '') + (v.notaLessico ? '<p class="nota">' + esc(v.notaLessico) + '</p>' : '') + '</li>';
        }).join('') + '</ul>' +
        segnaBtn(u.id + ':voc', 'Parole ripassate', 'Segna come ripassate') + '</div>';
    } else if (sez === 'lett') {
      titoloDoc('Lettura · ' + u.titolo);
      var L = u.lettura;
      var apri = IMP.traduzioni !== false;
      var diz = {};
      (L.glossario || []).concat(u.vocabolario || []).forEach(function (v) { if (v && v.ko && !diz[v.ko]) diz[v.ko] = v; });
      window.__glossa = diz;
      html = barraSezione(u, s) + '<div class="in1"><header class="testata"><p class="occhiello">' + esc(u.livello) + ' · Unità ' + esc(u.n) + ' · Lettura</p><h1>' + esc(L.titolo) + '</h1>' + (L.sottotitolo ? '<p class="sott">' + esc(L.sottotitolo) + '</p>' : '') + '</header>' +
        avvisoVoceHTML() +
        (L.intro ? '<p class="intro" style="margin-top:8px">' + L.intro + '</p>' : '') +
        '<div class="strumenti-voce"><button type="button" class="b1" data-sequenza=".lettura .block-ko" data-eti="Ascolta tutto" aria-pressed="false">' + svg('audio') + '<span>Ascolta tutto</span></button>' + itToggleBtn() + '</div>' +
        '<p class="glossa-esito" id="glossa-esito" role="status" aria-live="polite">Tocca una parola coreana del testo per vederne il significato.</p>' +
        L.paragrafi.map(function (p, i) {
          var cl = 'u-' + u.id + '-lett-' + i;
          return '<div class="lettura"><div class="riga-es"><p class="block-ko" lang="ko" data-ko="' + esc(p.ko) + '"' + clipAttr(cl) + '>' + paroleCliccabili(p.ko) + '</p>' + parlaBtn(p.ko, null, cl) + '</div>' +
            (p.rom ? romHTML(p.rom) : '') +
            '<details class="traduzione"' + (apri ? ' open' : '') + '><summary>Traduzione italiana</summary><p>' + esc(p.it) + '</p></details></div>';
        }).join('') +
        '<div class="glossario"><h3>Glossario</h3><ul class="voci">' + L.glossario.map(function (g) {
          return '<li class="voce"><div class="v-ko"><span class="ko" lang="ko">' + esc(g.ko) + '</span>' + romHTML(g.rom) + parlaBtn(g.ko) + '</div><p class="v-it">' + esc(g.it) + '</p></li>';
        }).join('') + '</ul></div>' +
        segnaBtn(u.id + ':lett', 'Lettura fatta', 'Segna come letta') + '</div>';
    } else if (sez === 'scritta') {
      titoloDoc('Scrittura · ' + u.titolo);
      var S = u.scrittura, key = u.id + ':scritta', fatta = !!P.sez[key];
      var testo = P.scritti[u.id] || '';
      html = barraSezione(u, s) + '<div class="in1"><header class="testata"><p class="occhiello">' + esc(u.livello) + ' · Unità ' + esc(u.n) + ' · Scrittura</p><h1>Scriviamo in coreano</h1></header>' +
        avvisoVoceHTML() +
        '<p class="consegna">' + esc(S.consegna) + '</p>' +
        (S.passi ? '<ol class="passi">' + S.passi.map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('') + '</ol>' : '') +
        (S.frasi ? '<div class="frasi-utili">' + S.frasi.map(function (f) {
          return '<div class="frase"><div class="v-ko"><span class="ko" lang="ko">' + esc(f.ko) + '</span>' + parlaBtn(f.ko) + '</div>' + romHTML(f.rom) + '<p class="it">' + esc(f.it) + '</p></div>';
        }).join('') + '</div>' : '') +
        (S.esempio ? '<details class="esempio-testo"><summary>Leggi un esempio</summary><div class="corpo"><p lang="ko" style="font-weight:600;line-height:1.6">' + esc(S.esempio.ko) + '</p><p class="it">' + esc(S.esempio.it) + '</p></div></details>' : '') +
        '<div class="scritto-box"><label for="testo">Il tuo testo</label><textarea id="testo" class="ta" lang="ko" rows="8" spellcheck="false" placeholder="Scrivi qui in coreano…">' + esc(testo) + '</textarea><p class="salvato" id="salvato-stato" role="status">' + (testo ? 'Testo salvato su questo dispositivo.' : 'Il testo si salva da solo mentre scrivi.') + '</p></div>' +
        '<div class="azioni"><button type="button" class="b2" id="completa-scritta" data-completa="' + key + '" aria-pressed="' + (fatta ? 'true' : 'false') + '">' + (fatta ? svg('check') + 'Scrittura completata' : 'Segna come completata') + '</button></div>' +
        '</div>';
      pagina(html); aggiornaAvvisiVoce(); primaVolta = false;
      var ta = $('#testo');
      ta.addEventListener('input', function () {
        P.scritti[u.id] = ta.value;
        salvaP();
        $('#salvato-stato').textContent = 'Testo salvato su questo dispositivo.';
      });
      return;
    } else if (sez === 'esercizi') {
      titoloDoc('Esercizi · ' + u.titolo);
      var items = u.esercizi.map(function (ex, i) { return { ex: ex, chiave: u.id + ':e' + i }; });
      html = barraSezione(u, s) + '<div class="in1"><header class="testata"><p class="occhiello">' + esc(u.livello) + ' · Unità ' + esc(u.n) + ' · Esercizi</p><h1>Esercizi: ' + esc(u.titolo) + '</h1><p class="sott">' + items.length + ' esercizi: scelta multipla, completamento, abbinamento, riordino, ascolto, pronuncia, dettato, trova l’errore e trasformazione. Ogni risposta ha la sua spiegazione; gli errori tornano nel ripasso.</p></header>' +
        '<div id="gioco-u"></div></div>';
      pagina(html); aggiornaAvvisiVoce();
      montaGiocatore($('#gioco-u'), { items: items, mode: 'esercizi', scope: u.id, regole: u.grammatica, rotta: '#/unita/' + u.id + '/esercizi', ritorno: '#/unita/' + u.id, testoRitorno: 'Torna all’unità' });
      primaVolta = false;
      return;
    } else if (sez === 'prova') {
      titoloDoc('Prova finale · ' + u.titolo);
      var tutti = u.esercizi.map(function (ex, i) { return { ex: ex, i: i }; });
      var scelti = mescola(tutti, seme(u.id + ':prova')).slice(0, Math.min(6, tutti.length));
      var itemsP = scelti.map(function (o) { return { ex: o.ex, chiave: u.id + ':e' + o.i }; });
      var prec = P.prove[u.id];
      html = barraSezione(u, s) + '<div class="in1"><header class="testata"><p class="occhiello">' + esc(u.livello) + ' · Unità ' + esc(u.n) + ' · Prova finale</p><h1>Prova finale: ' + esc(u.titolo) + '</h1><p class="sott">' + itemsP.length + ' domande ripescate dall’unità, in ordine nuovo, senza aiuti. La prova è superata con almeno il 70% di risposte giuste.</p>' +
        (prec ? '<p class="esito-es" style="margin-top:8px">Ultimo esito: ' + prec.punti + '/' + prec.tot + '</p>' : '') + '</header>' +
        '<div id="gioco-p"></div></div>';
      pagina(html); aggiornaAvvisiVoce();
      montaGiocatore($('#gioco-p'), { items: itemsP, mode: 'prova', scope: u.id, rotta: '#/unita/' + u.id + '/prova', ritorno: '#/unita/' + u.id, testoRitorno: 'Torna all’unità', soglia: 0.7 });
      primaVolta = false;
      return;
    }
    pagina(html); aggiornaAvvisiVoce();
  }

  /* ============================================================
     GIOCATORE DI ESERCIZI
     ============================================================ */
  function montaGiocatore(cont, conf) {
    var itemsBase = conf.items || [];
    var items = itemsBase.slice();
    if (!items.length) { cont.innerHTML = '<p class="intro">Nessun esercizio disponibile.</p>'; return; }
    var idsBase = items.map(function (it) { return it.chiave; }).join('|');
    var CHIAVE_QUI = 'asvakorean-qui';
    var st = null, cartNuova = null;
    function azzera() {
      st = { i: 0, ok: 0, esiti: [], bloccato: false, feedback: false, scelta: null, selL: null, trovati: 0, erroriAb: 0, sel: [], banco: [], fine: false };
    }
    azzera();
    function leggiQui() { try { return JSON.parse(sessionStorage.getItem(CHIAVE_QUI) || 'null'); } catch (e) { return null; } }
    function scriviQui() {
      if (!conf.rotta) return;
      try {
        if (st.fine) sessionStorage.removeItem(CHIAVE_QUI);
        else sessionStorage.setItem(CHIAVE_QUI, JSON.stringify({ rotta: conf.rotta, ids: idsBase, i: st.i, ok: st.ok, esiti: st.esiti }));
      } catch (e) {}
    }
    function regoleDi(it) { return (it && it.regole) || conf.regole || null; }

    function salvaRisultato() {
      if (conf.mode === 'esercizi' || conf.mode === 'ripasso') {
        items.forEach(function (it, i) { P.es[it.chiave] = !!st.esiti[i]; });
        if (conf.mode === 'esercizi' && conf.scope) P.sez[conf.scope + ':esercizi'] = true;
        salvaP();
      } else if (conf.mode === 'prova') {
        P.prove[conf.scope] = { punti: st.ok, tot: items.length };
        P.sez[conf.scope + ':prova'] = true;
        salvaP();
      } else if (conf.mode === 'esame') {
        P.esami[conf.scope] = { punti: st.ok, tot: items.length };
        salvaP();
      }
      if ((conf.mode === 'esercizi' || conf.mode === 'prova') && conf.scope && controllaCartolina(conf.scope)) cartNuova = conf.scope;
    }

    if (conf.rotta && conf.riprendi !== false) {
      var q = leggiQui();
      if (q && q.rotta === conf.rotta && q.ids === idsBase && q.i > 0 && q.i < items.length && typeof q.ok === 'number' && q.esiti && typeof q.esiti === 'object' && !q.fine) {
        st.i = q.i; st.ok = q.ok; st.esiti = q.esiti;
        setTimeout(function () { mostraAvviso('Riprendi da dove eri rimasto.'); }, 150);
      }
    }

    function disegna() {
      var it = items[st.i], ex = it.ex;
      st.bloccato = false; st.feedback = false; st.scelta = null; st.selL = null; st.trovati = 0; st.erroriAb = 0; st.sel = []; st.banco = [];
      var regole = regoleDi(it);
      var clE = clipDiChiave(it.chiave);
      var h = '<div class="gioco">' + avvisoVoceHTML() +
        '<div class="gioco-testa"><span>Esercizio ' + (st.i + 1) + ' di ' + items.length + '</span><span>' + esc(conf.etichetta || nomeTipo(ex.tipo)) + '</span></div>' +
        '<div class="av" aria-hidden="true" style="margin-top:6px"><i style="transform:scaleX(' + (st.i / items.length) + ')"></i></div>' +
        (regole && regole.length ? '<div class="gioco-reg"><button type="button" class="regola-btn" id="bt-regola" aria-expanded="false" aria-controls="box-regola">' + svg('regole') + 'Rivedi la regola</button><div id="box-regola" class="box-regola" hidden>' + regolePanelHTML(regole) + '</div></div>' : '') +
        '<div class="no">' + (ex.d || '') + '</div>' +
        '<div id="corpo-ese"></div>' +
        '<div id="fb" aria-live="polite"></div>' +
        '<div class="azioni" id="az-ese"><button type="button" class="b1" id="bt-ese"></button></div>' +
        '</div>';
      cont.innerHTML = h;
      aggiornaAvvisiVoce();
      var bt = $('#bt-ese'), corpo = $('#corpo-ese');
      var br = $('#bt-regola', cont);
      if (br) br.addEventListener('click', function () {
        var box = $('#box-regola', cont), apri = box.hidden;
        box.hidden = !apri;
        br.setAttribute('aria-expanded', apri ? 'true' : 'false');
        br.innerHTML = svg('regole') + (apri ? 'Chiudi la regola' : 'Rivedi la regola');
      });
      scriviQui();
      if (ex.tipo === 'scelta' || ex.tipo === 'ascolto') {
        var pre = '';
        if (ex.tipo === 'ascolto') {
          pre = '<div class="ascolto-box"><button type="button" class="b1" data-parla="' + esc(ex.audio) + '"' + clipAttr(clE) + '>' + svg('audio') + 'Ascolta</button>' + parlaLenta(ex.audio, clE) + '<p>Ascolta la frase e scegli la risposta giusta. Puoi riascoltare quante volte vuoi, anche lentamente.</p></div>';
        }
        corpo.innerHTML = pre + '<div class="opzioni" role="group" aria-label="Scegli una risposta">' + ex.opzioni.map(function (o, i) {
          return '<button type="button" class="opt" data-opt="' + i + '" aria-pressed="false"' + langAttr(o) + '>' + esc(o) + '</button>';
        }).join('') + '</div>';
        bt.hidden = false; bt.disabled = true; bt.textContent = 'Verifica';
        $$('.opt', corpo).forEach(function (b) {
          b.addEventListener('click', function () {
            if (st.bloccato) return;
            $$('.opt', corpo).forEach(function (x) { x.setAttribute('aria-pressed', 'false'); });
            b.setAttribute('aria-pressed', 'true');
            st.scelta = +b.getAttribute('data-opt');
            bt.disabled = false;
            bt.focus({ preventScroll: true });
          });
        });
        bt.onclick = function () {
          if (st.bloccato || st.scelta === null) return;
          var giusta = st.scelta === ex.giusta;
          $$('.opt', corpo).forEach(function (x) {
            var i = +x.getAttribute('data-opt'); x.disabled = true;
            if (i === ex.giusta) x.classList.add('g');
            if (i === st.scelta && !giusta) x.classList.add('s');
          });
          var risp = ex.tipo === 'ascolto' ? '<p class="risp-giusta">Testo ascoltato: <span lang="ko" class="ko">' + esc(ex.audio) + '</span>' + (ex.audioRom ? ' <span class="rom" style="display:inline">(' + esc(ex.audioRom) + ')</span>' : '') + '</p>' : '<p class="risp-giusta">Risposta giusta: <span' + langAttr(ex.opzioni[ex.giusta]) + ' class="ko">' + esc(ex.opzioni[ex.giusta]) + '</span></p>';
          verifica(giusta, risp);
        };
      } else if (ex.tipo === 'completa' || ex.tipo === 'trasforma' || ex.tipo === 'dettato') {
        scriviCampo(corpo, ex, clE, bt);
      } else if (ex.tipo === 'abbina') {
        var coppie = ex.coppie;
        var destra = mescola(coppie.map(function (c, i) { return { it: c[1], i: i }; }), seme(it.chiave + ':ab'));
        corpo.innerHTML = '<p class="istr">Tocca una parola coreana e poi il suo significato in italiano.</p><div class="ab"><div class="col" aria-label="Parole coreane">' +
          coppie.map(function (c, i) { return '<button type="button" data-l="' + i + '" lang="ko">' + esc(c[0]) + '</button>'; }).join('') +
          '</div><div class="col" aria-label="Significati in italiano">' +
          destra.map(function (d) { return '<button type="button" data-r="' + d.i + '">' + esc(d.it) + '</button>'; }).join('') + '</div></div>';
        bt.hidden = true;
        var L = $$('[data-l]', corpo), R = $$('[data-r]', corpo);
        function seleziona(b) { L.forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); }); st.selL = +b.getAttribute('data-l'); }
        L.forEach(function (b) { b.addEventListener('click', function () { if (st.bloccato || b.classList.contains('g')) return; seleziona(b); }); });
        R.forEach(function (b) {
          b.addEventListener('click', function () {
            if (st.bloccato || b.classList.contains('g')) return;
            if (st.selL === null) { mostraAvviso('Scegli prima una parola coreana, poi il suo significato.'); return; }
            var idx = +b.getAttribute('data-r');
            if (idx === st.selL) {
              var l = L[st.selL]; l.classList.add('g'); l.setAttribute('aria-pressed', 'false'); l.disabled = true; b.classList.add('g'); b.disabled = true;
              st.selL = null; st.trovati++;
              if (st.trovati === coppie.length) {
                var perfetto = st.erroriAb === 0;
                verifica(perfetto, perfetto ? '' : '<p>Abbinamento completato, con ' + st.erroriAb + (st.erroriAb === 1 ? ' errore' : ' errori') + ' di troppo.</p>');
              }
            } else {
              st.erroriAb++;
              b.classList.remove('s'); void b.offsetWidth; b.classList.add('s');
              setTimeout(function () { b.classList.remove('s'); }, 600);
            }
          });
        });
      } else if (ex.tipo === 'riordina') {
        var tok = ex.parole.map(function (t, i) { return { t: t, id: i }; });
        st.banco = mescola(tok, seme(it.chiave + ':ord'));
        corpo.innerHTML = '<p class="istr">Tocca le parole qui sotto, nell’ordine giusto. Tocca una parola nella frase per toglierla.</p><div class="frase-rs" id="frase-rs" aria-live="polite"></div><div class="banco" id="banco-r"></div>';
        bt.hidden = false; bt.disabled = true; bt.textContent = 'Verifica';
        function aggiorna() {
          var fr = $('#frase-rs', corpo), bn = $('#banco-r', corpo);
          fr.innerHTML = st.sel.length ? st.sel.map(function (o, k) { return '<button type="button" data-via="' + k + '" lang="ko">' + esc(o.t) + '</button>'; }).join('') : '<span class="vuoto">La frase comparirà qui.</span>';
          bn.innerHTML = st.banco.map(function (o, k) { return '<button type="button" data-tok="' + k + '"' + (st.sel.indexOf(o) !== -1 ? ' class="usata" disabled' : '') + ' lang="ko">' + esc(o.t) + '</button>'; }).join('');
          $$('[data-via]', fr).forEach(function (b) { b.addEventListener('click', function () { if (st.bloccato) return; st.sel.splice(+b.getAttribute('data-via'), 1); aggiorna(); }); });
          $$('[data-tok]', bn).forEach(function (b) { b.addEventListener('click', function () {
            if (st.bloccato) return;
            var o = st.banco[+b.getAttribute('data-tok')]; if (st.sel.indexOf(o) !== -1) return;
            st.sel.push(o); aggiorna();
          }); });
          bt.disabled = st.sel.length === 0;
        }
        aggiorna();
        bt.onclick = function () {
          if (st.bloccato || !st.sel.length) return;
          var fraseUtente = st.sel.map(function (o) { return o.t; }).join(' ');
          var giusta = normalizza(fraseUtente) === normalizza(ex.parole.join(' '));
          $$('#frase-rs button', corpo).forEach(function (b) { b.disabled = true; b.classList.add(giusta ? 'g' : 's'); });
          $$('#banco-r button', corpo).forEach(function (b) { b.disabled = true; });
          var risp = giusta ? '' : '<p class="risp-giusta">Frase giusta: <span lang="ko" class="ko">' + esc(ex.parole.join(' ')) + '</span></p>' + (ex.it ? '<p class="rom" style="display:block">' + esc(ex.it) + '</p>' : '');
          verifica(giusta, risp);
        };
      } else if (ex.tipo === 'correggi') {
        corpo.innerHTML = '<p class="istr">Tocca la parola sbagliata nella frase, poi premi Verifica.</p><div class="correggi-frase" role="group" aria-label="Parole della frase">' + ex.frase.map(function (w, i) { return '<button type="button" class="parola-f" data-f="' + i + '" aria-pressed="false"' + langAttr(w) + '>' + esc(w) + '</button>'; }).join('') + '</div>';
        bt.hidden = false; bt.disabled = true; bt.textContent = 'Verifica';
        var PF = $$('[data-f]', corpo);
        PF.forEach(function (b) {
          b.addEventListener('click', function () {
            if (st.bloccato) return;
            PF.forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
            st.scelta = +b.getAttribute('data-f');
            bt.disabled = false;
          });
        });
        bt.onclick = function () {
          if (st.bloccato || st.scelta === null) return;
          var okC = st.scelta === ex.giusta;
          PF.forEach(function (x) {
            var i = +x.getAttribute('data-f'); x.disabled = true;
            if (i === ex.giusta) x.classList.add('g');
            if (i === st.scelta && !okC) x.classList.add('s');
          });
          var rispC = okC ? '' : '<p class="risp-giusta">Forma giusta: <span lang="ko" class="ko">' + esc(ex.correzione || ex.frase.join(' ')) + '</span></p>';
          verifica(okC, rispC);
        };
      } else if (ex.tipo === 'pronuncia') {
        corpo.innerHTML = '<div class="pronuncia-frase"><p class="ko" lang="ko">' + esc(ex.frase) + '</p>' + romHTML(ex.rom) + '<p class="it">' + esc(ex.it) + '</p>' +
          '<div class="strumenti-voce"><button type="button" class="b1" data-parla="' + esc(ex.frase) + '"' + clipAttr(clE) + '>' + svg('audio') + 'Ascolta</button>' + parlaLenta(ex.frase, clE) + '</div></div>' +
          '<p class="istr" style="margin-top:12px">Ripeti ad alta voce seguendo l’audio. Non serve un microfono: quando hai finito, segna l’esercizio come fatto.</p>';
        bt.hidden = false; bt.disabled = false; bt.textContent = 'L’ho pronunciata';
        bt.onclick = function () {
          if (st.bloccato) return;
          verifica(true, '', 'Fatto!');
        };
      } else {
        corpo.innerHTML = '<p class="intro">Tipo di esercizio non riconosciuto.</p>';
        bt.hidden = true;
      }
    }

    /* esercizi con un campo da scrivere: completa, trasforma, dettato */
    function scriviCampo(corpo, ex, clE, bt) {
      var dettato = ex.tipo === 'dettato', trasforma = ex.tipo === 'trasforma';
      var h = dettato
        ? '<div class="ascolto-box"><button type="button" class="b1" data-parla="' + esc(ex.audio) + '"' + clipAttr(clE) + '>' + svg('audio') + 'Ascolta</button>' + parlaLenta(ex.audio, clE) + '<p>Ascolta la frase e scrivila. La punteggiatura non conta.</p></div>'
        : trasforma ? '<div class="trasforma-box"><p class="frase-da" lang="ko">' + esc(ex.da) + '</p>' + (ex.rom ? romHTML(ex.rom) : '') + (ex.istruzione ? '<p class="istr" style="margin-top:8px">' + esc(ex.istruzione) + '</p>' : '') + '</div>' : '';
      var etichetta = dettato ? 'Scrivi la frase che senti' : trasforma ? 'Scrivi la frase trasformata' : 'Scrivi la parola o la desinenza che manca';
      h += '<div class="risposta"><label for="risp">' + etichetta + '</label><input id="risp" type="text" lang="ko" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="done"></div>' +
        (ex.parole && ex.parole.length ? '<p class="istr" style="margin-top:12px">Parole tra cui scegliere: tocca una parola per inserirla, oppure scrivi direttamente.</p><div class="banco">' + ex.parole.map(function (w, i) { return '<button type="button" data-parola="' + i + '" lang="ko">' + esc(w) + '</button>'; }).join('') + '</div>' : '');
      corpo.innerHTML = h;
      var inp = $('#risp', corpo);
      bt.hidden = false; bt.disabled = true; bt.textContent = 'Verifica';
      inp.addEventListener('input', function () { bt.disabled = inp.value.trim() === ''; });
      inp.addEventListener('keydown', function (e) { if (e.key === 'Enter' && !bt.disabled && !st.bloccato) { e.preventDefault(); bt.click(); } });
      $$('[data-parola]', corpo).forEach(function (b) {
        b.addEventListener('click', function () {
          inp.value = trasforma && inp.value.trim() ? inp.value.trim() + ' ' + b.textContent : b.textContent;
          bt.disabled = false; inp.focus();
        });
      });
      bt.onclick = function () {
        if (st.bloccato || !inp.value.trim()) return;
        var giusta = dettato ? senzaSpazi(inp.value) === senzaSpazi(ex.risposte[0]) : ex.risposte.some(function (r) { return normalizza(r) === normalizza(inp.value); });
        inp.disabled = true; inp.classList.add(giusta ? 'g' : 's');
        $$('[data-parola]', corpo).forEach(function (b) { b.disabled = true; });
        var risp = giusta ? '' : '<p class="risp-giusta">' + (dettato ? 'Frase giusta: ' : 'Risposta giusta: ') + '<span lang="ko" class="ko">' + esc(ex.risposte[0]) + '</span>' +
          (dettato && ex.rom ? ' <span class="rom" style="display:inline">(' + esc(ex.rom) + ')</span>' : '') + '</p>';
        verifica(giusta, risp);
      };
      setTimeout(function () { if (!st.bloccato) inp.focus({ preventScroll: true }); }, 30);
    }
    function nomeTipo(t) {
      return { scelta: 'Scelta multipla', ascolto: 'Ascolto', completa: 'Completa', abbina: 'Abbinamento', riordina: 'Riordina', pronuncia: 'Pronuncia', dettato: 'Dettato', correggi: 'Trova l’errore', trasforma: 'Trasforma la frase' }[t] || 'Esercizio';
    }
    function testoAudio(it) {
      var ex = it.ex || {}, t = '';
      if (ex.tipo === 'ascolto' || ex.tipo === 'dettato') return ex.audio || '';
      if (ex.tipo === 'abbina') return '';
      if (ex.tipo === 'scelta') t = ex.opzioni[ex.giusta] || '';
      else if (ex.tipo === 'completa' || ex.tipo === 'trasforma') t = ex.risposte[0] || '';
      else if (ex.tipo === 'riordina') t = ex.parole.join(' ');
      else if (ex.tipo === 'correggi') t = ex.correzione || ex.frase.join(' ');
      else if (ex.tipo === 'pronuncia') t = ex.frase || '';
      if (t && !HANGUL.test(t)) t = ex.audio || '';
      return t;
    }
    function senzaSpazi(s) { return String(s || '').normalize('NFC').replace(/[\s.,?!,。？！…·"'“”‘’()]/g, ''); }

    function verifica(ok, rispostaHTML, titoloOk) {
      if (st.bloccato) return;
      st.bloccato = true; st.feedback = true;
      st.esiti[st.i] = !!ok;
      if (ok) st.ok++;
      var it = items[st.i], ex = it.ex;
      if (conf.mode === 'esercizi' || conf.mode === 'prova' || conf.mode === 'ripasso') pianifica(it.chiave, !!ok);
      if (conf.mode === 'esercizi' && !ok && !it.ritentativo) items.push({ ex: it.ex, chiave: it.chiave, ritentativo: true, regole: it.regole });
      var fb = $('#fb');
      fb.innerHTML = '<div class="esito ' + (ok ? 'g' : 's') + '"><h3>' + (ok ? esc(titoloOk || 'Giusto!') : 'Non è proprio così') + '</h3>' + (rispostaHTML || '') +
        (ex.spiegazione ? '<p class="spiega">' + ex.spiegazione + '</p>' : '') +
        (conf.mode === 'esercizi' && !ok ? '<p class="nota-rip">Questo esercizio torna nel ripasso di domani.</p>' : '') + '</div>';
      var bt = $('#bt-ese');
      bt.hidden = false; bt.disabled = false;
      bt.textContent = st.i < items.length - 1 ? 'Avanti' : 'Vedi il risultato';
      bt.onclick = avanti;
      bt.focus({ preventScroll: true });
      scriviQui();
      var tk = testoAudio(it), clV = clipDiChiave(it.chiave);
      if (IMP.autoAudio !== false && (tk || haClip(clV))) {
        var mio = st.i;
        setTimeout(function () {
          if (mio !== st.i || !st.feedback || !st.bloccato) return;
          if (haClip(clV)) { fermaSeq(); suonaClip(clV, false); } else if (tk) parla(tk);
        }, 450);
      }
    }

    function avanti() {
      if (!st.feedback) return;
      if (st.i < items.length - 1) { st.i++; disegna(); var t = $('.gioco-testa', cont); if (t) t.setAttribute('tabindex', '-1'); }
      else fine();
    }

    function fine() {
      salvaRisultato();
      st.fine = true;
      scriviQui();
      var pc = st.ok / items.length;
      var tit = pc === 1 ? 'Perfetto!' : pc >= 0.7 ? 'Ben fatto!' : 'Continua a esercitarti';
      var msg;
      if (conf.mode === 'prova' || conf.mode === 'esame') {
        var soglia = conf.soglia || 0.7;
        msg = pc >= soglia ? 'Prova superata (soglia ' + Math.round(soglia * 100) + '%).' : 'Sotto la soglia del ' + Math.round(soglia * 100) + '%: ripassa e riprova.';
      } else if (conf.mode === 'esempio') {
        msg = 'Hai finito gli esempi. Sono esercizi originali del corso, non prove ufficiali.';
      } else if (conf.mode === 'ripasso') {
        msg = 'Ripasso completato. Le risposte giuste tornano più tardi; quelle sbagliate tornano domani.';
      } else {
        msg = 'Hai completato tutti gli esercizi. I risultati restano su questo dispositivo.' + (contaErrori() ? ' Gli esercizi sbagliati tornano nel ripasso.' : '');
      }
      cont.innerHTML = '<div class="fine"><p class="punti">' + st.ok + '/' + items.length + '<small>risposte giuste</small></p><h2>' + tit + '</h2><p>' + msg + '</p>' +
        '<div class="azioni">' + (conf.mode === 'esempio' || conf.mode === 'ripasso' ? '' : '<button type="button" class="b2" id="rifai-ese">Rifai</button>') + '<a class="b1" href="' + conf.ritorno + '">' + esc(conf.testoRitorno || 'Torna indietro') + '</a></div></div>';
      var rf = $('#rifai-ese');
      if (rf) rf.addEventListener('click', function () { items = itemsBase.slice(); azzera(); disegna(); });
      aggiornaAvvisiVoce();
      var b1 = $('.fine .b1', cont); if (b1) b1.focus({ preventScroll: true });
      if (cartNuova) { var lu = luogoDi(cartNuova); cartNuova = null; if (lu) mostraAvviso('Nuova cartolina da ' + lu.it + '!'); }
    }

    disegna();
  }

  /* ============================================================
     RIPASSO
     ============================================================ */
  function chiaveEsercizio(chiave) {
    var p = String(chiave).split(':');
    var n = parseInt(String(p[p.length - 1] || '').replace(/^e/, ''), 10);
    if (p[0] === 'hangul') return { hangul: p[1], n: n };
    return { unita: p[0], n: n };
  }
  function risolviItems(chiavi) {
    var H = window.HANGUL || { lezioni: [] };
    var bisogni = {}, items = [];
    chiavi.forEach(function (k) { var r = chiaveEsercizio(k); if (r.unita) bisogni[r.unita] = true; });
    var ids = Object.keys(bisogni);
    return Promise.all(ids.map(function (id) { return caricaUnita(id).catch(function () { return null; }); })).then(function (unita) {
      var perId = {};
      ids.forEach(function (id, j) { perId[id] = unita[j]; });
      var visti = {};
      chiavi.forEach(function (k) {
        if (visti[k]) return; visti[k] = true;
        var r = chiaveEsercizio(k), ex = null, regole = null;
        if (r.hangul) { var h = H.lezioni.filter(function (x) { return x.id === r.hangul; })[0]; if (h) ex = h.esercizi[r.n]; }
        else { var u = perId[r.unita]; if (u) { ex = u.esercizi[r.n]; regole = u.grammatica; } }
        if (ex) items.push({ ex: ex, chiave: k, regole: regole });
      });
      return items;
    });
  }
  function vistaRipasso(soloErrori) {
    titoloDoc(soloErrori ? 'Ripasso degli errori' : 'Ripasso di oggi');
    var chiavi = (soloErrori ? Object.keys(P.err) : dovuti().sort(function (a, b) { return P.rip[a].d - P.rip[b].d; })).slice(0, soloErrori ? 40 : 24);
    var testa = barra({ indietro: '#/', indietroLabel: 'Torna alla pagina iniziale', quando: 'Ripasso' }) +
      '<div class="in1"><header class="testata"><p class="occhiello">Ripasso</p><h1>' + (soloErrori ? 'Ripassa gli errori' : 'Ripasso di oggi') + '</h1><p class="sott">' +
      (soloErrori ? 'Gli esercizi che hai sbagliato. Quando li azzecchi escono dall’elenco; se sbagli di nuovo tornano domani.' : 'Gli esercizi da rivedere oggi. Una risposta giusta allontana la scadenza; una sbagliata la porta a domani.') + '</p></header>';
    if (!chiavi.length) {
      pagina(testa + '<div class="ripasso-vuoto"><p class="punti-rip" aria-hidden="true">✓</p><h2>' + (soloErrori ? 'Nessun errore da rivedere' : 'Nessun ripasso in programma per oggi') + '</h2><p>' +
        (soloErrori ? 'Hai risposto bene a tutti gli esercizi sbagliati.' : 'Le risposte giuste tornano dopo 2, 5, 12, 30 e 75 giorni. Torna domani, oppure continua il percorso.') + '</p><div class="azioni">' +
        (!soloErrori && contaErrori() ? '<a class="b2" href="#/ripasso/errori">' + svg('ripasso') + 'Ripassa gli errori (' + contaErrori() + ')</a>' : '') +
        '<a class="b1" href="#/">' + (soloErrori ? 'Torna alla pagina iniziale' : 'Torna al percorso') + '</a></div></div></div>');
      aggiornaAvvisiVoce(); primaVolta = false; return;
    }
    pagina(testa + '<p class="carica" id="rip-carica">Preparo ' + chiavi.length + (chiavi.length === 1 ? ' esercizio…' : ' esercizi…') + '</p><div id="gioco-r"></div></div>');
    risolviItems(chiavi).then(function (items) {
      var cont = $('#gioco-r');
      if (!cont) return;
      if (!items.length) {
        pagina(testa + '<div class="ripasso-vuoto"><h2>Nessun esercizio disponibile</h2><p>Gli esercizi di questo ripasso non si sono caricati. Riprova tra poco.</p><div class="azioni"><a class="b1" href="#/">Torna alla pagina iniziale</a></div></div></div>');
        return;
      }
      var carica = $('#rip-carica'); if (carica) carica.hidden = true;
      montaGiocatore(cont, { items: items, mode: 'ripasso', rotta: (location.hash || '#/ripasso').replace(/\/+$/, ''), ritorno: '#/', testoRitorno: 'Torna alla pagina iniziale' });
    }).catch(function () {
      var cont = $('#gioco-r');
      if (cont) cont.innerHTML = '<div class="errore">Il ripasso non si è caricato. Riprova tra poco.</div>';
    });
    primaVolta = false;
  }

  /* ============================================================
     ESAMI E TOPIK
     ============================================================ */
  function vistaEsame(livello) {
    var E = window.ESAME;
    if (!E) { vistaNonTrovata(); return; }
    if (!livello) {
      titoloDoc('Esami e prove di livello');
      var c = CORSO();
      var html = barra({ indietro: '#/', indietroLabel: 'Torna alla pagina iniziale', quando: 'Esami' }) +
        '<div class="in1"><header class="testata"><p class="occhiello">Esami</p><h1>TOPIK e prove di livello</h1><p class="sott">' + esc(E.intro) + '</p></header>' +
        '<section class="blocco"><h2>Il TOPIK in breve</h2>' + E.topik.map(function (b) {
          return '<div class="scheda-c" style="margin-top:12px"><h2>' + esc(b.titolo) + '</h2><div class="co">' + b.righe.map(function (r) { return '<p><b>' + esc(r[0]) + ':</b> ' + esc(r[1]) + '</p>'; }).join('') + '</div></div>';
        }).join('') +
        '<div class="avviso-box"><b>Da sapere</b>Il corso non è affiliato al TOPIK e non rilascia certificati. Date, quote e iscrizioni cambiano da paese a paese: controlla il sito ufficiale <a href="https://www.topik.go.kr/" rel="noopener">topik.go.kr</a>.</div></section>' +
        '<section class="blocco"><h2>Le prove di livello del corso</h2><p class="intro">Ogni prova pesca fino a 10 esercizi dalle unità pronte del livello. È superata con almeno il 70% di risposte giuste. I risultati si salvano sul dispositivo.</p><div class="esami-grilla">' +
        c.livelli.map(function (l) {
          var es = P.esami[l.id], pronti = l.unita.length;
          return '<div class="esame-c"><h3>Prova di livello ' + esc(l.id) + '</h3><p>' + esc(l.titolo) + ' · ' + pronti + (pronti === 1 ? ' unità pronta' : ' unità pronte') + '</p>' + (es ? '<span class="esito-es">Ultimo esito: ' + es.punti + '/' + es.tot + '</span>' : '') + '<a class="vai" href="#/esame/' + esc(l.id) + '">Inizia la prova di livello</a></div>';
        }).join('') + '</div></section>' +
        '<section class="blocco"><h2>Esempi di prove TOPIK</h2><p class="intro">' + esc(E.esempiIntro) + '</p><div id="gioco-topik"></div></section></div>';
      pagina(html); aggiornaAvvisiVoce();
      montaGiocatore($('#gioco-topik'), { items: E.esempi.map(function (ex, i) { return { ex: ex, chiave: 'topik:e' + i }; }), mode: 'esempio', rotta: '#/esame/esempi', ritorno: '#/esame', testoRitorno: 'Torna agli esami', etichetta: 'Esempio TOPIK' });
      primaVolta = false; return;
    }
    var lv = CORSO().livelli.filter(function (l) { return l.id === livello; })[0];
    if (!lv || !lv.unita.length) { vistaNonTrovata(); return; }
    titoloDoc('Prova di livello ' + livello);
    pagina(barra({ indietro: '#/esame', indietroLabel: 'Torna agli esami', quando: 'Prova ' + livello }) + '<div class="in1"><p class="carica" style="padding-top:20px">Preparo la prova…</p></div>');
    Promise.all(lv.unita.map(function (id) { return caricaUnita(id); })).then(function (unita) {
      var tutti = [];
      unita.forEach(function (u) { if (!u) return; u.esercizi.forEach(function (ex, j) { tutti.push({ ex: ex, chiave: u.id + ':e' + j }); }); });
      var scelti = mescola(tutti, seme('esame:' + livello)).slice(0, Math.min(10, tutti.length));
      var prec = P.esami[livello];
      pagina(barra({ indietro: '#/esame', indietroLabel: 'Torna agli esami', quando: 'Prova ' + livello }) +
        '<div class="in1"><header class="testata"><p class="occhiello">Prova di livello · ' + esc(livello) + '</p><h1>Prova di livello ' + esc(livello) + ': ' + esc(lv.titolo) + '</h1><p class="sott">' + scelti.length + ' domande dalle unità del livello. Soglia di superamento: 70%.' + (prec ? ' Ultimo esito: ' + prec.punti + '/' + prec.tot + '.' : '') + '</p></header><div id="gioco-e"></div></div>');
      montaGiocatore($('#gioco-e'), { items: scelti, mode: 'esame', scope: livello, rotta: '#/esame/' + livello, ritorno: '#/esame', testoRitorno: 'Torna agli esami', soglia: 0.7 });
      primaVolta = false;
    }).catch(function () { vistaNonTrovata(); });
  }

  /* ============================================================
     DIZIONARIO
     ============================================================ */
  function vistaDizionario() {
    titoloDoc('Dizionario coreano–italiano');
    pagina(barra({ indietro: '#/', indietroLabel: 'Torna alla pagina iniziale', quando: 'Dizionario' }) +
      '<div class="in1"><header class="testata"><p class="occhiello">Dizionario</p><h1>Coreano–italiano</h1><p class="sott">Le parole del corso, con romanizzazione (Revised Romanization), traduzione ed esempio. Cerca in coreano, in lettere latine o in italiano.</p></header>' +
      '<form class="filtri" id="f-diz" data-memoria="no" role="search"><label for="q-diz" class="salta">Cerca una parola</label><input id="q-diz" type="search" placeholder="예: 학생, hanguk, grazie…" autocomplete="off" spellcheck="false"><label for="lv-diz" class="salta">Livello</label><select id="lv-diz"><option value="">Tutti i livelli</option><option value="Hangul">Hangul</option><option value="A1">A1</option><option value="A2">A2</option><option value="B1">B1</option><option value="B2">B2</option><option value="C1">C1</option></select></form>' +
      '<p class="conta" id="conta-diz" role="status"></p><ul class="voci" id="ris-diz"></ul>' +
      '<p class="nota-pronta">Il dizionario raccoglie il lessico del corso (unità e alfabeto). Non è un dizionario completo della lingua coreana.</p></div>');
    aggiornaAvvisiVoce();
    var Mem = window.Memoria, qSalvata = Mem ? (Mem.leggi('diz-q') || '') : '', lvSalvata = Mem ? (Mem.leggi('diz-lv') || '') : '';
    var q = $('#q-diz'), lv = $('#lv-diz');
    q.value = qSalvata; lv.value = lvSalvata;
    function filtra() {
      var D = window.DIZIONARIO || [];
      var testo = q.value.trim().toLowerCase(), livello = lv.value;
      if (Mem) { Mem.ricorda('diz-q', q.value); Mem.ricorda('diz-lv', livello); }
      var res = D.filter(function (v) {
        if (livello && v.liv !== livello) return false;
        if (!testo) return true;
        return (v.ko + ' ' + v.rom + ' ' + v.it).toLowerCase().indexOf(testo) !== -1;
      });
      $('#conta-diz').textContent = res.length === 0 ? 'Nessuna parola trovata.' : res.length + (res.length === 1 ? ' parola trovata' : ' parole trovate');
      $('#ris-diz').innerHTML = res.slice(0, 200).map(function (v) {
        return '<li class="voce"><div class="v-ko"><span class="ko" lang="ko">' + esc(v.ko) + '</span>' + romHTML(v.rom) + parlaBtn(v.ko) + '<span class="etichetta">' + esc(v.liv) + '</span></div><p class="v-it">' + esc(v.it) + '</p>' +
          (v.exKo ? '<div class="v-ex"><span class="ko" lang="ko">' + esc(v.exKo) + '</span><p class="it">' + esc(v.exIt || '') + '</p></div>' : '') + '</li>';
      }).join('') + (res.length > 200 ? '<li class="voce"><p class="it">Mostro le prime 200 parole: scrivi qualcosa per restringere la ricerca.</p></li>' : '');
      aggiornaAvvisiVoce();
    }
    q.addEventListener('input', filtra); lv.addEventListener('change', filtra);
    $('#f-diz').addEventListener('submit', function (e) { e.preventDefault(); });
    if (!window.DIZIONARIO) {
      pagina(barra({ indietro: '#/', indietroLabel: 'Torna alla pagina iniziale', quando: 'Dizionario' }) + '<div class="in1"><p class="carica" style="padding-top:20px">Carico il dizionario…</p></div>');
      caricaScript('dati/dizionario.js?v=' + VER).then(function () { vistaDizionario(); }).catch(function () {
        pagina(barra({ indietro: '#/', indietroLabel: 'Torna alla pagina iniziale', quando: 'Dizionario' }) + '<div class="in1"><div class="errore"><h1 style="font-size:24px">Dizionario non disponibile</h1><p>Il file del dizionario non si è caricato. Riprova tra poco.</p></div></div>');
      });
    } else filtra();
    primaVolta = false;
  }

  /* ============================================================
     LETTURE E LETTERATURA
     ============================================================ */
  function vistaLetture() {
    titoloDoc('Letture e letteratura');
    var L = window.LETTURE || { testi: [], intro: '' };
    var html = barra({ indietro: '#/', indietroLabel: 'Torna alla pagina iniziale', quando: 'Letture' }) +
      '<div class="in1"><header class="testata"><p class="occhiello">Letture e letteratura</p><h1>Leggere in coreano</h1><p class="sott">' + esc(L.intro) + '</p></header>' + avvisoVoceHTML() +
      '<div class="avviso-box"><b>Letture graduate</b>Ogni unità del corso ha la sua lettura graduata, con traduzione e glossario: le trovi nella tappa «Lettura» di ogni unità. <a href="#/">Torna al percorso</a>.</div>' +
      L.testi.map(function (t) {
        var fatta = !!P.sez['lettura:' + t.id], pk = 0;
        return '<article class="scheda-c" id="' + esc(t.id) + '"><p class="occhiello">' + esc(t.autoreIt) + ' · ' + esc(t.anno) + '</p>' +
          '<h2><span lang="ko" class="ko-t">' + esc(t.titolo) + '</span><span>' + esc(t.titoloIt) + '</span></h2>' +
          '<p class="it">' + esc(t.autore) + ', <i>' + esc(t.titolo) + '</i> (' + esc(t.anno) + ')</p>' +
          '<div class="poesia" id="poesia-' + esc(t.id) + '">' + t.strofe.map(function (s) {
            return '<div class="strofa">' + s.ko.map(function (riga) { return '<p class="verso" lang="ko" data-ko="' + esc(riga) + '"' + clipAttr('poesia-' + t.id + '-' + (pk++)) + '>' + esc(riga) + '</p>'; }).join('') + '</div>';
          }).join('') + '</div>' +
          '<div class="strumenti-voce"><button type="button" class="parla" data-sequenza="#poesia-' + esc(t.id) + ' .verso" data-eti="Ascolta la poesia" aria-pressed="false">' + svg('audio') + '<span>Ascolta la poesia</span></button></div>' +
          '<h3 style="font-size:18px;margin-top:18px">Traduzione italiana</h3>' + t.strofe.map(function (s) {
            return '<div class="versi-it">' + s.it.map(function (riga) { return '<p class="verso-it" style="font-size:16px;color:var(--ink);line-height:1.6">' + esc(riga) + '</p>'; }).join('') + '</div>';
          }).join('') +
          (t.note && t.note.length ? '<h3 style="font-size:18px;margin-top:18px">Note linguistiche e culturali</h3><ul class="note-l">' + t.note.map(function (n) { return '<li>' + n + '</li>'; }).join('') + '</ul>' : '') +
          (t.parole && t.parole.length ? '<h3 style="font-size:18px;margin-top:18px">Parole chiave</h3><div class="parole-c">' + t.parole.map(function (w) {
            return '<span class="parola-c"><span lang="ko">' + esc(w.ko) + '</span><span class="rom">' + esc(w.rom) + '</span> · ' + esc(w.it) + '</span>';
          }).join('') + '</div>' : '') +
          '<p class="licenza"><b>Fonte e licenza.</b> ' + t.licenza + '</p>' +
          '<div class="azioni"><button type="button" class="b2" data-segna="lettura:' + t.id + '" aria-pressed="' + (fatta ? 'true' : 'false') + '" data-ok="Testo letto" data-no="Segna come letto">' + (fatta ? svg('check') + 'Testo letto' : 'Segna come letto') + '</button></div></article>';
      }).join('') + '</div>';
    pagina(html); aggiornaAvvisiVoce(); primaVolta = false;
  }

  /* ============================================================
     CULTURA
     ============================================================ */
  function vistaCultura() {
    titoloDoc('Cultura coreana');
    var C = window.CULTURA || { intro: '', schede: [] };
    var html = barra({ indietro: '#/', indietroLabel: 'Torna alla pagina iniziale', quando: 'Cultura' }) +
      '<div class="in1"><header class="testata"><p class="occhiello">Cultura e società</p><h1>Cultura coreana</h1><p class="sott">' + esc(C.intro) + '</p></header>' + avvisoVoceHTML() +
      C.schede.map(function (s) {
        return '<article class="scheda-c"><p class="occhiello">' + esc(s.occhiello) + '</p><h2><span>' + esc(s.titolo) + '</span>' + (s.ko ? '<span lang="ko" class="ko-t">' + esc(s.ko) + '</span>' : '') + '</h2>' +
          s.paragrafi.map(function (p) { return '<p>' + p + '</p>'; }).join('') +
          (s.parole && s.parole.length ? '<div class="parole-c">' + s.parole.map(function (w) {
            return '<span class="parola-c"><span lang="ko">' + esc(w.ko) + '</span><span class="rom">' + esc(w.rom) + '</span> ' + esc(w.it) + parlaBtn(w.ko) + '</span>';
          }).join('') + '</div>' : '') + '</article>';
      }).join('') + '</div>';
    pagina(html); aggiornaAvvisiVoce(); primaVolta = false;
  }

  /* ============================================================
     MAPPA DEL VIAGGIO
     ============================================================ */
  function vistaMappa() {
    titoloDoc('La mappa del viaggio');
    var L = LUOGHI(), c = CORSO(), ids = tuttiIds();
    var raggiunte = ids.filter(function (id) { return !!P.cartoline[id]; }).length;
    var pp = prossimoPasso(), lp = pp ? luogoDi(pp.id) : null;
    var pins = ids.map(function (id, i) {
      var l = L.elenco[id] || {}, m = c.unita[id] || {}, lv = livelloDi(id);
      var fatta = !!P.cartoline[id];
      return '<a class="pin lv-' + esc(lv ? lv.id : '') + (fatta ? ' fatta' : '') + '" href="#/unita/' + id + '" style="left:' + (l.x / 420 * 100).toFixed(2) + '%;top:' + (l.y / 580 * 100).toFixed(2) + '%" title="Tappa ' + (i + 1) + ' · ' + esc(l.it || '') + '" aria-label="Tappa ' + (i + 1) + ': ' + esc(l.it || id) + ', ' + esc(m.titolo || '') + (fatta ? ' (cartolina raccolta)' : '') + '"><span aria-hidden="true">' + (fatta ? '✓' : (i + 1)) + '</span></a>';
    }).join('');
    var html = barra({ indietro: '#/', indietroLabel: 'Torna alla pagina iniziale', quando: 'Mappa' }) +
      '<div class="in1"><header class="testata"><p class="occhiello">Il viaggio · 한국</p><h1>La mappa del viaggio</h1><p class="sott">' + esc(L.intro) + '</p></header>' +
      '<div class="riepilogo"><span>Cartoline raccolte: <b>' + raggiunte + ' di ' + ids.length + '</b></span>' +
      (pp ? '<span>Tappa consigliata: <b>' + esc(lp ? lp.it : pp.id) + ' · ' + esc(pp.sez.nome) + '</b></span>' : '<span>Percorso completo: <b>tutte le tappe!</b></span>') + '</div>' +
      '<div class="mappa-box"><div class="mappa">' + (window.DISEGNI ? DISEGNI.mappa() : '') + pins + '</div>' +
      '<div class="legenda">' + c.livelli.map(function (lv) { return '<span class="leg lv-' + esc(lv.id) + '"><i></i>' + esc(lv.id) + '</span>'; }).join('') +
      '<span class="leg"><i class="fatta"></i>cartolina</span></div>' +
      '<p class="nota-mappa">' + esc(L.nota) + ' Tocca un punto per aprire l’unità.</p></div>' +
      '<h2 class="mappa-h2">Le 18 tappe</h2>' +
      c.livelli.map(function (lv) {
        return '<h3 class="liv-tit">Livello ' + esc(lv.id) + ' · ' + esc(lv.titolo) + '</h3><div class="indice-h">' + lv.unita.map(function (id) {
          var l = L.elenco[id] || {}, m = c.unita[id] || {}, n = ids.indexOf(id) + 1, fatta = !!P.cartoline[id];
          return '<a href="#/unita/' + id + '"' + (fatta ? ' class="fatta"' : '') + '><span class="n lv-' + esc(lv.id) + '" aria-hidden="true">' + (fatta ? '✓' : n) + '</span><span><b>' + esc(m.titolo || id) + '</b><small><span lang="ko">' + esc(l.ko || '') + '</span> ' + esc(l.it || '') + ' · ' + contaSezioni(id) + ' di ' + ID_SEZ.length + ' tappe' + (fatta ? ' · cartolina raccolta' : '') + '</small></span></a>';
        }).join('') + '</div>';
      }).join('') +
      '</div>';
    pagina(html); aggiornaAvvisiVoce(); primaVolta = false;
  }

  /* ============================================================
     GUIDA E IMPOSTAZIONI
     ============================================================ */
  function impRiga(nome, spiega, chiave, opzioni) {
    return '<div class="imp-riga"><span class="nome">' + nome + '<small>' + spiega + '</small></span><div class="seg-bottoni" role="group" aria-label="' + nome.replace(/<[^>]+>/g, '') + '">' +
      opzioni.map(function (o) { return '<button type="button" data-imp="' + chiave + '" data-val="' + o[0] + '">' + o[1] + '</button>'; }).join('') + '</div></div>';
  }
  function vistaGuida() {
    titoloDoc('Guida e impostazioni');
    var c = CORSO(), tot = tuttiIds().length, preparazione = 0;
    var dueN = dovuti().length, errN = contaErrori(), ripN = Object.keys(P.rip).length;
    c.livelli.forEach(function (l) { preparazione += (l.presto || []).length; });
    var fatte = fatteSezioni();
    var hg = window.HANGUL ? window.HANGUL.lezioni : [];
    var hgFat = hg.filter(function (h) { return lezioneHangulFatta(h.id); }).length;
    var cartN = tuttiIds().filter(function (id) { return !!P.cartoline[id]; }).length;
    var statoVoce = !('speechSynthesis' in window) ? 'Questo browser non può leggere i testi senza audio registrato. Gli audio MP3 del corso funzionano lo stesso.' :
      voceKo ? 'Voce coreana trovata: ' + esc(voceKo.name) + ' (' + esc(voceKo.lang) + ').' :
      voci.length === 0 ? 'Il browser non ha ancora comunicato le voci disponibili. Se non senti nulla, controlla le impostazioni del dispositivo.' :
      'Nessuna voce coreana (ko-KR) trovata su questo dispositivo.';
    var html = barra({ indietro: '#/', indietroLabel: 'Torna alla pagina iniziale', quando: 'Guida' }) +
      '<div class="in1 guida"><header class="testata"><p class="occhiello">Guida</p><h1>Come funziona il corso</h1><p class="sott">Impostazioni, voce, salvataggio, crediti e stato dei contenuti.</p></header>' +
      '<h2>Come è fatto il percorso</h2>' +
      '<p>Il corso parte dall’alfabeto Hangul (tre lezioni con esercizi) e poi sale per livelli, dall’A1 al C1. Ogni unità ha sette tappe: <b>Lezione</b>, <b>Grammatica</b>, <b>Vocabolario</b>, <b>Lettura</b>, <b>Scrittura</b>, <b>Esercizi</b> e <b>Prova finale</b>. Una tappa diventa «fatta» quando la segni come letta (o quando finisci gli esercizi e la prova).</p>' +
      '<p>Gli esercizi sono di nove tipi: scelta multipla, completamento, abbinamento, riordino, ascolto, pronuncia, dettato, trova l’errore e trasformazione della frase. Dopo ogni risposta trovi la correzione con la spiegazione; durante gli esercizi puoi aprire «Rivedi la regola». Se sbagli, l’esercizio torna a fine tappa e nel ripasso di domani. La prova finale di ogni unità ripesca sei esercizi in ordine nuovo; le prove di livello pescano dieci esercizi dalle unità del livello.</p>' +
      '<p>Nella pagina iniziale trovi «Continua», cioè la prima tappa da fare, e il riquadro del <b>ripasso</b>. Se chiudi la pagina a metà esercizi, quando torni riprendi dalla stessa domanda. In lettura puoi toccare una parola coreana per vederne il significato; in lezione e in lettura «Ascolta tutto» legge una frase alla volta, evidenziando quella in corso.</p>' +
      '<h2>Voce e pronuncia</h2>' +
      '<p>Le frasi principali del corso hanno un <b>audio registrato</b> (file MP3): le battute della lezione, i paragrafi della lettura, le parole del vocabolario con il loro esempio, gli esercizi di ascolto, dettato e pronuncia, i versi delle poesie e le parole dell’alfabeto. Gli esempi di grammatica, le frasi di scrittura, il dizionario e la cultura usano la <b>voce coreana del browser</b> (<span lang="ko">ko-KR</span>), cioè la sintesi vocale del dispositivo. «Lentamente» rallenta l’audio o la voce.</p>' +
      '<p role="status"><b>Stato su questo dispositivo:</b> ' + statoVoce + (voceKo ? '' : ' Gli audio MP3 funzionano comunque.') + '</p>' +
      '<ul><li><b>Android:</b> Impostazioni → Sistema → Lingue e immissione → Uscita testo in voce → Scegli una voce → scarica il coreano.</li>' +
      '<li><b>iPhone e iPad:</b> Impostazioni → Accessibilità → Contenuti letti ad alta voce → Voci → Coreano.</li>' +
      '<li><b>Windows:</b> Impostazioni → Data e ora e lingua → Lingua e area geografica → Aggiungi una lingua → Coreano, con il pacchetto di sintesi vocale.</li>' +
      '<li><b>Mac:</b> Impostazioni di Sistema → Accessibilità → Contenuti letti ad alta voce → Voci di sistema → Gestisci voci → Coreano.</li>' +
      '<li><b>Chrome e Firefox su computer:</b> usano le voci del sistema operativo. Dopo l’installazione può servire riavviare il browser.</li></ul>' +
      '<p>I pulsanti «Molto lenta», «Lenta», «Normale» e «Veloce» cambiano la velocità degli audio e della voce; la velocità si imposta qui sotto. «Ascolta tutto» legge una lezione, una lettura o una poesia frase per frase, evidenziando quella in corso. Con «Ascolto automatico» attivo, dopo ogni esercizio il corso legge la risposta giusta in coreano. La romanizzazione segue il sistema rivisto (<i>Revised Romanization of Korean</i>, 2000) e rappresenta la pronuncia reale, non l’ortografia lettera per lettera.</p>' +
      '<h2>Impostazioni</h2><div class="impostazioni">' +
      impRiga('Tema', 'Chiaro, scuro o come il dispositivo. È lo stesso del resto del sito se scegli «Automatico».', 'tema', [['auto', 'Automatico'], ['chiaro', 'Chiaro'], ['scuro', 'Scuro']]) +
      impRiga('Romanizzazione', 'Mostra la pronuncia in lettere latine sotto il coreano.', 'romanizzazione', [['true', 'Mostra'], ['false', 'Nascondi']]) +
      impRiga('Velocità della voce', 'Si applica agli audio e ai pulsanti «Ascolta».', 'velocita', [['0.75', 'Molto lenta'], ['0.9', 'Lenta'], ['1', 'Normale'], ['1.15', 'Veloce']]) +
      impRiga('Ascolto automatico', 'Legge la risposta giusta in coreano dopo ogni esercizio.', 'autoAudio', [['true', 'Sì'], ['false', 'No']]) +
      '</div>' +
      '<h2>Accessibilità e lettura</h2><div class="impostazioni">' +
      impRiga('Dimensione del testo', 'Ingrandisce o rimpicciolisce i contenuti del corso.', 'testo', [['90', '90%'], ['100', '100%'], ['115', '115%'], ['130', '130%']]) +
      impRiga('Carattere ad alta leggibilità', 'Usa un carattere semplice, con lettere ben distinte.', 'leggibile', [['true', 'Sì'], ['false', 'No']]) +
      impRiga('Interlinea ampia', 'Aumenta lo spazio tra le righe di testo.', 'interlinea', [['true', 'Sì'], ['false', 'No']]) +
      impRiga('Contrasto alto', 'Rende più scuri i testi secondari e più netti i bordi.', 'contrasto', [['true', 'Sì'], ['false', 'No']]) +
      impRiga('Animazioni', 'Scegli «Riduci» per togliere movimenti e transizioni.', 'movimento', [['true', 'Mantieni'], ['false', 'Riduci']]) +
      impRiga('Traduzioni subito visibili', 'Mostra l’italiano in lezione e in lettura. Con «No» compare solo con il pulsante «Mostra l’italiano».', 'traduzioni', [['true', 'Sì'], ['false', 'No']]) +
      '</div>' +
      '<h2>Ripasso</h2>' +
      '<p>Ogni risposta conta. Un esercizio sbagliato torna nel <b>ripasso di domani</b> e resta nell’elenco degli errori finché non lo azzecchi. Un esercizio giusto torna dopo 2, 5, 12, 30 e 75 giorni. Il ripasso di oggi e gli errori da rivedere sono nella <a href="#/">pagina iniziale</a>; gli errori di un’unità sono anche nella pagina dell’unità.</p>' +
      '<div class="riepilogo"><span>Esercizi da ripassare oggi: <b>' + dueN + '</b></span><span>Errori da rivedere: <b>' + errN + '</b></span><span>Esercizi in programma: <b>' + ripN + '</b></span></div>' +
      '<h2>Progressi e salvataggio</h2>' +
      '<p>Progressi, ripasso, testi scritti e impostazioni restano solo nel browser di questo dispositivo (<i>localStorage</i>): non c’è un account, non si invia nulla a nessun server e non ci sono cookie né tracciamenti. Se cancelli i dati del sito riparti da capo; per portare i progressi su un altro dispositivo usa il codice qui sotto.</p>' +
      '<div class="riepilogo"><span>Unità: <b>' + tot + '</b></span>' + (preparazione ? '<span>Unità in preparazione: <b>' + preparazione + '</b></span>' : '') + '<span>Sezioni completate: <b>' + fatte + '/' + totaleSezioni() + '</b></span><span>Cartoline: <b>' + cartN + '/' + tot + '</b></span><span>Lezioni Hangul: <b>' + hgFat + '/' + hg.length + '</b></span></div>' +
      '<details class="codice-box"><summary>Codice per spostare i progressi su un altro dispositivo</summary>' +
      '<p>Copia il codice e incollalo nella stessa sezione dell’altro dispositivo. Contiene solo i progressi del corso, non i testi delle lezioni.</p>' +
      '<label for="cod-prog" class="salta">Codice dei progressi</label><textarea id="cod-prog" class="ta codice-ta" rows="4" spellcheck="false" autocapitalize="off" placeholder="Premi «Mostra il codice» per generarlo, oppure incolla qui un codice e premi «Carica il codice incollato»."></textarea>' +
      '<div class="azioni"><button type="button" class="b2" id="mostra-cod">Mostra il codice</button><button type="button" class="b2" id="copia-cod">Copia</button><button type="button" class="b2" id="carica-cod">Carica il codice incollato</button></div>' +
      '<p class="salvato" id="cod-stato" role="status"></p></details>' +
      '<h2>Uso offline</h2>' +
      '<p>Il corso funziona anche senza connessione per le pagine che hai già aperto. Con un tocco puoi salvare tutto sul dispositivo: tutte le unità, gli audio MP3, il dizionario, gli stili e i caratteri.</p>' +
      '<div class="azioni"><button type="button" class="b2" id="scarica-offline">' + svg('offline') + 'Scarica tutto per l’offline</button></div>' +
      '<p class="salvato" id="off-stato" role="status"></p>' +
      '<div class="azioni"><button type="button" class="b2 pericolo" id="azzera-progressi">Ricomincia il corso da capo</button></div>' +
      '<h2>Cosa è pronto e cosa manca</h2>' +
      '<p>Qui sotto lo stato reale dei contenuti, senza nascondere nulla.</p>' +
      '<table class="stato-tab"><thead><tr><th scope="col">Parte</th><th scope="col">Stato</th><th scope="col">Note</th></tr></thead><tbody>' +
      '<tr><td>Alfabeto Hangul</td><td class="si">Pronto</td><td>' + hg.length + ' lezioni: lettere e sillabe, batchim, regole di pronuncia. Ognuna con esercizi.</td></tr>' +
      c.livelli.map(function (l) {
        var haPresto = (l.presto || []).length > 0;
        return '<tr><td>Livello ' + esc(l.id) + ' · ' + esc(l.titolo) + '</td><td class="' + (haPresto ? 'no' : 'si') + '">' + (haPresto ? 'Parziale' : 'Pronto') + '</td><td>' + l.unita.length + ' unità pronte' + (haPresto ? '; in preparazione: ' + l.presto.map(function (p) { return esc(p.titolo); }).join(', ') + '.' : '.') + '</td></tr>';
      }).join('') +
      '<tr><td>Esercizi interattivi</td><td class="si">Pronti</td><td>Nove tipi: scelta multipla, completamento, abbinamento, riordino, ascolto, pronuncia, dettato, trova l’errore, trasformazione. Con correzione, spiegazione e «Rivedi la regola».</td></tr>' +
      '<tr><td>Ripasso e progressi</td><td class="si">Pronti</td><td>Ripasso nel tempo (2, 5, 12, 30, 75 giorni), ripasso degli errori, ripresa dell’esercizio in corso, codice per esportare e importare i progressi, ascolto automatico.</td></tr>' +
      '<tr><td>Mappa e cartoline</td><td class="si">Pronte</td><td>Mappa del viaggio con 18 tappe, illustrazione di ogni luogo e cartolina quando l’unità è completa.</td></tr>' +
      '<tr><td>Audio MP3</td><td class="si">Pronti</td><td>' + (window.VOCE ? window.VOCE.length : 0) + ' clip registrate: lezione, lettura, vocabolario, esercizi di ascolto, dettato e pronuncia, poesie, alfabeto. Il resto usa la voce del browser.</td></tr>' +
      '<tr><td>Voce</td><td class="si">Pronta</td><td>Sintesi vocale del browser in coreano (ko-KR) per gli altri testi, «Ascolta tutto» con la frase evidenziata, velocità e ascolto automatico. Gli audio sono sintetizzati, non voci di madrelingua.</td></tr>' +
      '<tr><td>Dizionario</td><td class="si">Pronto</td><td>Lessico del corso, con ricerca in coreano, romano e italiano.</td></tr>' +
      '<tr><td>Letture e letteratura</td><td class="si">Pronte</td><td>Letture graduate in ogni unità e ' + (window.LETTURE ? window.LETTURE.testi.length : 0) + ' testi classici di pubblico dominio con traduzione.</td></tr>' +
      '<tr><td>Cultura coreana</td><td class="si">Pronta</td><td>' + (window.CULTURA ? window.CULTURA.schede.length : 0) + ' schede.</td></tr>' +
      '<tr><td>Esami TOPIK</td><td class="no">Parziale</td><td>Informazioni sul TOPIK, esempi originali di prove e prove di livello interne. Non sono prove ufficiali né certificazioni.</td></tr>' +
      '</tbody></table>' +
      '<h2>Crediti e licenze</h2>' +
      '<ul><li><b>Contenuti didattici</b> (testi, grammatica, esercizi, traduzioni italiane, illustrazioni e codice): © 2026 Aldo Dadone, licenza <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/deed.it" rel="noopener">CC BY-NC-SA 4.0</a>.</li>' +
      '<li><b>Audio:</b> file MP3 generati con <a href="https://github.com/OHF-Voice/piper1-gpl" rel="noopener">Piper</a> e la voce coreana <i>ko_KR-kss-medium</i>, addestrata sul <i>Korean Single Speaker Speech Dataset</i> (KSS, CC BY-NC-SA 4.0).</li>' +
      '<li><b>Testi letterari:</b> di pubblico dominio (황진이, 김소월, 윤동주). Fonti e dettagli nella pagina <a href="#/letture">Letture e letteratura</a>.</li>' +
      '<li><b>Romanizzazione:</b> sistema rivisto della lingua coreana (<i>Revised Romanization of Korean</i>), National Institute of Korean Language, 2000.</li>' +
      '<li><b>Caratteri:</b> Nunito (SIL Open Font License 1.1) per i testi, Inter (SIL Open Font License 1.1) per il menù del sito. Il coreano usa i caratteri di sistema del dispositivo (<i>Apple SD Gothic Neo</i>, <i>Malgun Gothic</i>, <i>Noto Sans KR</i>).</li>' +
      '<li><b>Nessun servizio esterno:</b> il corso è statico, senza backend, senza login e senza librerie.</li></ul>' +
      '<p class="nota-pronta">Versione dei file: ' + VER + '. I progressi, il ripasso e gli errori si salvano in <code>asvakorean-progresso</code>; le impostazioni in <code>asvakorean-impostazioni</code>.</p>' +
      '</div>';
    pagina(html); aggiornaAvvisiVoce(); sincronizzaImp();
    collegaGuida();
    primaVolta = false;
  }
  function collegaGuida() {
    var az = $('#azzera-progressi');
    if (az) az.addEventListener('click', function () {
      if (!az.classList.contains('conferma')) {
        az.classList.add('conferma');
        az.textContent = 'Sei sicuro? Tocca di nuovo per cancellare tutti i progressi';
        clearTimeout(collegaGuida.t);
        collegaGuida.t = setTimeout(function () {
          if (document.body.contains(az)) { az.classList.remove('conferma'); az.textContent = 'Ricomincia il corso da capo'; }
        }, 6000);
        return;
      }
      clearTimeout(collegaGuida.t);
      P = normalizzaP({});
      salvaPSubito();
      try { sessionStorage.removeItem('asvakorean-qui'); } catch (e) {}
      vistaGuida();
      mostraAvviso('Progressi azzerati. Il corso riparte da capo.');
    });
    var mc = $('#mostra-cod');
    if (mc) mc.addEventListener('click', function () {
      var t = $('#cod-prog');
      t.value = JSON.stringify(P); t.focus(); t.select();
      $('#cod-stato').textContent = 'Codice pronto: copialo con «Copia» oppure a mano.';
    });
    var cc = $('#copia-cod');
    if (cc) cc.addEventListener('click', function () {
      var t = $('#cod-prog');
      if (!t.value.trim()) t.value = JSON.stringify(P);
      var fatto = function () { $('#cod-stato').textContent = 'Codice copiato.'; };
      var fallito = function () { t.focus(); t.select(); $('#cod-stato').textContent = 'Copia non riuscita: il codice è selezionato, copialo a mano.'; };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t.value).then(fatto).catch(fallito);
      else fallito();
    });
    var ca = $('#carica-cod');
    if (ca) ca.addEventListener('click', function () {
      var t = $('#cod-prog'), st = $('#cod-stato'), dato;
      try { dato = JSON.parse(t.value.trim()); } catch (e) { st.textContent = 'Il codice non è valido: incolla il testo completo, senza modifiche.'; return; }
      if (!dato || typeof dato !== 'object' || !dato.sez || typeof dato.sez !== 'object' || !dato.es || typeof dato.es !== 'object') { st.textContent = 'Il codice non contiene i progressi del corso.'; return; }
      var q = normalizzaP(dato), nSez = Object.keys(q.sez).length, nEs = Object.keys(q.es).length;
      P = q; salvaPSubito();
      try { sessionStorage.removeItem('asvakorean-qui'); } catch (e) {}
      vistaGuida();
      mostraAvviso('Progressi caricati: ' + (nSez === 1 ? '1 sezione' : nSez + ' sezioni') + ' e ' + (nEs === 1 ? '1 esercizio' : nEs + ' esercizi') + '.');
    });
    var so = $('#scarica-offline');
    if (so) so.addEventListener('click', function () { scaricaTutto(so); });
  }
  function scaricaTutto(btn) {
    var st = $('#off-stato');
    if (!('serviceWorker' in navigator) || !navigator.serviceWorker.controller || !('caches' in window)) {
      if (st) st.textContent = 'L’offline funziona solo sul sito pubblicato (HTTPS), dopo un ricaricamento della pagina.';
      return;
    }
    var urls = ['stile.css?v=' + VER, 'app.js?v=' + VER, 'dati/dizionario.js?v=' + VER, 'dati/luoghi.js?v=' + VER, 'disegni.js?v=' + VER];
    tuttiIds().forEach(function (id) { urls.push('unita/' + id + '.js?v=' + VER); });
    (window.VOCE || []).forEach(function (id) { urls.push(clipURL(id)); });
    var fatti = 0, errori = 0, prossimo = 0;
    btn.disabled = true;
    function aggiorna() { btn.textContent = 'Scarico… ' + fatti + '/' + urls.length; }
    function lavora() {
      if (prossimo >= urls.length) return Promise.resolve();
      var u = urls[prossimo++];
      return fetch(u).then(function (r) { if (!r.ok) errori++; return r.blob(); }).catch(function () { errori++; }).then(function () {
        fatti++;
        if (fatti % 10 === 0) aggiorna();
        return lavora();
      });
    }
    aggiorna();
    var lavori = [];
    for (var k = 0; k < 6; k++) lavori.push(lavora());
    Promise.all(lavori).then(function () {
      btn.disabled = false;
      btn.innerHTML = svg('offline') + 'Scarica tutto per l’offline';
      if (st) st.textContent = errori ? 'Salvati ' + (fatti - errori) + ' file su ' + urls.length + ': alcuni non si sono scaricati. Riprova con una connessione migliore.' : 'Fatto: tutte le unità, gli audio, il dizionario e gli stili sono salvati per l’uso offline.';
      mostraAvviso(errori ? 'Download offline incompleto.' : 'Corso pronto per l’offline.');
    });
  }

  /* ============================================================
     EVENTI GLOBALI
     ============================================================ */
  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-tema]');
    if (t) {
      IMP.tema = temaMostrato() === 'dark' ? 'chiaro' : 'scuro';
      salvaIMP(); applicaTema(); disegna(); return;
    }
    var s = e.target.closest('[data-segna]');
    if (s) {
      var key = s.getAttribute('data-segna'), ora = !P.sez[key];
      if (ora) P.sez[key] = true; else delete P.sez[key];
      salvaP();
      s.setAttribute('aria-pressed', ora ? 'true' : 'false');
      s.innerHTML = ora ? svg('check') + esc(s.getAttribute('data-ok')) : esc(s.getAttribute('data-no'));
      if (ora && controllaCartolina(key.split(':')[0])) { var lc = luogoDi(key.split(':')[0]); if (lc) mostraAvviso('Nuova cartolina da ' + lc.it + '!'); }
      return;
    }
    var ti = e.target.closest('[data-toggle-it]');
    if (ti) {
      IMP.traduzioni = !(IMP.traduzioni !== false);
      salvaIMP(); applicaTema();
      return;
    }
    var pw = e.target.closest('[data-parola-ko]');
    if (pw) {
      var tok = pw.getAttribute('data-parola-ko'), esito = $('#glossa-esito');
      $$('.par.attiva').forEach(function (x) { x.classList.remove('attiva'); });
      pw.classList.add('attiva');
      if (!esito) return;
      var g = cercaGlossa(tok), w = pulisciParola(tok), gv = (g && g.forma && window.__glossa) ? window.__glossa[g.forma] : null;
      if (g) {
        esito.innerHTML = '<span lang="ko" class="ko">' + esc(w || tok) + '</span>' + (g.voce.rom ? ' <span class="rom inl">' + esc(g.voce.rom) + '</span>' : '') +
          (g.forma ? ' → <span lang="ko" class="ko">' + esc(g.forma) + '</span>' + (gv && gv.rom ? ' <span class="rom inl">' + esc(gv.rom) + '</span>' : '') : '') +
          ' · <b>' + esc(g.voce.it) + '</b>' + (g.voce.notaLessico ? '<span class="nota-glossa">' + esc(g.voce.notaLessico) + '</span>' : '');
      } else {
        esito.innerHTML = '<span lang="ko" class="ko">' + esc(tok) + '</span> non è nel glossario di questa unità. Cerca nel <a href="#/dizionario">dizionario</a>.';
      }
      return;
    }
    var imp = e.target.closest('[data-imp]');
    if (imp) {
      var k = imp.getAttribute('data-imp'), v = imp.getAttribute('data-val'), base = IMP0[k];
      if (typeof base === 'number') v = parseFloat(v);
      else if (typeof base === 'boolean') v = (v === 'true');
      IMP[k] = v; salvaIMP(); applicaTema();
      return;
    }
    var c = e.target.closest('[data-completa]');
    if (c) {
      var ck = c.getAttribute('data-completa'), ta = $('#testo');
      if (ta && ta.value.trim().length < 10) { $('#salvato-stato').textContent = 'Scrivi almeno una frase prima di segnare la scrittura come completata.'; ta.focus(); return; }
      P.sez[ck] = true; salvaP();
      c.setAttribute('aria-pressed', 'true');
      c.innerHTML = svg('check') + 'Scrittura completata';
      $('#salvato-stato').textContent = 'Scrittura salvata e segnata come completata.';
      if (controllaCartolina(ck.split(':')[0])) { var lt = luogoDi(ck.split(':')[0]); if (lt) mostraAvviso('Nuova cartolina da ' + lt.it + '!'); }
      return;
    }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    var box = $('#box-regola');
    if (box && !box.hidden) {
      box.hidden = true;
      var br = $('#bt-regola');
      if (br) { br.setAttribute('aria-expanded', 'false'); br.innerHTML = svg('regole') + 'Rivedi la regola'; br.focus({ preventScroll: true }); }
    }
    fermaSeq();
  });

  /* ---------- avvio ---------- */
  function init() {
    applicaTema();
    caricaVoci();
    if (!location.hash) { try { history.replaceState(null, '', location.pathname + location.search + '#/'); } catch (e) {} }
    disegna();
    setTimeout(caricaVoci, 700);
    if ('serviceWorker' in navigator && location.protocol === 'https:') {
      window.addEventListener('load', function () { navigator.serviceWorker.register('sw.js').catch(function () {}); });
    }
  }
  window.addEventListener('hashchange', disegna);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
