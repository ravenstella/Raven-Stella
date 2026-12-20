import {pokedex,piratas as personajesPiratas,frutas,tienda} from './catalogos.mjs';
import {rnd,pick,fmt,norm,ok,nivel,item,suma,num,falla,requireOk,energia,fecha,buscaP,encuentro,capturaProb,nombreSeguro} from './utilidades.mjs';
export function piratas(ctx){const {c,a,w,k,p,t,n,v,d,id,target,grupo}=ctx;switch(c){
 case 'pirata':return ok(`🏴‍☠️ ${p.nombre}\nTripulación: ${p.tripulacion||'Sin tripulación'}\nReclutas: ${p.piratas.join(', ')||'Ninguno'}\nPoder: ${p.fruta?.[2]||'Ninguno'}\nRecompensa: ${fmt(p.recompensa)}`);
 case 'tripulacion':if(k==='crear'){requireOk(!p.tripulacion,'Ya tienes una tripulación.');requireOk(nombreSeguro(w.slice(1).join(' ')),'Uso: .tripulacion crear NOMBRE');p.tripulacion=nombreSeguro(w.slice(1).join(' '));return ok(`🏴‍☠️ Tripulación ${p.tripulacion} creada.`)}return ok('🏴‍☠️ '+(p.tripulacion||'Usa .tripulacion crear NOMBRE')+'\n'+p.piratas.join(', '));
 case 'reclutar':{requireOk(p.tripulacion,'Crea una tripulación.');requireOk(p.dinero>=500,'Necesitas 500 monedas.');const disponibles=personajesPiratas.filter(x=>!p.piratas.includes(x));requireOk(disponibles.length,'Tripulación completa.');p.dinero-=500;const r=pick(disponibles);p.piratas.push(r);return ok(`🤝 Reclutaste a ${r} por 500 monedas.`)}
 case 'barco':return ok(p.items.barco?'🚢 Tienes un barco. Usa .navegar.':'🚢 Compra un barco con .comprar barco.');
 case 'navegar':case 'tesoro':case 'batalla':{requireOk(p.tripulacion,'Crea una tripulación.');if(c==='navegar')requireOk(p.items.barco,'Necesitas un barco.');energia(p,8);const premio=rnd(100,900);suma(p,premio,25);p.recompensa+=premio;return ok(`🏴‍☠️ ${c==='navegar'?'Exploraste '+pick(['Water 7','Skypiea','Dressrosa','Zou']):c==='tesoro'?'Encontraste un tesoro':'Venciste a un enemigo'}\n+${premio} monedas y 25 XP`)}
 case 'fruta':requireOk(!p.frutaPendiente&&!p.fruta,'Ya tienes una fruta o poder.');energia(p,10);if(Math.random()<.65)return ok('No encontraste fruta.');p.frutaPendiente=pick(frutas);return ok(`🍈 ${p.frutaPendiente.join(' | ')}\nUsa .comerfruta.`);
 case 'comerfruta':requireOk(!p.fruta&&p.frutaPendiente,'No tienes fruta disponible.');p.fruta=p.frutaPendiente;p.frutaPendiente=null;return ok('⚡ Poder adquirido: '+p.fruta[2]);
 case 'recompensa':return ok('💰 Recompensa pirata: '+fmt(p.recompensa));
 default:return null;
}}
