import test from 'node:test';
import assert from 'node:assert/strict';
import {comandoOwnerGlobal,destinoOwner,crearRutasOwner,respuestaOwnerEnOrigen} from '../raven-core/owner-ruta.mjs';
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
    assert.deepEqual(r.registrar(msg,id),{origen:chat,destino:pn,usuario:pn,publica:false,comando:""});
    assert.equal(r.origen(msg,pn,pn),chat);
    assert.equal(r.origen(msg,otro,pn),'');
    assert.equal(r.origen(msg,pn,otro),'');
    assert.equal(r.origen(msg,chat,pn),'');
    assert.equal(r.obtener(segundo),undefined);
    assert.equal(r.registrar({__eveIAInterno:true},id),null);
  }
  assert.equal(destinoOwner({chat:'123456789@lid',usuario:pn,privado:true}),'123456789@lid');
});


test('respuesta visible a los controles normales; otros comandos, archivos y datos privados nunca se redirigen al grupo',()=>{
  const r=crearRutasOwner(),grupo='123@g.us',lid='123456789@lid',msg={};
  const id={chat:grupo,usuario:pn,privado:false,destino:lid};
  assert.equal(destinoOwner(id),lid);
  for(const [cmd,arg] of [['.stats',''],['.control',''],['.control','reiniciar'],['.limitepriv','100'],['.editoradmin','pesadas on'],['.descargasadmin','cola on'],['.universo','estado'],['.evento','evento de prueba']]){
    assert.equal(respuestaOwnerEnOrigen(cmd,arg),true,cmd);
    r.registrar(msg,id,{publica:true,comando:cmd});
    assert.equal(r.respuesta(msg,lid,{text:'Comando completado.'}),grupo);
    if(cmd==='.stats')assert.equal(r.respuesta(msg,lid,{text:'📊 ESTADÍSTICAS\n❌ Errores: 1'}),grupo);
    if(cmd.startsWith('.editor'))assert.equal(r.respuesta(msg,lid,{text:'❌ Error interno'}),lid);
    assert.equal(r.respuesta(msg,lid,{document:Buffer.alloc(0),caption:'Respaldo'}),lid);
    assert.equal(r.respuesta(msg,lid,{text:'ENOENT: /home/test/private'}),lid);
    assert.equal(r.respuesta(msg,lid,{text:'Cuenta 15550100001@s.whatsapp.net'}),lid);
    assert.equal(r.respuesta(msg,otro,{text:'Mensaje a otra persona'}),otro);
    assert.equal(r.origen(msg,lid,pn),grupo);
    assert.equal(r.origen(msg,lid,otro),'');
  }
  for(const cmd of ['.backup','.usuarios','.sesiones','.seguridad','.exportarstats','.diagnostico','.responder','.regalar','.grupooficial','.pcestado','.modelos','.actualizaciones']){
    assert.equal(respuestaOwnerEnOrigen(cmd,''),false,cmd);
    r.registrar(msg,id,{publica:false});
    assert.equal(r.respuesta(msg,lid,{text:'Resultado privado'}),lid);
  }
  r.registrar(msg,id,{publica:true,comando:'.stats'});
  r.finalizar(msg);
  assert.equal(r.respuesta(msg,lid,{text:'Aviso posterior del sistema'}),lid);
  assert.equal(r.respuesta({},lid,{text:'sin contexto'}),lid);
});
