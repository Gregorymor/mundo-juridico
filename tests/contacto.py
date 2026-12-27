from playwright.sync_api import sync_playwright
from pathlib import Path
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 import sys
 for path in (sys.argv[1:] or ["index.html"]):
  for role in ['admin','abogado']:
   page=b.new_page(viewport={'width':375,'height':810})
   page.set_default_timeout(2800)
   errors=[]
   page.on("pageerror",lambda e: errors.append(e))
   def intercept(route):
    url=route.request.url
    if url.startswith("https://local.test/"):route.fulfill(content_type='text/html',body=Path(path).read_text().replace("catch{status.textContent='No se pudo cargar la conexión","catch(ex){throw ex;status.textContent='No se pudo cargar la conexión"))
    elif url.startswith('https://esm.sh/'):route.fulfill(content_type='application/javascript',headers={'access-control-allow-origin':'*'},body="""export function createClient(){
     let row=JSON.parse(localStorage.getItem('row')||'{"correo":"test@example.com"}')
     return {storage:{from(){return {list:async()=>({data:[]}),download:async()=>({error:true})}}},auth:{onAuthStateChange(){},signInWithPassword:async()=>({data:{user:{id:1,app_metadata:{app_role:'ROLE'},user_metadata:{mj_professional_profile:true}}}})},from(){return {eq(){return this},select(){return this},update(x){row=x;localStorage.setItem('row',JSON.stringify(x));return this},single:async()=>({data:row})}}}
    }""".replace('ROLE',role))
    else:route.abort()
   page.route('**/*',intercept)
   page.goto('https://local.test/?vista=oficina')
   print(path,role,page.locator("#mj-status").text_content())
   page.fill('#mj-email','a@example.com');page.fill('#mj-password','test-pass-123');page.click('#mj-enter')
   page.wait_for_selector('#mj-panel')
   btn=page.locator('[data-mj-module="contacto-web"]')
   if role!='admin':
    assert not btn.is_visible() and not page.get_by_text('Abrir Correos y redes sociales').is_visible()
   else:
    btn.click()
    page.get_by_label('Correo electrónico publicado').fill('hola@example.com')
    page.get_by_label('Correo para solicitudes').fill('cita@example.com')
    ig=page.locator('.mj-contact-settings').get_by_label('Instagram')
    ig.fill('https://falso.example.com/mj')
    page.get_by_text('Guardar y publicar cambios').click()
    page.get_by_text('Revisa el enlace de Instagram').wait_for()
    ig.fill('https://instagram.com/prueba')
    page.get_by_text('Guardar y publicar cambios').click()
    page.get_by_text('Cambios guardados y publicados.').wait_for()
    assert page.evaluate("document.documentElement.scrollWidth") <= 375
    page.goto('https://local.test/')
    page.wait_for_selector('#mj-public-email[href="mailto:hola@example.com"]')
    assert page.evaluate("window.mjContact.destinatario()")=='cita@example.com'
    assert page.locator('a[data-social=instagram]').count()==3
   assert not errors, errors
   print("OK",path,role)
   page.close()
 b.close()
