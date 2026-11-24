---
description: Cierra una brecha cuando Gestión Humana entrega la validación
argument-hint: <B-xx> <respuesta del área>
---
Brecha y validación recibida: $ARGUMENTS

1. Lee la brecha en `docs/05-brechas.md` y los temas afectados en `kb/conocimiento.js` y `kb/infografias.js` (busca su campo `validar` o `nota`).
2. Si la validación cambia un documento fuente, pide la versión nueva del documento para `fuentes/` antes de tocar la base de conocimiento.
3. Actualiza los temas y quita o ajusta `validar`.
4. Marca la brecha como cerrada en `docs/05-brechas.md` con la fecha y el área que validó.
5. Corre `npm test` y `npm run demo`, y resume qué respuestas cambiaron para el colaborador.
