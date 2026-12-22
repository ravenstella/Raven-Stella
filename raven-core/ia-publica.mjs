// Provider selection is per installation; legacy settings remain supported.
export const PROVEEDORES=['basic','gemini','lmstudio','ollama','auto'];
export const CAMPOS_IA=['RAVEN_AI_PROVIDER','RAVEN_AI_MODEL','RAVEN_AI_URL','GEMINI_API_KEY','GOOGLE_API_KEY','LM_STUDIO_URL'];
export const modeloValido=s=>/^[\w./:+-]{1,160}$/u.test(String(s||''));
export function urlLocal(raw){
  const u=new URL(raw);
  if(!['http:','https:'].includes(u.protocol)||u.username||u.password||u.search||u.hash||!['','/','/v1','/v1/'].includes(u.pathname))throw Error('Usa la URL base HTTP/HTTPS, sin credenciales ni parámetros.');
  return u.origin;
}
export function opcionesIA(env={}){
  const p=env.RAVEN_AI_PROVIDER||'auto';
  const provider=PROVEEDORES.includes(p)?p:'basic';
  const local=provider==='lmstudio'||provider==='ollama'||provider==='auto';
  const nube=provider==='gemini'||provider==='auto';
  const model=env.RAVEN_AI_MODEL||'';
  const url=local?(env.RAVEN_AI_URL||(provider==='ollama'?'http://127.0.0.1:11434':env.LM_STUDIO_URL||'http://127.0.0.1:1234')).replace(/\/v1\/?$|\/$/,''):'';
  return {provider,local,nube,model,url,mode:provider==='auto'?'auto':local?'local':provider==='gemini'?'gemini':'basic',key:nube?(env.GEMINI_API_KEY||env.GOOGLE_API_KEY||''):''};
}
const normal=s=>String(s||'').normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().trim().replace(/^[¿¡]+|[!?.,]+$/g,'').trim();
const comandos=new Map([
 ['menu','.menu'],['muestra el menu','.menu'],['muestrame el menu','.menu'],['quiero ver el menu','.menu'],
 ['ayuda','.ayuda'],['muestra la ayuda','.ayuda'],['estado del bot','.estado'],['muestra el estado del bot','.estado'],
 ['haz un sticker','.s'],['crea un sticker','.s'],['convierte esto en sticker','.s']
]);
export function textoBasico(raw,fallo=false){
  const n=normal(raw);
  if(/^(hola(?: raven)?|buenas|buenos dias|buenas tardes|buenas noches|hey|saludos)$/.test(n))return '¡Hola! Soy Raven Stella. '+(fallo?'La IA configurada no respondió; por ahora estoy en modo básico.':'Estoy en modo básico, sin modelo de IA.')+' Escribe .menu para ver mis herramientas.';
  if(/^(gracias|muchas gracias)$/.test(n))return '¡De nada!';
  return (fallo?'La IA configurada no respondió correctamente.':'Raven está en modo básico, sin un modelo de IA.')+' Los comandos siguen disponibles (.menu). Para conversación libre y edición por lenguaje natural, el OWNER puede configurar su IA con npm run ia en la terminal.';
}
// Only exact, low-risk commands. The existing central validator still enforces permissions.
export function respuestaBasica(raw,validar,fallo=false){
  const comando=comandos.get(normal(raw));
  if(comando){const r=JSON.stringify({tipo:'herramienta',comando,siguiente:null});if(validar(r))return r;}
  const r=JSON.stringify({tipo:'dialogo',accion:'responder',texto:textoBasico(raw,fallo)});
  return validar(r)?r:'';
}
