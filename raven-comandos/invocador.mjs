// Invocación por sticker: datos por grupo, permisos reales y enfriamiento compartido.
import fs from 'node:fs/promises';
import path from 'node:path';
import {createHash, randomUUID, randomInt} from 'node:crypto';
export const comandosInvocador = new Set(['.👻','.🗿']);
const emojis=['👻','🗿','😈','💀','🔥','🦅','⚡','🫡','👽'];
const maxBytes=20*1024*1024;
const esWebp=b=>Buffer.isBuffer(b)&&b.length>=12&&b.subarray(0,4).toString()==='RIFF'&&b.subarray(8,12).toString()==='WEBP';
// Recuperación compartida por .ea y .👻. La cita puede omitir campos del original.
const bytesValidos=b=>Buffer.isBuffer(b)&&b.length>0&&b.length<=maxBytes;
export function partesSticker(m){
  for(let i=0;m&&i<6;i++){
    if(m.viewOnceMessage||m.viewOnceMessageV2||m.viewOnceMessageV2Extension||Object.values(m).some(v=>v?.viewOnce===true))return {};
    const n=m.ephemeralMessage?.message||m.documentWithCaptionMessage?.message;
    if(!n)break;m=n;
  }
  const w=m?.audioStickerMessage;
  const st=w?.message?.stickerMessage||w?.stickerMessage||m?.stickerMessage;
  const pista=st?.audioMessage||w?.message?.audioMessage||w?.audioMessage||(st?m?.audioMessage:undefined);
  const layout=w?(w.message?(st?.audioMessage?'wrapped-nested':w.message.audioMessage?'wrapped-sibling':w.audioMessage?'wrapped-outer':'wrapped-nested'):(st?.audioMessage?'direct-nested':'direct-sibling')):(st?.audioMessage?'nested':m?.audioMessage?'sibling':'nested');
  return {st,pista,layout,envoltura:!!w};
}
export function payloadStickerSonoro(st,audio,layout='nested'){
  switch(layout){
    case 'wrapped-nested':return {audioStickerMessage:{message:{stickerMessage:{...st,audioMessage:audio}}}};
    case 'wrapped-sibling':return {audioStickerMessage:{message:{stickerMessage:st,audioMessage:audio}}};
    case 'wrapped-outer':return {audioStickerMessage:{message:{stickerMessage:st},audioMessage:audio}};
    case 'direct-nested':return {audioStickerMessage:{stickerMessage:{...st,audioMessage:audio}}};
    case 'direct-sibling':return {audioStickerMessage:{stickerMessage:st,audioMessage:audio}};
    case 'sibling':return {stickerMessage:st,audioMessage:audio};
    default:return {stickerMessage:{...st,audioMessage:audio}};
  }
}
export async function recuperarStickerInvocador({fuentes,extraerInfo,descargarSonoro,descargar,descargarDirecto,validarAudio,diagnostico,soloVisual=false,soloAudio=false}){
  let buffer=null,audio=null,animado=false,sonoro=false,envoltura=false,layout='nested',mimetype='audio/ogg; codecs=opus',ptt=true;
  const avisar=(etapa,e)=>diagnostico?.(etapa,e);
  const aceptarAudio=async b=>bytesValidos(b)&&(!validarAudio||await validarAudio(b));
  for(const fuente of [...new Set(fuentes.filter(Boolean))]){
    const partes=partesSticker(fuente.message);
    let info;try{info=extraerInfo?.(fuente)}catch(e){avisar('METADATOS',e)}
    const st=partes.st||info?.stickerMessage;
    if(!st)continue;
    const pistas=[...new Set([partes.pista,info?.audioMessage].filter(Boolean))];
    const pista=pistas[0];
    if(!soloVisual&&!pista&&partes.envoltura)avisar('METADATOS',new Error('Envoltura sonora recibida sin descriptor de audio'));
    const tienePista=!!(info?.hasAudio||pista||partes.envoltura);
    animado=animado||!!(st.isAnimated||info?.isAnimated);
    sonoro=sonoro||tienePista;
    const adoptar=(p,formato)=>{
      envoltura=partes.envoltura;layout=partes.layout;
      if(p?.mimetype&&/^audio\/[\w.+-]+(?:;[^\r\n]*)?$/i.test(p.mimetype))mimetype=p.mimetype;
      else if(formato)mimetype=formato;
      if(typeof p?.ptt==='boolean')ptt=p.ptt;
    };
    if(!soloVisual&&(tienePista||soloAudio)&&descargarSonoro&&!audio){
      try{
        const d=await descargarSonoro(fuente);
        if(!buffer&&esWebp(d?.stickerBuffer)&&bytesValidos(d.stickerBuffer))buffer=d.stickerBuffer;
        if(!audio&&await aceptarAudio(d?.audioBuffer)){audio=d.audioBuffer;adoptar(pista)}
      }catch(e){avisar('MODULO',e)}
    }
    if(!buffer&&!soloAudio){
      try{const b=await descargar({...fuente,message:{stickerMessage:st}});if(esWebp(b)&&bytesValidos(b))buffer=b}catch(e){avisar('WEBP',e)}
      if(!buffer&&descargarDirecto)try{const b=await descargarDirecto(st,'sticker');if(esWebp(b)&&bytesValidos(b))buffer=b}catch(e){avisar('WEBP DIRECTO',e)}
    }
    if(!soloVisual&&!soloAudio&&!tienePista&&!audio&&descargarSonoro&&(buffer?.includes(Buffer.from('sound-sha256'))||buffer?.includes(Buffer.from('soundSha256')))){
      try{const d=await descargarSonoro(fuente);if(await aceptarAudio(d?.audioBuffer)){audio=d.audioBuffer;adoptar(pista)}}catch(e){avisar('MODULO MARCA SONORA',e)}
    }
    if(!soloVisual&&!audio)for(const p of pistas){
      try{const b=await descargar({...fuente,message:{audioMessage:p}});if(await aceptarAudio(b)){audio=b;adoptar(p)}}catch(e){avisar('AUDIO',e)}
      if(!audio&&descargarDirecto)try{const b=await descargarDirecto(p,'audio');if(await aceptarAudio(b)){audio=b;adoptar(p)}}catch(e){avisar('AUDIO DIRECTO',e)}
      if(audio)break;
    }
    if((soloAudio&&audio)||(buffer&&(audio||soloVisual)))break;
  }
  if(!soloVisual&&!audio)avisar('RECUPERACION',new Error(`Sin pista descargable; visual=${!!buffer}; sonoro=${!!sonoro}; soloAudio=${soloAudio}`));
  if(!buffer&&!(soloAudio&&audio))return null;
  sonoro=sonoro||!!audio||buffer?.includes(Buffer.from('sound-sha256'))||buffer?.includes(Buffer.from('soundSha256'));
  return {buffer,animado,sonoro,audio,envoltura,layout,mimetype,ptt};
}
export function crearInvocador({dir, cooldown, intervalo, ahora=Date.now}){
  const ocupados=new Set();
  const archivo=jid=>path.join(dir,createHash('sha256').update(jid).digest('hex')+'.json');
  async function leer(jid){try{return JSON.parse(await fs.readFile(archivo(jid),'utf8'))}catch(e){if(e.code==='ENOENT')return {activo:false};throw e}}
  async function guardar(jid,d){
    await fs.mkdir(dir,{recursive:true});
    const destino=archivo(jid),tmp=destino+'.'+randomUUID()+'.tmp';
    try{await fs.writeFile(tmp,JSON.stringify(d),{flag:'wx',mode:0o600});await fs.rename(tmp,destino)}finally{await fs.rm(tmp,{force:true}).catch(()=>{})}
  }
  return async function ejecutar({jid,grupo,comando,arg='',esAdmin,responder,obtenerSticker,miembros,enviar}){
    if(!grupo||!jid.endsWith('@g.us'))return responder('👥 Solo en grupos.');
    if(!await esAdmin())return responder('⛔ Solo administradores.');
    if(ocupados.has(jid))return responder('⏳ Ya hay una solicitud en curso.');
    ocupados.add(jid);
    try{
      const estado=await leer(jid),accion=String(arg).trim().toLowerCase();
      if(comando==='.👻'){
        if(accion)return responder('💡 Responde a un sticker con .👻');
        const s=await obtenerSticker();
        if(!s||!esWebp(s.buffer)||s.buffer.length>maxBytes)return responder('💡 Responde a un sticker válido con .👻');
        const audioValido=bytesValidos(s.audio);
        const sinSonido=!!s.sonoro&&!audioValido;
        if(sinSonido)return responder('⚠️ No pude recuperar el sonido. Conservé el sticker anterior.');
        await guardar(jid,{activo:true,sticker:s.buffer.toString('base64'),animado:!!s.animado,...(audioValido?{audio:s.audio.toString('base64'),envoltura:!!s.envoltura,layout:s.layout,mimetype:s.mimetype||'audio/ogg; codecs=opus',ptt:s.ptt??true}:{})});
        return responder(emojis[randomInt(emojis.length)]);
      }
      if(accion==='estado')return responder(`╭─「 𝙄𝙉𝙑𝙊𝘾𝘼𝘿𝙊𝙍 」\n│ ${estado.activo?'🟢':'🔴'} Estado: ${estado.activo?'ON':'OFF'}\n│ ${estado.sticker?'✅':'⚪'} Sticker: ${estado.sticker?'Registrado':'Sin registrar'}${estado.sonidoNoDisponible?' (sin sonido disponible)':''}\n╰──────────────`);
      if(accion==='on'||accion==='off'){
        if(accion==='on'&&!estado.sticker)return responder('💡 Registra un sticker con .👻');
        await guardar(jid,{...estado,activo:accion==='on'});
        return responder(accion==='on'?'🟢':'🔴');
      }
      if(accion)return responder('💡 Usa .🗿, .🗿 on, .🗿 off o .🗿 estado');
      if(!estado.sticker)return responder('💡 Registra un sticker con .👻');
      if(!estado.activo)return responder('🔴 Invocador desactivado. Usa .🗿 on');
      if(estado.sonidoNoDisponible&&!estado.audio)return responder('⚠️ Este registro antiguo no tiene la pista. Reenvía el sticker y regístralo de nuevo con .👻.');
      const espera=()=>intervalo-(ahora()-(cooldown.get(jid)||0));
      if(cooldown.has(jid)&&espera()>0)return responder(`⏳ Invocación disponible en ${Math.ceil(espera()/60000)} min.`);
      const buffer=Buffer.from(estado.sticker,'base64');
      if(!esWebp(buffer)||buffer.length>maxBytes)throw new Error('Sticker guardado inválido.');
      const audio=estado.audio?Buffer.from(estado.audio,'base64'):null;
      if(audio&&(!audio.length||audio.length>maxBytes))throw new Error('Audio guardado inválido.');
      const menciones=[...new Set(await miembros())].filter(x=>typeof x==='string'&&/^\d+@(?:s\.whatsapp\.net|lid)$/.test(x));
      if(!menciones.length)return responder('⚠️ No hay integrantes disponibles.');
      // Revalidar permisos tras las operaciones de red y compartir el límite con .invocar.
      if(!await esAdmin())return responder('⛔ Solo administradores.');
      if(cooldown.has(jid)&&espera()>0)return responder(`⏳ Invocación disponible en ${Math.ceil(espera()/60000)} min.`);
      cooldown.set(jid,ahora());
      await enviar({buffer,animado:!!estado.animado,audio,envoltura:!!estado.envoltura,layout:estado.layout,mimetype:estado.mimetype||'audio/ogg; codecs=opus',ptt:estado.ptt??true,menciones});
      // No confirmar con texto ni enviar automáticamente otra vez si falla el envío.
    }finally{ocupados.delete(jid)}
  };
}

