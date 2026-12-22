import test from 'node:test';
import assert from 'node:assert/strict';
import {join} from 'node:path';
import {PERFILES,perfilAvanzado,planSistema,planNavegador,planNode} from '../scripts/instalacion-plan.mjs';
import {entornoPython,pythonProyecto,entornoHerramientas} from '../raven-core/herramientas.mjs';
import {verificarArchivosActualizacion} from '../scripts/update.mjs';

test('Windows instala solo requisitos de sistema detectados como faltantes',()=>{
 const plan=planSistema('windows',{python:true,ffmpeg:false,ocr:false,git:true});
 assert.deepEqual(plan.map(p=>p.args[2]),['Gyan.FFmpeg','UB-Mannheim.TesseractOCR']);
 assert.ok(plan.every(p=>p.cmd==='winget'&&p.args.includes('--exact')));
 assert.deepEqual(planSistema('windows',{python:true,ffmpeg:true,ocr:true,git:true}),[]);
});
test('Termux instala paquetes propios, no usa sudo ni Chromium, y mantiene versión Sharp',()=>{
 const p=planSistema('termux',{});
 assert.ok(p.every(x=>x.cmd==='pkg'));assert.ok(p[1].args.includes('python-pip'));assert.ok(p[1].args.includes('tesseract'));
 assert.deepEqual(planNode('termux','0.35.6'),[['ci'],['install','--no-save','--package-lock=false','@img/sharp-wasm32@0.35.6']]);
 assert.equal(planNavegador('termux'),null);assert.equal(perfilAvanzado('termux','arm64'),false);
});
test('Linux instala paquetes apt para OCR y dependencias Chromium; no cambia el lockfile',()=>{
 const p=planSistema('linux',{});
 assert.ok(p.every(x=>x.cmd==='sudo'));
 assert.ok(p[1].args.includes('python3-venv'));assert.ok(p[1].args.includes('tesseract-ocr-spa'));assert.ok(p[1].args.includes('tesseract-ocr-eng'));
 assert.deepEqual(planNavegador('linux'),['install','--with-deps','chromium']);
 assert.deepEqual(planNavegador('windows'),['install','chromium']);
 assert.deepEqual(planNode('linux','0.35.6'),[['ci']]);
});
test('Python del bot prefiere el entorno propio y aísla las tres herramientas pesadas',()=>{
 const root=join('proyecto','raven'), platform='linux';
 const paths=new Set(Object.values(PERFILES).map(p=>entornoPython(p.carpeta,{root,platform})));
 const base=entornoPython('.venv',{root,platform});paths.add(base);
 const existe=p=>paths.has(p);
 assert.equal(pythonProyecto({root,platform,existe}),base);
 for(const perfil of Object.keys(PERFILES))assert.equal(pythonProyecto({root,platform,existe,perfil}),entornoPython(PERFILES[perfil].carpeta,{root,platform}));
 assert.equal(pythonProyecto({root,platform,existe:p=>p===base,perfil:'rembg'}),base);
 assert.equal(pythonProyecto({root,platform:'win32',existe:()=>false}),'py');
});
test('entorno local añade venv y datos OCR solo si están completos; protege rutas de actualización',()=>{
 const root=join('proyecto','raven'), platform='linux',base=entornoPython('.venv',{root,platform}),tess=join(root,'.raven-tools','tessdata');
 const paths=new Set([base,join(tess,'spa.traineddata'),join(tess,'eng.traineddata')]);
 const src={PATH:'/usr/bin',RAVEN_AI_PROVIDER:'basic'},out=entornoHerramientas(src,{root,platform,existe:p=>paths.has(p)});
 assert.equal(out.VIRTUAL_ENV,join(root,'.venv'));assert.equal(out.TESSDATA_PREFIX,tess);assert.match(out.PATH,/\.venv/);
 assert.equal(src.TESSDATA_PREFIX,undefined);assert.equal(src.PATH,'/usr/bin');assert.equal(out.RAVEN_AI_PROVIDER,'basic');
 paths.delete(join(tess,'eng.traineddata'));assert.equal(entornoHerramientas(src,{root,platform,existe:p=>paths.has(p)}).TESSDATA_PREFIX,undefined);
 assert.equal(verificarArchivosActualizacion(['.raven-tools/tessdata/spa.traineddata']),false);
 assert.equal(verificarArchivosActualizacion(['.venv-whisper/bin/python']),false);
});
