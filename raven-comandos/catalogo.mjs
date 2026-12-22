import {filasEditor,menuEditor} from '../raven-editor/catalogo.mjs';
import {secciones,menuBromas} from './bromas.mjs';
import {categorias} from '../raven-universo/catalogos.mjs';
import {marcoMenu,subMenu,tituloMenu,filasCompactas} from './formato.mjs';
// Catálogo de navegación y sugerencias; los permisos reales siguen en index.js.
const filas=s=>s.trim().split('\n').map(l=>{const [cmd,desc]=l.split('|');return [cmd.trim(),desc.trim()]});
const cat=(emoji,titulo,s)=>({emoji,titulo,filas:filas(s)});
export const publico={
 editor:{emoji:"🎬",titulo:"Editor multimedia",filas:filasEditor},
 descargas:cat('📥','Descargas',` .video / .mp4 URL|Video
.audio / .mp3 / .musica / .música URL|Audio MP3
.archivo URL|Documento
.descargar URL|Descargador universal
.yt / .youtube / .tk / .tiktok / .ig / .instagram / .fb / .facebook / .x / .twitter URL|Video por plataforma
.ytmp3 / .tkmp3 / .igmp3 / .fbmp3 / .xmp3 URL|Audio por plataforma
.calidad 1080|360, 480, 720, 1080 o mejor
.info URL|Información
.descargaestado|Estado de tu descarga
.reintentar|Reintentar
.cancelar|Cancelar`),
 busquedas:cat('🔎','Búsquedas',`.videobuscar música|Buscar videos
.pinterest naturaleza|Buscar imágenes
.pinterest5 naturaleza|Enviar 1–20 imágenes (.pinterest1 hasta .pinterest20)
.mas|Continuar búsqueda`),
 stickers:cat('🎨','Stickers',`.s|Crear sticker (adjunta o responde a multimedia)
.as|Sticker con sonido (video con audio)
.asp audio / .asp visual / .asp 3-9|Mezclar visual y sonido
.ea / .extraeraudio|Extraer audio
.original|Recuperar multimedia de un sticker`),
 ia:cat('🧠','Inteligencia artificial',`.ia texto|Conversar o solicitar acciones
.ia off|Salir de IA
.raven texto|Conversar en grupos
.raven olvidar / .raven participar|Privacidad social
.think on/off|Razonamiento (en grupo requiere admin)
.personalidad|Estilo de Raven
.personalidadia|Estilo de IA
.olvidar|Borrar tu memoria
.resumir|Resumir audio o video compatible`),
 herramientas:cat('🛠️','Herramientas',`.superfil|Consultar foto disponible de un integrante
.clima ciudad|Clima
.hora ciudad|Hora
.calcular 25*8|Calculadora
.ping|Comprobar respuesta
.estado|Estado del bot`),
 proyecto:cat('🔗','Raven Stella',`.github|Repositorio
.instalar|Guía de instalación
.windows|Instalación Windows
.termux|Instalación Android
.linux|Instalación Linux y VPS
.web|Portal
.version|Versión
.novedades|Cambios
.soporte|Reportar un error`),
 bromas:{emoji:'😂',titulo:'Menú de bromas',filas:secciones.flatMap(([_,cs])=>cs.map(c=>['.'+c,'Juego ficticio']))},
 grupos:cat('💬','Grupos y acceso',`.grupo|Enlace del grupo oficial
.idgrupo|ID del grupo
.reglas|Consultar reglas
.admins|Consultar administradores
.verificar / .limitepriv|Consultar cuota de descargas privadas
.avisos on/off|Notificaciones privadas`),
 admin:cat('⚙️','Administración de grupos',`.config|Configuración
.setreglas texto|Cambiar reglas
.bienvenida on/off|Bienvenida
.despedida on/off|Despedida
.local on/off|IA del grupo
.descargas on/off|Descargas del grupo
.clima on/off|Clima del grupo
.bot on/off|Servicios del grupo
.add +numero|Agregar integrante
.abrir / .cerrar|Abrir o cerrar grupo (administradores)
.invocar|Mencionar integrantes
.👻|Registrar sticker de invocación respondiendo a uno
.🗿|Invocar con sticker
.🗿 on|Activar invocación por sticker
.🗿 off|Desactivar invocación por sticker
.🗿 estado|Consultar estado
.inactivos|Consultar inactivos
.kick|Expulsar a un integrante
.k|Crear sticker universal personal sin sonido (privado o grupo)
.ks|Crear sticker universal personal con sonido (privado o grupo)
.kr|Invalidar tu sticker universal (privado o grupo)
.seguridadgrupo|Panel de protección`),
 seguridad:cat('🛡️','Seguridad de grupos',`.seguridadgrupo|Estado de protección
.seguridad on/off|Protección general
.configseguridad avisos 3|Límite de avisos (1–5)
.configseguridad raid 5|Ventana de raid (2, 5 o 10)
.antilink on/off / .antispam on/off|Enlaces y spam
.antipromo on/off / .filtropais on/off|Promoción y filtro de país
.antiraid on/off / .antiscam on/off / .antireingreso on/off|Raid, estafas y reingreso
.antimenciones on/off / .antiarchivo on/off|Menciones y archivos
.antitoxicos on/off / .antifraude on/off|Filtros de protección
.blocklist|Lista y opciones de bloqueo
.listanegra|Consultar bloqueos
.ban / .unban|Bloquear o desbloquear integrante
.warn / .unwarn|Añadir o quitar advertencia
.warnings / .advertencias|Consultar advertencias
.del|Eliminar mensaje citado
.permitirlink URL|Autorizar enlace de grupo
.excluir|Excluir integrante de filtros
.registroseguridad|Consultar registros
.antinsfw|No disponible actualmente`)
};
export const privadoOwner={
 control:cat('⚙️','Control',`.control|Control general
.mantenimiento on/off|Mantenimiento global
.interaccion|Estado de interacción
.reaccionar on/off|Reacciones y escritura
.leer on/off|Lectura automática
.vigilante on/off/estado|Vigilante
.botones on/off/estado|Botones interactivos
.botones prueba|Prueba privada de botones
.editoradmin|Configurar editor multimedia
.editorpriv on/off|Activar o desactivar editor privado
.editorgrup on/off|Activar o desactivar editor en grupos
.botones menu on/off / .botones descargas on/off|Control por categoría
.grupooficial ID|Configurar grupo oficial
.reiniciar|Reiniciar bot`),
 acceso:cat('🎟️','Acceso',`.limitepriv on/off|Activar o desactivar cuota de descargas
.limitepriv 10|Cantidad cada 24 h (1–1000)
.limitepriv estado|Consultar configuración
.limitepriv reset confirmar|Reiniciar contadores`),
 descargas:cat('📥','Descargas',`.descargasadmin|Administrar descargas
.estadodescargas|Estado
.coladescargas on/off|Cola
.limites cpu 80 / .limites ram 85|Límites técnicos
.proteccion on/off|Protección CPU/RAM
.pausardescargas on/off|Pausar descargas
.reiniciardescargas|Reiniciar procesos`),
 ia:cat('🧠','IA',`.iaadmin|Administrar IA
.iainfo / .ravenestado|Información de IA
.ia>priv on/off|IA privada automática
.modoia auto/local/gemini/basic|Modo de IA
.modelos / .modelo|Modelos
.reiniciaria / .reiniciarraven|Reiniciar IA`),
 universo:cat('🎮','Universo',`.universo on/off/estado|Control de juegos
.evento texto|Publicar evento virtual
.regalar @usuario cantidad|Regalar monedas virtuales (en privado: número)
.economia|Panel de economía anterior (separado)`),
 seguridad:cat('🛡️','Seguridad',`.seguridad|Seguridad global
.usuarios|Consultar usuarios
.bloquearbot NUMERO / .desbloquearbot NUMERO|Bloquear o desbloquear
.sesiones|Consultar sesiones`),
 diagnostico:cat('🖥️','Diagnóstico',`.escanear|Escanear sistema
.diagnostico / .autoprueba|Comprobar componentes
.monitor on/off|Monitor de actividad
.pcestado|Estado de PC`),
 reparacion:cat('🔧','Reparación',`.reparar datos confirmar|Reparar datos
.repararbot|Reparar bot`),
 respaldos:cat('💾','Respaldos',`.backup|Respaldar datos
.backupbot|Respaldar código
.restaurarbot|Restaurar respaldo
.borrarcopia|Borrar copia`),
 actualizaciones:cat('🔄','Actualizaciones',`.actualizaciones / .actualizar|Consultar actualizaciones (instalación desde terminal local)`),
 estadisticas:cat('📊','Estadísticas',`.stats|Estadísticas
.exportarstats|Exportar
.cache|Consultar caché
.limpiarcache|Limpiar caché`),
 soporte:cat('📩','Soporte',`.responder NUMERO mensaje|Responder solicitud`)
};
export function normalizarPrefijo(t=''){return String(t).trim().replace(/^#(?=\S)/,'.')}
export const prefijoSolo=t=>/^[.#]$/.test(String(t||'').trim());
export const comandosDe=c=>[...new Set(Object.values(c).flatMap(x=>x.filas.flatMap(([s])=>[...s.matchAll(/(?:^|\s)\.([\p{L}\p{Extended_Pictographic}\d>_-]+)/gu)].map(m=>'.'+m[1]))))];
const navegacion=(base,cat)=>Object.fromEntries([...Object.keys(cat),'todo'].map(k=>[base+k,[base,k]]));
const navPublico=navegacion('.menu',publico),navOwner=navegacion('.owner',privadoOwner),navJuegos=navegacion('.juegos',categorias);
const rutasMenu={...navPublico,...navOwner,...navJuegos};
export function resolverMenu(comando,argumento=''){const ruta=comando!=='.menueditor'&&!argumento&&Object.hasOwn(rutasMenu,comando)?rutasMenu[comando]:null;return ruta?{comando:ruta[0],argumento:ruta[1]}:{comando,argumento}}
export function comandosNavegacion({owner=false,grupo=false}={}){return [...Object.keys(navPublico),...Object.keys(navJuegos),...(owner&&!grupo?Object.keys(navOwner):[])]}
export const esAtajoOwner=comando=>Object.hasOwn(navOwner,comando);
const seccionesPublicas={descargas:[['MULTIMEDIA',0,4],['PLATAFORMAS',4,6],['CONTROL',6,11]],stickers:[['CREACIÓN',0,3],['EXTRACCIÓN',3,5]],ia:[['CONVERSACIÓN',0,5],['PERSONALIZACIÓN',5,8],['HERRAMIENTAS',8,9]]};
const listado=(c,volver,owner=false,manual=false)=>{
 if(c===publico.editor)return menuEditor();if(c===publico.bromas)return menuBromas({completo:manual});
 if(!manual&&(c===publico.admin||c===publico.seguridad))return marcoMenu(tituloMenu(c.titulo),[...filasOperativas(c), '↩️ .menu']);
 if(owner&&!manual){const k=Object.keys(privadoOwner).find(k=>privadoOwner[k]===c);return marcoMenu(tituloMenu('OWNER — '+c.titulo),[...ownerVisible[k],'↩️ .owner','📚 .ownertodo']);}
 const k=Object.keys(publico).find(k=>publico[k]===c),secciones=!owner&&seccionesPublicas[k];
 if(secciones&&!manual){const filas=[],vistos=new Set();for(const [titulo,ini,fin] of secciones){const r=filasCompactas(c.filas.slice(ini,fin),c.emoji).filter(x=>{if(vistos.has(x))return false;vistos.add(x);return true});if(r.length)filas.push({seccion:titulo},...r)}if(k==='ia')filas.push('🎬 .menueditor');return marcoMenu(tituloMenu(c.titulo),[...filas,'↩️ '+volver])}
 return subMenu((owner?'OWNER — ':'')+c.titulo,c.filas,c.emoji,volver,owner?'.ownertodo':'.menutodo',{manual});
};
function filasOperativas(c){
 const out=new Set();
 for(const [cmd] of c.filas)for(const parte of cmd.split(/\s+\/\s+(?=\.)/)){
  if(parte==='.antinsfw'||parte==='.advertencias')continue;
  const base=parte.split(/\s+/)[0];
  if(parte.endsWith(' on/off')){out.add(base+' on');out.add(base+' off');}
  else out.add(parte);
 }
 return [...out];
}
// Presentación únicamente. Los catálogos y el enrutamiento de permisos no cambian.
const grupoMenu=(seccion,keys)=>[{seccion},...keys.map(k=>`${publico[k].emoji} .menu${k}`)];
const ownerVisible={
 control:[{seccion:'CONTROL GENERAL'},'.control','.control monitor on','.control monitor off','.control mantenimiento on','.control mantenimiento off','.control vigilante estado','.control vigilante on','.control vigilante off','.control reiniciar',{seccion:'INTERACCIÓN'},'.interaccion','.interaccion reaccionar on','.interaccion reaccionar off','.interaccion leer on','.interaccion leer off','.interaccion ia on','.interaccion ia off',{seccion:'BOTONES'},'.botones','.botones on','.botones off','.botones estado','.botones menu on','.botones menu off','.botones descargas on','.botones descargas off','.botones prueba',{seccion:'GRUPO OFICIAL'},'.grupooficial ID',{seccion:'EDITOR'},'.editoradmin','.editorpriv','.editorgrup'],
 acceso:['.limitepriv','.limitepriv estado','.limitepriv on','.limitepriv off','.limitepriv 10','.limitepriv reset confirmar'],
 descargas:['.descargasadmin','.descargasadmin estado','.descargasadmin cola on','.descargasadmin cola off','.descargasadmin proteccion on','.descargasadmin proteccion off','.descargasadmin limites cpu 80','.descargasadmin limites ram 85','.descargasadmin pausa on','.descargasadmin pausa off','.descargasadmin cache','.descargasadmin limpiar','.reiniciardescargas'],
 ia:['.iaadmin','.iaadmin estado','.iaadmin modelos','.iaadmin modelo NOMBRE','.iaadmin modo auto','.iaadmin modo local','.iaadmin modo gemini','.iaadmin reiniciar','.ia>priv on','.ia>priv off','.ravenestado'],
 universo:['.universo on','.universo off','.universo estado','.evento texto','.regalar @usuario cantidad','.economia'],
 seguridad:['.seguridad','.seguridad estado','.seguridad usuarios','.seguridad bloquear NUMERO','.seguridad desbloquear NUMERO','.seguridad sesiones'],
 diagnostico:['.diagnostico','.escanear','.autoprueba','.monitor on','.monitor off','.pcestado'],
 reparacion:['.reparar datos confirmar','.reparar bot confirmar'],
 respaldos:['.backup datos','.backup bot','.backup restaurar NUMERO confirmar','.backup borrar NUMERO confirmar'],
 actualizaciones:['.actualizar','.actualizar estado','Instalar paquetes: terminal local'],
 estadisticas:['.stats','.exportarstats','.cache','.limpiarcache'],
 soporte:['.responder NUMERO mensaje']
};
// El editor conserva su catálogo completo. Estos controles son ejemplos válidos del parser de límites V1.3.1.
const editorOwnerFilas=()=>[{seccion:'EDITOR — SISTEMA'},'.editoradmin','.editoradmin diagnostico','.editoradmin on','.editoradmin off','.editoradmin pesadas on','.editoradmin pesadas off','.editoradmin ia on','.editoradmin ia off','.editoradmin mb 500','.editoradmin gb 1','.editoradmin minutos 60','.editoradmin limite ilimitado','.editoradmin periodo 24h','.editoradmin sesion 120',...['priv','grup'].flatMap(k=>[{seccion:k==='priv'?'EDITOR — PRIVADO':'EDITOR — GRUPOS'},...['',' ayuda',' on',' off',' mb 500',' gb 1',' gb 2',' minutos 60',' limite 100',' limite ilimitado',' periodo 24h',' sesion 120'].map(v=>'.editor'+k+v)])];
export function menuPublico(arg='',world=false){
 const a=arg.trim().toLowerCase();
 if(a==='bromas todo')return menuBromas({completo:true});
 if(a&&Object.hasOwn(publico,a))return listado(publico[a],'.menu');
 if(a==='todo')return [...Object.values(publico).map(x=>listado(x,'.menu',false,true)),marcoMenu('MÁS FUNCIONES',['🎮 .juegos',...(world?['🌐 .mundo']:[]),'📊 .estado','🎟️ .limitepriv','📖 .ayuda','🔐 .owner','↩️ .menu'])].join('\n');
 return marcoMenu('𝙍𝘼𝙑𝙀𝙉 𝙎𝙏𝙀𝙇𝙇𝘼',[
 ...grupoMenu('MULTIMEDIA',['descargas','busquedas','stickers','editor']),
 ...grupoMenu('INTELIGENCIA',['ia']),
 ...grupoMenu('COMUNIDAD',['grupos','admin','seguridad']),
 ...grupoMenu('ENTRETENIMIENTO',['bromas']),'🎮 .juegos',...(world?['🌐 .mundo']:[]),
 ...grupoMenu('SISTEMA',['herramientas','proyecto']),'📊 .estado','🎟️ .limitepriv','📖 .ayuda','🔐 .owner','📚 .menutodo'],'Prefijos: . / #');
}
export function menuOwner(arg=''){
 const a=arg.trim().toLowerCase();
 if(a&&Object.hasOwn(privadoOwner,a))return listado(privadoOwner[a],'.owner',true);
 if(a==='todo')return [...Object.entries(privadoOwner).map(([k,x])=>marcoMenu(tituloMenu('OWNER — '+x.titulo),[...ownerVisible[k],{seccion:'COMPATIBILIDAD'},...new Set(x.filas.flatMap(([cmd])=>cmd.split(/\s+\/\s+(?=\.)/)).filter(cmd=>!ownerVisible[k].includes(cmd))) ])),marcoMenu(tituloMenu('EDITOR — OWNER'),editorOwnerFilas())].join('\n');
 return marcoMenu('𝙊𝙒𝙉𝙀𝙍',[
 {seccion:'CONTROL'},'⚙️ .ownercontrol','🎟️ .owneracceso','📥 .ownerdescargas','🧠 .owneria','🛡️ .ownerseguridad',
 {seccion:'MULTIMEDIA'},'🎬 .editoradmin','⚙️ .editorpriv','⚙️ .editorgrup',
 {seccion:'COMUNIDAD'},'🎮 .owneruniverso',
 {seccion:'SISTEMA'},'🖥️ .ownerdiagnostico','🔧 .ownerreparacion','💾 .ownerrespaldos','🔄 .owneractualizaciones','📊 .ownerestadisticas','📩 .ownersoporte','📚 .ownertodo','🔒 .owner off']);
}
const titulosMenu=new Set(['𝙍𝘼𝙑𝙀𝙉 𝙎𝙏𝙀𝙇𝙇𝘼','𝙊𝙒𝙉𝙀𝙍','𝙐𝙉𝙄𝙑𝙀𝙍𝙎𝙊 𝙍𝘼𝙑𝙀𝙉','MÁS FUNCIONES',...Object.values(publico).map(c=>tituloMenu(c.titulo)),...Object.values(privadoOwner).map(c=>tituloMenu('OWNER — '+c.titulo)),...Object.values(categorias).map(c=>tituloMenu(c[1])),tituloMenu('RAVEN GUARD'),tituloMenu('AYUDA')]);
export function esMenuFinal(texto){const s=String(texto||'').replace(/^👑 Modo OWNER activado solo para este usuario\.\n\n/,'');const m=s.match(/^╭─「 (.+) 」\n(?:│ |├─「 )/);return Boolean(m&&titulosMenu.has(m[1])&&s.includes('\n╰─'))}
function dist(a,b){const d=Array.from({length:a.length+1},()=>Array(b.length+1).fill(0));for(let i=0;i<=a.length;i++)d[i][0]=i;for(let j=0;j<=b.length;j++)d[0][j]=j;for(let i=1;i<=a.length;i++)for(let j=1;j<=b.length;j++){d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]!==b[j-1]));if(i>1&&j>1&&a[i-1]===b[j-2]&&a[i-2]===b[j-1])d[i][j]=Math.min(d[i][j],d[i-2][j-2]+1)}return d[a.length][b.length]}
export function sugerir(comando,candidatos,prefijo='.'){const a=comando.slice(1).normalize('NFD').replace(/\p{M}/gu,'');if(a.length<2||a.length>64)return [];const limite=a.length<=4?1:a.length<=8?2:3;const ranking=[...new Set(candidatos)].map(c=>[c,dist(a,c.slice(1).normalize('NFD').replace(/\p{M}/gu,''))]).filter(([c,d])=>c!==comando&&d<=limite&&d/Math.max(a.length,c.length-1)<=.38).sort((x,y)=>x[1]-y[1]||x[0].localeCompare(y[0]));return ranking.filter(x=>x[1]===ranking[0]?.[1]).slice(0,3).map(([c])=>prefijo+c.slice(1))}
