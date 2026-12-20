import {casino} from './casino.mjs';
import {perfil} from './perfil.mjs';
import {economia} from './economia.mjs';
import {pokemon} from './pokemon.mjs';
import {piratas} from './piratas.mjs';
import {comercio} from './comercio.mjs';
import {aventuras} from './aventuras.mjs';
import {clanes} from './clanes.mjs';
import path from 'node:path';import {almacenamiento} from './almacenamiento.mjs';import {tienda,comandosJuego,comandosOwner,menuJuego,menuCasino} from './catalogos.mjs';
export {comandosJuego,comandosOwner};
import {rnd,pick,fmt,norm,ok,jugador,nivel,item,suma,num,falla,requireOk,energia,fecha,buscaP,encuentro,capturaProb,nombreSeguro} from './utilidades.mjs';
export function crearUniverso(archivo=path.join(process.cwd(),'data','universo','estado.json')){const guardar=almacenamiento(archivo);return async ({comando,arg='',id,nombre,target='',targetAliases=[],owner=false,grupo=false,messageId='',avatar=null})=>{
 if(!comandosJuego.includes(comando)&&!comandosOwner.includes(comando))return null;
 if(comandosOwner.includes(comando)&&!owner)return ok('⛔ Solo el OWNER autorizado.');
 try{return await guardar(d=>{const c=comando.slice(1), a=arg.trim(), w=a.split(/\s+/), k=norm(w[0]), p=d.jugadores[id];
 const repetido=messageId&&d.ids.includes(messageId);if(repetido)return ok('Solicitud ya procesada.');if(messageId){d.ids.push(messageId);d.ids=d.ids.slice(-5000)}
 if(c==='universo'){if(['on','off'].includes(k))d.activo=k==='on';return ok(`🎮 UNIVERSO RAVEN: ${d.activo?'ON':'OFF'}\nJugadores: ${Object.keys(d.jugadores).length}`)}
 if(c==='evento'){requireOk(a,'Uso: .evento texto');d.eventos.push({texto:a.slice(0,300),fecha:Date.now()});d.eventos=d.eventos.slice(-10);return ok('🎉 Evento registrado. Los jugadores lo verán en .juegos.')}
 if(c==='regalar'){const t=d.jugadores[target],n=num(w.at(-1));requireOk(t&&n,'Uso: .regalar @usuario cantidad (jugador registrado)');suma(t,n);return ok(`🎁 ${fmt(n)} monedas entregadas a ${t.nombre}.`)}
 if(!d.activo)return ok('🎮 Universo Raven desactivado.');
 if(c==='juegos')return ok(menuJuego(a)+(d.eventos.length&&!a?'\n🎉 Evento: '+d.eventos.at(-1).texto:''));
 if(c==='registrar'){if(p)return ok('Ya tienes un personaje. Usa .perfil.');d.jugadores[id]=jugador(id,nombre);return ok('「 🎮 UNIVERSO RAVEN 」\n\nRegistro completado ✔\nNivel: 1\nCartera: 1,000 monedas\n3 Poké Balls y 1 poción\nUsa .juegos para comenzar.')}
 if(c==='casino'&&(!a||k==='ayuda'))return ok(menuCasino());
 requireOk(p,'Primero crea un personaje con .registrar.');
 if(c==='cambiarperfil'){if(a==='reset'){delete p.avatarPerfil;return ok('✅ Foto personalizada eliminada.')}requireOk(Buffer.isBuffer(avatar)&&avatar.length>12&&avatar.length<=100000&&avatar.subarray(0,4).toString()==='RIFF'&&avatar.subarray(8,12).toString()==='WEBP','Responde a una imagen o sticker con .cambiarperfil.');p.avatarPerfil=avatar.toString('base64');return ok('✅ Foto de perfil actualizada. Usa .perfil.')}
 if(c==='perfil'&&target&&!d.jugadores[target]){target=targetAliases.find(x=>Object.hasOwn(d.jugadores,x))||target;if(!d.jugadores[target])return ok('⚠️ Ese usuario no tiene personaje registrado.');}
 const t=d.jugadores[target];const n=num(w.at(-1));const v=Object.hasOwn(tienda,k)?tienda[k]:null;
 const ctx={c,a,w,k,p:c==='perfil'&&target?t:p,t,n,v,d,id,target,grupo};
 for(const motor of [perfil,economia,casino,pokemon,piratas,comercio,aventuras,clanes]){const r=motor(ctx);if(r!==null)return r}
 return ok(menuJuego());

 })}catch(e){if(e.code||e instanceof SyntaxError){console.warn('[UNIVERSO]',e.code||e.name);return ok('No pude guardar o leer el progreso. Intenta nuevamente.')}return ok('⚠️ '+e.message)}
}}
