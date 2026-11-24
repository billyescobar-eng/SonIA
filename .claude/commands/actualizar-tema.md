---
description: Actualiza un tema de la base de conocimiento a partir de un documento fuente
argument-hint: <tema o pregunta> [documento o cambio]
---
Tema a actualizar: $ARGUMENTS

1. Encuentra el tema en `kb/conocimiento.js` (por `id`, `titulo` o `claves`). Si no existe, pregunta si se debe crear uno nuevo.
2. Abre el documento correspondiente en `fuentes/` y compara, dato por dato, cifras, plazos, requisitos y contactos.
3. Propón el cambio mostrando el texto actual, el nuevo y la sección de la fuente que lo respalda. No agregues nada que no esté en la fuente.
4. Revisa si el mismo dato aparece en `kb/infografias.js`, en `KB.directorio` o en otros temas, y actualízalo en todos.
5. Si el dato contradice otro documento, no elijas: usa `validar` y registra la brecha en `docs/05-brechas.md`.
6. Corre `npm test` y `npm run demo`. Resume lo que cambió en dos líneas.
