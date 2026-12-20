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
 assert.equal(env.OWNER_NUMBER,ejemplo);assert.equal(env.NODE_OPTIONS,undefined);
}));
