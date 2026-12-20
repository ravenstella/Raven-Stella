import {ejecutar} from './motor.mjs';
// Análisis acotado de señales; no interpreta personas ni significado visual.
export async function analizarSenales(f,signal){
 const max=Math.min(f.meta.dur,45),out={segundos:max};if(f.meta.img||max<=0)return out;
 const base=['-hide_banner','-loglevel','error','-nostdin','-protocol_whitelist','file,pipe','-threads','2','-i',f.file,'-t',String(max)];
 if(f.meta.v){const r=await ejecutar('ffmpeg',[...base,'-an','-vf',"scale=320:-2,fps=8,select='gt(scene,0.35)',metadata=print:file=-",'-f','null','-'],{signal,timeout:45000,cap:64*1024});out.cortes=[...r.matchAll(/pts_time:([\d.]+)/g)].map(x=>Number(x[1])).filter(x=>x<=max).slice(0,30);}
 if(f.meta.a){const r=await ejecutar('ffmpeg',[...base,'-vn','-af','silencedetect=n=-35dB:d=0.5,ametadata=print:file=-','-f','null','-'],{signal,timeout:45000,cap:64*1024});out.silencios=[...r.matchAll(/lavfi\.silence_start=([\d.]+)/g)].map(x=>Number(x[1])).filter(x=>x<=max).slice(0,30);}
 return out;
}
