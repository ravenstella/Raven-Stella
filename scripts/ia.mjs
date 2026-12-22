import {createInterface} from 'node:readline/promises';
import {Writable} from 'node:stream';
import {cargarConfig,numeroValido} from './config.mjs';
import {opcionesIA,urlLocal} from '../raven-core/ia-publica.mjs';
import {listarModelos,probarIA,guardarIA} from './ia-config.mjs';
import {elegir} from './preguntas.mjs';

async function main(){
  const guiado=process.argv.includes('--guiado');
  const cancelar=()=>{console.log('Sin cambios.');if(guiado)process.exitCode=2;};
  const {env,existe}=await cargarConfig();
  const actual=opcionesIA(env);
  if(process.argv.includes('--estado')){
    console.log('Proveedor: '+actual.provider+'\nModelo: '+(actual.model||'(no seleccionado)')+'\nGemini: '+(actual.key?'clave configurada':'no activo'));
    return;
  }
  if(!existe||!numeroValido(env.OWNER_NUMBER)){console.log('Configura primero tu OWNER: npm run setup');if(guiado)process.exitCode=1;return;}
  if(!process.stdin.isTTY)throw Error('Abre una terminal interactiva.');
  let muted=false;
  const output=new Writable({write(chunk,enc,cb){if(!muted)process.stdout.write(chunk);cb();}});
  output.isTTY=process.stdout.isTTY;output.columns=process.stdout.columns;
  const rl=createInterface({input:process.stdin,output,terminal:true});
  const ask=async q=>(await rl.question(q)).trim();
  rl.on('SIGINT',()=>{rl.close();process.exit(130);});
  try{
    const opciones=[['1','Básica — sin clave ni modelo (recomendado para empezar)'],['2','Gemini — tu clave personal'],['3','LM Studio — tu servidor local'],['4','Ollama — tu servidor local']];
    if(guiado)opciones.push(['5','Conservar configuración actual y continuar']);
    opciones.push(['0',guiado?'Salir del asistente sin cambios':'Salir sin cambios']);
    const op=await elegir(ask,'Actual: '+actual.provider+' | Elige tu IA',opciones);
    if(op==='5'){console.log('Configuración actual conservada.');return;}
    if(op==='0')return cancelar();
    const provider=({'1':'basic','2':'gemini','3':'lmstudio','4':'ollama'})[op];
    const c={provider};
    if(provider==='gemini'){
      console.log('1. Abre https://aistudio.google.com/app/apikey\n2. Crea tu propia clave. Puede consumir cuota o generar cargos.\n3. Pégala aquí (no se mostrará).');
      process.stdout.write(guiado?'Clave Gemini (0 para salir): ':'Clave Gemini: ');
      muted=true;
      try{c.key=await ask('')}finally{muted=false;process.stdout.write('\n')}
      if(!c.key||(guiado&&c.key==='0'))return cancelar();
    }else if(provider!=='basic'){
      const porDefecto=provider==='ollama'?'http://127.0.0.1:11434':'http://127.0.0.1:1234';
      console.log(provider==='ollama'?'Abre Ollama, descarga un modelo y deja su servidor iniciado. https://ollama.com/download':'Abre LM Studio, carga un modelo e inicia su servidor local. https://lmstudio.ai/');
      console.log('Usa un servidor propio. Una dirección remota recibe el contenido de las solicitudes.');
      for(;;){
        const respuesta=await ask('URL (Enter: '+porDefecto+(guiado?', 0: salir':'')+'): ');
        if(guiado&&respuesta==='0')return cancelar();
        try{c.url=urlLocal(respuesta||porDefecto);break;}catch(e){if(!guiado)throw e;console.log('URL inválida. Introduce una dirección HTTP/HTTPS de tu propio servidor sin credenciales ni parámetros.');}
      }
    }
    if(provider!=='basic'){
      console.log('Buscando modelos disponibles…');
      const modelos=await listarModelos(c);
      if(!modelos.length)throw Error('No hay modelos compatibles disponibles. Comprueba tu servidor o cuenta.');
      // Flash first; actual model selection always comes from the server.
      modelos.sort((a,b)=>Number(!a.includes('flash'))-Number(!b.includes('flash'))||a.localeCompare(b));
      const eleccion=await elegir(ask,'Selecciona un modelo disponible',[...modelos.map((m,i)=>[String(i+1),m]),['0',guiado?'Salir sin cambiar la IA':'Cancelar']]);
      if(eleccion==='0')return cancelar();
      c.model=modelos[Number(eleccion)-1];
      console.log('Comprobando respuesta de IA; espera hasta 60 segundos…');
      await probarIA(c);
      console.log('Prueba JSON correcta.');
    }
    if(guiado){
      const guardar=await elegir(ask,'Guardar configuración de IA',[['1','Guardar y continuar'],['2','Conservar configuración anterior y continuar'],['0','Salir sin cambios']]);
      if(guardar==='0')return cancelar();
      if(guardar==='2'){console.log('Configuración anterior conservada.');return;}
    }else if((await ask('Guardar configuración? [s/N]: ')).toLowerCase()!=='s'){console.log('Sin cambios.');return;}
    await guardarIA(c);
    console.log(guiado?'IA guardada en .env.':'Configuración guardada en .env. Reinicia Raven y prueba .ia hola en WhatsApp.');
  }finally{rl.close()}
}
try{await main()}catch(e){
  // Never print remote response bodies, request URLs, credentials or stack traces.
  const safe=/^(?:Servidor respondió HTTP \d+\.|La clave no|Elige un modelo|El modelo respondió|Usa la URL|No hay modelos|Selección inválida|Configuración ambigua|Configuración compleja|El archivo cambió|Abre una terminal)/.test(e.message);
  console.error('IA: '+(safe?e.message:'No se pudo completar. Revisa tu conexión y configuración local.')+' No se guardaron cambios.');
  process.exitCode=1;
}
