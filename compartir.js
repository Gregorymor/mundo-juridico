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
    #mj-share .mj-options :is(a,button),#mj-share .mj-top button{display:flex;align-items:center;justify-content:center;font:600 15px system-ui;min-height:46px;line-height:1.3;text-align:center;border:0;margin:0;padding:8px;border-radius:12px;text-decoration:none;color:#0a3662;background:#e9f2fc;cursor:pointer}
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
      <button type="button" class="mj-open-mail">Correo</button>
      <button type="button" class="mj-copy">Copiar enlace</button>
      <a class="mj-fb" target="_blank" rel="noopener noreferrer">Facebook</a>
      <a class="mj-li" target="_blank" rel="noopener noreferrer">LinkedIn</a>
      <button type="button" class="mj-more">Más aplicaciones</button>
      <a class="mj-cover" style="grid-column:1/-1" download="Mundo-Juridico.jpg">Descargar portada</a>
    </div>
    <div class="mj-email" hidden>
      <div class="mj-card"></div>
      <p class="mj-guide">Copia la tarjeta y pégala en el cuerpo del correo desde tu computadora.</p>
      <div class="mj-options">
        <button type="button" class="mj-send-file mj-photo" hidden>Adjuntar portada</button>
        <button type="button" class="mj-rich mj-more">Copiar tarjeta para correo</button>
        <a class="mj-mail">Solo texto</a>
        <button type="button" class="mj-back">Volver</button>
      </div>
    </div>
    <p role="status"></p>`;
  document.body.append(modal);
  const get = selector => modal.querySelector(selector);
  const status = get('[role=status]');
  get('.mj-message').textContent = message;
  get('.mj-wa').href = 'https://wa.me/?text=' + encode(origin);
  get('.mj-tg').href = 'https://t.me/share/url?url='+encode(origin);
  const appointment = 'https://mundo-juridico.com/#consultas';
  const body = '¿Necesitas orientación legal?\r\n\r\nCuéntanos qué trámite o consulta tienes y elige una fecha para conversar con nuestro equipo en Guayaquil.\r\n\r\nSolicita una cita en '+appointment;
  get('.mj-mail').href = 'mailto:?subject='+encode(title)+'&body='+encode(body);
  const card = `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;border-collapse:collapse;font-family:Arial,sans-serif;background:#f0f6fa;color:#102e54">
    <tr><td><a href="https://mundo-juridico.com/"><img width="600" style="display:block;width:100%;height:auto;border:0" src="https://mundo-juridico.com/mundo-juridico-guayaquil.jpg" alt="Mundo Jurídico · Guayaquil, Ecuador"></a></td></tr>
    <tr><td style="padding:22px">
      <div style="font: bold 24px/1.2 Georgia,serif;color:#102e54">¿Necesitas orientación legal?</div>
      <div style="font:16px/1.5 Arial,sans-serif;color:#294660;padding:12px 0 18px">Cuéntanos qué trámite o consulta tienes y elige una fecha para conversar con nuestro equipo en Guayaquil.</div>
      <a href="${appointment}" style="display:inline-block;background:#00676b;color:#ffffff;border-radius:8px;padding:14px 24px;font:bold 16px Arial,sans-serif;text-decoration:none">Solicitar una cita</a>
    </td></tr>
    <tr><td style="padding:14px 22px;background:#092549;border-top:3px solid #d8ac5e"><a href="https://mundo-juridico.com/" style="font:15px Arial,sans-serif;color:#ffe1a0;text-decoration:none">mundo-juridico.com</a></td></tr>
  </table>`;
  const mailView = enabled => {
    status.textContent='';
    get('.mj-email').hidden=!enabled;
    get('.mj-options').hidden=enabled;
    get('.mj-message').hidden=enabled;
    get('img').hidden=enabled;
    get('#mj-share-title').textContent=enabled?'Compartir por correo':'Compartir Mundo Jurídico';
    if(enabled && !get('.mj-card').firstChild) get('.mj-card').innerHTML=card;
    modal.scrollTop=0;
  };
  get('.mj-open-mail').onclick=()=>mailView(true);
  get('.mj-back').onclick=()=>mailView(false);
  get('.mj-rich').onclick=async()=>{
    try {
      await navigator.clipboard.write([new ClipboardItem({
        'text/html':new Blob([card],{type:'text/html'}),
        'text/plain':new Blob([body],{type:'text/plain'})
      })]);
      status.textContent='Pega la tarjeta en tu correo y comprueba que aparezca la portada antes de enviar.';
    } catch {
      status.textContent='Tu navegador no permite copiar el diseño. Usa Descargar portada en el menú anterior y adjúntala al correo.';
    }
    status.scrollIntoView({block:'nearest'});
  };
  get('.mj-send-file').onclick=async()=>{
    try {
      await navigator.share({files:photo.files,title,text:body});
    } catch (err) {
      if (err.name!=='AbortError') status.textContent='Vuelve al menú para descargar la portada y adjuntarla manualmente.';
    }
  };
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
        if(navigator.canShare({files,title,text:body})){
          get('.mj-send-file').hidden=false;
          get('.mj-guide').textContent='Pulsa Adjuntar portada y elige Gmail. Para pegar este diseño en un correo, usa Copiar tarjeta en una computadora.';
        }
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
    mailView(false);
    modal.showModal();
    void preparePhoto();
  };
})();
