// Formato compacto de menús, sin modificar las respuestas de otras funciones.
export function marcoMenu(titulo,filas,pie='─────────────'){return [`╭─「 ${titulo} 」`,...filas.map(f=>typeof f==='string'?`│ ${f}`:`├─「 ${f.seccion} 」`),`╰─${pie.startsWith('─')?'':' '}${pie}`].join('\n')}
const iconos={'.👻':'👻','.🗿':'🗿','.video':'🎬','.audio':'🎵','.archivo':'📁','.descargar':'🔗','.calidad':'🎞️','.info':'ℹ️','.descargaestado':'📊','.reintentar':'🔄','.cancelar':'❌','.s':'🖼️','.as':'🔊','.asp':'🎛️','.ea':'🎵','.original':'📁','.ia':'💬','.raven':'🤖','.think':'🧠','.personalidad':'🎭','.personalidadia':'🎭','.olvidar':'🧹','.resumir':'📝','.superfil':'👤','.clima':'🌤️','.hora':'🕒','.calcular':'🧮','.ping':'📶','.estado':'📊','.limitepriv':'🎟️','.registrar':'👤','.perfil':'📋','.inventario':'🎒','.logros':'🏅','.trabajar':'💼','.diario':'🎁','.saldo':'💵','.banco':'🏦','.depositar':'📥','.retirar':'📤','.transferir':'🤝','.minar':'⛏️','.pescar':'🎣','.cazar':'🔎','.capturar':'🔴','.pokemon':'📖','.entrenar':'💪','.evolucionar':'✨','.combate':'⚔️','.intercambiar':'🤝','.curar':'❤️','.pirata':'🏴‍☠️','.tripulacion':'👥','.reclutar':'🤝','.barco':'🚢','.navegar':'🧭','.fruta':'🍈','.comerfruta':'⚡','.tesoro':'💎','.batalla':'⚔️','.recompensa':'💰','.tienda':'🛒','.comprar':'🛍️','.vender':'💰','.subasta':'🤝','.propiedades':'🏠','.comprarcasa':'🏠','.mision':'📜','.mazmorra':'🗝️','.jefe':'⚔️','.clan':'👥','.ranking':'🏆','.universo':'🎮','.evento':'🎉','.regalar':'🎁','.owner':'🔐'};
export function filasMenu(filas,emoji){return filas.map(([a,b])=>`${iconos[a.split(/\s+/)[0]]||emoji} ${a} — ${b}`)}

