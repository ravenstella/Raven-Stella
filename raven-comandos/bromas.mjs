import fs from 'node:fs/promises';
import path from 'node:path';
import {marcoMenu,tituloMenu} from './formato.mjs';
export const secciones=[
 ['💔 RELACIONES','topparejas topcornudos topinfieles topsimps topcelosos toptoxicos topromanticos topenamorados topfriendzone topconquistadores'],
 ['🗿 PERSONALIDADES','topnpc topsigma topfacheros topdramaticos tophumildes toplocos topmisteriosos topbromistas topserios topcreativos'],
 ['🎮 GAMERS','topmancos toppro toptryhard topcamperos topnoobs topinmortales topleyendas topcarreados topcampeones topragequit'],
 ['💀 CAOS','topchismosos topfantasmas topmillonarios topdormidos topflojos topvillanos toptraidores topmemes topperdidos topdistraidos'],
 ['🌈 DIVERSIDAD','topgays toplesbianas toppansexual topbisexuales'],
 ['📱 MUNDO DIGITAL','topstreamers topeditores topprogramadores topstickers toptiktokers topvirales topafk topbots topemojis topcracks'],
 ['🌎 VIDA COTIDIANA','topnocturnos topmadrugadores topcocineros topglotones topcafeteros topviajeros topmusicales topcinefilos topbailarines topdeportistas'],
 ['💞 INTERACCIONES','parejas coger besar abrazo casar divorcio cachetada compatibilidad saludar aplaudir felicitar bailar retar perdonar agradecer chocar'],
 ['⚡ PROBABILIDADES','iq sigma suerte aura poder karma energia carisma destino estilo'],
 ['🔮 SIMULACIONES','juicio misionbroma multiverso alien apocalipsis historia noticia vs villano retobroma']
].map(([t,c])=>[t,c.split(' ')]);
export const comandosBromas=new Set(secciones.flatMap(([,c])=>c.map(x=>'.'+x)));
const alias={'.topgay':'.topgays','.toplesbiana':'.toplesbianas'};
export const esBroma=c=>comandosBromas.has(c)||Object.hasOwn(alias,c);
// Solo se reduce la vista rápida: secciones, comandos y alias del motor quedan intactos.
const bromasRapidas=new Set('topparejas topcornudos topromanticos topnpc topsigma topfacheros topmisteriosos topmancos toppro topnoobs topchismosos topmillonarios topmemes topeditores topvirales topnocturnos topmusicales parejas besar abrazo compatibilidad iq suerte aura karma juicio multiverso'.split(' '));
export function menuBromas({completo=false}={}){return marcoMenu(tituloMenu('MENÚ DE BROMAS'),[...secciones.flatMap(([t,c])=>{const v=completo?c:c.filter(x=>bromasRapidas.has(x));return v.length?[{seccion:t},...v.map(x=>'.'+x)]:[]}),'.topnpc 5','Máximo: 10 por ranking',...(completo?[]:['📚 .menu bromas todo']),'↩️ .menu'])}
const sensibles=new Set('topcornudos topinfieles topcelosos toptoxicos toptraidores topgays toplesbianas toppansexual topbisexuales'.split(' '));
const mezclar=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));const pick=a=>a[rnd(0,a.length-1)];
const humor = {
 "topparejas": [
  "parejas inventadas",
  "Ya se armó la pinche novela.|Ni el guionista sabe cómo acabó esto."
 ],
 "topcornudos": [
  "cuernos de personajes inventados",
  "Tremenda antena, agarra hasta canales de Guatemala.|Esos cuernos necesitan permiso de construcción."
 ],
 "topinfieles": [
  "telenovela de personajes inventados",
  "Qué pinche novela, ni las excusas caben en el guion.|Aquí nadie sabe en qué capítulo anda."
 ],
 "topsimps": [
  "exageraciones románticas",
  "Un visto y ya anda escribiendo poemas.|Tanto amor y ni un pinche hola."
 ],
 "topcelosos": [
  "celos de personajes inventados",
  "Hasta el punto verde tiene que dar explicaciones.|Qué drama por una pinche notificación."
 ],
 "toptoxicos": [
  "drama de personajes inventados",
  "Ni con tres mascarillas se aguanta esta novela.|Tanto drama que hasta el control remoto se esconde."
 ],
 "topromanticos": [
  "romanticismo exagerado",
  "Ya trae flores hasta para el buzón.|Se enamoró hasta de la voz del GPS."
 ],
 "topenamorados": [
  "enamoramientos de comedia",
  "Mariposas en el estómago y cero neuronas disponibles.|Ya escogió la canción para la boda."
 ],
 "topfriendzone": [
  "amistad y amor no correspondido",
  "Le dieron el pase VIP a la amistad.|Tanto corazón y acabó con un gracias, bro."
 ],
 "topconquistadores": [
  "coqueteo de comedia",
  "Trae más labia que vendedor de feria.|Ni el espejo se salva de sus piropos."
 ],
 "topnpc": [
  "personajes NPC y diálogos de videojuego",
  "Este cabrón todavía está cargando el diálogo.|Tres frases disponibles y dos son hola."
 ],
 "topsigma": [
  "aura y actitud sigma",
  "Este desgraciado trae aura hasta en las chanclas.|Ni se despeina, el cabrón."
 ],
 "topfacheros": [
  "estilo y apariencia de comedia",
  "Hasta con pijama presume la facha.|Ni el espejo quiere competir."
 ],
 "topdramaticos": [
  "drama exagerado",
  "Se le cayó una tortilla y empezó a llorar en tres actos.|Por un visto ya escribió ocho capítulos."
 ],
 "tophumildes": [
  "humildad exagerada",
  "Presume que no presume, qué cabrón.|Tiene corona imaginaria y sigue usando chanclas."
 ],
 "toplocos": [
  "situaciones absurdas",
  "Se le ocurrió freír hielo, no mames.|Su plan tiene menos sentido que un tenedor para sopa."
 ],
 "topmisteriosos": [
  "misterio y secretos ficticios",
  "Ni su sombra sabe adónde va.|Responde con puntos suspensivos hasta para pedir tacos."
 ],
 "topbromistas": [
  "chistes y bromas",
  "Este cabrón convierte hasta el recibo de luz en meme.|El chiste era malo y aun así me reí."
 ],
 "topserios": [
  "seriedad exagerada",
  "Ni viendo un perro en patineta suelta la risa.|Trae cara de lunes desde el domingo."
 ],
 "topcreativos": [
  "ideas creativas absurdas",
  "Hizo una obra maestra con cinta y una papa.|Inventó un paraguas para los peces."
 ],
 "topmancos": [
  "errores graciosos de videojuegos",
  "Perdió contra el pinche tutorial.|Hasta el mando pide cambio de jugador."
 ],
 "toppro": [
  "habilidad en videojuegos",
  "Juega con los ojos cerrados y todavía gana.|Qué cabrón, ni necesita mirar el mapa."
 ],
 "toptryhard": [
  "esfuerzo exagerado en juegos",
  "Suda hasta en el menú de inicio.|Se toma el tutorial como final mundial."
 ],
 "topcamperos": [
  "jugadores que se esconden",
  "Ya puso casa y buzón en esa esquina.|Lleva tanto rato quieto que le salió musgo."
 ],
 "topnoobs": [
  "principiantes de videojuegos",
  "Confundió saltar con cerrar el juego.|El tutorial le pidió que volviera mañana."
 ],
 "topinmortales": [
  "supervivencia ficticia en juegos",
  "Le cae un meteorito y sigue jugando.|Tiene más vidas que un gato con seguro."
 ],
 "topleyendas": [
  "hazañas de videojuegos",
  "Le deberían poner estatua en el lobby.|Ese cabrón juega hasta con el mando desconectado."
 ],
 "topcarreados": [
  "jugadores llevados por su equipo",
  "El equipo ya le cobra transporte.|Ganó sin saber dónde estaba el objetivo."
 ],
 "topcampeones": [
  "victorias de videojuegos",
  "Ya no le caben los trofeos en la repisa.|El cabrón llegó con música de campeón."
 ],
 "topragequit": [
  "enfados en videojuegos",
  "El botón de salir tiene desgaste profesional.|Se enojó hasta con la pantalla de carga."
 ],
 "topchismosos": [
  "chismes absurdos",
  "Se entera del chisme antes del pinche desayuno.|Trae más noticias que la radio."
 ],
 "topfantasmas": [
  "usuarios ausentes",
  "Aparece una vez cada tres eclipses.|Hasta su notificación tiene telarañas."
 ],
 "topmillonarios": [
  "fortunas imaginarias",
  "Tiene tanto dinero de mentira que compra el aire.|El banco imaginario le pide prestado."
 ],
 "topdormidos": [
  "sueño y pereza",
  "Se durmió hasta esperando que cargara la alarma.|Ronca tan fuerte que parece una moto sin escape."
 ],
 "topflojos": [
  "pereza",
  "Le da hueva hasta cambiar de lado en la cama.|Se cansó de pensar en levantarse."
 ],
 "topvillanos": [
  "villanos ficticios de caricatura",
  "Su plan malvado es esconder el control remoto.|Qué desgraciado, se comió la última tortilla."
 ],
 "toptraidores": [
  "giros de guion ficticios",
  "Vendió el secreto por una bolsa de papitas.|Pinche giro de novela, nadie lo vio venir."
 ],
 "topmemes": [
  "memes absurdos",
  "Hasta el recibo del agua lo vuelve meme.|Tiene un sticker para cada pinche ocasión."
 ],
 "topperdidos": [
  "perderse de forma absurda",
  "Se perdió buscando la salida del menú.|El GPS ya le dijo que se las arregle solo."
 ],
 "topdistraidos": [
  "distracciones graciosas",
  "Fue por agua y regresó con una cuchara.|Se olvidó de lo que iba a olvidar."
 ],
 "topgays": [
  "celebración ficticia de diversidad",
  "Que no falte el confeti, carajo.|La fiesta tiene colores para aventar al aire."
 ],
 "toplesbianas": [
  "celebración ficticia de diversidad",
  "Se armó la fiesta con todo y confeti.|Que suene la música, carajo."
 ],
 "toppansexual": [
  "celebración ficticia de diversidad",
  "Hay más colores que en una caja de crayones.|El confeti salió hasta por las ventanas."
 ],
 "topbisexuales": [
  "celebración ficticia de diversidad",
  "Tremenda fiesta de colores.|Que no se acabe el pinche confeti."
 ],
 "topstreamers": [
  "transmisiones en directo",
  "Tiene directo hasta para lavar los platos.|Se le cayó el micro y lo llamó contenido."
 ],
 "topeditores": [
  "edición de video",
  "Le puso transición hasta al desayuno.|Treinta capas para mover una pinche letra."
 ],
 "topprogramadores": [
  "programación y errores",
  "Arregló un bug y salieron cinco, no mames.|El punto y coma le arruinó la tarde."
 ],
 "topstickers": [
  "stickers",
  "Tiene un sticker hasta para cuando se tira un pedo.|Su teclado ya no conoce las letras."
 ],
 "toptiktokers": [
  "videos cortos",
  "Graba hasta cuando se le quema el pan.|Le puso música dramática a una cebolla."
 ],
 "topvirales": [
  "videos virales ficticios",
  "Estornudó y ya tiene edición con música épica.|El meme salió hasta en la cocina."
 ],
 "topafk": [
  "ausencias en videojuegos",
  "Se fue por agua hace tres partidas.|Su silla juega mejor mientras está fuera."
 ],
 "topbots": [
  "robots y automatización",
  "Necesita reinicio hasta para decir hola.|Se quedó pensando por una pinche coma."
 ],
 "topemojis": [
  "emojis",
  "Escribe una novela y no usa ni una letra.|Su teclado parece zoológico."
 ],
 "topcracks": [
  "habilidad exagerada",
  "Resuelve todo con cinta, suerte y dos tacos.|Hasta improvisando le sale bien, el cabrón."
 ],
 "topnocturnos": [
  "vida nocturna",
  "A las tres de la mañana anda buscando qué comer.|La almohada ya le puso una queja."
 ],
 "topmadrugadores": [
  "levantarse temprano",
  "Se levanta antes que el pinche gallo.|Hasta el sol le pide cinco minutos."
 ],
 "topcocineros": [
  "cocina y comida",
  "Quemó el agua, qué pinche talento.|El humo de la cocina parecía señal de auxilio."
 ],
 "topglotones": [
  "apetito exagerado",
  "Abrió el refri y desapareció media cena.|Comió tanto que hasta la silla crujió."
 ],
 "topcafeteros": [
  "café",
  "Ya le sale café por las orejas.|Sin café no carga ni el saludo."
 ],
 "topviajeros": [
  "viajes absurdos",
  "Empacó tres maletas para ir a la esquina.|Se fue de paseo y olvidó los zapatos."
 ],
 "topmusicales": [
  "música",
  "Le puso banda sonora hasta al pedo que se tiró.|Canta en la ducha como si cobrara entrada."
 ],
 "topcinefilos": [
  "películas",
  "Vio una película y se cree director, el cabrón.|Le puso final alternativo hasta a su desayuno."
 ],
 "topbailarines": [
  "baile",
  "Los pies iban para lados distintos, no mames.|Baila como si pisara un Lego."
 ],
 "topdeportistas": [
  "deporte",
  "Corrió por el autobús y ya se siente atleta.|Hasta el calentamiento tiene calentamiento."
 ],
 "parejas": [
  "parejas de personajes inventados",
  "Ya quiero ver el pinche capítulo dos.|Que alguien pida las palomitas."
 ],
 "coger": [
  "picardía y doble sentido no explícito, sin atribuir actos sexuales a nadie",
  "Uy, qué indirecta, hasta el teclado se sonrojó.|Mucho coqueteo y ni una flor, carajo.|Esa indirecta venía sin frenos.|El chiste trae doble fondo, no mames."
 ],
 "besar": [
  "besos virtuales y coqueteo ligero",
  "Tremendo besote, cabrón.|Hasta se escuchó el muac.|Ya llegó el romanticismo sin aviso."
 ],
 "abrazo": [
  "abrazos virtuales",
  "Abrazo de oso, no de pinche maniquí.|Con tanto cariño hasta crujió la silla."
 ],
 "casar": [
  "bodas imaginarias de comedia",
  "Que no falten los tacos en la boda.|Falta el pinche pastel y ya hay novela."
 ],
 "divorcio": [
  "divorcios de telenovela",
  "Se acabó la pinche novela.|¿Y quién se queda con los tacos?"
 ],
 "cachetada": [
  "golpes de caricatura",
  "Hasta el sombrero salió volando.|Le sonó el Windows de caricatura."
 ],
 "compatibilidad": [
  "compatibilidad ficticia",
  "Ni una pareja de calcetines combina tanto.|Las matemáticas también tienen chismes."
 ],
 "saludar": [
  "saludos",
  "Un pinche hola no cuesta nada.|Saludos hasta con la chancla puesta."
 ],
 "aplaudir": [
  "aplausos",
  "Hasta las palmas pidieron descanso.|Bravo, carajo, bravo."
 ],
 "felicitar": [
  "felicitaciones",
  "Que alguien traiga el pinche pastel.|Eso merece hasta una tortilla extra."
 ],
 "bailar": [
  "baile virtual",
  "Que no se pisen las chanclas.|A mover el esqueleto, carajo."
 ],
 "retar": [
  "retos amistosos",
  "A ver quién se raja primero.|Que empiece el pinche desafío."
 ],
 "perdonar": [
  "perdón de comedia",
  "Se acabó el pinche drama.|Ya pueden compartir las papitas."
 ],
 "agradecer": [
  "agradecimiento",
  "Se agradece, carajo.|Eso merece un taco de premio."
 ],
 "chocar": [
  "chocar los cinco",
  "Sonó como chancla contra el piso.|Cinco bien dados, carajo."
 ],
 "iq": [
  "inteligencia ficticia",
  "Hasta la calculadora pidió ayuda.|Se le calentó la pinche calculadora."
 ],
 "sigma": [
  "aura sigma",
  "Tanta aura y todavía usa chanclas.|Qué pinche presencia."
 ],
 "suerte": [
  "suerte ficticia",
  "A ver si también encuentra dinero en el pantalón.|Hoy ni se le cae el taco."
 ],
 "aura": [
  "aura ficticia",
  "Hasta las moscas piden permiso para pasar.|Tanta aura que ni el polvo se acerca."
 ],
 "poder": [
  "superpoderes ficticios",
  "Con ese poder hasta abre frascos sin ayuda.|Que no lo use para quemar los tacos."
 ],
 "karma": [
  "karma ficticio",
  "El destino también guarda recibos, carajo.|Hasta la chancla tiene memoria."
 ],
 "energia": [
  "energía ficticia",
  "Con eso prende tres licuadoras.|Ni el café sabe cómo competir."
 ],
 "carisma": [
  "carisma ficticio",
  "Hasta el perro le prestó atención.|Trae más labia que vendedor de feria."
 ],
 "destino": [
  "destino imaginario",
  "El futuro viene con tacos, carajo.|Que no se le olvide cargar el celular."
 ],
 "estilo": [
  "estilo ficticio",
  "Hasta las chanclas combinan.|Facha de domingo con presupuesto de lunes."
 ],
 "juicio": [
  "tribunal absurdo",
  "El juez pidió tacos antes de dictar sentencia.|El testigo llegó con diarrea de nervios."
 ],
 "misionbroma": [
  "misiones absurdas",
  "Que no se le olvide el papel de baño.|La misión no incluye seguro contra pedos."
 ],
 "multiverso": [
  "universos alternativos",
  "En otro universo la sopa se come con tenedor.|En otra dimensión el pedo huele a rosas."
 ],
 "alien": [
  "extraterrestres ficticios",
  "El alien probó un taco y pidió ciudadanía.|Llegó buscando el baño, no la Tierra."
 ],
 "apocalipsis": [
  "apocalipsis imaginarios",
  "Se acabó el papel de baño antes que el mundo.|Sobrevivir con frijoles fue una mala idea."
 ],
 "historia": [
  "historia inventada",
  "El protagonista abrió la puerta equivocada del baño.|Todo comenzó con un pedo sospechoso."
 ],
 "noticia": [
  "noticias absurdas inventadas",
  "Última hora: un pedo evacuó una cocina.|Se investiga una tortilla desaparecida."
 ],
 "vs": [
  "batallas ficticias",
  "La pelea se detuvo por un pedo sospechoso.|Hasta las chanclas salieron volando."
 ],
 "villano": [
  "villanos de caricatura",
  "Su arma secreta era un frijol sospechoso.|El plan malvado se fue por el excusado."
 ],
 "retobroma": [
  "retos absurdos",
  "A ver quién aguanta la risa, carajo.|El premio es una pinche tortilla."
 ]
};
const temas=Object.fromEntries(Object.entries(humor).map(([k,v])=>[k,v[0]]));
const normal=s=>String(s).normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]/gu,'');
const valida=s=>typeof s==='string'&&s.length>=8&&s.length<=130&&!/[\r\n@<>]|https?:|\d{6,}|\b(?:maric\w*|viol[ae]\w*|matar|suicid\w*|semen|penetr\w*|follar|put[oa]s?)\b/i.test(s)&&s.split(/\s+/).length<=22;
const nombre=k=>k.startsWith('top')?'TOP '+k.slice(3).toUpperCase():k.toUpperCase();
const mencion=id=>'@'+id.split('@')[0];
const acciones={abrazo:'envía un abrazo virtual',saludar:'envía un saludo',aplaudir:'aplaude',felicitar:'felicita',bailar:'invita a bailar',retar:'lanza un desafío amistoso',perdonar:'perdona en la escena ficticia',agradecer:'agradece',chocar:'choca los cinco',cachetada:'activa una escena de caricatura'};
export function crearBromas(dir){
 const archivo=path.join(dir,'bromas-raven.json');let estado,cola=Promise.resolve();const activos=new Set(),ultimo=new Map();
 const trans=fn=>{const p=cola.catch(()=>{}).then(async()=>{if(!estado){try{estado=JSON.parse(await fs.readFile(archivo,'utf8'))}catch(e){if(e.code!=='ENOENT')throw e;estado={}}}return fn()});cola=p;return p};
 const grupo=chat=>estado[chat]??={hist:{},bolsas:{},firmas:{},propuestas:{},parejas:{}};
 async function guardar(){await fs.mkdir(dir,{recursive:true});const tmp=archivo+'.tmp';await fs.writeFile(tmp,JSON.stringify(estado));await fs.rename(tmp,archivo)}
 async function ejecutar({chat,id,comando,arg='',miembros=[],targets=[],botId='',ia,enviar}){
  const k=(alias[comando]||comando).slice(1),op=arg.trim(),send=text=>enviar({text});
  if(!chat.endsWith('@g.us'))return send('Esta función se usa en grupos.');
  if(!esBroma(comando))return null;
  if(activos.has(chat))return send('💀 Hay una broma en curso. Intenta en unos segundos.');
  const llave=chat+'|'+id,ahora=Date.now();if(ahora-(ultimo.get(llave)||0)<2500)return send('💀 Espera unos segundos antes de repetir.');ultimo.set(llave,ahora);if(ultimo.size>5000)for(const [x,t] of ultimo)if(ahora-t>60000)ultimo.delete(x);
  activos.add(chat);try{
   const elegibles=[...new Set(miembros.map(x=>typeof x==='string'?x:x.id))];const objetivos=[...new Set(targets)].filter(x=>elegibles.includes(x));
   const target=objetivos[0],esBot=Boolean(botId&&target===botId),esTop=k.startsWith('top'),parejaTop=k==='topparejas';let lineas=[],mentions=[],firma='';
   const usar=(ids)=>{mentions.push(...ids);return ids.map(x=>x===botId?mencion(x)+' (Raven)':mencion(x))};
   const ficticios=['Espectro','Pixel','Nexo','Sombra','Cosmo','Glitch','Nova','Eco','Titán','Vector'];
   if(esTop){
    const n=op&&/^\d+$/.test(op)?Number(op):5;
    if((op&&!/^\d+$/.test(op)&&!objetivos.length)||n<1||n>10)return send(`Uso: .${k} 1–10`);
    if(objetivos.length>1&&!parejaTop)return send('Menciona a una sola persona.');
    if((sensibles.has(k)||parejaTop)&&esBot){lineas=[k==='topparejas'?'Mi pareja ideal es una buena conexión a internet.':sensibles.has(k)&&/^top(?:gays|lesbianas|pansexual|bisexuales)$/.test(k)?'🌈 Soy código, cabrón. ¡Mis circuitos tienen todos los colores!':'JAJA, ni vida privada tengo: soy un bot.'];}
    else if(sensibles.has(k)||parejaTop){const lista=mezclar(ficticios);const scores=mezclar(Array.from({length:101},(_,i)=>i)).slice(0,n).sort((a,b)=>b-a);lineas=scores.map((p,i)=>`${i+1}. ${parejaTop?lista[i]+' + Personaje '+(i+1):lista[i]} — ${p}%`);firma=lineas.join('|')}
    else{const lista=target?[target]:mezclar(elegibles).slice(0,n);if(!lista.length)return send('No hay participantes disponibles.');const anterior=await trans(()=>grupo(chat).firmas[k]);if(lista.length>1&&lista.join('|')===anterior)[lista[0],lista[1]]=[lista[1],lista[0]];const puntos=mezclar(Array.from({length:101},(_,i)=>i)).slice(0,lista.length).sort((a,b)=>b-a);lineas=usar(lista).map((x,i)=>`${['🥇','🥈','🥉'][i]||`${i+1}.`} ${x} — ${puntos[i]}%`);firma=lista.join('|')}
   }else if(k==='parejas'){lineas=['Personaje '+pick(ficticios)+' + Personaje '+pick(ficticios),`Compatibilidad ficticia: ${rnd(0,100)}%`]}
   else if(k==='coger'){if(objetivos.length>1)return send('Menciona a una sola persona.');lineas=[target&&target!==id?`😏 ${usar([id])[0]} le lanzó una indirecta a ${usar([target])[0]}.`:'😏 Aquí alguien anda con ganas de coquetear.']}
   else if(k==='compatibilidad'){lineas=['Personaje A + Personaje B',`Compatibilidad ficticia: ${rnd(0,100)}%`]}
   else if(k==='besar'||k==='casar'){
     if(!target||target===id||objetivos.length!==1)return send(`Menciona a otro miembro o responde a su mensaje con .${k}.`);
     const ns=usar([id,target]);
     lineas=[k==='besar'?`💋 ${ns[0]} le lanzó un beso virtual a ${ns[1]}.`:`💍 ${ns[0]} imaginó una boda de comedia con ${ns[1]}.`];
   }else if(k==='divorcio'){
     if(objetivos.length>1||target===id)return send('Menciona a otro miembro o responde a su mensaje con .divorcio.');
     const otro=await trans(async()=>{const g=grupo(chat),pareja=g.parejas[id];if(!pareja||target&&target!==pareja)return '';delete g.parejas[id];if(g.parejas[pareja]===id)delete g.parejas[pareja];await guardar();return pareja});
     if(otro){lineas=['💔 Matrimonio ficticio finalizado.']}
     else if(target){const ns=usar([id,target]);lineas=[`💔 ${ns[0]} imaginó una escena de divorcio de telenovela con ${ns[1]}.`]}
     else{lineas=['💔 Se terminó una telenovela imaginaria.']}
   }
   else if(acciones[k]){if(!target||target===id||objetivos.length!==1)return send(`Menciona a alguien o responde a su mensaje con .${k}.`);lineas=[`${usar([id])[0]} ${acciones[k]} a ${usar([target])[0]}.`]}
   else if(secciones[8][1].includes(k)){if(objetivos.length>1)return send('Menciona a una sola persona.');const quien=target||id;lineas=[usar([quien])[0],k==='iq'?`${rnd(50,200)} IQ ficticio`:k==='aura'?`Aura: ${rnd(100,99999)}`:k==='poder'?`Superpoder: ${pick(['Control del tiempo','Teletransporte','Escudo de memes','Velocidad cósmica','Invisibilidad'])}`:k==='destino'?`Futuro imaginario: ${pick(['Piloto estelar','Explorador digital','Arquitecto de universos','Guardián del WiFi'])}`:`${nombre(k)}: ${rnd(0,100)}%`]}
   else if(k==='vs'){const ids=objetivos.length===2?objetivos:target?[id,target]:[];if(ids.length!==2||ids[0]===ids[1])return send('Uso: .vs @usuario (o dos menciones)');const scores=[rnd(1,9999),rnd(1,9999)];const ns=usar(ids);lineas=[`${ns[0]} — ${scores[0]} poder`,`${ns[1]} — ${scores[1]} poder`,scores[0]===scores[1]?'Empate ficticio':`🏆 Ganador ficticio: ${ns[scores[0]>scores[1]?0:1]}`]}
   else {const eventos={juicio:['El tribunal de los memes','Delito imaginario: '+pick(['robar una pizza','esconder el control remoto','enviar el mismo meme diez veces','terminarse las papitas']),'Sentencia ficticia: '+pick(['ordenar la colección de stickers','cocinar tacos para el jurado','bailar con una escoba','pedir disculpas a la última tortilla'])],misionbroma:['Misión secreta',pick(['Encuentra el meme más absurdo del día','Inventa un nombre para una nave de papel','Describe una película usando tres emojis','Crea un chiste sobre una tortilla'])],multiverso:['Universo '+rnd(1,9999),'Identidad: '+pick(['guardián interdimensional','piloto de una nave de tacos','detective de planetas','mecánico de agujeros negros'])],alien:['Planeta '+pick(ficticios),'Especie ficticia: '+pick(['explorador cósmico','robot de otra galaxia','viajero espacial','ser de cristal'])],apocalipsis:['Escenario ficticio: '+(/zombies/i.test(op)?'zombis':/robots/i.test(op)?'robots':pick(['robots','pingüinos gigantes','apagón cósmico'])),'Objetivo: '+pick(['recuperar el WiFi','rescatar la última pizza','hallar una radio','encontrar un refugio de cartón'])],historia:[/terror/i.test(op)?'Una sombra apareció en el servidor.':'Un robot encontró una pizza intergaláctica.','El protagonista abrió una puerta hacia otro universo.'],noticia:['NOTICIA INVENTADA',pick(['Un robot logró sobrevivir cinco minutos sin WiFi.','Una tortilla fue elegida alcaldesa de una cocina.','Un gato abrió una escuela de siestas.','Una chancla ganó un concurso de velocidad.'])],villano:['Villano ficticio: '+pick(ficticios),'Plan: '+pick(['conquistar el reino de las pizzas','esconder todos los controles remotos','cambiar el café por jugo de tomate','declarar lunes el día de las siestas'])],retobroma:['Reto amistoso',pick(['Describe tu día con tres emojis.','Imita el sonido de un robot con texto.','Inventa un título para una película absurda.','Cuenta un chiste en seis palabras.'])]};lineas=eventos[k]||['Escena ficticia'];}
   const autoreferencias={topnpc:['¡Soy un pinche bot! ¿Qué esperabas?','Hasta mi saludo necesita código.','Tengo diálogos de sobra, cabrón.'],topmancos:['¡Ni manos tengo, pendejo!','Jugar sin manos tiene su mérito.','Mi mando es una línea de código.'],topsigma:['Hasta mis circuitos tienen aura.','Mis chanclas son virtuales, cabrón.'],besar:['Cuidado, que me vas a provocar un cortocircuito.','¡Hasta mis circuitos se pusieron rojos!'],abrazo:['Ven acá, cabrón. Abrazo digital.','Te mando un abrazo de 512 bits.'],coger:['Tranquilo, cabrón, que soy de código.','Ni cuerpo tengo y ya me andas coqueteando.'],casar:['¿Y quién va a pagar mi internet?','Mi anillo es un círculo de carga, JAJA.'],cachetada:['¡Cabrón, casi me reinicias!','Hasta se me movieron los bits.'],vs:['¿Contra mí? No me desconectes el WiFi.','¡A ver quién aguanta más rondas!'],topgays:['Mi código tiene todos los colores.','¡Que no falte el confeti digital!'],toplesbianas:['¡Confeti digital para todos!','Mis circuitos también celebran.'],toppansexual:['¡Tengo todos los colores en pantalla!','El confeti me llegó hasta la RAM.'],topbisexuales:['¡Que suene la música y llueva confeti!','Mis luces tienen todos los colores.']};
   const yoBroma=esBot||mentions.includes(botId)&&Boolean(botId);
   if(esBot&&acciones[k]){const propias={abrazo:'🫂 Recibí tu abrazo virtual.',saludar:'👋 ¡Qué onda, cabrón!',aplaudir:'👏 Gracias por los aplausos.',felicitar:'🎉 ¡Gracias, desgraciado!',bailar:'💃 Bailo con bits, no con pies.',retar:'⚔️ Acepto el reto ficticio.',perdonar:'🤝 Estamos en paz, cabrón.',agradecer:'🙏 De nada, cabrón.',chocar:'✋ Cinco bits chocados.',cachetada:'💀 ¡Casi me reinicias!'};lineas=[propias[k]];}
   if(esBot&&['besar','coger','casar','divorcio'].includes(k)){lineas=[{besar:'💋 Recibí tu beso virtual.',coger:'😏 Tranquilo, que soy de código.',casar:'💍 ¿Y quién paga mi internet en esta boda ficticia?',divorcio:'💔 Se acabó nuestra novela imaginaria.'}[k]];}
   if(yoBroma&&!autoreferencias[k]){const b=(humor[k]?.[1]||'Qué escena.').split('|');autoreferencias[k]=b.map(x=>'Me tocó participar. '+x);}
   const tema=(temas[k]||nombre(k))+(yoBroma?'. La broma incluye al propio bot Raven: habla en primera persona como bot; no atribuyas identidades a personas':'');const hist=await trans(()=>[...(grupo(chat).hist[k]||[])]);let frase='';if(ia)try{const f=String(await ia(tema,hist)||'').trim();if(valida(f)&&!hist.some(x=>normal(x)===normal(f)))frase=f}catch{}
   await trans(async()=>{const g=grupo(chat),h=g.hist[k]??=[];if(!frase||h.some(x=>normal(x)===normal(frase))){const base=(yoBroma&&autoreferencias[k]?autoreferencias[k]:(humor[k]?.[1]||'Qué pinche escena.').split('|'));
     const colas=['',' 😂',' 💀',' JAJA.',' No mames.',' Carajo.',' Y eso que era de broma.',' Qué escena, cabrón.'];
     const opciones=[...new Set(base.flatMap(x=>colas.map(y=>x+y)))].filter(valida);
     if(!opciones.length)opciones.push(...base);const libres=opciones.filter(x=>!h.includes(x));const ultima=h[h.length-1];frase=pick(libres.length?libres:opciones.filter(x=>x!==ultima).length?opciones.filter(x=>x!==ultima):opciones)}h.push(frase);g.hist[k]=h.slice(-40);if(firma)g.firmas[k]=firma;await guardar()});
   const pref=esTop?`${nombre(k)} · broma ficticia\n`:'';
   return enviar({text:`${pref}${lineas.join('\n')}\n${frase}`,mentions:[...new Set(mentions)]});
  }finally{activos.delete(chat)}
 }
 return {ejecutar};
}
