import test from 'node:test';
import assert from 'node:assert/strict';
import {identidadOwner} from '../raven-core/owner-identidad.mjs';

const numero = '15550100001';
const pn = numero+'@s.whatsapp.net';
const otro = '15550100002@s.whatsapp.net';
const ctx = {numero, chat:pn, usuario:pn};
const id = identidadOwner(ctx);
const lid = identidadOwner({...ctx,chat:'123456789@lid'});

test('solo se acepta identidad de OWNER y chat privado',()=>{
  assert.deepEqual(id,{chat:pn,usuario:pn});
  assert.ok(lid);
  for (const cambios of [
    {usuario:otro},{chat:otro},{grupo:true},{chat:'123@g.us'},
    {chat:'status@broadcast'},{chat:'123@newsletter'},{numero:''},
    {numero:'1234'},{usuario:'15550100001@lid'},
    {fromMe:true,propio:otro},{fromMe:true,propio:''}
  ]) assert.equal(identidadOwner({...ctx,...cambios}),null);
  assert.ok(identidadOwner({...ctx,fromMe:true,propio:pn}));
});


import {identidadOwnerMensaje} from '../raven-core/owner-identidad.mjs';
const propioLid='123456789@lid';
const otroLid='15550100002@lid';
const socket=(mapping={})=>({user:{id:numero+':5@s.whatsapp.net',lid:propioLid},signalRepository:{lidMapping:{getPNForLID:async lid=>mapping[lid]}}});
const self=(chat=propioLid,alt,extra={})=>({key:{remoteJid:chat,remoteJidAlt:alt,fromMe:true,id:'prueba',...extra}});
const evalua=(msg,sock=socket(),usuarioJid='')=>identidadOwnerMensaje({numero,sock,msg,jid:msg.key.remoteJid,usuarioJid});
test('OWNER igual a cuenta vinculada: chat consigo mismo por PN y por LID autenticado sin mapeo',async()=>{
  assert.deepEqual(await evalua(self(pn)),{chat:pn,usuario:pn});
  assert.deepEqual(await evalua(self(),socket(),propioLid),{chat:propioLid,usuario:pn});
  assert.ok(await evalua(self(propioLid,pn)));
});
test('fromMe dirigido a un contacto ajeno no hereda el OWNER del remitente alterno',async()=>{
  assert.equal(await evalua(self(otro,pn)),null);
  assert.equal(await evalua(self(otroLid,pn)),null);
  assert.equal(await evalua(self(otroLid,pn),socket({[otroLid]:otro})),null);
  assert.equal(await evalua(self(propioLid,pn),socket({[propioLid]:otro})),null);
  assert.equal(await evalua(self(propioLid,pn),{user:{id:otro,lid:propioLid}}),null);
});
test('OWNER externo se admite por PN o LID resuelto, sin confiar en grupos ni identidades contradictorias',async()=>{
 const entrada=(chat,alt)=>({key:{remoteJid:chat,remoteJidAlt:alt,id:'prueba',fromMe:false}});
 const s=socket({[propioLid]:pn});
 assert.ok(await evalua(entrada(pn)));
 assert.ok(await evalua(entrada(propioLid),s,pn));
 assert.equal(await evalua(entrada(propioLid,otro),s),null);
 assert.equal(await evalua(entrada(otro)),null);
 assert.equal(await evalua(self('123@g.us',pn)),null);
 assert.equal(await evalua(self(propioLid,pn,{participant:pn})),null);
 assert.equal(await evalua({...self(),__eveIAInterno:true}),null);
});
