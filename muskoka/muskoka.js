/* Muskoka · animazioni d'entrata: ogni elemento appare una volta sola,
   quando entra nello schermo. Niente movimento continuo. © 2026 Aldo Dadone */
(function () {
  'use strict';
  var calmo = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (calmo || !('IntersectionObserver' in window)) return;

  var gruppi = [
    '.sezione h2', '.sezione .intro', '.tesi', '.ragioni > li', '.onesta',
    '.griglia > .card', '.nota-prezzi', '.concept', '.numeri > li', '.elenco > li',
    '.certificazioni', '.passi > li', '.pratico > div', '.storia p', '.invito'
  ];
  var elementi = document.querySelectorAll(gruppi.join(','));
  for (var i = 0; i < elementi.length; i++) {
    var el = elementi[i];
    el.classList.add('rivela');
    /* sfalsa i fratelli dello stesso gruppo: 70 ms l'uno, al massimo 6 */
    var n = 0, p = el.previousElementSibling;
    while (p && n < 6) { if (p.tagName === el.tagName) n++; p = p.previousElementSibling; }
    el.style.setProperty('--ritardo', (n * 70) + 'ms');
  }
  document.documentElement.classList.add('anima');

  var osserva = new IntersectionObserver(function (voci) {
    voci.forEach(function (v) {
      if (!v.isIntersecting) return;
      v.target.classList.add('visibile');
      osserva.unobserve(v.target);
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });

  for (var j = 0; j < elementi.length; j++) osserva.observe(elementi[j]);
})();
