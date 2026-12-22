import {spawnSync} from 'node:child_process';
import {existsSync} from 'node:fs';
import {cargarConfig,validarConfig} from './config.mjs';
import {pythonProyecto,entornoHerramientas} from '../raven-core/herramientas.mjs';
import {detectPlatform} from './plataforma.mjs';
import {PERFILES,perfilAvanzado} from './instalacion-plan.mjs';

// Never connects to WhatsApp or sends user files; checks with synthetic data.
const env=entornoHerramientas(), platform=detectPlatform(), termux=platform==='termux';
const instalacion=process.argv.includes('--instalacion'), media=process.argv.includes('--multimedia');
const full=instalacion||media;
const proc=(cmd,args,timeout=10000,extra={})=>spawnSync(cmd,args,{env,encoding:'utf8',timeout,windowsHide:true,stdio:'pipe',maxBuffer:4*1024*1024,...extra});
const version=(cmd,args,timeout)=>proc(cmd,args,timeout).status===0;
const moduleOk=async name=>{try{await import(name);return true}catch{return false}};
const py=pythonProyecto();
const sharpOk=await (async()=>{try{
  const sharp=(await import('sharp')).default;
  await sharp({create:{width:2,height:2,channels:3,background:'#000'}}).png().toBuffer();
  return true;
}catch{return false}})();
const playwright=await import('playwright').catch(()=>null);
let chromiumOk=false;
if(!termux&&playwright&&existsSync(playwright.chromium.executablePath())){
  let browser;
  try{
    browser=await playwright.chromium.launch({headless:true,timeout:20000});
    const page=await browser.newPage();await page.setContent('<title>Raven</title>',{timeout:5000});
    chromiumOk=await page.title()==='Raven';
  }catch{}finally{await browser?.close().catch(()=>{});}
}
const ff=proc('ffmpeg',['-hide_banner','-loglevel','error','-f','lavfi','-i','color=c=black:s=32x32:r=2:d=1','-c:v','libx264','-pix_fmt','yuv420p','-f','matroska','pipe:1'],15000,{encoding:null});
const ffmpegOk=ff.status===0&&ff.stdout?.length>0;
const fp=ffmpegOk?proc('ffprobe',['-v','error','-show_entries','stream=codec_name','-of','csv=p=0','-i','pipe:0'],8000,{input:ff.stdout}):null;
const ffprobeOk=fp?.status===0&&String(fp.stdout).trim()==='h264';
const enc=proc('ffmpeg',['-hide_banner','-encoders']),filters=proc('ffmpeg',['-hide_banner','-filters']);
const codecs=['libx264','aac','libmp3lame','libopus','libvpx-vp9','libwebp','pcm_s16le'],filtros=['scale','atempo','subtitles','drawtext'];
const contiene=(salida,nombre)=>String(salida||'').split(/\s+/).includes(nombre);
const faltanCodecs=codecs.filter(x=>!contiene(enc.stdout,x)),faltanFiltros=filtros.filter(x=>!contiene(filters.stdout,x));
const t=proc('tesseract',['--list-langs']), langs=(t.stdout||'').split(/\r?\n/).map(x=>x.trim());
const imagen=Buffer.concat([Buffer.from('P5\n100 40\n255\n'),Buffer.alloc(4000,255)]);
const ocrOk=t.status===0&&['spa','eng'].every(x=>langs.includes(x))&&proc('tesseract',['stdin','stdout','-l','spa+eng','--psm','6'],15000,{input:imagen}).status===0;
const rows=[
  ['Node.js 24+',Number(process.versions.node.split('.')[0])>=24,true,'Instala Node.js 24 LTS.'],
  ['Baileys',await moduleOk('@whiskeysockets/baileys'),!media,'Instala/repara dependencias de Raven.'],
  ['Google GenAI',await moduleOk('@google/genai'),!media,'Instala/repara dependencias de Raven.'],
  ['Boom',await moduleOk('@hapi/boom'),!media,'Instala/repara dependencias de Raven.'],
  ['QR terminal',await moduleOk('qrcode-terminal'),!media,'Instala/repara dependencias de Raven.'],
  ['Sharp (imagen sintética)',sharpOk,instalacion,'Repara Sharp con el instalador de tu plataforma.'],
  ['Playwright (módulo)',Boolean(playwright),instalacion&&!termux,'Instala/repara dependencias de Raven.',termux],
  ['Chromium (arranque y página local)',chromiumOk,instalacion&&!termux,termux?'No validado en Android.':'Ejecuta npm run instalar:navegador.',termux],
  ['Python 3.11+',version(py,['-c','import sys;sys.exit(0 if sys.version_info >= (3,11) else 1)']),full,'Instala Python 3.11+ y crea .venv.'],
  ['yt-dlp',version(py,['-m','yt_dlp','--version']),full,'Ejecuta npm run instalar:multimedia.'],
  ['yt-dlp EJS',version(py,['-c','import yt_dlp_ejs']),full,'Instala yt-dlp[default] en .venv.'],
  ['gallery-dl',version(py,['-m','gallery_dl','--version']),full,'Ejecuta npm run instalar:multimedia.'],
  ['FFmpeg (video sintético H.264)',ffmpegOk,full,'Instala FFmpeg completo con libx264 y comprueba PATH.'],
  ['FFprobe (leer video sintético)',ffprobeOk,full,'Instala FFprobe y comprueba PATH.'],
  ['FFmpeg (codecs y filtros del editor)',enc.status===0&&filters.status===0&&!faltanCodecs.length&&!faltanFiltros.length,full,'Faltan: '+[...faltanCodecs,...faltanFiltros].join(', ')+'. Instala una compilación completa de FFmpeg.'],
  ['Tesseract OCR (imagen sintética es/en)',ocrOk,full,'Ejecuta npm run instalar:multimedia para completar OCR.']
];
for(const [nombre,p] of Object.entries(PERFILES)){
 const supported=perfilAvanzado(platform,process.arch), bin=pythonProyecto({perfil:nombre});
 const labels={whisper:'Faster Whisper (transcripción)',rembg:'Rembg/ONNX (quitar fondo)',demucs:'Demucs (separación de audio)'};
 const ready=supported&&version(bin,['-c','import '+p.imports.join(',')],40000);
 rows.push([labels[nombre],ready,false,supported?'Opcional: npm run instalar:avanzadas -- '+nombre:'No validado en esta plataforma; no se fuerza la instalación.',!supported]);
}
try{const {DatabaseSync}=await import('node:sqlite');const db=new DatabaseSync(':memory:');db.exec('SELECT 1');db.close();rows.push(['SQLite',true,!media,''])}
catch{rows.push(['SQLite',false,!media,'Se necesita Node.js 24+ con SQLite.'])}
if(!full){
 try{const cfg=await cargarConfig();rows.push(['Configuración OWNER',!validarConfig(cfg.env)&&(cfg.existe||!process.stdin.isTTY),true,'Ejecuta npm run setup o revisa .env localmente.'])}
 catch{rows.push(['Configuración OWNER',false,true,'Revisa .env localmente.'])}
}
console.log('\nRAVEN STELLA MD — DIAGNÓSTICO LOCAL\n');
for(const [label,ok,mandatory,help,unsupported] of rows){
 console.log((ok?'OK':unsupported?'NO VALIDADO':mandatory?'FALTA':'OPCIONAL')+'  '+label);
 if(!ok)console.log('    '+help);
}
console.log('\nNo se conecta a WhatsApp, no consulta claves y no instala nada. Las librerías avanzadas no garantizan la descarga ni ejecución del modelo real.');
if(rows.some(([,ok,required])=>required&&!ok)){console.log('Hay requisitos FALTA: corrígelos y repite el diagnóstico.');process.exitCode=1;}
else console.log(full?'Herramientas comprobadas para este perfil.':'Requisitos de conexión detectados; revisa herramientas opcionales.');