// Cache acotada de envíos propios confirmados. No escribe medios en disco.
export function crearCacheStickerPropio({ahora=Date.now,ttl=24*60*60*1000,maxTotal=64*1024*1024,maxEntradas=200}={}){
  const items=new Map();let total=0;
  const clave=(jid,id)=>JSON.stringify([jid,id]);
  const quitar=k=>{const v=items.get(k);if(v){total-=v.bytes;items.delete(k)}};
  const limpiar=()=>{for(const [k,v] of items)if(ahora()-v.ts>=ttl)quitar(k)};
  const validaClave=(jid,id)=>typeof jid==='string'&&jid.length>0&&typeof id==='string'&&id.length>0;
  return {
    guardar(jid,id,m){
      if(!validaClave(jid,id)||!esWebp(m?.buffer)||!bytesValidos(m.buffer)||!bytesValidos(m.audio))return false;
      limpiar();const bytes=m.buffer.length+m.audio.length;if(bytes>maxTotal||maxEntradas<1)return false;
      const k=clave(jid,id);quitar(k);
      while(items.size&&(items.size>=maxEntradas||total+bytes>maxTotal))quitar(items.keys().next().value);
      items.set(k,{buffer:Buffer.from(m.buffer),audio:Buffer.from(m.audio),animado:!!m.animado,mimetype:m.mimetype||'audio/ogg; codecs=opus',ts:ahora(),bytes});total+=bytes;return true;
    },
    obtener(jid,id,{soloVisual=false,soloAudio=false}={}){
      if(!validaClave(jid,id))return null;limpiar();const m=items.get(clave(jid,id));if(!m)return null;
      return {buffer:soloAudio?null:Buffer.from(m.buffer),audio:soloVisual?null:Buffer.from(m.audio),animado:m.animado,sonoro:true,envoltura:true,layout:'wrapped-nested',mimetype:m.mimetype,ptt:false};
    }
  };
}
