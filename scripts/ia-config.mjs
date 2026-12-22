import {readFile,writeFile,rename,unlink} from 'node:fs/promises';
import {randomUUID} from 'node:crypto';
import {parseEnv} from 'node:util';
import {numeroValido} from './config.mjs';
import {modeloValido,urlLocal} from '../raven-core/ia-publica.mjs';

const GOOGLE='https://generativelanguage.googleapis.com/v1beta';
const claveValida=s=>/^[\w.-]{8,512}$/.test(s);
async function json(fetcher,url,opts={}){
  const r=await fetcher(url,{...opts,redirect:'error',signal:AbortSignal.timeout(opts.method==='POST'?60000:12000)});
  if(!r.ok)throw Error('Servidor respondió HTTP '+r.status+'. Revisa conexión, acceso y modelo.');
  return r.json();
}
export async function listarModelos(c,fetcher=fetch){
  if(c.provider==='gemini'){
    if(!claveValida(c.key))throw Error('La clave no tiene un formato válido.');
    const modelos=[];let token='';
    for(let i=0;i<10;i++){
      const u=new URL(GOOGLE+'/models');u.searchParams.set('pageSize','100');if(token)u.searchParams.set('pageToken',token);
      const d=await json(fetcher,u,{headers:{'x-goog-api-key':c.key}});
      modelos.push(...(d.models||[]).filter(m=>m.supportedGenerationMethods?.includes('generateContent')&&m.name?.startsWith('models/gemini-')).map(m=>m.name.slice(7)));
      token=d.nextPageToken;if(!token)break;
    }
    return [...new Set(modelos.filter(modeloValido))];
  }
  if(!['lmstudio','ollama'].includes(c.provider))return [];
  const d=await json(fetcher,urlLocal(c.url)+'/v1/models');
  return [...new Set((d.data||[]).map(m=>m.id).filter(modeloValido))];
}
export async function probarIA(c,fetcher=fetch){
  if(c.provider==='basic')return true;
  if(!modeloValido(c.model))throw Error('Elige un modelo válido.');
  const prompt='Devuelve únicamente este JSON, sin texto adicional: {"tipo":"dialogo","accion":"responder","texto":"OK"}';
  let texto;
  if(c.provider==='gemini'){
    if(!claveValida(c.key))throw Error('La clave no tiene un formato válido.');
    const model=c.model.replace(/^models\//,'');
    const d=await json(fetcher,GOOGLE+'/models/'+encodeURIComponent(model)+':generateContent',{method:'POST',headers:{'Content-Type':'application/json','x-goog-api-key':c.key},body:JSON.stringify({contents:[{parts:[{text:prompt}]}],generationConfig:{responseMimeType:'application/json',temperature:0.1,maxOutputTokens:1800}})});
    texto=d.candidates?.[0]?.content?.parts?.filter(p=>!p.thought).map(p=>p.text||'').join('');
  }else{
    if(!['lmstudio','ollama'].includes(c.provider))throw Error('Proveedor no válido.');
    const d=await json(fetcher,urlLocal(c.url)+'/v1/chat/completions',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({model:c.model,messages:[{role:'user',content:prompt}],stream:false,temperature:0.1,max_tokens:1800})});
    texto=d.choices?.[0]?.message?.content;
  }
  let r;try{r=JSON.parse(String(texto).trim().replace(/^```(?:json)?\s*/i,'').replace(/\s*```$/,''))}catch{}
  if(r?.tipo!=='dialogo'||r.accion!=='responder'||r.texto!=='OK')throw Error('El modelo respondió, pero no superó la prueba de JSON de Raven. Elige otro modelo.');
  return true;
}
export async function guardarIA(c,archivo='.env'){
  if(!['basic','gemini','lmstudio','ollama'].includes(c.provider))throw Error('Proveedor no válido.');
  const original=await readFile(archivo,'utf8'), previo=parseEnv(original);
  if(!numeroValido(previo.OWNER_NUMBER))throw Error('Configura primero tu OWNER: npm run setup.');
  if(c.provider!=='basic'&&!modeloValido(c.model))throw Error('Modelo no válido.');
  const vals={RAVEN_AI_PROVIDER:c.provider,RAVEN_AI_MODEL:c.provider==='basic'?'':c.model,RAVEN_AI_URL:['lmstudio','ollama'].includes(c.provider)?urlLocal(c.url):''};
  if(c.provider==='gemini'){if(!claveValida(c.key))throw Error('Clave no válida.');vals.GEMINI_API_KEY=c.key;}
  const salto=original.includes('\r\n')?'\r\n':'\n';let nuevo=original;
  for(const [k,v] of Object.entries(vals)){
    const re=new RegExp('^[ \\t]*(?:export[ \\t]+)?'+k+'[ \\t]*=[^\\r\\n]*','gm');
    const hits=[...nuevo.matchAll(re)];
    if(hits.length>1)throw Error('Configuración ambigua. Corrige las definiciones duplicadas en .env.');
    nuevo=hits.length?nuevo.replace(re,()=>k+'='+v):nuevo+(nuevo&&!nuevo.endsWith('\n')?salto:'')+k+'='+v+salto;
  }
  const despues=parseEnv(nuevo), otros=o=>Object.entries(o).filter(([k])=>!Object.hasOwn(vals,k)).sort(([a],[b])=>a.localeCompare(b));
  if(Object.entries(vals).some(([k,v])=>despues[k]!==v)||JSON.stringify(otros(previo))!==JSON.stringify(otros(despues)))throw Error('Configuración compleja; no se modificó .env.');
  const temp=archivo+'.ia-'+randomUUID()+'.tmp';
  try{
    await writeFile(temp,nuevo,{flag:'wx',mode:0o600});
    if(await readFile(archivo,'utf8')!==original)throw Error('El archivo cambió; vuelve a intentarlo.');
    await rename(temp,archivo);
  }finally{await unlink(temp).catch(e=>{if(e.code!=='ENOENT')throw e})}
}
