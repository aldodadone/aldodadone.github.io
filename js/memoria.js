/* ==========================================================================
   La memoria delle pagine: uscendo e tornando, ogni pagina è come la si è
   lasciata. Vale per tutto il sito, senza richieste di rete.

   Da sé tiene, in ogni pagina che carica questo file:
   - quello che si scrive o si sceglie nei moduli (<form>);
   - i riquadri <details> aperti o chiusi, tranne menù e tendine;
   - le file che scorrono di lato (.storie, .binario).
   Un modulo che si salva già da solo porta data-memoria="no".

   Il resto lo chiede lo script che lo gestisce, che va caricato dopo:
     Memoria.ricorda('filtro', 'loghi')   e poi   Memoria.leggi('filtro')

   Sta in sessionStorage: resta in questa scheda finché non la si chiude, e la
   versione inglese di una pagina ricorda le stesse cose di quella italiana.
   Quello che deve durare di più (testi, esercizi, corsi) ha la sua memoria.
   ========================================================================== */
(function () {
  'use strict';
  var CHIAVE = 'aldodadone.pagina.' + location.pathname.replace(/^\/en\//, '/').replace(/index\.html$/, '');
  var FERMI = /^(password|file|hidden|submit|button|reset|image)$/;
  var ricordi = {}, voci = [];
  try { ricordi = JSON.parse(sessionStorage.getItem(CHIAVE)) || {}; } catch (e) { /* si parte da zero */ }

  function scrivi() {
    try { sessionStorage.setItem(CHIAVE, JSON.stringify(ricordi)); } catch (e) { /* vale finché la pagina è aperta */ }
  }
  /* undefined toglie il ricordo */
  function ricorda(nome, valore) { ricordi[nome] = valore; scrivi(); }
  window.Memoria = { leggi: function (nome) { return ricordi[nome]; }, ricorda: ricorda };

  function tutti(sel) { return [].slice.call(document.querySelectorAll(sel)); }
  function avvisa(el, tipo) { el.dispatchEvent(new Event(tipo, { bubbles: true })); }

  /* una voce sa leggere com'è adesso un elemento e rimetterlo com'era;
     «partenza» è com'è la pagina appena arrivata: se non cambia, non si salva */
  function voce(nome, leggi, metti) {
    var v = { nome: nome, leggi: leggi, partenza: leggi() }, prima = ricordi[nome];
    voci.push(v);
    if (prima !== undefined && prima !== v.partenza) metti(prima);
  }
  function campo(c, nome) {
    if (FERMI.test(c.type) || c.readOnly) return;
    if (c.type === 'radio' || c.type === 'checkbox') {
      voce(nome + '=' + c.value, function () { return c.checked; }, function (x) { c.checked = x; if (x || c.type === 'checkbox') avvisa(c, 'change'); });
    } else if (c.tagName === 'SELECT') {
      /* il posto e non il testo: così vale anche nell'altra lingua */
      voce(nome, function () { return c.selectedIndex; }, function (x) { if (c.options[x]) { c.selectedIndex = x; avvisa(c, 'change'); } });
    } else if ('value' in c && c.tagName !== 'BUTTON' && c.tagName !== 'OUTPUT') {
      voce(nome, function () { return c.value; }, function (x) { c.value = x; avvisa(c, 'input'); });
    }
  }
  function avvia() {
    tutti('form:not([data-memoria="no"])').forEach(function (f, i) {
      [].forEach.call(f.elements, function (c, j) { campo(c, 'campo:' + (f.id || i) + ':' + (c.name || c.id || j)); });
    });
    tutti('details:not(.menu,.tendina,.lettura,[data-memoria="no"])').forEach(function (d, i) {
      voce('aperto:' + (d.id || i), function () { return d.open; }, function (x) { d.open = x; });
    });
    tutti('.storie,.binario').forEach(function (s, i) {
      voce('fila:' + i, function () { return Math.round(s.scrollLeft); }, function (x) { s.scrollTo({ left: x, behavior: 'instant' }); });
    });
  }
  /* si salva quando si esce, com'è in quel momento: un modulo svuotato resta vuoto */
  function salva() {
    voci.forEach(function (v) {
      var ora = v.leggi();
      ricordi[v.nome] = ora === v.partenza ? undefined : ora;
    });
    if (voci.length) scrivi();
  }
  window.addEventListener('pagehide', salva);
  document.addEventListener('visibilitychange', function () { if (document.hidden) salva(); });
  /* dopo tutti gli altri script, che possono ancora cambiare la pagina */
  if (document.readyState === 'complete') avvia();
  else document.addEventListener('DOMContentLoaded', avvia);
})();
