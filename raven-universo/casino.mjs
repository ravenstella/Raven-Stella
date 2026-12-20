import {randomInt} from 'node:crypto';
import {fmt,ok,num,requireOk,fecha} from './utilidades.mjs';
import {menuCasino} from './catalogos.mjs';

const ROJOS=new Set([1,3,5,7,9,12,14,16,18,19,21,23,25,27,30,32,34,36]);
const SIMBOLOS=['🍒','🍋','🔔','⭐','💎','7️⃣'];
const MAX_APUESTA=500, MAX_JUGADAS=10, PAUSA=10000;

// Solo monedas de la cartera del juego; no hay compra ni retiro de dinero real.
export function casino({c,a,w,p},azar=randomInt,ahora=Date.now()){
 if(c!=='casino')return null;
 if(!a||w[0].toLowerCase()==='ayuda')return ok(menuCasino());
 const modo=w[0].toLowerCase();
 if(modo==='estado'){
  requireOk(w.length===1,'Uso: .casino estado');
  const s=p.casinoVirtual, usadas=s?.dia===fecha()?s.jugadas:0;
  return ok(`╭─「 🎰 CASINO RAVEN 」\n│ Cartera: ${fmt(p.dinero)} monedas\n│ Jugadas hoy: ${usadas}/${MAX_JUGADAS}\n│ Solo monedas virtuales\n╰─────────────`);
 }
 requireOk(['ruleta','slots','dados'].includes(modo),'Modo desconocido. Escribe .casino para ver las reglas.');
 requireOk(w.length===(modo==='slots'?2:3),'Sintaxis incorrecta. Consulta .casino.');
 const apuesta=num(w.at(-1));
 requireOk(apuesta>=10&&apuesta<=MAX_APUESTA,'La apuesta debe ser de 10 a 500 monedas virtuales.');
 const eleccion=w[1].toLowerCase();
 if(modo==='ruleta')requireOk(['rojo','negro','verde'].includes(eleccion),'Uso: .casino ruleta rojo|negro|verde cantidad');
 if(modo==='dados')requireOk(/^[1-6]$/.test(eleccion),'Uso: .casino dados número(1-6) cantidad');
 requireOk(Number.isSafeInteger(p.dinero)&&p.dinero>=apuesta,'Saldo insuficiente en tu cartera.');
 const s=p.casinoVirtual||{},dia=fecha(),jugadas=s.dia===dia?s.jugadas:0;
 requireOk(jugadas<MAX_JUGADAS,'Alcanzaste el límite de 10 jugadas de hoy (UTC).');
 requireOk(ahora-(s.ultima||0)>=PAUSA,'Espera 10 segundos entre jugadas.');
 let multiplicador=0,resultado='';
 if(modo==='ruleta'){
  const numero=azar(0,37),color=numero===0?'verde':ROJOS.has(numero)?'rojo':'negro';
  resultado=`${numero} ${color==='rojo'?'🔴':color==='negro'?'⚫':'🟢'} ${color.toUpperCase()}`;
  if(color===eleccion)multiplicador=color==='verde'?36:2;
 }else if(modo==='slots'){
  const tirada=Array.from({length:3},()=>azar(0,SIMBOLOS.length));
  resultado=tirada.map(i=>SIMBOLOS[i]).join(' │ ');
  const distintos=new Set(tirada).size;
  multiplicador=distintos===1?20:distintos===2?1:0;
 }else{
  const dado=azar(1,7);resultado=`🎲 ${dado} (elegiste ${eleccion})`;
  if(dado===Number(eleccion))multiplicador=5;
 }
 const premio=apuesta*multiplicador,neto=premio-apuesta,nuevo=p.dinero+neto;
 requireOk(Number.isSafeInteger(nuevo)&&nuevo>=0,'No puedo registrar ese resultado en tu cartera.');
 p.dinero=nuevo;p.casinoVirtual={dia,jugadas:jugadas+1,ultima:ahora};
 return ok(`╭─「 🎰 CASINO RAVEN 」\n│ ${resultado}\n│ ${neto>0?'🏆 Ganaste':neto<0?'❌ Perdiste':'➖ Empate'}: ${fmt(Math.abs(neto))} monedas\n│ Apuesta: ${fmt(apuesta)}\n│ Cartera: ${fmt(p.dinero)}\n│ Jugadas hoy: ${jugadas+1}/${MAX_JUGADAS}\n╰─────────────`);
}
