import {privadoOwner,comandosDe} from '../raven-comandos/catalogo.mjs';
import {comandosOwner} from '../raven-universo/catalogos.mjs';
import {worldCommand} from '../raven-world/index.mjs';

const globales=new Set([...comandosDe(privadoOwner),...comandosOwner,'.estado']);

export function comandoOwnerGlobal(comando,arg='',grupo=false){
  if(grupo&&comando==='.seguridad'&&/^(on|off)$/i.test(arg.trim()))return false;
  if(comando==='.responder'&&!/^\d{7,15}\s+\S/.test(arg.trim()))return false;
  return globales.has(comando)||/^admin(?:\s|$)/i.test(worldCommand(comando,arg)||'');
}

export function destinoOwner(id){
  return id?.privado?id.chat:id?.destino||id?.usuario||'';
}

// Solo se publica texto de comandos cuyo resultado no contiene datos personales.
export function respuestaOwnerEnOrigen(comando,arg=''){
  const a=arg.trim().toLowerCase();
  if(['.stats','.estadodescargas','.reiniciardescargas','.cache','.limpiarcache'].includes(comando))return !a;
  if(comando==='.limitepriv')return /^(?:estado|on|off|reset(?: confirmar)?|\d{1,4})?$/.test(a);
  if(comando==='.limites')return /^(?:(?:cpu|ram) \d{1,2})?$/.test(a);
  if(comando==='.descargasadmin')return /^(?:estado|cola(?: on| off)?|pausa(?: on| off)?|limites(?: (?:cpu|ram) \d{1,2})?|cache|limpiar)?$/.test(a);
  if(comando==='.universo')return /^(?:on|off|estado)?$/.test(a);
  if(comando==='.evento')return true;
  if(comando==='.modoia')return /^(?:auto|local|gemini)?$/.test(a);
  if(comando==='.iaadmin')return /^modo (?:auto|local|gemini)$/.test(a);
  if(comando==='.botones')return /^(?:estado|on|off|(?:menu|descargas) (?:on|off))?$/.test(a);
  if(comando==='.control')return /^(?:estado|monitor(?: on| off)?|mantenimiento(?: on| off)?|reiniciar)?$/.test(a);
  if(comando==='.interaccion')return /^(?:estado|(?:reaccionar|leer|ia) (?:on|off))?$/.test(a);
  if(['.monitor','.mantenimiento','.leer','.reaccionar','.coladescargas','.pausardescargas','.ia>priv'].includes(comando))
    return /^(?:on|off)?$/.test(a);
  if(comando==='.reiniciar')return !a;
  if(['.editoradmin','.editorpriv','.editorgrup'].includes(comando))
    return /^(?:estado|ayuda|help|on|off|(?:privado|grupos|ia|pesadas) (?:on|off)|(?:mb|gb|minutos|limite|periodo|sesion) (?:\d+(?:\.\d+)?h?|ilimitado))?$/.test(a);
  return false;
}

export function crearRutasOwner(){
  const rutas=new WeakMap();
  return Object.freeze({
    registrar(msg,id,{publica=false,comando=""}={}){
      if(!id||id.privado||!msg||msg.__eveIAInterno)return null;
      const ruta={origen:id.chat,destino:destinoOwner(id),usuario:id.usuario,publica,comando};
      rutas.set(msg,ruta);
      return ruta;
    },
    obtener:msg=>rutas.get(msg),
    finalizar:msg=>rutas.delete(msg),
    respuesta(msg,jid,contenido){
      const ruta=rutas.get(msg);
      return ruta?.publica&&jid===ruta.destino&&contenido&&typeof contenido.text==='string'&&Object.keys(contenido).every(k=>k==='text')&&(!ruta.comando.startsWith('.editor')||!contenido.text.includes('❌'))&&!/(?:[a-z]:[\\/]|(?:\/home\/|\/Users\/|\/tmp\/|\/data\/|\/storage\/|\/sdcard(?:\/|$)|\/mnt\/|\/root\/|\/etc\/|\/var\/)|(?:\d+(?:-\d+)?@(?:s\.whatsapp\.net|lid|g\.us))|(?:\b(?:api[_ -]?key|token|password|secret|authorization)\s*[:=]\s*\S+)|(?:ENOENT|EACCES|EPERM|EEXIST|ENOSPC):)/i.test(contenido.text)?ruta.origen:jid;
    },
    origen(msg,jid,usuario=''){
      const ruta=rutas.get(msg);
      if(!ruta)return jid;
      return jid===ruta.destino&&(!usuario||usuario===ruta.usuario)?ruta.origen:'';
    }
  });
}
