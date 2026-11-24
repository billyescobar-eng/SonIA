# Diagnóstico documental de SonIA

Chatbot de Gestión Humana · Prebel S.A. BIC · 21 de noviembre de 2026

Este diagnóstico revisó los seis archivos del proyecto SonIA: cuatro bases de conocimiento, las instrucciones del GPT actual y la ficha del reto. Su conclusión es que hay contenido suficiente para un MVP de 42 respuestas automatizadas. Antes de publicarlas hay que resolver 12 contradicciones o vacíos con Gestión Humana.

## Cómo leer este documento

Cada hallazgo está marcado según su origen:

| Marca | Significado |
| --- | --- |
| **\[H\] Hecho** | Está escrito en un documento. Se cita el archivo. |
| **\[I\] Inferencia** | Se deduce del contenido, pero ningún documento lo dice literalmente. |
| **\[R\] Recomendación** | Propuesta del equipo consultor para el diseño del chatbot. |

Abreviaturas de archivos: **CRE** = Creditos\_Prebel\_20260310.md · **NOM** = Vinculación\_y\_nomina\_20260310.md · **AUX** = Auxilios\_y\_beneficios\_Prebel\_20260310.md · **GLO** = Glosario\_Business\_Partner\_20260922.md · **INS** = Instrucciones\_Tono\_Ejemplos\_Restricciones.md · **RET** = 5.pdf (ficha del reto empresarial).

Advertencia: ningún archivo trae datos reales de cuántas veces se consulta cada tema (registros de WhatsApp, correos o tickets). Por eso, cuando este documento habla de "frecuencia", se refiere a potencial de consulta inferido, no a frecuencia medida.


## 1. Informe ejecutivo

Prebel ya tiene la materia prima de un buen chatbot: reglas, montos, requisitos y contactos de los trámites más cotidianos de Gestión Humana. Lo que falta no es contenido sino gobierno del contenido: vigencias, un dueño por tema y reglas claras de a quién se deriva cada caso.

### Qué hay

- **\[H\]** Tres bases de conocimiento fechadas el 10-mar-2026 cubren tres frentes: créditos (CRE), vinculación y nómina (NOM), y auxilios y beneficios (AUX).
- **\[H\]** Un glosario más reciente (22-sep-2026) explica el rol del Business Partner, licencias, ausentismo, proceso disciplinario y rituales de cultura (GLO). Está escrito sobre todo para líderes.
- **\[H\]** Las instrucciones del GPT actual (INS) limitan las respuestas a solo tres archivos, fijan tono, un aviso legal y un menú de tres categorías.
- **\[H\]** La ficha del reto (RET) pide una fuente única de consulta para personal operativo y administrativo, en WhatsApp, con despliegue en servidor local. Hoy existe un GPT público en ChatGPT.

### Principales hallazgos

1. **El conocimiento está organizado por área, no por momento de vida del colaborador.** \[I\] Un mismo hecho, como comprar vivienda, aparece repartido en crédito de vivienda (CRE) y retiro de cesantías (NOM). Un nacimiento toca auxilio (AUX), inclusión en EPS y caja (NOM) y licencia (GLO). El chatbot debe unir esas piezas.
2. **La respuesta depende casi siempre del tipo de nómina.** \[H\] Hay al menos tres públicos (administrativo, operativo, impulso y mercadeo) y un cuarto mencionado de pasada (practicantes, AUX). Cada uno tiene canal y responsable distintos. \[R\] La primera pregunta del chatbot debe ser a qué nómina pertenece la persona.
3. **Hay nueve personas de contacto y ningún mapa único.** \[H\] Stefanny Pulgarín, Michell Román, Angela Quintero, Lucía Mejía, Shirley Silgado, Yasmín Yepes, Linda Salamanca y las dos Business Partner. Esto confirma el problema que describe RET: la gente no sabe a quién acudir.
4. **Muchas condiciones están en SMLMV, pero el chatbot tiene prohibido dar el valor del salario mínimo.** \[H\] CRE expresa montos y topes en SMLMV; INS usa "¿cuál es el salario mínimo?" como ejemplo de pregunta fuera de alcance. \[I\] El colaborador no podrá saber cuánto le prestan en pesos.
5. **Existen contradicciones que hoy podrían generar respuestas erróneas.** \[H\] Por ejemplo, el plazo para entregar incapacidades es de 5 días hábiles en NOM y de 3 días hábiles en AUX. Ver la matriz de brechas.
6. **El personal operativo tiene menos acceso digital.** \[H\] Varios trámites se resuelven en la Prebelnet, que solo menciona a la nómina administrativa (NOM). \[I\] Para el personal operativo, WhatsApp puede ser el único canal de autoservicio.
7. **Varios trámites piden datos personales.** \[H\] El traslado de EPS pide cédula, fecha de nacimiento y RH, entre otros (NOM). \[R\] El chatbot debe orientar y derivar, no recolectar esos datos, hasta que exista una política de tratamiento de datos para el canal.

