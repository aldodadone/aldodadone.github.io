/* temi d'aula: sul telefono diventano un elenco a fisarmonica,
   un tocco sul titolo apre la descrizione. Su schermi larghi resta la griglia.
   Senza JavaScript le descrizioni restano tutte visibili. */
(function () {
  'use strict';
  var voci = document.querySelectorAll('.schede-temi > li');
  if (!voci.length) return;
  var M = window.Memoria;
  [].forEach.call(voci, function (li, i) {
    var h = li.querySelector('h3');
    var p = li.querySelector('p');
    if (!h || !p) return;
    var corpo = document.createElement('div');
    corpo.className = 'tema-corpo';
    corpo.id = 'tema-' + i;
    var dentro = document.createElement('div');
    p.parentNode.insertBefore(corpo, p);
    dentro.appendChild(p);
    corpo.appendChild(dentro);
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'tema-apri';
    b.setAttribute('aria-expanded', 'false');
    b.setAttribute('aria-controls', corpo.id);
    b.innerHTML = '<span>' + h.innerHTML + '</span><svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9.5l6 6 6-6"/></svg>';
    h.innerHTML = '';
    h.appendChild(b);
    b.addEventListener('click', function () {
      var aperto = li.classList.toggle('aperto');
      b.setAttribute('aria-expanded', aperto ? 'true' : 'false');
      if (M) M.ricorda(corpo.id, aperto || undefined);
    });
    if (M && M.leggi(corpo.id)) { li.classList.add('aperto'); b.setAttribute('aria-expanded', 'true'); }
  });
  document.documentElement.classList.add('temi-attivi');
})();
