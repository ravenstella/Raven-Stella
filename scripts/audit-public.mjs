import {readdir,readFile} from 'node:fs/promises';
import path from 'node:path';
const blockedDir=/^(?:session|auth|auth_info_baileys|data|backups|downloads|cache|logs?|tmp|temp|\.venv.*|venv|\.private.*)$/i;
const blockedFile=/^(?:\.env(?:\..*)?|\.npmrc|credentials\.json|creds\.json|secrets\.json|cookies\.txt|stats-export-.*\.json)$|\.(?:log|bak|tmp|db|sqlite\d*|pem|key|p12|pfx|zip|session)$/i;
const patterns=[
 ['API key',/AIza[\w-]{30,}|gh[pousr]_[\w]{20,}|sk-(?:proj-)?[\w-]{20,}|tvly-[\w-]{15,}/g],
 ['Credenciales en URL',/https?:\/\/[^\s/@:]+:[^\s/@]+@[^\s/]+/g],
 ['Invite de WhatsApp',/https:\/\/chat\.whatsapp\.com\/[A-Za-z0-9_-]{10,}/g],
 ['JID literal',/\b\d{7,}(?:-\d+)?@(?:s\.whatsapp\.net|g\.us|lid)\b/g],
 ['Ruta de usuario',/[A-Za-z]:[\\/]+Users[\\/]+[^\s'"`]+/gi]
];
let total=0,fallos=0;
async function walk(dir){
 for(const ent of await readdir(dir,{withFileTypes:true})){
  const p=path.join(dir,ent.name),rel=path.relative('.',p);
  if(ent.name==='.git'||ent.name==='node_modules')continue;
  if(ent.isSymbolicLink()){console.log('REVISAR enlace simbólico:',rel);fallos++;continue}
  if(ent.isDirectory()){if(blockedDir.test(ent.name)){console.log('EXCLUIR directorio local:',rel);fallos++;continue}await walk(p);continue}
  if(ent.name!=='.env.example'&&blockedFile.test(ent.name)){console.log('EXCLUIR archivo local:',rel);fallos++;continue}
  if(!ent.isFile())continue;
  total++;
  if(!/\.(?:js|mjs|py|json|md|ya?ml|txt)$/.test(ent.name)&&ent.name!=='.env.example')continue;
  const s=await readFile(p,'utf8');
  for(const [label,re] of patterns){
    // The scanner's regular expressions are not actual credentials.
    if(rel===path.join('scripts','audit-public.mjs'))continue;
    for(const m of s.matchAll(re)){
      // Known fictional test fixtures, not real phone numbers.
      if(rel.startsWith('tests'+path.sep)&&((label==='JID literal'&&/^1555010000[12]@|^123456789@/.test(m[0]))||(label==='Credenciales en URL'&&m[0].includes('example.invalid'))))continue;
      console.log('REVISAR',label,rel+':'+(s.slice(0,m.index).split('\n').length));fallos++;
    }
  }
 }
}
await walk('.');
console.log('Archivos inspeccionados: '+total+'; alertas: '+fallos+'.');
console.log('Este escaneo de patrones no constituye una auditoría completa de seguridad.');
process.exitCode=fallos?1:0;
