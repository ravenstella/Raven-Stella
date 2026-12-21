import test from 'node:test';
import assert from 'node:assert/strict';
import {comandosProyecto,respuestaProyecto,REPOSITORIO} from '../raven-comandos/proyecto.mjs';
import {publico,comandosDe,menuPublico} from '../raven-comandos/catalogo.mjs';
import {detectPlatform,requirementsText} from '../scripts/plataforma.mjs';
import {verificarArchivosActualizacion} from '../scripts/update.mjs';

test('los comandos de proyecto son públicos, aparecen en el menú y generan información local',()=>{
  assert.equal(comandosProyecto.length,9);
  for(const cmd of comandosProyecto){
    assert.ok(comandosDe(publico).includes(cmd));
    assert.ok(respuestaProyecto(cmd));
  }
  assert.match(menuPublico(),/\.menuproyecto/);
  assert.match(respuestaProyecto('.github'),new RegExp(REPOSITORIO.replaceAll('.','\\.')));
  assert.match(respuestaProyecto('.version'),/1\.0\.0-beta\.6/);
  assert.match(respuestaProyecto('.termux'),/experimental/i);
  assert.equal(respuestaProyecto('.owner'),null);
});
test('las plataformas tienen guías independientes y Termux no se anuncia como compatible',()=>{
  assert.equal(detectPlatform({platform:'win32',env:{}}),'windows');
  assert.equal(detectPlatform({platform:'linux',env:{PREFIX:'/data/data/com.termux/files/usr'}}),'termux');
  assert.equal(detectPlatform({platform:'linux',env:{}}),'linux');
  assert.match(requirementsText('termux'),/experimental/);
  assert.match(requirementsText('windows'),/winget/);
});
test('actualizador rechaza rutas de configuración, credenciales y sesiones',()=>{
  assert.ok(verificarArchivosActualizacion(['index.js','.env.example','README.md']));
  for(const p of ['.env','SESSION/creds.json','data/foo','backups/hi','credentials.json','.env.local','.venv/bin/python','.npmrc'])assert.equal(verificarArchivosActualizacion([p]),false,p);
});