### Oportunidades

- **\[R\]** Lanzar un MVP centrado en preguntas de consulta (qué es, quién puede, qué necesito, a quién envío). Son la mayoría del contenido y tienen respuesta documentada.
- **\[R\]** Agregar el Glosario al corpus, con un perfil de líder, para cubrir permisos, licencias y reporte de accidentes.
- **\[R\]** Crear una tabla única de contactos por trámite y por nómina, mantenida por Gestión Humana, como fuente que el chatbot consulta.
- **\[R\]** Publicar cada año el valor vigente del SMLMV y de los auxilios como dato validado, para responder montos en pesos.
- **\[R\]** Diseñar flujos por momentos de vida: "voy a comprar casa", "tuve un hijo", "estoy incapacitado", "falleció un familiar".


## 2. Inventario documental

De los seis archivos, cuatro son contenido para responder (CRE, NOM, AUX, GLO) y dos son de contexto (INS, RET). No hay duplicados exactos; sí hay solapamientos y contradicciones entre CRE/NOM/AUX y GLO.

| Archivo | Tipo | Temática y contenido | Propósito / área | Estado y calidad | Relevancia para el chatbot |
| --- | --- | --- | --- | --- | --- |
| **Creditos\_Prebel\_20260310.md** (CRE) | Base de conocimiento en formato pregunta-respuesta | 4 líneas de crédito: educación o computador; grave calamidad de mascotas; casos especiales de salud; vivienda (compra, reforma, calamidad habitacional, legalización, liberación de hipoteca, predial). Requisitos, montos, plazos, tasas, garantías, tiempos de aprobación y contacto. | Fondos de crédito. Bienestar y RSE (Stefanny Pulgarín); Comité de Crédito del Fondo de vivienda | Completo y detallado. Antigüedad general contradice la de vivienda. Un encabezado mal ubicado. Siglas SMLMV escritas de 3 formas. | **Muy alta.** Es el archivo más estructurado; ya viene en formato pregunta-respuesta. |
| **Vinculación\_y\_nomina\_20260310.md** (NOM) | Base de conocimiento por temas | Certificados laborales, retiro de cesantías (6 motivos), inclusión de beneficiarios en EPS y caja de compensación, traslado de EPS, traslado a Colpensiones, vacaciones, incapacidades, soporte de seguridad social, actualización de datos. | Trámites de nómina y seguridad social. Nómina por público (Michell Román, Angela Quintero, Lucía Mejía y otros) | Tablas rotas por la conversión a Markdown (filas partidas). Falta la sección 10. Enlaces largos con parámetros de rastreo. | **Muy alta.** Trámites de uso diario, con pasos y canales por tipo de nómina. |
| **Auxilios\_y\_beneficios\_Prebel\_20260310.md** (AUX) | Base de conocimiento por beneficio | 16 auxilios o beneficios: educativos, incapacidad, EMI, seguro de vida, visual u odontológico, alimentación, salud mental, brigadistas, nacimiento, matrimonio, pensión, muerte. Valores en pesos y requisitos. | Beneficios extralegales. Bienestar y RSE; Nómina por público | Valores en pesos sin año de vigencia. Algunas reglas ambiguas (auxilio de incapacidad, rangos salariales). Siglas PA/PO/PI/PP sin definir. | **Muy alta.** Montos concretos y requisitos documentales. |
| **Glosario\_Business\_Partner\_20260922.md** (GLO) | Glosario de conceptos | Rol de las Business Partner y sus sedes, accidente e incidente de trabajo, ausentismo y licencias, onboarding, proceso disciplinario, espacio de concertación, grupos primarios, pacto colectivo, GPS, guion de líderes. | Gestión con líderes y cultura. Business Partner (Nathalia León, Laura Jaramillo) | El más reciente. Tono dirigido a líderes ("como líder, tu misión"). Algunas cifras son legales y pueden cambiar. No está en el alcance definido por INS. | **Alta.** Responde a quién acudir y qué hacer ante permisos, licencias y accidentes. |
| **Instrucciones\_Tono\_Ejemplos\_Restricciones.md** (INS) | Instrucciones de sistema del GPT actual | Alcance (solo 3 archivos), reglas de no invención, tono, aviso legal, manejo de preguntas ambiguas, menú inicial y tres ejemplos. | Gobierno del asistente | Desactualizado: no incluye GLO; menciona ChatGPT; pide tablas, que WhatsApp no muestra bien. | **Alta como pauta de diseño**, no como contenido para responder. |
| **5.pdf** (RET) | Ficha del reto empresarial (EstudIA, capa 2, nivel básico) | Problema, público, canal WhatsApp, frecuencia diaria, recursos (bases de conocimiento, línea celular, servidor local), condiciones de uso y contacto (Alexander Londoño, Ingeniero de Automatización). | Marco del proyecto | Clasifica la información como "interna no sensible", aunque varios trámites involucran datos personales. Usa la razón social "S.A.S. BIC"; los demás archivos, "S.A. BIC". | **Contexto.** Define canal, público y restricciones técnicas. |

