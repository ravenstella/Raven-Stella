import {marcoMenu,subMenu} from '../raven-comandos/formato.mjs';
export const pokedex=[
 ['Bulbasaur','Planta','Común', 'Ivysaur',16],['Ivysaur','Planta','Raro','Venusaur',32],['Venusaur','Planta','Épico'],['Charmander','Fuego','Común','Charmeleon',16],['Charmeleon','Fuego','Raro','Charizard',36],['Charizard','Fuego','Épico'],['Squirtle','Agua','Común','Wartortle',16],['Wartortle','Agua','Raro','Blastoise',36],['Blastoise','Agua','Épico'],['Pikachu','Eléctrico','Poco común','Raichu',25],['Raichu','Eléctrico','Raro'],['Eevee','Normal','Poco común','Vaporeon',25],['Vaporeon','Agua','Raro'],['Magikarp','Agua','Común','Gyarados',20],['Gyarados','Agua','Épico'],['Gastly','Fantasma','Poco común','Haunter',25],['Haunter','Fantasma','Raro','Gengar',40],['Gengar','Fantasma','Épico'],['Dratini','Dragón','Raro','Dragonair',30],['Dragonair','Dragón','Épico','Dragonite',55],['Dragonite','Dragón','Épico'],['Lucario','Lucha','Épico'],['Mewtwo','Psíquico','Legendario'],['Rayquaza','Dragón','Legendario'],['Lugia','Psíquico','Legendario'],['Mew','Psíquico','Mítico'],['Celebi','Psíquico','Mítico']
];
export const rarezas=[['Común',50],['Poco común',25],['Raro',15],['Épico',7],['Legendario',2.5],['Mítico',.5]];
export const piratas=['Luffy','Zoro','Nami','Usopp','Sanji','Chopper','Robin','Franky','Brook','Jinbe','Law','Kid'];
export const frutas=[['Bara Bara no Mi','Paramecia','Separación'],['Mera Mera no Mi','Logia','Fuego'],['Goro Goro no Mi','Logia','Electricidad'],['Hie Hie no Mi','Logia','Hielo'],['Gura Gura no Mi','Paramecia','Terremotos'],['Ope Ope no Mi','Paramecia','Espacio']];
export const tienda={pokeball:[250,'Poké Ball'],superball:[750,'Super Ball'],masterball:[50000,'Master Ball'],pocion:[150,'Poción'],espada:[2500,'Espada'],armadura:[5000,'Armadura'],barco:[10000,'Barco'],mineral:[100,'Mineral'],pez:[70,'Pez']};
const filas=s=>s.trim().split('\n').map(l=>l.split('|'));
export const categorias={perfil:['👤','Perfil',filas(`.registrar|Crear personaje
.perfil|Consultar progreso
.cambiarperfil|Foto del perfil (responde a una imagen o sticker)
.cambiarperfil reset|Eliminar foto personalizada
.inventario|Consultar objetos
.logros|Ver logros`) ],economia:['💰','Economía',filas(`.trabajar|Ganar monedas
.diario|Recompensa diaria
.saldo|Consultar cartera
.banco|Consultar ahorros
.depositar 500|Guardar monedas
.retirar 500|Retirar monedas
.transferir @usuario 500|Enviar monedas
.minar|Extraer minerales
.pescar|Capturar peces`)],casino:['🎰','Casino',filas(`.casino|Ver reglas y modalidades
.casino ruleta rojo 100|Ruleta virtual (rojo, negro o verde)
.casino slots 100|Tragamonedas virtuales
.casino dados 3 100|Adivinar un dado de 1 a 6
.casino estado|Saldo y límite diario`)],pokemon:['🔴','Pokémon',filas(`.cazar|Encontrar Pokémon (.cazar salir para abandonar)
.capturar pokeball|Intentar captura (pokeball, superball, masterball)
.pokemon|Ver colección e identificadores
.entrenar 1|Entrenar Pokémon número 1
.evolucionar 1|Evolucionar si cumple el nivel
.combate @usuario 1|Desafiar con Pokémon 1
.combate aceptar 1|Aceptar con Pokémon 1
.intercambiar @usuario 1 2|Ofrecer tu Pokémon 1 por su Pokémon 2
.intercambiar aceptar|Aceptar oferta recibida
.curar 1|Usar una poción`) ],piratas:['🏴‍☠️','Piratas',filas(`.pirata|Perfil pirata
.tripulacion crear Fantasma|Crear tripulación
.tripulacion|Ver tripulación
.reclutar|Reclutar personaje
.barco|Ver barco
.navegar|Explorar islas
.fruta|Buscar fruta del diablo
.comerfruta|Consumir fruta encontrada
.tesoro|Buscar tesoros
.batalla|Combatir enemigos
.recompensa|Consultar recompensa pirata`) ],comercio:['🛒','Comercio',filas(`.tienda|Ver productos y precios
.comprar pokeball 2|Comprar objetos
.vender pez 2|Vender objetos
.subasta vender pez 2 200|Publicar lote por 200 monedas
.subasta|Consultar lotes
.subasta comprar ID|Comprar lote
.subasta cancelar ID|Recuperar tu lote
.propiedades|Ver propiedades
.comprarcasa|Comprar casa (20000 monedas)`) ],aventuras:['⚔️','Aventuras',filas(`.mision|Completar misión
.mazmorra|Explorar mazmorra
.jefe|Enfrentar jefe`) ],competicion:['🏆','Competición',filas(`.clan crear Eclipse|Crear clan
.clan unirse Eclipse|Unirse a clan
.clan salir|Salir del clan
.clan|Ver clan
.ranking|Clasificación por experiencia
.logros|Logros`) ]};
export const comandosJuego=[...new Set(['.juegos',...Object.values(categorias).flatMap(c=>c[2].map(r=>r[0].split(' ')[0]))])];
export const comandosOwner=['.universo','.evento','.regalar'];
export function menuJuego(arg=''){const a=arg.trim().toLowerCase();const render=(c,manual=false)=>subMenu(c[1],c[2],c[0],'.juegos','.juegostodo',{manual});if(a==='casino')return menuCasino();if(a==='todo')return Object.values(categorias).map(c=>render(c,true)).join('\n');if(Object.hasOwn(categorias,a))return render(categorias[a]);return marcoMenu('𝙐𝙉𝙄𝙑𝙀𝙍𝙎𝙊 𝙍𝘼𝙑𝙀𝙉',['👤 .registrar','📋 .perfil','🖼️ .cambiarperfil','🎒 .inventario',{seccion:'𝗘𝗫𝗣𝗟𝗢𝗥𝗔'},...Object.entries(categorias).filter(([k])=>k!=='perfil').map(([k,c])=>`${c[0]} .juegos${k}`),'📚 .juegostodo','↩️ .menu'])}

export function menuCasino(){return marcoMenu('🎰 CASINO RAVEN',['.casino ruleta rojo 100','.casino slots 100','.casino dados 3 100','.casino estado',{seccion:'REGLAS'},'Solo monedas virtuales, sin dinero real.','Apuesta: 10–500 monedas de cartera.','Máximo: 10 jugadas por día UTC.','Pausa: 10 segundos entre jugadas.','Ruleta: rojo/negro 2x, verde 36x.','Slots: triple 20x, pareja 1x.','Dados: acierto 5x.','Multiplicadores incluyen la apuesta.','↩️ .juegos'])}
