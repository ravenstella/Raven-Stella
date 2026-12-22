import {prepararConfig,cambiarOwner} from './config.mjs';
const guiado=process.argv.includes('--guiado');
try{
  const cambiar=process.argv.includes('--cambiar-owner');
  const {creado,cambiado,env,fuenteOwner}=await (cambiar?cambiarOwner():prepararConfig({guiado}));
  console.log(cambiado?'OWNER actualizado. La sesión no se modificó.':creado?'Configuración guardada en .env.':'La configuración ya es válida.');
  console.log('OWNER de esta instalación: termina en '+env.OWNER_NUMBER.trim().slice(-4)+' ('+fuenteOwner+').');
  if(!guiado)console.log('Usa npm start para vincular WhatsApp. Para cambiar OWNER: npm run owner. Para IA: npm run ia. Para enlace de grupo, edita .env localmente.');
}catch(e){console.error('Configuración:',e.message);process.exitCode=guiado&&e.message.startsWith('Configuración cancelada')?2:1}
