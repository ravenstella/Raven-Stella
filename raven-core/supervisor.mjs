// Restart only after a deliberate request, never after a normal exit or failure.
export const CODIGO_REINICIO=75;
export async function supervisar({iniciar,detenido=()=>false,ahora=Date.now,
  esperar=ms=>new Promise(r=>setTimeout(r,ms)),avisar=()=>{},maxReinicios=3,ventanaMs=60_000}){
  let marcas=[];
  while(!detenido()){
    const {code,signal}=await iniciar();
    if(detenido()||signal||code!==CODIGO_REINICIO)return code??(signal==='SIGINT'?130:signal==='SIGTERM'?143:1);
    const t=ahora();marcas=marcas.filter(x=>t-x<ventanaMs);
    if(marcas.length>=maxReinicios){avisar('Demasiados reinicios seguidos. Inicia Raven manualmente.');return 1}
    marcas.push(t);
    avisar('Raven se está reiniciando...');
    await esperar(400);
  }
  return 0;
}
