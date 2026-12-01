import sys
from playwright.sync_api import sync_playwright
url = 'file:///home/user/work/kit-phrasebook/gallery.html'
out = '/tmp/claude-0/-home-user-hwebb/0143f9b9-78bf-5f74-b602-d75dde2464ac/scratchpad'
import os
os.makedirs(out, exist_ok=True)
with sync_playwright() as p:
    b = p.chromium.launch(args=['--no-sandbox'])
    for w in (390, 1280):
        pg = b.new_page(viewport={'width': w, 'height': 900})
        errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)))
        pg.on('console', lambda m: errs.append('console:' + m.text) if m.type == 'error' else None)
        pg.goto(url)
        pg.wait_for_timeout(400)
        sw = pg.evaluate('document.documentElement.scrollWidth')
        print(w, 'scrollWidth', sw, 'errors', errs)
        pg.screenshot(path=f'{out}/phrasebook-gallery-{w}.png', full_page=True)
        pg.close()
    b.close()
