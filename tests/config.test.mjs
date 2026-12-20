import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtemp,readFile,writeFile,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import path from 'node:path';
import {normalizarNumero,validarConfig,prepararConfig,cargarConfig} from '../scripts/config.mjs';
const ejemplo='15550100001';
async function aislado(fn){const dir=await mkdtemp(path.join(tmpdir(),'raven-setup-test-'));try{await fn(path.join(dir,'.env'))}finally{await rm(dir,{recursive:true,force:true})}}
test('normalización y validación del número',()=>{
 assert.equal(normalizarNumero('+1 (555) 010-0001'),ejemplo);
 for(const x of ['abc','123','1234567890123456','+123\n4567890',''])assert.equal(normalizarNumero(x),'');
 assert.equal(validarConfig({OWNER_NUMBER:ejemplo}),'');
 assert.ok(validarConfig({OWNER_NUMBER:ejemplo,RAVEN_GROUP_URL:'http://example.invalid'}));
 assert.ok(validarConfig({OWNER_NUMBER:ejemplo,RAVEN_GRUPO_JID:'abc'}));
 assert.ok(validarConfig({OWNER_NUMBER:ejemplo,LM_STUDIO_URL:'http://test:secret@example.invalid'}));
});
test('primer setup guarda el archivo y nunca sobrescribe',()=>aislado(async archivo=>{
 const r=await prepararConfig({archivo,ambiente:{},interactivo:true,preguntar:async()=>'+1 (555) 010-0001'});
 assert.equal(r.creado,true);assert.equal(r.env.OWNER_NUMBER,ejemplo);
 const antes=await readFile(archivo,'utf8');
 const otra=await prepararConfig({archivo,ambiente:{},interactivo:true,preguntar:()=>{throw Error('No debe preguntar')}});
 assert.equal(otra.creado,false);assert.equal(await readFile(archivo,'utf8'),antes);
}));
test('archivo inválido preservado, setup cancelado no crea archivo, modo no interactivo exige configuración',()=>aislado(async archivo=>{
 await assert.rejects(prepararConfig({archivo,ambiente:{},interactivo:false}));
 await assert.rejects(prepararConfig({archivo,ambiente:{},interactivo:true,preguntar:async()=>''}));
 await assert.rejects(readFile(archivo),{code:'ENOENT'});
 await writeFile(archivo,'OWNER_NUMBER=123\n');
 await assert.rejects(prepararConfig({archivo,ambiente:{},interactivo:true,preguntar:async()=>ejemplo}));
 assert.equal(await readFile(archivo,'utf8'),'OWNER_NUMBER=123\n');
}));
test('VPS por variables de entorno; archivos no inyectan variables ajenas',()=>aislado(async archivo=>{
 const r=await prepararConfig({archivo,ambiente:{OWNER_NUMBER:ejemplo},interactivo:false});
 assert.equal(r.creado,false);assert.equal(r.env.OWNER_NUMBER,ejemplo);
 await writeFile(archivo,'OWNER_NUMBER=15550100002\nNODE_OPTIONS=--bad-option\n');
 const {env}=await cargarConfig({archivo,ambiente:{OWNER_NUMBER:ejemplo}});
 assert.equal(env.OWNER_NUMBER,'15550100002');assert.equal(env.NODE_OPTIONS,undefined);
}));

test('cada instalación interactiva nueva pregunta OWNER aunque Windows tenga otro número',()=>aislado(async archivo=>{
 let preguntas=0;
 const r=await prepararConfig({archivo,ambiente:{OWNER_NUMBER:ejemplo},interactivo:true,preguntar:async()=>{preguntas++;return '15550100002'}});
 assert.equal(preguntas,1);assert.equal(r.creado,true);assert.equal(r.env.OWNER_NUMBER,'15550100002');
 assert.equal(r.fuenteOwner,'archivo .env');assert.match(await readFile(archivo,'utf8'),/OWNER_NUMBER=15550100002/);
 const otra=await prepararConfig({archivo,ambiente:{OWNER_NUMBER:ejemplo},interactivo:true,preguntar:()=>{throw Error('No debe preguntar')}});
 assert.equal(otra.env.OWNER_NUMBER,'15550100002');assert.equal(otra.creado,false);
}));
test('cancelación no reutiliza OWNER heredado ni crea archivo',()=>aislado(async archivo=>{
 await assert.rejects(prepararConfig({archivo,ambiente:{OWNER_NUMBER:ejemplo},interactivo:true,preguntar:async()=>''}),/cancelada/);
 await assert.rejects(readFile(archivo),{code:'ENOENT'});
}));
test('un .env existente sin OWNER válido no hereda permisos silenciosamente',()=>aislado(async archivo=>{
 for(const contenido of ['OWNER_NUMBER=\n','LM_STUDIO_URL=http://127.0.0.1:1234\n','OWNER_NUMBER=123\n']){
   await writeFile(archivo,contenido);
   for(const interactivo of [true,false])await assert.rejects(prepararConfig({archivo,ambiente:{OWNER_NUMBER:ejemplo},interactivo,preguntar:()=>{throw Error('No debe preguntar')}}),/OWNER_NUMBER/);
   assert.equal(await readFile(archivo,'utf8'),contenido);
 }
}));
test('las otras opciones conservan prioridad del entorno sin alterar OWNER local',()=>aislado(async archivo=>{
 await writeFile(archivo,'OWNER_NUMBER=15550100002\nLM_STUDIO_URL=http://localhost:1234\n');
 const {env,fuenteOwner}=await cargarConfig({archivo,ambiente:{OWNER_NUMBER:ejemplo,LM_STUDIO_URL:'http://localhost:4321'}});
 assert.equal(env.OWNER_NUMBER,'15550100002');assert.equal(env.LM_STUDIO_URL,'http://localhost:4321');assert.equal(fuenteOwner,'archivo .env');
}));
