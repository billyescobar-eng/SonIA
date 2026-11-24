/*
 * SonIA · Servidor webhook para WhatsApp Cloud API
 * ------------------------------------------------------------
 * Pensado para el servidor local (on-premise) de Prebel.
 * Requiere Node.js 18 o superior (usa fetch y FormData nativos).
 *
 * Variables de entorno (ver .env.ejemplo):
 *   WA_TOKEN, WA_PHONE_ID, WA_VERIFY_TOKEN, WA_APP_SECRET   datos de la app de Meta
 *   PORT (3000), GRAPH_VERSION (v21.0; confirmar la vigente), MODO_SIMULADO=1
 *   STT_CMD, TTS_CMD, FFMPEG_CMD                            voz local (ver voz.js)
 *
 * Rutas:
 *   GET  /webhook   verificación de Meta (hub.challenge)
 *   POST /webhook   mensajes entrantes (texto, listas, botones, notas de voz)
 *   POST /simular   { "de": "prueba", "texto": "hola" } o { "opcion": "nom:operativa" }
 *   GET  /infografia/<id>.svg   vista previa de una infografía
 *   GET  /salud     estado, capacidades y métricas
 */
'use strict';

var http = require('http');
var crypto = require('crypto');
var path = require('path');
var KB = require(path.join(__dirname, '..', '..', 'kb', 'conocimiento.js'));
var graficos = require(path.join(__dirname, '..', '..', 'core', 'infografias.js'));
var motorLib = require(path.join(__dirname, '..', '..', 'core', 'motor.js'));
var adaptador = require('./adaptador.js');
var voz = require('./voz.js');

var cfg = {
  token: process.env.WA_TOKEN || '',
  phoneId: process.env.WA_PHONE_ID || '',
  verify: process.env.WA_VERIFY_TOKEN || '',
  secret: process.env.WA_APP_SECRET || '',
  port: Number(process.env.PORT || 3000),
  graph: process.env.GRAPH_VERSION || 'v21.0',
  simulado: process.env.MODO_SIMULADO === '1' || process.argv.indexOf('--simulado') !== -1 || !process.env.WA_TOKEN
};
var GRAPH = 'https://graph.facebook.com/' + cfg.graph;
var SIMULADO_AL_INICIAR = cfg.simulado; // /simular y el webhook sin firma solo existen en este modo

/** En producción faltar un dato de Meta es un error de configuración, no un motivo para pasar a simulado en silencio. */
function faltantesProduccion() {
  return ['WA_TOKEN', 'WA_PHONE_ID', 'WA_VERIFY_TOKEN', 'WA_APP_SECRET'].filter(function (k) { return !process.env[k]; });
}

var motor = motorLib.crearMotor(KB, { graficos: graficos, vozDisponible: voz.capacidades.vozATexto && voz.capacidades.textoAVoz });
var infPorId = {};
(KB.infografias || []).forEach(function (i) { infPorId[i.id] = i; });

/* Sesiones en memoria. En producción: Redis o base de datos con vencimiento.
 * Solo se guarda el estado de la conversación, nunca datos personales. */
var sesiones = new Map();
var TTL_MS = 24 * 60 * 60 * 1000;
function sesionDe(numero) {
  var clave = crypto.createHash('sha256').update(String(numero)).digest('hex'); // el número no se guarda en claro
  var s = sesiones.get(clave);
  if (!s || Date.now() - s.t > TTL_MS) { s = { t: Date.now(), datos: motor.nuevaSesion() }; sesiones.set(clave, s); }
  s.t = Date.now();
  return s.datos;
}

var metricas = { recibidos: 0, notas_de_voz: 0, respondida: 0, aclaracion: 0, sin_info: 0, derivada: 0, escalada: 0, infografia: 0, accesible: 0, feedback_si: 0, feedback_no: 0, calificaciones: 0, suma_calificaciones: 0, satisfaccion_promedio: null };
function registrar(eventos) {
  eventos.forEach(function (e) {
    if (e.tipo === 'feedback') metricas[e.util ? 'feedback_si' : 'feedback_no']++;
    else if (e.tipo === 'accesible') { if (e.activo) metricas.accesible++; }
    else if (e.tipo === 'calificacion') {
      metricas.calificaciones++; metricas.suma_calificaciones += e.valor;
      metricas.satisfaccion_promedio = Math.round(metricas.suma_calificaciones / metricas.calificaciones * 10) / 10;
    }
    else if (metricas[e.tipo] !== undefined) metricas[e.tipo]++;
  });
}

