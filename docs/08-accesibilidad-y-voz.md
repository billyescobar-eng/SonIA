# Accesibilidad y voz

Objetivo: que una persona con discapacidad visual pueda usar SonIA de principio a fin con el lector de pantalla de su celular (TalkBack o VoiceOver) o con notas de voz.

## Qué está implementado

| Función | Dónde | Cómo funciona |
| --- | --- | --- |
| Modo accesible | `core/motor.js` (`finalizar`) | Se activa con "modo accesible", "no veo bien", "lector de pantalla", "discapacidad visual", etc., o desde el menú. Las listas y botones se convierten en texto numerado. "modo normal" lo desactiva. |
| Respuesta por número | `core/motor.js` (`numeroElegido`) | En cualquier modo: "3", "tres", "la tres", "opción tres", "le doy un 4". |
| Descripción de infografías | `core/infografias.js` (`textoAlternativo`) | Cada imagen lleva su contenido completo en texto: pie de foto en WhatsApp y descripción para lectores de pantalla. |
| Texto para leer en voz alta | `core/motor.js` (`textoParaVoz`, `guionDeVoz`) | Quita símbolos y fuentes, lee siglas (SMLMV → "salarios mínimos mensuales legales vigentes", % EA → "por ciento efectivo anual") y enumera las opciones. |
| Notas de voz en WhatsApp | `canales/whatsapp/voz.js` y `servidor.js` | Descarga el audio, lo transcribe con un motor local y lo procesa como texto. Si el colaborador habla o está en modo accesible, responde también con nota de voz. |
| Demo web | `demo/plantilla.html` | Micrófono (dictado del navegador), lectura en voz alta y texto grande. |

## Motores de voz (servidor local)

El audio no sale de Prebel. Se configuran con variables de entorno (ver `.env.ejemplo`):

- `STT_CMD` — voz a texto. Sugerido: whisper.cpp con modelo `small` o superior en español.
- `TTS_CMD` — texto a voz. Sugerido: Piper con una voz en español latinoamericano.
- `FFMPEG_CMD` — conversión de audio (OGG/Opus de WhatsApp ↔ WAV).

El flujo se probó con motores de reemplazo; falta probar con los motores reales y con usuarios.

## Pendientes

- [ ] Instalar y elegir modelos de voz; medir errores de transcripción con acentos colombianos.
- [ ] Prueba con 2 o 3 colaboradores con discapacidad visual, con su lector de pantalla habitual.
- [ ] Validar con Comunicaciones el uso de emojis (los lectores de pantalla los leen).
- [ ] Confirmar si las notas de voz requieren autorización de tratamiento de datos (brecha B-11).

## Limitaciones conocidas

- En la vista publicada en Claude el micrófono está bloqueado; la demo debe abrirse en Chrome o Edge para dictar.
- Las respuestas largas (por ejemplo, crédito de vivienda) producen notas de voz extensas; evaluar resúmenes hablados en una fase posterior.
