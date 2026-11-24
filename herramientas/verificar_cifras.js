/*
 * Comprueba que cada cifra en pesos, teléfono y monto en SMLMV de kb/ aparezca en los documentos de fuentes/.
 * Ejecutar: npm run verificar-cifras
 */
'use strict';
const fs=require('fs'),path=require('path');
const raiz=path.join(__dirname, "..");
const fuentes=fs.readdirSync(path.join(raiz,'fuentes')).filter(f=>f.endsWith('.md')).map(f=>fs.readFileSync(path.join(raiz,'fuentes',f),'utf8')).join('\n').replace(/\s+/g,' ');
const kb=['kb/conocimiento.js','kb/infografias.js'].map(f=>fs.readFileSync(path.join(raiz,f),'utf8')).join('\n');
const norm=s=>s.replace(/\s/g,'');
const F=norm(fuentes);
const pesos=[...new Set(kb.match(/\$\d{1,3}(\.\d{3})+/g))];
const tels=[...new Set(kb.match(/\b3\d{9}\b/g))];
const smlmv=[...new Set(kb.match(/\b\d+ SMLMV\b/g))];
const faltan=[];
pesos.forEach(p=>{ if(!F.includes(norm(p))) faltan.push(p); });
tels.forEach(t=>{ if(!F.includes(t) && !F.includes(t.slice(0,3)+t.slice(3))) faltan.push(t); });
smlmv.forEach(s=>{ const n=s.split(' ')[0]; if(!new RegExp('\\b'+n+' ?(SMLMV|SMMLV|SMLV)').test(fuentes)) faltan.push(s); });
console.log('Cifras en pesos revisadas:',pesos.length,'· teléfonos:',tels.length,'· montos en SMLMV:',smlmv.length);
console.log(faltan.length?'NO encontradas en fuentes: '+faltan.join(', '):'Todas aparecen en los documentos fuente.');
if (faltan.length) process.exitCode = 1;