/* ---------- Graph API ---------- */
async function graph(ruta, opciones) {
  var r = await fetch(GRAPH + ruta, Object.assign({ headers: { 'Authorization': 'Bearer ' + cfg.token } }, opciones || {}));
  if (!r.ok) throw new Error('Graph API ' + r.status + ': ' + (await r.text()).slice(0, 300));
  return r;
}
async function descargarMedia(mediaId) {
  var info = await (await graph('/' + mediaId)).json();
  var r = await fetch(info.url, { headers: { 'Authorization': 'Bearer ' + cfg.token } });
  if (!r.ok) throw new Error('No se pudo descargar el audio: ' + r.status);
  return Buffer.from(await r.arrayBuffer());
}
async function subirMedia(buffer, mime, nombre) {
  var fd = new FormData();
  fd.append('messaging_product', 'whatsapp');
  fd.append('type', mime);
  fd.append('file', new Blob([buffer], { type: mime }), nombre);
  return (await (await graph('/' + cfg.phoneId + '/media', { method: 'POST', body: fd })).json()).id;
}
async function enviarPayload(cuerpo) {
  if (cfg.simulado) { console.log('[SIMULADO] ->', JSON.stringify(cuerpo).slice(0, 400)); return; }
  await graph('/' + cfg.phoneId + '/messages', { method: 'POST', headers: { 'Authorization': 'Bearer ' + cfg.token, 'Content-Type': 'application/json' }, body: JSON.stringify(cuerpo) });
}

async function enviar(destino, mensajes) {
  for (var i = 0; i < mensajes.length; i++) {
    var m = mensajes[i], media = null;
    try {
      if (m.tipo === 'imagen' && voz.capacidades.imagenes && !cfg.simulado) {
        var png = voz.svgAPng(graficos.generarSVG(infPorId[m.infografia]));
        media = { id: await subirMedia(png, 'image/png', m.infografia + '.png') };
      }
      if (m.tipo === 'imagen' && cfg.simulado) media = { id: 'simulado-' + m.infografia };
      await enviarPayload(adaptador.payloadParaWhatsApp(destino, m, media));
    } catch (e) { console.error('Error al enviar', m.tipo, e.message); }
  }
}
async function enviarVoz(destino, salida) {
  if (!voz.capacidades.textoAVoz) return;
  try {
    var guion = motor.guionDeVoz(salida);
    if (!guion) return;
    if (cfg.simulado) { console.log('[SIMULADO] -> nota de voz:', guion.slice(0, 200)); return; }
    var audio = await voz.sintetizar(guion);
    var id = await subirMedia(audio, 'audio/ogg', 'respuesta.ogg');
    await enviarPayload(adaptador.payloadParaWhatsApp(destino, { tipo: 'audio' }, { id: id }));
  } catch (e) { console.error('Error en la respuesta de voz', e.message); }
}

async function atender(numero, entrada) {
  metricas.recibidos++;
  var s = sesionDe(numero);
  if (!entrada || entrada.tipo === 'no_soportado') {
    await enviar(numero, [{ tipo: 'texto', texto: 'Por ahora puedo leer mensajes de texto' + (voz.capacidades.vozATexto ? ' y notas de voz' : '') + '. Escribe tu pregunta o "menú".' }]);
    return null;
  }
  if (entrada.tipo === 'audio') {
    metricas.notas_de_voz++;
    if (!voz.capacidades.vozATexto) {
      await enviar(numero, [{ tipo: 'texto', texto: 'Todavía no puedo escuchar notas de voz. Escribe tu pregunta, o escribe "modo accesible" para recibir las opciones numeradas.' }]);
      return null;
    }
    try {
      var texto = await voz.transcribir(await descargarMedia(entrada.mediaId));
      if (!texto) {
        await enviar(numero, [{ tipo: 'texto', texto: 'No logré entender el audio. ¿Puedes repetirlo con calma o escribirlo?' }]);
        return null;
      }
      s.vozActiva = true; // si el colaborador habla, SonIA también le responde con voz
      entrada = { tipo: 'texto', texto: texto, porVoz: true };
    } catch (e) {
      console.error('Error al transcribir', e.message);
      await enviar(numero, [{ tipo: 'texto', texto: 'Tuve un problema al escuchar tu audio. ¿Puedes escribirlo?' }]);
      return null;
    }
  }
  var salida = motor.procesar(s, entrada);
  registrar(salida.eventos);
  await enviar(numero, salida.mensajes);
  if (s.vozActiva || s.accesible) await enviarVoz(numero, salida);
  return salida;
}

