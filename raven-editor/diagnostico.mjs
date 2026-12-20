import {randomUUID} from 'node:crypto';
// Sin JID, nombres de usuario, argumentos, URL ni rutas personales. El detalle técnico
// solo se registra localmente. El panel OWNER muestra referencia y etapa, no stderr.
const clean=(value,dir='')=>{
 let s=String(value??'');if(dir)s=s.split(dir).join('[TEMP]');
 return s.replace(/https?:\/\/[^\s"']+/gi,'[URL]').replace(/(?:[A-Za-z]:[\\/]|\/)(?:[^\r\n"'<>|\s]+[\\/])+[^\r\n"'<>|\s]*/g,'[RUTA]').replace(/\b\d{7,}(?=@|\b)/g,'[NUM]').replace(/[\x00-\x08\x0b-\x1f\x7f]/g,' ').slice(-3000);
};
export function falloEditor(e,{fase='Edición',cmd='',dir=''}={}){
 let root=e;for(let i=0;i<5&&root?.cause;i++)root=root.cause;
 const ref=randomUUID().slice(0,8).toUpperCase();
 const procesador=['ffmpeg','ffprobe','py','python3','python.exe','python','tesseract'].includes(root?.procesador)?root.procesador:'interno';
 const codigo=Number.isInteger(root?.codigoSalida)?String(root.codigoSalida):root?.senalSalida==='SIGKILL'?'SIGKILL':'—';
 const mensaje=clean(e?.message||'No se pudo editar.',dir).replace(/\s+/g,' ').slice(0,200);
 const detalle=clean(root?.detalle||root?.message||'',dir);
 const publico=root?.code||/[\\/](?:[^\s]+[\\/])/.test(mensaje)?'No se pudo completar esta etapa.':mensaje;
 return {ref,fase,cmd,procesador,codigo,mensaje,detalle,publico};
}
export function registrarFallo(log,f){
 log('EDITOR '+f.ref,`${f.fase} ${f.cmd?' .'+f.cmd:''} | ${f.procesador} | salida ${f.codigo} | ${f.mensaje}`);
 const parts=f.detalle.match(/[^\r\n]{1,160}/g)||[];
 for(const [i,line] of parts.slice(-16).entries())log('EDITOR '+f.ref+' DETALLE '+(i+1),line);
}
