export function detectPlatform({platform=process.platform,env=process.env}={}){
  if(platform==='android'||env.TERMUX_VERSION||(env.PREFIX||'').includes('com.termux'))return 'termux';
  if(platform==='win32')return 'windows';
  if(platform==='linux')return 'linux';
  return 'otro';
}
export function requirementsText(plataforma){
  const comunes='Node.js 24+ con npm. Git para clonar y actualizar. Python 3.11+, FFmpeg/FFprobe y Tesseract para multimedia.';
  if(plataforma==='windows')return comunes+'\nInstala lo que falte en CMD:\nwinget install --id OpenJS.NodeJS.LTS -e\nwinget install --id Git.Git -e\nwinget install --id Python.Python.3.12 -e\nwinget install --id Gyan.FFmpeg -e\nwinget install --id UB-Mannheim.TesseractOCR -e\nCierra y reabre la terminal.';
  if(plataforma==='termux')return comunes+'\nAndroid experimental. Desde Termux:\npkg update\npkg install git nodejs-lts python python-pip ffmpeg tesseract\nnode -v\nTrabaja en HOME. Si Node es anterior a 24 o fallan componentes nativos, detén la instalación.';
  if(plataforma==='linux')return comunes+'\nUbuntu/Debian:\nsudo apt update\nsudo apt install git curl less python3 python3-venv ffmpeg tesseract-ocr tesseract-ocr-spa tesseract-ocr-eng\nInstala Node.js 24 desde https://nodejs.org/en/download. Ejecuta Raven sin privilegios root.';
  return comunes+'\nPlataforma sin validar. Consulta docs/PLATAFORMAS.md.';
}
