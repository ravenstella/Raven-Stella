import {prepararConfig} from './config.mjs';
try{
  const {creado,env,fuenteOwner}=await prepararConfig();
  console.log(creado?'Configuración guardada en .env.':'La configuración ya es válida.');
  console.log('OWNER de esta instalación: termina en '+env.OWNER_NUMBER.trim().slice(-4)+' ('+fuenteOwner+').');
  console.log('Usa npm start para vincular WhatsApp. Para IA y enlace de grupo, edita .env localmente.');
}catch(e){console.error('Configuración:',e.message);process.exitCode=1}
