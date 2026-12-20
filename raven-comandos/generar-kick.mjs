// Sticker de moderación personalizado. La identidad vive en EXIF, no en los píxeles.
import {createHash,randomUUID} from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
export async function generarStickerKick({lib,carpeta,tipo,buffer,audio=null,mimetype,sonido=false}){
  if(!lib?.createSoundSticker||!lib?.injectWhatsAppExif||!lib?.parseWebpInfo)throw Error('Motor de stickers no disponible.');
  if(!['imagen','video','sticker'].includes(tipo)||!Buffer.isBuffer(buffer)||!buffer.length||buffer.length>20*1024*1024)throw Error('Archivo inválido o mayor a 20 MB.');
  let medio;
  if(tipo==='sticker'){
    if(sonido&&(!Buffer.isBuffer(audio)||!audio.length))throw Error('No pude recuperar el sonido del sticker. Reenvíalo e intenta .ks otra vez.');
    medio={webpBuffer:buffer,audioBuffer:sonido?audio:null,audioMimetype:mimetype||'audio/ogg; codecs=opus'};
  }else{
    if(sonido&&tipo!=='video')throw Error('Usa .ks con un video que tenga sonido o un sticker sonoro. Para imágenes usa .k.');
    const entrada=path.join(carpeta,tipo==='video'?'fuente.mp4':'fuente.jpg');
    await fs.writeFile(entrada,buffer);
    medio=await lib.createSoundSticker({filePath:entrada,useVideoAudio:sonido,fit:'contain',maxDurationSec:6,durationSec:tipo==='video'?6:null});
  }
  if(sonido&&(!medio.audioBuffer?.length||medio.audioBuffer.length>20*1024*1024))throw Error('No encontré una pista de audio válida.');
  const meta=lib.buildWhatsAppStickerMeta({packId:randomUUID(),packName:'RAVEN STELLA',publisher:'Raven Stella',emojis:[sonido?'🔊':'✨'],soundSha256:sonido?createHash('sha256').update(medio.audioBuffer).digest('base64'):null});
  const webpBuffer=lib.injectWhatsAppExif(medio.webpBuffer,meta);
  const info=lib.parseWebpInfo(webpBuffer);
  const cap=sonido?(lib.MAX_SOUND_STICKER_WEBP_BYTES||950000):info.isAnimated?(lib.MAX_PLAIN_ANIMATED_WEBP_BYTES||500000):(lib.MAX_PLAIN_STATIC_WEBP_BYTES||100000);
  if(webpBuffer.length>cap)throw Error('El sticker supera el tamaño permitido. Usa un archivo más corto o ligero.');
  return {...medio,...info,webpBuffer,audioBuffer:sonido?medio.audioBuffer:null,audioMimetype:sonido?medio.audioMimetype:null,soundSha256:meta['sound-sha256']||null,exifMeta:meta,emojis:meta.emojis};
}
