"""Aplicar la tarjeta a la copia activa de Mundo Jurídico sin sustituir otros cambios."""
import hashlib, os, shutil, sys, tempfile
from pathlib import Path

IMAGE = 'mundo-juridico-guayaquil.jpg'
BASE = 'https://mundo-juridico.com/'
TITLE = 'Mundo Jurídico | Asesoría legal en Guayaquil'
DESC = '¿Tienes una consulta legal? Conoce nuestros servicios y solicita una cita en Guayaquil.'
ALT = 'Mundo Jurídico, Guayaquil, Ecuador. La Justicia y su balanza sobre el río Guayas.'
META = f"""<title>{TITLE}</title>
<meta name="description" content="{DESC}">
<meta property="og:type" content="website">
<meta property="og:locale" content="es_EC">
<meta property="og:site_name" content="Mundo Jurídico">
<meta property="og:url" content="{BASE}">
<meta property="og:title" content="{TITLE}">
<meta property="og:description" content="{DESC}">
<meta property="og:image" content="{BASE}{IMAGE}">
<meta property="og:image:type" content="image/jpeg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="{ALT}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="{TITLE}">
<meta name="twitter:description" content="{DESC}">
<meta name="twitter:image" content="{BASE}{IMAGE}">
<meta name="twitter:image:alt" content="{ALT}">
"""
OLD = '<title>Mundo Jurídico | Guayaquil</title><meta name="description" content="Asesoría y soluciones legales en Guayaquil, Ecuador">'
DEPLOYED="620c5a74fa73b7e1e023873078dba080061b1deeee3e1251869ee3e6123d352e"
V2="932da8d6492b15a7654eca82c90185db2a9dede4df1e8c9b5e213e43b411ae48"
def patch(html):
    if hashlib.sha256(html.encode()).hexdigest() in (DEPLOYED,V2):
        start=html.index("(() => {\n  const origin = ")
        end=html.index("\n})();",start)+6
        script=(Path(__file__).resolve().parents[1]/"compartir.js").read_text()
        return html[:start]+script.rstrip()+html[end:]
    unsafe = "location.href.split('#')[0]"
    if html.count(OLD)!=1 or html.count(unsafe)!=2 or 'og:image' in html:
        raise SystemExit("HTML diferente o ya actualizado. No se aplicaron cambios.")
    start=html.index("document.getElementById('compartir').addEventListener")
    end=html.index("}});",start)+4
    script=(Path(__file__).resolve().parents[1]/"compartir.js").read_text()
    return (html[:start]+script+html[end:]).replace(OLD,META)

def locate():
    matches = set()
    for root in ('/var/www','/srv','/opt','/home','/usr/share/nginx/html','/root'):
        for folder,dirs,files in os.walk(root):
            dirs[:]=[d for d in dirs if not d.startswith(('.', 'respaldo-mundo-')) and d not in ('node_modules','backups','vendor','postgres','data','cache')]
            if 'index.html' not in files: continue
            f=Path(folder)/'index.html'
            if f.is_file() and not f.is_symlink() and f.stat().st_size<500000 and hashlib.sha256(f.read_bytes()).hexdigest() in (DEPLOYED,V2,'b5d89448fedd3d8dbc52ad8826dfb61e8370b74cd152b9a15e6d06b941eeb645'):
                matches.add(f)
    if len(matches)!=1:
        raise SystemExit(f'Se encontraron {len(matches)} copias exactas. No se modificó nada. '+str(matches))
    return matches.pop()

if __name__=='__main__':
    page=Path(sys.argv[1]).resolve(strict=True) if len(sys.argv)==2 else locate()
    original=page.read_bytes()
    html=patch(original.decode())
    image=Path(__file__).resolve().parents[1]/IMAGE
    dest=page.with_name(IMAGE)
    if dest.exists() and dest.read_bytes()!=image.read_bytes():
        raise SystemExit('Ya hay una imagen diferente con ese nombre.')
    backup=Path(tempfile.mkdtemp(prefix='respaldo-mundo-',dir=Path.home()))
    shutil.copy2(page,backup/'index.html')
    print('Respaldo:',backup)
    if not dest.exists():
        with dest.open('xb') as out: out.write(image.read_bytes())
        dest.chmod(0o644)
    with tempfile.TemporaryDirectory(dir=page.parent) as tmp:
        staged=Path(tmp)/'index.html'
        staged.write_bytes(html.encode())
        stat=page.stat()
        os.chown(staged,stat.st_uid,stat.st_gid)
        shutil.copymode(page,staged)
        if page.read_bytes()!=original: raise SystemExit('El archivo cambió durante la instalación.')
        os.replace(staged,page)
    print('Portada instalada en',page)
