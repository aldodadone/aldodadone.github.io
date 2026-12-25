/* storie dall'aula: sul telefono scorrono di lato, una alla volta,
   con due frecce ai lati. Su schermi più larghi restano in griglia. */
(function () {
  'use strict';
  var box = document.querySelector('.storie');
  if (!box) return;
  var en = (document.documentElement.lang || '').indexOf('en') === 0;
  var giro = document.createElement('div');
  giro.className = 'storie-giro';
  box.parentNode.insertBefore(giro, box);
  giro.appendChild(box);
  box.tabIndex = 0;
  box.setAttribute('role', 'group');
  box.setAttribute('aria-labelledby', 't-storie');
  function freccia(dir, etichetta, d) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'storie-freccia storie-' + (dir < 0 ? 'prima' : 'dopo');
    b.setAttribute('aria-label', etichetta);
    b.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="' + d + '"/></svg>';
    b.addEventListener('click', function () {
      var card = box.querySelector('.storia');
      var passo = card ? card.offsetWidth + parseFloat(getComputedStyle(box).columnGap || 0) : box.clientWidth;
      box.scrollBy({ left: dir * passo, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    });
    giro.appendChild(b);
    return b;
  }
  var prima = freccia(-1, en ? 'Previous story' : 'Storia precedente', 'M14.5 6l-6 6 6 6');
  var dopo = freccia(1, en ? 'Next story' : 'Storia successiva', 'M9.5 6l6 6-6 6');
  function aggiorna() {
    var max = box.scrollWidth - box.clientWidth - 2;
    prima.disabled = box.scrollLeft <= 2;
    dopo.disabled = box.scrollLeft >= max;
  }
  box.addEventListener('scroll', function () { window.requestAnimationFrame(aggiorna); }, { passive: true });
  window.addEventListener('resize', aggiorna);
  aggiorna();
})();