**Información más relevante para alimentar el chatbot** \[I\]: requisitos y condiciones de créditos (CRE); requisitos de cesantías, certificados, inclusiones y traslados (NOM); valores y requisitos de auxilios (AUX); y quién autoriza permisos y licencias (GLO). Los contactos por tipo de nómina atraviesan los cuatro archivos y son el dato más crítico de mantener al día.


## 3. Mapa de conocimiento

El conocimiento se organiza en cinco categorías: cuatro temáticas y una transversal de contactos y canales, de la que dependen todas. La tabla de relaciones, al final de esta sección, muestra cómo los momentos de vida del colaborador cruzan varias categorías a la vez.

### Matriz de conocimiento

Los códigos de la columna "Preguntas" remiten al banco de la sección 4.

| Categoría › subcategoría | Descripción e información clave | Preguntas | Fuente | Área responsable | Faltante o por validar |
| --- | --- | --- | --- | --- | --- |
| **A. Créditos** › Educación o computador | Estudios técnicos, tecnológicos o profesionales afines a la compañía. Ingreso ≤ 6 SMLMV; máx. 2 SMLMV; 0 %; hasta 12 meses; aprobación hasta 2 semanas hábiles. | CR-04 a CR-09 | CRE | Bienestar y RSE | Valor del SMLMV; acceso al formulario |
| A › Grave calamidad de mascotas | Perros o gatos: cirugías, hospitalización, exámenes, medicamentos, gastos fúnebres. Máx. 2 SMLMV; 0 %; 12 meses; deducciones < 50 %; aprobación hasta 1 semana hábil. | CR-10, CR-11 | CRE | Bienestar y RSE | Cómo se registra la mascota en la base de datos |
| A › Casos especiales de salud | Empleado, cónyuge o compañero, hijos dependientes y padres. Máx. 2 SMLMV; 0 %; 12 meses; no con fines estéticos. | CR-12, CR-13 | CRE | Bienestar y RSE; Nómina valida beneficiarios | — |
| A › Vivienda | Compra (50 SMLMV, 15 años, 6 % EA), reforma (5 SMLMV), calamidad habitacional (5 SMLMV, 0 %), legalización (7 SMLMV), liberación de hipoteca, predial (5 SMLMV). Hipoteca, pólizas, pignoración. | CR-14 a CR-18 | CRE | Comité de Crédito del Fondo de vivienda; Bienestar y RSE; área Legal | Cuantía de la liberación de hipoteca; tiempos de aprobación |
| A › Reglas comunes | Antigüedad mínima, legalización de soportes en 30 días, pagaré, descuento por nómina, abonos extraordinarios, retiro con deuda. | CR-01 a CR-03, CR-19 a CR-21 | CRE | Bienestar y RSE | Antigüedad: regla general vs. vivienda |
| **B. Nómina y seguridad social** › Certificados | Datos que se deben enviar según nómina; administrativos descargan en Prebelnet. | NO-01, NO-02 | NOM | Nómina | Tiempo de entrega |
| B › Cesantías | 5 motivos con Prebel como intermediario (compra, reforma, predial, hipoteca, gastos notariales) y estudio directo con el fondo. | NO-03, NO-04, INS ejemplo 1 | NOM, INS | Nómina (Lucía Mejía) | Si Lucía atiende a todas las nóminas |
| B › Beneficiarios EPS y caja | Quién puede ser beneficiario; paso a paso EPS Sura; documentos Comfama (Antioquia). | NO-05, NO-06 | NOM | Nómina por público | Otras EPS y otras cajas fuera de Antioquia |
| B › Traslados EPS y pensión | Primeros 5 días hábiles del mes; EPS: 1 año cotizado; Colpensiones: 5 años y doble asesoría. | NO-07, NO-08 | NOM | Nómina por público | Tratamiento de datos personales en el canal |
| B › Vacaciones | Consulta de días disponibles según nómina. | NO-09 | NOM | Nómina; jefes (operativos); Linda Salamanca (impulso) | Cómo solicitarlas (solo se documenta la consulta) |
| B › Incapacidades | Plazos, entidades que la expiden y canal de envío por nómina. | NO-10, AU-10 | NOM, AUX, GLO | Nómina; Gerencia de Gestión Humana (prórrogas) | Plazo 5 vs. 3 días; EPS/ARL/IPS |
| B › Soportes y datos | Comprobante de seguridad social (enlace.com.co / suaporte); formulario de actualización de datos. | NO-11, NO-12 | NOM | Nómina | Vigencia de enlaces |
| **C. Auxilios y beneficios** › Educación | Auxilio para empleado e hijos por nivel; pago 50 % feb. y 50 % jul. | AU-01, AU-02 | AUX | Bienestar y RSE; Nómina | Año de vigencia de los valores |
| C › Salud y bienestar | Visual u odontológico ($332.000), salud mental (Desahogadero, Red de amor, auxilio $332.000), EMI. | AU-03, AU-07, AU-11 | AUX | Bienestar y RSE | Si el auxilio de salud mental cubre al colaborador |
| C › Alimentación | En sede: % del costo según rango salarial. Impulso y mercadeo: monto mensual por cargo. | AU-08, AU-09 | AUX | Bienestar y RSE | Rangos que se solapan |
| C › Momentos de vida | Nacimiento, adopción o aborto; matrimonio (7 días); pensión; muerte o invalidez; muerte de familiares; seguro de vida. | AU-04 a AU-06, AU-11, AU-12 | AUX, GLO | Nómina; Bienestar y RSE | Casos exactamente en 3 SMLMV |
| C › Reconocimientos e incapacidad | Brigadistas ($87.000) y emisores ($174.000); auxilio de incapacidad. | AU-10, AU-13 | AUX | Bienestar y RSE; SST | Redacción del auxilio de incapacidad |
| **D. Relación laboral y liderazgo** › Business Partner | Nathalia León (Sede Productora y Rionegro); Laura Jaramillo (Sede Comercial y fuera de sede). | GL-01 | GLO | Gestión Humana | Correo y teléfono de las BP |
| D › Permisos y licencias | Jefe autoriza hasta 1 día; más, la BP. Maternidad, paternidad, luto, suspensión. | GL-02, GL-04, AU-06 | GLO, AUX | Jefe directo; Business Partner | Vigencia de cifras legales |
| D › SST | Definición de accidente e incidente; reportar a la BP o a SST. | GL-03 | GLO | Business Partner; SST | Canal y plazo de reporte |
| D › Disciplinario y concertación | Debido proceso, 5 días hábiles para defensa; acta de concertación a la BP. | GL-07 | GLO | Business Partner | Si debe mostrarse a no líderes |
| D › Cultura y desempeño | GPS (feb.-mar. y jul.-ago.), grupos primarios (cada 2 meses), guion de líderes (semanal), onboarding, pacto colectivo. | GL-05, GL-06 | GLO | Gestión Humana | A quién aplica el pacto y su vigencia |
| **E. Contactos y canales** (transversal) | Responsable por trámite y por tipo de nómina; Prebelnet; correos; WhatsApp corporativo 3104589490. | Todas | CRE, NOM, AUX, GLO, INS | Gestión Humana | Tabla única y actualizada de contactos |

