---
description: Crea un tema nuevo en la base de conocimiento desde los documentos fuente
argument-hint: <pregunta del colaborador>
---
Pregunta que debe responder el tema nuevo: $ARGUMENTS

1. Busca la respuesta en `fuentes/`. Si no está, detente: explica que no hay respaldo documental y propón registrarlo como brecha.
2. Crea el tema en `kb/conocimiento.js` siguiendo la guía de `CLAUDE.md` (título ≤ 24 caracteres, descripción ≤ 72, `claves` con 4 a 8 formas en que un colaborador lo preguntaría, `fuente`, `responsable`, `confianza`, `validar`).
3. Si la respuesta depende del grupo de personal, usa el objeto por grupo (`administrativa`, `operativa`, `impulso`, `practicante`).
4. Escribe con el tono de `docs/06-guia-de-tono.md`.
5. Agrégalo a una categoría o márcalo `oculto: true` y enlázalo desde `seguimiento` de temas relacionados.
6. Agrega al menos una prueba de búsqueda en `pruebas/pruebas.js` con una frase natural. Corre `npm test`.
