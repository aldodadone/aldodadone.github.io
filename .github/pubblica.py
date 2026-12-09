"""Applica il restyling B al repo. Deterministico: stesso risultato del lavoro locale."""
import re
import urllib.request
from pathlib import Path

RADICE = Path.cwd()

LATINO = "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD"
LATINO_EXT = "U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF"

COLORI = {
    "#FBF6EC": "#F7F6F3", "#2B2240": "#16233B", "#1F1830": "#0C1420",
    "#E4572E": "#1D3557", "#B83F1C": "#7C5E22", "#17A398": "#1F6A63",
    "#0E7C73": "#1D4E4A", "#F3B33D": "#A9853F", "#FDE9C2": "#F3EDE2",
    "#D3F0EC": "#E7EEEB", "#FAD9CC": "#E8EDF3", "#5E5373": "#4C586B",
    "#E7DBC5": "#DEDCD5", "#CDC3DB": "#9FAABB", "#4A4064": "#2C3A4C",
    "#F4A68E": "#E0B96B", "#3D3356": "#1A2737", "#363A55": "#1B2A2A",
    "#45304C": "#2A2318", "#332A47": "#16202E", "#0B0714": "#0A1018",
    "#C9461F": "#A9853F",
}

SUPERSFONDO = {
    "#EFE9F7": "#F1F0EC", "#2E2545": "#16202E", "#372C53": "#1A2737",
    "#2F3552": "#1B2A2A", "#3C2B47": "#2A2318", "#FFD166": "#C9A75C",
    "#6B5F87": "#9FAABB", "#1B1626": "#16233B", "#C9BFD8": "#DEDCD5",
}


def colori(testo):
    def sost(m):
        c = m.group(0).upper()
        return COLORI.get(c, SUPERSFONDO.get(c, m.group(0)))
    return re.sub(r"#[0-9A-Fa-f]{6}", sost, testo)


def facce(prefisso):
    righe = []
    for famiglia, peso, file in (
        ("Space Grotesk", 600, "space-grotesk"),
        ("Inter", 400, "inter"), ("Inter", 600, "inter"),
        ("Inter", 700, "inter"), ("Inter", 800, "inter"),
    ):
        for suffisso, rng in (("latin", LATINO), ("latin-ext", LATINO_EXT)):
            righe.append(
                f'@font-face{{font-family:"{famiglia}";font-weight:{peso};font-display:swap;'
                f'src:url({prefisso}{file}-{suffisso}-{peso}-normal.woff2) format("woff2");'
                f"unicode-range:{rng}}}"
            )
    return "\n".join(righe)


def menu_inglese(testo):
    lingua = re.search(r'<div class="lingua".*?</div>', testo, re.S)
    segno = "@@LINGUA@@"
    if lingua:
        testo = testo.replace(lingua.group(0), segno, 1)
    for pagina in ("formazione", "grafica", "progetti", "consulenza", "contatti"):
        testo = testo.replace(f'href="../{pagina}.html"', f'href="{pagina}.html"')
    testo = testo.replace('href="../../studenti/index.html"', 'href="../studenti/index.html"')
    testo = testo.replace('href="../../officine/index.html"', 'href="../officine/index.html"')
    if lingua:
        testo = testo.replace(segno, lingua.group(0), 1)
    return testo


def salta(testo):
    if 'class="salta"' in testo or "o-salta" in testo:
        return testo
    etichetta = "Skip to content" if '<html lang="en"' in testo else "Vai al contenuto"
    testo = re.sub(r"<body([^>]*)>",
                   lambda m: f'<body{m.group(1)}>\n<a class="salta" href="#contenuto">{etichetta}</a>',
                   testo, count=1)
    return re.sub(r"<main(?![^>]*\bid=)", '<main id="contenuto"', testo, count=1)


