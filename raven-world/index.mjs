// Guardar como raven-world/index.mjs. Node 24+. Sin dependencias externas.
import { DatabaseSync } from 'node:sqlite';
import { mkdirSync, existsSync } from 'node:fs';
import { randomInt } from 'node:crypto';
import path from 'node:path';
const jobs={limpiador:[1,50],repartidor:[3,100],mecanico:[5,180],policia:[8,250],programador:[10,350],detective:[15,500],empresario:[20,800]};
const shop={escudo:[800,0],alarma:[1500,0],guardaespaldas:[5000,0],bicicleta:[250,0],moto:[3500,0],automovil:[12000,0],deportivo:[25000,0],helicoptero:[250000,0],jet:[1000000,0],apartamento:[15000,150],casa:[50000,500],mansion:[500000,5000],isla:[5000000,50000],cafeteria:[10000,100],restaurante:[35000,350],empresa:[150000,2000],corporacion:[2000000,25000],telefono:[500,0],reloj:[2500,0],diamante:[10000,0]};
const names=['Escudo','Alarma','Guardaespaldas','Bicicleta','Motocicleta','Automóvil','Deportivo','Helicóptero','Jet privado','Apartamento','Casa','Mansión','Isla privada','Cafetería','Restaurante','Empresa','Corporación','Teléfono','Reloj','Diamante'];
const keys=Object.keys(shop), fmt=n=>'$'+Number(n).toLocaleString('en-US'), norm=x=>String(x||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const packages=[[10,50],[50,240],[100,450],[250,1050],[500,2000],[1000,3800]];
const publicCommands='registrar perfil saldo ayuda historial diario banco depositar retirar enviar ricos tokens token precios trabajar empleos empleo nivel riesgo robar crimen carcel pescar minar trivia responder reto aceptar tienda objeto comprar vender inventario bienes cobrar misiones semana reclamar logros eventos'.split(' ');
const adminCommands='economia cobros ecoestado dar quitar dartokens quitartokens congelar descongelar cuenta precio paquete salario premio espera descuento evento ecostats ecolog ecobackup ecorestore ecotest'.split(' ');
export function worldCommand(cmd,arg=''){if(!String(cmd).startsWith('.'))return null;const c=cmd.replace(/^\./,'');if(c==='mundo'||c==='world')return /^(on|off)$/i.test(arg.trim())?'admin '+arg.trim():arg||'menu';if(adminCommands.includes(c))return 'admin '+c+' '+arg;if(publicCommands.includes(c))return c+' '+arg;return null;}

const questions=[['¿Cuánto es 7 × 8?','56','48','64'],['¿Capital de Guatemala?','Guatemala','Antigua','Quetzaltenango'],['¿Cuántos lados tiene un hexágono?','6','5','8'],['¿Planeta rojo?','Marte','Venus','Júpiter'],['¿Cuánto es 12 × 12?','144','124','134'],['¿Planeta más grande del sistema solar?','Júpiter','Saturno','Marte'],['¿Cuántos minutos tiene una hora?','60','100','30'],['¿Océano más grande?','Pacífico','Atlántico','Índico'],['¿Cuánto es 15 × 4?','60','45','75'],['¿Qué animal es un mamífero?','Delfín','Tiburón','Trucha']];
export function createWorld(file=path.join(process.cwd(),'data','raven-world.db')){
 if(file!==':memory:')mkdirSync(path.dirname(file),{recursive:true});
 const db=new DatabaseSync(file); db.exec(`PRAGMA journal_mode=WAL; PRAGMA busy_timeout=5000; CREATE TABLE IF NOT EXISTS players(id TEXT PRIMARY KEY,name TEXT NOT NULL,cash INTEGER NOT NULL DEFAULT 500 CHECK(cash>=0),bank INTEGER NOT NULL DEFAULT 0 CHECK(bank>=0),xp INTEGER DEFAULT 0,job TEXT DEFAULT 'limpiador',pvp INTEGER DEFAULT 0,jail INTEGER DEFAULT 0,frozen INTEGER DEFAULT 0); CREATE TABLE IF NOT EXISTS cooldown(id TEXT,k TEXT,t INTEGER,PRIMARY KEY(id,k)); CREATE TABLE IF NOT EXISTS items(id TEXT,k TEXT,n INTEGER CHECK(n>=0),PRIMARY KEY(id,k)); CREATE TABLE IF NOT EXISTS ledger(seq INTEGER PRIMARY KEY,id TEXT,amount INTEGER,reason TEXT,t INTEGER); CREATE TABLE IF NOT EXISTS settings(k TEXT PRIMARY KEY,v TEXT); CREATE TABLE IF NOT EXISTS trivia(id TEXT PRIMARY KEY,q INTEGER,t INTEGER); CREATE TABLE IF NOT EXISTS processed(id TEXT PRIMARY KEY,result TEXT,t INTEGER);`);
 db.exec(`CREATE TABLE IF NOT EXISTS duels(id TEXT PRIMARY KEY,target TEXT,stake INTEGER,expires INTEGER,chat TEXT); CREATE TABLE IF NOT EXISTS charges(id TEXT PRIMARY KEY,player TEXT,amount INTEGER,state TEXT,t INTEGER);`);
 const get=(s,...a)=>db.prepare(s).get(...a), all=(s,...a)=>db.prepare(s).all(...a), run=(s,...a)=>db.prepare(s).run(...a);
 if(!all('PRAGMA table_info(players)').some(x=>x.name==='tokens'))db.exec('ALTER TABLE players ADD COLUMN tokens INTEGER NOT NULL DEFAULT 10 CHECK(tokens>=0)');
 db.exec('CREATE TABLE IF NOT EXISTS tokenledger(seq INTEGER PRIMARY KEY,id TEXT,amount INTEGER,reason TEXT,t INTEGER); CREATE TABLE IF NOT EXISTS worldids(n INTEGER PRIMARY KEY AUTOINCREMENT,id TEXT UNIQUE); INSERT OR IGNORE INTO worldids(id) SELECT id FROM players ORDER BY rowid;');
 const player=id=>get('SELECT * FROM players WHERE id=?',id);
 const safeName=x=>{const n=String(x||'').replace(/[\r\n\t]/g,' ').trim().slice(0,50);return !n||/^[+\d\s()-]{7,}$/.test(n)?'Ciudadano':n};
 const level=p=>1+Math.floor(p.xp/100);
 const now=()=>Date.now(), day=()=>new Date().toISOString().slice(0,10);
 const fail=s=>{throw new Error(s)};
 const amount=s=>{const n=Number(s);if(!/^\d+$/.test(s||'')||!Number.isSafeInteger(n)||n<1||n>100000000)fail('Cantidad inválida. Usa un número entero positivo. Ejemplo: .depositar 100.');return n};
 const credit=(id,n,reason)=>{const p=player(id);if(!p||p.cash+n<0||p.cash+n>1000000000)fail('Saldo insuficiente o límite alcanzado. Consulta .saldo; gana dinero con .trabajar o .diario.');run('UPDATE players SET cash=cash+? WHERE id=?',n,id);run('INSERT INTO ledger(id,amount,reason,t) VALUES(?,?,?,?)',id,n,reason,now())};
 const cool=(id,k,ms)=>{const t=get('SELECT t FROM cooldown WHERE id=? AND k=?',id,k)?.t||0;ms=Number(setting('wait:'+k,ms/60000))*60000;if(now()-t<ms)fail(`Podrás repetir esta actividad en ${Math.ceil((ms-now()+t)/60000)} min. Consulta .mundo para otras actividades.`);run('INSERT OR REPLACE INTO cooldown VALUES(?,?,?)',id,k,now())};
 const xp=(id,n)=>run('UPDATE players SET xp=xp+? WHERE id=?',n,id);
 const item=(id,k)=>get('SELECT n FROM items WHERE id=? AND k=?',id,k)?.n||0;
 const addItem=(id,k,n)=>run('INSERT INTO items VALUES(?,?,?) ON CONFLICT(id,k) DO UPDATE SET n=n+excluded.n',id,k,n); // solo incrementos
 const enabled=()=>get("SELECT v FROM settings WHERE k='enabled'")?.v!=='off';
 const setting=(k,d)=>get('SELECT v FROM settings WHERE k=?',k)?.v??d;
 const set=(k,v)=>run('INSERT OR REPLACE INTO settings VALUES(?,?)',k,String(v));
 if(setting('schemaTokens','')!=='1'){db.exec("BEGIN IMMEDIATE");try{run("DELETE FROM settings WHERE k LIKE 'price:%'");run('DELETE FROM trivia');set('billing','off');set('schemaTokens','1');db.exec('COMMIT')}catch(e){db.exec('ROLLBACK');throw e}}
 const tid=id=>String(get('SELECT n FROM worldids WHERE id=?',id)?.n||0).padStart(6,'0');
 const tokenCredit=(id,n,reason)=>{const p=player(id);if(!p||p.tokens+n<0||p.tokens+n>1000000000)fail('Tokens insuficientes o límite alcanzado.');run('UPDATE players SET tokens=tokens+? WHERE id=?',n,id);run('INSERT INTO tokenledger(id,amount,reason,t) VALUES(?,?,?,?)',id,n,reason,now())};
 const pack=i=>JSON.parse(setting('pack:'+i,JSON.stringify(packages[i])));
 const aliases={enviar:'transferir',empleos:'profesiones',riesgo:'pvp',bienes:'propiedades',reto:'duelo',semana:'semanal',alta:'registrar',perfil:'perfil',saldo:'saldo',dia:'diario',trabajo:'trabajar',oficios:'profesiones',empleo:'empleo',dep:'depositar',ret:'retirar',env:'transferir',riesgo:'pvp',robo:'robar',pesca:'pescar',mina:'minar',reto:'duelo',acepto:'aceptar',resp:'responder',bolsa:'inventario',bienes:'propiedades',mision:'misiones',semana:'semanal',logros:'logros',ricos:'ricos'};
 const menu=p=>`*𝙍𝘼𝙑𝙀𝙉 𝙒𝙊𝙍𝙇𝘿*\n${p?`💵 Dinero: ${fmt(p.cash)} | 💎 Tokens: ${p.tokens}\n⭐ Nivel: ${level(p)}\n`:'Crea tu cuenta gratis con .registrar\n'}\n1. 💼 Ganar dinero\n2. 🛒 Tienda\n3. 🎮 Juegos\n4. 🏦 Banco\n5. 👤 Mi perfil\n6. 🥷 Robos\n7. 🏆 Competencias\n8. 📖 Cómo jugar\n\nResponde con un número (ejemplo: 1).\nEn grupos, responde citando este menú.\nTambién puedes usar .mundo 1 o los comandos directos.`;
 const sections={
  '1':'*💼 GANAR DINERO*\n.trabajar — Recibe un salario y experiencia.\n.diario — Recompensa diaria.\n.pescar — Vende peces.\n.minar — Encuentra minerales.\n.empleos — Ver y cambiar profesión.\n.misiones — Ganar premios.\n\nEmpieza: .trabajar\nComprar Tokens: .tienda\nVolver: .mundo',
  '3':'*🎮 JUEGOS*\n.pescar — Ganar dinero pescando.\n.minar — Ganar dinero buscando minerales.\n.trivia — Preguntas con premio.\n.reto — Competir con otro jugador.\n.aceptar — Aceptar un reto.\n\nEjemplo: .trivia\nResponde con .responder A, B o C.\nVolver: .mundo',
  '6':'*🥷 ROBOS VIRTUALES*\n.riesgo si — Participar voluntariamente.\n.riesgo no — Dejar de participar.\n.robar @usuario — Intentar robar efectivo virtual.\n.crimen — Misión ficticia.\n.carcel — Consultar condena.\n\nEl banco y los Tokens están protegidos.\nEjemplo: .riesgo si\nVolver: .mundo',
  '7':'*🏆 COMPETENCIAS*\n.ricos — Ranking mundial.\n.misiones — Objetivos diarios.\n.semana — Premio semanal.\n.logros — Tus logros.\n.nivel — Tu experiencia.\n.eventos — Eventos disponibles.\n.reto 100 @usuario — Desafiar a alguien.\n\nEmpieza: .misiones\nVolver: .mundo',
  '8':'*📖 CÓMO JUGAR*\n1. .registrar — Recibe $500 y 10 Tokens.\n2. .trabajar — Gana dólares virtuales.\n3. .tienda — Compra Tokens con tus dólares.\n4. .token 1 — Compra el primer paquete.\n5. .menu — Usa los servicios de Raven.\n\nLos dólares son para el juego; los Tokens para los servicios del bot cuando los cobros están activos. No es dinero real.\nVolver: .mundo'
 };
 const adminMenu=`*RAVEN — ECONOMÍA OWNER*

CONTROL
.mundo on — Activar
.mundo off — Modo original
.cobros on / .cobros off
.ecoestado — Estado

CUENTAS (ejemplo: jugador 000001)
.cuenta 000001
.dar 500 000001
.quitar 100 000001
.dartokens 10 000001
.quitartokens 5 000001
.congelar 000001
.descongelar 000001

AJUSTES (ejemplos)
.precio video 5
.paquete 1 10 50
.salario limpiador 50
.premio diario 200
.espera trabajar 10
.descuento 50
.evento trabajo 2 120
.evento off

SISTEMA
.ecostats · .ecolog · .ecotest
.ecobackup · .ecorestore

Los tiempos se expresan en minutos. Los precios de servicios son para miembros.`;
 const upgrade='Raven ha mejorado.\n\nRegístrate con .registrar';
 function execute({id,name='',arg='',target='',owner=false,group=false,chat='',member=group}){
 const [cmd='',...args]=arg.trim().split(/\s+/);const raw=cmd.toLowerCase(), k=aliases[raw]||raw, a=({si:'on',sí:'on',no:'off'})[args[0]?.toLowerCase()]||args[0]?.toLowerCase(), p=player(id);
 if(k==='admin'){
  if(!owner)fail('Solo OWNER.'); const sub=a;
  if(sub==='economia')return adminMenu;
  if(sub==='ecoestado'||sub==='estado')return `Mundo: ${enabled()?'ON':'OFF'} | Cobros: ${billing()?'ON':'OFF'}`;
  if(sub==='ecostats'){const r=get('SELECT count(*) n,coalesce(sum(cash+bank),0) money,coalesce(sum(tokens),0) tokens FROM players');return `Usuarios: ${r.n} | Dinero: ${fmt(r.money)} | Tokens: ${r.tokens}`;}
  if(sub==='ecolog')return all('SELECT amount,reason,t FROM tokenledger ORDER BY seq DESC LIMIT 15').map(x=>`${x.amount} Tokens · ${x.reason}`).join('\n')||'Sin movimientos.';
  if(sub==='ecotest')return JSON.stringify(get('PRAGMA quick_check'));
  if(sub==='paquete'){const i=Number(args[1])-1;if(!Number.isInteger(i)||i<0||i>=packages.length)fail('Paquete 01–06.');set('pack:'+i,JSON.stringify([amount(args[2]),amount(args[3])]));return 'Paquete actualizado.';}
  if(sub==='salario'){if(!Object.hasOwn(jobs,norm(args[1])))fail('Empleo inválido.');set('salary:'+norm(args[1]),amount(args[2]));return 'Salario actualizado.';}
  if(sub==='premio'){if(args[1]!=='diario')fail('Uso: .premio diario cantidad');set('daily',amount(args[2]));return 'Premio actualizado.';}
  if(sub==='espera'){if(!['trabajar','robar','pescar','minar','crimen','trivia'].includes(args[1]))fail('Actividad inválida.');set('wait:'+args[1],amount(args[2]));return 'Espera actualizada.';}
  if(sub==='descuento'){const n=Number(args[1]);if(!Number.isInteger(n)||n<0||n>90)fail('Descuento 0–90.');set('discount',n);return 'Descuento actualizado.';}
  if(sub==='evento'){if(args[1]==='off'){set('event','null');return 'Evento finalizado.';}if(args[1]!=='trabajo')fail('Uso: .evento trabajo 2 120');const m=amount(args[2]),minutes=amount(args[3]);if(m>5||minutes>1440)fail('Máximo x5 y 1440 minutos.');set('event',JSON.stringify({m,until:now()+minutes*60000}));return 'Evento activado.';}
  if(['dar','quitar','dartokens','quitartokens','cuenta','congelar','descongelar'].includes(sub)){const numeric=['dar','quitar','dartokens','quitartokens'].includes(sub);const t=target||get('SELECT id FROM worldids WHERE n=?',Number(args[numeric?2:1])||0)?.id;if(!t||!player(t))fail('ID digital no encontrado.');if(sub==='cuenta'){const q=player(t);return `${tid(t)} · ${q.name} | ${fmt(q.cash)} | Banco ${fmt(q.bank)} | ${q.tokens} Tokens`;}if(numeric){const n=amount(args[1])*(sub.startsWith('quitar')?-1:1);if(sub.endsWith('tokens'))tokenCredit(t,n,'owner');else credit(t,n,'owner');return 'Cuenta actualizada.';}run('UPDATE players SET frozen=? WHERE id=?',sub==='congelar'?1:0,t);return 'Cuenta actualizada.';}

  if(sub==='on'||sub==='off'){run("INSERT OR REPLACE INTO settings VALUES('enabled',?)",sub);return sub==='off'?'RAVEN WORLD: off\nModo original activado. Datos conservados.':'RAVEN WORLD: on\nMundo digital activado.';}
  if(sub==='cobros'){if(!['on','off','si','no'].includes(args[1]))fail('Uso: .mundo admin cobros si/no');run("INSERT OR REPLACE INTO settings VALUES('billing',?)",['on','si'].includes(args[1])?'on':'off');return 'Cobros actualizados.';}
  if(sub==='precio'){if(!Object.hasOwn(prices,args[1]))fail('Servicio: video/audio/archivo/ia/raven');run('INSERT OR REPLACE INTO settings VALUES(?,?)','price:'+args[1],String(amount(args[2])));return 'Precio actualizado.';}
  if(sub==='estado')return `WORLD ${enabled()?'ON':'OFF'} | jugadores: ${get('SELECT count(*) n FROM players').n} | cobros: ${billing()?'SI':'NO'}`;
  if(!target||!player(target))fail('Menciona un jugador registrado.');
  if(sub==='dar'){credit(target,amount(args[1]),'owner');return 'Monedas entregadas.';}
  if(sub==='congelar'||sub==='descongelar'){run('UPDATE players SET frozen=? WHERE id=?',sub==='congelar'?1:0,target);return 'Cuenta actualizada.';}
  fail('Admin: on/off/estado/dar <cantidad> @usuario/congelar/descongelar.');
 }
 if(!enabled())fail('RAVEN WORLD está desactivado.');
 if(!k||k==='menu')return menu(p);
 if(Object.hasOwn(sections,k))return sections[k];
 if(k==='ayuda')return sections['8'];
 if(k==='precios')return '*PRECIOS DE SERVICIOS*\nTarifa: '+(member?'Comunidad':'Independiente')+'\n'+Object.keys(prices).map(x=>`${x}: ${price(x,member)} Tokens`).join('\n')+'\n\nComprar Tokens: .tienda\nBeneficios: .grupo';
 if(k==='registrar'){if(p)return 'Ya tienes una cuenta global. Consulta .perfil.';run('INSERT INTO players(id,name) VALUES(?,?)',id,safeName(name));run('INSERT INTO ledger(id,amount,reason,t) VALUES(?,?,?,?)',id,500,'registro',now());run('INSERT OR IGNORE INTO worldids(id) VALUES(?)',id);run('INSERT INTO tokenledger(id,amount,reason,t) VALUES(?,?,?,?)',id,10,'registro',now());return `Registro completado ✔\n👤 ${safeName(name)}\nID: ${tid(id)}\nDinero: $500\nBanco: $0\nTokens: 10\nNivel: 1\n\nLos Tokens sirven para usar el bot. Compra más con dólares virtuales.\n.trabajar — Ganar dinero\n.tienda — Comprar Tokens\n.mundo — Ver actividades`; }
 if(!p)fail(upgrade);
 if(name&&name!==p.name)run('UPDATE players SET name=? WHERE id=?',safeName(name),id);
 if(k==='tokens'||(k==='tienda'&&!a))return `*💎 TIENDA DE TOKENS*\n💵 Dinero: ${fmt(p.cash)} | 💎 Tokens: ${p.tokens}\n\n`+packages.map((_,i)=>{const [t,c]=pack(i);return `${i+1}. ${t} Tokens — ${fmt(c)}`}).join('\n')+'\n\nEjemplo: .token 1\nLos Tokens sirven para usar el bot.\nOtros productos: .tienda objetos\nGanar dinero: .trabajar\nVolver: .mundo';
 if(k==='tienda'&&a==='objetos')return '*🛒 TIENDA DE OBJETOS*\n.tienda proteccion — Evitar robos.\n.tienda vehiculos — Bonos de salario.\n.tienda propiedades — Ingresos.\n.tienda negocios — Ingresos.\n.tienda lujos — Colección.\n\nEjemplo: .tienda proteccion\nComprar Tokens: .tienda';

 if(k==='historial')return [...all('SELECT amount,reason,t FROM ledger WHERE id=? ORDER BY seq DESC LIMIT 8',id).map(x=>({...x,u:'$'})),...all('SELECT amount,reason,t FROM tokenledger WHERE id=? ORDER BY seq DESC LIMIT 8',id).map(x=>({...x,u:' Tokens'}))].sort((a,b)=>b.t-a.t).slice(0,12).map(x=>`${x.amount} ${x.u} · ${x.reason}`).join('\n')||'Sin movimientos.';
 if(k==='nivel')return `⭐ Nivel ${level(p)} | ${p.xp} XP\nFaltan ${100-p.xp%100} XP para el siguiente nivel.\nGana XP con .trabajar, .pescar o .trivia.`;
 if(k==='banco')return `🏦 Banco: ${fmt(p.bank)}\n💵 Cartera: ${fmt(p.cash)}\nEl banco protege tu dinero de robos.\nGuardar: .depositar 100\nRetirar: .retirar 100`;
 if(k==='eventos'){const e=JSON.parse(setting('event','null'));return e&&e.until>now()?`Evento trabajo x${e.m} | ${Math.ceil((e.until-now())/60000)} min`:'Sin eventos activos.';}
 if(k==='token'){if(p.frozen)fail('Cuenta congelada. Contacta al OWNER.');const i=Number(a)-1;if(!Number.isInteger(i)||i<0||i>=packages.length)fail('Paquete inválido. Consulta .tienda y usa .token 1.');const [t,c]=pack(i);if(p.cash<c)fail(`Dinero insuficiente.\nTienes: ${fmt(p.cash)}\nNecesitas: ${fmt(c)}\nGana dinero con .trabajar o .diario.`);credit(id,-c,'compra tokens');tokenCredit(id,t,'compra');return `Compra completada ✔\nRecibiste: ${t} Tokens\nPagaste: ${fmt(c)}\nTokens: ${p.tokens+t}\nDinero: ${fmt(p.cash-c)}`;}
 if(k==='perfil'||k==='saldo')return `🌐 ${p.name||'Jugador'}\nID: ${tid(id)}\nCartera: ${fmt(p.cash)} | Banco: ${fmt(p.bank)}\nTokens: ${p.tokens}\nMembresía: ${member?'Comunidad':'Independiente'}\nNivel ${level(p)} | XP ${p.xp} | ${p.job}\nPvP: ${p.pvp?'ON':'OFF'}\nEstado: ${p.jail>now()?'Cárcel':'Libre'}\nPertenencias: ${all('SELECT k FROM items WHERE id=? AND n>0',id).map(x=>names[keys.indexOf(x.k)]||x.k).join(', ')||'Ninguna'}`;
 if(k==='logros')return `Logros: ${p.xp>=100?'Ciudadano activo':'Ciudadano nuevo'} | ${p.cash+p.bank>=10000?'Ahorrador':'Aprendiz'} | ${level(p)>=10?'Profesional':'En progreso'}`;
 if(k==='carcel')return p.jail>now()?`Cárcel: ${Math.ceil((p.jail-now())/60000)} min`:'Estás libre.';
 if(p.frozen)fail('Cuenta congelada. Contacta al OWNER.');
 if(k==='pvp'){if(!['on','off'].includes(a))fail('Uso: .riesgo si/no');run('UPDATE players SET pvp=? WHERE id=?',a==='on'?1:0,id);return a==='on'?'Riesgo activado. Puedes participar en robos y duelos virtuales.\nEjemplo: .robar @usuario\nSalir: .riesgo no':'Riesgo desactivado. No participas en robos ni duelos virtuales.\nVolver: .riesgo si';}
 if(k==='depositar'||k==='retirar'){const n=amount(a),d=k==='depositar'?n:-n;if(p.bank+d<0||p.cash-d<0||p.bank+d>1000000000)fail('Saldo insuficiente o límite alcanzado. Consulta .saldo; gana dinero con .trabajar o .diario.');credit(id,-d,k);run('UPDATE players SET bank=bank+? WHERE id=?',d,id);return `${k==='depositar'?'Depósito':'Retiro'} completado: ${fmt(n)}\nCartera: ${fmt(player(id).cash)}\nBanco: ${fmt(player(id).bank)}\nConsulta .banco`;}
 if(p.jail>now())fail('Estás en cárcel virtual. Consulta .carcel para ver el tiempo restante.');
 if(k==='diario'){cool(id,'diario',86400000);const n=Number(setting('daily',200));credit(id,n,k);xp(id,10);return `Recompensa diaria: +${fmt(n)}`;}
 if(k==='profesiones')return `*EMPLEOS*\nTu nivel: ${level(p)} | Empleo: ${p.job}\n\n`+Object.entries(jobs).map(([j,[l,s]])=>`${level(p)>=l?'✅':'🔒'} ${j} — Nivel ${l} · ${fmt(Number(setting('salary:'+j,s)))}`).join('\n')+'\n\n✅ Disponible | 🔒 Bloqueado\nEjemplo: .empleo limpiador\nSube de nivel con .trabajar';
 if(k==='empleo'){const a=norm(args[0]);if(!Object.hasOwn(jobs,a))fail('Elige una profesión de .empleos. Ejemplo: .empleo limpiador');if(level(p)<jobs[a][0])fail(`Empleo bloqueado. Tu nivel: ${level(p)}. Necesitas: ${jobs[a][0]}. Gana experiencia con .trabajar.`);run('UPDATE players SET job=? WHERE id=?',a,id);return `Empleo elegido: ${a}.\nUsa .trabajar para recibir tu salario.`;}
 if(k==='trabajar'){cool(id,k,600000);const e=JSON.parse(setting('event','null'));const bonus=item(id,'jet')?1.25:item(id,'helicoptero')?1.2:item(id,'deportivo')?1.15:item(id,'automovil')?1.12:item(id,'moto')?1.1:item(id,'bicicleta')?1.02:1;const n=Math.floor(Number(setting('salary:'+p.job,jobs[p.job][1]))*bonus*(e&&e.until>now()?e.m:1));credit(id,n,k);xp(id,15);return `💼 Trabajo completado ✔\nGanaste: ${fmt(n)} | +15 XP\nDinero: ${fmt(player(id).cash)}\nPróximo trabajo: ${setting('wait:trabajar',10)} min.\nConsulta .empleos para ascender.`;}
 if(k==='transferir'||k==='robar'){if(!group||!target||target===id)fail('Menciona a otro jugador del grupo. Ejemplo: .robar @usuario o .enviar 100 @usuario.');const q=player(target);if(!q||q.frozen)fail('Jugador no disponible. Debe registrarse con .registrar y tener una cuenta activa.');if(k==='transferir'){const n=amount(a);credit(id,-n,k);credit(target,n,k);return `Transferencia de ${fmt(n)} completada.`;}if(!p.pvp||!q.pvp)fail('Ambos deben activar .riesgo si');if(q.cash<20)fail('El jugador tiene poco efectivo.');cool(id,k,1800000);cool(target,'victima',1800000);if(randomInt(100)<(item(target,'guardaespaldas')?10:item(target,'alarma')?15:item(target,'escudo')?20:45)){const n=Math.min(250,Math.floor(q.cash/5));credit(target,-n,k);credit(id,n,k);return `Robo ficticio exitoso: ${fmt(n)}.`;}const fine=Math.min(p.cash,100);credit(id,-fine,'multa');run('UPDATE players SET jail=? WHERE id=?',now()+300000,id);return `Robo fallido: multa ${fmt(fine)} y 5 min de cárcel.`;}
 if(['pescar','minar','crimen'].includes(k)){cool(id,k,k==='crimen'?1800000:600000);if(k==='crimen'&&randomInt(100)<40){const n=Math.min(100,p.cash);credit(id,-n,'multa');run('UPDATE players SET jail=? WHERE id=?',now()+300000,id);return `Misión ficticia fallida. Multa ${fmt(n)}.`;}const n=randomInt(30,k==='crimen'?201:101);credit(id,n,k);xp(id,10);return `Ganaste ${fmt(n)}.`;}
 if(k==='duelo'||k==='aceptar'){
 if(!group||!chat||!target||target===id)fail('Menciona a otro jugador del grupo.');const q=player(target);if(!q||q.frozen||q.jail>now()||!p.pvp||!q.pvp)fail('Ambos deben estar libres y activar .riesgo si.');
 if(k==='duelo'){const n=amount(a);if(n>500||p.cash<n||q.cash<n)fail('Saldo insuficiente o máximo $500.');cool(id,'duelo',60000);run('INSERT OR REPLACE INTO duels VALUES(?,?,?,?,?)',id,target,n,now()+120000,chat);return `Reto de ${fmt(n)}. El otro jugador escribe .aceptar @retador (2 min).`;}
 const d=get('SELECT * FROM duels WHERE id=? AND target=? AND chat=?',target,id,chat);if(!d||d.expires<now())fail('No hay reto vigente. Pide al jugador que use .reto.');if(p.cash<d.stake||q.cash<d.stake)fail('Saldo insuficiente. Consulta .saldo y usa .trabajar o .retirar.');const win=randomInt(2)?id:target, lose=win===id?target:id;credit(lose,-d.stake,'duelo');credit(win,d.stake,'duelo');run('DELETE FROM duels WHERE id=?',target);xp(win,15);return `Duelo resuelto: ${win===id?'Ganaste':'Ganó el retador'} ${fmt(d.stake)}.`;
 }
 if(k==='semanal'){const d=new Date();d.setUTCHours(0,0,0,0);d.setUTCDate(d.getUTCDate()-((d.getUTCDay()+6)%7));const n=get("SELECT count(*) n FROM ledger WHERE id=? AND reason='trabajar' AND t>=?",id,+d).n;if(n<15)return `Misión semanal: trabaja 15 veces (${n}/15).`;cool(id,'semana-'+d.toISOString().slice(0,10),604800000);credit(id,800,'semanal');xp(id,50);return '+$800 semanales.';}
 if(k==='trivia'){cool(id,k,600000);const q=randomInt(questions.length),offset=randomInt(3), row=questions[q];run('INSERT OR REPLACE INTO trivia VALUES(?,?,?)',id,q*3+offset,now());return row[0]+'\n'+[0,1,2].map(i=>'ABC'[i]+'. '+row[1+(i+offset)%3]).join('\n')+'\nPremio: $80 | .responder A (ejemplo)\nTienes 2 minutos para responder.';}
 if(k==='responder'){const q=get('SELECT * FROM trivia WHERE id=?',id);if(!q||now()-q.t>120000)fail('No tienes trivia activa. Usa .trivia para comenzar.');run('DELETE FROM trivia WHERE id=?',id);const row=questions[Math.floor(q.q/3)];if(!row||!(norm(args.join(' '))===norm(row[1])||norm(args.join(' '))==='abc'[(3-q.q%3)%3]))return `Respuesta incorrecta. La correcta era ${row?.[1]||'no disponible'}.\nIntenta otra pregunta con .trivia cuando termine la espera.`;credit(id,80,'trivia');xp(id,15);return 'Respuesta correcta ✔ +$80 y 15 XP.\nConsulta .saldo o juega de nuevo con .trivia cuando termine la espera.';}
 if(k==='tienda'){const cats={proteccion:[0,3],vehiculos:[3,9],propiedades:[9,13],negocios:[13,17],lujos:[17,20]};const cat=norm(a);if(!Object.hasOwn(cats,cat))fail('Categoría inexistente. Consulta .tienda');const [lo,hi]=cats[cat];return '*RAVEN MARKET — '+cat.toUpperCase()+'*\nDinero: '+fmt(p.cash)+'\n'+keys.slice(lo,hi).map((x,j)=>`${String(lo+j+1)}. ${names[lo+j]} — ${fmt(shop[x][0])}`).join('\n')+`\n\nEjemplo: .comprar ${lo+1}\nInformación: .objeto ${lo+1}\nRegresar: .tienda`;}
 if(k==='objeto'){const x=keys[Number(a)-1]||norm(a);if(!Object.hasOwn(shop,x))fail('Objeto inexistente. Consulta .tienda objetos. Ejemplo: .comprar 1.');return `${names[keys.indexOf(x)]}\nPrecio: ${fmt(shop[x][0])}\nIngresos diarios: ${fmt(shop[x][1])}\nReventa: ${fmt(Math.floor(shop[x][0]/2))}\nEjemplo: .comprar ${keys.indexOf(x)+1}\nRegresar: .tienda`;}
 if(k==='comprar'||k==='vender'){const a=keys[Number(args[0])-1]||norm(args[0]);if(!Object.hasOwn(shop,a))fail('Objeto inexistente. Consulta .tienda objetos. Ejemplo: .comprar 1.');if(k==='comprar'){if(item(id,a)>=1)fail('Ya tienes ese objeto.');if(p.cash<shop[a][0])fail(`Dinero insuficiente. Tienes: ${fmt(p.cash)}. Necesitas: ${fmt(shop[a][0])}. Usa .trabajar o .diario.`);credit(id,-shop[a][0],k);addItem(id,a,1);}else{if(!item(id,a))fail('No tienes ese objeto.');run('UPDATE items SET n=n-1 WHERE id=? AND k=?',id,a);credit(id,Math.floor(shop[a][0]*0.5),k);}return `${k==='comprar'?'Compra':'Venta'} completada ✔: ${a}\nPrecio: ${fmt(k==='comprar'?shop[a][0]:Math.floor(shop[a][0]/2))}\nDinero: ${fmt(player(id).cash)}`;}
 if(k==='inventario'||k==='propiedades'){const rows=all('SELECT k,n FROM items WHERE id=? AND n>0',id).filter(x=>k!=='propiedades'||shop[x.k][1]);return (k==='propiedades'?'*TUS BIENES*':'*INVENTARIO*')+'\n'+(rows.map(x=>`${keys.indexOf(x.k)+1}. ${names[keys.indexOf(x.k)]} × ${x.n}`).join('\n')||'Todavía no tienes objetos.')+'\n\n'+(rows.length?`Ejemplo: .vender ${keys.indexOf(rows[0].k)+1}\n`:'')+(k==='propiedades'?'Cobra ingresos con .cobrar\n':'')+'Comprar: .tienda';}
 if(k==='cobrar'){const n=all('SELECT k,n FROM items WHERE id=? AND n>0',id).reduce((s,x)=>s+shop[x.k][1]*x.n,0);if(!n)fail('No tienes propiedades con ingresos. Consulta .tienda propiedades o .tienda negocios.');cool(id,k,86400000);credit(id,n,k);return `Ingresos: ${fmt(n)}.`;}
 if(k==='misiones'||k==='reclamar'){const n=get("SELECT count(*) n FROM ledger WHERE id=? AND reason='trabajar' AND t>=?",id,Date.parse(day()+'T00:00:00Z')).n;if(n<3||k==='misiones')return `Misión diaria: trabaja 3 veces (${Math.min(n,3)}/3). Premio: $150. .reclamar`; cool(id,'mision-'+day(),86400000);credit(id,150,'mision');xp(id,20);return 'Misión completada: +$150.';}
 if(k==='ricos')return all('SELECT id,name,cash+bank total FROM players').map(x=>({...x,total:x.total+all('SELECT k,n FROM items WHERE id=? AND n>0',x.id).reduce((v,y)=>v+(shop[y.k]?.[0]||0)*y.n,0)})).sort((a,b)=>b.total-a.total).slice(0,10).map((x,i)=>`${i+1}. ${x.name||'Jugador'}: ${fmt(x.total)}`).join('\n');
 return menu(p);
 }
 const guidance={
 registrar:'Consulta .perfil o empieza con .trabajar.', perfil:'Gana dinero: .trabajar | Compra Tokens: .tienda', saldo:'Gana dinero: .trabajar | Compra Tokens: .tienda', historial:'Consulta tus saldos con .saldo.', diario:'Vuelve en 24 horas. También puedes usar .trabajar.', transferir:'Consulta .saldo. Ejemplo: .enviar 100 @usuario', robar:'Consulta .carcel o protege tu dinero con .depositar 100.', crimen:'Consulta .carcel o gana dinero con .trabajar.', carcel:'Consulta .mundo para otras actividades.', pescar:'Consulta .saldo. Vuelve cuando termine la espera.', minar:'Consulta .saldo. Vuelve cuando termine la espera.', duelo:'Ejemplo: .reto 100 @usuario. Ambos deben activar .riesgo si.', aceptar:'Ejemplo: .aceptar @usuario. Consulta .saldo.', comprar:'Consulta .inventario o vuelve a .tienda.', vender:'Consulta .inventario. Ejemplo: .vender 1', cobrar:'Consulta .bienes. Los ingresos se reclaman cada 24 horas.', misiones:'Trabaja con .trabajar y reclama con .reclamar.', reclamar:'Consulta .misiones para ver tu progreso.', semanal:'Trabaja con .trabajar y consulta .semana para reclamar.', logros:'Gana experiencia con .trabajar. Consulta .nivel.', ricos:'Consulta tu progreso con .perfil.', eventos:'Participa con .trabajar. Consulta .eventos.', token:'Consulta .saldo o usa .precios.', objeto:'Consulta .tienda para ver más objetos.'};
 const adminExamples={paquete:'.paquete 1 10 50',salario:'.salario limpiador 50',premio:'.premio diario 200',espera:'.espera trabajar 10',descuento:'.descuento 50',evento:'.evento trabajo 2 120',precio:'.precio sticker 2',dar:'.dar 500 000001',quitar:'.quitar 100 000001',dartokens:'.dartokens 10 000001',quitartokens:'.quitartokens 5 000001',cuenta:'.cuenta 000001',congelar:'.congelar 000001',descongelar:'.descongelar 000001',cobros:'.cobros on'};
 const examples={depositar:'.depositar 100',retirar:'.retirar 100',transferir:'.enviar 100 @usuario',robar:'.robar @usuario',duelo:'.reto 100 @usuario',aceptar:'.aceptar @usuario',comprar:'.comprar 1',vender:'.vender 1',objeto:'.objeto 1',token:'.token 1',empleo:'.empleo limpiador',pvp:'.riesgo si',responder:'.responder A'};
 function guide(input,text,error=false){if(typeof text!=='string'||text===upgrade)return text;const [raw,sub]=input.arg.trim().toLowerCase().split(/\s+/),k=aliases[raw]||raw;if(k==='admin'){if(!input.owner)return 'Comando exclusivo de OWNER.';if(raw==='admin'&&sub==='economia')return text;return text+(error&&adminExamples[sub]?'\nEjemplo: '+adminExamples[sub]:'')+'\nPanel: .economia';}if(error){if(!enabled())return text;if(/cárcel|congelada/i.test(text))return text;const ex=examples[k];return text+(ex&&!text.includes(ex)?'\nEjemplo: '+ex:'')+(!text.includes('.mundo')?'\nAyuda: .mundo':'');}const tip=guidance[k];return tip&&!text.includes(tip)?text+'\n\n'+tip:text;}
 function handle(input){if(input.owner&&input.arg.trim()==='admin ecobackup'){if(file===':memory:')return 'No disponible en memoria.';try{const dest=path.join(path.dirname(file),'raven-world-'+now()+'.db.bak');db.prepare('VACUUM INTO ?').run(dest);return 'Respaldo creado: '+path.basename(dest)}catch(e){return 'No se pudo crear respaldo: '+e.message}}if(input.owner&&input.arg.trim().startsWith('admin ecorestore'))return 'Por seguridad, la restauración se realiza con Raven detenido y una copia validada de la base de datos. No se restauró nada.';if(!/^\d+@s\.whatsapp\.net$/.test(input.id||''))return 'No pude confirmar tu identidad telefónica. Intenta desde el chat privado del bot.'; db.exec('BEGIN IMMEDIATE');try{if(input.messageId){const old=get('SELECT result FROM processed WHERE id=?',input.messageId);if(old){db.exec('COMMIT');return null;}}const mapped=({'2':'tienda','4':'banco','5':'perfil'})[input.arg.trim()];if(mapped)input={...input,arg:mapped};const result=guide(input,execute(input));if(input.messageId)run('INSERT INTO processed VALUES(?,?,?)',input.messageId,result,now());run('DELETE FROM processed WHERE t<?',now()-7*86400000);db.exec('COMMIT');return result;}catch(e){db.exec('ROLLBACK');return guide(input,e.message,true);}}
 const prices={video:5,audio:3,archivo:8,ia:2,raven:1,sticker:2,sonido:3,pinterest:2};
 const price=(service,member)=>{const n=Number(setting('price:'+service,prices[service]));return member?n:Math.ceil(n/(1-Number(setting('discount',50))/100));};
 const billing=()=>enabled()&&get("SELECT v FROM settings WHERE k='billing'")?.v==='on';
 function tx(f){db.exec('BEGIN IMMEDIATE');try{const v=f();db.exec('COMMIT');return v}catch(e){db.exec('ROLLBACK');throw e}}
 function reserve(id,service,key,member=false){if(!billing())return null;key='tokens|'+key;return tx(()=>{if(!Object.hasOwn(prices,service))fail('Servicio inválido.');if(get('SELECT id FROM charges WHERE id=?',key))fail('Solicitud ya procesada.');const p=player(id);if(!p)fail(upgrade);if(p.frozen)fail('Cuenta congelada. Contacta al OWNER.');const n=price(service,member);if(p.tokens<n)fail(`Tokens insuficientes.\n💎 Tienes: ${p.tokens} ${p.tokens===1?'Token':'Tokens'}\n💎 Necesitas: ${n} ${n===1?'Token':'Tokens'}\n\nCompra Tokens en .tienda\nGana dinero con .trabajar`);tokenCredit(id,-n,'servicio:'+service);run('INSERT INTO charges VALUES(?,?,?,?,?)',key,id,n,'pending',now());return key;})}
 function settle(key,ok){if(!key)return;return tx(()=>{const c=get('SELECT * FROM charges WHERE id=?',key);if(!c||c.state!=='pending')return;if(!ok){tokenCredit(c.player,c.amount,'reembolso');}run('UPDATE charges SET state=? WHERE id=?',ok?'paid':'refunded',key);return {amount:c.amount,tokens:player(c.player).tokens,ok:Boolean(ok)};});}
 function context(id){if(!enabled())return '';const p=player(id);return p?`[Datos reales del juego, solo lectura: cartera ${p.cash} dólares; banco ${p.bank} dólares; Tokens ${p.tokens}; nivel ${level(p)}; profesión ${p.job}. No puedes modificar saldos. Comandos: .perfil, .trabajar, .diario.]`:'';}
 for(const c of all("SELECT id FROM charges WHERE state='pending' AND id LIKE 'tokens|%'"))settle(c.id,false);
 return {handle,reserve,settle,context,billing,enabled,price,registered:id=>!!player(id),close:()=>db.close()};
}

// Sesiones de menú: una por chat y usuario, caducan en 3 minutos.
export function createWorldNavigation(clock=Date.now){
 const sessions=new Map(), ttl=180000;
 const key=(chat,id)=>JSON.stringify([chat,id]);
 function clear(chat,id){sessions.delete(key(chat,id));}
 function open(chat,id,messageId){if(!messageId)return;const t=clock();for(const [k,v] of sessions)if(v.expires<=t)sessions.delete(k);if(sessions.size>=2000)sessions.delete(sessions.keys().next().value);sessions.set(key(chat,id),{messageId,expires:t+ttl});}
 function select({chat,id,text,quotedId='',group=false,busy=false}){const k=key(chat,id),v=sessions.get(k);if(!v)return null;if(v.expires<=clock()){sessions.delete(k);return null;}if(!/^[1-8]$/.test(String(text).trim()))return null;const quoted=Boolean(quotedId&&quotedId===v.messageId);if(!quoted&&(group||busy||quotedId))return null;sessions.delete(k);return String(text).trim();}
 return {open,select,clear,clearAll:()=>sessions.clear()};
}