### Relaciones entre temas

Cada momento de vida obliga hoy a consultar varios archivos. Estos cruces son los que el chatbot debe resolver en una sola conversación \[I\]:

| Momento de vida | Créditos (CRE) | Nómina (NOM) | Auxilios (AUX) | Glosario (GLO) |
| --- | --- | --- | --- | --- |
| Comprar o arreglar vivienda | Compra, reforma, legalización, predial | Retiro de cesantías (5 motivos) | — | — |
| Nacimiento o adopción | — | Inclusión en EPS y caja | Auxilio de nacimiento | Licencia de maternidad o paternidad |
| Estudiar (yo o mis hijos) | Crédito de educación o computador | Cesantías para estudio | Auxilio educativo | — |
| Enfermedad o incapacidad | Crédito de salud | Reporte de incapacidad | Auxilio de incapacidad, visual, salud mental | Ausentismo e incapacidades |
| Fallecimiento | — | — | Auxilio por muerte de familiares; seguro de vida | Licencia de luto |
| Matrimonio o unión | Predial del cónyuge | Inclusión del cónyuge en EPS y caja | Permiso de matrimonio | — |
| Retiro o pensión | Saldo de créditos contra la liquidación | Traslado a Colpensiones | Auxilio por pensión | — |

El documento comodín es la **declaración extrajuicio** de convivencia o dependencia: la piden créditos, cesantías, caja de compensación y varios auxilios, con vigencias distintas ("actualizada", "no superior a 30 días").


