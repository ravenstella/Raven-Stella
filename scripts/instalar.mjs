import {spawnSync} from 'node:child_process';
import {existsSync,readFileSync} from 'node:fs';
import {mkdir,writeFile,rename,unlink} from 'node:fs/promises';
import {join} from 'node:path';
import {createInterface} from 'node:readline/promises';
import {randomUUID} from 'node:crypto';
import {elegir} from './preguntas.mjs';
import {detectPlatform} from './plataforma.mjs';
import {PERFILES,perfilAvanzado,planSistema,planNavegador,planNode} from './instalacion-plan.mjs';
import {RAIZ,entornoPython,entornoHerramientas} from '../raven-core/herramientas.mjs';

const platform=detectPlatform(), root=RAIZ, npm=process.env.npm_execpath;
let env=entornoHerramientas();
const checkPy=['-c','import sys;sys.exit(0 if sys.version_info >= (3,11) else 1)'];
const checkML=['-c','import sys;sys.exit(0 if (3,11) <= sys.version_info[:2] <= (3,12) else 1)'];
const flags={cwd:root,windowsHide:true};
function probe(cmd,args=[],timeout=12000){return spawnSync(cmd,args,{...flags,env,encoding:'utf8',stdio:'pipe',timeout,maxBuffer:1024*1024});}
function ok(cmd,args,timeout){return probe(cmd,args,timeout).status===0}
function run(cmd,args,label){
  console.log('\n→ '+label);
  const r=spawnSync(cmd,args,{...flags,env,stdio:'inherit'});
  if(r.signal==='SIGINT')process.exit(130);
  if(r.signal==='SIGTERM')process.exit(143);
  if(r.status!==0)throw Error(label+' no completado. Revisa el mensaje del instalador.');
}
const npmRun=(args,label)=>run(process.execPath,[npm,...args],label);
function refresh(){env=entornoHerramientas(env);}
function pythonSistema(ml=false){
  const candidatos=platform==='windows'?[['py',['-3.12']],['py',['-3.11']],['py',[]],['python',[]]]:[['python3.12',[]],['python3.11',[]],['python3',[]]];
  return candidatos.find(([cmd,args])=>ok(cmd,[...args,...(ml?checkML:checkPy)]));
}
function asegurarVenv(carpeta,ml=false){
  const dest=join(root,carpeta), python=entornoPython(carpeta);
  if(!existsSync(python)){
    if(existsSync(dest))throw Error(carpeta+' existe pero no tiene Python utilizable. Renómbrala como respaldo y reintenta; no se borrará automáticamente.');
    const base=pythonSistema(ml);
    if(!base)throw Error(ml?'Instala Python 3.11 o 3.12 para las herramientas avanzadas.':'Instala Python 3.11 o superior y su módulo venv.');
    run(base[0],[...base[1],'-m','venv',dest],'Crear '+carpeta);
  }
  if(!ok(python,ml?checkML:checkPy)||!ok(python,['-m','pip','--version']))throw Error(carpeta+' no tiene Python/pip compatibles. Conserva una copia y revisa el entorno.');
  return python;
}
function detect(){
 return {python:!!pythonSistema(),ffmpeg:ok('ffmpeg',['-version'])&&ok('ffprobe',['-version']),ocr:ok('tesseract',['--version']),git:ok('git',['--version'])};
}
function sistema(){
  refresh();const d=detect();
  if(platform==='windows'){
    const plan=planSistema(platform,d);
    if(plan.length&&!ok('winget',['--version'])){
      if(d.python&&d.ffmpeg&&d.ocr){console.log('Git no detectado: opcional con ZIP.');}
      else throw Error('WinGet no disponible. Usa los enlaces oficiales en docs/PLATAFORMAS.md.');
    }
    if(ok('winget',['--version']))for(const {cmd,args} of plan)run(cmd,args,'Instalar '+args[2]);
  }else if(platform==='termux'){
    // pkg install is idempotent; no global upgrade or system pip changes.
    if(Object.values(d).some(x=>!x)||!ok('python3',['-m','pip','--version']))for(const {cmd,args} of planSistema(platform,d))run(cmd,args,'Requisitos de Termux');
  }else if(platform==='linux'){
    if(!ok('apt-get',['--version'])){
      if(Object.values(d).some(x=>!x))throw Error('En esta distribución instala git, Python 3.11+ con venv, FFmpeg y Tesseract manualmente. Solo apt (Debian/Ubuntu) se automatiza.');
    }else if(Object.values(d).some(x=>!x)||!ok('python3',['-c','import ensurepip']))for(const {cmd,args} of planSistema(platform,d))run(cmd,args,'Requisitos de Debian/Ubuntu');
  }
  refresh();
  const despues=detect();
  if(!despues.python||!despues.ffmpeg||!despues.ocr)throw Error('Python, FFmpeg/FFprobe o Tesseract no se detectan todavía. Cierra y reabre la terminal, vuelve a ejecutar el instalador.');
}
async function idiomasOCR(){
 const idiomas=()=>String(probe('tesseract',['--list-langs']).stdout||'').split(/\r?\n/).map(x=>x.trim());
 if(['eng','spa'].every(x=>idiomas().includes(x)))return;
 const dest=join(root,'.raven-tools','tessdata');await mkdir(dest,{recursive:true});
 for(const lang of ['eng','spa']){
  const final=join(dest,lang+'.traineddata');if(existsSync(final))continue;
  // Fixed official Tesseract tag. Data only; never execute downloaded scripts.
  console.log('→ Descargar datos OCR '+lang+' (tessdata_fast 4.1.0)');
  const r=await fetch('https://raw.githubusercontent.com/tesseract-ocr/tessdata_fast/4.1.0/'+lang+'.traineddata',{redirect:'error',signal:AbortSignal.timeout(60000)});
  if(!r.ok||!r.body)throw Error('No se pudo descargar el idioma OCR '+lang);
  let chunks=[],total=0;
  for await(const chunk of r.body){total+=chunk.length;if(total>16*1024*1024)throw Error('Datos OCR inesperadamente grandes.');chunks.push(Buffer.from(chunk));}
  if(total<100000)throw Error('Datos OCR incompletos.');
  const tmp=final+'.'+randomUUID()+'.tmp';
  try{await writeFile(tmp,Buffer.concat(chunks),{flag:'wx',mode:0o600});await rename(tmp,final);}
  finally{await unlink(tmp).catch(()=>{});}
 }
 refresh();
 if(!['eng','spa'].every(x=>idiomas().includes(x)))throw Error('Tesseract no reconoció los idiomas. Revisa el directorio .raven-tools/tessdata.');
}
function multimedia(){
  const py=asegurarVenv('.venv');
  run(py,['-m','pip','install','-r',join(root,platform==='termux'?'requirements-termux.txt':'requirements-media.txt')],'Instalar yt-dlp, EJS y gallery-dl');
  refresh();
  if(!ok(py,['-m','yt_dlp','--version'])||!ok(py,['-m','gallery_dl','--version'])||!ok(py,['-c','import yt_dlp_ejs']))throw Error('No se verificaron los descargadores o EJS.');
}
function dependenciasNode(){
 const sharp=JSON.parse(readFileSync(join(root,'package-lock.json'),'utf8')).packages['node_modules/sharp'].version;
 for(const args of planNode(platform,sharp))npmRun(args,args[0]==='ci'?'Dependencias JavaScript del lockfile':'Sharp WASM para Android');
 run(process.execPath,['--test','tests/dependencias.test.mjs'],'Prueba de Baileys, Sharp y SQLite sin WhatsApp');
}
function navegador(){
 const args=planNavegador(platform);
 if(!args){console.log('NO COMPATIBLE con este instalador: Chromium/Playwright en Termux.');return false;}
 if(!existsSync(join(root,'node_modules','playwright','cli.js')))throw Error('Instala las dependencias JavaScript primero.');
 run(process.execPath,[join(root,'node_modules','playwright','cli.js'),...args],'Descargar Chromium'+(platform==='linux'?' y bibliotecas del sistema':''));
 return true;
}
function avanzado(nombre){
 const p=PERFILES[nombre];if(!p)throw Error('Herramienta avanzada desconocida.');
 const py=asegurarVenv(p.carpeta,true);
 if(nombre==='demucs')run(py,['-m','pip','install','--index-url','https://download.pytorch.org/whl/cpu','torch','torchaudio'],'Instalar PyTorch CPU y TorchAudio compatibles');
 run(py,['-m','pip','install',...p.paquetes],'Instalar '+nombre);
 run(py,['-c','import '+p.imports.join(',')],'Comprobar importaciones de '+nombre);
 console.log(nombre+': librerías verificadas; descarga y ejecución del modelo pendientes del primer uso.');
}
async function confirmar(mensaje){
 if(!process.stdin.isTTY)throw Error('Ejecuta este instalador en una terminal interactiva.');
 const rl=createInterface({input:process.stdin,output:process.stdout});
 try{return (await rl.question(mensaje+' [s/N]: ')).trim().toLowerCase()==='s'}finally{rl.close()}
}
async function main(){
 const accion=process.argv[2]||'completo', perfil=process.argv[3]||'todas';
 const estricto=process.argv.includes('--flujo-auto');
 const confirmado=estricto&&process.argv.includes('--confirmado');
 if(!npm)throw Error('Ejecuta npm run instalar o abre el instalador de tu sistema.');
 if(Number(process.versions.node.split('.')[0])<24)throw Error('Se necesita Node.js 24+.');
 if(!['windows','linux','termux'].includes(platform))throw Error('Plataforma sin soporte en este instalador.');
 if(platform==='linux'&&process.getuid?.()===0)throw Error('Ejecuta Raven como usuario normal; solo las herramientas del sistema usan sudo.');
 if(!['completo','multimedia','navegador','avanzadas'].includes(accion))throw Error('Acción no válida.');
 if(accion==='avanzadas'){
   if(!perfilAvanzado(platform,process.arch)){console.log('Herramientas Python pesadas no validadas en esta plataforma. No se fuerzan binarios incompatibles.');process.exitCode=2;return;}
   if(perfil!=='todas'&&!Object.hasOwn(PERFILES,perfil))throw Error('Elige whisper, rembg, demucs o todas.');
   if(!confirmado&&!await confirmar('Detén Raven. Los paquetes y modelos pueden consumir varios GB; elige continuar')){console.log('Cancelado.');if(estricto)process.exitCode=2;return;}
   const fallos=[],listos=[];
   for(const nombre of perfil==='todas'?Object.keys(PERFILES):[perfil])try{avanzado(nombre);listos.push(nombre)}catch(e){console.error(e.message);fallos.push(nombre)}
   let preparar=false;
   if(listos.length&&estricto){
     const rl=createInterface({input:process.stdin,output:process.stdout});
     rl.on('SIGINT',()=>{rl.close();process.exit(130)});
     try{const op=await elegir(t=>rl.question(t),'Modelos oficiales: pueden tardar y ocupar más espacio.',[['1','Descargar y comprobar ahora'],['2','Descargar al primer uso'],['0','Salir']]);if(op==='0'){process.exitCode=2;return;}preparar=op==='1';}finally{rl.close();}
   }else if(listos.length)preparar=await confirmar('¿Descargar y cargar ahora los modelos oficiales (puede tardar y consumir más espacio)?');
   if(preparar){
     for(const nombre of listos)try{const p=PERFILES[nombre];run(entornoPython(p.carpeta),['-c',p.modelo],'Preparar y cargar modelo '+nombre);console.log(nombre+': modelo cargado en CPU.')}catch(e){console.error(e.message);fallos.push(nombre+' (modelo)');}
   }else if(listos.length)console.log('Modelos pendientes del primer uso; librerías instaladas.');
   if(fallos.length){console.log('Pendiente: '+fallos.join(', '));process.exitCode=1;}
   return;
 }
 if(!confirmado&&!await confirmar('Detén Raven. Se instalarán '+(accion==='completo'?'dependencias npm, herramientas de sistema faltantes, multimedia, OCR y navegador compatible':accion==='multimedia'?'herramientas multimedia y OCR':'Chromium y bibliotecas necesarias')+' desde fuentes oficiales; puede solicitar permisos')){console.log('Cancelado.');if(estricto)process.exitCode=2;return;}
 if(accion==='navegador'){if(!navegador())process.exitCode=2;return;}
 sistema();
 if(accion==='completo')dependenciasNode();
 multimedia();
 await idiomasOCR();
 if(accion==='completo'){
   if(platform!=='termux')navegador();else console.log('Chromium y modelos pesados: no validados en Termux; no se instalarán.');
   run(process.execPath,['scripts/doctor.mjs','--instalacion'],'Diagnóstico de herramientas compatibles');
 }else run(process.execPath,['scripts/doctor.mjs','--multimedia'],'Diagnóstico multimedia');
 console.log('\nInstalación verificada. Configura OWNER e IA; las funciones pesadas se instalan con npm run instalar:avanzadas.');
}
try{await main()}catch(e){console.error('\nINSTALACIÓN INCOMPLETA: '+e.message+'\nNo se borró la sesión ni la configuración. Corrige el error y repite la opción.');process.exitCode=1;}
