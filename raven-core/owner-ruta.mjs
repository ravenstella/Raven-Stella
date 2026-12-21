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
  return id?.privado?id.chat:id?.usuario||'';
}

export function crearRutasOwner(){
  const rutas=new WeakMap();
  return Object.freeze({
    registrar(msg,id){
      if(!id||id.privado||!msg||msg.__eveIAInterno)return null;
      const ruta={origen:id.chat,destino:id.usuario};
      rutas.set(msg,ruta);
      return ruta;
    },
    obtener:msg=>rutas.get(msg),
    origen(msg,jid,usuario=''){
      const ruta=rutas.get(msg);
      if(!ruta)return jid;
      return jid===ruta.destino&&(!usuario||usuario===ruta.destino)?ruta.origen:'';
    }
  });
}
