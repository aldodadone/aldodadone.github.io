#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Menù unico, struttura delle pagine, tema scuro e movimento continuo.

Si esegue dalla radice del sito:
    python3 menu-unico.py
"""

import re
import sys
from pathlib import Path

R = Path.cwd()

# --------------------------------------------------------------------------
# CSS del menù: un solo foglio, uguale su computer e telefono
# --------------------------------------------------------------------------
MENU_CSS = r"""/* ===== menù unico =======================================================
   Un solo menù, a ogni larghezza: il pulsante apre un foglio con le voci
   raggruppate come la struttura del sito. «Cosa faccio» e «I miei lavori»
   sono titoli, non collegamenti. Il <details> funziona anche senza
   JavaScript; menu.js aggiunge Esc, clic fuori e frecce. */
.menu{display:block;position:relative;margin-left:8px}
.menu summary{
  list-style:none;cursor:pointer;font-weight:800;font-size:16px;white-space:nowrap;
  padding:8px 18px;border:2.5px solid var(--testo);border-radius:10px;
  box-shadow:3px 3px 0 var(--senape);
  transition:transform .12s ease,box-shadow .12s ease,background .12s ease;
}
.menu summary:hover{background:color-mix(in srgb,var(--testo) 9%,transparent)}
.menu summary::-webkit-details-marker{display:none}
.menu summary::marker{content:""}
.menu[open] summary{transform:translate(2px,2px);box-shadow:1px 1px 0 var(--senape)}
.menu .menu-pannello{
  position:absolute;right:0;top:calc(100% + 12px);z-index:30;box-sizing:border-box;
  width:min(340px,calc(100vw - 32px));max-height:calc(100vh - 110px);overflow:auto;
  padding:12px;background:var(--fondo);border:2.5px solid var(--testo);
  border-radius:20px 20px 6px 20px;box-shadow:6px 6px 0 var(--senape);
  transform-origin:top right;animation:fumetto-entra .18s ease both;
}
.menu .menu-pannello::before{
  content:"";position:absolute;top:-9px;right:24px;width:14px;height:14px;
  background:var(--fondo);border-left:2.5px solid var(--testo);border-top:2.5px solid var(--testo);
  transform:rotate(45deg);border-radius:4px 0 0 0;
}
.menu .menu-pannello ul{
  position:static;display:block;width:auto;min-width:0;margin:0;padding:0;
  list-style:none;background:none;border:0;box-shadow:none;animation:none;
}
.menu .menu-pannello ul::before{display:none}
.menu .menu-pannello a{
  display:block;padding:9px 12px;border-radius:10px;text-decoration:none;
  font-weight:700;font-size:16px;line-height:1.3;
}
.menu .menu-pannello a:hover{background:color-mix(in srgb,var(--testo) 9%,transparent)}
.menu .menu-pannello a[aria-current="page"]{background:color-mix(in srgb,var(--senape) 28%,var(--fondo));font-weight:800}
.menu .menu-titolo{
  margin:10px 0 2px;padding:2px 12px;
  font-size:12.5px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;color:var(--tenue);
}
.menu .menu-titolo-2{margin-top:6px}
.menu .menu-due{margin:2px 0 0 10px!important;padding:0 0 0 8px!important;border-left:2px solid var(--linea)}
.menu .menu-tre{margin:2px 0 4px 10px!important;padding:0 0 0 8px!important;border-left:2px dashed var(--linea)}
@keyframes fumetto-entra{from{opacity:0;transform:translateY(-8px) scale(.97)}to{opacity:1;transform:none}}
@media (prefers-reduced-motion:reduce){
  .menu .menu-pannello{animation:none}
  .menu summary{transition:none}
}
"""

# --------------------------------------------------------------------------
# CSS in coda: movimento continuo, sfondo leggibile anche al buio
# --------------------------------------------------------------------------
FINALE_CSS = r"""
/* ===== movimento continuo ===============================================
   Finita l'entrata, lo sfondo illustrato continua a muoversi piano: così
   la pagina non resta ferma. Con «riduci le animazioni» si ferma tutto. */
