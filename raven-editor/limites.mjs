// Configuración de OWNER: los MB históricos son MiB. El transporte se limita a 2 GB decimales.
export const MB=1024*1024, MAX_MB=Math.floor(2000000000/MB), MAX_MIN=120;
export const base={maxMB:20,hourly:10,minutes:5,periodHours:1,sessionMinutes:30};
export const ranges={maxMB:[1,MAX_MB],hourly:[0,10000],minutes:[1,MAX_MIN],periodHours:[1,168],sessionMinutes:[5,1440]};
export function sanitize(x={},fallback=base){return Object.fromEntries(Object.entries(ranges).map(([k,[lo,hi]])=>[k,Number.isInteger(x?.[k])&&x[k]>=lo&&x[k]<=hi?x[k]:fallback[k]]))}
export function policy(cfg,group){return sanitize(cfg[group?'groupLimits':'privateLimits'],sanitize(cfg))}
export function parseLimit(k,v){const keys={mb:'maxMB',gb:'maxMB',limite:'hourly',minutos:'minutes',periodo:'periodHours',sesion:'sessionMinutes'};if(!Object.hasOwn(keys,k))return null;const field=keys[k];let n;if(k==='limite'&&v==='ilimitado')n=0;else if(k==='gb'&&/^(?:\d+)(?:\.\d+)?$/.test(v||''))n=Math.floor(Number(v)*1e9/MB);else if(k==='periodo'&&/^\d+h$/.test(v||''))n=Number(v.slice(0,-1));else if(/^\d+$/.test(v||''))n=Number(v);const [lo,hi]=ranges[field];if(!Number.isInteger(n)||n<lo||n>hi||(k==='gb'&&Number(v)>2))throw Error('Valor fuera del límite: '+lo+' a '+hi+(field==='maxMB'?' MiB (hasta 2 GB decimales)':''));return [field,n]}
export const maxSessionBytes=p=>Math.max(180,Math.min(8192,p.maxMB*4))*MB;
export const transferMs=bytes=>Math.min(7200000,Math.max(90000,Math.ceil(bytes/MB)*3500+60000));
export const processMs=(seconds,bytes)=>Math.min(14400000,Math.max(180000,seconds*2500+Math.ceil(bytes/MB)*600));
