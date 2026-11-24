/*
 * SonIA · Pruebas automáticas
 * Ejecutar: node pruebas/pruebas.js
 *
 * 1. Escenarios del guion de demostración (lo que se mostrará al comité).
 * 2. Cobertura: cada tema responde en cada nómina, con fuente.
 * 3. Límites de WhatsApp en todos los mensajes generados.
 * 4. Payloads del adaptador de WhatsApp.
 */
'use strict';
var path = require('path');
var KB = require(path.join(__dirname, '..', 'kb', 'conocimiento.js'));
var motorLib = require(path.join(__dirname, '..', 'core', 'motor.js'));
var graficos = require(path.join(__dirname, '..', 'core', 'infografias.js'));
var motor = motorLib.crearMotor(KB, { graficos: graficos, vozDisponible: true });
var wa = require(path.join(__dirname, '..', 'canales', 'whatsapp', 'adaptador.js'));

var fallas = 0, total = 0;
function ok(cond, nombre, detalle) {
  total++;
  if (cond) console.log('  ✔ ' + nombre);
  else { fallas++; console.log('  ✘ ' + nombre + (detalle ? '\n      ' + detalle : '')); }
}
function conversar(pasos, nomina) {
  var s = motor.nuevaSesion(), salidas = [];
  if (nomina) { s.iniciado = true; s.nomina = nomina; s.avisoMostrado = true; }
  pasos.forEach(function (p) {
    salidas.push(motor.procesar(s, typeof p === 'string' ? { tipo: 'texto', texto: p } : p));
  });
  return { s: s, salidas: salidas, ultima: salidas[salidas.length - 1] };
}
function temaRespondido(salida) {
  var e = salida.eventos.filter(function (x) { return x.tipo === 'respondida'; })[0];
  return e ? e.tema : null;
}
function texto(salida) { return salida.mensajes.map(function (m) { return m.texto || ''; }).join('\n'); }

