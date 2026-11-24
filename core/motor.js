/*
 * SonIA · Motor conversacional
 * ------------------------------------------------------------
 * Independiente del canal: recibe una entrada y devuelve mensajes
 * neutros que cada adaptador traduce (WhatsApp Cloud API, demo web, pruebas).
 *
 * Principios:
 *  1. Solo responde con la base de conocimiento. No genera texto nuevo.
 *  2. Pregunta el grupo de personal antes de responder lo que depende de él.
 *  3. Si no encuentra el tema, lo dice y ofrece a quién acudir.
 *  4. Si dos temas compiten, pregunta en lugar de adivinar.
 *  5. Cada respuesta lleva su fuente y, si aplica, su nota de validación.
 *  6. Accesible: opciones numeradas, respuesta por número o por voz, y
 *     toda imagen acompañada de su descripción en texto.
 *
 * Entrada:  { tipo: 'texto', texto, porVoz? } | { tipo: 'opcion', id }
 * Salida:   { mensajes: [...], eventos: [...] }
 *   mensaje: { tipo: 'texto', texto }
 *          | { tipo: 'lista', texto, boton, secciones: [{ titulo, filas: [{ id, titulo, descripcion }] }] }
 *          | { tipo: 'botones', texto, botones: [{ id, titulo }] }
 *          | { tipo: 'imagen', infografia, titulo, texto (pie de foto), alt (descripción completa) }
 *   evento:  { tipo: 'respondida'|'aclaracion'|'sin_info'|'derivada'|'escalada'|'feedback'|'perfil'|'infografia'|'accesible', ... }
 */
