import {randomUUID} from 'node:crypto';
import {pokedex,rarezas} from './catalogos.mjs';
const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),pick=a=>a[rnd(0,a.length-1)], fmt=n=>Number(n).toLocaleString('es-US'), norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/\p{M}/gu,''), ok=s=>({text:s});
const jugador=(id,nombre)=>({id,nombre:String(nombre||'Jugador').slice(0,50),dinero:1000,banco:0,xp:0,vida:100,energia:100,items:{pokeball:3,pocion:1},pokemon:[],encuentro:null,tripulacion:'',piratas:[],fruta:null,frutaPendiente:null,recompensa:0,casa:false,clan:'',marcas:{},logros:[],energiaFecha:Date.now()});
const nivel=p=>1+Math.floor(p.xp/100), item=(p,k,n)=>{p.items[k]=(p.items[k]||0)+n;if(!p.items[k])delete p.items[k]}, suma=(p,n,x=0)=>{p.dinero+=n;p.xp+=x;}, num=s=>/^\d+$/.test(s||'')&&Number.isSafeInteger(Number(s))&&Number(s)>0&&Number(s)<=1e8?Number(s):0;
const falla=s=>{throw new Error(s)}, requireOk=(c,s)=>{if(!c)falla(s)};
function energia(p,n){const ahora=Date.now();const pasos=Math.floor((ahora-p.energiaFecha)/60000);if(pasos>0){p.energia=Math.min(100,p.energia+pasos);p.energiaFecha+=pasos*60000}requireOk(p.energia>=n,'No tienes energía suficiente. Recuperas 1 por minuto.');p.energia-=n}
const fecha=()=>new Date().toISOString().slice(0,10);
const buscaP=(p,s)=>{const v=p.pokemon[num(s||'1')-1];requireOk(v,'Pokémon no encontrado. Consulta .pokemon.');return v};
function encuentro(){let x=Math.random()*100,r=rarezas[0][0];for(const [k,v] of rarezas){x-=v;if(x<0){r=k;break}}const [nombre,tipo,rareza]=pick(pokedex.filter(z=>z[2]===r));return {uid:randomUUID(),nombre,tipo,rareza,nivel:rnd(3,15),vida:100}}
const capturaProb={Común:.85,'Poco común':.65,Raro:.45,Épico:.25,Legendario:.05,Mítico:.02};
const nombreSeguro=s=>String(s||'').trim().replace(/[\r\n]/g,' ').slice(0,35);

export {rnd,pick,fmt,norm,ok,jugador,nivel,item,suma,num,falla,requireOk,energia,fecha,buscaP,encuentro,capturaProb,nombreSeguro};
