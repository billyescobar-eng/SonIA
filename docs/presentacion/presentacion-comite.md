# Presentación: insumos para construir el chatbot

Versión en texto de la presentación de 12 diapositivas hecha en Claude (21-nov-2026). La versión visual se descarga como PowerPoint desde el enlace de la presentación.

## 1. SonIA

- Prebel S.A. BIC · Gestión Humana · Noviembre 2026
- Insumos para comenzar la construcción del chatbot de Gestión Humana: qué información tenemos, qué necesitan los colaboradores y qué debemos resolver antes.
- Basado en el diagnóstico de 6 archivos: Créditos, Vinculación y nómina, Auxilios y beneficios, Glosario Business Partner, Instrucciones del GPT actual y ficha del reto.

> Nota del presentador: Presentación de insumos. El detalle completo (banco de 54 preguntas y matrices) está en el documento de diagnóstico SonIA.

## 2. Una sola fuente de consulta para todos los trámites de Gestión Humana

- El reto
- Problema
- Los colaboradores no saben cómo gestionar ni a quién canalizar sus preguntas sobre trámites de Gestión Humana.
- Público
- Todos los empleados, operativos y administrativos. Las consultas llegan a diario.
- Canal y despliegue
- Chatbot en WhatsApp, desplegado en servidor local. La conexión con Meta se define en conjunto.
- Punto de partida
- Un GPT público en ChatGPT alimentado con bases de preguntas frecuentes de Gestión Humana.
- Fuente: 5.pdf (ficha del reto empresarial, EstudIA). Contacto: Alexander Londoño, Ingeniero de Automatización.

## 3. Cuatro archivos responden; dos fijan reglas

- Información disponible
- Archivo | Qué contiene | Papel en el chatbot
- Créditos | Educación, mascotas, salud y vivienda: montos y requisitos | Contenido · prioridad muy alta
- Vinculación y nómina | Certificados, cesantías, EPS, caja, vacaciones, incapacidades | Contenido · prioridad muy alta
- Auxilios y beneficios | 16 auxilios y beneficios con valores y requisitos | Contenido · prioridad muy alta
- Glosario Business Partner | BP por sede, permisos, licencias, accidentes, cultura | Contenido · hoy fuera del alcance
- Instrucciones del GPT | Alcance, tono, aviso legal, menú y ejemplos | Reglas de diseño
- Ficha del reto (5.pdf) | Problema, público, canal WhatsApp, servidor local | Marco del proyecto
- Bases de conocimiento fechadas el 10-mar-2026; el Glosario, el 22-sep-2026.

## 4. Hay contenido para un primer chatbot útil, con brechas que cerrar antes

- El diagnóstico en tres cifras
- 54
- preguntas y respuestas iniciales, construidas desde los documentos
- 42
- con confianza alta, listas para el MVP
- 12
- brechas críticas de 20, por validar antes de lanzar

> Nota del presentador: Ningún archivo trae datos medidos de frecuencia de consulta; la priorización usa frecuencia potencial.

## 5. Seis hallazgos que cambian el diseño

- Hallazgos
- Organizado por área
- El colaborador piensa en momentos de vida; los documentos, en áreas.
- Depende de la nómina
- Canal y responsable cambian entre administrativa, operativa e impulso.
- Nueve contactos
- Nueve personas responden trámites distintos y no hay un mapa único.
- Montos en SMLMV
- Los topes están en SMLMV y el GPT actual no puede dar su valor.
- Contradicciones
- Incapacidades: 5 días hábiles en un archivo y 3 en otro.
- Datos personales
- Traslados piden cédula y RH: el bot debe derivar, no recolectar.

> Nota del presentador: Fuentes: Créditos, Nómina, Auxilios, Instrucciones del GPT. Ver informe ejecutivo del diagnóstico.

## 6. Cuatro categorías temáticas y una transversal

- Mapa de conocimiento
- A · Créditos
- Educación o computador, mascotas, salud, vivienda y reglas comunes
- B · Nómina
- Certificados, cesantías, EPS y caja, traslados, vacaciones, incapacidades
- C · Auxilios
- Educación, salud y bienestar, alimentación, momentos de vida
- D · Liderazgo
- Business Partner, permisos y licencias, SST, disciplinario, cultura
- E · Contactos y canales (transversal)
- Responsable por trámite y por tipo de nómina, Prebelnet, correos y WhatsApp corporativo. Es el dato más crítico de mantener al día.

## 7. Cada momento de vida obliga a revisar varios archivos

