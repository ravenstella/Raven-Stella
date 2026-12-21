import test from 'node:test';
import assert from 'node:assert/strict';
import {comandoOwnerGlobal,destinoOwner,crearRutasOwner} from '../raven-core/owner-ruta.mjs';
import {comandosDe,privadoOwner} from '../raven-comandos/catalogo.mjs';
const pn='15550100001@s.whatsapp.net',otro='15550100002@s.whatsapp.net';
test('los comandos globales OWNER se separan de las funciones ordinarias del grupo',()=>{
  for(const cmd of comandosDe(privadoOwner)){
    const arg=cmd==='.responder'?'15550100002 mensaje':'';
    assert.equal(comandoOwnerGlobal(cmd,arg,true),true,cmd);
  }
  for(const [cmd,arg] of [['.kick',''],['.seguridad','on'],['.seguridad','off'],['.seguridadgrupo',''],['.ping',''],['.ia','Hola'],['.raven','Hola'],['.responder','1'],['.menu','']])
    assert.equal(comandoOwnerGlobal(cmd,arg,true),false,cmd);
  assert.ok(comandoOwnerGlobal('.mundo','admin estado',true));
  assert.ok(comandoOwnerGlobal('.economia','',true));
});
test('una respuesta administrativa no utiliza el grupo ni el destinatario ajeno',()=>{
  const r=crearRutasOwner(),msg={},segundo={};
  for(const chat of ['123@g.us',otro]){
    const id={chat,usuario:pn,privado:false};
    assert.equal(destinoOwner(id),pn);
    assert.deepEqual(r.registrar(msg,id),{origen:chat,destino:pn});
    assert.equal(r.origen(msg,pn,pn),chat);
    assert.equal(r.origen(msg,otro,pn),'');
    assert.equal(r.origen(msg,pn,otro),'');
    assert.equal(r.origen(msg,chat,pn),'');
    assert.equal(r.obtener(segundo),undefined);
    assert.equal(r.registrar({__eveIAInterno:true},id),null);
  }
  assert.equal(destinoOwner({chat:'123456789@lid',usuario:pn,privado:true}),'123456789@lid');
});