@keyframes respira-ora{0%,100%{transform:translate3d(0,0,0)}50%{transform:translate3d(0,-10px,0)}}
@media (prefers-reduced-motion:no-preference){
  .sfondo-wrap{animation:respira-ora 18s ease-in-out infinite}
  .ritratto .medaglione,.invito .medaglione{animation:respira-ora 22s ease-in-out infinite}
  .contatti .cerchi,.invito .cerchi{animation:respira-ora 26s ease-in-out infinite}
}
/* un'illustrazione piccola per le pagine che non ne avevano una */
.sfondo-wrap.ornamento{left:auto;right:0;width:min(620px,64%);opacity:.55}
.sfondo-wrap.ornamento .sfondo{width:100%}
@media (max-width:600px){.sfondo-wrap.ornamento{width:92%;opacity:.4}}
@media (prefers-color-scheme:dark){
  :root:not([data-theme="light"]) .sfondo-wrap.ornamento{opacity:.85;filter:brightness(1.7) saturate(1.1)}
}
:root[data-theme="dark"] .sfondo-wrap.ornamento{opacity:.85;filter:brightness(1.7) saturate(1.1)}
/* testata: senza la barra orizzontale il gruppo a destra resta a destra */
.testata .tema{margin-left:auto}
/* barra dell'area: dice dove sei e porta alle voci vicine del menù */
.contesto-tit{
  margin:0 14px 0 0;flex:none;font-size:12px;font-weight:800;letter-spacing:.1em;
  text-transform:uppercase;color:var(--tenue);white-space:nowrap;
}
@media (max-width:600px){.contesto-tit{margin-right:8px;font-size:11px}}
/* esercitatore: «Inizia» è un pulsante */
.materia .btn-inizia{
  align-self:flex-start;display:inline-flex;align-items:center;gap:8px;margin-top:10px;
  padding:10px 20px;border-radius:10px;background:var(--testo);color:var(--fondo);
  font-weight:800;font-size:16px;line-height:1.2;
}
@media (hover:hover) and (prefers-reduced-motion:no-preference){
  .materia .btn-inizia{transition:transform .2s cubic-bezier(.2,.8,.2,1)}
  .materia:hover .btn-inizia{transform:translateX(3px)}
}
@media print{.menu,.contesto,.sfondo-wrap.ornamento{display:none!important}}
"""

# movimento continuo delle Officine (foglio di stile suo)
OFFICINE_CSS = r"""
/* ===== movimento continuo ===============================================
   Le tre corone del disegno di testa respirano dopo l'entrata e il
   marchio gira piano: la pagina non resta ferma. */
