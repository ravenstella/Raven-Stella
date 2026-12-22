// Pure installation plan; tests can check commands without changing any host.
export const PERFILES=Object.freeze({
  whisper:{carpeta:'.venv-whisper',paquetes:['faster-whisper'],imports:['faster_whisper'],modelo:"from faster_whisper import WhisperModel; WhisperModel('base',device='cpu',compute_type='int8',cpu_threads=2,num_workers=1)"},
  rembg:{carpeta:'.venv-rembg',paquetes:['rembg[cpu]'],imports:['rembg','onnxruntime','PIL'],modelo:"from rembg import new_session; new_session('u2netp',providers=['CPUExecutionProvider'])"},
  demucs:{carpeta:'.venv-demucs',paquetes:['demucs','soundfile'],imports:['torch','torchaudio','demucs.api','soundfile'],modelo:"from demucs.api import Separator; Separator(model='htdemucs',device='cpu',shifts=0,segment=7,jobs=0)"}
});
export const perfilAvanzado=(plataforma,arquitectura)=>['windows','linux'].includes(plataforma)&&['x64','arm64'].includes(arquitectura);
export function planSistema(plataforma,{python,ffmpeg,ocr,git}){
  if(plataforma==='windows')return [!python&&'Python.Python.3.12',!ffmpeg&&'Gyan.FFmpeg',!ocr&&'UB-Mannheim.TesseractOCR',!git&&'Git.Git'].filter(Boolean).map(id=>({cmd:'winget',args:['install','--id',id,'--exact','--source','winget']}));
  if(plataforma==='linux')return [{cmd:'sudo',args:['apt-get','update']},{cmd:'sudo',args:['apt-get','install','-y','git','python3','python3-venv','ffmpeg','tesseract-ocr','tesseract-ocr-spa','tesseract-ocr-eng']}];
  if(plataforma==='termux')return [{cmd:'pkg',args:['update']},{cmd:'pkg',args:['install','-y','git','nodejs-lts','python','python-pip','ffmpeg','tesseract']}];
  return [];
}
export function planNavegador(plataforma){return plataforma==='windows'?['install','chromium']:plataforma==='linux'?['install','--with-deps','chromium']:null;}
export function planNode(plataforma,versionSharp){
 const plan=[['ci']];
 if(plataforma==='termux')plan.push(['install','--no-save','--package-lock=false','@img/sharp-wasm32@'+versionSharp]);
 return plan;
}
