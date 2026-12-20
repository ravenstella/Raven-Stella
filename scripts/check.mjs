import fs from 'node:fs';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
function walk(dir){return fs.readdirSync(dir,{withFileTypes:true}).flatMap(e=>['node_modules','session','data','.git'].includes(e.name)?[]:e.isDirectory()?walk(path.join(dir,e.name)):[path.join(dir,e.name)]);}
const files=walk('.').filter(p=>/\.(js|mjs)$/.test(p));
let fails=0;
for(const f of files){const r=spawnSync(process.execPath,['--check',f],{stdio:'inherit'});if(r.status!==0)fails++;}
console.log('Sintaxis: '+(files.length-fails)+'/'+files.length+' archivos correctos.');
process.exitCode=fails?1:0;