@keyframes o-respira{
  0%,100%{transform:translate(-50%,-50%) scale(1)}
  50%{transform:translate(-50%,-50%) scale(1.04)}
}
@keyframes o-gira{from{transform:rotate(0)}to{transform:rotate(360deg)}}
@media (max-width:900px){
  .o-testata__dentro .menu{margin-left:auto}
}
@media (prefers-reduced-motion:no-preference){
  .o-hero__disegno span{animation:o-respira 16s ease-in-out infinite}
  .o-hero__disegno span:nth-child(2){animation-duration:12s;animation-direction:reverse}
  .o-hero__disegno span:nth-child(3){animation-duration:9s}
  .o-marchio svg{animation:o-gira 60s linear infinite;transform-origin:50% 50%}
}
"""

# --------------------------------------------------------------------------
# Menù: una struttura sola, etichette in due lingue
# --------------------------------------------------------------------------
MENU = """<details class="menu">
      <summary>%(summary)s</summary>
      <nav class="menu-pannello" aria-label="%(aria)s">
        <ul>
          <li><a href="/"%(cur_home)s>%(home)s</a></li>
          <li><a href="/chi-sono.html"%(cur_chi)s>%(chi)s</a></li>
          <li>
            <p class="menu-titolo">%(cosa)s</p>
            <ul class="menu-due">
              <li><a href="/formazione.html"%(cur_form)s>%(form)s</a></li>
              <li><a href="/grafica.html"%(cur_graf)s>%(graf)s</a></li>
              <li><a href="/progetti.html"%(cur_prog)s>%(prog)s</a></li>
              <li>
                <p class="menu-titolo menu-titolo-2">%(lavori)s</p>
                <ul class="menu-tre">
                  <li><a href="/officine/index.html"%(cur_off)s>%(off)s</a></li>
                  <li><a href="/studenti/index.html"%(cur_ese)s>%(ese)s</a></li>
                  <li><a href="/asvanorsk/">%(norsk)s</a></li>
                  <li><a href="/italiano/">%(piano)s</a></li>
                  <li><a href="/beamboard/">%(beam)s</a></li>
                </ul>
              </li>
            </ul>
          </li>
          <li><a href="/contatti.html"%(cur_cont)s>%(cont)s</a></li>
        </ul>
      </nav>
    </details>"""

ETICHETTE = {
    "it": dict(
        summary="Menù", aria="Menù del sito",
        home="Home", chi="Chi sono", cosa="Cosa faccio",
        form="Formazione", graf="Grafica", prog="Progetti", lavori="I miei lavori",
        off="Officine Asva", ese="Esercitatore", norsk="Asvanorsk",
        piano="Piano piano", beam="Beamboard", cont="Contatti",
    ),
    "en": dict(
        summary="Menu", aria="Site menu",
        home="Home", chi="About me", cosa="What I do",
        form="Training", graf="Design", prog="Projects", lavori="My work",
        off="Officine Asva", ese="Exercises", norsk="Asvanorsk",
        piano="Piano piano", beam="Beamboard", cont="Contact",
    ),
}

BARRA_COSA = """<nav class="contesto" aria-label="%(aria)s"><div class="wrap"><p class="contesto-tit">%(tit)s</p><ul><li><a href="/formazione.html"%(cur_form)s>%(form)s</a></li><li><a href="/grafica.html"%(cur_graf)s>%(graf)s</a></li><li><a href="/progetti.html"%(cur_prog)s>%(prog)s</a></li></ul></div></nav>
"""

BARRA_LAVORI = """<nav class="contesto" aria-label="%(aria)s"><div class="wrap"><p class="contesto-tit">%(tit)s</p><ul><li><a href="/officine/index.html"%(cur_off)s>%(off)s</a></li><li><a href="/studenti/index.html"%(cur_ese)s>%(ese)s</a></li><li><a href="/asvanorsk/">%(norsk)s</a></li><li><a href="/italiano/">%(piano)s</a></li><li><a href="/beamboard/">%(beam)s</a></li></ul></div></nav>
"""

ORNAMENTO = """<div class="sfondo-wrap ornamento" aria-hidden="true"><svg class="sfondo" viewBox="0 0 900 620" preserveAspectRatio="xMaxYMin meet"><circle cx="700" cy="130" r="48" fill="#A9853F" fill-opacity=".3" style="animation:appare .6s ease both"/><circle cx="795" cy="245" r="18" fill="#1D3557" fill-opacity=".32" style="animation:appare .6s ease .1s both"/><circle cx="626" cy="286" r="11" fill="#1F6A63" fill-opacity=".4" style="animation:appare .6s ease .2s both"/><circle cx="822" cy="86" r="25" fill="#1F6A63" fill-opacity=".28" style="animation:appare .6s ease .3s both"/><circle cx="742" cy="368" r="8" fill="#A9853F" fill-opacity=".45" style="animation:appare .6s ease .35s both"/><path d="M520 90 C600 0 700 190 820 150" pathLength="1" stroke-dasharray="1" fill="none" stroke="#16233B" stroke-opacity=".25" stroke-width="4" stroke-linecap="round" style="animation:disegna 1.1s ease .25s both"/></svg></div>
"""

SEZIONE_LAVORI_IT = """  <section class="wrap blocco" id="lavori" aria-labelledby="t-lavori">
    <h2 id="t-lavori">I miei lavori</h2>
    <p class="intro">Cinque strumenti gratuiti che ho ideato e realizzato. Nel menù stanno sotto «Cosa faccio»; qui li trovi tutti insieme.</p>
    <div class="schede due">
      <article class="scheda" id="officine-asva"><p class="quando">Percorso guidato</p><h3>Officine Asva</h3><p>Otto unità di grafica: ogni unità parte da una commessa e si chiude con una verifica. Gratis e offline, con attestato e portfolio alla fine.</p><p><a class="vai" href="/officine/">Apri le Officine</a></p></article>
      <article class="scheda" id="esercitatore"><p class="quando">Esercizi</p><h3>Esercitatore</h3><p>Matematica, fisica, chimica e biologia: un esercizio alla volta, con la spiegazione dell'errore. Il progresso resta sul dispositivo.</p><p><a class="vai" href="/studenti/">Inizia</a></p></article>
      <article class="scheda" id="asvanorsk"><p class="quando">Corso di lingua</p><h3>asvanorsk.</h3><p>Norvegese bokmål dall'A1 al B2 per chi parla italiano: grammatica spiegata con calma, racconti in quindici formati, esercizi e audio.</p><p><a class="vai" href="/asvanorsk/">Apri il corso</a></p></article>
      <article class="scheda" id="piano-piano"><p class="quando">Corso di lingua</p><h3>pianopiano.</h3><p>Italiano L2 dall'A1 al B2, con le spiegazioni in nove lingue e una scheda di vita pratica in ogni unità.</p><p><a class="vai" href="/italiano/">Apri il corso</a></p></article>
      <article class="scheda" id="beamboard"><p class="quando">Strumento</p><h3>BeamBoard</h3><p>Presentazioni con la qualità tipografica di LaTeX, senza conoscere LaTeX: rispondi a qualche domanda e le slide si compongono da sole.</p><p><a class="vai" href="/beamboard/">Prova BeamBoard</a></p></article>
    </div>
  </section>

