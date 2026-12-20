// Las consultas no saltan controles: usan el mismo manejador, con cupos propios.
const consultas=new Set(['.menu','.menueditor','.menudescargas','.menubusquedas','.menustickers','.menuia','.menuherramientas','.menubromas','.menugrupos','.menuadmin','.menuseguridad','.menutodo','.juegos','.estado','.ping','.ayuda','.descargaestado','.progreso']);
export function carril(comando,arg=''){
 if(comando==='.cancelar')return 'control';
 if(comando==='.editoradmin'&&/^(?:estado)?$/i.test(arg.trim()))return 'consulta';
 if(consultas.has(comando))return 'consulta';
 return 'normal';
}
export function crearCola({limits={normal:6,consulta:4,control:2},max=64,perKey=6,onError=()=>{}}={}){
 const lanes=Object.fromEntries(Object.entries(limits).map(([k,limit])=>[k,{limit,active:new Set(),waiting:[]} ]));
 function pump(lane){
  while(lane.active.size<lane.limit){
   const i=lane.waiting.findIndex(t=>!lane.active.has(t.key));if(i<0)return;
   const t=lane.waiting.splice(i,1)[0];lane.active.add(t.key);
   Promise.resolve().then(t.run).catch(e=>{try{onError(e)}catch{}}).finally(()=>{lane.active.delete(t.key);pump(lane)});
  }
 }
 function submit(kind,key,run){const lane=lanes[kind]||lanes.normal;
  if(lane.waiting.length>=max||lane.waiting.filter(t=>t.key===key).length>=perKey)return false;
  lane.waiting.push({key,run});pump(lane);return true;
 }
 return {submit,stats:()=>Object.fromEntries(Object.entries(lanes).map(([k,v])=>[k,{active:v.active.size,waiting:v.waiting.length}]))};
}
// Deduplicación por ID real; un nuevo mensaje con el mismo texto no es duplicado.
export function crearRecepcion({ttl=600000,max=4096,now=Date.now}={}){
 const seen=new Map();return key=>{if(!key)return true;const t=now();if(seen.has(key)&&t-seen.get(key)<ttl)return false;seen.delete(key);seen.set(key,t);while(seen.size>max)seen.delete(seen.keys().next().value);return true};
}
