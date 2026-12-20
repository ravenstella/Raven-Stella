import {pokedex,piratas,frutas,tienda} from './catalogos.mjs';
import {rnd,pick,fmt,norm,ok,nivel,item,suma,num,falla,requireOk,energia,fecha,buscaP,encuentro,capturaProb,nombreSeguro} from './utilidades.mjs';
export function perfil(ctx){const {c,a,w,k,p,t,n,v,d,id,target,grupo}=ctx;switch(c){
 case 'perfil':return { ...ok(`👤 ${p.nombre}\nNivel: ${nivel(p)} | XP: ${p.xp}\nCartera: ${fmt(p.dinero)} monedas\nBanco: ${fmt(p.banco)}\nPokémon: ${p.pokemon.length}\nEnergía: ${Math.min(100,p.energia+Math.floor((Date.now()-p.energiaFecha)/60000))}/100\nClan: ${p.clan||'Ninguno'}\nTripulación: ${p.tripulacion||'Ninguna'}`), avatarPerfil:typeof p.avatarPerfil==='string'&&p.avatarPerfil.length<=134000?p.avatarPerfil:''};
 case 'saldo':return ok(`💰 Cartera: ${fmt(p.dinero)} monedas`);
 case 'banco':return ok(`🏦 Banco: ${fmt(p.banco)} monedas`);
 case 'inventario':return ok('🎒 INVENTARIO\n'+(Object.entries(p.items).map(([i,n])=>`${tienda[i]?.[1]||i}: ${n}`).join('\n')||'Vacío'));
 case 'logros':return ok(`🏆 LOGROS\n${[nivel(p)>=5?'Explorador nivel 5':'',p.pokemon.length>=5?'Coleccionista':'',p.dinero+p.banco>=10000?'Ahorrador':'',p.casa?'Propietario':'',p.tripulacion?'Capitán':''].filter(Boolean).join('\n')||'Todavía no tienes logros.'}`);
 default:return null;
}}
