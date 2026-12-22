import {existsSync} from 'node:fs';
import {spawnSync} from 'node:child_process';
import {join,dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
export const RAIZ=fileURLToPath(new URL('../',import.meta.url));
export const entornoPython=(nombre='.venv',{root=RAIZ,platform=process.platform}={})=>join(root,nombre,platform==='win32'?'Scripts':'bin',platform==='win32'?'python.exe':'python');
export function pythonProyecto({root=RAIZ,platform=process.platform,existe=existsSync,perfil='base'}={}){
  const carpetas={base:'.venv',whisper:'.venv-whisper',rembg:'.venv-rembg',demucs:'.venv-demucs'};
  const especial=entornoPython(carpetas[perfil]||'.venv',{root,platform});
  if(existe(especial))return especial;
  const normal=entornoPython('.venv',{root,platform});
  return existe(normal)?normal:platform==='win32'?'py':'python3';
}
export function entornoHerramientas(env=process.env,{root=RAIZ,platform=process.platform,existe=existsSync}={}){
  const out={...env}, pathKey=Object.keys(out).find(k=>k.toLowerCase()==='path')||'PATH', sep=platform==='win32'?';':':';
  const python=entornoPython('.venv',{root,platform}), dirs=[];
  if(existe(python)){dirs.push(dirname(python));out.VIRTUAL_ENV=join(root,'.venv');}
  if(platform==='win32'){
    for(const p of [env.ProgramFiles&&join(env.ProgramFiles,'Tesseract-OCR'),env['ProgramFiles(x86)']&&join(env['ProgramFiles(x86)'],'Tesseract-OCR'),env.LOCALAPPDATA&&join(env.LOCALAPPDATA,'Microsoft','WinGet','Links')])if(p&&existe(p))dirs.push(p);
  }
  let registry='';
  if(platform==='win32'&&process.platform==='win32'){
    const r=spawnSync('powershell.exe',['-NoProfile','-NonInteractive','-Command',"[Environment]::GetEnvironmentVariable('Path','Machine')+';'+[Environment]::GetEnvironmentVariable('Path','User')"],{encoding:'utf8',windowsHide:true,timeout:5000});
    if(r.status===0)registry=r.stdout.trim();
  }
  const actual=(String(out[pathKey]||'')+sep+registry).split(sep).filter(Boolean);
  out[pathKey]=[...new Set([...dirs,...actual])].join(sep);
  const tess=join(root,'.raven-tools','tessdata');
  if(['spa','eng'].every(x=>existe(join(tess,x+'.traineddata'))))out.TESSDATA_PREFIX=tess;
  return out;
}
