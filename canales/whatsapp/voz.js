/*
 * SonIA · Voz para WhatsApp (accesibilidad)
 * ------------------------------------------------------------
 * - Transcribe las notas de voz que envía el colaborador (voz a texto).
 * - Convierte las respuestas en una nota de voz (texto a voz).
 * - Convierte las infografías SVG en PNG para enviarlas como imagen.
 *
 * Todo corre en el servidor local, sin enviar audio a terceros:
 *   Voz a texto: whisper.cpp u otro motor de línea de comandos (STT_CMD)
 *   Texto a voz: Piper u otro motor de línea de comandos (TTS_CMD)
 *   Conversión de audio: ffmpeg (FFMPEG_CMD, por defecto "ffmpeg")
 *   SVG a PNG: paquete opcional @resvg/resvg-js
 *
 * Plantillas de comando (variables de entorno). Marcadores disponibles:
 *   {entrada} archivo de entrada · {salida} archivo de salida · {base} ruta sin extensión
 * Ejemplos:
 *   STT_CMD="whisper-cli -m /opt/modelos/ggml-small.bin -l es -f {entrada} -otxt -of {base}"
 *   TTS_CMD="piper --model /opt/modelos/es_MX-voz.onnx --output_file {salida}"   (el texto entra por stdin)
 */
'use strict';

var fs = require('fs');
var os = require('os');
var path = require('path');
var crypto = require('crypto');
var childProcess = require('child_process');

var STT_CMD = process.env.STT_CMD || '';
var TTS_CMD = process.env.TTS_CMD || '';
var FFMPEG = process.env.FFMPEG_CMD || 'ffmpeg';

var resvg = null;
try { resvg = require('@resvg/resvg-js'); } catch (e) { resvg = null; }

function tmp(ext) { return path.join(os.tmpdir(), 'sonia-' + crypto.randomBytes(8).toString('hex') + ext); }
function borrar(archivos) { archivos.forEach(function (a) { try { fs.unlinkSync(a); } catch (e) { /* ya no existe */ } }); }

/** Ejecuta una plantilla de comando sin shell (los argumentos no pasan por un intérprete). */
function ejecutar(plantilla, valores, stdinTexto) {
  return new Promise(function (ok, falla) {
    var partes = plantilla.trim().split(/\s+/).map(function (p) {
      return p.replace(/\{(entrada|salida|base)\}/g, function (_, k) { return valores[k]; });
    });
    var proc = childProcess.spawn(partes[0], partes.slice(1), { stdio: ['pipe', 'ignore', 'pipe'] });
    var err = '';
    proc.stderr.on('data', function (d) { err += d; });
    proc.on('error', falla);
    proc.on('close', function (code) { code === 0 ? ok() : falla(new Error(partes[0] + ' terminó con código ' + code + ': ' + err.slice(-300))); });
    if (stdinTexto) proc.stdin.write(stdinTexto);
    proc.stdin.end();
  });
}

var capacidades = {
  vozATexto: !!STT_CMD,
  textoAVoz: !!TTS_CMD,
  imagenes: !!resvg
};

/** Nota de voz (OGG/Opus de WhatsApp) -> texto. Devuelve '' si no se entendió. */
async function transcribir(bufferAudio) {
  if (!capacidades.vozATexto) throw new Error('STT_CMD no configurado');
  var ogg = tmp('.ogg'), wav = tmp('.wav'), base = wav.replace(/\.wav$/, '');
  try {
    fs.writeFileSync(ogg, bufferAudio);
    await ejecutar(FFMPEG + ' -y -loglevel error -i {entrada} -ar 16000 -ac 1 {salida}', { entrada: ogg, salida: wav });
    await ejecutar(STT_CMD, { entrada: wav, salida: base + '.txt', base: base });
    var texto = fs.existsSync(base + '.txt') ? fs.readFileSync(base + '.txt', 'utf8') : '';
    return texto.replace(/\[[^\]]*\]/g, ' ').replace(/\s+/g, ' ').trim();
  } finally { borrar([ogg, wav, base + '.txt']); }
}

/** Texto -> nota de voz OGG/Opus lista para subir a WhatsApp. */
async function sintetizar(texto) {
  if (!capacidades.textoAVoz) throw new Error('TTS_CMD no configurado');
  var wav = tmp('.wav'), ogg = tmp('.ogg');
  try {
    await ejecutar(TTS_CMD, { salida: wav, base: wav.replace(/\.wav$/, '') }, texto);
    await ejecutar(FFMPEG + ' -y -loglevel error -i {entrada} -c:a libopus -b:a 32k -ac 1 {salida}', { entrada: wav, salida: ogg });
    return fs.readFileSync(ogg);
  } finally { borrar([wav, ogg]); }
}

/** SVG -> PNG (requiere el paquete opcional @resvg/resvg-js). */
function svgAPng(svg) {
  if (!resvg) throw new Error('Instala @resvg/resvg-js para enviar infografías como imagen');
  return new resvg.Resvg(svg, { fitTo: { mode: 'width', value: 1080 }, font: { loadSystemFonts: true } }).render().asPng();
}

module.exports = { capacidades: capacidades, transcribir: transcribir, sintetizar: sintetizar, svgAPng: svgAPng };
