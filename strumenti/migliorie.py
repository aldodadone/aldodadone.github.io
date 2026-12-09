"""Migliorie al sito, in ordine di priorita.

Punti: immagine per i link, descrizione studenti, Chi sono, tema chiaro/scuro,
canonical e icone, stampa, esempi Officine, dati leggeri, testi.
Lo script e' deterministico: sullo stesso repo produce lo stesso risultato.
"""
import json
import re
from pathlib import Path

RADICE = Path.cwd()
NL = chr(10)
BASE = "https://aldodadone.github.io"

SVG_SOLE = (
    '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" '
    'stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4.2"/>'
    '<path d="M12 2.6v2.2M12 19.2v2.2M2.6 12h2.2M19.2 12h2.2M5.4 5.4l1.6 1.6M17 17l1.6 1.6'
    'M18.6 5.4 17 7M7 17l-1.6 1.6"/></svg>'
)

PULSANTE_TEMA = (
    '<button class="tema" type="button" aria-label="Tema scuro" aria-pressed="false" '
    'title="Passa al tema chiaro o scuro">' + SVG_SOLE + '</button>'
)

SCRIPT_TEMA = (
    '<script src="js/tema.js" defer></script>'
)

TEMA_INLINE = (
    '<script>try{var t=localStorage.getItem("aldodadone.tema");'
    'if(t==="scuro")document.documentElement.dataset.theme="dark";'
    'if(t==="chiaro")document.documentElement.dataset.theme="light"}catch(e){}</script>'
)

CSS_TEMA = """
.marchio{white-space:nowrap}
.testata nav a{white-space:nowrap}

/* pulsante del tema chiaro/scuro */
.tema{width:38px;height:38px;flex:none;display:grid;place-items:center;border:2px solid var(--testo);border-radius:10px;background:none;color:inherit;padding:0;cursor:pointer}
.tema svg{width:19px;height:19px;transition:transform .25s ease}
.tema:hover{background:var(--t2)}
.tema[aria-pressed="true"] svg{transform:rotate(-25deg)}
"""

CSS_STAMPA = """
/* stampa: solo il contenuto, senza testata, menù e animazioni */
@media print{
  header,footer,.salta,.sfondo-wrap,.menu,.lingua,.tema,.azioni,.invito svg,.credito{display:none!important}
  body{background:#fff;color:#000;font-size:11pt;line-height:1.5}
  .wrap{max-width:none;padding:0}
  a{color:#000;text-decoration:underline}
  h1,h2,h3{break-after:avoid}
  section{break-inside:avoid}
  .banda,.porta,.lavoro,.contatto,.scheda,.invito,.riquadro{background:none!important;color:#000!important;border:1px solid #999!important;border-radius:0!important}
  .invito{padding:24px 0}
  img{max-width:60%}
}
"""


def url_pagina(f):
    rel = f.relative_to(RADICE).as_posix()
    if rel == "index.html":
        return BASE + "/"
    if rel.endswith("/index.html"):
        return BASE + "/" + rel[: -len("index.html")]
    return BASE + "/" + rel


def prefisso(f):
    return "../" * (len(f.relative_to(RADICE).parts) - 1)


def testa(s, f):
    if "aldodadone.tema" in s:
        return s
    noindex = re.search(r'name="robots" content="noindex"', s) is not None
    aggiunte = []
    if not noindex and 'rel="canonical"' not in s:
        aggiunte.append('<link rel="canonical" href="' + url_pagina(f) + '">')
    aggiunte += [
        '<meta name="theme-color" content="#F7F6F3" media="(prefers-color-scheme: light)">',
        '<meta name="theme-color" content="#121A26" media="(prefers-color-scheme: dark)">',
        '<link rel="apple-touch-icon" href="' + prefisso(f) + 'img/icona-180.png">',
        TEMA_INLINE,
    ]
    return s.replace("</head>", NL.join(aggiunte) + NL + "</head>", 1)


