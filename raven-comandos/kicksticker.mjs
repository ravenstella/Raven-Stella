// Huella exacta del archivo WhatsApp, no apariencia ni texto del sticker.
import {partesSticker} from './invocador.mjs';
export function huellaKickSticker(message){
  const raw=partesSticker(message).st?.fileSha256;
  let b;
  if(raw instanceof Uint8Array)b=Buffer.from(raw);
  else if(typeof raw==='string'&&/^[A-Za-z0-9+/]{43}=$/.test(raw))b=Buffer.from(raw,'base64');
  else return '';
  return b.length===32?b.toString('hex'):'';
}
export function objetivoKickSticker(msg,jid,config){
  if(!jid?.endsWith('@g.us')||msg?.key?.remoteJid!==jid||!msg.key.id||msg.key.fromMe||msg.__eveIAInterno||config?.bot===false)return null;
  const st=partesSticker(msg.message).st,huella=huellaKickSticker(msg.message);
  if(!huella||huella!==config?.kickStickerHash)return null;
  const c=st?.contextInfo;
  if(!c?.stanzaId||!c.quotedMessage||typeof c.participant!=='string'||!/^\d+(?::\d+)?@(s\.whatsapp\.net|lid)$/.test(c.participant)||c.remoteJid&&c.remoteJid!==jid)return null;
  return {huella,participant:c.participant};
}

// Registro personal universal. Los registros antiguos por grupo quedan inactivos.
import fs from 'node:fs/promises';
import path from 'node:path';
export const emojiKick=()=>['✅','👍','🗿','💀','👌','🔥','⚡'][Math.floor(Math.random()*7)];
const idValido=id=>typeof id==='string'&&/^\d+@(s\.whatsapp\.net|lid)$/.test(id);
const hashValido=h=>typeof h==='string'&&/^[a-f0-9]{64}$/.test(h);
const normalizar=ids=>[...new Set((Array.isArray(ids)?ids:[ids]).filter(idValido))].sort((a,b)=>Number(b.endsWith('@s.whatsapp.net'))-Number(a.endsWith('@s.whatsapp.net'))||a.localeCompare(b));
export function crearKickSticker(dir){
 const archivo=path.join(dir,'kick-stickers-personales.json');let cola=Promise.resolve();
 const ejecutar=fn=>{const t=cola.catch(()=>{}).then(async()=>{let d;try{d=JSON.parse(await fs.readFile(archivo,'utf8'));if(!Array.isArray(d)||d.some(r=>!r||!Array.isArray(r.ids)||!r.ids.length||r.ids.some(id=>!idValido(id))||!hashValido(r.hash)))throw Error('Registro personal inválido')}catch(e){if(e.code!=='ENOENT')throw e;d=[]}return fn(d)});cola=t;return t};
 const guardar=async d=>{await fs.mkdir(dir,{recursive:true});const t=archivo+'.tmp';await fs.writeFile(t,JSON.stringify(d),'utf8');await fs.rename(t,archivo)};
 const buscar=(d,ids)=>{const indices=d.flatMap((r,i)=>r.ids.some(x=>ids.includes(x))?[i]:[]);if(indices.length>1)throw Error('Identidad ambigua');return indices[0]??-1};
 const cuenta=ids=>{const a=normalizar(ids);if(!a.length)throw Error('No pude identificar tu cuenta.');return a};
 const insertar=async(d,ids,h)=>{if(!hashValido(h))throw Error('Huella inválida');if(d.some(r=>r.hash===h))throw Error('La huella ya está registrada.');d.push({ids,hash:h});await guardar(d);return true};
 return {
  emitir:(ids,enviar)=>ejecutar(async d=>{ids=cuenta(ids);if(buscar(d,ids)>=0)return false;const h=huellaKickSticker(await enviar());if(!h)throw Error('WhatsApp no devolvió la huella del sticker');return insertar(d,ids,h)}),
  leer:ids=>ejecutar(d=>{ids=cuenta(ids);const i=buscar(d,ids);return i<0?'':d[i].hash}),
  registrar:(ids,h)=>ejecutar(async d=>{ids=cuenta(ids);if(buscar(d,ids)>=0)return false;return insertar(d,ids,h)}),
  borrar:ids=>ejecutar(async d=>{ids=cuenta(ids);const i=buscar(d,ids);if(i<0)return false;d.splice(i,1);await guardar(d);return true}),
  usar:(ids,h,accion)=>ejecutar(async d=>{ids=cuenta(ids);const i=buscar(d,ids);if(i<0||d[i].hash!==h)return null;return accion()})
 };
}
