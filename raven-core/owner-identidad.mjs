const PN = /^\d{7,15}@s\.whatsapp\.net$/;
const LID = /^\d+@lid$/;
const GRUPO = /^\d+(?:-\d+)?@g\.us$/;
const normal = jid => typeof jid === 'string' ? jid.replace(/:\d+(?=@)/,'') : '';
const cuenta = jid => PN.test(jid) || LID.test(jid);

export function identidadOwner({numero,chat,usuario,propio='',fromMe=false,privado=false,destino=''}){
  if(!/^\d{7,15}$/.test(numero)||(!cuenta(chat)&&!GRUPO.test(chat)))return null;
  const esperado=numero+'@s.whatsapp.net';
  if(usuario!==esperado||(fromMe&&propio!==esperado))return null;
  if(!fromMe&&PN.test(chat)&&chat!==esperado)return null;
  const esPrivado=!GRUPO.test(chat)&&(!fromMe||chat===esperado||privado);
  return {chat,usuario,privado:esPrivado,destino:esPrivado?chat:cuenta(destino)?destino:esperado};
}

async function pnDelLid(sock,lid){
  if(!LID.test(lid))return '';
  try{const pn=normal(await sock?.signalRepository?.lidMapping?.getPNForLID(lid));return PN.test(pn)?pn:''}
  catch{return ''}
}

async function verificarPn(sock,autor,alterno=''){
  if(!cuenta(autor))return '';
  if(PN.test(autor)){
    if(PN.test(alterno)&&alterno!==autor)return '';
    const mapeo=await pnDelLid(sock,alterno);
    return mapeo&&mapeo!==autor?'':autor;
  }
  const mapeo=await pnDelLid(sock,autor);
  if(mapeo&&PN.test(alterno)&&mapeo!==alterno)return '';
  return mapeo||(PN.test(alterno)?alterno:'');
}

export async function identidadOwnerMensaje({numero,sock,msg,jid,usuarioJid=''}){
  const key=msg?.key,chat=normal(jid),grupo=GRUPO.test(chat);
  if(!key?.id||msg.__eveIAInterno||normal(key.remoteJid)!==chat||(!cuenta(chat)&&!grupo))return null;
  if(!/^\d{7,15}$/.test(numero)||typeof key.fromMe!=='boolean')return null;
  const esperado=numero+'@s.whatsapp.net';
  if(key.fromMe){
    const id=normal(sock?.user?.id),lid=normal(sock?.user?.lid);
    const propio=await verificarPn(sock,id);
    if(propio!==esperado)return null;
    // La cuenta autenticada es el remitente; el destinatario nunca concede OWNER.
    if(LID.test(lid)){
      const mapeo=await pnDelLid(sock,lid);
      if(mapeo&&mapeo!==propio)return null;
    }
    let direccion=LID.test(id)?id:LID.test(lid)?lid:propio;
    if(grupo){
      const autor=normal(key.participant),alterno=normal(key.participantAlt);
      if(!cuenta(autor))return null;
      const pn=await verificarPn(sock,autor,alterno);
      if(pn?pn!==propio:autor!==id&&autor!==lid)return null;
      if(PN.test(alterno)&&alterno!==propio)return null;
      if(LID.test(autor)&&(pn===propio||autor===id||autor===lid))direccion=autor;
      else if(LID.test(alterno)&&await pnDelLid(sock,alterno)===propio)direccion=alterno;
    }else if(key.participant)return null;
    const mapeo=await pnDelLid(sock,chat);
    const privado=!grupo&&(chat===propio||((chat===id||chat===lid)&&(!mapeo||mapeo===propio))||mapeo===propio);
    return identidadOwner({numero,chat,usuario:propio,propio,fromMe:true,privado,destino:direccion});
  }
  if(!grupo&&key.participant)return null;
  const autor=grupo?normal(key.participant):chat;
  const alterno=normal(grupo?key.participantAlt:key.remoteJidAlt);
  const usuario=await verificarPn(sock,autor,alterno);
  if(usuarioJid&&![autor,usuario].includes(normal(usuarioJid)))return null;
  return identidadOwner({numero,chat,usuario,destino:autor});
}
