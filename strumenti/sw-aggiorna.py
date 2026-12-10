#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Il service worker prende subito il posto del vecchio, così il nuovo
index.html (testata, menù e piè di pagina) arriva senza chiudere le schede."""

from pathlib import Path

CODA = ('\n/* sito-skip-waiting */self.addEventListener("install",function(){self.skipWaiting()});'
        'self.addEventListener("activate",function(e){e.waitUntil(self.clients.claim())});\n')

for nome in ("asvanorsk", "italiano"):
    p = Path.cwd() / nome / "sw.js"
    s = p.read_text(encoding="utf-8")
    if "sito-skip-waiting" not in s:
        p.write_text(s.rstrip("\n") + CODA, encoding="utf-8")

print("fatto")
