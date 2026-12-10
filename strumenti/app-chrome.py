#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Testata, menù e piè di pagina del sito dentro asvanorsk e pianopiano.

Si esegue dalla radice del sito: python3 strumenti/app-chrome.py
"""

import re
from pathlib import Path

R = Path.cwd()
sorgente = R / "asvanorsk"

for nome in ("asvanorsk", "italiano"):
    cartella = R / nome
    if cartella != sorgente:
        for f in ("sito.css", "sito.js"):
            (cartella / f).write_text((sorgente / f).read_text(encoding="utf-8"), encoding="utf-8")

    p = cartella / "index.html"
    t = p.read_text(encoding="utf-8")
    if "sito.css" not in t:
        assert t.count("</head>") == 1 and t.count("</body>") == 1, nome
        t = t.replace("</head>", '<link rel="stylesheet" href="sito.css">\n</head>')
        t = t.replace("</body>", '<script src="sito.js" defer></script>\n</body>')
        p.write_text(t, encoding="utf-8")

    sw = cartella / "sw.js"
    s = sw.read_text(encoding="utf-8")
    m = re.search(r'\{url:"index.html",revision:"[^"]+"\}', s)
    assert m, nome
    if "sito-chrome-1" not in s:
        s = s.replace(m.group(0), '{url:"index.html",revision:"sito-chrome-1"}')
        sw.write_text(s, encoding="utf-8")

print("fatto")
