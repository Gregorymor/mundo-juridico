(() => {
  const origin = 'https://mundo-juridico.com/?compartir=guayaquil';
  const title = document.querySelector('meta[property="og:title"]').content;
  const text = document.querySelector('meta[property="og:description"]').content;
  const cover = document.querySelector('meta[property="og:image"]').content;
  const encode = encodeURIComponent;
  const message = '¿Necesitas orientación legal? Solicita tu cita en Guayaquil.';
  const modal = document.createElement('dialog');
  modal.id = 'mj-share';
  modal.setAttribute('aria-labelledby','mj-share-title');
  modal.innerHTML = `
    <style>
    #mj-share{width:min(430px,94vw);max-height:92vh;padding:0;border:0;border-radius:20px;background:white;color:#092854;box-shadow:0 18px 66px #00132955;margin:auto}
    #mj-share::backdrop{background:#061831a6}
    #mj-share .mj-top{display:flex;align-items:center;justify-content:space-between;padding:10px 16px}
    #mj-share h2{font:600 20px system-ui;margin:0;color:#092854}
    #mj-share h2::after{display:none}
    #mj-share img{display:block;width:100%;height:auto}
    #mj-share .mj-options{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px;padding:0 16px 14px}
    #mj-share :is(a,button){display:flex;align-items:center;justify-content:center;font:600 15px system-ui;min-height:46px;line-height:1.3;text-align:center;border:0;margin:0;padding:8px;border-radius:12px;text-decoration:none;color:#0a3662;background:#e9f2fc;cursor:pointer}
    #mj-share .mj-top button{min-width:42px;min-height:42px;font-size:24px;border-radius:50%}
    #mj-share .mj-photo{grid-column:1/-1;background:linear-gradient(108deg,#08204b,#005863);color:#ffdf94;gap:10px;font-size:17px;min-height:52px}
    #mj-share .mj-wa{background:#087655;color:white}
    #mj-share .mj-tg{background:#066ca8;color:white}
    #mj-share .mj-more{grid-column:1/-1;background:#102e54;color:white}
    #mj-share p{font:16px/1.45 system-ui;margin:14px 18px;color:#244461}
    #mj-share p:empty{display:none}
    #mj-share [hidden]{display:none!important}
    #mj-share :focus-visible{outline:3px solid #da9414;outline-offset:2px}
    </style>
    <div class="mj-top"><h2 id="mj-share-title">Compartir Mundo Jurídico</h2><button type="button" aria-label="Cerrar">×</button></div>
    <img alt="Mundo Jurídico, Guayaquil, Ecuador" width="1200" height="630">
    <p class="mj-message"></p>
    <div class="mj-options">
      <button class="mj-photo" type="button" hidden><svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="2" y="3" width="20" height="18" rx="3"/><circle cx="8" cy="9" r="2"/><path d="M3 18l5-5 4 4 5-6 5 6"/></svg>Compartir imagen</button>
      <a class="mj-wa" target="_blank" rel="noopener noreferrer">WhatsApp</a>
      <a class="mj-tg" target="_blank" rel="noopener noreferrer">Telegram</a>
      <a class="mj-mail">Correo</a>
      <button type="button" class="mj-copy">Copiar enlace</button>
      <a class="mj-fb" target="_blank" rel="noopener noreferrer">Facebook</a>
      <a class="mj-li" target="_blank" rel="noopener noreferrer">LinkedIn</a>
      <button type="button" class="mj-more">Más aplicaciones</button>
      <a class="mj-cover" style="grid-column:1/-1" download="Mundo-Juridico.jpg">Descargar portada</a>
    </div>
    <p role="status"></p>`;
  document.body.append(modal);
  const get = selector => modal.querySelector(selector);
  const status = get('[role=status]');
  get('.mj-message').textContent = message;
  get('.mj-wa').href = 'https://wa.me/?text=' + encode(origin);
  get('.mj-tg').href = 'https://t.me/share/url?url='+encode(origin)+'&text='+encode(message);
  get('.mj-mail').href = 'mailto:?subject='+encode(title)+'&body='+encode(text+'\r\n\r\n'+origin);
  get('.mj-fb').href = 'https://www.facebook.com/sharer/sharer.php?u='+encode(origin);
  get('.mj-li').href = 'https://www.linkedin.com/sharing/share-offsite/?url='+encode(origin);
  get('.mj-cover').href = new URL(cover).pathname;
  let photo;
  const photoButton = get('.mj-photo');
  async function preparePhoto() {
    if (photo || !navigator.share || !navigator.canShare) return;
    try {
      const res = await fetch(get('.mj-cover').href, {credentials:'omit'});
      if (!res.ok) return;
      const blob = await res.blob();
      if (blob.type !== 'image/jpeg' || !blob.size) return;
      const files = [new File([blob], 'Mundo-Juridico.jpg', {type:blob.type})];
      const caption = message+'\n'+origin;
      const data = {files, text:caption};
      if (navigator.canShare(data)) {
        photo = data;
        photoButton.hidden = false;
      }
    } catch { /* La descarga sigue disponible. */ }
  }
  photoButton.onclick = async () => {
    try { await navigator.share(photo); }
    catch (e) {
      if (e.name !== 'AbortError') status.textContent='Descarga la portada y envíala como foto junto al enlace.';
    }
  };
  get('.mj-top button').onclick = () => modal.close();
  get('.mj-copy').onclick = async () => {
    try { await navigator.clipboard.writeText(origin); status.textContent='Enlace copiado.'; }
    catch { status.textContent='Copia este enlace: '+origin; }
  };
  get('.mj-more').hidden = !navigator.share;
  get('.mj-more').onclick = async () => {
    try { await navigator.share({title, url:origin}); }
    catch (e) { if(e.name!=='AbortError') status.textContent='Puedes usar Copiar enlace.'; }
  };
  document.getElementById('compartir').onclick = () => {
    status.textContent='';
    get('img').src = get('.mj-cover').href;
    modal.showModal();
    void preparePhoto();
  };
})();
