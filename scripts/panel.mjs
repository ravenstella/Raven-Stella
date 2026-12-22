import {spawnSync} from 'node:child_process';
import {existsSync} from 'node:fs';
import {join} from 'node:path';
import {entornoHerramientas} from '../raven-core/herramientas.mjs';
import {fileURLToPath} from 'node:url';
import {createInterface} from 'node:readline/promises';
import {detectPlatform,requirementsText} from './plataforma.mjs';

const root=fileURLToPath(new URL('../',import.meta.url));
const plataforma=detectPlatform();
const npm=process.env.npm_execpath;
function ejecutar(args){
  const r=spawnSync(process.execPath,[npm,...args],{cwd:root,env:entornoHerramientas(),stdio:'inherit'});
  if(r.status!==0)console.log('Operación no completada. Revisa el mensaje anterior.');
  return r.status===0;
}
async function preguntar(texto){
  const rl=createInterface({input:process.stdin,output:process.stdout});
  try{return (await rl.question(texto)).trim().toLowerCase()}finally{rl.close()}
}
const menu=()=>console.log(`\n╭─ RAVEN STELLA MD · ${plataforma.toUpperCase()}\n│ [1] Requisitos del sistema\n│ [2] Instalar / reparar todo lo compatible\n│ [3] Configurar o cambiar OWNER\n│ [4] Iniciar Raven\n│ [5] Diagnóstico\n│ [6] Actualizar (Git)\n│ [7] Configurar IA\n│ [8] Instalar / reparar multimedia\n│ [9] Herramientas avanzadas\n│ [10] Instalar / reparar navegador\n│ [11] Instalación automática guiada\n│ [0] Salir\n╰──────────────────────────────────`);
if(!npm||!process.stdin.isTTY){
  console.error('Abre una terminal en Raven y ejecuta npm run panel.');
  process.exitCode=1;
}else if(Number(process.versions.node.split('.')[0])<24){
  console.error(requirementsText(plataforma));
  process.exitCode=1;
}else{
  if(plataforma==='termux')console.log('Termux experimental: algunas dependencias nativas pueden fallar.');
  while(true){
    menu();
    const op=await preguntar('Opción: ');
    if(op==='0')break;
    if(op==='1')console.log(requirementsText(plataforma));
    else if(op==='2'){
      ejecutar(['run','instalar']);
    }else if(op==='3')ejecutar(['run','owner']);
    else if(op==='4'){
      if(!existsSync(join(root,'node_modules','@whiskeysockets','baileys','package.json')))console.log('Primero instala dependencias (opción 2).');
      else ejecutar(['start']);
    }else if(op==='5')ejecutar(['run','doctor']);
    else if(op==='6')ejecutar(['run','update']);
    else if(op==='7')ejecutar(['run','ia']);
    else if(op==='8')ejecutar(['run','instalar:multimedia']);
    else if(op==='9'){const p=await preguntar('whisper, rembg, demucs o todas [0 cancelar]: ');if(['whisper','rembg','demucs','todas'].includes(p))ejecutar(['run','instalar:avanzadas','--',p]);}
    else if(op==='10')ejecutar(['run','instalar:navegador']);
    else if(op==='11')ejecutar(['run','instalar:auto']);
    else console.log('Selecciona una opción del menú.');
  }
}