def pulsante(s, f):
    if 'class="tema"' in s:
        return s
    if '<div class="lingua"' in s:
        return s.replace('<div class="lingua"', PULSANTE_TEMA + NL + '    <div class="lingua"', 1)
    if '<details class="menu' in s:
        return s.replace('<details class="menu', PULSANTE_TEMA + NL + '    <details class="menu', 1)
    if "</nav>" in s:
        return s.replace("</nav>", "</nav>" + NL + "    " + PULSANTE_TEMA, 1)
    return s


def script_tema(s, f):
    if "js/tema.js" in s:
        return s
    m = re.search(r'<script src="([^"]*)js/menu[.]js"[^>]*></script>', s)
    if m:
        return s.replace(
            m.group(0), m.group(0) + NL + '<script src="' + m.group(1) + 'js/tema.js" defer></script>', 1
        )
    return s.replace("</body>", SCRIPT_TEMA.replace("js/", prefisso(f) + "js/") + NL + "</body>", 1)


def link_piede(s, f):
    """Voce "Chi sono" nel pie' di pagina, su tutte le pagine del sito."""
    inglese = "en" in f.relative_to(RADICE).parts
    etichetta = "About me" if inglese else "Chi sono"
    segno = "  </div>" + NL + "</footer>"
    if segno not in s or 'chi-sono.html' in s.split("</main>")[-1]:
        return s
    voce = '    <span><a href="' + prefisso(f) + 'chi-sono.html">' + etichetta + "</a></span>" + NL
    return s.replace(segno, voce + segno, 1)


def link_chi_sono(s, f):
    inglese = "en" in f.relative_to(RADICE).parts
    if inglese:
        etichetta, testo = "About me", "Who I am, in one page"
        sezione = NL.join([
            '  <section class="wrap blocco" aria-labelledby="t-chi">',
            '    <h2 id="t-chi">About me</h2>',
            '    <p class="intro">Trainer and graphic designer in Rome. If you want the full path, the qualifications and the way I work, there is a page for that.</p>',
            '    <p><a class="btn btn-vuoto" href="chi-sono.html">Read my path</a></p>',
            '  </section>',
            '',
            '',
        ])
    else:
        etichetta, testo = "Chi sono", "Chi sono, in una pagina"
        sezione = NL.join([
            '  <section class="wrap blocco" aria-labelledby="t-chi">',
            '    <h2 id="t-chi">Chi sono</h2>',
            '    <p class="intro">Formatore e grafico a Roma. Se vuoi sapere da dove vengo, cosa ho studiato e come lavoro, c’è una pagina apposta.</p>',
            '    <p><a class="btn btn-vuoto" href="chi-sono.html">Leggi il mio percorso</a></p>',
            '  </section>',
            '',
            '',
        ])
    if f.name == "index.html" and not inglese:
        s = s.replace(
            '      </div>' + NL + '    </div>' + NL + '    <div class="ritratto">',
            '      </div>' + NL + '      <p class="nota-chi"><a href="chi-sono.html">' + testo + ' →</a></p>' + NL + '    </div>' + NL + '    <div class="ritratto">',
            1,
        )
    if f.name == "contatti.html" and 'id="t-chi"' not in s:
        segno = '<section class="wrap blocco" aria-labelledby="t-dove">'
        if segno in s:
            s = s.replace(segno, sezione + segno, 1)
    return s


ESCLUSI = {"asvanorsk", "italiano", "vendor", "engine", ".git"}


def passa_html():
    for f in sorted(RADICE.rglob("*.html")):
        if ESCLUSI & set(f.relative_to(RADICE).parts):
            continue
        s = f.read_text(encoding="utf-8")
        orig = s
        s = testa(s, f)
        s = pulsante(s, f)
        s = script_tema(s, f)
        s = link_chi_sono(s, f)
        s = link_piede(s, f)
        if s != orig:
            f.write_text(s, encoding="utf-8")