"""

SEZIONE_LAVORI_EN = """  <section class="wrap blocco" id="lavori" aria-labelledby="t-lavori">
    <h2 id="t-lavori">My work</h2>
    <p class="intro">Five free tools I designed and built. In the menu they sit under «What I do»; here they are all together.</p>
    <div class="schede due">
      <article class="scheda" id="officine-asva"><p class="quando">Guided course</p><h3>Officine Asva</h3><p>Eight graphic design units: each one starts from a brief and ends with a test. Free and offline, with a certificate and a portfolio at the end.</p><p><a class="vai" href="/officine/">Open Officine</a></p></article>
      <article class="scheda" id="esercitatore"><p class="quando">Exercises</p><h3>Exercises</h3><p>Maths, physics, chemistry and biology: one exercise at a time, with an explanation of each mistake. Progress stays on the device.</p><p><a class="vai" href="/studenti/">Start</a></p></article>
      <article class="scheda" id="asvanorsk"><p class="quando">Language course</p><h3>asvanorsk.</h3><p>Norwegian Bokmål from A1 to B2 for Italian speakers: grammar explained step by step, stories in fifteen formats, exercises and audio.</p><p><a class="vai" href="/asvanorsk/">Open the course</a></p></article>
      <article class="scheda" id="piano-piano"><p class="quando">Language course</p><h3>pianopiano.</h3><p>Italian L2 from A1 to B2, with explanations in nine languages and a practical-life sheet in every unit.</p><p><a class="vai" href="/italiano/">Open the course</a></p></article>
      <article class="scheda" id="beamboard"><p class="quando">Tool</p><h3>BeamBoard</h3><p>Presentations with LaTeX-quality typography, without knowing LaTeX: answer a few questions and the slides lay themselves out.</p><p><a class="vai" href="/beamboard/">Try BeamBoard</a></p></article>
    </div>
  </section>

