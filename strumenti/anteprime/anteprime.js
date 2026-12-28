/* ==========================================================================
   Le immagini che si vedono quando si condivide un link (img/og/, 1200×630).
   A sinistra il nome della pagina, a destra la pagina com'è adesso.

   Serve Playwright. Dalla cartella del sito:
     python3 -m http.server 8123
     node strumenti/anteprime/anteprime.js            tutte
     node strumenti/anteprime/anteprime.js semargine  solo quelle nominate
   Quando un'immagine cambia va aggiornato anche il suo ?v= nelle pagine,
   altrimenti WhatsApp e gli altri continuano a mostrare quella vecchia.
   ========================================================================== */
'use strict';
const { chromium } = require('playwright');
const path = require('path');

const SITO = process.env.SITO || 'http://localhost:8123/';
const DOVE = path.join(__dirname, '../../img/og');

/* nome: [pagina, occhiello, titolo, riga sotto, punto da cui si vede la pagina, altro] */
const PAGINE = {
  'chi-sono': ['chi-sono.html', 'Chi sono', 'Formatore e progettista didattico', 'Qualifiche, percorso e numeri dal 2018', '#contenuto h2', { sopra: 130 }],
  'consulenza': ['consulenza.html', 'Consulenza', 'Consulenza per enti', 'Competenze e gestione di progetti', '#contenuto h2'],
  'contatti': ['contatti.html', 'Contatti', 'Scrivimi', 'aldodadone@ik.me', 'a[href^="mailto:"]'],
  'formazione': ['formazione.html', 'Formazione', 'Corsi e laboratori', 'Inclusione, sostenibilità, IA, inglese e test', '#contenuto h2'],
  'grafica': ['grafica.html', 'Grafica', 'Grafica e comunicazione', 'Campagne, identità visive e stampati', '#contenuto h2', { sopra: 116, poi: senzaDisegno }],
  'progetti': ['progetti.html', 'Progetti', 'Progetti e collaborazioni', 'Diritti ed educazione, in Italia e in Europa', '#contenuto h2'],
  'scuole': ['scuole.html', 'Per le scuole', 'Laboratori nelle scuole', 'Per le classi e per i docenti', '#contenuto h2'],
  'sostenibilita': ['sostenibilita.html', 'Sostenibilità', 'Come è fatto questo sito', 'Le scelte, i numeri e i limiti', '#contenuto h2'],

  'en-chi-sono': ['en/chi-sono.html', 'About me', 'Trainer and learning designer', 'Qualifications, career and numbers since 2018', '#contenuto h2', { sopra: 130 }],
  'en-consulenza': ['en/consulenza.html', 'Consulting', 'Consulting for organisations', 'Skills recognition and project management', '#contenuto h2'],
  'en-contatti': ['en/contatti.html', 'Contact', 'Get in touch', 'aldodadone@ik.me', 'a[href^="mailto:"]'],
  'en-formazione': ['en/formazione.html', 'Training', 'Courses and workshops', 'Inclusion, sustainability, AI, English and tests', '#contenuto h2'],
  'en-grafica': ['en/grafica.html', 'Design', 'Design and communication', 'Campaigns, visual identities and print', '#contenuto h2', { sopra: 116, poi: senzaDisegno }],
  'en-progetti': ['en/progetti.html', 'Projects', 'Projects and collaborations', 'Rights and education, in Italy and in Europe', '#contenuto h2'],
  'en-scuole': ['en/scuole.html', 'For schools', 'Workshops in schools', 'For classes and for teachers', '#contenuto h2'],
  'en-sostenibilita': ['en/sostenibilita.html', 'Sustainability', 'How this site is made', 'The choices, the numbers and the limits', '#contenuto h2'],

  'semargine': ['scrittura/', 'Semargine', 'Per scrivere storie e tesine', 'Con il linguaggio inclusivo sempre acceso', null, { prima: scaffale }],
  'semargine-guida': ['scrittura/guida.html', 'Semargine', 'Guida', 'Come funziona, dalla prima parola', null],
  'officine': ['officine/', 'Officine Asva', 'Impara la grafica facendola', 'Otto commesse, portfolio e attestato', null, { poi: soloQuadro }],
  'asvanorsk': ['asvanorsk/', 'asvanorsk.', 'Norvegese dall’A1 al B2', 'Un viaggio in 49 luoghi, da Oslo a Capo Nord', null],
  'asvakorean': ['asvakorean/', 'asvakorean.', 'Coreano dall’A1 al C1', 'Hangul, grammatica, esercizi e cultura coreana', null],
  'pianopiano': ['italiano/', 'pianopiano.', 'Italiano L2 dall’A1 al B2', 'Spiegato in nove lingue, con racconti e audio', null, { poi: inInglese }],

  /* BeamBoard ha un deposito suo: qui c'è solo l'immagine */
  'beamboard': [process.env.BEAMBOARD || 'https://aldodadone.github.io/beamboard/', 'BeamBoard', 'Presentazioni in LaTeX', 'Con una procedura guidata, senza conoscere LaTeX', null],

  'esercitatore': ['studenti/', 'Esercitatore', 'Esercizi gratuiti', 'Matematica, fisica, chimica e biologia', null],
  'matematica': ['studenti/matematica/', 'Esercitatore', 'Matematica', 'Esercizi con correzione e spiegazione', null],
  'fisica': ['studenti/fisica/', 'Esercitatore', 'Fisica', 'Esercizi con correzione e spiegazione', null],
  'chimica': ['studenti/chimica/', 'Esercitatore', 'Chimica', 'Esercizi con correzione e spiegazione', null],
  'biologia': ['studenti/biologia/', 'Esercitatore', 'Biologia', 'Esercizi con correzione e spiegazione', null],
  'prova-finale': ['studenti/simulazione/', 'Semestre filtro', 'Prova finale', 'La simulazione, con voto e spiegazioni', null],
  'universita-private': ['studenti/simulazione/private.html', 'Test di Medicina', 'Università private', 'Il test di ogni ateneo, con punteggio e spiegazioni', null],

  'muskoka': ['muskoka/', 'Muskoka', 'Design and clear stories', 'For non-profits, lodges and lake associations', null],
  'muskoka-cottages': ['muskoka/cottages/', 'Muskoka cottages', 'Your cottage, beautifully told', 'Lake prints, welcome books and invitations', null]
};
/* le due pagine iniziali hanno il ritratto al posto della pagina */
const RITRATTI = {
  'home': ['Roma · in aula e online', 'Formatore e progettista didattico'],
  'en-home': ['Rome · in person and online', 'Trainer and learning designer']
};