def html():
    for p in sorted(RADICE.rglob("*.html")):
        s = p.read_text(encoding="utf-8")
        s = colori(s)
        if "en" in p.relative_to(RADICE).parts:
            s = menu_inglese(s)
        s = salta(s)
        if p.parent.name == "studenti" and p.name == "index.html":
            s = re.sub(r'\s*<li>\s*<div class="materia[^"]*spenta">.*?</li>', "", s, flags=re.S)
        if p.name == "design-system.html":
            if 'name="robots"' not in s:
                s = s.replace('<meta charset="utf-8">',
                              '<meta charset="utf-8">\n<meta name="robots" content="noindex">', 1)
            s = (s.replace("Fredoka per i titoli, Nunito per tutto il resto",
                           "Space Grotesk per i titoli, Inter per tutto il resto")
                  .replace("h1 · Fredoka 500", "h1 · Space Grotesk 600")
                  .replace("h2 · Fredoka 500", "h2 · Space Grotesk 600")
                  .replace("h3 · Nunito 800", "h3 · Inter 800")
                  .replace("testo corrente · Nunito 400", "testo corrente · Inter 400")
                  .replace("«Asva» grande in crema, Fredoka 500", "«Asva» grande in crema, Space Grotesk 600"))
        p.write_text(s, encoding="utf-8")
    for p in sorted(RADICE.rglob("*.svg")):
        p.write_text(colori(p.read_text(encoding="utf-8")), encoding="utf-8")


def style_css():
    p = RADICE / "css" / "style.css"
    s = p.read_text(encoding="utf-8")
    s = re.sub(r"^(?:@font-face\{.*\n)+", facce("../fonts/") + "\n", s, count=1)
    nuovo = """:root{
  --crema:#F7F6F3; --prugna:#16233B; --terracotta:#1D3557; --terracotta-scuro:#7C5E22; --acqua:#1F6A63; --acqua-scuro:#1D4E4A;
  --senape:#A9853F; --senape-chiaro:#F3EDE2; --acqua-chiaro:#E7EEEB; --terracotta-chiaro:#E8EDF3;
  --fondo:var(--crema); --testo:var(--prugna); --tenue:#4C586B; --linea:#DEDCD5;
  --t1:var(--senape-chiaro); --t2:var(--acqua-chiaro); --t3:var(--terracotta-chiaro);
  --banda:var(--prugna); --banda-testo:var(--crema);
  --pulsante:var(--terracotta); --pulsante-testo:var(--crema); --occhiello:var(--terracotta-scuro);
  --titoli:"Space Grotesk","Segoe UI",Arial,sans-serif; --testi:Inter,"Segoe UI",Arial,sans-serif;
  color-scheme:light;
}"""
    s = re.sub(r":root\{\n  --crema:.*?\n\}", nuovo, s, count=1, flags=re.S)
    scuro = """--fondo:#121A26; --testo:#F1F0EC; --tenue:#9FAABB; --linea:#2C3A4C;
    --t1:#1A2737; --t2:#1B2A2A; --t3:#2A2318; --banda:#0C1420; --banda-testo:#F1F0EC;
    --pulsante:#C9A75C; --pulsante-testo:#121A26; --occhiello:#E0B96B;
    --prugna:#121A26; --crema:#F1F0EC; --senape:#C9A75C; --acqua:#7FB3AC; --terracotta:#C9A75C;
    color-scheme:dark;"""
    s = re.sub(
        r"--fondo:var\(--prugna\); --testo:var\(--crema\); --tenue:#CDC3DB; --linea:#4A4064;\s*\n\s*"
        r"--t1:#3D3356; --t2:#363A55; --t3:#45304C; --banda:#1F1830; --banda-testo:var\(--crema\);\s*\n\s*"
        r"--pulsante:var\(--senape\); --pulsante-testo:var\(--prugna\); --occhiello:#F4A68E; color-scheme:dark;",
        scuro, s)
    for a, b in (
        ("h1,h2{font-family:var(--titoli);font-weight:500;", "h1,h2{font-family:var(--titoli);font-weight:600;"),
        (".btn{display:inline-flex;align-items:center;gap:10px;border-radius:999px;", ".btn{display:inline-flex;align-items:center;gap:10px;border-radius:10px;"),
        ("nav a{display:block;padding:8px 14px;border-radius:999px;", "nav a{display:block;padding:8px 14px;border-radius:8px;"),
        (".lingua{display:flex;border:2px solid var(--testo);border-radius:999px;", ".lingua{display:flex;border:2px solid var(--testo);border-radius:10px;"),
        ("border:2px solid var(--testo);border-radius:999px}", "border:2px solid var(--testo);border-radius:10px}"),
        ("padding:8px 18px;border:2.5px solid var(--testo);border-radius:999px;", "padding:8px 18px;border:2.5px solid var(--testo);border-radius:10px;"),
        (".banda .btn-vuoto:hover{background:#3D3356}", ".banda .btn-vuoto:hover{background:#1A2737}"),
        ("  padding:6px 12px;border-radius:999px;font-weight:800;font-size:14px;", "  padding:6px 12px;border-radius:8px;font-weight:800;font-size:14px;"),
    ):
        s = s.replace(a, b)
    s = s.replace("a{color:inherit}", """a{color:inherit}
.salta{position:absolute;left:-9999px;top:0;background:var(--senape);color:var(--prugna);padding:12px 20px;border-radius:0 0 10px 0;font-weight:700;z-index:30}
.salta:focus{left:0}""", 1)
    p.write_text(s, encoding="utf-8")


