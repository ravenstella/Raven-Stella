import {pokedex,piratas,frutas,tienda} from './catalogos.mjs';
import {rnd,pick,fmt,norm,ok,nivel,item,suma,num,falla,requireOk,energia,fecha,buscaP,encuentro,capturaProb,nombreSeguro} from './utilidades.mjs';
export function economia(ctx){const {c,a,w,k,p,t,n,v,d,id,target,grupo}=ctx;switch(c){
 case 'depositar':case 'retirar':{requireOk(n,'Indica una cantidad positiva.');const origen=c==='depositar'?'dinero':'banco',destino=c==='depositar'?'banco':'dinero';requireOk(p[origen]>=n,'Saldo insuficiente.');p[origen]-=n;p[destino]+=n;return ok(`✔ ${fmt(n)} monedas. Cartera: ${fmt(p.dinero)} | Banco: ${fmt(p.banco)}`)}
 case 'transferir':requireOk(t&&t!==p&&n,'Menciona a un jugador registrado e indica cantidad.');requireOk(p.dinero>=n,'Saldo insuficiente.');p.dinero-=n;suma(t,n);return ok(`✔ Transferiste ${fmt(n)} monedas a ${t.nombre}.`);
 case 'diario':requireOk(p.marcas.diario!==fecha(),'Ya reclamaste tu recompensa de hoy (UTC).');p.marcas.diario=fecha();suma(p,1000,20);return ok('🎁 Recompensa diaria: +1000 monedas y 20 XP.');
 case 'trabajar':case 'minar':case 'pescar':{energia(p,5);const premio=rnd(150,600);suma(p,premio,15);if(c!=='trabajar')item(p,c==='minar'?'mineral':'pez',rnd(1,3));return ok(`✔ ${c==='trabajar'?'Trabajo':c==='minar'?'Minería':'Pesca'} completado\n+${premio} monedas | +15 XP\nSaldo: ${fmt(p.dinero)}`)}
 default:return null;
}}
