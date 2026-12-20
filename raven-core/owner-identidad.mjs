// Verify private WhatsApp identity against the locally configured OWNER number.
const PN = /^\d{7,15}@s\.whatsapp\.net$/;
const LID = /^\d+@lid$/;

export function identidadOwner({numero, chat, usuario, propio = '', fromMe = false, grupo = false}) {
  if (!/^\d{7,15}$/.test(numero) || grupo) return null;
  const esperado = numero + '@s.whatsapp.net';
  if (!PN.test(chat) && !LID.test(chat)) return null;
  if (usuario !== esperado || (PN.test(chat) && chat !== esperado)) return null;
  // A message sent by the bot account to another person is not from that person.
  // Allow fromMe only in the configured administrator's self-chat.
  if (fromMe && propio !== esperado) return null;
  return {chat, usuario};
}


// Normalize device suffixes, but never compare a LID as if it were a phone number.
const normal=jid=>typeof jid==='string'?jid.replace(/:\d+(?=@)/,''):'';
async function pnDelLid(sock,lid){
  if(!LID.test(lid))return '';
  try{const pn=normal(await sock?.signalRepository?.lidMapping?.getPNForLID(lid));return PN.test(pn)?pn:''}
  catch{return ''}
}
export async function identidadOwnerMensaje({numero,sock,msg,jid,usuarioJid=''}){
  const key=msg?.key;
  const chat=normal(jid);
  if(!key?.id||key.participant||msg.__eveIAInterno||normal(key.remoteJid)!==chat||(!PN.test(chat)&&!LID.test(chat)))return null;
  if(!/^\d{7,15}$/.test(numero))return null;
  const esperado=numero+'@s.whatsapp.net';
  const fromMe=Boolean(key.fromMe);
  if(fromMe){
    // A linked account can address its own self-chat by LID without a stored
    // mapping or alternate JID. Trust the authenticated account's own aliases.
    // For outbound traffic remoteJidAlt can describe the SENDER, not the chat.
    // Never use it as proof the recipient is the OWNER.
    const id=normal(sock?.user?.id), lid=normal(sock?.user?.lid);
    const propio=PN.test(id)?id:await pnDelLid(sock,id);
    if(propio!==esperado)return null;
    if(PN.test(chat))return identidadOwner({numero,chat,usuario:chat,propio,fromMe});
    const mapeo=await pnDelLid(sock,chat);
    if(mapeo&&mapeo!==propio)return null;
    if(chat!==id&&chat!==lid&&mapeo!==propio)return null;
    return identidadOwner({numero,chat,usuario:propio,propio,fromMe});
  }
  let usuario=chat;
  if(LID.test(chat)){
    const alterno=normal(key.remoteJidAlt);
    const mapeo=await pnDelLid(sock,chat);
    if(mapeo&&PN.test(alterno)&&mapeo!==alterno)return null;
    usuario=mapeo||alterno;
  }
  if(usuarioJid&&normal(usuarioJid)!==usuario)return null;
  return identidadOwner({numero,chat,usuario,fromMe});
}
