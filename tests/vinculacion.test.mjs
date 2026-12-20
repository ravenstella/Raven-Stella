import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtemp,writeFile,readFile,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {sesionRegistrada,elegirVinculacion,crearVinculacion,credencialVinculada,vinculoProvisional,limpiarVinculoProvisional} from '../raven-core/vinculacion.mjs';

const elegir=(respuestas,extras={})=>elegirVinculacion({registrada:false,interactivo:true,mostrar:()=>{},preguntar:async()=>respuestas.shift(),...extras});
test('sesión ya registrada no pide método ni número',async()=>{
  assert.deepEqual(await elegir([],{registrada:true,preguntar:()=>assert.fail('No debe preguntar')}),{modo:'sesion'});
});
test('sesión ausente, no registrada, registrada o dañada se distingue sin reescribir',async()=>{
  const dir=await mkdtemp(join(tmpdir(),'raven-auth-test-'));
  try{
    const archivo=join(dir,'creds.json');
    assert.equal(await sesionRegistrada(archivo),false);
    for(const registered of [false,true]){
      await writeFile(archivo,JSON.stringify({registered}));
      assert.equal(await sesionRegistrada(archivo),registered);
    }
    await writeFile(archivo,JSON.stringify({registered:false,me:{id:'identidad-sintetica'},account:{details:{},accountSignature:{},deviceSignature:{}}}));
    assert.equal(await sesionRegistrada(archivo),true);
    await writeFile(archivo,'invalido');
    await assert.rejects(sesionRegistrada(archivo),/No se pudo leer/);
    assert.equal(await readFile(archivo,'utf8'),'invalido');
  }finally{await rm(dir,{recursive:true,force:true})}
});
test('QR por defecto, cancelación y modo sin terminal',async()=>{
  assert.deepEqual(await elegir(['1']),{modo:'qr'});
  assert.deepEqual(await elegir(['']),{modo:'qr'});
  assert.deepEqual(await elegir(['0']),{modo:'cancelar'});
  assert.deepEqual(await elegir([],{interactivo:false}),{modo:'qr'});
});
test('normaliza número y exige autorización explícita; entradas inválidas regresan al menú',async()=>{
  assert.deepEqual(await elegir(['9','2','123','2','+1 (202) 555-0123','s']),{modo:'codigo',numero:'12025550123'});
  assert.deepEqual(await elegir(['2','+1 202 555 0123','n','0']),{modo:'cancelar'});
  assert.deepEqual(await elegir(['2','0012025550123','0']),{modo:'cancelar'});
});
function flujo(modo,solicitar=async()=> 'ABCD1234'){
  const codigos=[],qrs=[],avisos=[],llamadas=[];
  let registrada=false;
  const controlador=crearVinculacion({eleccion:{modo,numero:'12025550123'},mostrar:m=>avisos.push(m),mostrarQR:q=>qrs.push(q),mostrarCodigo:c=>codigos.push(c)});
  const nuevo=()=>controlador.crearSocket({registrada:()=>registrada,solicitar:n=>{llamadas.push(n);return solicitar(n)}});
  return {controlador,nuevo,codigos,qrs,avisos,llamadas,registrar:()=>registrada=true};
}
test('QR normal se actualiza sin pedir código; sesión registrada no muestra nada',async()=>{
  const f=flujo('qr');const ev=f.nuevo();
  await ev({qr:'qr1'});await ev({qr:'qr2'});f.registrar();await ev({qr:'qr3'});
  assert.deepEqual(f.qrs,['qr1','qr2']);assert.deepEqual(f.llamadas,[]);
  const s=flujo('sesion');await s.nuevo()({qr:'qr'});assert.deepEqual(s.qrs,[]);assert.deepEqual(s.llamadas,[]);
});
test('código solo se solicita una vez al recibir QR, incluso con eventos concurrentes o socket nuevo',async()=>{
  const f=flujo('codigo');const ev=f.nuevo();
  await ev({connection:'connecting'});
  assert.equal(f.llamadas.length,0);
  await Promise.all([ev({qr:'x'}),ev({qr:'y'})]);
  await f.nuevo()({qr:'z'});
  assert.deepEqual(f.llamadas,['12025550123']);assert.deepEqual(f.codigos,['ABCD1234']);assert.deepEqual(f.qrs,[]);
});
test('error del proveedor no expone secretos ni vuelve a solicitar automáticamente',async()=>{
  const f=flujo('codigo',async()=>{throw Error('detalle sensible')});const ev=f.nuevo();
  await ev({qr:'x'});await ev({qr:'y'});
  assert.equal(f.llamadas.length,1);assert.equal(f.codigos.length,0);assert.equal(f.avisos.length,1);
  assert.ok(!f.avisos[0].includes('detalle sensible'));
  assert.equal(f.controlador.debeEsperarNuevaEjecucion({registrada:false,reinicioRequerido:false}),true);
  assert.equal(f.controlador.debeEsperarNuevaEjecucion({registrada:true,reinicioRequerido:true}),false);
});
test('no muestra código tardío tras cierre o conexión',async()=>{
  for(const connection of ['close','open']){
    let resolver;
    const f=flujo('codigo',()=>new Promise(r=>resolver=r));const ev=f.nuevo();
    const pendiente=ev({qr:'x'});await ev({connection});resolver('ABCD1234');await pendiente;
    assert.deepEqual(f.codigos,[]);
  }
});

test('identidad provisional del código no es una sesión; la limpieza solo afecta campos temporales',()=>{
  const pendiente={registered:false,me:{id:'identidad-sintetica',name:'~'},pairingCode:'ABCD1234',otraClave:1};
  assert.equal(vinculoProvisional(pendiente),true);assert.equal(credencialVinculada(pendiente),false);
  assert.equal(limpiarVinculoProvisional(pendiente),true);assert.deepEqual(pendiente,{registered:false,otraClave:1});
  const valida={registered:false,me:{id:'identidad-sintetica'},account:{details:{},accountSignature:{},deviceSignature:{}}};
  assert.equal(credencialVinculada(valida),true);assert.equal(limpiarVinculoProvisional(valida),false);
  assert.ok(valida.me);assert.ok(valida.account);
});
