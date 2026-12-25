"""Lag PDF av en HTML-fil i kilde-html/ (A4 liggende som standard).
Bruk: python verktoy/lag_pdf.py kilde-html/temp.html pdf/Temperatur.pdf [--staende]
Krever: pip install playwright && playwright install chromium
"""
import sys, pathlib
from playwright.sync_api import sync_playwright
src, dst = pathlib.Path(sys.argv[1]).resolve(), sys.argv[2]
landscape = "--staende" not in sys.argv
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page()
    pg.goto(src.as_uri())
    pg.pdf(path=dst, format="A4", landscape=landscape, print_background=True,
           margin={"top": "6mm", "bottom": "6mm", "left": "6mm", "right": "6mm"})
    b.close()
print("Laget", dst)
