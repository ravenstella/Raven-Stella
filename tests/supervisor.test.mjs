import test from 'node:test';
import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {supervisar,CODIGO_REINICIO} from '../raven-core/supervisor.mjs';
const run=async(codes,opts={})=>{
  let n=0;
  const code=await supervisar({iniciar:async()=>{const code=codes[n++];return typeof code==='object'?code:{code,signal:null}},esperar:async()=>{},...opts});
  return {code,n};
};
test('only requested restart starts the next process',async()=>{
  assert.deepEqual(await run([CODIGO_REINICIO,0]),{code:0,n:2});
  assert.deepEqual(await run([0]),{code:0,n:1});
  assert.deepEqual(await run([1]),{code:1,n:1});
  assert.deepEqual(await run([{code:null,signal:'SIGINT'}]),{code:130,n:1});
});
test('stop during restart delay prevents another process; restart flood is bounded',async()=>{
  let parar=false;
  assert.deepEqual(await run([CODIGO_REINICIO],{detenido:()=>parar,esperar:async()=>{parar=true}}),{code:0,n:1});
  assert.deepEqual(await run(Array(4).fill(CODIGO_REINICIO),{ahora:()=>10}),{code:1,n:4});
});
test('real child process is relaunched on restart exit code',async()=>{
  let n=0;
  const code=await supervisar({esperar:async()=>{},iniciar:()=>new Promise((resolve,reject)=>{
    const child=spawn(process.execPath,['-e','process.exit('+(!n++?CODIGO_REINICIO:0)+')'],{stdio:'ignore'});
    child.once('error',reject);child.once('close',(code,signal)=>resolve({code,signal}));
  })});
  assert.equal(code,0);assert.equal(n,2);
});