def officine_css():
    p = RADICE / "officine" / "css" / "officine.css"
    s = p.read_text(encoding="utf-8")
    s = re.sub(r"(?:@font-face\{.*\n)+", facce("../../fonts/") + "\n", s, count=1)
    for a, b in (
        ("--r-pill:999px;", "--r-pill:10px;"),
        ('--titoli:Fredoka,"Trebuchet MS",sans-serif;', '--titoli:"Space Grotesk","Segoe UI",Arial,sans-serif;'),
        ('--testi:Nunito,"Segoe UI",Arial,sans-serif;', '--testi:Inter,"Segoe UI",Arial,sans-serif;'),
        ("--fondo:#FFFFFF;--testo:#1B1626;--tenue:#4A4064;--linea:#C9BFD8;--occhiello:#B83F1C;",
         "--fondo:#F7F6F3;--testo:#16233B;--tenue:#4C586B;--linea:#DEDCD5;--occhiello:#7C5E22;"),
        ("padding:7px 12px;border-radius:999px;border:1px solid var(--linea);", "padding:7px 12px;border-radius:10px;border:1px solid var(--linea);"),
        ("padding:6px;border:0;border-radius:999px;background:var(--sup-2);", "padding:6px;border:0;border-radius:10px;background:var(--sup-2);"),
        ("height:40px;padding:0 16px;border:1.5px solid var(--linea);border-radius:999px;", "height:40px;padding:0 16px;border:1.5px solid var(--linea);border-radius:10px;"),
        ("padding:14px 24px;border:2px solid transparent;border-radius:var(--r-m);", "padding:14px 24px;border:2px solid transparent;border-radius:10px;"),
    ):
        s = s.replace(a, b)
    s = colori(s)
    p.write_text(s, encoding="utf-8")


def studenti_css():
    p = RADICE / "css" / "studenti.css"
    s = p.read_text(encoding="utf-8")
    s = s.replace("font-weight:800;font-size:15px;border-radius:999px;", "font-weight:800;font-size:15px;border-radius:10px;")
    s = s.replace("(palette, Fredoka,\n   Nunito, .wrap", "(palette, Space Grotesk,\n   Inter, .wrap")
    p.write_text(s, encoding="utf-8")