/* ---------- 1. Guion de demostración ---------- */
var guion = [
  { nombre: 'Primer contacto: saludo cordial que pregunta el grupo de personal', pasos: ['Hola'], nomina: null,
    prueba: function (r) { var t = texto(r.ultima); return /grupo de personal/i.test(t) && !/nómina/i.test(t) && r.ultima.mensajes.some(function (m) { return m.tipo === 'lista' && m.secciones[0].titulo === 'Grupo de personal'; }); } },
  { nombre: 'Pregunta antes de elegir nómina queda en espera y se responde después', pasos: ['necesito un certificado laboral', { tipo: 'opcion', id: 'nom:operativa' }], nomina: null,
    prueba: function (r) { return temaRespondido(r.ultima) === 'certificado' && /Angela Quintero/.test(texto(r.ultima)); } },
  { nombre: 'Certificado laboral cambia según la nómina (administrativa → Prebelnet)', pasos: ['cómo saco una carta laboral'], nomina: 'administrativa',
    prueba: function (r) { return /Prebelnet/.test(texto(r.ultima)); } },
  { nombre: 'Crédito de educación con requisitos y fuente', pasos: ['me prestan plata para estudiar en la universidad?'], nomina: 'operativa',
    prueba: function (r) { return temaRespondido(r.ultima) === 'credito_educacion' && /Fuente: CRE/.test(texto(r.ultima)); } },
  { nombre: 'Pregunta general de créditos: aclara con las líneas', pasos: ['háblame de los créditos'], nomina: 'operativa',
    prueba: function (r) { return r.ultima.eventos.some(function (e) { return e.tipo === 'aclaracion'; }); } },
  { nombre: 'Fuera de alcance: salario mínimo usa el mensaje oficial', pasos: ['¿cuál es el salario mínimo?'], nomina: 'operativa',
    prueba: function (r) { return /no está disponible en este momento/.test(texto(r.ultima)); } },
  { nombre: 'Incapacidad: responde con canal y advierte el dato en validación', pasos: ['me incapacitaron, a dónde la mando?'], nomina: 'impulso',
    prueba: function (r) { var t = texto(r.ultima); return /lucia\.mejias/.test(t) && /validación/.test(t); } },
  { nombre: 'Momento de vida: "tuve un hijo" reúne auxilio, EPS y caja', pasos: ['tuve un hijo, ¿qué debo hacer?'], nomina: 'administrativa',
    prueba: function (r) { return temaRespondido(r.ultima) === 'momento_hijo' && r.ultima.mensajes.some(function (m) { return m.tipo === 'lista'; }); } },
  { nombre: 'Cesantías para comprar casa va al motivo exacto', pasos: ['quiero sacar las cesantías para comprar casa'], nomina: 'operativa',
    prueba: function (r) { return temaRespondido(r.ultima) === 'ces_compra'; } },
  { nombre: 'Accidente de trabajo se escala a una persona', pasos: ['tuve un accidente de trabajo'], nomina: 'operativa',
    prueba: function (r) { return r.ultima.eventos.some(function (e) { return e.tipo === 'escalada'; }); } },
  { nombre: 'Feedback negativo deriva al responsable', pasos: ['vacaciones', { tipo: 'opcion', id: 'fb:no:vacaciones' }], nomina: 'operativa',
    prueba: function (r) { return r.ultima.eventos.some(function (e) { return e.tipo === 'derivada'; }); } },
  { nombre: 'Practicante sin trámite documentado recibe derivación honesta', pasos: ['días de vacaciones'], nomina: 'practicante',
    prueba: function (r) { return /documentado para practicantes/.test(texto(r.ultima)); } },
  { nombre: 'Mascotas: perro enfermo encuentra el crédito', pasos: ['mi perro necesita una cirugía'], nomina: 'administrativa',
    prueba: function (r) { return temaRespondido(r.ultima) === 'credito_mascotas'; } },
  { nombre: 'Gafas encuentra el auxilio visual', pasos: ['hay auxilio para gafas?'], nomina: 'operativa',
    prueba: function (r) { return temaRespondido(r.ultima) === 'aux_visual'; } },
  { nombre: 'Permiso de un día lo da el jefe', pasos: ['necesito un permiso para mañana'], nomina: 'operativa',
    prueba: function (r) { return temaRespondido(r.ultima) === 'permisos'; } },
  { nombre: 'Traslado de EPS advierte no compartir datos en el chat', pasos: ['quiero cambiarme de eps'], nomina: 'operativa',
    prueba: function (r) { return /no compartas esos datos/.test(texto(r.ultima)); } },
  { nombre: 'Tema de fase 2 (seguro de vida) se reconoce y deriva con honestidad', pasos: ['tengo seguro de vida?'], nomina: 'operativa',
    prueba: function (r) { return r.ultima.eventos.some(function (e) { return e.tipo === 'derivada' && e.motivo === 'fase2'; }); } },
  { nombre: 'Palabra suelta con dos destinos (predial) pide aclarar', pasos: ['predial'], nomina: 'operativa',
    prueba: function (r) { return r.ultima.eventos.some(function (e) { return e.tipo === 'aclaracion' && e.opciones; }); } },
  { nombre: 'Nómina en el mismo mensaje que la pregunta', pasos: ['soy operativa y necesito saber mis vacaciones'], nomina: null,
    prueba: function (r) { return temaRespondido(r.ultima) === 'vacaciones' && /jefe, coordinador o líder/.test(texto(r.ultima)); } }
];
console.log('\n1. Guion de demostración');
guion.forEach(function (g) {
  var r = conversar(g.pasos, g.nomina);
  var bien = false; try { bien = g.prueba(r); } catch (e) { bien = false; }
  ok(bien, g.nombre, bien ? '' : JSON.stringify(r.ultima.eventos) + ' | ' + texto(r.ultima).slice(0, 160));
});

