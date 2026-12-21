import {readFileSync} from 'node:fs';
import {marcoMenu,tituloMenu} from './formato.mjs';

export const REPOSITORIO='https://github.com/ravenstella/Raven-Stella';
export const PORTAL='https://ravenstella.pages.dev';
const version=JSON.parse(readFileSync(new URL('../package.json',import.meta.url),'utf8')).version;
const guia=REPOSITORIO+'/blob/main/docs/PLATAFORMAS.md';
const clon='git clone '+REPOSITORIO+'.git';
const panel='npm run panel';

const respuestas={
  '.github':['GITHUB',[REPOSITORIO,'ZIP: '+REPOSITORIO+'/archive/refs/heads/main.zip']],
  '.instalar':['INSTALACIÓN',['.windows — Windows','.termux — Android (experimental)','.linux — Linux y VPS','Guía: '+REPOSITORIO+'/blob/main/docs/INICIO.md']],
  '.windows':['WINDOWS',['Requiere Node.js 24+ y Git, o el ZIP de .github.','En la terminal:',clon,'cd Raven-Stella',panel,'Elige instalar, configurar OWNER e iniciar.',guia+'#windows']],
  '.termux':['TERMUX',['Experimental: no validado en Android.','pkg update','pkg install git nodejs-lts python ffmpeg','node -v  (24 o superior)',clon,'cd Raven-Stella',panel,'Guía: '+guia+'#termux']],
  '.linux':['LINUX / VPS',['Instala Node.js 24+, npm y Git.',clon,'cd Raven-Stella',panel,'Consulta requisitos y herramientas: '+guia]],
  '.web':['PORTAL',[PORTAL]],
  '.version':['VERSIÓN',['Raven Stella MD '+version,REPOSITORIO]],
  '.novedades':['NOVEDADES',[REPOSITORIO+'/blob/main/CHANGELOG.md']],
  '.soporte':['SOPORTE',[REPOSITORIO+'/issues','Incluye plataforma, versión y error. No publiques QR, sesión, números ni claves.']]
};
export function respuestaProyecto(comando){
  if(!Object.hasOwn(respuestas,comando))return null;
  const [titulo,filas]=respuestas[comando];
  return marcoMenu(tituloMenu(titulo),filas);
}
export const comandosProyecto=Object.freeze(Object.keys(respuestas));
