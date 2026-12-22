import {CAMPOS_IA,PROVEEDORES,modeloValido,urlLocal} from '../raven-core/ia-publica.mjs';
import {readFile,writeFile,rename,unlink} from 'node:fs/promises';
import {randomUUID} from 'node:crypto';
import {parseEnv} from 'node:util';
import {createInterface} from 'node:readline/promises';
import {elegir} from './preguntas.mjs';

export const CAMPOS=['OWNER_NUMBER','RAVEN_GROUP_URL','RAVEN_GRUPO_JID','LM_STUDIO_URL','GEMINI_API_KEY','GOOGLE_API_KEY','TAVILY_API_KEY',...CAMPOS_IA.filter(k=>!['LM_STUDIO_URL','GEMINI_API_KEY','GOOGLE_API_KEY'].includes(k))];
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
  if(env.RAVEN_AI_PROVIDER&&!PROVEEDORES.includes(env.RAVEN_AI_PROVIDER))return 'RAVEN_AI_PROVIDER no válido. Ejecuta npm run ia.';
  if(env.RAVEN_AI_MODEL&&!modeloValido(env.RAVEN_AI_MODEL))return 'RAVEN_AI_MODEL no válido.';
  if(env.RAVEN_AI_URL){try{urlLocal(env.RAVEN_AI_URL)}catch{return 'RAVEN_AI_URL no válida.'}}
  return '';
}
export function plantilla(numero){
  if(!numeroValido(numero))throw new Error('Número inválido.');
  return '# Configuración privada de Raven Stella. Nunca publiques este archivo.\n'+
    'OWNER_NUMBER='+numero+'\nRAVEN_GROUP_URL=\nRAVEN_GRUPO_JID=\nRAVEN_AI_PROVIDER=basic\nRAVEN_AI_MODEL=\nRAVEN_AI_URL=\nLM_STUDIO_URL=http://127.0.0.1:1234\nGEMINI_API_KEY=\nGOOGLE_API_KEY=\nTAVILY_API_KEY=\n';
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
  // Explicit local setup wins over inherited provider credentials. Legacy files retain precedence.
  if(local&&Object.hasOwn(local,'RAVEN_AI_PROVIDER'))for(const k of CAMPOS_IA)env[k]=local[k]??'';
  return {env,existe:local!==null,fuenteOwner:local!==null?'archivo .env':env.OWNER_NUMBER?'variables de entorno':'sin configurar'};
}
export async function prepararConfig({archivo='.env',ambiente=process.env,interactivo=Boolean(process.stdin.isTTY),preguntar,guiado=false,mostrar=console.log}={}){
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
    if(!preguntar){rl=createInterface({input:process.stdin,output:process.stdout});if(guiado)rl.on('SIGINT',()=>{rl.close();process.exit(130)});preguntar=t=>rl.question(t)}
    mostrar(guiado?'Tu OWNER es el número que podrá administrar esta copia de Raven. Puede ser distinto del número que vincularás. Incluye el código de país.':'\nRAVEN STELLA MD — CONFIGURACIÓN INICIAL\nDefine el administrador de esta instalación. Puede ser tu número personal o el de tu bot. No se necesita contraseña. Después podrás elegir QR o código.\n');
    let numero;
    for(;;){
      const respuesta=String(await preguntar(guiado?'Tu número OWNER (0 para salir): ':'Tu número OWNER propio, con código de país (Enter para cancelar): ')).trim();
      if((!guiado&&!respuesta)||(guiado&&respuesta==='0'))throw Error('Configuración cancelada; no se creó ningún archivo.');
      numero=normalizarNumero(respuesta);
      if(!numero){
        if(!guiado)throw Error('Número inválido. Usa formato internacional de 7 a 15 dígitos y vuelve a ejecutar npm run setup.');
        mostrar('Número inválido. Escribe de 7 a 15 dígitos con código de país.');continue;
      }
      if(!guiado)break;
      const op=await elegir(preguntar,'Confirmar OWNER terminado en '+numero.slice(-4),[['1','Confirmar'],['2','Corregir número'],['0','Salir']],mostrar);
      if(op==='0')throw Error('Configuración cancelada; no se creó ningún archivo.');
      if(op==='1')break;
    }
    // The number chosen here wins over inherited OWNER_NUMBER.
    const candidato={...parseEnv(plantilla(numero)),...ambiente,OWNER_NUMBER:numero};
    const error=validarConfig(candidato);if(error)throw Error(error);
    await writeFile(archivo,plantilla(numero),{flag:'wx',mode:0o600});
    ({env,fuenteOwner}=await cargarConfig({archivo,ambiente}));
    return {env,creado:true,fuenteOwner};
  }finally{rl?.close()}
}

