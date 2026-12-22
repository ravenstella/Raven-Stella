// Guided sequence. Side effects are injected for cancellation/error tests.
const detenido=(etapa,codigo=2)=>({estado:'detenido',etapa,codigo});
const cancelado=r=>[2,130,143].includes(r);
export async function flujoAutomatico({run,choose,log=console.log,avanzadas=false}){
  log('PASO 1/5 | Herramientas necesarias');
  const inicio=await choose('Se instalarán las herramientas compatibles desde fuentes oficiales. Puede pedir permisos del sistema.',[['1','Instalar y verificar'],['0','Salir']]);
  if(inicio==='0')return detenido('instalación');
  let r=await run('instalar',['--','--flujo-auto','--confirmado']);
  if(r!==0)return detenido('instalación',r);
  log('PASO 2/5 | Tu número OWNER');
  r=await run('setup',['--','--guiado']);
  if(r!==0)return detenido('OWNER',r);
  log('PASO 3/5 | Inteligencia artificial');
  for(;;){
    r=await run('ia',['--','--guiado']);
    if(r===0)break;
    if(cancelado(r))return detenido('IA',r);
    const op=await choose('No se completó la IA. Tu configuración anterior se conserva.',[['1','Reintentar IA'],['2','Continuar con la configuración anterior'],['0','Salir']]);
    if(op==='0')return detenido('IA',r);
    if(op==='2')break;
  }
  log('PASO 4/5 | Herramientas avanzadas (opcionales)');
  let estadoAvanzadas='No disponibles en esta plataforma';
  if(avanzadas){
    const op=await choose('Requieren Python 3.11/3.12, memoria y varios GB de espacio.',[['1','Todas'],['2','Whisper — transcribir audio'],['3','Rembg — quitar fondos'],['4','Demucs — separar voz y música'],['5','Omitir por ahora (recomendado para empezar)'],['0','Salir']]);
    if(op==='0')return detenido('avanzadas');
    estadoAvanzadas='Omitidas en este asistente';
    if(op!=='5'){
      const perfil=({'1':'todas','2':'whisper','3':'rembg','4':'demucs'})[op];
      for(;;){
        r=await run('instalar:avanzadas',['--',perfil,'--flujo-auto','--confirmado']);
        if(r===0){estadoAvanzadas='Librerías de '+perfil+' verificadas; consulta el resultado de los modelos';break;}
        if(cancelado(r))return detenido('avanzadas',r);
        const decision=await choose('No se completaron todas las herramientas elegidas.',[['1','Reintentar instalación avanzada'],['2','Continuar con las herramientas disponibles'],['0','Salir']]);
        if(decision==='0')return detenido('avanzadas',r);
        if(decision==='2'){estadoAvanzadas='Instalación parcial; revisa los errores anteriores';break;}
      }
    }
  }else log('Se omiten las herramientas pesadas no validadas en esta plataforma.');
  log('PASO 5/5 | Iniciar Raven');
  log('Herramientas necesarias: verificadas\nOWNER: configurado\nIA: configuración elegida o conservada\nAvanzadas: '+estadoAvanzadas);
  const fin=await choose('Si ya tienes una sesión, se reutilizará. Si no, vincula tu WhatsApp mediante QR o código (experimental).', [['1','Iniciar Raven ahora'],['0','Terminar sin iniciar']]);
  if(fin==='0')return {estado:'preparado',etapa:'inicio',codigo:0};
  r=await run('start',[]);
  return {estado:r===0||[130,143].includes(r)?'finalizado':'detenido',etapa:'inicio',codigo:r};
}