def en_home():
    p = RADICE / "en" / "index.html"
    s = p.read_text(encoding="utf-8")
    blocco = """  <section class="wrap strade" aria-label="Free tools for learning">
    <a class="strada" href="../studenti/index.html">
      <p class="occhiello">For students</p>
      <h3>Online exercise trainer</h3>
      <p class="testo">Free. Offline. Whenever you want.</p>
      <span class="btn btn-pieno">Go to the exercise trainer</span>
    </a>
    <a class="strada" href="../officine/index.html">
      <p class="occhiello">Officine Asva</p>
      <h3>Graphic design path</h3>
      <p class="testo">Learn the basics of graphic design and finish a project of your own.</p>
      <p class="testo">Free, offline, with a certificate and a final portfolio</p>
      <span class="btn btn-pieno">Enter the Officine</span>
    </a>
  </section>

  <section class="wrap porte" aria-labelledby="t-porte">"""
    s = s.replace('  <section class="wrap porte" aria-labelledby="t-porte">', blocco, 1)
    p.write_text(s, encoding="utf-8")


PAGINA404 = """<!doctype html>
<html lang="it">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Pagina non trovata · Aldo Dadone</title>
<meta name="robots" content="noindex">
<link rel="icon" href="/img/icona.svg" type="image/svg+xml">
<link rel="stylesheet" href="/css/style.css">
</head>
<body>
<a class="salta" href="#contenuto">Vai al contenuto</a>
<header>
  <div class="wrap testata">
    <a class="marchio" href="/index.html" aria-label="Aldo Dadone, pagina iniziale">
      <svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="18" cy="18" r="17" fill="#A9853F"/><circle cx="18" cy="18" r="11.5" fill="#1D3557"/><circle cx="18" cy="18" r="6" fill="#1F6A63"/><circle cx="35" cy="36" r="3.4" fill="currentColor"/></svg>
      Aldo Dadone
    </a>
    <nav aria-label="Pagine"><ul><li><a href="/formazione.html">Formazione</a></li><li><a href="/grafica.html">Grafica</a></li><li><a href="/progetti.html">Progetti</a></li><li><a href="/consulenza.html">Consulenza</a></li><li><a href="/studenti/index.html">Studenti</a></li><li><a href="/officine/index.html">Officine</a></li><li><a href="/contatti.html">Contatti</a></li></ul></nav>
    <div class="lingua" aria-label="Lingua"><span aria-current="true">IT</span><a href="/en/index.html" lang="en" hreflang="en">EN</a></div>
    <details class="menu"><summary>Menu</summary><ul><li><a href="/formazione.html">Formazione</a></li><li><a href="/grafica.html">Grafica</a></li><li><a href="/progetti.html">Progetti</a></li><li><a href="/consulenza.html">Consulenza</a></li><li><a href="/studenti/index.html">Studenti</a></li><li><a href="/officine/index.html">Officine Asva</a></li><li><a href="/contatti.html">Contatti</a></li><li><a href="/en/index.html" lang="en" hreflang="en">English</a></li></ul></details>
  </div>
</header>
<main id="contenuto">
  <section class="wrap testa-pagina">
    <p class="occhiello">Errore 404</p>
    <h1>Questa pagina non c’è</h1>
    <p class="lead">Forse il link è vecchio, o forse ho spostato qualcosa. Da qui puoi tornare indietro.</p>
    <div class="azioni" style="margin-top:28px">
      <a class="btn btn-pieno" href="/index.html">Torna alla home</a>
      <a class="btn btn-vuoto" href="/contatti.html">Scrivimi</a>
    </div>
  </section>
</main>
<footer>
  <div class="wrap">
    <span>© 2026 Aldo Dadone</span>
    <span>Sito fatto a mano, senza cookie e senza tracciamenti.</span>
  </div>
</footer>
<script src="/js/menu.js" defer></script>
</body>
</html>
"""