/* ---------- HTTP ---------- */
function firmaValida(req, crudo) {
  if (!cfg.secret) return SIMULADO_AL_INICIAR; // sin secreto solo se acepta en modo simulado
  var firma = req.headers['x-hub-signature-256'] || '';
  var esperada = 'sha256=' + crypto.createHmac('sha256', cfg.secret).update(crudo).digest('hex');
  return firma.length === esperada.length && crypto.timingSafeEqual(Buffer.from(firma), Buffer.from(esperada));
}
function leer(req) {
  return new Promise(function (ok) { var b = []; req.on('data', function (c) { b.push(c); }); req.on('end', function () { ok(Buffer.concat(b)); }); });
}
function json(res, code, obj) { res.writeHead(code, { 'Content-Type': 'application/json; charset=utf-8' }); res.end(JSON.stringify(obj)); }

var servidor = http.createServer(async function (req, res) {
  var url = new URL(req.url, 'http://localhost');
  try {
    if (req.method === 'GET' && url.pathname === '/webhook') {
      var ok = !!cfg.verify && url.searchParams.get('hub.mode') === 'subscribe' && url.searchParams.get('hub.verify_token') === cfg.verify;
      res.writeHead(ok ? 200 : 403); return res.end(ok ? url.searchParams.get('hub.challenge') : 'forbidden');
    }
    if (req.method === 'POST' && url.pathname === '/webhook') {
      var crudo = await leer(req);
      if (!firmaValida(req, crudo)) { res.writeHead(401); return res.end(); }
      res.writeHead(200); res.end(); // Meta exige respuesta rápida
      var body = JSON.parse(crudo.toString('utf8') || '{}');
      (body.entry || []).forEach(function (en) {
        (en.changes || []).forEach(function (ch) {
          ((ch.value || {}).messages || []).forEach(function (m) { atender(m.from, adaptador.entradaDesdeWhatsApp(m)).catch(console.error); });
        });
      });
      return;
    }
    if (req.method === 'POST' && url.pathname === '/simular' && SIMULADO_AL_INICIAR) {
      var d = JSON.parse((await leer(req)).toString('utf8') || '{}');
      var entrada = d.opcion ? { tipo: 'opcion', id: d.opcion } : { tipo: 'texto', texto: d.texto };
      var prev = cfg.simulado; cfg.simulado = true;
      var salida = await atender(d.de || 'demo', entrada);
      cfg.simulado = prev;
      return json(res, 200, salida);
    }
    var mInf = url.pathname.match(/^\/infografia\/([a-z0-9_]+)\.svg$/);
    if (req.method === 'GET' && mInf && infPorId[mInf[1]]) {
      res.writeHead(200, { 'Content-Type': 'image/svg+xml; charset=utf-8' });
      return res.end(graficos.generarSVG(infPorId[mInf[1]]));
    }
    if (req.method === 'GET' && url.pathname === '/salud') {
      return json(res, 200, { estado: 'ok', kb: KB.version, simulado: cfg.simulado, capacidades: voz.capacidades, sesiones: sesiones.size, metricas: metricas });
    }
    res.writeHead(404); res.end();
  } catch (e) { console.error(e); if (!res.headersSent) json(res, 500, { error: 'interno' }); }
});

if (require.main === module) {
  var explicitoSimulado = process.env.MODO_SIMULADO === '1' || process.argv.indexOf('--simulado') !== -1;
  if (!explicitoSimulado && faltantesProduccion().length) {
    console.error('Faltan variables para producción: ' + faltantesProduccion().join(', ') + '. Complétalas en .env o usa MODO_SIMULADO=1.');
    process.exit(1);
  }
  servidor.listen(cfg.port, function () {
    console.log('SonIA escuchando en http://localhost:' + cfg.port + (cfg.simulado ? ' (modo simulado: no envía a Meta)' : ''));
    console.log('Capacidades:', JSON.stringify(voz.capacidades));
  });
}

module.exports = { servidor: servidor, atender: atender, metricas: metricas };
