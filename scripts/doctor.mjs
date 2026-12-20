import {spawnSync} from 'node:child_process';
import {createRequire} from 'node:module';
import {cargarConfig,validarConfig} from './config.mjs';
const require=createRequire(import.meta.url);
const version=(cmd,args)=>spawnSync(cmd,args,{encoding:'utf8',timeout:5000,windowsHide:true,stdio:'pipe'}).status===0;
const moduleOk=name=>{try{require.resolve(name);return true}catch{return false}};
const py=process.platform==='win32'?'py':'python3';
const rows=[
  ['Node.js 24+',Number(process.versions.node.split('.')[0])>=24,true],
  ['Baileys',moduleOk('@whiskeysockets/baileys'),true],
  ['Google GenAI',moduleOk('@google/genai'),true],
  ['Boom',moduleOk('@hapi/boom'),true],
  ['QR terminal',moduleOk('qrcode-terminal'),true],
  ['Sharp (stickers)',moduleOk('sharp'),false],
  ['Playwright (funciones de navegador)',moduleOk('playwright'),false],
  ['Python',version(py,['--version']),false],
  ['yt-dlp',version(py,['-m','yt_dlp','--version']),false],
  ['gallery-dl',version(py,['-m','gallery_dl','--version']),false],
  ['FFmpeg',version('ffmpeg',['-version']),false],
  ['FFprobe',version('ffprobe',['-version']),false]
];
try{rows.push(['SQLite',Boolean((await import('node:sqlite')).DatabaseSync),true])}catch{rows.push(['SQLite',false,true])}
try{rows.push(['Configuración OWNER',!validarConfig((await cargarConfig()).env),true])}catch{rows.push(['Configuración OWNER',false,true])}
console.log('\nRAVEN STELLA MD — DIAGNÓSTICO LOCAL\n');
for(const [label,ok,mandatory] of rows)console.log((ok?'OK':mandatory?'FALTA':'OPCIONAL')+'  '+label);
console.log('\nNo se conecta a WhatsApp, no consulta claves y no instala componentes.');
if(rows.some(([,ok,required])=>required&&!ok)){console.log('Completa npm ci y npm run setup antes de iniciar.');process.exitCode=1}
else console.log('Requisitos básicos detectados. Las funciones opcionales requieren sus respectivas herramientas.');
