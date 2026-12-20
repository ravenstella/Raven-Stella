import test from 'node:test';
import assert from 'node:assert/strict';
import makeWASocket,{useMultiFileAuthState,proto} from '@whiskeysockets/baileys';
import qrcode from 'qrcode-terminal';
import {GoogleGenAI} from '@google/genai';
import {Boom} from '@hapi/boom';
import sharp from 'sharp';
import {createWorld} from '../raven-world/index.mjs';
import * as sound from '../wa-sound-sticker/src/index.js';
test('importar el motor de WhatsApp y otros componentes sin crear una conexión',()=>{
 assert.equal(typeof makeWASocket,'function');
 assert.equal(typeof useMultiFileAuthState,'function');
 assert.equal(typeof qrcode.generate,'function');
 assert.equal(typeof GoogleGenAI,'function');
 assert.equal(typeof Boom,'function');
 assert.equal(typeof sound.installSoundStickerCodec,'function');
 sound.installSoundStickerCodec(proto);
});
test('Sharp procesa una imagen sintética en memoria',async()=>{
 const png=await sharp({create:{width:2,height:2,channels:3,background:'#000000'}}).png().toBuffer();
 const meta=await sharp(png).metadata();assert.equal(meta.width,2);assert.equal(meta.height,2);
});
test('el mundo virtual inicia SQLite en memoria, sin datos reales',()=>{
 const world=createWorld(':memory:');
 assert.equal(typeof world.handle,'function');
 assert.equal(typeof world.enabled(),'boolean');
});
