# SonIA · Chatbot de Gestión Humana de Prebel

Este archivo es el contexto de trabajo para Claude Code. Léelo completo antes de cambiar algo.

## Qué es

SonIA es el asistente de Gestión Humana de Prebel S.A. BIC para WhatsApp. Responde las preguntas frecuentes de los colaboradores (trámites, afiliaciones, créditos, auxilios, permisos) **solo** con la información de los documentos oficiales de `fuentes/`. Se despliega en el servidor local de Prebel.

Estado: prototipo **MVP-0.1**, probado en modo simulado. Aún no está conectado a Meta. Ver `docs/10-historial-y-enlaces.md`.

## Idioma

Todo en español: código, comentarios, mensajes, commits, documentación y respuestas al equipo.

## Reglas no negociables

1. **No inventar.** Ninguna respuesta puede contener cifras, plazos, requisitos, contactos, beneficios ni condiciones que no estén en `fuentes/`. Si falta un dato, no lo completes: regístralo en `docs/05-brechas.md`.
2. **Citar la fuente.** Todo tema de `kb/conocimiento.js` tiene `fuente` (archivo y sección). Toda infografía de `kb/infografias.js` tiene `fuente`.
3. **Contradicciones a la vista.** Si dos documentos se contradicen, no elijas: usa el campo `validar` del tema (el colaborador verá la nota) y agrega o actualiza la brecha.
4. **Mensaje oficial de no disponibilidad.** El texto `KB.mensajes.sinInformacion` es obligatorio y textual (viene de `fuentes/Instrucciones_Tono_Ejemplos_Restricciones.md`). No lo reformules.
5. **Sin datos personales.** El chatbot no pide ni guarda cédulas, RH, fechas de nacimiento ni otros datos personales. Indica qué enviar y a quién (decisión D-007).
6. **Límites de WhatsApp.** Título de fila de lista ≤ 24 caracteres, descripción ≤ 72, máximo 10 filas por lista, máximo 3 botones de ≤ 20 caracteres, texto ≤ 4096, pie de imagen ≤ 1024. `npm test` lo verifica.
7. **Accesible siempre.** Toda imagen lleva texto alternativo; toda opción se puede elegir por número; no se agregan funciones que solo sirvan con la vista.
8. **Pruebas en verde.** Corre `npm test` después de cualquier cambio. No entregues ni hagas commit con pruebas fallando.

## Tono

Cercano, cordial e intuitivo. Tutea. Frases cortas. Empatía en casos delicados. Al colaborador se le habla de **"grupo de personal"**, no de "nómina" (la palabra "Nómina" solo nombra al área). Detalle en `docs/06-guia-de-tono.md`.

## Estructura

```
kb/conocimiento.js        Contenido: temas, categorías, grupos de personal, contactos, mensajes, directorio
kb/infografias.js         Datos de las 6 infografías
core/motor.js             Motor conversacional (independiente del canal): búsqueda, aclaración, derivación,
                          modo accesible, respuesta por número, cierre y calificación, guion de voz
core/infografias.js       Dibujo de infografías en SVG con colores de Prebel y texto alternativo
canales/whatsapp/         Adaptador Cloud API, servidor webhook, voz local
pruebas/pruebas.js        58 pruebas: guion del comité, cobertura, límites de WhatsApp, infografías, accesibilidad, tono, cierre
herramientas/             construir_demo.js (genera demo/index.html), verificar_fuentes.js
demo/plantilla.html       Demo para comité (se compila a demo/index.html con los módulos incrustados)
docs/                     Diagnóstico, banco de preguntas, arquitectura, priorización, brechas, tono, identidad visual,
                          accesibilidad, WhatsApp, decisiones, presentación
fuentes/                  Documentos oficiales (única fuente de verdad)
muestras/                 PNG de las infografías
```

Los módulos de `kb/` y `core/` son UMD sin dependencias: funcionan en Node (`require`) y en el navegador (`window.SONIA_*`). Mantén ese patrón; no uses sintaxis que impida incrustarlos en la demo (no `import`/`export`, no `</script>` en el texto).

## Comandos

```bash
npm test                   # pruebas (obligatorio antes de cada commit)
npm run demo               # regenera demo/index.html
npm run simulado           # servidor local sin enviar nada a Meta (puerto 3000)
npm run verificar-fuentes  # avisa si faltan documentos en fuentes/
npm run verificar-cifras   # comprueba que pesos, teléfonos y SMLMV de kb/ estén en fuentes/
```

Requisito: Node.js 18 o superior. `npm install` solo instala el paquete opcional para convertir infografías a PNG.

## Cómo hacer los cambios frecuentes

- **Actualizar un dato o contacto:** edita el tema en `kb/conocimiento.js` contra el documento de `fuentes/`, revisa si el dato aparece también en `kb/infografias.js` o en `KB.directorio`, corre `npm test` y `npm run demo`.
- **Agregar un tema:** objeto en `temas` con `id`, `categoria`, `titulo` (≤ 24), `descripcion` (≤ 72), `claves` (frases como las diría un colaborador; el motor ignora tildes y mayúsculas), `respuesta` (texto u objeto por grupo: `administrativa`, `operativa`, `impulso`, `practicante`, `comun_antes`, `comun_despues`), `fuente`, `responsable`, `confianza`, `validar`, `seguimiento`. Agrégalo a la categoría si debe verse en el menú (`oculto: true` si solo se llega por búsqueda o seguimiento). Agrega una prueba de búsqueda en `pruebas/pruebas.js`.
- **Cerrar una brecha:** actualiza el tema y quita o ajusta `validar`, marca la brecha como cerrada en `docs/05-brechas.md` con fecha y quién la validó.
- **Pasar un tema de fase 2 al MVP:** quita `fase: 2` y escribe su `respuesta` desde la fuente.
- **Agregar una infografía:** datos en `kb/infografias.js` (`tarjetas`, `tabla` o `pasos`), revisa el texto alternativo y genera el PNG de muestra.
- **Cambiar un mensaje de conversación:** bloque `mensajes` de `kb/conocimiento.js`.

Hay comandos de Claude Code para estos flujos en `.claude/commands/`.

## Decisiones vigentes

Ver `docs/decisiones/README.md` (D-001 a D-008). Las más importantes: búsqueda por palabras clave sin que un modelo redacte (D-001), voz procesada en el servidor local (D-006), sin datos personales (D-007).

## Brechas abiertas que afectan respuestas

Ver `docs/05-brechas.md`. Las críticas: plazo y canal de incapacidades (B-01 a B-03), antigüedad de créditos (B-04), valor del SMLMV (B-05), vigencia de valores de auxilios (B-06), a quién aplica el pacto colectivo (B-07), tabla única de contactos (B-08, B-09), Glosario en el alcance (B-10), política de datos (B-11), canal y aviso legal (B-12).

## Seguridad y privacidad

- Repositorio **privado**: `fuentes/` y `kb/` contienen nombres, teléfonos y correos de personas de Gestión Humana.
- Nunca subas `.env` ni tokens de Meta. Usa `.env.ejemplo` como plantilla.
- No registres en consola el contenido de los mensajes de los colaboradores en producción.
