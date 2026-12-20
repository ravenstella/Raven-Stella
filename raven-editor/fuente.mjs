// Selección explícita y validación de medios. Nunca procesa visualización única.
const MB=1024*1024;
const extensiones=/\.(?:mp4|m4v|mov|3gp|mkv|webm|avi|mpeg|mpg|mp3|m4a|wav|ogg|opus|flac|aac|png|jpe?g|webp|bmp|gif)$/i;
export function medioEditor(m){
 if(!m)return null;
 for(const tipo of ['image','video','audio'])if(m[tipo+'Message'])return {tipo,media:m[tipo+'Message']};
 if(m.stickerMessage&&!m.stickerMessage.isAnimated)return {tipo:'sticker',media:m.stickerMessage};
 const doc=m.documentMessage,mime=String(doc?.mimetype||'').toLowerCase().split(';')[0].trim();
 if(doc&&(/^(image|video|audio)\//.test(mime)||(!mime||mime==='application/octet-stream')&&extensiones.test(String(doc.fileName||''))))return {tipo:'document',media:doc};
 return null;
}
export function fuenteEditor(c,quoted,{contenido,contexto,normalizar}){
 const m=contenido(c.msg.message);
 if(!m)throw Error('No se procesan archivos de visualización única.');
 const direct=medioEditor(m);
 if(direct)return {...direct,message:{...c.msg,message:m},id:c.msg.key.id,sock:c.sock};
 if(!quoted)return null;
 const ctx=contexto(m)||m.stickerMessage?.contextInfo;
 if(!ctx?.quotedMessage||!ctx.stanzaId)return null;
 const q=contenido(ctx.quotedMessage);
 if(!q)throw Error('No se procesan archivos de visualización única.');
 const found=medioEditor(q);
 if(!found)return null;
 const message={key:{remoteJid:c.jid,id:ctx.stanzaId,participant:ctx.participant,fromMe:normalizar(ctx.participant||'')===normalizar(c.sock.user?.id||'')},message:q};
 return {...found,message,id:message.key.id,sock:c.sock};
}
export function errorTamanoEditor(max,bytes){
 return Error(`Archivo demasiado grande${Number.isFinite(bytes)?` (${(bytes/MB).toFixed(2)} MB)` : ''}. Límite: ${(max/MB).toFixed(2).replace(/\.00$/,'')} MB. Envía un archivo más pequeño o solicita al OWNER ajustar .editorpriv mb o .editorgrup mb.`);
}
export function validarMedioEditor(media,max){
 if(!media)throw Error('Archivo no disponible. Reenvíalo como archivo nuevo.');
 const n=Number(media.fileLength??0);
 if(!Number.isFinite(n)||n<0)throw Error('Tamaño del archivo no válido. Reenvíalo.');
 if(n>max)throw errorTamanoEditor(max,n);
 if(!media.mediaKey||!media.url&&!media.directPath)throw Error('El archivo citado ya no contiene los datos para descargarlo. Reenvíalo como archivo nuevo.');
 if(media.url){let u;try{u=new URL(media.url)}catch{throw Error('Dirección multimedia no válida. Reenvía el archivo.');}if(u.protocol!=='https:'||u.username||u.password||u.port||!(u.hostname==='whatsapp.net'||u.hostname.endsWith('.whatsapp.net')))throw Error('Origen multimedia no permitido. Reenvía el archivo desde WhatsApp.');}
 if(media.directPath&&(!/^\/(?!\/)/.test(media.directPath)||/[\\\r\n]/.test(media.directPath)))throw Error('Ruta multimedia no válida.');
}
