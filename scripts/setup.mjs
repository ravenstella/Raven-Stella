import {prepararConfig,cambiarOwner} from './config.mjs';
try{
  const cambiar=process.argv.includes('--cambiar-owner');
  const {creado,cambiado,env,fuenteOwner}=await (cambiar?cambiarOwner():prepararConfig());
  console.log(cambiado?'OWNER actualizado. La sesión no se modificó.':creado?'Configuración guardada en .env.':'La configuración ya es válida.');
  console.log('OWNER de esta instalación: termina en '+env.OWNER_NUMBER.trim().slice(-4)+' ('+fuenteOwner+').');
  console.log('Usa npm start para vincular WhatsApp. Para cambiar OWNER: npm run owner. Para IA y enlace de grupo, edita .env localmente.');
}catch(e){console.error('Configuración:',e.message);process.exitCode=1}