// Change only the owner from the local terminal, retaining the existing
// session, configuration, comments and all other settings. No secrets printed.
export async function cambiarOwner({archivo='.env',ambiente=process.env,interactivo=Boolean(process.stdin.isTTY),preguntar}={}){
  if(!interactivo)throw Error('Cambia el OWNER desde una terminal interactiva o edita .env localmente.');
  let anterior;
  try{anterior=await readFile(archivo,'utf8')}
  catch(e){if(e.code!=='ENOENT')throw e;return prepararConfig({archivo,ambiente,interactivo,preguntar})}
  const previo=parseEnv(anterior);
  let rl;
  try{
    if(!preguntar){rl=createInterface({input:process.stdin,output:process.stdout});preguntar=t=>rl.question(t)}
    console.log('\nRAVEN STELLA MD — CAMBIAR OWNER\nDetén el bot antes de cambiar el administrador. No se modifica la sesión de WhatsApp.');
    if(numeroValido(previo.OWNER_NUMBER))console.log('OWNER actual: termina en '+previo.OWNER_NUMBER.trim().slice(-4)+'.');
    const respuesta=String(await preguntar('Nuevo número OWNER con código de país (Enter para cancelar): ')).trim();
    if(!respuesta)throw Error('Cambio cancelado. La configuración no se modificó.');
    const numero=normalizarNumero(respuesta);
    if(!numero)throw Error('Número inválido. No se modificó la configuración.');
    const patron=/^[ \t]*(?:export[ \t]+)?OWNER_NUMBER[ \t]*=[^\r\n]*/gm;
    const ocurrencias=[...anterior.matchAll(patron)];
    if(ocurrencias.length>1)throw Error('Hay más de una definición OWNER_NUMBER. Corrígela en .env localmente.');
    const salto=anterior.includes('\r\n')?'\r\n':'\n';
    const nuevo=ocurrencias.length?anterior.replace(patron,'OWNER_NUMBER='+numero):anterior+(anterior&&!anterior.endsWith('\n')?salto:'')+'OWNER_NUMBER='+numero+salto;
    const parsed=parseEnv(nuevo);
    const otros=o=>Object.entries(o).filter(([k])=>k!=='OWNER_NUMBER').sort(([a],[b])=>a.localeCompare(b));
    if(parsed.OWNER_NUMBER!==numero||JSON.stringify(otros(parsed))!==JSON.stringify(otros(previo)))throw Error('No se pudo cambiar OWNER de forma segura. Edita .env localmente.');
    const candidato={...ambiente,OWNER_NUMBER:numero};
    for(const k of CAMPOS)if(k!=='OWNER_NUMBER'&&candidato[k]===undefined&&Object.hasOwn(parsed,k))candidato[k]=parsed[k];
    const error=validarConfig(candidato);if(error)throw Error(error);
    const temporal=archivo+'.owner-'+randomUUID()+'.tmp';
    try{
      await writeFile(temporal,nuevo,{flag:'wx',mode:0o600});
      if(await readFile(archivo,'utf8')!==anterior)throw Error('La configuración cambió durante la edición. Vuelve a intentarlo.');
      await rename(temporal,archivo);
    }finally{await unlink(temporal).catch(e=>{if(e.code!=='ENOENT')throw e})}
    return {...await cargarConfig({archivo,ambiente}),creado:false,cambiado:true};
  }finally{rl?.close()}
}
