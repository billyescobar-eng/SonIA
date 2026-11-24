# Arquitectura conversacional

Propuesta del diagnóstico. Lo implementado está en `core/motor.js`; ver también `docs/06-guia-de-tono.md` para los mensajes actuales (el diagnóstico decía "nómina"; hoy se pregunta "grupo de personal").

## 6. Arquitectura conversacional inicial

Se propone una navegación en tres pasos: identificar el perfil, elegir el tema y recibir la respuesta con su responsable. El perfil va primero porque cambia canal y contacto en más de la mitad de las respuestas de nómina.

### Estructura y navegación

1. **Bienvenida y perfil** (una sola vez; se recuerda en la conversación).
   1. Tipo de nómina: administrativa · operativa · impulso y mercadeo · practicante.
   2. ¿Eres líder de equipo? (habilita el menú 5).
2. **Menú principal** (máximo 6 opciones, pensado para la lista de WhatsApp):
   1. Trámites de nómina: certificados, vacaciones, incapacidades, seguridad social, actualización de datos.
   2. Seguridad social y afiliaciones: EPS, caja de compensación, traslados, cesantías.
   3. Créditos: educación, salud, mascotas, vivienda.
   4. Auxilios y beneficios: educación, salud y bienestar, alimentación, momentos de vida.
   5. Permisos, licencias y líderes: permisos, licencias, accidentes, mi Business Partner.
   6. Hablar con una persona: contactos según tema y nómina.
3. **Atajos por momento de vida** (texto libre o menú): "me incapacitaron", "tuve un hijo", "me caso", "compro casa", "falleció un familiar", "me pensiono".
4. **Cierre de cada respuesta**: responsable y contacto, fuente, "¿te sirvió?" y opción de volver al menú.

### Flujos prioritarios

| Flujo | Pasos del chatbot | Salida |
| --- | --- | --- |
| Incapacidad | Pregunta nómina → da plazo y canal → pregunta si ya venció el plazo | Canal exacto, o derivación a Nómina si venció |
| Certificado laboral | Pregunta nómina → explica descarga o datos a enviar → da contacto | Autoservicio (administrativos) o derivación con lista de datos |
| Créditos | Pregunta línea → quién puede, monto, plazo, tasa → requisitos → tiempos | Lista de documentos y contacto de Bienestar |
| Cesantías | Pregunta motivo → requisitos del motivo → a dónde enviar | Lista de documentos; aviso si es estudio (va directo al fondo) |
| Auxilio educativo | Pregunta para quién y nivel → valor y fechas de pago → documentos | Lista de documentos |
| Momento de vida | Identifica el evento → reúne auxilio, licencia y afiliaciones | Lista de chequeo integrada |

### Mensajes base

- **Bienvenida**: "¡Hola! Soy SonIA, el asistente de Gestión Humana de Prebel. Te ayudo con trámites de nómina, créditos, auxilios y beneficios. Para darte la información correcta, cuéntame: ¿a qué nómina perteneces?"
- **Pregunta ambigua** (patrón de INS): ofrecer las opciones exactas. "¿Te refieres al crédito de educación, de salud, de vivienda o de mascotas?"
- **Pregunta amplia**: resumen de dos líneas y "¿quieres que te dé los requisitos?".
- **Sin información** (texto de INS): "Lo siento, esa información no está disponible en este momento, ya que mi conocimiento se limita únicamente a los documentos cargados." \[R\] Agregar siempre a quién acudir.
- **Aviso**: \[R\] actualizar el texto de INS, que menciona ChatGPT, al motor real que se use en el servidor local.

### Derivación y límites

- **\[R\]** Derivar con el contacto del responsable según tema y nómina, tomado de una tabla única de contactos.
- **\[R\]** El chatbot reconoce que no tiene información cuando: la pregunta no está en el corpus; la respuesta tiene confianza baja; piden calcular montos en pesos sin SMLMV validado; piden una opinión (¿me conviene trasladarme?); o se trata de un caso individual (¿me aprobaron?, ¿cuánto me pagaron?).
- **\[R\]** No recibir documentos ni datos personales por el chatbot en el MVP.
- **\[R\]** Formato WhatsApp: mensajes cortos, listas en lugar de tablas, máximo unas 10 líneas por mensaje y botones o listas para el menú.
