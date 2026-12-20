import {pokedex,piratas,frutas,tienda} from './catalogos.mjs';
import {rnd,pick,fmt,norm,ok,nivel,item,suma,num,falla,requireOk,energia,fecha,buscaP,encuentro,capturaProb,nombreSeguro} from './utilidades.mjs';
export function clanes(ctx){const {c,a,w,k,p,t,n,v,d,id,target,grupo}=ctx;switch(c){
 case 'clan':{const clan=norm(nombreSeguro(w.slice(1).join(' ')));if(k==='crear'||k==='unirse'){requireOk(!p.clan&&clan&&!['__proto__','constructor','prototype'].includes(clan),'Primero sal de tu clan o indica un nombre válido.');if(k==='crear'){requireOk(!Object.hasOwn(d.clanes,clan),'Ya existe.');d.clanes[clan]={nombre:nombreSeguro(w.slice(1).join(' ')),miembros:[]}}requireOk(Object.hasOwn(d.clanes,clan),'No existe.');d.clanes[clan].miembros.push(id);p.clan=clan;return ok('👥 Clan: '+d.clanes[clan].nombre)}if(k==='salir'){requireOk(p.clan,'No tienes clan.');const cl=d.clanes[p.clan];cl.miembros=cl.miembros.filter(i=>i!==id);if(!cl.miembros.length)delete d.clanes[p.clan];p.clan='';return ok('Saliste del clan.')}return ok(p.clan?`👥 ${d.clanes[p.clan].nombre} | ${d.clanes[p.clan].miembros.length} miembros`:'Usa .clan crear NOMBRE o .clan unirse NOMBRE.');}
 case 'ranking':return ok('🏆 RANKING\n'+Object.values(d.jugadores).sort((a,b)=>b.xp-a.xp).slice(0,10).map((u,i)=>`${i+1}. ${u.nombre} — ${u.xp} XP`).join('\n'));
 default:return null;
}}
