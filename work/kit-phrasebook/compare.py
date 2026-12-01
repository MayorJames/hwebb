from playwright.sync_api import sync_playwright
out = '/tmp/claude-0/-home-user-hwebb/0143f9b9-78bf-5f74-b602-d75dde2464ac/scratchpad'
with sync_playwright() as p:
    b = p.chromium.launch(args=['--no-sandbox'])
    pg = b.new_page(viewport={'width': 1280, 'height': 900})
    pg.goto('file:///home/user/work/kit-archive/gallery.html'); pg.wait_for_timeout(400)
    pg.screenshot(path=f'{out}/archive-gallery-1280-top.png', clip={'x':0,'y':0,'width':1280,'height':900})
    b.close()