JS_TEMA = """/* tema chiaro e scuro: la scelta resta su questo dispositivo */
(function () {
  'use strict';
  var CHIAVE = 'aldodadone.tema';

  function attuale() {
    var scelto = document.documentElement.dataset.theme;
    if (scelto === 'dark' || scelto === 'light') return scelto;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  function segna() {
    var t = attuale();
    var pulsanti = document.querySelectorAll('.tema');
    for (var i = 0; i < pulsanti.length; i++) {
      pulsanti[i].setAttribute('aria-pressed', t === 'dark' ? 'true' : 'false');
    }
  }

  function applica(t) {
    document.documentElement.dataset.theme = t;
    try {
      localStorage.setItem(CHIAVE, t === 'dark' ? 'scuro' : 'chiaro');
    } catch (e) {
      /* navigazione privata: vale solo per questa pagina */
    }
    segna();
  }

  function avvia() {
    segna();
    var pulsanti = document.querySelectorAll('.tema');
    for (var i = 0; i < pulsanti.length; i++) {
      pulsanti[i].addEventListener('click', function () {
        applica(attuale() === 'dark' ? 'light' : 'dark');
      });
    }
    var mq = window.matchMedia('(prefers-color-scheme: dark)');
    var cambia = function () {
      if (!document.documentElement.dataset.theme) segna();
    };
    if (mq.addEventListener) mq.addEventListener('change', cambia);
    else if (mq.addListener) mq.addListener(cambia);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', avvia);
  } else {
    avvia();
  }
})();
"""


def tema():
    (RADICE / "js" / "tema.js").write_text(JS_TEMA, encoding="utf-8")
    m = RADICE / "js" / "menu.js"
    s = m.read_text(encoding="utf-8")
    s = s.replace("var LARGO = 960;", "var LARGO = 1065;")
    m.write_text(s, encoding="utf-8")


MENU_LARGO = """@media (max-width:1065px){
  .testata nav{display:none}
  .menu{display:block;margin-left:auto;position:relative}
  .menu summary{list-style:none;cursor:pointer;font-weight:800;padding:8px 16px;border:2px solid var(--testo);border-radius:10px}
  .menu summary::-webkit-details-marker{display:none}
  .menu ul{position:absolute;right:0;top:52px;background:var(--fondo);border:2px solid var(--testo);border-radius:20px;padding:10px;list-style:none;margin:0;min-width:200px}
  .menu a{display:block;padding:10px 14px;border-radius:12px;text-decoration:none;font-weight:700}
  .menu a:hover{background:var(--t2)}
}

@media (max-width:960px){"""

BANDA_VECCHIA = """/* menu completo già da 820px, più compatto fino a 960 */
@media (min-width:820px) and (max-width:960px){
  .testata nav{display:block}
  .menu{display:none}
  nav a{padding:8px 9px;font-size:15px}
  .testata{gap:14px}
}
"""


def css():
    p = RADICE / "css" / "style.css"
    s = p.read_text(encoding="utf-8")
    if "max-width:1065px" not in s:
        s = s.replace(BANDA_VECCHIA, "")
        s = s.replace("@media (max-width:960px){", MENU_LARGO, 1)
    if ".tema{" not in s:
        s = s.rstrip() + NL + CSS_TEMA
    if "@media print{" not in s:
        s = s.rstrip() + NL + CSS_STAMPA
    p.write_text(s, encoding="utf-8")

    o = RADICE / "officine" / "css" / "officine.css"
    t = o.read_text(encoding="utf-8")
    if ".tema{" not in t:
        t = t.rstrip() + NL + NL + "/* pulsante del tema chiaro/scuro */" + NL + CSS_TEMA
    o.write_text(t, encoding="utf-8")


def officine_esempi():
    for f in sorted((RADICE / "officine").glob("moduli-*.js")):
        s = f.read_text(encoding="utf-8")
        s = s.replace("Fredoka", "Space Grotesk")
        f.write_text(s, encoding="utf-8")


def studenti_testo():
    p = RADICE / "studenti" / "index.html"
    s = p.read_text(encoding="utf-8")
    s = s.replace(
        "Esercizi di matematica, fisica, chimica, biologia, inglese, psicologia, diritto ed economia per studenti",
        "Esercizi di matematica, fisica, chimica e biologia per studenti",
    )
    p.write_text(s, encoding="utf-8")


