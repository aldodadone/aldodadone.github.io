// Pagina dei test delle università private: si sceglie l'ateneo e il corso, e
// sotto compare com'è fatto quel test. Ricorda l'ultima scelta sul dispositivo.
import { esc } from '../../js/comune.js?v=202612311700';
import { NOMI, PRIVATE, massimoDi, minutiDi, numero, quanteDi, quanteIn, valori } from '../../js/private.js?v=202612311700';

const CHIAVE = 'aldodadone.privata.scelta.v1';
const form = document.getElementById('scegli-privata');
const { ateneo, corso } = form.elements;
const scheda = document.getElementById('scheda-test');

const atenei = [...new Set(PRIVATE.map((t) => t.ateneo))];
const corsiDi = (nome) => PRIVATE.filter((t) => t.ateneo === nome);
const attuale = () => PRIVATE.find((t) => t.id === corso.value);

function riempi(campo, voci, valore) {
  campo.innerHTML = voci.map(([v, t]) => `<option value="${esc(v)}">${esc(t)}</option>`).join('');
  if (voci.some(([v]) => v === valore)) campo.value = valore;
}

function sezione(x, t) {
  const quante = x.inglese && t.lingua !== 'en' ? (x.inglese === x.n ? ', in inglese' : `, ${x.inglese} in inglese`) : '';
  return `<li><b>${x.n}</b> ${esc(NOMI[x.materia])}${x.botanica ? ' con botanica' : ''}${quante}</li>`;
}

function parte(p, k, t) {
  const v = valori(t, p);
  const punti = t.parti.length > 1 && p.giusta ? ` · +${numero(v.giusta)} giusta, −${numero(v.errata)} errata · soglia ${numero(p.soglia)}` : '';
  return `${t.parti.length > 1 ? `<h3>${k + 1}. ${esc(p.nome)}</h3><p class="parte-dati">${quanteIn(p)} domande in ${p.minuti} minuti${punti}</p>` : ''}
    <ul class="sezioni-test">${p.sezioni.map((x) => sezione(x, t)).join('')}</ul>`;
}

const ufficiali = ({ file, nota }) => `<h3>Prove pubblicate dall’ateneo</h3>
    <ul class="prove-ufficiali">${file.map(([nome, url]) => `<li><a href="${esc(url)}" rel="noopener">${esc(nome)} (PDF)</a></li>`).join('')}</ul>
    <p class="parte-dati">${esc(nota)}</p>`;

function disegna() {
  const t = attuale();
  const chip = [`${quanteDi(t)} domande`, `${minutiDi(t)} minuti`];
  if (t.giusta) chip.push(`+${numero(t.giusta)} giusta`, `−${numero(t.errata)} errata`);
  else chip.push(`${numero(massimoDi(t))} punti al massimo`);
  if (t.soglia !== null) chip.push(`Soglia ${numero(t.soglia)}`);
  scheda.innerHTML = `<ul class="etichette">${chip.map((c) => `<li>${c}</li>`).join('')}</ul>
    ${t.parti.map((p, k) => parte(p, k, t)).join('')}
    <p class="parte-dati"><b>Com’è.</b> ${esc(t.stile.testo)}</p>
    ${t.nota ? `<p class="parte-dati">${esc(t.nota)}</p>` : ''}
    <p class="parte-dati">Struttura del bando ${esc(t.bando)}. Prima di iscriverti controlla sempre quello ufficiale.</p>
    ${t.prove ? ufficiali(t.prove) : ''}`;
}

function cambiaAteneo(valore) {
  const corsi = corsiDi(ateneo.value);
  riempi(corso, corsi.map((t) => [t.id, t.corso]), valore);
  disegna();
}

let ricordo = '';
try {
  ricordo = localStorage.getItem(CHIAVE) || '';
} catch (e) {
  /* nessun ricordo: si parte dal primo */
}
const richiesto = PRIVATE.find((t) => t.id === (new URLSearchParams(window.location.search).get('t') || ricordo)) ?? PRIVATE[0];
riempi(ateneo, atenei.map((a) => [a, a]), richiesto.ateneo);
cambiaAteneo(richiesto.id);

// le parole che restano scivolano al loro nuovo posto invece di saltare
const riordina = (cambia) =>
  window.passaggio('riordina', cambia, [...form.querySelectorAll('.campo,.btn'), scheda].filter((el) => el.getClientRects().length));
ateneo.addEventListener('change', () => riordina(() => cambiaAteneo()));
corso.addEventListener('change', () => riordina(disegna));
// la scelta resta anche se si va altrove prima di cominciare
const ricorda = () => {
  try {
    localStorage.setItem(CHIAVE, corso.value);
  } catch (e) {
    /* navigazione privata: la scelta vale solo adesso */
  }
};
window.addEventListener('pagehide', ricorda);
document.addEventListener('visibilitychange', () => document.hidden && ricorda());
form.addEventListener('submit', (ev) => {
  ev.preventDefault();
  ricorda();
  // l'ateneo scelto diventa il chip in alto della pagina che si apre
  window.passaggio.porta({ 3: ateneo });
  window.location.href = `privata.html?t=${corso.value}`;
});
form.hidden = false;
