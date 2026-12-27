"""Incorpora solo el módulo de contacto a una copia del HTML del servidor."""
import sys
from pathlib import Path

source, target = map(Path, sys.argv[1:])
template = (Path(__file__).resolve().parents[1] / 'index.html').read_text()
page = source.read_text()
if 'mj_contacto_web' in page or target.exists():
    sys.exit('Revisa el origen o usa una ruta de salida nueva.')

def part(text, start, end):
    i = text.index(start)
    return text[i:text.index(end, i)]

def replace(old, new):
    global page
    if page.count(old) != 1:
        sys.exit('Estructura inesperada en ' + old[:40])
    page = page.replace(old, new)

page = page.replace('</style>', part(template, '.mj-contact-settings .mj-contact-fields', '</style>') + '</style>', 1)
replace('Correo pendiente de confirmación: <a href="mailto:', '<span id="mj-public-email-label">Correo pendiente de confirmación: </span><a id="mj-public-email" href="mailto:')
replace("'mailto:contacto@viper-ec.com?subject='", "window.mjContact.mailto(window.mjContact.destinatario())+'?subject='")
replace(part(page,'const socialLinks=', '</script>'),part(template,'window.mjContact=', '</script>'))
replace('Administración</button></nav>', 'Administración</button>'+part(template,'<button type="button" data-mj-module="contacto-web"', '</nav>')+'</nav>')
replace(' const modules=[', part(template,' const initialContact=', ' const modules=[')+' const modules=[')
replace(']];let activeUser=', '],'+part(template,'["contacto-web",','];let activeUser=')+'];let activeUser=')
replace(" if(id==='inicio'){const shortcuts",part(template," if(id==='contacto-web'){"," if(id==='inicio'){const shortcuts")+" if(id==='inicio'){const shortcuts")
for key in ['id','m[0]']:
    replace("['admin','sofi'].includes("+key+")","['admin','sofi','contacto-web'].includes("+key+")")
replace("b.hidden=b.dataset.mjModule!=='inicio'", "b.hidden=b.hasAttribute('data-admin-only')||b.dataset.mjModule!=='inicio'")
replace("r==='personal'?(b.dataset.mjModule!=='inicio'", "r==='personal'?(b.hasAttribute('data-admin-only')||b.dataset.mjModule!=='inicio'")
target.write_text(page)