/* lo scaffale di Semargine è vuoto per chi arriva: qui ha i progetti di esempio delle altre immagini */
function scaffale() {
  const giorno = 864e5, ora = Date.now();
  const testi = [['La finestra di Marta', 'creativa', 412, 0], ['La partecipazione a scuola', 'accademica', 1870, 1], ['Il forno di Nadir', 'creativa', 2310, 5], ['Relazione di tirocinio', 'accademica', 960, 7],
    ['Lettere dal faro', 'creativa', 3120, 9], ['Il gioco a scuola', 'accademica', 1240, 12], ['Sotto il glicine', 'creativa', 780, 15], ['Appunti di pedagogia', 'accademica', 2050, 18]]
    .map((t, i) => ({ id: 'esempio' + i, titolo: t[0], spazio: t[1], parole: t[2], modificato: ora - t[3] * giorno }));
  localStorage.setItem('aldodadone.scrittura.v1', JSON.stringify({ testi, correnti: {}, smistati: true }));
}
async function inInglese(p) {
  await p.getByText('English', { exact: true }).click();
  await p.waitForTimeout(900);
  await chiudiGuida(p);
}
/* in Grafica il disegno d'apertura spunterebbe a metà sopra i lavori */
async function senzaDisegno(p) { await p.addStyleTag({ content: 'main > :first-child svg, .sfondo-wrap{visibility:hidden}' }); }
/* i corsi si aprono con la guida davanti */
async function chiudiGuida(p) {
  await p.waitForTimeout(400);
  await p.keyboard.press('Escape');
}

/* Officine: della pagina iniziale si tiene solo il disegno, il titolo è già a sinistra */
async function soloQuadro(p) {
  await p.addStyleTag({ content: '.lan>.t,.lan>.r,.di,#pro{display:none!important}.lan{padding:60px 200px 100px 60px!important}#app{max-width:none!important;margin:0!important}' });
}

