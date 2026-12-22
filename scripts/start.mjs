import {entornoHerramientas} from '../raven-core/herramientas.mjs';
// Preflight and supervisor. Running this file connects to WhatsApp after validation.
import {spawn} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {supervisar} from '../raven-core/supervisor.mjs';
import {prepararConfig} from './config.mjs';
let configuracion;
try{configuracion=await prepararConfig()}
catch(e){console.error('Configuración:',e.message);process.exit(1)}
if(configuracion.creado)console.log('Configuración guardada en .env. No compartas este archivo ni el QR.');
console.log('OWNER de esta instalación: termina en '+configuracion.env.OWNER_NUMBER.trim().slice(-4)+' ('+configuracion.fuenteOwner+').');
if(process.stdin.isTTY)console.log('Para cambiar OWNER, detén Raven y ejecuta npm run owner. No borres la sesión.');
console.log('IA: '+(configuracion.env.RAVEN_AI_PROVIDER||'auto (configuración anterior)')+' · Configurar: npm run ia');
let hijo=null, parar=false;
let codigoParada=0;
function detener(signal){
  parar=true;
  codigoParada=signal==='SIGINT'?130:143;
  if(hijo&&!hijo.killed)hijo.kill(signal);
}
const sigint=()=>detener('SIGINT'), sigterm=()=>detener('SIGTERM');
process.on('SIGINT',sigint);
process.on('SIGTERM',sigterm);
try{
  const codigo=await supervisar({
    detenido:()=>parar,
    avisar:mensaje=>console.log('[SUPERVISOR] '+mensaje),
    iniciar:()=>new Promise((resolve,reject)=>{
      hijo=spawn(process.execPath,[fileURLToPath(new URL('../index.js',import.meta.url))],{
        cwd:process.cwd(),env:entornoHerramientas({...configuracion.env,RAVEN_SUPERVISOR:'1'}),stdio:'inherit'
      });
      hijo.once('error',reject);
      hijo.once('close',(code,signal)=>{hijo=null;resolve({code,signal})});
    })
  });
  process.exitCode=codigoParada||codigo;
}catch(e){
  console.error('No se pudo iniciar Raven:',e.code||e.name);
  process.exitCode=1;
}finally{
  process.off('SIGINT',sigint);
  process.off('SIGTERM',sigterm);
}