// Un mismo estilo para cada pantalla de navegación; las descripciones completas
// se conservan en los manuales, no en las listas de acceso rápido.
export function tituloMenu(texto){return String(texto).toUpperCase().normalize('NFD').replace(/[A-Z]/g,c=>String.fromCodePoint(0x1D63C+c.charCodeAt(0)-65)).normalize('NFC')}
Object.assign(iconos,{'.videobuscar':'🔎','.pinterest':'🖼️','.pinterest5':'🖼️','.mas':'➕','.yt':'🎬','.tk':'🎬','.ig':'🎬','.fb':'🎬','.x':'🎬','.ytmp3':'🎵','.tkmp3':'🎵','.igmp3':'🎵','.fbmp3':'🎵','.xmp3':'🎵','.grupo':'💬','.idgrupo':'🆔','.reglas':'📋','.admins':'👥','.verificar':'🎟️','.avisos':'🔔','.config':'⚙️','.setreglas':'📋','.bienvenida':'👋','.despedida':'👋','.add':'➕','.abrir':'🔓','.cerrar':'🔒','.kick':'🚪','.seguridadgrupo':'🛡️','.warn':'⚠️','.unwarn':'✅','.del':'🗑️','.ban':'🚫','.unban':'🔓','.control':'⚙️','.mantenimiento':'🛠️','.interaccion':'💬','.reaccionar':'👀','.leer':'✅','.vigilante':'👁️','.grupooficial':'👥','.reiniciar':'🔄','.monitor':'🖥️','.pcestado':'🖥️','.backup':'💾','.backupbot':'💾','.restaurarbot':'🔄','.borrarcopia':'🗑️','.stats':'📊','.exportarstats':'📤','.cache':'📦','.limpiarcache':'🧹','.responder':'📩','.economia':'💰','.youtube':'📥','.tiktok':'📥','.instagram':'📥','.facebook':'📥','.twitter':'📥','.topgays':'😂','.toplesbianas':'😂'});
const partesComando=s=>String(s).split(/\s+\/\s+(?=\.)/).map(x=>x.trim()).filter(Boolean);
const icono=(s,e)=>iconos[s.split(/\s+/)[0]]||e;
function envolver(t,max=36){const out=[];let linea='';for(const w of String(t).split(/\s+/)){if(linea&&linea.length+1+w.length>max){out.push(linea);linea=w}else linea+=(linea?' ':'')+w}if(linea)out.push(linea);return out}
// V4: navegación sin argumentos ni descripciones; manuales conservan sintaxis.
const canonicos={'.yt':'.youtube','.tk':'.tiktok','.ig':'.instagram','.fb':'.facebook','.x':'.twitter','.topgay':'.topgays','.toplesbiana':'.toplesbianas'};
const ocultos=new Set(['.mp4','.mp3','.musica','.música','.extraeraudio','.ytmp3','.tkmp3','.igmp3','.fbmp3','.xmp3','.actualizarytdlp','.actualizargenai','.actualizarqr','.actualizarboom','.actualizarbaileys','.actualizarollama','.actualizarnode','.actualizartodo','.antinsfw']);
export function filasCompactas(filas,emoji,{manual=false}={}){
 const out=[],vistos=new Set();
 for(const [a,b] of filas){
  for(const cmd of partesComando(a)){
   const base=cmd.split(/\s+/)[0];
   if(manual){out.push(`${icono(cmd,emoji)} ${cmd}`);continue}
   if(ocultos.has(base))continue;
   const nombre=canonicos[base]||base;
   const opciones=['.editorpriv','.editorgrup'].includes(nombre)?[['⚙️',nombre+' on/off']]:nombre==='.limitepriv'&&cmd!==base?(cmd===base+' on/off'?[['🟢',base+' on'],['🔴',base+' off']]:[[cmd.endsWith('reset')?'🔄':cmd.endsWith('estado')?'📊':'🔢',cmd]]):nombre==='.universo'&&cmd.endsWith('on/off/estado')?[['🟢',base+' on'],['🔴',base+' off'],['📊',base+' estado']]:[[iconos[nombre]||icono(base,emoji),nombre]];
   for(const [i,c] of opciones){if(vistos.has(c))continue;vistos.add(c);out.push(`${i} ${c}`)}
  }
  if(manual)out.push(...envolver(b).map((s,i)=>(i?'   ':'↳ ')+s));
 }
 return out;
}
export function subMenu(titulo,filas,emoji,volver,manualCmd,{manual=false}={}){return marcoMenu(tituloMenu(titulo),[...filasCompactas(filas,emoji,{manual}),'↩️ '+volver])}

