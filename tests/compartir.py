from playwright.sync_api import sync_playwright
from pathlib import Path
from urllib.parse import unquote
import sys
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
    for path in (sys.argv[1:] or ['index.html']):
        for width in [360,1280]:
            p=browser.new_page(viewport={'width':width,'height':780},permissions=['clipboard-read','clipboard-write'])
            p.set_default_timeout(2400)
            def mock(r):
                if r.request.resource_type=='document':
                    r.fulfill(content_type='text/html',body=Path(path).read_text())
                elif r.request.url.endswith('.jpg'):
                    r.fulfill(path='mundo-juridico-guayaquil.jpg')
                else: r.abort()
            p.route('**/*',mock)
            if width==360:p.add_init_script("navigator.canShare=d=>d.files[0].type==='image/jpeg';navigator.share=async data=>window.lastShare=data")
            p.goto('https://mundo-juridico.com/?ref=privado#contacto')
            p.click('#compartir')
            d=p.locator('#mj-share')
            d.wait_for()
            p.wait_for_function("document.querySelector('#mj-share img').naturalWidth===1200")
            assert d.evaluate('e=>e.scrollWidth<=e.clientWidth')
            for selector in ['wa','tg','mail','li','fb']:
                url=unquote(d.locator('.mj-'+selector).get_attribute('href'))
                assert 'https://mundo-juridico.com/?compartir=guayaquil' in url and 'privado' not in url
                if selector in ('wa','tg'): assert url.count('https://mundo-juridico.com/')==1 and 'Mundo Jurídico' not in url and '&text=' not in url
                if selector=='mail': assert 'subject=Mundo Jurídico' in url and 'body=¿Tienes' in url
            if width==360:
                d.locator('.mj-photo').click()
                assert p.evaluate('lastShare.files[0].size')==Path('mundo-juridico-guayaquil.jpg').stat().st_size
                assert 'compartir=guayaquil' in p.evaluate('lastShare.text')
                d.locator('.mj-more').click()
                assert p.evaluate('lastShare.url')=='https://mundo-juridico.com/?compartir=guayaquil'
                p.screenshot(path='/tmp/mj-mobile.png')
            d.locator('.mj-copy').click()
            p.get_by_text('Enlace copiado.',exact=True).wait_for()
            assert p.evaluate('navigator.clipboard.readText()')=='https://mundo-juridico.com/?compartir=guayaquil'
            p.keyboard.press('Escape')
            assert not d.is_visible()
            print(path,width,'OK')
            p.close()
    browser.close()
