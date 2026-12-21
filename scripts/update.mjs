import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {resolve} from 'node:path';
import {createInterface} from 'node:readline/promises';

const root=fileURLToPath(new URL('../',import.meta.url));
const official=new Set([
  'https://github.com/ravenstella/Raven-Stella.git',
  'https://github.com/ravenstella/Raven-Stella',
  'git@github.com:ravenstella/Raven-Stella.git'
]);
export function verificarArchivosActualizacion(archivos){
  const reservados=/^(?:session|auth|auth_info_baileys|data|logs?|backups|cache|downloads|tmp|temp|node_modules|\.venv[^/]*|venv)(?:\/|$)/i;
  return !archivos.some(p=>reservados.test(p)||(/^\.env(?:\.|$)/i.test(p)&&p!=='.env.example')||/^(?:\.npmrc|cookies\.txt|creds\.json|credentials\.json|secrets\.json)$/i.test(p));
}
export function verificarRepositorio({origen,branch,limpio,raiz}){
  return limpio&&branch==='main'&&official.has(origen)&&resolve(raiz)===resolve(root);
}
function git(args,capture=true){
  const r=spawnSync('git',args,{cwd:root,encoding:'utf8',stdio:capture?'pipe':'inherit',maxBuffer:8*1024*1024});
  if(r.status!==0)throw Error('Git no completó '+args[0]+'. Revisa la instalación o el repositorio.');
  return capture?r.stdout.trim():'';
}
async function main(){
  if(!process.stdin.isTTY)throw Error('La actualización requiere una terminal local interactiva.');
  if(!process.env.npm_execpath)throw Error('Ejecuta npm run update.');
  let info;
  try{info={origen:git(['remote','get-url','--all','origin']),branch:git(['branch','--show-current']),limpio:!git(['status','--porcelain','--untracked-files=all']),raiz:git(['rev-parse','--show-toplevel'])}}
  catch{throw Error('Necesitas una copia clonada por Git. Si usaste ZIP, descarga una nueva carpeta desde GitHub.')}
  if(!verificarRepositorio(info))throw Error('Actualización detenida: se requiere main, origen oficial y archivos de código sin cambios. No se sobrescribirá tu trabajo.');
  const rl=createInterface({input:process.stdin,output:process.stdout});
  let respuesta;
  try{respuesta=(await rl.question('Detén Raven. Conserva un respaldo privado de .env, session y data. ¿Actualizar esta copia? [s/N] ')).trim().toLowerCase()}
  finally{rl.close()}
  if(respuesta!=='s'){console.log('Actualización cancelada.');return}
  git(['fetch','--no-tags','origin','refs/heads/main'],false);
  const destino=git(['rev-parse','FETCH_HEAD']);
  const archivos=git(['ls-tree','-r','--name-only','-z',destino]).split('\0').filter(Boolean);
  if(!verificarArchivosActualizacion(archivos))throw Error('La versión remota contiene rutas reservadas para datos locales. Se canceló.');
  git(['merge-base','--is-ancestor','HEAD',destino]);
  if(git(['status','--porcelain','--untracked-files=all']))throw Error('El código cambió durante la comprobación. Se canceló.');
  git(['merge','--ff-only','--no-overwrite-ignore',destino],false);
  const r=spawnSync(process.execPath,[process.env.npm_execpath,'ci'],{cwd:root,stdio:'inherit'});
  if(r.status!==0)throw Error('Código actualizado, dependencias incompletas. Corrige el error y ejecuta npm ci antes de iniciar.');
  if(process.platform==='android'||(process.env.PREFIX||'').includes('com.termux')||process.env.TERMUX_VERSION){
    const wasm=spawnSync(process.execPath,[process.env.npm_execpath,'install','--no-save','--package-lock=false','@img/sharp-wasm32'],{cwd:root,stdio:'inherit'});
    if(wasm.status!==0)throw Error('No se pudo reinstalar Sharp WASM. Ejecuta bash install.sh --instalar antes de iniciar.');
    const test=spawnSync(process.execPath,['--test','tests/dependencias.test.mjs'],{cwd:root,stdio:'inherit'});
    if(test.status!==0)throw Error('Falló la comprobación de dependencias de Android.');
  }
  console.log('Actualización completada. Ejecuta npm test y npm start.');
}
if(process.argv[1]&&resolve(process.argv[1])===resolve(fileURLToPath(import.meta.url)))main().catch(e=>{console.error(e.message);process.exitCode=1});
