# Registro de decisiones

Cada decisión dice qué se decidió, por qué y qué la haría cambiar. Antes de cambiar una de estas decisiones, agrega una nueva entrada en lugar de borrar la anterior.

## D-001 · Búsqueda por palabras clave, sin modelo de lenguaje que redacte

- **Fecha:** 21-nov-2026
- **Decisión:** El motor encuentra el tema por frases y raíces de palabras (`claves` de cada tema) y devuelve la respuesta escrita en `kb/conocimiento.js`. No genera texto.
- **Por qué:** Las instrucciones del GPT actual exigen fidelidad total a los documentos ("prohibido inventar"). Una búsqueda determinista es predecible, auditable y se puede probar.
- **Costo:** Frases muy distintas a las previstas pueden no encontrarse; se compensa con aclaración y menú.
- **Revisar si:** Las métricas muestran muchas consultas "sin información" que sí tienen respuesta. Opción: usar un modelo local solo para entender la pregunta, nunca para redactar la respuesta.

## D-002 · "Grupo de personal" en lugar de "nómina"

- **Fecha:** 21-nov-2026
- **Decisión:** Al colaborador se le pregunta "¿a qué grupo de personal perteneces?" con las opciones Administrativo, Operativo, Impulso y mercadeo y Practicante. En el código el campo se sigue llamando `nomina` y los ids `administrativa`, `operativa`, `impulso`, `practicante`.
- **Por qué:** Lenguaje más intuitivo para el colaborador. Cambiar los ids no aporta y rompería sesiones y pruebas.

## D-003 · Tono cercano y cordial con mensajes en la base de conocimiento

- **Fecha:** 21-nov-2026
- **Decisión:** Todos los mensajes fijos viven en `KB.mensajes`. Las respuestas abren con una frase cordial (rotativa) o con una apertura empática propia del tema (`apertura`). Ver `docs/06-guia-de-tono.md`.
- **Restricción:** El mensaje de "información no disponible" se conserva textual, como lo pide INS.

## D-004 · Cierre con calificación de 1 a 5

- **Fecha:** 21-nov-2026
- **Decisión:** Al terminar, SonIA pide calificar de 1 a 5. Con 1 o 2 ofrece hablar con una persona. El servidor guarda el promedio.
- **Revisar si:** La tasa de respuesta a la calificación es baja; evaluar preguntarla solo a una muestra.

## D-005 · Infografías generadas desde datos, con texto alternativo

- **Fecha:** 21-nov-2026
- **Decisión:** Las infografías se dibujan en SVG a partir de `kb/infografias.js` con los colores de prebel.com. No son imágenes hechas a mano. Toda infografía lleva su descripción completa en texto.
- **Por qué:** Al cambiar un valor en los datos, la imagen se actualiza sola y sigue siendo accesible.

## D-006 · Voz procesada en el servidor local

- **Fecha:** 21-nov-2026
- **Decisión:** La transcripción y la síntesis de voz se hacen con motores instalados en el servidor de Prebel (whisper.cpp, Piper, ffmpeg), configurables por variables de entorno.
- **Por qué:** RET pide despliegue on-premise y las notas de voz son datos personales; no deben salir a terceros.

## D-007 · El chatbot no recolecta datos personales

- **Fecha:** 21-nov-2026
- **Decisión:** En trámites que piden datos (traslado de EPS, certificados), SonIA indica qué enviar y a quién, pero no los pide ni los guarda. Las sesiones guardan solo el estado de la conversación, con el número cifrado.
- **Revisar si:** Jurídica aprueba una política de tratamiento de datos para el canal (brecha B-11).

## D-008 · Temas de fase 2 reconocidos pero derivados

- **Fecha:** 21-nov-2026
- **Decisión:** Alimentación, seguro de vida, auxilio por pensión, luto, licencias de maternidad y paternidad, auxilio de incapacidad y brigadistas tienen `fase: 2`: el motor los reconoce y deriva a una persona.
- **Para pasarlos al MVP:** quitar `fase: 2`, escribir la `respuesta` desde la fuente y cerrar sus brechas.
