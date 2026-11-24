/*
 * SonIA · Generador de infografías
 * ------------------------------------------------------------
 * Convierte los datos de kb/infografias.js en una imagen SVG vertical
 * (1080 px de ancho) con la identidad visual de Prebel, y en un texto
 * alternativo completo para lectores de pantalla y para el pie de foto.
 *
 * Colores tomados de los colores globales del sitio prebel.com
 * (variables --e-global-color-*), consultado el 21-nov-2026:
 *   #072B3A azul noche · #40637D primario · #4D85AF azul · #73C1D7 celeste
 *   #5FA390 verde · #4E7470 verde grisáceo · #F0907E coral · #E3DED8 arena
 *   #55606B texto · #FFFFFF blanco
 * Tipografía del sitio: Acid Grotesk (licenciada). Respaldo: Hanken Grotesk / Arial.
 */
(function (root) {
  'use strict';

  var MARCA = {
    noche: '#072B3A', primario: '#40637D', azul: '#4D85AF', celeste: '#73C1D7', verde: '#5FA390',
    verdeGris: '#4E7470', coral: '#F0907E', arena: '#E3DED8', texto: '#55606B', blanco: '#FFFFFF',
    fuente: "'Acid Grotesk', 'Hanken Grotesk', Arial, Helvetica, sans-serif"
  };
  var ACENTOS = [MARCA.primario, MARCA.azul, MARCA.verde, MARCA.verdeGris, MARCA.celeste, MARCA.coral];
  var W = 1080, M = 64, IW = W - 2 * M;

  function esc(t) { return String(t == null ? '' : t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function anchoTexto(t, size, negrita) { return String(t).length * size * (negrita ? 0.56 : 0.52); }
  function partir(texto, ancho, size, negrita) {
    var palabras = String(texto || '').split(/\s+/).filter(Boolean), lineas = [], actual = '';
    palabras.forEach(function (p) {
      var prueba = actual ? actual + ' ' + p : p;
      if (anchoTexto(prueba, size, negrita) <= ancho || !actual) actual = prueba;
      else { lineas.push(actual); actual = p; }
    });
    if (actual) lineas.push(actual);
    return lineas;
  }
  function texto(x, y, lineas, o) {
    o = o || {};
    var lh = o.lh || Math.round(o.size * 1.25);
    return lineas.map(function (l, i) {
      return '<text x="' + x + '" y="' + (y + i * lh) + '" font-size="' + o.size + '"' + (o.peso ? ' font-weight="' + o.peso + '"' : '') +
        ' fill="' + (o.color || MARCA.noche) + '"' + (o.ancla ? ' text-anchor="' + o.ancla + '"' : '') +
        (o.espaciado ? ' letter-spacing="' + o.espaciado + '"' : '') + (o.cursiva ? ' font-style="italic"' : '') + '>' + esc(l) + '</text>';
    }).join('');
  }

  function encabezado(inf) {
    var lt = partir(inf.titulo, IW, 64, true), ls = partir(inf.subtitulo || '', IW, 30);
    var h = 112 + lt.length * 74 + ls.length * 40 + 48;
    var s = '<rect x="0" y="0" width="' + W + '" height="' + h + '" fill="' + MARCA.noche + '"/>' +
      '<circle cx="' + (W - 90) + '" cy="70" r="150" fill="' + MARCA.primario + '" fill-opacity="0.45"/>' +
      '<circle cx="' + (W - 30) + '" cy="10" r="90" fill="' + MARCA.celeste + '" fill-opacity="0.25"/>' +
      texto(M, 84, ['PREBEL · GESTIÓN HUMANA'], { size: 22, peso: 700, color: MARCA.celeste, espaciado: 3 }) +
      texto(M, 164, lt, { size: 64, peso: 700, color: MARCA.blanco, lh: 74 }) +
      texto(M, 164 + lt.length * 74 - 8, ls, { size: 30, color: MARCA.arena, lh: 40 }) +
      '<rect x="0" y="' + h + '" width="' + W + '" height="10" fill="' + MARCA.coral + '"/>';
    return { svg: s, alto: h + 10 };
  }

  function tarjetas(inf, y) {
    var gap = 32, cw = (IW - gap) / 2, svg = '', fila = 0, items = inf.items || [];
    for (var i = 0; i < items.length; i += 2) {
      var par = items.slice(i, i + 2).map(function (it) {
        return { it: it, et: partir(it.etiqueta, cw - 72, 30, true), de: partir(it.detalle || '', cw - 72, 24) };
      });
      var alto = Math.max.apply(null, par.map(function (p) { return 40 + 62 + 16 + p.et.length * 36 + 8 + p.de.length * 30 + 32; }));
      par.forEach(function (p, j) {
        var x = M + j * (cw + gap), c = ACENTOS[(i + j) % ACENTOS.length];
        svg += '<rect x="' + x + '" y="' + y + '" width="' + cw + '" height="' + alto + '" rx="20" fill="' + MARCA.arena + '" fill-opacity="0.5"/>' +
          '<rect x="' + x + '" y="' + y + '" width="10" height="' + alto + '" rx="5" fill="' + c + '"/>' +
          texto(x + 40, y + 40 + 52, [p.it.valor], { size: 56, peso: 700, color: MARCA.primario }) +
          texto(x + 40, y + 40 + 62 + 16 + 28, p.et, { size: 30, peso: 700, color: MARCA.noche, lh: 36 }) +
          texto(x + 40, y + 40 + 62 + 16 + p.et.length * 36 + 8 + 22, p.de, { size: 24, color: MARCA.texto, lh: 30 });
      });
      y += alto + gap; fila++;
    }
    return { svg: svg, y: y - gap };
  }

  function tabla(inf, y) {
    var anchos = inf.anchos || inf.columnas.map(function () { return IW / inf.columnas.length; });
    var total = anchos.reduce(function (a, b) { return a + b; }, 0);
    anchos = anchos.map(function (a) { return a * IW / total; });
    var xs = [], acc = M; anchos.forEach(function (a) { xs.push(acc); acc += a; });
    var svg = '';
    // encabezado
    var hc = inf.columnas.map(function (c, k) { return partir(c, anchos[k] - 32, 24, true); });
    var hh = Math.max.apply(null, hc.map(function (l) { return l.length; })) * 30 + 36;
    svg += '<rect x="' + M + '" y="' + y + '" width="' + IW + '" height="' + hh + '" rx="14" fill="' + MARCA.primario + '"/>';
    hc.forEach(function (l, k) { svg += texto(xs[k] + 18, y + 40, l, { size: 24, peso: 700, color: MARCA.blanco, lh: 30 }); });
    y += hh;
    inf.filas.forEach(function (f, r) {
      var celdas = f.map(function (c, k) { return partir(c, anchos[k] - 32, 26, k === 0); });
      var h = Math.max.apply(null, celdas.map(function (l) { return l.length; })) * 34 + 36;
      if (r % 2 === 0) svg += '<rect x="' + M + '" y="' + y + '" width="' + IW + '" height="' + h + '" fill="' + MARCA.arena + '" fill-opacity="0.45"/>';
      celdas.forEach(function (l, k) { svg += texto(xs[k] + 18, y + 44, l, { size: 26, peso: k === 0 ? 700 : 400, color: k === 0 ? MARCA.noche : MARCA.texto, lh: 34 }); });
      y += h;
    });
    svg += '<line x1="' + M + '" x2="' + (M + IW) + '" y1="' + y + '" y2="' + y + '" stroke="' + MARCA.primario + '" stroke-width="2"/>';
    return { svg: svg, y: y };
  }

  function pasos(inf, y) {
    var svg = '', xC = M + 40, xT = M + 112, ancho = IW - 112, ini = y;
    var bloques = inf.pasos.map(function (p) { return { p: p, t: partir(p.titulo, ancho, 32, true), d: partir(p.texto, ancho, 26) }; });
    var posiciones = [];
    bloques.forEach(function (b) {
      var h = Math.max(80, b.t.length * 40 + 10 + b.d.length * 34) + 40;
      posiciones.push({ y: y, h: h }); y += h;
    });
    svg += '<line x1="' + xC + '" x2="' + xC + '" y1="' + (ini + 40) + '" y2="' + (posiciones[posiciones.length - 1].y + 40) + '" stroke="' + MARCA.arena + '" stroke-width="6"/>';
    bloques.forEach(function (b, i) {
      var py = posiciones[i].y, c = i === bloques.length - 1 ? MARCA.verde : MARCA.coral;
      svg += '<circle cx="' + xC + '" cy="' + (py + 40) + '" r="36" fill="' + c + '"/>' +
        texto(xC, py + 52, [String(i + 1)], { size: 34, peso: 700, color: MARCA.noche, ancla: 'middle' }) +
        texto(xT, py + 34, b.t, { size: 32, peso: 700, color: MARCA.noche, lh: 40 }) +
        texto(xT, py + 34 + b.t.length * 40 + 6, b.d, { size: 26, color: MARCA.texto, lh: 34 });
    });
    return { svg: svg, y: y - 40 };
  }

  function generarSVG(inf) {
    var e = encabezado(inf), cuerpo = '', y = e.alto + 56;
    var r = inf.tipo === 'tabla' ? tabla(inf, y) : inf.tipo === 'pasos' ? pasos(inf, y) : tarjetas(inf, y);
    cuerpo += r.svg; y = r.y + 40;
    if (inf.destacado) {
      var ld = partir(inf.destacado, IW - 80, 28, true), hd = ld.length * 38 + 56;
      cuerpo += '<rect x="' + M + '" y="' + y + '" width="' + IW + '" height="' + hd + '" rx="20" fill="' + MARCA.primario + '"/>' +
        texto(M + 40, y + 28 + 30, ld, { size: 28, peso: 700, color: MARCA.blanco, lh: 38 });
      y += hd + 32;
    }
    if (inf.nota) {
      var ln = partir(inf.nota, IW - 40, 24);
      cuerpo += '<circle cx="' + (M + 8) + '" cy="' + (y + 16) + '" r="8" fill="' + MARCA.coral + '"/>' +
        texto(M + 32, y + 24, ln, { size: 24, color: MARCA.texto, lh: 32, cursiva: true });
      y += ln.length * 32 + 24;
    }
    y += 24;
    var lf = partir('Fuente: ' + inf.fuente, IW, 20);
    var pie = '<line x1="' + M + '" x2="' + (M + IW) + '" y1="' + y + '" y2="' + y + '" stroke="' + MARCA.arena + '" stroke-width="2"/>' +
      texto(M, y + 40, lf, { size: 20, color: MARCA.texto, lh: 26 }) +
      texto(M, y + 40 + lf.length * 26 + 6, ['SonIA, asistente de Gestión Humana de Prebel. Valida la información con Gestión Humana.'], { size: 20, color: MARCA.texto });
    var H = y + 40 + lf.length * 26 + 6 + 48;
    return '<svg xmlns="http://www.w3.org/2000/svg" width="' + W + '" height="' + H + '" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(inf.titulo) +
      '" font-family="' + MARCA.fuente + '"><title>' + esc(inf.titulo) + '</title><desc>' + esc(textoAlternativo(inf)) + '</desc>' +
      '<rect width="' + W + '" height="' + H + '" fill="' + MARCA.blanco + '"/>' + e.svg + cuerpo + pie + '</svg>';
  }

  /** Descripción completa en texto: pie de foto, lector de pantalla y lectura en voz alta. */
  function textoAlternativo(inf) {
    var p = [inf.titulo + (inf.subtitulo ? '. ' + inf.subtitulo : '') + '.'];
    if (inf.tipo === 'tarjetas') inf.items.forEach(function (it) { p.push('• ' + it.etiqueta + ': ' + it.valor + (it.detalle ? ', ' + it.detalle : '') + '.'); });
    if (inf.tipo === 'tabla') inf.filas.forEach(function (f) {
      p.push('• ' + f[0] + ': ' + f.slice(1).map(function (v, k) { return inf.columnas[k + 1].toLowerCase() + ' ' + v; }).join(', ') + '.');
    });
    if (inf.tipo === 'pasos') inf.pasos.forEach(function (s, i) { p.push((i + 1) + '. ' + s.titulo + ': ' + s.texto); });
    if (inf.destacado) p.push(inf.destacado);
    if (inf.nota) p.push('Nota: ' + inf.nota);
    p.push('Fuente: ' + inf.fuente + '.');
    return p.join('\n');
  }

  var api = { generarSVG: generarSVG, textoAlternativo: textoAlternativo, MARCA: MARCA };
  if (typeof module !== 'undefined' && module.exports) { module.exports = api; }
  else { root.SONIA_GRAFICOS = api; }
})(typeof self !== 'undefined' ? self : this);
