import {comandosEditor} from '../raven-editor/catalogo.mjs';
// Registro de capacidades: el modelo propone, el código autoriza y ejecuta.
import {publico,comandosNavegacion} from './catalogo.mjs';
import {comandosBromas} from './bromas.mjs';
import {categorias,comandosJuego} from '../raven-universo/catalogos.mjs';
export const juegoLectura=new Set(['.juegos','.perfil','.inventario','.logros','.saldo','.banco','.pokemon','.pirata','.recompensa','.tienda','.propiedades','.ranking','.clan','.barco','.tripulacion','.subasta','.casino']);
const filas=Object.values(publico).flatMap(c=>c.filas).concat(Object.values(categorias).flatMap(c=>c[2]));
const descripciones=new Map();
for(const [s,d] of filas)for(const m of s.matchAll(/(?:^|\s)\.([\p{L}\d_-]+)/gu)){const k='.'+m[1];if(!descripciones.has(k))descripciones.set(k,[]);descripciones.get(k).push(d+' ['+s+']')}
export const capacidadesPublicas=new Set([...comandosEditor,...comandosBromas,...comandosJuego,...comandosNavegacion({grupo:true}),'.topgay','.toplesbiana','.menubromas']);
export const juegoCambia=(cmd,arg='')=>comandosJuego.includes(cmd)&&(!juegoLectura.has(cmd)||(['.clan','.tripulacion','.subasta'].includes(cmd)&&Boolean(arg.trim()))||(cmd==='.casino'&&Boolean(arg.trim())&&!/^(?:ayuda|estado)$/i.test(arg.trim())));
export function catalogoInteligente(publicos,admins,{detalles=false}={}){
 const disponibles=[...new Set([...publicos,...admins])];
 if(!detalles)return disponibles.join(' ');
 return disponibles.filter(c=>!comandosBromas.has(c)).map(c=>c+': '+(descripciones.get(c)?.slice(0,4).join('; ')||'Función registrada')+(admins.has(c)?' [administrador]':'')).join('\n')+'\nBromas (resultados ficticios): '+[...comandosBromas].join(' ');
}
const norm=x=>String(x||'').normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().trim().replace(/[.!?]+$/,'');
// Solo órdenes inequívocas. No se interpretan citas, preguntas ni mensajes de terceros.
export function ordenLocal(texto){
 let n=norm(texto).replace(/^(?:raven(?: stella)?[, :]+|por favor[, :]+)+/,'').trim();
 if(/^(?:como|que|cual|por que|puedo|podria|si|no|explica)\b/.test(n)||n.startsWith('¿'))return null;
 const reglas=[[/^(?:cierra|cerrar|cierrame) (?:el )?grupo$/,'.cerrar'],[/^(?:abre|abrir|abreme) (?:el )?grupo(?: otra vez)?$/,'.abrir'],[/^(?:muestrame|muestra|ensename|dame|ver) (?:mi|el) perfil$/,'.perfil'],[/^(?:muestrame|muestra|ensename|dame|ver|consulta) (?:mi|el) saldo$/,'.saldo'],[/^cuanto dinero tengo(?: en (?:el )?juego)?$/,'.saldo'],[/^(?:muestrame|muestra|ensename|dame|abre) (?:el )?menu de bromas$/,'.menubromas'],[/^(?:muestrame|muestra|ensename|dame|abre) (?:el )?menu de juegos$/,'.juegos'],[/^(?:muestrame|muestra|ensename|dame|abre) (?:el )?casino$/,'.casino'],[/^(?:borra|elimina) (?:este|ese|el) mensaje$/,'.del'],[/^(?:expulsa|saca|echa) (?:a )?(?:este|ese|esta|esa) (?:usuario|integrante|persona)$/,'.kick']];
 for(const [r,c] of reglas)if(r.test(n))return c;
 const social=n.match(/^(besa|abraza|saluda|felicita|aplaude|agradece|reta|perdona) (?:a )?(?:este|esta|ese|esa) (?:usuario|integrante|persona)$/);if(social)return '.'+({besa:'besar',abraza:'abrazo',saluda:'saludar',felicita:'felicitar',aplaude:'aplaudir',agradece:'agradecer',reta:'retar',perdona:'perdonar'}[social[1]]);
 const top=n.match(/^(?:haz(?:me)?|genera|crea|dame|saca) (?:un )?top (?:de )?(?:(\d+) )?([a-z]+)(?: (\d+))?$/);
 if(top){const c='.top'+top[2];if(comandosBromas.has(c)){const count=top[1]||top[3];return c+(count?' '+count:'')}}
 const proteccion=n.match(/^(activa|desactiva) (?:el |la )?(antilink|antispam|antiraid|antiscam|antipromo|antimenciones|antiarchivo|antireingreso|antitoxicos|antifraude)$/);if(proteccion)return '.'+proteccion[2]+' '+(proteccion[1]==='activa'?'on':'off');
 const sticker=n.match(/^(?:haz(?:me)?|crea|convierte) (?:esto |este video |esta imagen |este sticker )?(?:en )?(?:un )?sticker(?: (con sonido|sin sonido))?(?: de (?:este video|esta imagen|esto))?$/);if(sticker)return sticker[1]==='con sonido'?'.as':'.s';
 return null;
}
export function leerPlan(s){try{const o=JSON.parse(String(s||'').trim().replace(/^```(?:json)?\s*/i,'').replace(/\s*```$/,''));if(!o||typeof o!=='object'||Array.isArray(o))return null;if(o.tipo==='accion'&&typeof o.comando==='string'&&o.comando.length<=1000)return o;if(o.tipo==='pregunta'&&typeof o.texto==='string'&&o.texto.trim()&&o.texto.length<=400)return o;if(o.tipo==='charla')return o;return null}catch{return null}}
