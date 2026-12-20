import {readFile} from 'node:fs/promises';
import {createInterface} from 'node:readline/promises';
import {normalizarNumero} from '../scripts/config.mjs';

// Baileys 7.0 QR pairing may save the signed account without setting registered.
export const credencialVinculada=cred=>Boolean(cred?.registered===true||
  (cred?.me?.id&&cred?.account?.details&&cred?.account?.accountSignature&&cred?.account?.deviceSignature));

// Baileys 7.0 sets these provisional fields before sending the pairing request.
export const vinculoProvisional=cred=>Boolean(cred?.registered===false&&!cred?.account&&
  cred?.me?.id&&cred?.me?.name==='~'&&/^[A-Z0-9]{8}$/i.test(cred?.pairingCode||''));
export function limpiarVinculoProvisional(cred){
  if(!vinculoProvisional(cred))return false;
  delete cred.me;
  delete cred.pairingCode;
  return true;
}

// Read only the registration state. Never output or modify credentials.
export async function sesionRegistrada(archivo='session/creds.json'){
  try{
    const cred=JSON.parse(await readFile(archivo,'utf8'));
    if(typeof cred?.registered!=='boolean')throw Error('Estado inválido');
    return credencialVinculada(cred);
  }catch(e){
    if(e.code==='ENOENT')return false;
    throw Error('No se pudo leer el estado de session. No se modificó; revisa tu sesión local.');
  }
}

export async function elegirVinculacion({registrada,interactivo=Boolean(process.stdin.isTTY),preguntar,mostrar=console.log}={}){
  if(registrada)return {modo:'sesion'};
  if(!interactivo)return {modo:'qr'};
  let rl;
  try{
    if(!preguntar){
      rl=createInterface({input:process.stdin,output:process.stdout});
      preguntar=t=>rl.question(t);
    }
    mostrar('\n╭─「 RAVEN STELLA · VINCULACIÓN 」\n│ Paso 2 de 2: vincula WhatsApp\n│ [1] Escanear QR\n│ [2] Vincular con código\n│ [0] Salir\n│ Cambiar OWNER: sal y ejecuta npm run owner\n╰────────────────────────');
    while(true){
      const opcion=String(await preguntar('Elige una opción: ')).trim();
      if(opcion==='1'||opcion==='')return {modo:'qr'};
      if(opcion==='0')return {modo:'cancelar'};
      if(opcion!=='2'){mostrar('Selecciona 1, 2 o 0.');continue}
      mostrar('Usa únicamente el número de la cuenta de WhatsApp que tú controlas y quieres vincular. Puede ser distinto del OWNER.');
      const respuesta=String(await preguntar('Número de WhatsApp con código de país (Enter para volver): ')).trim();
      if(!respuesta)continue;
      const numero=normalizarNumero(respuesta);
      if(!numero||numero.startsWith('0')){mostrar('Número inválido. Incluye el código de país, sin el 00 inicial.');continue}
      const confirmar=String(await preguntar('¿Es tu propia cuenta y deseas vincularla? [s/N] ')).trim().toLowerCase();
      if(confirmar==='s'||confirmar==='si'||confirmar==='sí')return {modo:'codigo',numero};
      mostrar('Vinculación no solicitada.');
    }
  }finally{rl?.close()}
}

// One request per manual process start. No retries, logging of errors or persistence here.
export function crearVinculacion({eleccion,mostrar=console.log,mostrarQR,mostrarCodigo}){
  let solicitada=false,finalizada=false;
  return {
    crearSocket({registrada,solicitar}){
      let cerrado=false;
      return async function cambio({qr,connection}={}){
        if(connection==='close'){cerrado=true;return}
        if(connection==='open'){finalizada=true;return}
        if(cerrado||finalizada||registrada()||!qr)return;
        if(eleccion.modo==='qr'){
          mostrarQR(qr);
          return;
        }
        if(eleccion.modo!=='codigo'||solicitada)return;
        solicitada=true;
        try{
          const codigo=await solicitar(eleccion.numero);
          if(cerrado||finalizada||registrada())return;
          if(typeof codigo!=='string'||!(/^[A-Z0-9]{8}$/i.test(codigo)))throw Error('Código inválido');
          mostrarCodigo(codigo);
        }catch{
          if(!cerrado&&!finalizada)mostrar('No se pudo obtener el código. Detén Raven con Ctrl+C y vuelve a iniciar más tarde, o usa QR. No se harán solicitudes repetidas.');
        }
      };
    },
    debeEsperarNuevaEjecucion({registrada,reinicioRequerido}){
      return eleccion.modo==='codigo'&&!registrada&&!reinicioRequerido;
    }
  };
}
