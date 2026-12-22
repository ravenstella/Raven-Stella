// Guided sequence. All side effects are injected, so cancellation/error paths are testable.
const ok=r=>r===0;
const interrumpido=r=>r===130||r===143;
export async function flujoAutomatico({run,ask,log=console.log,avanzadas=false}){
  log('1/5 · Instalar herramientas compatibles');
  let r=await run('instalar',['--','--flujo-auto']);
  if(!ok(r))return {estado:'detenido',etapa:'instalación',codigo:r};
  log('2/5 · OWNER propio');
  r=await run('setup',[]);
  if(!ok(r))return {estado:'detenido',etapa:'OWNER',codigo:r};
  log('3/5 · Configuración de IA');
  if(await ask('¿Configurar IA ahora? Puedes omitirlo y usar el modo básico o tu configuración anterior.')){
    r=await run('ia',[]);
    if(!ok(r)&&(interrumpido(r)||!await ask('No se completó la IA. ¿Continuar con la configuración anterior?')))return {estado:'detenido',etapa:'IA',codigo:r};
  }
  log('4/5 · Herramientas avanzadas');
  if(avanzadas){
    if(await ask('¿Instalar Whisper, Rembg y Demucs? Requieren Python compatible, espacio y memoria; pueden consumir varios GB.')){
      r=await run('instalar:avanzadas',['--','todas','--flujo-auto']);
      if(!ok(r)&&(interrumpido(r)||!await ask('Las herramientas avanzadas no se completaron. ¿Continuar solo con las herramientas disponibles?')))return {estado:'detenido',etapa:'avanzadas',codigo:r};
    }
  }else log('Plataforma sin soporte validado para herramientas pesadas: se omite esa instalación.');
  log('5/5 · Inicio de Raven');
  if(!await ask('¿Iniciar Raven ahora y vincular tu WhatsApp si hace falta?'))return {estado:'preparado',etapa:'inicio',codigo:0};
  r=await run('start',[]);
  return {estado:ok(r)||interrumpido(r)?'finalizado':'detenido',etapa:'inicio',codigo:r};
}
