from playwright.sync_api import sync_playwright
url = 'file:///home/user/work/kit-phrasebook/gallery.html'
out = '/tmp/claude-0/-home-user-hwebb/0143f9b9-78bf-5f74-b602-d75dde2464ac/scratchpad'
with sync_playwright() as p:
    b = p.chromium.launch(args=['--no-sandbox'])
    pg = b.new_page(viewport={'width': 390, 'height': 900}, device_scale_factor=2)
    pg.goto(url); pg.wait_for_timeout(400)
    figs = pg.query_selector_all('section:first-of-type figure')
    for i in (8, 9, 10, 13, 14):
        figs[i].screenshot(path=f'{out}/zoom390-{i}.png')
    print(pg.evaluate('document.documentElement.scrollWidth'))
    b.close()
