import test from 'node:test';
import assert from 'node:assert/strict';
import {flujoAutomatico} from '../scripts/flujo-auto.mjs';

function sim({respuestas=[],salidas={},avanzadas=false}={}){
 const llamadas=[],preguntas=[],logs=[];
 const ejecutar=()=>flujoAutomatico({avanzadas,log:x=>logs.push(x),ask:async q=>{preguntas.push(q);assert.ok(respuestas.length,'Pregunta inesperada');return respuestas.shift()},run:async (s,a)=>{llamadas.push([s,a]);return salidas[s]??0}});
 return {ejecutar,llamadas,preguntas,logs};
}
test('flujo Windows/Linux completo instala, configura, ofrece avanzadas y arranca',async()=>{
 const s=sim({respuestas:[true,true,true],avanzadas:true});
 const r=await s.ejecutar();assert.equal(r.estado,'finalizado');
 assert.deepEqual(s.llamadas.map(x=>x[0]),['instalar','setup','ia','instalar:avanzadas','start']);
 assert.deepEqual(s.llamadas[0][1],['--','--flujo-auto']);
});
test('Termux omite herramientas pesadas y puede iniciar sin IA configurada',async()=>{
 const s=sim({respuestas:[false,true],avanzadas:false});assert.equal((await s.ejecutar()).estado,'finalizado');
 assert.deepEqual(s.llamadas.map(x=>x[0]),['instalar','setup','start']);
});
test('cancelar o fallar instalación impide configurar OWNER y conectar WhatsApp',async()=>{
 for(const codigo of [1,2,130]){const s=sim({salidas:{instalar:codigo}});assert.equal((await s.ejecutar()).estado,'detenido');assert.equal(s.llamadas.length,1)}
});
test('OWNER inválido o cancelado impide configurar IA y conectar WhatsApp',async()=>{
 const s=sim({salidas:{setup:1}});assert.equal((await s.ejecutar()).etapa,'OWNER');assert.deepEqual(s.llamadas.map(x=>x[0]),['instalar','setup']);
});
test('si falla IA, no continúa al inicio sin confirmación explícita',async()=>{
 const s=sim({respuestas:[true,false],salidas:{ia:1}});assert.equal((await s.ejecutar()).etapa,'IA');assert.ok(!s.llamadas.some(x=>x[0]==='start'));
 const t=sim({respuestas:[true,true,false],salidas:{ia:1}});assert.equal((await t.ejecutar()).estado,'preparado');
});
test('si falla avanzada, no arranca sin confirmación; se puede dejar preparado',async()=>{
 const s=sim({respuestas:[false,true,false],salidas:{'instalar:avanzadas':1},avanzadas:true});assert.equal((await s.ejecutar()).etapa,'avanzadas');
 const t=sim({respuestas:[false,false,false],avanzadas:true});assert.equal((await t.ejecutar()).estado,'preparado');assert.deepEqual(t.llamadas.map(x=>x[0]),['instalar','setup']);
});
test('una interrupción explícita del usuario detiene también un paso opcional',async()=>{
 const s=sim({respuestas:[true],salidas:{ia:130}});assert.equal((await s.ejecutar()).codigo,130);assert.ok(!s.llamadas.some(x=>x[0]==='start'));
});