def indice():
    materie = []
    for nome in ("matematica", "fisica", "chimica", "biologia"):
        d = json.loads((RADICE / "studenti" / "dati" / (nome + ".json")).read_text(encoding="utf-8"))
        argomenti = [
            {
                "id": a["id"],
                "nome": a["nome"],
                "livello": a.get("livello", ""),
                "descr": a.get("descr", ""),
                "n": len(a["esercizi"]),
            }
            for a in d["argomenti"]
        ]
        materie.append(
            {
                "id": d["materia"]["id"],
                "cartella": nome,
                "nome": d["materia"]["nome"],
                "argomenti": argomenti,
            }
        )
    (RADICE / "studenti" / "dati" / "indice.json").write_text(
        json.dumps({"materie": materie}, ensure_ascii=False, separators=(",", ":")), encoding="utf-8"
    )


HUB_JS = """// Pagina iniziale della sezione: conteggi, «riprendi» e ricerca fra gli argomenti.
// Legge solo l'indice, pochi KB: i dati completi servono solo nel player.
import { leggiProgresso, statoIndice } from './comune.js';

const INDICE = 'dati/indice.json';

function vociRicerca(materie) {
  const voci = [];
  for (const m of materie) {
    for (const a of m.argomenti) {
      voci.push({
        id: a.id,
        nome: a.nome,
        livello: a.livello,
        materia: m.nome,
        cartella: m.cartella,
        cerca: `${m.nome} ${a.nome} ${a.descr}`.toLowerCase()
      });
    }
  }
  return voci;
}

function mostraSuggerimenti(box, voci, query) {
  const q = query.trim().toLowerCase();
  if (q.length < 2) {
    box.hidden = true;
    box.innerHTML = '';
    return;
  }
  const trovate = voci
    .map((v) => ({ v, pos: v.nome.toLowerCase().indexOf(q) }))
    .filter((x) => x.pos !== -1 || x.v.cerca.includes(q))
    .sort((a, b) => {
      const pa = a.pos === -1 ? 99 : a.pos;
      const pb = b.pos === -1 ? 99 : b.pos;
      return pa - pb;
    })
    .slice(0, 6);

  if (!trovate.length) {
    box.innerHTML = '<li><p class="vuoto">Nessun argomento trovato. Prova con «derivate», «forze» o «onde».</p></li>';
    box.hidden = false;
    return;
  }

  box.innerHTML = trovate
    .map(({ v }) => {
      const link = `${v.cartella}/allenamento.html?a=${encodeURIComponent(v.id)}`;
      return `<li><a href="${link}"><span>${v.materia} · ${v.nome}</span><small>${v.livello}</small></a></li>`;
    })
    .join('');
  box.hidden = false;
}

(async () => {
  const cerca = document.getElementById('cerca');
  const box = document.getElementById('suggerimenti');

  let materie = [];
  try {
    const risposta = await fetch(INDICE);
    if (!risposta.ok) throw new Error('indice non disponibile');
    materie = (await risposta.json()).materie;
  } catch (e) {
    if (box) {
      box.innerHTML = '<li><p class="vuoto">Gli esercizi non si caricano. Ricarica la pagina o apri il sito da un server.</p></li>';
      box.hidden = false;
    }
    return;
  }

  // conteggi sulle schede delle materie
  for (const m of materie) {
    const totale = m.argomenti.reduce((n, a) => n + a.n, 0);
    document.querySelectorAll(`[data-conta="${m.id}"]`).forEach((el) => {
      el.textContent = `${totale} esercizi · ${m.argomenti.length} argomenti`;
    });
  }

  // riprendi: l'argomento aggiornato di recente e non ancora finito
  const progresso = leggiProgresso();
  let ultimo = null;
  for (const m of materie) {
    for (const a of m.argomenti) {
      const s = statoIndice(progresso, m.id, a.id, a.n);
      if (s.fatti > 0 && s.fatti < s.totale) {
        if (!ultimo || s.aggiornato > ultimo.stato.aggiornato) {
          ultimo = { arg: a, stato: s, materia: m };
        }
      }
    }
  }
  const riprendiBlocco = document.getElementById('blocco-riprendi');
  if (ultimo && riprendiBlocco) {
    document.getElementById('riprendi').href =
      `${ultimo.materia.cartella}/allenamento.html?a=${encodeURIComponent(ultimo.arg.id)}`;
    document.getElementById('riprendi-titolo').textContent =
      `${ultimo.materia.nome} · ${ultimo.arg.nome}`;
    document.getElementById('riprendi-stato').textContent =
      `${ultimo.stato.fatti} di ${ultimo.stato.totale} esercizi fatti · ${ultimo.stato.corretti} corretti`;
    riprendiBlocco.hidden = false;
  }

  // ricerca
  if (cerca && box) {
    const voci = vociRicerca(materie);
    cerca.addEventListener('input', () => mostraSuggerimenti(box, voci, cerca.value));
    cerca.addEventListener('keydown', (ev) => {
      if (ev.key === 'Enter') {
        ev.preventDefault();
        const primo = box.querySelector('a');
        if (primo && !box.hidden) location.href = primo.getAttribute('href');
      }
      if (ev.key === 'Escape') {
        box.hidden = true;
        cerca.value = '';
      }
    });
  }
})();
"""