// Presentación de resultados del universo. No altera el motor ni sus valores.
const camposJuego=[[/^Nivel:/,'⭐'],[/^Cartera:|^Saldo:/,'💵'],[/^Banco:/,'🏦'],[/^Pokémon:/,'🔴'],[/^Energía:/,'⚡'],[/^Clan:|^Tripulación:|^Reclutas:/,'👥'],[/^Rareza:/,'⭐'],[/^Poder:/,'⚡'],[/^Recompensa:/,'💰'],[/^Ganador:/,'🏆'],[/^\+\d/,'💰'],[/^Usa |^Consulta |^Primero /,'💡'],[/^Registro completado/,'✅']];
export function formatoJuego(comando,texto){
 if(typeof texto!=='string'||!texto.trim()||texto.startsWith('╭─「 '))return texto;
 const t=texto.replace(/^✔\s*/u,'✅ ').replace(/^「 🎮 UNIVERSO RAVEN 」\n\n/,'');
 const filas=t.split('\n').filter(x=>x.trim());
 const tieneEmoji=s=>/^[\p{Extended_Pictographic}\p{Regional_Indicator}]/u.test(s);
 const decorar=(s,alternativo)=>tieneEmoji(s)?s:(camposJuego.find(([r])=>r.test(s))?.[1]||alternativo)+' '+s;
 const aviso=/^(?:⚠|⛔|No pude|No tienes|No encontraste|Ya tienes|Primero |Solicitud ya procesada)/u;
 if(aviso.test(t))return decorar(t,'⚠️');
 const titulos={'.registrar':'REGISTRO','.perfil':'PERFIL','.inventario':'INVENTARIO','.logros':'LOGROS','.trabajar':'TRABAJO','.minar':'MINERÍA','.pescar':'PESCA','.cazar':'POKÉMON','.pokemon':'COLECCIÓN','.combate':'COMBATE','.pirata':'PIRATA','.navegar':'NAVEGACIÓN','.tesoro':'TESORO','.batalla':'BATALLA','.fruta':'FRUTA DEL DIABLO','.tienda':'TIENDA','.subasta':'SUBASTA','.propiedades':'PROPIEDADES','.mision':'MISIÓN','.mazmorra':'MAZMORRA','.jefe':'JEFE','.ranking':'RANKING'};
 const titulo=titulos[comando];
 if(filas.length===1||!titulo)return decorar(t,iconos[comando]||'ℹ️');
 // Quitar exclusivamente un título fijo redundante, nunca una fila con datos.
 if(/^(?:🎒 INVENTARIO|🏆 LOGROS|🔴 COLECCIÓN|🛒 TIENDA|🛒 LOTES|🏆 RANKING|🔴 POKÉMON ENCONTRADO)$/u.test(filas[0])&&filas.length>1)filas.shift();
 return marcoMenu(tituloMenu(titulo),filas.map(s=>decorar(s,iconos[comando]||'•')));
}

// V1.1: presentación compartida, sin alterar parámetros, menciones ni permisos.
export function marcoRespuesta(titulo,texto){
 if(typeof texto!=='string'||!texto.trim()||/^╭─「 /u.test(texto))return texto;
 return marcoMenu(tituloMenu(titulo),texto.split('\n'));
}
// CORE V3: compactar solo la presentación de las respuestas sin marco.
// No intervenir en los marcos existentes (incluido el editor), adjuntos ni texto generado.
const titulosRespuesta={'.estado':'ESTADO','.ping':'CONEXIÓN','.menu':'MENÚ','.owner':'OWNER','.ayuda':'AYUDA','.config':'CONFIGURACIÓN','.descargaestado':'DESCARGAS','.video':'DESCARGA','.audio':'DESCARGA','.archivo':'DESCARGA','.descargar':'DESCARGA','.yt':'DESCARGA','.youtube':'DESCARGA','.tiktok':'DESCARGA','.tk':'DESCARGA','.ig':'DESCARGA','.instagram':'DESCARGA','.fb':'DESCARGA','.facebook':'DESCARGA','.x':'DESCARGA','.twitter':'DESCARGA','.mundo':'RAVEN WORLD','.juegos':'UNIVERSO RAVEN','.menueditor':'EDITOR MULTIMEDIA','.editoradmin':'EDITOR — OWNER','.editorpriv':'EDITOR','.editorgrup':'EDITOR',
 '.mp4':'DESCARGA','.mp3':'DESCARGA','.musica':'DESCARGA','.música':'DESCARGA','.ytmp3':'DESCARGA','.tkmp3':'DESCARGA','.igmp3':'DESCARGA','.fbmp3':'DESCARGA','.xmp3':'DESCARGA','.descargasadmin':'DESCARGAS — OWNER','.estadodescargas':'DESCARGAS','.s':'STICKER','.as':'STICKER SONORO','.asp':'STICKER SONORO','.ea':'AUDIO','.extraeraudio':'AUDIO','.videobuscar':'BÚSQUEDA','.pinterest':'BÚSQUEDA','.control':'CONTROL','.interaccion':'INTERACCIÓN','.ia>priv':'IA PRIVADA','.iaadmin':'IA — OWNER','.limitepriv':'LÍMITE PRIVADO','.avisos':'AVISOS PRIVADOS','.grupo':'GRUPO OFICIAL','.idgrupo':'GRUPO','.seguridadgrupo':'SEGURIDAD','.seguridad':'SEGURIDAD','.antilink':'SEGURIDAD','.antispam':'SEGURIDAD','.warn':'ADVERTENCIA','.unwarn':'ADVERTENCIA','.actualizar':'ACTUALIZACIONES','.actualizaciones':'ACTUALIZACIONES','.backup':'RESPALDOS','.backupbot':'RESPALDOS','.reparar':'REPARACIÓN','.repararbot':'REPARACIÓN','.stats':'ESTADÍSTICAS','.escanear':'DIAGNÓSTICO','.autoprueba':'DIAGNÓSTICO','.diagnostico':'DIAGNÓSTICO'};