(function (root) {
  'use strict';

  var LIM = { filaTitulo: 24, filaDesc: 72, filas: 10, boton: 20, botones: 3, texto: 4096, pie: 1024 };

  var STOP = ['de', 'la', 'el', 'mi', 'mis', 'para', 'por', 'en', 'a', 'con', 'que', 'y', 'los', 'las', 'del', 'un', 'una',
    'me', 'se', 'tu', 'tus', 'al', 'lo', 'le', 'o', 'es', 'como', 'hay', 'quiero', 'necesito', 'puedo', 'cual', 'cuales',
    'hola', 'favor', 'saber', 'informacion', 'sobre', 'tengo', 'hacer', 'pedir', 'ver', 'dame', 'muestrame', 'enviame'];

  var CLAVES_CATEGORIA = {
    nomina: ['nomina', 'quincena', 'tramites de nomina'],
    afiliaciones: ['afiliacion', 'afiliaciones', 'afiliar', 'beneficiario', 'beneficiarios', 'traslado', 'trasladarme'],
    creditos: ['credito', 'creditos', 'prestamo', 'prestamos', 'plata prestada', 'fondo de credito'],
    auxilios: ['auxilio', 'auxilios', 'bono'],
    liderazgo: ['lider', 'soy lider', 'jefe', 'licencia', 'licencias'],
    momentos: ['momento de vida', 'momentos de vida']
  };

  var CMD = {
    saludo: ['hola', 'buenas', 'buenos dias', 'buenas tardes', 'buenas noches', 'hey', 'saludos', 'inicio', 'empezar'],
    menu: ['menu', 'menu principal', 'volver', 'opciones', 'ver menu', 'ayuda'],
    persona: ['hablar con una persona', 'asesor', 'humano', 'persona', 'contacto', 'contactos', 'hablar con alguien de gestion humana'],
    perfil: ['cambiar nomina', 'cambiar perfil', 'mi nomina', 'perfil', 'cambiar grupo', 'cambiar grupo de personal', 'mi grupo', 'grupo de personal'],
    fin: ['adios', 'chao', 'chau', 'hasta luego', 'eso es todo', 'eso era todo', 'terminar', 'finalizar', 'salir', 'nada mas', 'no gracias',
      'listo eso es todo', 'ya no necesito nada mas', 'no necesito nada mas', 'gracias eso es todo', 'muchas gracias eso es todo', 'terminar conversacion'],
    gracias: ['gracias', 'muchas gracias', 'listo gracias', 'ok gracias', 'perfecto gracias'],
    accesibleOn: ['modo accesible', 'accesibilidad', 'modo voz', 'no veo', 'no veo bien', 'lector de pantalla', 'discapacidad visual',
      'soy ciego', 'soy ciega', 'baja vision', 'activar modo accesible', 'leeme', 'leer en voz alta'],
    accesibleOff: ['modo normal', 'desactivar modo accesible', 'quitar modo accesible']
  };
  var PALABRAS_INFOGRAFIA = /(infografi|imagen|grafico|resumen visual|en una imagen)/;
  var NUMEROS = { uno: 1, una: 1, primero: 1, primera: 1, dos: 2, segundo: 2, segunda: 2, tres: 3, tercero: 3, tercera: 3, cuatro: 4, cuarto: 4, cuarta: 4,
    cinco: 5, quinto: 5, quinta: 5, seis: 6, sexto: 6, sexta: 6, siete: 7, septimo: 7, septima: 7, ocho: 8, octavo: 8, octava: 8, nueve: 9, noveno: 9, novena: 9, diez: 10, decimo: 10, decima: 10 };

  function normalizar(t) {
    return (' ' + String(t || '').toLowerCase()
      .normalize('NFD').replace(/[̀-ͯ]/g, '')
      .replace(/[^a-z0-9ñ\s]/g, ' ')
      .replace(/\s+/g, ' ').trim() + ' ');
  }
  function raices(t) {
    return normalizar(t).trim().split(' ').filter(function (w) {
      return w && STOP.indexOf(w) === -1 && (w.length > 2 || w === 'bp');
    }).map(function (w) { return w.slice(0, 6); });
  }
  function recortar(s, n) { s = String(s || ''); return s.length <= n ? s : s.slice(0, n - 1) + '…'; }
  function esComando(nt, lista) { var l = nt.trim(); return lista.some(function (c) { return l === c; }); }
  function numeroElegido(nt) {
    var palabras = nt.trim().split(' ').filter(function (w) { return ['la', 'el', 'opcion', 'numero', 'quiero', 'escojo', 'elijo', 'por', 'favor', 'le', 'doy', 'pongo', 'califico', 'calificacion', 'de', 'un', 'estrellas', 'estrella', 'puntos', 'punto'].indexOf(w) === -1; });
    if (palabras.length !== 1) return null;
    var w = palabras[0];
    if (/^\d{1,2}$/.test(w)) return Number(w);
    return NUMEROS[w] || null;
  }

  /** Convierte un texto con formato de WhatsApp en texto natural para leer en voz alta. */
  function textoParaVoz(t) {
    return String(t || '')
      .replace(/\n*_Fuente:[^_\n]*_/g, '')
      .replace(/https?:\/\/\S+/g, 'el enlace que te envío por escrito')
      .replace(/[*_~]/g, '')
      .replace(/^\s*•\s*/gm, '')
      .replace(/\bSMLMV\b/g, 'salarios mínimos mensuales legales vigentes')
      .replace(/\bSMMLV\b/g, 'salarios mínimos mensuales legales vigentes')
      .replace(/(\d) % EA\b/g, '$1 por ciento efectivo anual')
      .replace(/(\d) ?%/g, '$1 por ciento')
      .replace(/\bRSE\b/g, 'R S E').replace(/\bEPS\b/g, 'E P S').replace(/\bARL\b/g, 'A R L').replace(/\bIPS\b/g, 'I P S')
      .replace(/\bBP\b/g, 'Business Partner').replace(/\bSST\b/g, 'S S T').replace(/\bRUT\b/g, 'RUT')
      .replace(/ · /g, ', ').replace(/›/g, ', luego').replace(/\n{2,}/g, '. ').replace(/\n/g, '. ')
      .replace(/\.\s*\./g, '.').replace(/\s{2,}/g, ' ').trim();
  }

  function crearMotor(KB, opciones) {
    opciones = opciones || {};
    var mostrarFuente = opciones.mostrarFuente !== false;
    var vozDisponible = !!opciones.vozDisponible;
    var umbral = opciones.umbral || 3;
    var graficos = opciones.graficos || null; // generador de infografías (para el texto alternativo)

    var porId = {};
    KB.temas.forEach(function (t) { porId[t.id] = t; });
    var catPorId = {};
    KB.categorias.forEach(function (c) { catPorId[c.id] = c; });
    var infografias = KB.infografias || [];
    var infPorId = {}, infPorTema = {};
    infografias.forEach(function (i) { infPorId[i.id] = i; if (i.tema) infPorTema[i.tema] = i; });

    var indice = KB.temas.map(function (t) {
      var claves = (t.claves || []).concat([t.titulo]);
      return {
        tema: t,
        claves: claves.map(function (c) {
          return { frase: normalizar(c), raices: raices(c), palabras: normalizar(c).trim().split(' ').length };
        })
      };
    });

    function nuevaSesion() {
      return { iniciado: false, nomina: null, pendiente: null, ultimoTema: null, avisoMostrado: false, accesible: false, opciones: [] };
    }

    /* ---------- búsqueda ---------- */
    function puntuar(texto) {
      var nt = normalizar(texto), rt = raices(texto), res = [];
      indice.forEach(function (it) {
        var mejor = 0;
        it.claves.forEach(function (c) {
          var p = 0;
          if (c.frase.trim() && nt.indexOf(c.frase) !== -1) p = 3 + c.palabras * 2;
          else if (c.raices.length && c.raices.every(function (r) { return rt.indexOf(r) !== -1; })) p = c.raices.length * 1.5 + 1;
          if (p > mejor) mejor = p;
        });
        if (mejor > 0) res.push({ tema: it.tema, puntaje: mejor });
      });
      res.sort(function (a, b) { return b.puntaje - a.puntaje; });
      return res;
    }
    function categoriaPorTexto(texto) {
      var nt = normalizar(texto), rt = raices(texto), hallada = null;
      Object.keys(CLAVES_CATEGORIA).some(function (id) {
        return CLAVES_CATEGORIA[id].some(function (c) {
          var r = raices(c);
          if (nt.indexOf(normalizar(c)) !== -1 || (r.length && r.every(function (x) { return rt.indexOf(x) !== -1; }))) { hallada = id; return true; }
          return false;
        });
      });
      return hallada;
    }
    function nominaPorTexto(texto) {
      var nt = normalizar(texto);
      if (/ administrativ/.test(nt)) return 'administrativa';
      if (/ operativ/.test(nt) || / operari/.test(nt) || / planta /.test(nt)) return 'operativa';
      if (/ impuls/.test(nt) || / mercad/.test(nt) || / mercaconsult/.test(nt) || / consultora/.test(nt) || / transferencist/.test(nt)) return 'impulso';
      if (/ practicant/.test(nt) || / practica /.test(nt)) return 'practicante';
      return null;
    }

    /* ---------- construcción de mensajes ---------- */
    function msgTexto(t) { return { tipo: 'texto', texto: recortar(t, LIM.texto) }; }
    function msgLista(texto, boton, secciones) {
      var total = 0;
      secciones = secciones.map(function (s) {
        var filas = s.filas.slice(0, Math.max(0, LIM.filas - total)).map(function (f) {
          return { id: f.id, titulo: recortar(f.titulo, LIM.filaTitulo), descripcion: recortar(f.descripcion || '', LIM.filaDesc) };
        });
        total += filas.length;
        return { titulo: recortar(s.titulo, 24), filas: filas };
      }).filter(function (s) { return s.filas.length; });
      return { tipo: 'lista', texto: texto, boton: recortar(boton, LIM.boton), secciones: secciones };
    }
    function msgBotones(texto, botones) {
      return { tipo: 'botones', texto: texto, botones: botones.slice(0, LIM.botones).map(function (b) { return { id: b.id, titulo: recortar(b.titulo, LIM.boton) }; }) };
    }
    function altDe(inf) {
      if (graficos && graficos.textoAlternativo) return graficos.textoAlternativo(inf);
      return inf.titulo + '. ' + (inf.subtitulo || '');
    }
    function msgImagen(inf) {
      var alt = altDe(inf);
      return { tipo: 'imagen', infografia: inf.id, titulo: inf.titulo, texto: recortar(alt, LIM.pie), alt: alt };
    }
    function nombreNomina(id) { var n = KB.nominas.filter(function (x) { return x.id === id; })[0]; return n ? n.titulo : id; }
    function listaNominas(texto) {
      return msgLista(texto || KB.mensajes.pedirGrupo, 'Elegir grupo', [{
        titulo: 'Grupo de personal',
        filas: KB.nominas.map(function (n) { return { id: 'nom:' + n.id, titulo: n.titulo, descripcion: n.descripcion }; })
      }]);
    }
    var sesionActual = null;
    function menuPrincipal(texto) {
      var filas = KB.categorias.map(function (c) { return { id: 'cat:' + c.id, titulo: c.titulo, descripcion: c.descripcion }; });
      if (infografias.length) filas.push({ id: 'cat:infografias', titulo: 'Infografías', descripcion: 'Beneficios, créditos y contactos en una imagen' });
      filas.push({ id: 'persona', titulo: 'Hablar con una persona', descripcion: 'Contactos de Gestión Humana según tu grupo' });
      filas.push({ id: 'acc', titulo: sesionActual && sesionActual.accesible ? 'Modo normal' : 'Modo accesible', descripcion: sesionActual && sesionActual.accesible ? 'Volver a las listas y botones' : 'Opciones numeradas, voz y descripciones' });
      filas.push({ id: 'perfil', titulo: 'Cambiar mi grupo', descripcion: 'Ahora: ' + (sesionActual && sesionActual.nomina ? nombreNomina(sesionActual.nomina) : 'sin definir') });
      return msgLista(texto || KB.mensajes.menu, 'Ver temas', [{ titulo: 'Temas', filas: filas }]);
    }
    function menuCategoria(catId) {
      if (catId === 'infografias') return menuInfografias();
      var c = catPorId[catId];
      var filas = c.temas.map(function (id) { var t = porId[id]; return { id: 'tema:' + t.id, titulo: t.titulo, descripcion: t.descripcion }; });
      filas.push({ id: 'menu', titulo: 'Volver al menú', descripcion: 'Ver todas las categorías' });
      return msgLista('*' + c.titulo + '*\n' + KB.mensajes.categoria, 'Ver temas', [{ titulo: recortar(c.titulo, 24), filas: filas }]);
    }
    function menuInfografias() {
      var filas = infografias.map(function (i) { return { id: 'inf:' + i.id, titulo: i.titulo, descripcion: i.subtitulo }; });
      filas.push({ id: 'menu', titulo: 'Volver al menú', descripcion: 'Ver todas las categorías' });
      return msgLista(KB.mensajes.infografiasMenu, 'Ver infografías', [{ titulo: 'Infografías', filas: filas }]);
    }

    function textoRespuesta(t, nomina) {
      var r = t.respuesta, partes = [];
      if (typeof r === 'string') partes.push(r);
      else {
        if (r.comun_antes) partes.push(r.comun_antes);
        if (r[nomina]) partes.push(r[nomina]);
        else if (nomina === 'practicante') partes.push(KB.mensajes.practicanteSinDato);
        else if (r.default) partes.push(r.default);
        if (r.comun_despues) partes.push(r.comun_despues);
      }
      var cuerpo = partes.join('\n\n');
      if (t.validar) cuerpo += '\n\n_Nota: ' + t.validar + '_';
      if (mostrarFuente) cuerpo += '\n\n_Fuente: ' + t.fuente + '_';
      return cuerpo;
    }
    function dependeDeNomina(t) { return typeof t.respuesta === 'object'; }
    function contactoPara(t, nomina) {
      var d = KB.directorio;
      if (t.categoria === 'creditos' || t.categoria === 'auxilios') return d.comun;
      if (t.categoria === 'liderazgo') return d.bp;
      return d[nomina] || d.administrativa;
    }

    function enviarInfografia(s, inf, salida) {
      salida.mensajes.push(msgImagen(inf));
      if (s.accesible && inf && altDe(inf).length > LIM.pie) salida.mensajes.push(msgTexto(altDe(inf)));
      salida.mensajes.push(msgBotones(KB.mensajes.algoMas, [
        { id: 'cat:infografias', titulo: 'Más infografías' },
        { id: 'menu', titulo: 'Otra consulta' },
        { id: 'fin', titulo: 'Terminar' }
      ]));
      salida.eventos.push({ tipo: 'infografia', infografia: inf.id });
    }

    function responderTema(s, t, salida) {
      s.ultimoTema = t.id;
      if (t.fase && t.fase > 1) {
        salida.mensajes.push(msgTexto((t.apertura ? t.apertura + ' ' : '') + KB.mensajes.fase2 + '\n\n' + contactoPara(t, s.nomina) +
          (mostrarFuente ? '\n\n_Fuente: ' + t.fuente + '_' : '')));
        salida.mensajes.push(msgBotones(KB.mensajes.algoMas, [{ id: 'menu', titulo: 'Otra consulta' }, { id: 'persona', titulo: 'Más contactos' }, { id: 'fin', titulo: 'Terminar' }]));
        salida.eventos.push({ tipo: 'derivada', motivo: 'fase2', tema: t.id });
        return;
      }
      salida.mensajes.push(msgTexto(aperturaDe(t) + textoRespuesta(t, s.nomina)));
      if (t.escalar) {
        salida.mensajes.push(msgTexto(KB.mensajes.escalar + '\n' + contactoPara(t, s.nomina)));
        salida.eventos.push({ tipo: 'escalada', tema: t.id });
      }
      var filas = (t.seguimiento || []).map(function (id) { return porId[id]; }).filter(Boolean)
        .map(function (x) { return { id: 'tema:' + x.id, titulo: x.titulo, descripcion: x.descripcion }; });
      var inf = infPorTema[t.id];
      if (inf) filas.unshift({ id: 'inf:' + inf.id, titulo: 'Ver infografía', descripcion: inf.titulo + ' en una imagen' });
      if (filas.length) {
        filas.push({ id: 'menu', titulo: 'Menú principal', descripcion: 'Ver todas las categorías' });
        salida.mensajes.push(msgLista(KB.mensajes.relacionados, 'Ver opciones', [{ titulo: 'Relacionados', filas: filas }]));
      }
      salida.mensajes.push(msgBotones(KB.mensajes.feedbackPregunta, [
        { id: 'fb:si:' + t.id, titulo: 'Sí, me sirvió' },
        { id: 'fb:no:' + t.id, titulo: 'No me sirvió' },
        { id: 'menu', titulo: 'Otra consulta' }
      ]));
      salida.eventos.push({ tipo: 'respondida', tema: t.id, categoria: t.categoria, confianza: t.confianza, validar: !!t.validar });
    }

    function aperturaDe(t) {
      if (t.apertura) return t.apertura + '\n\n';
      var r = typeof t.respuesta === 'string' ? t.respuesta : (t.respuesta.comun_antes || '');
      if (/^¡/.test(r)) return '';
      var a = KB.mensajes.aperturas || [];
      if (!a.length) return '';
      var h = 0; for (var i = 0; i < t.id.length; i++) h = (h * 31 + t.id.charCodeAt(i)) % 997;
      return a[h % a.length] + '\n\n';
    }
    function botonesCierre(texto) {
      return msgBotones(texto, [{ id: 'menu', titulo: 'Otra consulta' }, { id: 'fin', titulo: 'Terminar' }]);
    }
    function pedirCalificacion(s, salida) {
      s.esperandoCalificacion = true;
      var etiquetas = ['Muy insatisfecho', 'Insatisfecho', 'Neutral', 'Satisfecho', 'Muy satisfecho'];
      salida.mensajes.push(msgLista(KB.mensajes.pedirCalificacion, 'Calificar', [{
        titulo: 'Tu calificación',
        filas: etiquetas.map(function (e, i) { return { id: 'cal:' + (i + 1), titulo: (i + 1) + ' · ' + e, descripcion: '★★★★★'.slice(0, i + 1) }; })
      }]));
      salida.eventos.push({ tipo: 'cierre' });
    }
    function calificar(s, valor, salida) {
      s.esperandoCalificacion = false;
      s.calificacion = valor;
      salida.eventos.push({ tipo: 'calificacion', valor: valor, tema: s.ultimoTema });
      if (valor <= 2) {
        var d = KB.directorio;
        salida.mensajes.push(msgTexto(KB.mensajes.calificacionBaja + '\n\n' + d.comun + (s.nomina && d[s.nomina] ? '\n\n' + d[s.nomina] : '')));
      } else salida.mensajes.push(msgTexto(KB.mensajes.calificacionGracias));
      s.opciones = [];
    }

    function sinInformacion(s, texto, salida) {
      salida.mensajes.push(msgTexto(KB.mensajes.sinInformacion + '\n\n' + KB.mensajes.sinInformacionAyuda));
      salida.mensajes.push(menuPrincipal('Estos son los temas en los que sí te puedo ayudar:'));
      salida.eventos.push({ tipo: 'sin_info', texto: texto });
    }
    function directorio(s, salida) {
      var d = KB.directorio, partes = ['*' + d.titulo + '*', d.comun];
      if (s.nomina && d[s.nomina]) partes.push(d[s.nomina]);
      else partes.push(d.administrativa, d.operativa, d.impulso);
      partes.push(d.bp, KB.mensajes.aviso);
      salida.mensajes.push(msgTexto(partes.join('\n\n')));
      salida.mensajes.push(botonesCierre(KB.mensajes.algoMas));
      salida.eventos.push({ tipo: 'derivada', motivo: 'solicitud' });
    }
    function cambiarAccesible(s, activo, salida) {
      s.accesible = activo;
      salida.mensajes.push(msgTexto(activo ? KB.mensajes.accesibleOn.replace('{voz}', vozDisponible ? KB.mensajes.accesibleVoz : '') : KB.mensajes.accesibleOff));
      salida.mensajes.push(menuPrincipal());
      salida.eventos.push({ tipo: 'accesible', activo: activo });
    }

    function buscarInfografia(texto) {
      var limpio = normalizar(texto).replace(/ (infografias?|imagen(es)?|graficos?|resumen visual|en una) /g, ' ');
      var r = puntuar(limpio);
      if (r.length && infPorTema[r[0].tema.id]) return infPorTema[r[0].tema.id];
      var rt = raices(limpio), mejor = null, pm = 0;
      infografias.forEach(function (i) {
        var ri = raices(i.titulo + ' ' + (i.subtitulo || ''));
        var p = rt.filter(function (x) { return ri.indexOf(x) !== -1; }).length;
        if (p > pm) { pm = p; mejor = i; }
      });
      return mejor;
    }

    /* ---------- búsqueda por texto libre ---------- */
    function buscarYResponder(s, texto, salida) {
      var nt = normalizar(texto);
      var exacto = KB.temas.filter(function (t) { return normalizar(t.titulo) === nt; })[0];
      if (exacto) return responderTema(s, exacto, salida);
      var cat = KB.categorias.filter(function (c) { return normalizar(c.titulo) === nt; })[0];
      if (cat) { salida.mensajes.push(menuCategoria(cat.id)); salida.eventos.push({ tipo: 'aclaracion', categoria: cat.id }); return; }

      if (infografias.length && PALABRAS_INFOGRAFIA.test(nt)) {
        var inf = buscarInfografia(texto);
        if (inf) return enviarInfografia(s, inf, salida);
        salida.mensajes.push(menuInfografias()); salida.eventos.push({ tipo: 'aclaracion', categoria: 'infografias' }); return;
      }

      var r = puntuar(texto);
      if (!r.length || r[0].puntaje < umbral) {
        var c = categoriaPorTexto(texto);
        if (c) { salida.mensajes.push(menuCategoria(c)); salida.eventos.push({ tipo: 'aclaracion', categoria: c, texto: texto }); return; }
        return sinInformacion(s, texto, salida);
      }
      var top = r[0];
      var rivales = r.slice(1).filter(function (x) {
        return x.puntaje >= top.puntaje * 0.85 && (top.tema.seguimiento || []).indexOf(x.tema.id) === -1;
      });
      if (rivales.length) {
        var ops = [top].concat(rivales).slice(0, 4);
        salida.mensajes.push(msgLista(KB.mensajes.ambigua, 'Ver opciones', [{
          titulo: 'Posibles temas',
          filas: ops.map(function (o) { return { id: 'tema:' + o.tema.id, titulo: o.tema.titulo, descripcion: o.tema.descripcion }; })
            .concat([{ id: 'menu', titulo: 'Ninguno de estos', descripcion: 'Ver el menú completo' }])
        }]));
        salida.eventos.push({ tipo: 'aclaracion', opciones: ops.map(function (o) { return o.tema.id; }), texto: texto });
        return;
      }
      responderTema(s, top.tema, salida);
    }

    function aplicarNomina(s, nom, salida) {
      s.nomina = nom;
      salida.eventos.push({ tipo: 'perfil', nomina: nom });
      var conf = KB.mensajes.perfilGuardado.replace('{nomina}', nombreNomina(nom));
      if (!s.avisoMostrado) { conf += '\n\n' + KB.mensajes.aviso; s.avisoMostrado = true; }
      salida.mensajes.push(msgTexto(conf));
      if (s.pendiente) { var p = s.pendiente; s.pendiente = null; buscarYResponder(s, p, salida); }
      else salida.mensajes.push(menuPrincipal());
    }

    /* ---------- presentación final según el modo ---------- */
    function idsDe(m) {
      if (m.tipo === 'lista') return [].concat.apply([], m.secciones.map(function (sec) { return sec.filas.map(function (f) { return { id: f.id, titulo: f.titulo, descripcion: f.descripcion }; }); }));
      if (m.tipo === 'botones') return m.botones.map(function (b) { return { id: b.id, titulo: b.titulo }; });
      return [];
    }
    function finalizar(s, salida) {
      // Las opciones del último mensaje interactivo se pueden elegir escribiendo o diciendo su número.
      var interactivos = salida.mensajes.filter(function (m) { return m.tipo === 'lista' || m.tipo === 'botones'; });
      if (interactivos.length) {
        var ultimo = interactivos[interactivos.length - 1];
        var anterior = interactivos.length > 1 ? interactivos[interactivos.length - 2] : null;
        // Si el último es solo el "¿te sirvió?", las opciones numeradas útiles son las de la lista anterior más esas.
        var fusionar = (anterior && ultimo.tipo === 'botones' && anterior.tipo === 'lista') ? anterior : null;
        var ops = fusionar ? idsDe(anterior).concat(idsDe(ultimo)) : idsDe(ultimo);
        s.opciones = ops.map(function (o) { return o.id; });
        if (s.accesible) {
          var n = 0, nuevos = [];
          salida.mensajes.forEach(function (m) {
            if (m.tipo !== 'lista' && m.tipo !== 'botones') { nuevos.push(m); return; }
            var propias = idsDe(m), deEste = (m === ultimo || m === fusionar);
            if (!deEste) { nuevos.push(msgTexto(m.texto)); return; }
            var lineas = propias.map(function (o) { n++; return n + '. ' + o.titulo + (o.descripcion ? ': ' + o.descripcion : ''); });
            nuevos.push(msgTexto(m.texto + '\n\n' + lineas.join('\n') + (m === ultimo ? '\n\n_Responde con el número de la opción._' : '')));
          });
          salida.mensajes = nuevos;
        }
      }
      salida.modo = s.accesible ? 'accesible' : 'normal';
      return salida;
    }

    /* ---------- punto de entrada ---------- */
    function procesar(s, entrada) {
      sesionActual = s;
      var salida = { mensajes: [], eventos: [] };
      entrada = entrada || { tipo: 'texto', texto: '' };

      // Un número (o "la dos", "opción tres") elige una de las últimas opciones mostradas.
      if (entrada.tipo === 'texto' && s.opciones && s.opciones.length) {
        var k = numeroElegido(normalizar(entrada.texto));
        if (k && k >= 1 && k <= s.opciones.length) entrada = { tipo: 'opcion', id: s.opciones[k - 1], porNumero: true };
      }

      if (entrada.tipo === 'opcion') {
        var id = entrada.id || '';
        if (!s.iniciado) s.iniciado = true;
        if (id.indexOf('nom:') === 0) { aplicarNomina(s, id.slice(4), salida); return finalizar(s, salida); }
        if (id === 'menu') { salida.mensajes.push(menuPrincipal()); return finalizar(s, salida); }
        if (id === 'persona') { directorio(s, salida); return finalizar(s, salida); }
        if (id === 'perfil') { salida.mensajes.push(listaNominas(KB.mensajes.cambiarGrupo)); return finalizar(s, salida); }
        if (id === 'fin') { pedirCalificacion(s, salida); return finalizar(s, salida); }
        if (id.indexOf('cal:') === 0) { calificar(s, Number(id.slice(4)), salida); return finalizar(s, salida); }
        if (id === 'acc') { cambiarAccesible(s, !s.accesible, salida); return finalizar(s, salida); }
        if (id.indexOf('inf:') === 0 && infPorId[id.slice(4)]) { enviarInfografia(s, infPorId[id.slice(4)], salida); return finalizar(s, salida); }
        if (id.indexOf('cat:') === 0 && (catPorId[id.slice(4)] || id === 'cat:infografias')) { salida.mensajes.push(menuCategoria(id.slice(4))); return finalizar(s, salida); }
        if (id.indexOf('tema:') === 0 && porId[id.slice(5)]) {
          var t = porId[id.slice(5)];
          if (!s.nomina && dependeDeNomina(t)) { s.pendiente = t.titulo; salida.mensajes.push(listaNominas(KB.mensajes.pedirGrupoAntes)); return finalizar(s, salida); }
          responderTema(s, t, salida); return finalizar(s, salida);
        }
        if (id.indexOf('fb:') === 0) {
          var partes = id.split(':'), util = partes[1] === 'si', tema = porId[partes[2]];
          salida.eventos.push({ tipo: 'feedback', util: util, tema: partes[2] });
          if (util) salida.mensajes.push(botonesCierre(KB.mensajes.feedbackSi));
          else {
            salida.mensajes.push(msgTexto(KB.mensajes.feedbackNo + '\n\n' + (tema ? contactoPara(tema, s.nomina) : KB.directorio.comun)));
            salida.mensajes.push(botonesCierre(KB.mensajes.algoMas));
            salida.eventos.push({ tipo: 'derivada', motivo: 'feedback', tema: partes[2] });
          }
          return finalizar(s, salida);
        }
        salida.mensajes.push(menuPrincipal());
        return finalizar(s, salida);
      }

      var texto = String(entrada.texto || '').trim();
      var nt = normalizar(texto);

      // El modo accesible se puede pedir en cualquier momento, incluso antes de elegir el grupo de personal.
      if (esComando(nt, CMD.accesibleOn)) {
        if (!s.iniciado) { s.iniciado = true; }
        s.accesible = true;
        salida.mensajes.push(msgTexto(KB.mensajes.accesibleOn.replace('{voz}', vozDisponible ? KB.mensajes.accesibleVoz : '')));
        salida.eventos.push({ tipo: 'accesible', activo: true });
        if (!s.nomina) salida.mensajes.push(listaNominas(KB.mensajes.pedirGrupoPrimero));
        else salida.mensajes.push(menuPrincipal());
        return finalizar(s, salida);
      }
      if (esComando(nt, CMD.accesibleOff)) { cambiarAccesible(s, false, salida); return finalizar(s, salida); }

      if (!s.iniciado) {
        s.iniciado = true;
        var nom0 = nominaPorTexto(texto);
        if (!esComando(nt, CMD.saludo) && texto && (!nom0 || puntuar(texto).length || categoriaPorTexto(texto) || PALABRAS_INFOGRAFIA.test(nt))) s.pendiente = texto;
        salida.mensajes.push(msgTexto(KB.mensajes.bienvenida));
        if (nom0) { aplicarNomina(s, nom0, salida); return finalizar(s, salida); }
        salida.mensajes.push(listaNominas());
        return finalizar(s, salida);
      }
      if (!s.nomina) {
        var nom = nominaPorTexto(texto);
        if (nom) {
          if (puntuar(texto).length || categoriaPorTexto(texto)) s.pendiente = texto;
          aplicarNomina(s, nom, salida); return finalizar(s, salida);
        }
        if (texto && !esComando(nt, CMD.saludo)) s.pendiente = texto;
        salida.mensajes.push(listaNominas(KB.mensajes.pedirGrupoPrimero));
        return finalizar(s, salida);
      }
      if (esComando(nt, CMD.saludo)) { salida.mensajes.push(menuPrincipal('¡Hola de nuevo! ' + KB.mensajes.menu)); return finalizar(s, salida); }
      if (esComando(nt, CMD.menu)) { salida.mensajes.push(menuPrincipal()); return finalizar(s, salida); }
      if (esComando(nt, CMD.perfil)) { salida.mensajes.push(listaNominas(KB.mensajes.cambiarGrupo)); return finalizar(s, salida); }
      if (esComando(nt, CMD.fin)) { pedirCalificacion(s, salida); return finalizar(s, salida); }
      if (esComando(nt, CMD.persona)) { directorio(s, salida); return finalizar(s, salida); }
      if (esComando(nt, CMD.gracias)) { salida.mensajes.push(botonesCierre(KB.mensajes.gracias)); return finalizar(s, salida); }

      buscarYResponder(s, texto, salida);
      return finalizar(s, salida);
    }

    /** Texto único para leer en voz alta todos los mensajes de una salida. */
    function guionDeVoz(salida) {
      var n = 0;
      return salida.mensajes.map(function (m) {
        if (m.tipo === 'imagen') return 'Te envío la infografía ' + m.titulo + '. ' + textoParaVoz(m.alt);
        if (m.tipo === 'texto') return textoParaVoz(m.texto);
        var ops = idsDe(m).map(function (o) { n++; return 'Opción ' + n + ': ' + o.titulo; });
        return textoParaVoz(m.texto) + '. ' + ops.join('. ') + '. Responde con el número.';
      }).join(' ');
    }

    return { procesar: procesar, nuevaSesion: nuevaSesion, puntuar: puntuar, normalizar: normalizar, guionDeVoz: guionDeVoz, LIM: LIM };
  }

  var api = { crearMotor: crearMotor, textoParaVoz: textoParaVoz };
  if (typeof module !== 'undefined' && module.exports) { module.exports = api; }
  else { root.SONIA_MOTOR = api; }
})(typeof self !== 'undefined' ? self : this);