MATERIA_JS = """// Pagina della materia: riempie progresso e stati, filtra per livello.
// Legge solo l'indice: i dati completi si caricano nel player.
import { leggiProgresso, statoIndice } from './comune.js';

const MATERIA = document.body.dataset.materia || 'matematica';

(async () => {
  let materia;
  try {
    const risposta = await fetch('../dati/indice.json');
    if (!risposta.ok) throw new Error('indice non disponibile');
    materia = (await risposta.json()).materie.find((m) => m.id === MATERIA);
    if (!materia) throw new Error('materia non trovata');
  } catch (e) {
    const avviso = document.getElementById('avviso-dati');
    if (avviso) avviso.hidden = false;
    return;
  }

  // conteggi della materia, così non restano indietro quando la banca cresce
  const conteggi = document.querySelector('.dati-materia');
  if (conteggi) {
    const totale = materia.argomenti.reduce((n, a) => n + a.n, 0);
    conteggi.textContent = `${totale} esercizi · ${materia.argomenti.length} argomenti`;
  }

  const progresso = leggiProgresso();

  document.querySelectorAll('.argomento').forEach((riga) => {
    const id = riga.dataset.arg;
    const arg = materia.argomenti.find((a) => a.id === id);
    if (!arg) return;
    const s = statoIndice(progresso, MATERIA, id, arg.n);
    const stato = riga.querySelector('.stato');
    const barra = riga.querySelector('.barra span');

    if (stato) {
      stato.textContent = s.fatti === 0
        ? `${s.totale} esercizi`
        : s.fatti === s.totale
          ? `${s.corretti} su ${s.totale} · fatto`
          : `${s.fatti} di ${s.totale}`;
      stato.classList.toggle('fatto', s.fatti === s.totale);
    }
    if (barra) barra.style.width = `${Math.round((s.fatti / s.totale) * 100)}%`;
  });

  // filtri per livello
  const filtri = Array.from(document.querySelectorAll('.filtro'));
  filtri.forEach((filtro) => {
    filtro.addEventListener('click', () => {
      const valore = filtro.dataset.filtro;
      filtri.forEach((f) => f.setAttribute('aria-pressed', String(f === filtro)));
      let visibili = 0;
      document.querySelectorAll('#argomenti li').forEach((li) => {
        li.hidden = valore !== 'tutti' && li.dataset.livello !== valore;
        if (!li.hidden) visibili++;
      });
      const vuoto = document.getElementById('senza-livello');
      if (vuoto) vuoto.hidden = visibili > 0;
    });
  });
})();
"""


