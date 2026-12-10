#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Ritocchi alle animazioni: ritratto fermo, linee, frecce, punti, aereo.

Si esegue dalla radice del sito:
    python3 animazioni.py
"""

import re
from pathlib import Path

R = Path.cwd()


def leggi(p):
    return p.read_text(encoding="utf-8")


def scrivi(p, t):
    p.write_text(t, encoding="utf-8")


def sostituisci(testo, vecchio, nuovo, etichetta, volte=1):
    n = testo.count(vecchio)
    if n != volte:
        raise SystemExit("%s: %d occorrenze, attese %d" % (etichetta, n, volte))
    return testo.replace(vecchio, nuovo)


# --------------------------------------------------------------------------
# 1 · CSS: il ritratto sta fermo, tutto il resto parte a fine entrata
# --------------------------------------------------------------------------
css = leggi(R / "css/style.css")

vecchio = """@media (prefers-reduced-motion:no-preference){
  .sfondo-wrap{animation:respira-ora 18s ease-in-out infinite}
  .ritratto .medaglione,.invito .medaglione{animation:respira-ora 22s ease-in-out infinite}
  .contatti .cerchi,.invito .cerchi{animation:respira-ora 26s ease-in-out infinite}
}"""

nuovo = """/* il ritratto non si muove: si muove quello che gli sta attorno */
@keyframes gira-piano{to{transform:rotate(360deg)}}
@keyframes punto-pulsa{0%,100%{transform:scale(1)}50%{transform:scale(1.12)}}
@keyframes vola{0%,100%{translate:0 0}50%{translate:0 -9px}}
@keyframes appare-aereo{to{opacity:1}}
.gira-piano{transform-box:view-box;transform-origin:1010px 240px}
.aereo-fermo{display:block}
.sfondo-wrap.fermo .punto circle{transform-box:fill-box;transform-origin:center}
@media (prefers-reduced-motion:no-preference){
  .sfondo-wrap{animation:respira-ora 18s ease-in-out 2.4s infinite}
  .sfondo-wrap.fermo{animation:none}
  .contatti .cerchi,.invito .cerchi{animation:respira-ora 26s ease-in-out 2.4s infinite}
  /* formazione: le frecce girano piano, dopo che il giro si è disegnato */
  .gira-piano{animation:gira-piano 90s linear 3s infinite}
  /* progetti: la mappa sta ferma, pulsano solo i punti colorati */
  .sfondo-wrap.fermo .punto circle{animation:punto-pulsa 9s ease-in-out infinite}
  .sfondo-wrap.fermo .punto-b circle{animation-delay:1.5s}
  .sfondo-wrap.fermo .punto-c circle{animation-delay:3s}
  /* contatti: l'aereo resta a mezz'aria e fluttua */
  .aereo-fermo{opacity:0;animation:appare-aereo .01s linear 1.6s both,vola 8s ease-in-out 1.7s infinite}
}
@media (prefers-reduced-motion:reduce){
  .aereo-fermo{opacity:1;animation:none}
  .gira-piano,.sfondo-wrap.fermo .punto circle{animation:none}
}"""

css = sostituisci(css, vecchio, nuovo, "style.css: movimento")
scrivi(R / "css/style.css", css)

# --------------------------------------------------------------------------
# 2 · Contatti: l'aereo fermo si stacca dal transform, così può fluttuare
# --------------------------------------------------------------------------
for nome in ("contatti.html", "en/contatti.html"):
    p = R / nome
    t = leggi(p)
    m = re.search(r'<div class="sfondo-wrap.*?</div>', t, re.S)
    if not m:
        raise SystemExit(nome + ": sfondo non trovato")
    blocco = m.group(0)
    nuovo_blocco = sostituisci(
        blocco,
        '<g class="aereo-fermo" transform="translate(1105 95) rotate(-30.1)">',
        '<g class="aereo-fermo"><g transform="translate(1105 95) rotate(-30.1)">',
        nome + ": aereo fermo",
    )
    nuovo_blocco = sostituisci(nuovo_blocco, "</g></svg>", "</g></g></svg>", nome + ": chiusura aereo")
    scrivi(p, t.replace(blocco, nuovo_blocco))

# --------------------------------------------------------------------------
# 3 · Formazione: il giro di frecce diventa un gruppo che gira
# --------------------------------------------------------------------------
for nome in ("formazione.html", "en/formazione.html"):
    p = R / nome
    t = leggi(p)
    inizio = t.find('<path d="M959.7 88.1')
    fine = t.find('<path d="M1074.6 83.4 L1056.5 86.9 L1068.9 100.4"')
    if inizio < 0 or fine < 0:
        raise SystemExit(nome + ": frecce non trovate")
    fine = t.find("/>", fine) + 2
    giro = t[inizio:fine]
    if giro.count("<path") != 8:
        raise SystemExit("%s: %d frecce, attese 8" % (nome, giro.count("<path")))
    t = t[:inizio] + '<g class="gira-piano">' + giro + "</g>" + t[fine:]
    scrivi(p, t)

# --------------------------------------------------------------------------
# 4 · Progetti: la mappa sta ferma, i punti colorati pulsano
# --------------------------------------------------------------------------
for nome in ("progetti.html", "en/progetti.html"):
    p = R / nome
    t = leggi(p)
    t = sostituisci(t, '<div class="sfondo-wrap banner"', '<div class="sfondo-wrap banner fermo"',
                    nome + ": mappa ferma")
    for ritardo, classe in (("0.55s", "punto-a"), ("0.63s", "punto-b"), ("0.72s", "punto-c")):
        vecchio_g = '<g style="animation:pop 0.28s cubic-bezier(.3,1.5,.5,1) %s both">' % ritardo
        nuovo_g = '<g class="punto %s" style="animation:pop 0.28s cubic-bezier(.3,1.5,.5,1) %s both">' % (classe, ritardo)
        t = sostituisci(t, vecchio_g, nuovo_g, "%s: punto %s" % (nome, classe))
    scrivi(p, t)

# --------------------------------------------------------------------------
# 5 · Chi sono: una linea che si disegna
# --------------------------------------------------------------------------
LINEA = (
    '<div class="sfondo-wrap ornamento" aria-hidden="true"><svg class="sfondo" viewBox="0 0 900 620" '
    'preserveAspectRatio="xMaxYMin meet">'
    '<path d="M470 250 C560 120, 700 300, 862 150" pathLength="1" stroke-dasharray="1" fill="none" '
    'stroke="#A9853F" stroke-opacity=".55" stroke-width="5" stroke-linecap="round" '
    'style="animation:disegna 2.6s ease-in-out .3s both"/>'
    '<path d="M470 250 C600 210, 690 420, 862 360" pathLength="1" stroke-dasharray="1" fill="none" '
    'stroke="#1F6A63" stroke-opacity=".45" stroke-width="4" stroke-linecap="round" '
    'style="animation:disegna 3.4s ease-in-out 1.1s both"/>'
    '<circle cx="470" cy="250" r="10" fill="#A9853F" fill-opacity=".5" '
    'style="animation:appare .6s ease .2s both"/>'
    '<circle cx="862" cy="150" r="7" fill="#1D3557" fill-opacity=".35" '
    'style="animation:appare .6s ease 2.9s both"/>'
    '<circle cx="862" cy="360" r="7" fill="#1F6A63" fill-opacity=".45" '
    'style="animation:appare .6s ease 4.5s both"/>'
    "</svg></div>"
)

for nome in ("chi-sono.html", "en/chi-sono.html"):
    p = R / nome
    t = leggi(p)
    t, quante = re.subn(r'<div class="sfondo-wrap ornamento".*?</div>', lambda m: LINEA, t, flags=re.S)
    if quante != 1:
        raise SystemExit("%s: %d illustrazioni" % (nome, quante))
    scrivi(p, t)

print("fatto")
