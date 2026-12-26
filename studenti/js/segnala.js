// «Segnala un errore»: si dice che cosa non va e si apre il modulo Contatti con
// il messaggio già scritto. Da qui non parte niente da solo.
const COSE = ['La risposta giusta è un’altra', 'La domanda non si capisce', 'C’è un errore di scrittura'];

export function bottoneSegnala(id) {
  return `<button type="button" class="segnala" data-segnala="${id.replace(/[^\w|.-]/g, '')}">Segnala un errore</button>`;
}

document.addEventListener('click', (ev) => {
  const apri = ev.target.closest('[data-segnala]');
  if (!apri) return;
  const domanda = apri.closest('.prova-riga')?.querySelector('.domanda-riga') ?? document.getElementById('domanda');
  const scelte = document.createElement('div');
  scelte.className = 'segnala-scelte';
  scelte.setAttribute('role', 'group');
  scelte.setAttribute('aria-label', 'Che cosa non va?');
  scelte.innerHTML = COSE.map((cosa) => {
    const testo = `${cosa}.\nDomanda ${apri.dataset.segnala}: ${domanda?.textContent.trim() ?? ''}`;
    const dove = new URL('../../contatti.html', import.meta.url);
    dove.searchParams.set('errore', testo);
    return `<a class="segnala" href="${dove.href.replace(/&/g, '&amp;')}#t-form" target="_blank">${cosa}</a>`;
  }).join('');
  apri.replaceWith(scelte);
  scelte.querySelector('a').focus({ preventScroll: true });
});