// Encabezados antiguos comprobados en los manejadores. Solo se quita el encabezado fijo,
// nunca una línea que contenga estado, cifras, texto de terceros, URL o parámetros.
const encabezadosFijos=new Map([
 ['.control',/^🎛️? \*CONTROL DE EVE\*$/u],['.interaccion',/^🎭 \*INTERACCIÓN\*$/u],['.reaccionar',/^🎭 \*INTERACCIÓN GLOBAL DE EVE\*$/u],['.mundo',/^\*𝙍𝘼𝙑𝙀𝙉 𝙒𝙊𝙍𝙇𝘿\*$/u],
 ['.seguridad',/^🛡️? \*SEGURIDAD\*$/u],['.descargasadmin',/^📥 \*ESTADO DESCARGAS\*$/u],['.estadodescargas',/^📥 \*ESTADO DESCARGAS\*$/u],['.iaadmin',/^🧠 \*(?:IA INFO|MODELOS LM STUDIO)\*$/u],['.iainfo',/^🧠 \*IA INFO\*$/u],['.modelos',/^🧠 \*MODELOS LM STUDIO\*$/u],['.usuarios',/^👥 \*USUARIOS\*$/u],['.sesiones',/^🔐 \*SESIONES\*$/u],['.limites',/^⚙️? \*LÍMITES\*$/u],['.proteccion',/^🛡️? \*PROTECCIÓN DEL SISTEMA\*$/u],['.vigilante',/^👁️? \*VIGILANTE DE EVE\*$/u],['.reparar',/^🧰 \*REPARACIÓN DE DATOS\*$/u]
]);
const noEditarTexto=new Set(['.ia','.raven','.resumir','.ocr','.responder','.reglas','.setreglas']);
function filasRespuestaCompacta(comando,texto){
 const lineas=texto.split('\n');
 const encabezado=encabezadosFijos.get(comando);
 if(lineas.length>1&&encabezado?.test(lineas[0]))lineas.shift();
 const filas=[];
 for(const linea of lineas){
  if(!linea.trim()||/^[━─═]{3,}$/u.test(linea.trim()))continue;
  if(/^(?:[🎛📥🧠💾🛡🔄🛠💡]️?\s*)?Uso:$/iu.test(linea.trim())){filas.push({seccion:'COMANDOS'});continue}
  filas.push(linea);
 }
 return filas;
}
export function formatoRespuesta(comando,texto,{caption=false}={}){
 if(typeof texto!=='string'||!texto.trim()||/^╭─「 /u.test(texto)||texto.includes('\n╭─「 '))return texto;
 if(caption||!/^\.[\p{L}\d_>\p{Extended_Pictographic}]+$/u.test(comando||'')||noEditarTexto.has(comando))return texto;
 if(/^(?:https?:\/\/|```)/u.test(texto.trim())||texto.includes('```'))return texto;
 const titulo=titulosRespuesta[comando]||(/^\.pinterest\d+$/u.test(comando)?'BÚSQUEDA':comando.slice(1).replace(/_/g,' '));
 // Solo compactar pantallas estructuradas conocidas; el resto mantiene su formato anterior.
 const lineas=texto.split('\n');
 const estructurado=encabezadosFijos.get(comando)?.test(lineas[0])||Object.hasOwn(titulosRespuesta,comando)&&lineas.length>1&&lineas.some(l=>/^(?:[━─═]{3,}|(?:[🎛📥🧠💾🛡🔄🛠💡]️?\s*)?Uso:|\s*\.[\p{L}])/iu.test(l));
 const filas=estructurado?filasRespuestaCompacta(comando,texto):null;
 return filas?.length?marcoMenu(tituloMenu(titulo),filas):marcoRespuesta(titulo,texto);
}