/* ---------- 2. Cobertura ---------- */
console.log('\n2. Cobertura de temas por nómina');
var sinFuente = [], vacias = [];
var mvp = KB.temas.filter(function (t) { return !t.fase || t.fase === 1; });
mvp.forEach(function (t) {
  KB.nominas.forEach(function (n) {
    var r = conversar([{ tipo: 'opcion', id: 'tema:' + t.id }], n.id);
    var tx = texto(r.ultima);
    if (!/Fuente:/.test(tx)) sinFuente.push(t.id + '/' + n.id);
    if (temaRespondido(r.ultima) !== t.id) vacias.push(t.id + '/' + n.id);
  });
});
ok(vacias.length === 0, 'Los ' + mvp.length + ' temas del MVP responden en las ' + KB.nominas.length + ' nóminas', vacias.join(', '));
ok(sinFuente.length === 0, 'Toda respuesta cita su fuente', sinFuente.join(', '));
var ids = {}; KB.temas.forEach(function (t) { ids[t.id] = 1; });
var rotos = [];
KB.temas.forEach(function (t) { (t.seguimiento || []).forEach(function (s) { if (!ids[s]) rotos.push(t.id + '→' + s); }); });
KB.categorias.forEach(function (c) { c.temas.forEach(function (s) { if (!ids[s]) rotos.push(c.id + '→' + s); }); });
ok(rotos.length === 0, 'Todos los enlaces entre temas existen', rotos.join(', '));

/* ---------- 3. Límites de WhatsApp ---------- */
console.log('\n3. Límites de WhatsApp');
var violaciones = [];
function revisar(m, origen) {
  if (m.tipo === 'texto' && m.texto.length > 4096) violaciones.push(origen + ': texto > 4096');
  if (m.tipo === 'botones') {
    if (m.botones.length > 3) violaciones.push(origen + ': > 3 botones');
    m.botones.forEach(function (b) { if (b.titulo.length > 20) violaciones.push(origen + ': botón > 20 "' + b.titulo + '"'); });
    if (m.texto.length > 1024) violaciones.push(origen + ': cuerpo de botones > 1024');
  }
  if (m.tipo === 'lista') {
    var filas = 0;
    m.secciones.forEach(function (s) {
      if (s.titulo.length > 24) violaciones.push(origen + ': sección > 24');
      s.filas.forEach(function (f) {
        filas++;
        if (f.titulo.length > 24) violaciones.push(origen + ': fila > 24 "' + f.titulo + '"');
        if (f.descripcion.length > 72) violaciones.push(origen + ': descripción > 72 "' + f.descripcion + '"');
        if (f.id.length > 200) violaciones.push(origen + ': id > 200');
      });
    });
    if (filas > 10) violaciones.push(origen + ': > 10 filas');
    if (m.boton.length > 20) violaciones.push(origen + ': botón de lista > 20');
    if (m.texto.length > 1024) violaciones.push(origen + ': cuerpo de lista > 1024');
  }
}
var recortados = [];
KB.temas.forEach(function (t) {
  if (t.titulo.length > 24) recortados.push('título ' + t.id);
  if ((t.descripcion || '').length > 72) recortados.push('descripción ' + t.id);
  KB.nominas.forEach(function (n) {
    conversar([{ tipo: 'opcion', id: 'tema:' + t.id }], n.id).ultima.mensajes.forEach(function (m) { revisar(m, t.id + '/' + n.id); });
  });
});
KB.categorias.forEach(function (c) {
  conversar([{ tipo: 'opcion', id: 'cat:' + c.id }], 'operativa').ultima.mensajes.forEach(function (m) { revisar(m, 'cat ' + c.id); });
});
conversar(['menu'], 'operativa').ultima.mensajes.forEach(function (m) { revisar(m, 'menú'); });
ok(violaciones.length === 0, 'Ningún mensaje supera los límites de WhatsApp', violaciones.slice(0, 8).join(' | '));
ok(recortados.length === 0, 'Ningún título o descripción necesita recortarse', recortados.join(', '));

