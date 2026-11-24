/*
 * Verifica que los documentos fuente estén en fuentes/.
 * Ejecutar: npm run verificar-fuentes
 */
'use strict';
var fs = require('fs'), path = require('path');
var carpeta = path.join(__dirname, '..', 'fuentes');
var esperados = [
  'Creditos_Prebel_20260310.md',
  'Vinculación_y_nomina_20260310.md',
  'Auxilios_y_beneficios_Prebel_20260310.md',
  'Glosario_Business_Partner_20260922.md',
  'Instrucciones_Tono_Ejemplos_Restricciones.md',
  '5.pdf'
];
var presentes = fs.readdirSync(carpeta).map(function (n) { return n.normalize('NFC'); });
var faltan = esperados.filter(function (n) { return presentes.indexOf(n.normalize('NFC')) === -1; });
esperados.forEach(function (n) { console.log((faltan.indexOf(n) === -1 ? '  ✔ ' : '  ✘ ') + n); });
if (faltan.length) {
  console.log('\nFaltan ' + faltan.length + ' documentos. Descárgalos del proyecto "SonIA" de Claude y guárdalos en fuentes/ (ver fuentes/README.md).');
} else console.log('\nTodos los documentos fuente están presentes.');
