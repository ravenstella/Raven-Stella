import {spawnSync} from 'node:child_process';
import {existsSync} from 'node:fs';
import {cargarConfig,validarConfig} from './config.mjs';

// The diagnostic must not connect to WhatsApp or reveal configuration values.
const version=(cmd,args)=>spawnSync(cmd,args,{encoding:'utf8',timeout:5000,windowsHide:true,stdio:'pipe'}).status===0;
const moduleOk=async name=>{try{await import(name);return true}catch{return false}};
const py=process.platform==='win32'?'py':'python3';
const pyModule=name=>version(py,['-c','import importlib.util,sys; sys.exit(0 if importlib.util.find_spec(sys.argv[1]) else 1)',name]);
const termux=process.platform==='android'||Boolean(process.env.TERMUX_VERSION)||(process.env.PREFIX||'').includes('com.termux');
const sharpOk=await (async()=>{try{
  const sharp=(await import('sharp')).default;
  await sharp({create:{width:1,height:1,channels:3,background:'#000'}}).png().toBuffer();
  return true;
}catch{return false}})();
const playwright=await import('playwright').catch(()=>null);
const chromiumOk=Boolean(playwright&&await (async()=>{try{return existsSync(playwright.chromium.executablePath())}catch{return false}})());
const rows=[
  ['Node.js 24+',Number(process.versions.node.split('.')[0])>=24,true,'Instala Node.js 24 LTS.'],
  ['Baileys',await moduleOk('@whiskeysockets/baileys'),true,'Ejecuta npm ci en la carpeta de Raven.'],
  ['Google GenAI',await moduleOk('@google/genai'),true,'Ejecuta npm ci.'],
  ['Boom',await moduleOk('@hapi/boom'),true,'Ejecuta npm ci.'],
  ['QR terminal',await moduleOk('qrcode-terminal'),true,'Ejecuta npm ci.'],
  ['Sharp (prueba de imagen)',sharpOk,false,termux?'Sharp nativo no está validado en Android. Consulta PLATAFORMAS.md.':'Reinstala con npm ci; comprueba sistema y arquitectura.'],
  ['Playwright (módulo)',Boolean(playwright),false,'Ejecuta npm ci.'],
  ['Chromium (archivo del navegador)',chromiumOk,false,termux?'No soportado por este instalador en Termux.':'npm exec -- playwright install chromium'],
  ['Python 3.11+',version(py,['-c','import sys;sys.exit(0 if sys.version_info >= (3,11) else 1)']),false,'Instala Python 3.11+ (se recomienda 3.12).'],
  ['yt-dlp',version(py,['-m','yt_dlp','--version']),false,'Instala requirements-media.txt en .venv.'],
  ['gallery-dl',version(py,['-m','gallery_dl','--version']),false,'Instala requirements-media.txt en .venv.'],
  ['FFmpeg',version('ffmpeg',['-version']),false,'Instala FFmpeg y asegúrate de que está en PATH.'],
  ['FFprobe',version('ffprobe',['-version']),false,'Instala FFmpeg completo y asegúrate de que está en PATH.'],
  ['Tesseract (OCR)',version('tesseract',['--version']),false,'Consulta instalación de OCR en PLATAFORMAS.md.'],
  ['Faster Whisper (transcripción)',pyModule('faster_whisper'),false,'Instala faster-whisper en .venv si necesitas transcripción.'],
  ['Rembg (eliminar fondo)',pyModule('rembg')&&pyModule('onnxruntime'),false,'Instala rembg[cpu] en .venv si necesitas quitar fondos.'],
  ['Demucs (separación de audio)',pyModule('demucs')&&pyModule('soundfile'),false,'Instala demucs y soundfile en .venv si necesitas separar audio.']
];
try{const {DatabaseSync}=await import('node:sqlite');const db=new DatabaseSync(':memory:');db.exec('SELECT 1');db.close();rows.push(['SQLite',true,true,''])}
catch{rows.push(['SQLite',false,true,'Se necesita una compilación de Node.js 24+ que incluya SQLite.'])}
try{const cfg=await cargarConfig();rows.push(['Configuración OWNER',!validarConfig(cfg.env)&&(cfg.existe||!process.stdin.isTTY),true,'Ejecuta npm run setup o revisa .env localmente.'])}
catch{rows.push(['Configuración OWNER',false,true,'Revisa .env localmente.'])}
console.log('\nRAVEN STELLA MD — DIAGNÓSTICO LOCAL\n');
for(const [label,ok,mandatory,help] of rows){
  console.log((ok?'OK':mandatory?'FALTA':'OPCIONAL')+'  '+label);
  if(!ok)console.log('    '+help);
}
console.log('\nNo se conecta a WhatsApp, no consulta claves y no instala nada.');
console.log('La presencia de Chromium y paquetes Python avanzados no garantiza que funcionen; faltan pruebas de multimedia y conexión.');
if(termux)console.log('Termux: experimental; no se garantiza el arranque.');
if(rows.some(([,ok,required])=>required&&!ok)){console.log('Resuelve los requisitos FALTA antes de iniciar.');process.exitCode=1}
else console.log('Requisitos básicos detectados. Las funciones opcionales requieren sus respectivas herramientas.');