/* ---------- 4. Adaptador ---------- */
console.log('\n4. Adaptador WhatsApp Cloud API');
var r = conversar(['hola'], null);
var payloads = r.ultima.mensajes.map(function (m) { return wa.payloadParaWhatsApp('573000000000', m); });
ok(payloads[0].type === 'text' && payloads[1].type === 'interactive' && payloads[1].interactive.type === 'list', 'Bienvenida: texto + lista interactiva');
ok(wa.entradaDesdeWhatsApp({ type: 'interactive', interactive: { type: 'list_reply', list_reply: { id: 'nom:operativa', title: 'Operativa' } } }).id === 'nom:operativa', 'Respuesta de lista se convierte en opción');
ok(wa.entradaDesdeWhatsApp({ type: 'text', text: { body: 'hola' } }).texto === 'hola', 'Texto entrante se convierte en entrada de texto');
ok(wa.entradaDesdeWhatsApp({ type: 'audio' }).tipo === 'no_soportado', 'Audio se marca como no soportado');

/* ---------- 5. Infografías ---------- */
console.log('\n5. Infografías');
var infs = KB.infografias || [];
ok(infs.length === 6, 'Hay 6 infografías definidas');
var malas = infs.filter(function (i) { var svg = graficos.generarSVG(i); return !/^<svg[\s\S]*<\/svg>$/.test(svg) || /undefined|NaN/.test(svg); });
ok(malas.length === 0, 'Todas generan un SVG válido, sin valores vacíos', malas.map(function (i) { return i.id; }).join(', '));
ok(infs.every(function (i) { return graficos.generarSVG(i).indexOf('#072B3A') !== -1 && graficos.generarSVG(i).indexOf('#40637D') !== -1; }), 'Usan los colores corporativos de prebel.com');
ok(infs.every(function (i) { var a = graficos.textoAlternativo(i); return a.indexOf(i.titulo) === 0 && a.indexOf('Fuente:') !== -1; }), 'Cada infografía tiene texto alternativo completo con fuente');
ok(infs.every(function (i) { return !i.tema || KB.temas.some(function (t) { return t.id === i.tema; }); }), 'Cada infografía apunta a un tema existente');
var ri = conversar(['infografía de créditos'], 'operativa');
ok(ri.ultima.mensajes[0].tipo === 'imagen' && ri.ultima.mensajes[0].infografia === 'inf_creditos', 'Pedir "infografía de créditos" envía esa imagen');
ok(ri.ultima.mensajes[0].texto.length <= 1024, 'El pie de foto respeta el límite de 1024 caracteres');
var rt = conversar(['auxilio educativo'], 'operativa');
ok(rt.ultima.mensajes.some(function (m) { return m.tipo === 'lista' && m.secciones[0].filas[0].id === 'inf:inf_auxilios_educativos'; }), 'Un tema con infografía la ofrece como primera opción relacionada');
ok(conversar(['menu'], 'operativa').ultima.mensajes[0].secciones[0].filas.some(function (f) { return f.id === 'cat:infografias'; }), 'El menú principal incluye Infografías');

