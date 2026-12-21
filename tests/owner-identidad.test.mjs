import test from 'node:test';
import assert from 'node:assert/strict';
import {identidadOwnerMensaje} from '../raven-core/owner-identidad.mjs';

const numero='15550100001',pn=numero+'@s.whatsapp.net',otro='15550100002@s.whatsapp.net';
const propioLid='123456789@lid',otroLid='15550100002@lid',grupo='123@g.us';
const socket=(mapping={},id=numero+':5@s.whatsapp.net',lid=propioLid)=>({user:{id,lid},signalRepository:{lidMapping:{getPNForLID:async lid=>mapping[lid]}}});
const mensaje=(chat,extra={})=>({key:{remoteJid:chat,fromMe:false,id:'prueba',...extra}});
const self=(chat,extra={})=>mensaje(chat,{fromMe:true,...extra});
const evalua=(msg,sock=socket(),usuarioJid='')=>identidadOwnerMensaje({numero,sock,msg,jid:msg.key.remoteJid,usuarioJid});
const esperado=(chat,privado=false,destino=privado?chat:pn)=>({chat,usuario:pn,privado,destino});

test('OWNER externo: privado por PN, por LID y por alterno autenticado',async()=>{
  assert.deepEqual(await evalua(mensaje(pn)),esperado(pn,true));
  assert.deepEqual(await evalua(mensaje(propioLid),socket({[propioLid]:pn}),pn),esperado(propioLid,true));
  assert.deepEqual(await evalua(mensaje(propioLid,{remoteJidAlt:pn}),socket(),propioLid),esperado(propioLid,true));
});
test('OWNER externo: el participante real del grupo se verifica por PN y LID',async()=>{
  assert.deepEqual(await evalua(mensaje(grupo,{participant:pn})),esperado(grupo));
  assert.deepEqual(await evalua(mensaje(grupo,{participant:propioLid,participantAlt:pn})),esperado(grupo,false,propioLid));
  assert.deepEqual(await evalua(mensaje(grupo,{participant:propioLid}),socket({[propioLid]:pn})),esperado(grupo,false,propioLid));
  assert.deepEqual(await evalua(mensaje(grupo,{participant:pn.replace('@',':3@')})),esperado(grupo));
});
test('OWNER vinculado: chat propio, otro contacto y grupo',async()=>{
  assert.deepEqual(await evalua(self(pn)),esperado(pn,true));
  assert.deepEqual(await evalua(self(propioLid),socket(),propioLid),esperado(propioLid,true));
  assert.deepEqual(await evalua(self(otro)),esperado(otro,false,propioLid));
  assert.deepEqual(await evalua(self(otroLid,{remoteJidAlt:otro})),esperado(otroLid,false,propioLid));
  assert.deepEqual(await evalua(self(grupo,{participant:propioLid})),esperado(grupo,false,propioLid));
  assert.deepEqual(await evalua(self(grupo,{participant:pn})),esperado(grupo,false,propioLid));
});
test('un destinatario OWNER no convierte al remitente ajeno en OWNER',async()=>{
  const ajeno=socket({},otro,otroLid);
  for(const msg of [self(pn),self(propioLid,{remoteJidAlt:pn}),self(grupo,{participant:otro}),self(grupo,{participant:pn})])
    assert.equal(await evalua(msg,ajeno),null);
  assert.equal(await evalua(mensaje(otro,{remoteJidAlt:pn})),null);
});
test('se rechazan participantes ajenos, faltantes, citados e identidades contradictorias',async()=>{
  const s=socket({[propioLid]:pn,[otroLid]:otro});
  for(const msg of [
    mensaje(grupo,{participant:otro,participantAlt:pn}),
    mensaje(grupo,{participant:otroLid,participantAlt:pn}),
    mensaje(grupo,{participant:otro,remoteJidAlt:pn}),
    mensaje(grupo,{remoteJidAlt:pn}),
    {...mensaje(grupo,{participant:otro}),message:{extendedTextMessage:{contextInfo:{participant:pn}}}},
    mensaje(propioLid,{remoteJidAlt:otro}),
    self(grupo,{participant:otro}),
    self(grupo,{participant:propioLid,participantAlt:otro}),
    self(pn,{participant:pn})
  ])assert.equal(await evalua(msg,s),null);
  assert.equal(await evalua(mensaje(grupo,{participant:propioLid}),socket()),null);
  assert.equal(await evalua(mensaje(grupo,{participant:pn}),s,otro),null);
  assert.equal(await evalua(self(propioLid),socket({[propioLid]:otro})),null);
});
test('estados, canales, difusión, mensajes internos y otro chat de contexto no conceden permisos',async()=>{
  for(const msg of [self('status@broadcast'),self('123@newsletter'),self('123@broadcast'),{...self(pn),__eveIAInterno:true},mensaje(pn,{id:''}),mensaje(pn,{fromMe:'false'})])
    assert.equal(await evalua(msg),null);
  assert.equal(await identidadOwnerMensaje({numero,sock:socket(),msg:mensaje(grupo,{participant:pn}),jid:pn}),null);
});
