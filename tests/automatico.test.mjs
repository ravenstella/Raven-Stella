import test from 'node:test';
import assert from 'node:assert/strict';
import {flujoAutomatico} from '../scripts/flujo-auto.mjs';
import {elegir} from '../scripts/preguntas.mjs';

function sim({respuestas=[],salidas={},avanzadas=false}={}){
 const llamadas=[],preguntas=[],logs=[];
 const ejecutar=()=>flujoAutomatico({avanzadas,log:x=>logs.push(x),choose:async (q,ops)=>{preguntas.push(q);assert.ok(respuestas.length,'Pregunta inesperada');const op=respuestas.shift();assert.ok(ops.some(([n])=>n===op),'Opción no ofrecida');return op},run:async (s,a)=>{llamadas.push([s,a]);const salida=salidas[s];return Array.isArray(salida)?salida.shift():salida??0}});
 return {ejecutar,llamadas,preguntas,logs};
}
test('Windows/Linux: cinco pasos, sin confirmaciones duplicadas',async()=>{
 const s=sim({respuestas:['1','1','1'],avanzadas:true});
 assert.equal((await s.ejecutar()).estado,'finalizado');
 assert.deepEqual(s.llamadas,[['instalar',['--','--flujo-auto','--confirmado']],['setup',['--','--guiado']],['ia',['--','--guiado']],['instalar:avanzadas',['--','todas','--flujo-auto','--confirmado']],['start',[]]]);
 assert.equal(s.logs.filter(x=>x.startsWith('PASO ')).length,5);
});
test('Termux ofrece la IA pero omite las herramientas pesadas',async()=>{
 const s=sim({respuestas:['1','1']});assert.equal((await s.ejecutar()).estado,'finalizado');
 assert.deepEqual(s.llamadas.map(x=>x[0]),['instalar','setup','ia','start']);
});
test('salir antes de instalar no ejecuta ningún comando',async()=>{
 const s=sim({respuestas:['0']});assert.equal((await s.ejecutar()).codigo,2);assert.deepEqual(s.llamadas,[]);
});
test('fallo de instalación impide configurar OWNER y conectar WhatsApp',async()=>{
 for(const codigo of [1,2,130]){const s=sim({respuestas:['1'],salidas:{instalar:codigo}});assert.equal((await s.ejecutar()).estado,'detenido');assert.equal(s.llamadas.length,1)}
});
test('OWNER inválido o cancelado impide configurar IA y conectar WhatsApp',async()=>{
 for(const codigo of [1,2]){const s=sim({respuestas:['1'],salidas:{setup:codigo}});assert.equal((await s.ejecutar()).etapa,'OWNER');assert.deepEqual(s.llamadas.map(x=>x[0]),['instalar','setup']);}
});
test('si falla IA, puede salir o continuar explícitamente con la configuración anterior',async()=>{
 const s=sim({respuestas:['1','0'],salidas:{ia:1}});assert.equal((await s.ejecutar()).etapa,'IA');assert.ok(!s.llamadas.some(x=>x[0]==='start'));
 const t=sim({respuestas:['1','2','0'],salidas:{ia:1}});assert.equal((await t.ejecutar()).estado,'preparado');
});
test('reintentar IA no repite instalación ni OWNER',async()=>{
 const s=sim({respuestas:['1','1','0'],salidas:{ia:[1,0]}});assert.equal((await s.ejecutar()).estado,'preparado');
 assert.deepEqual(s.llamadas.map(x=>x[0]),['instalar','setup','ia','ia']);
});
test('puede elegir cualquier perfil avanzado individual',async()=>{
 for(const [op,perfil] of [['1','todas'],['2','whisper'],['3','rembg'],['4','demucs']]){
  const s=sim({respuestas:['1',op,'0'],avanzadas:true});assert.equal((await s.ejecutar()).estado,'preparado');
  assert.equal(s.llamadas[3][1][1],perfil);
 }
});
test('puede omitir avanzadas y terminar sin iniciar',async()=>{
 const s=sim({respuestas:['1','5','0'],avanzadas:true});assert.equal((await s.ejecutar()).estado,'preparado');assert.deepEqual(s.llamadas.map(x=>x[0]),['instalar','setup','ia']);
});
test('si falla avanzada, exige confirmación explícita y permite reintentar',async()=>{
 const s=sim({respuestas:['1','1','0'],salidas:{'instalar:avanzadas':1},avanzadas:true});assert.equal((await s.ejecutar()).etapa,'avanzadas');
 const t=sim({respuestas:['1','2','2','0'],salidas:{'instalar:avanzadas':1},avanzadas:true});assert.equal((await t.ejecutar()).estado,'preparado');
 const u=sim({respuestas:['1','3','1','0'],salidas:{'instalar:avanzadas':[1,0]},avanzadas:true});assert.equal((await u.ejecutar()).estado,'preparado');
 assert.deepEqual(u.llamadas.map(x=>x[0]),['instalar','setup','ia','instalar:avanzadas','instalar:avanzadas']);
});
test('cancelar o interrumpir un paso opcional detiene todo',async()=>{
 for(const etapa of ['ia','instalar:avanzadas'])for(const codigo of [2,130,143]){
  const s=sim({respuestas:['1','1'],salidas:{[etapa]:codigo},avanzadas:true});assert.equal((await s.ejecutar()).codigo,codigo);assert.ok(!s.llamadas.some(x=>x[0]==='start'));
 }
 const s=sim({respuestas:['1','0'],avanzadas:true});assert.equal((await s.ejecutar()).codigo,2);assert.equal(s.llamadas.length,3);
});
test('las opciones inválidas repiten solo la pregunta, no activan una opción por defecto',async()=>{
 const valores=['','x','9',' 1 '],logs=[];
 assert.equal(await elegir(async()=>valores.shift(),'Título',[['1','Aceptar'],['0','Salir']],x=>logs.push(x)),'1');
 assert.equal(logs.filter(x=>x.startsWith('Opción inválida')).length,3);
});