/* ---------- 6. Accesibilidad y voz ---------- */
console.log('\n6. Accesibilidad y voz');
var ra = conversar(['modo accesible'], 'operativa');
ok(ra.s.accesible && ra.ultima.mensajes.every(function (m) { return m.tipo === 'texto'; }), 'Modo accesible: todo llega como texto, sin listas ni botones');
ok(/\n1\. /.test(texto(ra.ultima)) && /Responde con el número/.test(texto(ra.ultima)), 'Modo accesible: opciones numeradas con instrucción');
var rn = conversar(['menu', '3'], 'operativa');
ok(rn.ultima.mensajes[0].tipo === 'lista' && /Créditos/.test(rn.ultima.mensajes[0].texto), 'Responder "3" elige la tercera opción del menú');
var rw = conversar(['menu', 'la tres'], 'operativa');
ok(/Créditos/.test(texto(rw.ultima)), 'Responder "la tres" (como se dice en voz) también funciona');
var rx = conversar(['modo accesible', 'auxilio educativo', 'uno'], 'operativa');
ok(rx.ultima.mensajes[0].tipo === 'imagen', 'En modo accesible, "uno" abre la infografía ofrecida');
ok(conversar(['modo accesible', 'modo normal'], 'operativa').s.accesible === false, '"modo normal" desactiva el modo accesible');
var rv = conversar(['vacaciones'], 'operativa');
var guion = motor.guionDeVoz(rv.ultima);
ok(guion.indexOf('*') === -1 && guion.indexOf('Fuente') === -1 && /Opción 1/.test(guion), 'El guion de voz no lee símbolos ni fuentes y enumera las opciones');
ok(motorLib.textoParaVoz('Hasta 2 SMLMV al 6 % EA').indexOf('salarios mínimos mensuales legales vigentes') !== -1 && /6 por ciento efectivo anual/.test(motorLib.textoParaVoz('6 % EA')), 'Siglas y porcentajes se leen en palabras');
ok(wa.entradaDesdeWhatsApp({ type: 'audio', audio: { id: 'm1', mime_type: 'audio/ogg; codecs=opus', voice: true } }).tipo === 'audio', 'Nota de voz entrante se reconoce como audio');
ok(wa.payloadParaWhatsApp('57', { tipo: 'imagen', texto: 'x' }, { id: 'abc' }).image.id === 'abc', 'Infografía sale como imagen con pie de foto');
ok(wa.payloadParaWhatsApp('57', { tipo: 'imagen', texto: 'desc' }, null).type === 'text', 'Sin imagen disponible, se envía la descripción en texto');
ok(wa.payloadParaWhatsApp('57', { tipo: 'audio' }, { id: 'v1' }).audio.id === 'v1', 'Respuesta de voz sale como audio');

/* ---------- 7. Tono y cierre con calificación ---------- */
console.log('\n7. Tono y cierre con calificación');
var rc = conversar(['vacaciones'], 'operativa');
ok(KB.mensajes.aperturas.some(function (a) { return texto(rc.ultima).indexOf(a) === 0; }), 'Las respuestas abren con una frase cordial');
ok(texto(conversar(['me caí en la planta'], 'operativa').ultima).indexOf('Lamento lo que pasó') === 0, 'Los casos delicados abren con empatía, no con "¡Claro!"');
var rs = conversar(['vacaciones', { tipo: 'opcion', id: 'fb:si:vacaciones' }], 'operativa');
ok(rs.ultima.mensajes[0].botones.some(function (b) { return b.id === 'fin'; }), 'Después de "me sirvió" ofrece otra consulta o terminar');
var rf = conversar(['vacaciones', { tipo: 'opcion', id: 'fin' }], 'operativa');
var lc = rf.ultima.mensajes[0];
ok(lc.tipo === 'lista' && /1 a 5/.test(lc.texto) && lc.secciones[0].filas.length === 5 && lc.secciones[0].filas[0].id === 'cal:1', 'Terminar pide calificar de 1 a 5');
ok(rf.ultima.mensajes.length === 1, 'El cierre no muestra otros menús');
var r5 = conversar(['eso es todo', '5'], 'operativa');
ok(r5.ultima.eventos.some(function (e) { return e.tipo === 'calificacion' && e.valor === 5; }) && /Muchas gracias/.test(texto(r5.ultima)), 'Escribir "5" registra la calificación y agradece');
var r1 = conversar(['chao', 'le doy un 1'], 'operativa');
ok(r1.ultima.eventos.some(function (e) { return e.tipo === 'calificacion' && e.valor === 1; }) && /Stefanny/.test(texto(r1.ultima)), 'Una calificación baja ofrece hablar con una persona');
var rg = conversar(['gracias', { tipo: 'opcion', id: 'fin' }, { tipo: 'opcion', id: 'cal:4' }], 'operativa');
ok(rg.ultima.eventos.some(function (e) { return e.tipo === 'calificacion' && e.valor === 4; }), '"Gracias" lleva a terminar y calificar');
var rcam = conversar(['cambiar grupo'], 'operativa');
ok(/grupo de personal/.test(texto(rcam.ultima)), '"cambiar grupo" pregunta de nuevo el grupo de personal');

console.log('\nResultado: ' + (total - fallas) + ' de ' + total + ' pruebas aprobadas.\n');
process.exitCode = fallas ? 1 : 0;