def studenti_js():
    (RADICE / "studenti" / "js" / "hub.js").write_text(HUB_JS, encoding="utf-8")
    (RADICE / "studenti" / "js" / "materia.js").write_text(MATERIA_JS, encoding="utf-8")

    p = RADICE / "studenti" / "js" / "comune.js"
    s = p.read_text(encoding="utf-8")
    if "statoIndice" not in s:
        s = s.replace(
            "export function registraEsito(",
            """// Come statoArgomento, ma conosce solo il numero di esercizi (indice).
export function statoIndice(progresso, materia, arg, totale) {
  const s = progresso?.[materia]?.[arg];
  const esiti = s?.esiti ?? {};
  let fatti = 0;
  let corretti = 0;
  for (const k of Object.keys(esiti)) {
    if (Object.prototype.hasOwnProperty.call(esiti, k)) {
      fatti++;
      if (esiti[k]) corretti++;
    }
  }
  return {
    fatti,
    corretti,
    totale,
    ultimo: s?.ultimo ?? null,
    aggiornato: s?.aggiornato ?? 0
  };
}

export function registraEsito(""",
            1,
        )
    p.write_text(s, encoding="utf-8")


OG_HTML = """<!doctype html>
<html lang="it">
<head>
<meta charset="utf-8">
<style>
@font-face{font-family:"Space Grotesk";font-weight:600;font-display:block;src:url(fonts/space-grotesk-latin-600-normal.woff2) format("woff2")}
@font-face{font-family:Inter;font-weight:400;font-display:block;src:url(fonts/inter-latin-400-normal.woff2) format("woff2")}
@font-face{font-family:Inter;font-weight:700;font-display:block;src:url(fonts/inter-latin-700-normal.woff2) format("woff2")}
html,body{margin:0;width:1200px;height:630px;overflow:hidden}
body{background:#F7F6F3;color:#16233B;font-family:Inter,sans-serif;position:relative}
.testo{position:absolute;left:76px;top:150px;width:660px}
.occhiello{font-weight:700;letter-spacing:.14em;text-transform:uppercase;font-size:19px;color:#7C5E22;margin:0 0 30px}
h1{font-family:"Space Grotesk",sans-serif;font-weight:600;font-size:106px;line-height:.96;margin:0 0 30px;letter-spacing:-.025em}
.sotto{font-size:28px;margin:0;color:#4C586B}
.medaglione{position:absolute;right:8px;bottom:-46px;width:430px;height:auto}
</style>
</head>
<body>
<div class="testo">
  <p class="occhiello">Formazione, grafica, comunicazione</p>
  <h1>Aldo<br>Dadone</h1>
  <p class="sotto">Formatore e grafico a Roma</p>
</div>
<svg class="medaglione" viewBox="-24 0 948 994" aria-hidden="true"><defs><clipPath id="cornice-og"><circle cx="450" cy="520" r="346"/><rect x="-200" y="-200" width="1300" height="720"/></clipPath></defs><circle cx="450" cy="520" r="468" fill="#A9853F"/><circle cx="450" cy="520" r="346" fill="#1D3557"/><circle cx="450" cy="520" r="183" fill="#1F6A63"/><image href="img/foto_cta.webp" x="0" y="0" width="900" height="904" clip-path="url(#cornice-og)"/></svg>
</body>
</html>
"""

ICONA_HTML = """<!doctype html>
<html lang="it">
<head><meta charset="utf-8">
<style>html,body{margin:0;width:180px;height:180px;overflow:hidden;background:#F7F6F3}
img{display:block;width:180px;height:180px}</style>
</head>
<body><img src="img/icona.svg" alt=""></body>
</html>
"""


def immagini_sorgenti():
    (RADICE / "og.html").write_text(OG_HTML, encoding="utf-8")
    (RADICE / "icona.html").write_text(ICONA_HTML, encoding="utf-8")


def sitemap():
    p = RADICE / "sitemap.xml"
    s = p.read_text(encoding="utf-8")
    righe = []
    for u, pr in (("/chi-sono.html", "0.9"), ("/en/chi-sono.html", "0.5")):
        if u not in s:
            righe.append(
                f"  <url><loc>{BASE}{u}</loc><lastmod>2026-12-09</lastmod><priority>{pr}</priority></url>"
            )
    if righe:
        s = s.replace("</urlset>", NL.join(righe) + NL + "</urlset>", 1)
        p.write_text(s, encoding="utf-8")


if __name__ == "__main__":
    tema()
    css()
    studenti_testo()
    indice()
    studenti_js()
    officine_esempi()
    passa_html()
    immagini_sorgenti()
    sitemap()
    print("fatto")
