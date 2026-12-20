import {readFile,writeFile} from 'node:fs/promises';
import {parseEnv} from 'node:util';
import {createInterface} from 'node:readline/promises';

export const CAMPOS=['OWNER_NUMBER','RAVEN_GROUP_URL','RAVEN_GRUPO_JID','LM_STUDIO_URL','GEMINI_API_KEY','GOOGLE_API_KEY','TAVILY_API_KEY'];
export const numeroValido=n=>/^\d{7,15}$/.test(String(n||'').trim());
export function normalizarNumero(n){
  const s=String(n??'').trim();
  if(!/^\+?[\d ()-]+$/.test(s))return '';
  const v=s.replace(/[+ ()-]/g,'');
  return numeroValido(v)?v:'';
}
export function validarConfig(env){
  if(!numeroValido(env.OWNER_NUMBER))return 'OWNER_NUMBER debe tener de 7 a 15 dígitos, incluido el código de país.';
  if(env.RAVEN_GROUP_URL&&!/^https:\/\/chat\.whatsapp\.com\/[A-Za-z0-9_-]+$/.test(env.RAVEN_GROUP_URL))return 'RAVEN_GROUP_URL debe ser un enlace de invitación sin parámetros.';
  if(env.RAVEN_GRUPO_JID&&!/^[\d-]+@g\.us$/.test(env.RAVEN_GRUPO_JID))return 'RAVEN_GRUPO_JID debe ser un identificador de grupo válido.';
  if(env.LM_STUDIO_URL){
    try{const u=new URL(env.LM_STUDIO_URL);if(!['http:','https:'].includes(u.protocol)||u.username||u.password||u.search||u.hash)return 'LM_STUDIO_URL debe ser una URL HTTP/HTTPS sin credenciales ni parámetros.'}
    catch{return 'LM_STUDIO_URL no es una dirección válida.'}
  }
  return '';
}
export function plantilla(numero){
  if(!numeroValido(numero))throw new Error('Número inválido.');
  return '# Configuración privada de Raven Stella. Nunca publiques este archivo.\n'+
    'OWNER_NUMBER='+numero+'\nRAVEN_GROUP_URL=\nRAVEN_GRUPO_JID=\nLM_STUDIO_URL=http://127.0.0.1:1234\nGEMINI_API_KEY=\nGOOGLE_API_KEY=\nTAVILY_API_KEY=\n';
}
export async function cargarConfig({archivo='.env',ambiente=process.env}={}){
  let local;
  try{local=parseEnv(await readFile(archivo,'utf8'))}
  catch(e){if(e.code!=='ENOENT')throw e;local=null}
  const env={...ambiente};
  // OWNER belongs to this installation, not to the machine or another bot.
  // An existing .env must explicitly contain its owner; fail closed if missing.
  // Other settings retain environment precedence for provider/secret configuration.
  if(local!==null)env.OWNER_NUMBER=local.OWNER_NUMBER??'';
  for(const k of CAMPOS)if(k!=='OWNER_NUMBER'&&env[k]===undefined&&local&&Object.hasOwn(local,k))env[k]=local[k];
  return {env,existe:local!==null,fuenteOwner:local!==null?'archivo .env':env.OWNER_NUMBER?'variables de entorno':'sin configurar'};
}
export async function prepararConfig({archivo='.env',ambiente=process.env,interactivo=Boolean(process.stdin.isTTY),preguntar}={}){
  let {env,existe,fuenteOwner}=await cargarConfig({archivo,ambiente});
  if(existe){
    const error=validarConfig(env);
    if(error)throw Error(error+' Edita tu .env existente; Raven no lo sobrescribirá.');
    return {env,creado:false,fuenteOwner};
  }
  // A new interactive installation must ask for its own OWNER, even when
  // Windows or another application has already set OWNER_NUMBER globally.
  if(!interactivo){
    if(!validarConfig(env))return {env,creado:false,fuenteOwner};
    throw Error('Falta configurar Raven. Ejecuta npm run setup en una terminal o define OWNER_NUMBER y los ajustes mediante variables de entorno.');
  }
  let rl;
  try{
    if(!preguntar){rl=createInterface({input:process.stdin,output:process.stdout});preguntar=t=>rl.question(t)}
    console.log('\nRAVEN STELLA MD — CONFIGURACIÓN INICIAL\nPaso 1 de 2: define el administrador de esta instalación. Puede ser tu número personal o el de tu bot. No se necesita contraseña. Después podrás elegir QR o código.\n');
    const respuesta=await preguntar('Tu número OWNER propio, con código de país (Enter para cancelar): ');
    if(!String(respuesta).trim())throw Error('Configuración cancelada; no se creó ningún archivo.');
    const numero=normalizarNumero(respuesta);
    if(!numero)throw Error('Número inválido. Usa formato internacional de 7 a 15 dígitos y vuelve a ejecutar npm run setup.');
    // The number chosen here wins over inherited OWNER_NUMBER.
    const candidato={...parseEnv(plantilla(numero)),...ambiente,OWNER_NUMBER:numero};
    const error=validarConfig(candidato);if(error)throw Error(error);
    await writeFile(archivo,plantilla(numero),{flag:'wx',mode:0o600});
    ({env,fuenteOwner}=await cargarConfig({archivo,ambiente}));
    return {env,creado:true,fuenteOwner};
  }finally{rl?.close()}
}