const STILE = `
@font-face{font-family:"Space Grotesk";font-weight:600;src:url(${SITO}fonts/space-grotesk-latin-600-normal.woff2)}
@font-face{font-family:Inter;font-weight:400 800;src:url(${SITO}fonts/inter-variabile.woff2)}
*{box-sizing:border-box;margin:0}
body{width:1200px;height:630px;overflow:hidden;position:relative;background:#F3EDE2;color:#16233B;font-family:Inter}
.testo{position:absolute;left:64px;top:0;height:630px;width:440px;display:flex;flex-direction:column;justify-content:center}
.occhiello{font-weight:800;font-size:19px;line-height:1.3;letter-spacing:.12em;text-transform:uppercase;color:#7C5E22;margin-bottom:18px}
h1{font:600 66px/1.05 "Space Grotesk";letter-spacing:-.01em;text-wrap:balance}
.sotto{font-size:24px;line-height:1.4;color:#4C586B;margin-top:18px;text-wrap:balance}
.sito{position:absolute;left:64px;bottom:41px;font-weight:700;font-size:18px;color:#7C5E22}
.pagina{position:absolute;left:538px;top:68px;width:700px;height:600px;border:2px solid #DEDCD5;border-radius:32px 0 0 0;overflow:hidden;background:#F7F6F3}
.pagina img{display:block;width:768px}
.casa{background:#F7F6F3}
.casa .testo{left:76px;width:680px}
.casa h1{font-size:100px;white-space:nowrap}
.casa .occhiello{font-size:22px;margin-bottom:14px}
.casa .sotto{font-size:29px}
.casa svg{position:absolute;left:750px;top:122px;width:488px}`;

function foglio(corpo, classe) { return `<!doctype html><meta charset="utf-8"><style>${STILE}</style><body class="${classe || ''}">${corpo}`; }
function parole(occhiello, titolo, sotto) { return `<div class="testo"><p class="occhiello">${occhiello}</p><h1>${titolo}</h1><p class="sotto">${sotto}</p></div>`; }

(async () => {
  const solo = process.argv.slice(2), browser = await chromium.launch();
  const vuole = n => !solo.length || solo.includes(n);
  async function componi(nome, html) {
    const p = await browser.newPage({ viewport: { width: 1200, height: 630 } });
    await p.goto(SITO + 'robots.txt');
    await p.setContent(html, { waitUntil: 'load' });
    await p.evaluate(async () => {
      await document.fonts.ready;
      /* i titoli lunghi si stringono finché stanno in tre righe, senza parole che escono */
      const h = document.querySelector('h1');
      for (let c = parseFloat(getComputedStyle(h).fontSize); c > 44 && (h.scrollWidth > h.parentNode.clientWidth || h.offsetHeight > c * 1.05 * 2.5); c -= 2) h.style.fontSize = c - 2 + 'px';
    });
    await p.screenshot({ path: path.join(DOVE, nome + '.jpg'), type: 'jpeg', quality: 86 });
    await p.close();
    console.log(nome);
  }
  async function fotografa(nome) {
    const [url, occhiello, titolo, sotto, punto, altro = {}] = PAGINE[nome];
    const c = await browser.newContext({ viewport: { width: 1280, height: 960 }, deviceScaleFactor: 1.2, colorScheme: 'light', reducedMotion: 'reduce', serviceWorkers: 'block', locale: 'it-IT', timezoneId: 'Europe/Rome' });
    const p = await c.newPage();
    if (altro.prima) await p.addInitScript(altro.prima);
    await p.goto(new URL(url, SITO).href, { waitUntil: 'load' });
    await p.waitForTimeout(700);
    if (altro.poi) { await altro.poi(p); await p.waitForTimeout(700); }
    if (punto) {
      await p.evaluate(([s, sopra]) => {
        document.documentElement.style.scrollBehavior = 'auto';
        const e = [...document.querySelectorAll('main ' + s + ', ' + s)].find(x => x.offsetParent);
        scrollTo(0, e.getBoundingClientRect().top + scrollY - sopra);
      }, [punto, altro.sopra || 170]);
      await p.waitForTimeout(700);
    }
    const foto = (await p.screenshot()).toString('base64');
    await c.close();
    await componi(nome, foglio(parole(occhiello, titolo, sotto) + `<p class="sito">aldodadone.github.io</p><div class="pagina"><img src="data:image/png;base64,${foto}"></div>`));
  }
  const coda = Object.keys(PAGINE).filter(vuole);
  await Promise.all([0, 1, 2].map(async () => { while (coda.length) await fotografa(coda.shift()); }));
  for (const nome of Object.keys(RITRATTI).filter(vuole)) {
    const [occhiello, sotto] = RITRATTI[nome];
    await componi(nome, foglio(parole(occhiello, 'Aldo Dadone', sotto) + `<svg viewBox="-24 0 948 994"><defs><clipPath id="c"><circle cx="450" cy="520" r="346"/><rect x="-200" y="-200" width="1300" height="720"/></clipPath></defs><circle cx="450" cy="520" r="468" fill="#A9853F"/><circle cx="450" cy="520" r="346" fill="#1D3557"/><circle cx="450" cy="520" r="183" fill="#1F6A63"/><image href="${SITO}img/foto_cta.webp" width="900" height="904" clip-path="url(#c)"/></svg>`, 'casa'));
  }
  await browser.close();
})().catch(e => { console.error(e); process.exit(1); });
