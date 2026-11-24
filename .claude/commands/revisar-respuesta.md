---
description: Simula una pregunta de un colaborador y audita la respuesta contra las fuentes
argument-hint: <grupo de personal> <pregunta>
---
Simula esta consulta: $ARGUMENTS

1. Ejecuta el motor con Node: crea una sesión con el grupo indicado (`administrativa`, `operativa`, `impulso` o `practicante`) y procesa la pregunta con `crearMotor(KB, { graficos })` de `core/motor.js`.
2. Muestra la conversación como la vería el colaborador en WhatsApp.
3. Audita la respuesta: ¿cada dato está en la fuente citada?, ¿el tono sigue `docs/06-guia-de-tono.md`?, ¿respeta los límites de WhatsApp?, ¿se entiende en modo accesible?
4. Si encuentras un problema, propón la corrección sin aplicarla.
