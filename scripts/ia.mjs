import {createInterface} from 'node:readline/promises';
import {Writable} from 'node:stream';
import {cargarConfig,numeroValido} from './config.mjs';
import {opcionesIA,urlLocal} from '../raven-core/ia-publica.mjs';
import {listarModelos,probarIA,guardarIA} from './ia-config.mjs';

async function main(){
  const {env,existe}=await cargarConfig();
  const actual=opcionesIA(env);
  if(process.argv.includes('--estado')){
    console.log('Proveedor: '+actual.provider+'\nModelo: '+(actual.model||'(no seleccionado)')+'\nGemini: '+(actual.key?'clave configurada':'no activo'));
    return;
  }
  if(!existe||!numeroValido(env.OWNER_NUMBER)){console.log('Configura primero tu OWNER: npm run setup');return;}
  if(!process.stdin.isTTY)throw Error('Abre una terminal interactiva.');
  let muted=false;
  const output=new Writable({write(chunk,enc,cb){if(!muted)process.stdout.write(chunk);cb();}});
  output.isTTY=process.stdout.isTTY;output.columns=process.stdout.columns;
  const rl=createInterface({input:process.stdin,output,terminal:true});
  const ask=async q=>(await rl.question(q)).trim();
  rl.on('SIGINT',()=>{rl.close();process.exitCode=130;});
  try{
    console.log('\nRAVEN STELLA MD — INTELIGENCIA ARTIFICIAL\nActual: '+actual.provider+'\n\n[1] Básica — sin clave ni modelo\n[2] Gemini — tu clave personal\n[3] LM Studio — tu servidor local\n[4] Ollama — tu servidor local\n[0] Salir sin cambios\n');
    const op=await ask('Opción: ');
    const provider=({'1':'basic','2':'gemini','3':'lmstudio','4':'ollama'})[op];
    if(!provider){console.log('Sin cambios.');return;}
    const c={provider};
    if(provider==='gemini'){
      console.log('1. Abre https://aistudio.google.com/app/apikey\n2. Crea tu propia clave. Puede consumir cuota o generar cargos.\n3. Pégala aquí (no se mostrará).');
      process.stdout.write('Clave Gemini: ');
      muted=true;
      try{c.key=await ask('')}finally{muted=false;process.stdout.write('\n')}
      if(!c.key){console.log('Cancelado.');return;}
    }else if(provider!=='basic'){
      const porDefecto=provider==='ollama'?'http://127.0.0.1:11434':'http://127.0.0.1:1234';
      console.log(provider==='ollama'?'Abre Ollama, descarga un modelo y deja su servidor iniciado. https://ollama.com/download':'Abre LM Studio, carga un modelo e inicia su servidor local. https://lmstudio.ai/');
      console.log('Usa un servidor propio. Una dirección remota recibe el contenido de las solicitudes.');
      c.url=urlLocal(await ask('URL ['+porDefecto+']: ')||porDefecto);
    }
    if(provider!=='basic'){
      console.log('Buscando modelos disponibles…');
      const modelos=await listarModelos(c);
      if(!modelos.length)throw Error('No hay modelos compatibles disponibles. Comprueba tu servidor o cuenta.');
      // Flash first; actual model selection always comes from the server.
      modelos.sort((a,b)=>Number(!a.includes('flash'))-Number(!b.includes('flash'))||a.localeCompare(b));
      console.log(modelos.map((m,i)=>'['+(i+1)+'] '+m).join('\n'));
      const eleccion=await ask('Número de modelo (0 para cancelar): ');
      if(eleccion==='0'||!eleccion){console.log('Cancelado.');return;}
      if(!/^\d+$/.test(eleccion)||!modelos[Number(eleccion)-1])throw Error('Selección inválida.');
      c.model=modelos[Number(eleccion)-1];
      console.log('Comprobando respuesta de IA; espera hasta 60 segundos…');
      await probarIA(c);
      console.log('Prueba JSON correcta.');
    }
    if((await ask('Guardar configuración? [s/N]: ')).toLowerCase()!=='s'){console.log('Sin cambios.');return;}
    await guardarIA(c);
    console.log('Configuración guardada en .env. Reinicia Raven y prueba .ia hola en WhatsApp.');
  }finally{rl.close()}
}
try{await main()}catch(e){
  // Never print remote response bodies, request URLs, credentials or stack traces.
  const safe=/^(?:Servidor respondió HTTP \d+\.|La clave no|Elige un modelo|El modelo respondió|Usa la URL|No hay modelos|Selección inválida|Configuración ambigua|Configuración compleja|El archivo cambió|Abre una terminal)/.test(e.message);
  console.error('IA: '+(safe?e.message:'No se pudo completar. Revisa tu conexión y configuración local.')+' No se guardaron cambios.');
  process.exitCode=1;
}
