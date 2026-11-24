---
description: Crea una infografía con la identidad visual de Prebel a partir de los documentos
argument-hint: <tema de la infografía>
---
Tema de la infografía: $ARGUMENTS

1. Reúne los datos solo desde `fuentes/` o desde los temas ya validados de `kb/conocimiento.js`.
2. Elige el tipo: `tarjetas` (hasta 6 cifras destacadas), `tabla` (comparación) o `pasos` (procedimiento).
3. Agrégala en `kb/infografias.js` con `fuente`, `nota` si hay algo en validación, y `tema` si se debe ofrecer desde un tema.
4. Revisa el texto alternativo que genera `core/infografias.js` (`textoAlternativo`): debe contener toda la información de la imagen.
5. Respeta `docs/07-identidad-visual.md`.
6. Actualiza el número esperado de infografías en `pruebas/pruebas.js`, corre `npm test` y `npm run demo`.
