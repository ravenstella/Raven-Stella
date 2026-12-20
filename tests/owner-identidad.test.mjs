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