"""


def leggi(p):
    return p.read_text(encoding="utf-8")


def scrivi(p, testo):
    p.write_text(testo, encoding="utf-8")


def sostituisci(testo, vecchio, nuovo, etichetta, volte=1):
    n = testo.count(vecchio)
    if n != volte:
        raise SystemExit("%s: %d occorrenze, attese %d" % (etichetta, n, volte))
    return testo.replace(vecchio, nuovo)


def chiave(rel):
    """Quale voce del menù corrisponde alla pagina."""
    if rel.startswith("en/"):
        rel = rel[3:]
    if rel == "index.html":
        return "home"
    if rel.startswith("officine/"):
        return "off"
    if rel.startswith("studenti/"):
        return "ese"
    return {
        "chi-sono.html": "chi",
        "formazione.html": "form",
        "grafica.html": "graf",
        "progetti.html": "prog",
        "contatti.html": "cont",
    }.get(rel, "")


def crea_barra(modello, lingua, dati):
    """La barra dell'area: titolo e collegamenti delle voci vicine."""
    chiave_tit = "cosa" if modello is BARRA_COSA else "lavori"
    tit = ETICHETTE[lingua][chiave_tit]
    return modello % dict(dati, tit=tit, aria=tit)


def etichette(lingua, corrente):
    d = dict(ETICHETTE[lingua])
    for k in ("home", "chi", "form", "graf", "prog", "off", "ese", "cont"):
        d["cur_" + k] = ' aria-current="page"' if corrente == k else ""
    return d


# --------------------------------------------------------------------------
# 1 · CSS del sito
# --------------------------------------------------------------------------
css = leggi(R / "css/style.css")
css = sostituisci(css, ".menu{display:none}\n", "", "style.css: menu nascosto")

# le vecchie regole del menù dentro le media query non servono più
prima = css
css = re.sub(r"/\* ===== menù a fumetto.*?(?=/\* ===== barra contestuale)", MENU_CSS + "\n", css, flags=re.S)
if css == prima:
    raise SystemExit("style.css: sezione del menù non trovata")
css, tolte = re.subn(r"(?m)^  \.(menu|testata nav)[^\n]*\n", "", css)
print("style.css: regole del menù tolte dalle media query:", tolte)

vecchio_buio = (
    '@media (prefers-color-scheme:dark){:root:not([data-theme="light"]) .sfondo-wrap{opacity:.4}}\n'
    ':root[data-theme="dark"] .sfondo-wrap{opacity:.4}'
)
nuovo_buio = (
    '@media (prefers-color-scheme:dark){:root:not([data-theme="light"]) .sfondo-wrap{opacity:.95;filter:brightness(1.7) saturate(1.1)}}\n'
    ':root[data-theme="dark"] .sfondo-wrap{opacity:.95;filter:brightness(1.7) saturate(1.1)}'
)
css = sostituisci(css, vecchio_buio, nuovo_buio, "style.css: sfondo nel tema scuro")

css = css.rstrip() + "\n" + FINALE_CSS
scrivi(R / "css/style.css", css)

# --------------------------------------------------------------------------
# 2 · CSS delle Officine
# --------------------------------------------------------------------------
off = leggi(R / "officine/css/officine.css")
if "menù unico" not in off:
    off = off.rstrip() + "\n" + MENU_CSS + OFFICINE_CSS
    scrivi(R / "officine/css/officine.css", off)

# --------------------------------------------------------------------------
# 3 · Pagine
# --------------------------------------------------------------------------
def pagina_del_sito(rel):
    """Le pagine del sito. Le app (asvanorsk, italiano) hanno fogli loro."""
    if rel.startswith(("asvanorsk/", "italiano/", "strumenti/")):
        return False
    if "/" not in rel:
        return True
    return rel.startswith(("en/", "studenti/", "officine/"))


pagine = [
    p for p in sorted(R.rglob("*.html"))
    if "node_modules" not in p.parts and pagina_del_sito(p.relative_to(R).as_posix())
]
print("pagine trovate:", len(pagine))

