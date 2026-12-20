import {randomBytes} from 'node:crypto'
import fs from 'node:fs/promises'

// V2 experimental: texto primero; native-flow privado y prueba manual OWNER.
const TTL=10*60*1000
const MAX=500
const defaults={activo:false,menu:true,descargas:true}
const TOKEN=/^rvb_[a-f0-9]{32}$/

export function leerRespuestaBoton(message){
  let m=message
  for(let i=0;m&&i<6;i++){
    if(m.interactiveResponseMessage){
      const r=m.interactiveResponseMessage.nativeFlowResponseMessage
      if(typeof r?.paramsJson!=='string'||r.paramsJson.length>2048)return {id:null}
      try{const id=JSON.parse(r.paramsJson)?.id;return {id:typeof id==='string'&&TOKEN.test(id)?id:null}}catch{return {id:null}}
    }
    if(m.buttonsResponseMessage){const id=m.buttonsResponseMessage.selectedButtonId;return {id:typeof id==='string'&&TOKEN.test(id)?id:null}}
    m=m.ephemeralMessage?.message||m.viewOnceMessage?.message||m.viewOnceMessageV2?.message||m.viewOnceMessageV2Extension?.message||m.documentWithCaptionMessage?.message
  }
  return null
}
export function crearBotones({archivo,guardar,ahora=Date.now,generarId=()=>randomBytes(16).toString('hex')}){
  let cfg={...defaults}, cola=Promise.resolve()
  const registros=new Map()
  const permitido=cat=>cat==='prueba'||(cfg.activo===true&&cfg[cat]===true)
  function limpiar(){for(const [id,r] of registros)if(r.vence<=ahora())registros.delete(id);while(registros.size>MAX)registros.delete(registros.keys().next().value)}
  function invalidar(ids){for(const id of ids)registros.delete(id)}
  function preparar({categoria,jid,usuario,acciones,vigente=()=>true,consumir=()=>{}}){
    if(!permitido(categoria)||!jid||!usuario||!acciones?.length||acciones.length>3)return null
    limpiar()
    const ids=acciones.map(()=>`rvb_${generarId()}`)
    const botones=acciones.map((a,i)=>({name:'quick_reply',buttonParamsJson:JSON.stringify({display_text:a.etiqueta,id:ids[i]})}))
    acciones.forEach((a,i)=>registros.set(ids[i],{categoria,jid,usuario,comando:a.comando,ids,vence:ahora()+TTL,vigente,consumir}))
    limpiar()
    return {botones,invalidar:()=>invalidar(ids)}
  }
  function resolver({id,jid,usuario}){
    limpiar();const r=registros.get(id)
    if(!r||r.jid!==jid||r.usuario!==usuario||!permitido(r.categoria)||!r.vigente())return null
    invalidar(r.ids);r.consumir();return r.comando
  }
  async function cargar(){
    try{const v=JSON.parse(await fs.readFile(archivo,'utf8'));cfg={activo:v.activo===true,menu:v.menu!==false,descargas:v.descargas!==false}}catch(e){cfg={...defaults};if(e.code!=='ENOENT')console.warn('[BOTONES] Configuración no válida; botones desactivados.')}
  }
  function estado(){return `Botones interactivos: ${cfg.activo?'ACTIVADOS':'DESACTIVADOS'}\nMenú: ${cfg.menu?'ON':'OFF'}\nDescargas: ${cfg.descargas?'ON':'OFF'}\n\n.botones on / off\n.botones estado\n.botones menu on / off\n.botones descargas on / off\n.botones prueba (privado OWNER)`}
  function configurar(arg){
    const p=String(arg||'').trim().toLowerCase().split(/\s+/).filter(Boolean)
    if(!p.length||p.length===1&&p[0]==='estado')return Promise.resolve(estado())
    const campo=p.length===1?'activo':p.length===2&&['menu','descargas'].includes(p[0])?p[0]:null
    const v=p.at(-1)
    if(!campo||!['on','off'].includes(v))return Promise.resolve(estado())
    const tarea=cola.then(async()=>{
      const nueva={...cfg,[campo]:v==='on'};await guardar(archivo,nueva);cfg=nueva
      if(v==='off')for(const [id,r] of registros)if(campo==='activo'||r.categoria===campo)registros.delete(id)
      return estado()
    })
    cola=tarea.catch(()=>{});return tarea
  }
  return {cargar,estado,configurar,preparar,resolver,permitido}
}
export function mensajeInteractivo(texto,botones,mentions=[]){
  return {interactiveMessage:{body:{text:texto},nativeFlowMessage:{buttons:botones,messageVersion:1},contextInfo:{mentionedJid:mentions}}}
}

// Metadatos del tipo de mensaje interactivo; no se declara una cuenta Business/bot.
// El cliente puede ignorar el formato; nunca sustituye el texto normal.
export function nodosInteractivos(){
  return [{tag:'biz',attrs:{},content:[{tag:'interactive',attrs:{type:'native_flow',v:'1'},content:[{tag:'native_flow',attrs:{v:'9',name:'mixed'}}]}]}]
}
export async function enviarConRespaldo({texto,preparar,interactivo,diagnostico=()=>{}}){
  // Si falla el texto, no enviamos una segunda solicitud.
  const resultado=await texto()
  let oferta
  try{
    oferta=preparar()
    if(oferta)await interactivo(oferta.botones,nodosInteractivos())
  }catch(e){
    oferta?.invalidar()
    diagnostico(e)
  }
  return resultado
}
