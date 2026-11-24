/*
 * Genera demo/index.html: un solo archivo con la base de conocimiento, las
 * infografías y el motor incrustados, listo para abrir en un navegador o publicar.
 * Ejecutar: node herramientas/construir_demo.js
 */
'use strict';
var fs = require('fs'), path = require('path');
var raiz = path.join(__dirname, '..');
var leer = function (p) {
  var t = fs.readFileSync(path.join(raiz, p), 'utf8');
  if (/<\/script>/i.test(t)) throw new Error(p + ' no puede contener </script>');
  return t;
};
var html = fs.readFileSync(path.join(raiz, 'demo/plantilla.html'), 'utf8')
  .replace('/*__INFOGRAFIAS__*/', function () { return leer('kb/infografias.js'); })
  .replace('/*__KB__*/', function () { return leer('kb/conocimiento.js'); })
  .replace('/*__GRAFICOS__*/', function () { return leer('core/infografias.js'); })
  .replace('/*__MOTOR__*/', function () { return leer('core/motor.js'); });
fs.writeFileSync(path.join(raiz, 'demo', 'index.html'), html);
console.log('demo/index.html generado (' + Math.round(html.length / 1024) + ' KB)');