for pag in pagine:
    rel = pag.relative_to(R).as_posix()
    lingua = "en" if rel.startswith("en/") else "it"
    corrente = chiave(rel)
    dati = etichette(lingua, corrente)
    testo = leggi(pag)
    prima = testo

    # la barra orizzontale sparisce: resta il solo menù a fumetto
    testo, tolte = re.subn(r'(?m)^[ \t]*<nav aria-label="(?:Pagine|Pages)">.*?</nav>\n', "", testo)
    if tolte > 1:
        raise SystemExit("%s: %d barre orizzontali" % (rel, tolte))

    # il menù, uguale su tutte le pagine
    testo, quanti = re.subn(
        r'<details class="menu[^"]*"[^>]*>.*?</details>',
        lambda m: MENU % dati,
        testo,
        flags=re.S,
    )
    if quanti > 1:
        raise SystemExit("%s: %d menù" % (rel, quanti))

    # menu.js serve a tutte le pagine che hanno il menù
    if quanti and "menu.js" not in testo:
        testo = sostituisci(testo, "</body>", '<script src="/js/menu.js" defer></script>\n</body>', rel + ": menu.js")

    # la home non ha più il rimando «Chi sono»: ora è nel menù
    if rel in ("index.html", "en/index.html"):
        testo, quante = re.subn(r'(?m)^[ \t]*<p class="nota-chi">.*?</p>\n', "", testo)

    # barra dell'area «Cosa faccio» sulle tre pagine che ne fanno parte
    if (lingua, rel.split("/")[-1]) in (("it", "formazione.html"), ("it", "grafica.html"), ("it", "progetti.html"),
                                        ("en", "formazione.html"), ("en", "grafica.html"), ("en", "progetti.html")):
        barra = crea_barra(BARRA_COSA, lingua, dati)
        if corrente == "prog":
            barra += crea_barra(BARRA_LAVORI, lingua, dati)
        testo = sostituisci(testo, "</header>", "</header>\n" + barra.rstrip("\n"), rel + ": barra dell'area")

    # «I miei lavori» sulla pagina dei progetti, prima dell'elenco
    if rel == "progetti.html":
        segna = '<section class="wrap blocco" aria-label="Elenco dei progetti">'
        testo = sostituisci(testo, '  ' + segna, SEZIONE_LAVORI_IT + '  ' + segna, rel + ": sezione lavori")
    if rel == "en/progetti.html":
        segna = '<section class="wrap blocco" aria-label="Project list">'
        testo = sostituisci(testo, '  ' + segna, SEZIONE_LAVORI_EN + '  ' + segna, rel + ": sezione lavori")

    # l'esercitatore: la barra dei lavori sopra quella delle materie
    if rel == "studenti/index.html":
        segna = '<nav class="contesto" aria-label="Sezioni degli esercizi">'
        testo = sostituisci(testo, segna, crea_barra(BARRA_LAVORI, lingua, dati).rstrip("\n") + "\n" + segna,
                            rel + ": barra dei lavori")

    # «Allenati» diventa un pulsante «Inizia»
    if rel == "studenti/index.html":
        testo = sostituisci(testo, '<span class="vai">Allenati →</span>',
                           '<span class="btn-inizia">Inizia →</span>', rel + ": Inizia", volte=4)
    if rel.startswith("studenti/") and "Allenati su tutto" in testo:
        testo = testo.replace(">Allenati su tutto</a>", ">Inizia su tutto</a>")

    # un'illustrazione animata dove non c'era
    senza_arte = "sfondo-wrap" not in testo
    if senza_arte and not rel.startswith("officine/") and rel.split("/")[-1] not in ("allenamento.html", "prova.html"):
        testo = sostituisci(testo, '<main id="contenuto">', '<main id="contenuto">\n' + ORNAMENTO.rstrip("\n"),
                            rel + ": illustrazione")

    if testo != prima:
        scrivi(pag, testo)

print("fatto")
