/*
 * SonIA · Adaptador WhatsApp Cloud API (Meta)
 * ------------------------------------------------------------
 * Traduce en ambos sentidos:
 *   - mensaje entrante de WhatsApp  -> entrada del motor
 *   - mensaje neutro del motor      -> payload de la Graph API
 *
 * Tipos salientes: texto, lista, botones, imagen (infografía) y audio (voz).
 * Límites aplicados por el motor: 10 filas por lista, 3 botones,
 * títulos de fila de 24 caracteres, pie de imagen de 1024 caracteres.
 */
'use strict';

/** Convierte un mensaje entrante del webhook en la entrada del motor. */
function entradaDesdeWhatsApp(msg) {
  if (!msg) return null;
  if (msg.type === 'text') return { tipo: 'texto', texto: msg.text && msg.text.body };
  if (msg.type === 'interactive') {
    var i = msg.interactive || {};
    if (i.type === 'list_reply') return { tipo: 'opcion', id: i.list_reply.id };
    if (i.type === 'button_reply') return { tipo: 'opcion', id: i.button_reply.id };
  }
  if (msg.type === 'button') return { tipo: 'texto', texto: msg.button && msg.button.text };
  // Nota de voz o audio: el servidor la transcribe antes de pasarla al motor.
  if (msg.type === 'audio' && msg.audio) return { tipo: 'audio', mediaId: msg.audio.id, mime: msg.audio.mime_type, esNotaDeVoz: !!msg.audio.voice };
  return { tipo: 'no_soportado', formato: msg.type };
}

/**
 * Convierte un mensaje neutro del motor en el cuerpo de POST /messages.
 * Para imagen y audio, `media` = { id } del archivo ya subido a Meta.
 */
function payloadParaWhatsApp(destino, m, media) {
  var base = { messaging_product: 'whatsapp', recipient_type: 'individual', to: destino };
  if (m.tipo === 'texto') {
    base.type = 'text';
    base.text = { body: m.texto, preview_url: /https?:\/\//.test(m.texto) };
    return base;
  }
  if (m.tipo === 'botones') {
    base.type = 'interactive';
    base.interactive = {
      type: 'button',
      body: { text: m.texto },
      action: { buttons: m.botones.map(function (b) { return { type: 'reply', reply: { id: b.id, title: b.titulo } }; }) }
    };
    return base;
  }
  if (m.tipo === 'lista') {
    base.type = 'interactive';
    base.interactive = {
      type: 'list',
      body: { text: m.texto },
      action: {
        button: m.boton,
        sections: m.secciones.map(function (s) {
          return { title: s.titulo, rows: s.filas.map(function (f) { return { id: f.id, title: f.titulo, description: f.descripcion }; }) };
        })
      }
    };
    return base;
  }
  if (m.tipo === 'imagen') {
    if (!media || !media.id) { base.type = 'text'; base.text = { body: m.texto }; return base; } // respaldo: solo la descripción
    base.type = 'image';
    base.image = { id: media.id, caption: m.texto };
    return base;
  }
  if (m.tipo === 'audio') {
    base.type = 'audio';
    base.audio = { id: media.id };
    return base;
  }
  throw new Error('Tipo de mensaje no soportado: ' + m.tipo);
}

module.exports = { entradaDesdeWhatsApp: entradaDesdeWhatsApp, payloadParaWhatsApp: payloadParaWhatsApp };
