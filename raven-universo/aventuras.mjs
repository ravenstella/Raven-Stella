import {pokedex,piratas,frutas,tienda} from './catalogos.mjs';
import {rnd,pick,fmt,norm,ok,nivel,item,suma,num,falla,requireOk,energia,fecha,buscaP,encuentro,capturaProb,nombreSeguro} from './utilidades.mjs';
export function aventuras(ctx){const {c,a,w,k,p,t,n,v,d,id,target,grupo}=ctx;switch(c){
 case 'mision':case 'mazmorra':case 'jefe':{requireOk(c!=='jefe'||nivel(p)>=5,'Necesitas nivel 5 para enfrentar al jefe.');energia(p,c==='jefe'?15:10);const win=Math.random()<(c==='jefe'?.55:.8);if(!win)return ok('⚔️ No completaste la aventura.');const premio=rnd(200,c==='jefe'?1800:700);suma(p,premio,35);return ok(`🏆 Aventura completada\n+${premio} monedas y 35 XP`)}
 default:return null;
}}