- Relaciones entre temas
- Momento | Lo que el chatbot debe reunir en una conversación
- Comprar o arreglar casa | Crédito de vivienda + retiro de cesantías
- Nacimiento o adopción | Auxilio + inclusión en EPS y caja + licencia
- Estudiar (yo o mis hijos) | Crédito de educación + auxilio educativo + cesantías
- Incapacidad | Reporte por nómina + auxilio de incapacidad + crédito de salud
- Fallecimiento de un familiar | Licencia de luto + auxilio + seguro de vida
- Matrimonio | Permiso de 7 días + inclusión del cónyuge en EPS y caja
- Retiro o pensión | Auxilio por pensión + Colpensiones + saldo de créditos
- La declaración extrajuicio se pide en créditos, cesantías, caja y auxilios, con vigencias distintas.

## 8. Perfil primero, luego tema, luego responsable

- Arquitectura conversacional
- 1 · Perfil
- ¿A qué nómina perteneces?
- Administrativa · operativa · impulso y mercadeo · practicante
- ¿Eres líder de equipo?
- 2 · Menú (6 opciones)
- Trámites de nómina
- Seguridad social y afiliaciones
- Créditos
- Auxilios y beneficios
- Permisos, licencias y líderes
- Hablar con una persona
- 3 · Respuesta
- Respuesta corta, en lista
- Responsable y contacto según nómina
- Fuente del dato
- ¿Te sirvió? · volver al menú
- Atajos por momento de vida
- “Me incapacitaron” · “tuve un hijo” · “me caso” · “compro casa” · “falleció un familiar” · “me pensiono”

> Nota del presentador: Formato WhatsApp: mensajes de máximo unas 10 líneas, listas en lugar de tablas, menú con lista o botones.

## 9. Cuándo responde el chatbot y cuándo una persona

- Reglas de atención
- Orientar
- La respuesta está documentada y es completa.
- Aclarar
- La respuesta cambia según nómina, sede, crédito o familiar: pregunta antes.
- Derivar
- Hay que estudiar un caso, recibir documentos o el dato no está validado.
- Escalar
- Accidente, calamidad, plazo vencido, disciplinario o salud mental en crisis.
- El chatbot reconoce que no sabe cuando…
- la pregunta no está en los documentos, o la respuesta tiene confianza baja;
- piden montos en pesos sin un SMLMV validado, o una opinión (“¿me conviene trasladarme?”);
- es un caso individual: “¿me aprobaron?”, “¿cuánto me pagaron?”. Siempre dice a quién acudir.

## 10. El MVP cubre los trámites diarios

- Priorización
- MVP · 42 respuestas
- Certificados, vacaciones y datos
- Créditos: educación, salud, mascotas
- Vivienda: informativo y derivación
- Cesantías, EPS, caja y traslados
- Auxilios educativo, visual, nacimiento
- Permisos, BP y contactos
- Incapacidades, al unificar plazo
- Fase 2 · tras validar
- Alimentación en sede
- Fallecimiento y licencias
- Accidente de trabajo
- Seguro, EMI, pensión, brigadistas
- Auxilio de incapacidad
- Flujos por momento de vida
- Fase 3 · evolución
- Perfil líder: disciplinario
- Pacto colectivo, GPS, cultura
- Consultas personalizadas
- Recepción de documentos
- Métricas de uso reales

> Nota del presentador: MVP = registros con confianza alta del banco de preguntas. Incapacidades entra al resolver las brechas B-01 a B-03.

## 11. Las 12 brechas, por área responsable

- Brechas críticas
- Nómina
- Plazo de incapacidades: 5 o 3 días hábiles
- Entidades que expiden incapacidades
- Canal por público y siglas PA, PO, PI, PP
- Tabla única de contactos con teléfono y correo
- Bienestar y RSE
- Antigüedad exigida por cada crédito
- Valor del SMLMV que usará el chatbot
- Año de vigencia de los valores de auxilios
- Gestión Humana y Jurídica
- A quién aplican el pacto colectivo y sus beneficios
- Tratamiento de datos personales en WhatsApp
- TI y equipo del proyecto
- Incluir el Glosario y un perfil de líder
- Motor, formato WhatsApp y nuevo aviso legal (hoy menciona ChatGPT)

> Nota del presentador: Corresponde a B-01 a B-12 de la matriz de brechas. La tabla de contactos agrupa B-08 y B-09.

## 12. Cinco pasos para empezar a construir

- Próximos pasos
- Validar las 12 brechas críticas en sesiones con Nómina, Bienestar y RSE, Jurídica y TI.
- Aprobar con cada área las 42 respuestas del MVP y su texto final.
- Construir la tabla única de responsables por trámite y por tipo de nómina.
- Actualizar las instrucciones del asistente: corpus de 4 archivos, formato WhatsApp y nuevo aviso.
- Definir con TI los requisitos de Meta y del servidor local para el piloto.
- Detalle completo: documento “SonIA – Diagnóstico documental y estructuración del conocimiento”.
