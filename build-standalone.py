#!/usr/bin/env python3
"""Genera un unico file HTML autosufficiente (solid-state-lab-standalone.html).

Incorpora css/style.css e tutti i js/*.js dentro index.html, così il sito si apre con un doppio clic
(file://), senza server. Restano esterne solo le librerie caricate da CDN (Three.js, Chart.js, MathJax)
e i font di Google: serve quindi una connessione a Internet.

Uso:  python build-standalone.py
"""
import re
from pathlib import Path

root = Path(__file__).resolve().parent
html = (root / 'index.html').read_text(encoding='utf-8')


def read(rel):
    return (root / rel).read_text(encoding='utf-8')


# 1. CSS incorporato
html, n_css = re.subn(r'<link rel="stylesheet" href="(css/[^"?]+)[^"]*"[^>]*>',
                      lambda m: '<style>\n' + read(m.group(1)) + '\n</style>', html)

# 2. Le librerie CDN di grafica diventano bloccanti (niente "defer"): devono essere pronte prima del codice incorporato
html = re.sub(r'<script defer (src="https://[^"]*(?:three\.min|OrbitControls|chart\.umd)[^"]*")',
              r'<script \1', html)


# 3. Script locali incorporati (stesso ordine del file originale)
def inline(m):
    code = read(m.group(1)).replace('</script', '<\\/script')
    return '<script>\n' + code + '\n</script>'


html, n_js = re.subn(r'<script defer src="(js/[^"?]+)[^"]*"[^>]*></script>', inline, html)

banner = ('<!-- Solid State Lab — versione in un solo file. Generata da build-standalone.py: '
          'CSS e JavaScript sono incorporati; Three.js, Chart.js, MathJax e i font arrivano da CDN (serve Internet). -->\n')
html = html.replace('<!DOCTYPE html>', '<!DOCTYPE html>\n' + banner, 1)

out = root / 'solid-state-lab-standalone.html'
out.write_text(html, encoding='utf-8')
print(f'{out.name}: {len(html) / 1024:.0f} KB — CSS incorporati: {n_css}, script incorporati: {n_js}')