## 5. Mapa de necesidades del colaborador

La necesidad de fondo, según RET, es saber **a quién acudir y qué llevar**. Las barreras que se repiten son tres: la respuesta cambia según el tipo de nómina, el lenguaje es técnico-legal (SMLMV, pignoración, extrajuicio) y los requisitos son largos. Todo el mapa es inferencia \[I\] a partir de los documentos.

| Momento del colaborador | Qué necesita resolver | Cuándo surge | Barreras probables | Qué debe recibir para completar el trámite | Preguntas que suelen seguir | Acción del chatbot |
| --- | --- | --- | --- | --- | --- | --- |
| Me incapacitaron | Enviar la incapacidad a tiempo y saber si le pagan | El mismo día o pocos días después; con frecuencia desde casa | Plazos contradictorios (5 vs. 3 días); el canal cambia por nómina; el operativo no usa Prebelnet | Plazo, canal exacto según nómina, qué documento sirve | ¿Me pagan completo? ¿Qué pasa si me pasé del plazo? | Orientar; **escalar** si el plazo ya venció (prórroga a discreción de la Gerencia de GH) |
| Necesito un certificado laboral | Obtenerlo para un banco, arriendo o trámite | Urgente, con fecha límite externa | No sabe qué datos enviar ni a quién; no puede ser "a quien interese" (operativos) | Datos a enviar, destinatario, contacto | ¿Cuánto se demora? ¿Puede incluir salario o funciones? | Orientar y derivar al responsable |
| Voy a comprar o arreglar casa | Financiar con crédito y cesantías | Durante semanas o meses; antes de firmar promesa | Información repartida en CRE y NOM; muchos documentos; montos en SMLMV | Una ruta combinada: crédito + cesantías, con lista de documentos | ¿Cuánto es en pesos? ¿Puedo usar ambos? ¿Cuánto se demora? | Orientar; **derivar** a Stefanny Pulgarín para el estudio del caso |
| Tuve un hijo | Auxilio, licencia y afiliaciones | En los días siguientes al nacimiento | Tres archivos distintos; cuatro trámites (auxilio, EPS, caja, licencia) | Una lista de chequeo del momento | ¿Cuántos días tengo? ¿A quién le entrego el registro civil? | Orientar con lista; derivar a Nómina |
| Falleció un familiar | Licencia y auxilio, sin carga adicional | En duelo, con poca energía para leer | Tono; trámites dispersos | Mensaje breve y empático; 2 o 3 pasos | ¿Desde cuándo cuentan los días? | Orientar con calidez; **derivar** a la Business Partner |
| Necesito dinero para una emergencia de salud o de mi mascota | Saber si califica y qué tan rápido le desembolsan | Situación urgente | Requisitos como extrajuicio o mascota registrada toman tiempo | Requisitos mínimos, tiempo de aprobación, contacto | ¿Sirve para mi papá? ¿Y si ya tengo otro crédito? | Orientar; derivar a Stefanny Pulgarín |
| Quiero estudiar o que estudien mis hijos | Elegir entre auxilio educativo, crédito y cesantías | Inicio de semestre (antes de feb. y jul.) | Tres apoyos distintos con reglas distintas | Comparación simple de las tres opciones | ¿Puedo usar los tres? ¿Cuándo me pagan? | Orientar; aclarar con preguntas |
| Cambio de EPS o de fondo de pensiones | Hacer el traslado correctamente | Inicio de mes (5 primeros días hábiles) | Ventana corta; mucha información personal | Requisitos, fechas, a quién enviar el soporte | ¿Me conviene trasladarme? | Orientar; **no aconsejar** sobre conveniencia pensional; derivar |
| Necesito un permiso | Saber quién autoriza | Antes de una cita o diligencia | No sabe si basta el jefe | Regla: jefe hasta 1 día; más, BP | ¿Es remunerado? | Orientar |
| Soy líder y pasó algo en mi equipo | Saber qué reportar y a quién (accidente, embarazo, fallecimiento, incumplimiento) | De forma imprevista | El glosario es conceptual; no da canales ni plazos | Paso concreto y responsable | ¿Qué pruebas necesito? ¿En cuánto tiempo? | Orientar; **escalar** a la BP en casos disciplinarios o de accidente |

### Cuándo orientar, aclarar, derivar o escalar

- **Orientar**: la pregunta tiene respuesta documentada y completa (confianza alta).
- **Aclarar**: la respuesta cambia según nómina, sede, tipo de crédito o familiar. El chatbot pregunta antes de responder.
- **Derivar**: el trámite exige estudiar un caso, recibir documentos o datos personales, o la información tiene confianza media o baja.
- **Escalar**: hay riesgo para la persona o la empresa: accidente, calamidad, plazo vencido, proceso disciplinario, salud mental en crisis, queja.

### Oportunidades para simplificar

- **\[R\]** Un único canal de recepción de documentos por tipo de nómina, en lugar de correos individuales.
- **\[R\]** Listas de chequeo descargables por trámite (cesantías, créditos, auxilio educativo).
- **\[R\]** Montos expresados en pesos, actualizados cada enero.
- **\[R\]** Unificar el plazo de entrega de incapacidades en un solo texto oficial.
- **\[R\]** Enlace directo al formulario de crédito, que hoy solo se obtiene pidiéndolo a Stefanny Pulgarín.
