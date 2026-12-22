import {spawnSync} from 'node:child_process';
import {createInterface} from 'node:readline/promises';
import {RAIZ,entornoHerramientas} from '../raven-core/herramientas.mjs';
import {detectPlatform} from './plataforma.mjs';
import {perfilAvanzado} from './instalacion-plan.mjs';
import {flujoAutomatico} from './flujo-auto.mjs';
import {elegir} from './preguntas.mjs';

const npm=process.env.npm_execpath, plataforma=detectPlatform();
async function elegirMenu(titulo,opciones){
  const rl=createInterface({input:process.stdin,output:process.stdout});
  rl.on('SIGINT',()=>{rl.close();process.exit(130)});
  try{return await elegir(t=>rl.question(t),titulo,opciones)}
  finally{rl.close();}
}
function ejecutar(script,args){
  const r=spawnSync(process.execPath,[npm,'--silent','run',script,...args],{cwd:RAIZ,env:entornoHerramientas(),stdio:'inherit',windowsHide:true});
  if(r.signal==='SIGINT')return 130;
  if(r.signal==='SIGTERM')return 143;
  return Number.isInteger(r.status)?r.status:1;
}
async function main(){
  if(!process.stdin.isTTY||!npm)throw Error('Abre una terminal interactiva y ejecuta npm run instalar:auto.');
  if(Number(process.versions.node.split('.')[0])<24)throw Error('Se necesita Node.js 24+; usa INSTALAR_AUTOMATICO.cmd o bash instalar-automatico.sh.');
  if(!['windows','linux','termux'].includes(plataforma))throw Error('Plataforma no validada.');
  if(plataforma==='linux'&&process.getuid?.()===0)throw Error('No ejecutes Raven como root.');
  console.log('\n========================================\n RAVEN STELLA MD — INSTALACIÓN AUTOMÁTICA\n '+plataforma.toUpperCase()+'\n========================================\nDetén cualquier Raven de esta carpeta. La configuración y sesión existentes se conservan. No compartas QR ni claves.\n');
  const r=await flujoAutomatico({run:ejecutar,choose:elegirMenu,avanzadas:perfilAvanzado(plataforma,process.arch),log:x=>console.log('\n'+x)});
  if(r.estado==='preparado')console.log('\nConfiguración preparada. Inicia con npm start, INICIAR.cmd o bash iniciar.sh.');
  else if(r.estado==='detenido')console.log('\nFlujo detenido en: '+r.etapa+'. No se eliminaron sesiones ni datos. Puedes volver a iniciar el asistente cuando quieras.');
  else console.log('\nRaven se detuvo.');
  process.exitCode=r.codigo;
}
try{await main()}catch(e){console.error('Instalación automática:',e.message);process.exitCode=1;}
