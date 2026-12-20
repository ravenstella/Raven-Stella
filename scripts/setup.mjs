import {prepararConfig} from './config.mjs';
try{
  const {creado}=await prepararConfig();
  console.log(creado?'Configuración guardada en .env.':'La configuración ya es válida.');
  console.log('Usa npm start para vincular WhatsApp. Para IA y enlace de grupo, edita .env localmente.');
}catch(e){console.error('Configuración:',e.message);process.exitCode=1}