def nuove_pagine():
    (RADICE / "404.html").write_text(PAGINA404, encoding="utf-8")
    (RADICE / "robots.txt").write_text(
        "User-agent: *\nAllow: /\n\nSitemap: https://aldodadone.github.io/sitemap.xml\n", encoding="utf-8")
    urls = [
        ("/", "1.0"), ("/formazione.html", "0.9"), ("/grafica.html", "0.9"),
        ("/progetti.html", "0.8"), ("/consulenza.html", "0.8"), ("/contatti.html", "0.7"),
        ("/en/", "0.7"), ("/en/formazione.html", "0.6"), ("/en/grafica.html", "0.6"),
        ("/en/progetti.html", "0.6"), ("/en/consulenza.html", "0.6"), ("/en/contatti.html", "0.6"),
        ("/studenti/", "0.8"), ("/studenti/matematica/", "0.7"), ("/studenti/matematica/allenamento.html", "0.6"),
        ("/studenti/fisica/", "0.7"), ("/studenti/fisica/allenamento.html", "0.6"),
        ("/studenti/chimica/", "0.7"), ("/studenti/chimica/allenamento.html", "0.6"),
        ("/studenti/biologia/", "0.7"), ("/studenti/biologia/allenamento.html", "0.6"),
        ("/studenti/simulazione/", "0.6"), ("/studenti/simulazione/prova.html", "0.5"),
        ("/officine/", "0.8"), ("/officine/percorso.html", "0.7"), ("/officine/portfolio.html", "0.6"),
        ("/officine/guida.html", "0.6"), ("/officine/impostazioni.html", "0.4"),
    ]
    righe = ['<?xml version="1.0" encoding="UTF-8"?>',
             '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">']
    for u, pr in urls:
        righe.append(f"  <url><loc>https://aldodadone.github.io{u}</loc><lastmod>2026-12-09</lastmod><priority>{pr}</priority></url>")
    righe.append("</urlset>")
    (RADICE / "sitemap.xml").write_text("\n".join(righe) + "\n", encoding="utf-8")


def font():
    cartella = RADICE / "fonts"
    cartella.mkdir(exist_ok=True)
    for vecchio in list(cartella.glob("fredoka-*")) + list(cartella.glob("nunito-*")):
        vecchio.unlink()
    base = "https://cdn.jsdelivr.net/fontsource/fonts/"
    for nome, sorgente in (
        ("inter-latin-400-normal.woff2", "inter@latest/latin-400-normal.woff2"),
        ("inter-latin-600-normal.woff2", "inter@latest/latin-600-normal.woff2"),
        ("inter-latin-700-normal.woff2", "inter@latest/latin-700-normal.woff2"),
        ("inter-latin-800-normal.woff2", "inter@latest/latin-800-normal.woff2"),
        ("inter-latin-ext-400-normal.woff2", "inter@latest/latin-ext-400-normal.woff2"),
        ("inter-latin-ext-600-normal.woff2", "inter@latest/latin-ext-600-normal.woff2"),
        ("inter-latin-ext-700-normal.woff2", "inter@latest/latin-ext-700-normal.woff2"),
        ("inter-latin-ext-800-normal.woff2", "inter@latest/latin-ext-800-normal.woff2"),
        ("space-grotesk-latin-600-normal.woff2", "space-grotesk@latest/latin-600-normal.woff2"),
        ("space-grotesk-latin-ext-600-normal.woff2", "space-grotesk@latest/latin-ext-600-normal.woff2"),
    ):
        destinazione = cartella / nome
        if destinazione.exists() and destinazione.stat().st_size > 0:
            continue
        with urllib.request.urlopen(base + sorgente, timeout=60) as risposta:
            dati = risposta.read()
        if len(dati) < 1000:
            raise SystemExit("font vuoto: " + sorgente)
        destinazione.write_bytes(dati)


if __name__ == "__main__":
    html()
    style_css()
    officine_css()
    studenti_css()
    en_home()
    nuove_pagine()
    font()
    print("fatto")
