/*
 * SonIA · Base de conocimiento del MVP
 * ------------------------------------------------------------
 * Cada respuesta resume, sin agregar condiciones, el documento fuente:
 *   CRE = Creditos_Prebel_20260310.md
 *   NOM = Vinculación_y_nomina_20260310.md
 *   AUX = Auxilios_y_beneficios_Prebel_20260310.md
 *   GLO = Glosario_Business_Partner_20260922.md
 *   INS = Instrucciones_Tono_Ejemplos_Restricciones.md
 *
 * Formato de texto: el de WhatsApp (*negrita*, _cursiva_, saltos de línea).
 * Límites de WhatsApp que respeta este archivo:
 *   - título de fila de lista: 24 caracteres
 *   - descripción de fila: 72 caracteres
 *   - máximo 10 filas por lista
 *
 * Campos de un tema:
 *   id, categoria, titulo, descripcion, claves (para la búsqueda),
 *   respuesta: texto, u objeto por nómina
 *     { administrativa, operativa, impulso, practicante, comun_antes, comun_despues }
 *   fuente, responsable, confianza ('alta' | 'media' | 'baja'),
 *   validar: null o texto de la validación pendiente (se muestra al usuario),
 *   seguimiento: ids de temas relacionados,
 *   escalar: true si el caso debe pasar a una persona.
 */
(function (root) {
  'use strict';

  var contactos = {
    stefanny: { nombre: 'Stefanny Pulgarín Correa', cargo: 'Analista de Bienestar y RSE', tel: '3104057760', correo: 'stefanny.pulgarin@prebel.com.co' },
    michell: { nombre: 'Michell Román', cargo: 'Asistente Gestión Humana', tel: '3147710112', correo: 'michell.roman@prebel.com.co' },
    angela: { nombre: 'Angela Quintero', cargo: 'Nómina operativa', tel: '3234830720', correo: 'Angela.quintero@prebel.com.co' },
    lucia: { nombre: 'Lucía Mejía', cargo: 'Nómina impulso y mercadeo', whatsapp: '3104589490', correo: 'lucia.mejias@prebel.com.co' },
    shirley: { nombre: 'Shirley Silgado', cargo: 'Nómina administrativa', correo: 'Shirley.silgado@prebel.com.co' },
    yasmin: { nombre: 'Yasmín Yepes', cargo: 'Nómina operativa', correo: 'Yasmin.yepes@prebel.com.co' },
    linda: { nombre: 'Linda Salamanca', cargo: 'Vacaciones impulso y mercadeo', tel: '3102150234', correo: 'linda.salamanca@prebel.com.co' },
    nathalia: { nombre: 'Nathalia León', cargo: 'Business Partner · Sede Productora y Sede Rionegro' },
    laura: { nombre: 'Laura Jaramillo', cargo: 'Business Partner · Sede Comercial y personal fuera de sede' }
  };

  var nominas = [
    { id: 'administrativa', titulo: 'Administrativo', descripcion: 'Personal administrativo' },
    { id: 'operativa', titulo: 'Operativo', descripcion: 'Personal operativo' },
    { id: 'impulso', titulo: 'Impulso y mercadeo', descripcion: 'Mercaconsultoras, consultoras y transferencistas' },
    { id: 'practicante', titulo: 'Practicante', descripcion: 'Estudiantes en práctica' }
  ];

  var categorias = [
    { id: 'nomina', titulo: 'Trámites del día a día', descripcion: 'Certificados, vacaciones, incapacidades, seguridad social',
      temas: ['certificado', 'vacaciones', 'incapacidad', 'seguridad_social', 'actualizar_datos'] },
    { id: 'afiliaciones', titulo: 'Afiliaciones y cesantías', descripcion: 'Cesantías, EPS, caja de compensación, traslados',
      temas: ['cesantias', 'eps_beneficiarios', 'caja_beneficiarios', 'traslado_eps', 'traslado_colpensiones'] },
    { id: 'creditos', titulo: 'Créditos', descripcion: 'Préstamos sin intereses y para vivienda',
      temas: ['credito_educacion', 'credito_salud', 'credito_mascotas', 'credito_vivienda', 'credito_reglas', 'credito_contacto'] },
    { id: 'auxilios', titulo: 'Auxilios y beneficios', descripcion: 'Educación, salud, nacimiento, matrimonio',
      temas: ['aux_educativo', 'aux_visual', 'aux_nacimiento', 'aux_matrimonio', 'salud_mental', 'aux_contacto'] },
    { id: 'liderazgo', titulo: 'Permisos y apoyo', descripcion: 'Permisos, tu Business Partner, accidentes de trabajo',
      temas: ['permisos', 'mi_bp', 'accidente'] },
    { id: 'momentos', titulo: 'Momentos especiales', descripcion: 'Tuve un hijo, me caso, voy a comprar casa',
      temas: ['momento_hijo', 'momento_matrimonio', 'momento_casa'] }
  ];

  var temas = [
    /* ===================== NÓMINA ===================== */
    {
      id: 'certificado', categoria: 'nomina', titulo: 'Certificado laboral',
      descripcion: 'Cómo pedirlo o descargarlo según tu grupo',
      claves: ['certificado laboral', 'carta laboral', 'constancia laboral', 'certificado de trabajo', 'certificacion laboral', 'certificado', 'constancia'],
      respuesta: {
        administrativa: 'Puedes descargarlo en la *Prebelnet*, opción *certificado laboral*.\n\nSi no tienes habilitada la opción, comunícate con la mesa de servicios.\n\nSi necesitas un certificado *con funciones*, solicítalo a Michell Román:\nCorreo: michell.roman@prebel.com.co\nCelular: 3147710112',
        operativa: 'Envía estos datos a *Angela Quintero*:\n• Nombre completo\n• Número de cédula\n• Correo electrónico\n• Celular\n• Entidad o persona a la que va dirigido\n\n_Importante:_ el certificado no puede ir dirigido "a quien pueda interesar".\n\nCorreo: Angela.quintero@prebel.com.co\nCelular: 3234830720',
        impulso: 'Envía estos datos a *Michell Román*:\n• Nombre completo\n• Número de cédula\n• Correo electrónico\n• Celular\n\nCorreo: michell.roman@prebel.com.co\nCelular: 3147710112'
      },
      fuente: 'NOM · 1. Certificados laborales', responsable: 'Nómina', confianza: 'alta', validar: null
    },
    {
      id: 'vacaciones', categoria: 'nomina', titulo: 'Días de vacaciones',
      descripcion: 'Dónde consultar tus días disponibles',
      claves: ['vacaciones', 'dias de vacaciones', 'cuantos dias tengo', 'dias disponibles', 'descanso'],
      respuesta: {
        administrativa: 'Ingresa a la *Prebelnet* y da clic en *solicitud de vacaciones*. Al lado de tu nombre aparecen los días disponibles.',
        operativa: 'El área de nómina reporta cada quincena el pasivo de vacaciones a jefes, coordinadores y líderes. Consulta tus días disponibles *con tu jefe, coordinador o líder*.',
        impulso: 'Consulta tus días disponibles con *Linda Salamanca*:\nCorreo: linda.salamanca@prebel.com.co\nCelular: 3102150234'
      },
      fuente: 'NOM · 7. Días de vacaciones', responsable: 'Nómina', confianza: 'alta', validar: null
    },
    {
      id: 'incapacidad', categoria: 'nomina', titulo: 'Reportar incapacidad',
      descripcion: 'Plazo y canal para enviar tu incapacidad',
      claves: ['incapacidad', 'incapacitado', 'incapacitada', 'incapacitaron', 'me incapacitaron', 'enviar incapacidad', 'reportar incapacidad', 'licencia medica'],
      respuesta: {
        comun_antes: 'Debes hacerla llegar a la compañía *máximo 5 días hábiles* después del evento que originó la incapacidad.\n\n• Prebel solo acepta incapacidades expedidas por la ARL, EPS o IPS autorizadas, por medio de transcripción.\n• Si no se entrega dentro de los 30 días siguientes a la fecha de inicio, la empresa puede no reconocerla ni pagarla, y la ausencia se considera injustificada.\n• Puedes solicitar una prórroga o justificación; la evalúa la Gerencia de Gestión Humana.\n\n*Cómo enviarla:*',
        administrativa: 'Ingresa a la *Prebelnet* y, en la pantalla de inicio, da clic en *Reportes de incapacidades*.',
        operativa: 'Envíala al correo *incapacidades@prebel.com.co*.',
        impulso: 'Envíala al correo *lucia.mejias@prebel.com.co* o al WhatsApp *310 4589490*.'
      },
      fuente: 'NOM · 8. Incapacidades', responsable: 'Nómina', confianza: 'baja',
      validar: 'El plazo está en validación con Nómina: el documento de auxilios pide presentar el certificado en 3 días hábiles para el auxilio de incapacidad.'
    },
    {
      id: 'seguridad_social', categoria: 'nomina', titulo: 'Pago seguridad social',
      descripcion: 'Comprobante mensual de aportes',
      claves: ['seguridad social', 'planilla', 'aportes', 'comprobante de pago', 'pila', 'soporte de pago'],
      respuesta: 'Desde noviembre de 2024, cada mes te llega al correo registrado (corporativo o personal) el comprobante de pago de seguridad social. El remitente es *seguridadsocial@enlace.com.co*.\n\nPara descargar el certificado, ingresa a este enlace, escribe tu número de cédula y elige el periodo de cotización:\nhttps://www.suaporte.com.co/Web/faces/pages/comprobantes/consultadirecta/consultaDirectaLogin.xhtml',
      fuente: 'NOM · 9. Soporte de pago seguridad social', responsable: 'Nómina', confianza: 'alta', validar: null
    },
    {
      id: 'actualizar_datos', categoria: 'nomina', titulo: 'Actualizar mis datos',
      descripcion: 'Formulario para todos los empleados',
      claves: ['actualizar datos', 'actualizacion de datos', 'cambiar direccion', 'cambiar telefono', 'actualizar mis datos', 'mis datos'],
      respuesta: 'Actualiza tus datos en este formulario. Aplica para todos los empleados; tiene máximo 51 preguntas y toma máximo 10 minutos:\nhttps://forms.office.com/pages/responsepage.aspx?id=p9cTIgLizUuidV5_Y-2AMjiCkwIQ9xpJqeG_WtnqK5VUQTNRTTdGQ01VRVk0WUVHRzFOUVFTSzE2Ui4u&origin=lprLink',
      fuente: 'NOM · 11. Actualización de datos', responsable: 'Gestión Humana', confianza: 'alta', validar: null
    },

    /* ===================== AFILIACIONES ===================== */
    {
      id: 'cesantias', categoria: 'afiliaciones', titulo: 'Retiro de cesantías',
      descripcion: 'Motivos y requisitos para retirarlas',
      claves: ['cesantias', 'retirar cesantias', 'sacar cesantias', 'retiro de cesantias'],
      respuesta: 'Prebel tramita el retiro de cesantías para estos motivos: compra de vivienda, reforma de vivienda, pago de impuesto predial, pago de crédito hipotecario y gastos notariales (solo escrituras).\n\nPara *estudio*, el trámite se hace directamente con el fondo de cesantías.\n\nElige el motivo para ver los requisitos.',
      fuente: 'NOM · 2. Requisitos retiro de cesantías', responsable: 'Nómina', confianza: 'alta', validar: null,
      seguimiento: ['ces_compra', 'ces_reforma', 'ces_predial', 'ces_hipoteca', 'ces_notariales', 'ces_estudio']
    },
    {
      id: 'ces_compra', categoria: 'afiliaciones', titulo: 'Cesantías: compra',
      descripcion: 'Retiro para comprar vivienda', oculto: true,
      claves: ['cesantias compra de vivienda', 'cesantias para comprar casa', 'cesantias comprar vivienda', 'cesantias compra'],
      respuesta: '*Retiro de cesantías por compra de vivienda*\n• Carta dirigida a Gestión Humana con el motivo y qué cesantías deseas retirar (las causadas en el fondo y/o las del presente año), firmada y con número de contacto.\n• Promesa de compraventa firmada en notaría.\n• Certificado del inmueble o matrícula inmobiliaria (no debe superar el mes de vigencia).\n\nEnvía la documentación escaneada a *lucia.mejias@prebel.com.co* y también en físico a nómina.\nDudas: WhatsApp 3104589490.',
      fuente: 'NOM · 2. Cesantías · Compra de vivienda', responsable: 'Nómina', confianza: 'alta', validar: null
    },
    {
      id: 'ces_reforma', categoria: 'afiliaciones', titulo: 'Cesantías: reforma',
      descripcion: 'Retiro para reformar vivienda', oculto: true,
      claves: ['cesantias reforma', 'cesantias para reformar', 'cesantias remodelar'],
      respuesta: '*Retiro de cesantías por reforma de vivienda*\n• Carta dirigida a Gestión Humana con el motivo y qué cesantías deseas retirar, firmada y con número de contacto.\n• Impuesto predial vigente a nombre del empleado. Si está a nombre del cónyuge, fotocopia del registro civil de matrimonio; si estás en unión libre, declaración extrajuicio actualizada.\n• Cotizaciones a nombre del empleado.\n• Foto del lugar a remodelar.\n• Si requieres un oficial de obra: cotización, inscripción en cámara de comercio (RUT) y cuenta de cobro con firma autenticada en notaría.\n\nEnvía la documentación escaneada a *lucia.mejias@prebel.com.co* y en físico a nómina.\nDudas: WhatsApp 3104589490.',
      fuente: 'NOM · 2. Cesantías · Reforma de vivienda', responsable: 'Nómina', confianza: 'alta', validar: null
    },
    {
      id: 'ces_predial', categoria: 'afiliaciones', titulo: 'Cesantías: predial',
      descripcion: 'Retiro para pagar impuesto predial', oculto: true,
      claves: ['cesantias predial', 'cesantias impuesto predial', 'predial'],
      respuesta: '*Retiro de cesantías por pago de impuesto predial*\n• Carta dirigida a Gestión Humana con el motivo y qué cesantías deseas retirar, firmada y con número de contacto.\n• Factura del impuesto predial a nombre del empleado. Si está a nombre del cónyuge, fotocopia del registro civil de matrimonio; si estás en unión libre, declaración extrajuicio actualizada.\n\nEnvía la documentación escaneada a *lucia.mejias@prebel.com.co* y en físico a nómina.\nDudas: WhatsApp 3104589490.',
      fuente: 'NOM · 2. Cesantías · Pago de impuesto predial', responsable: 'Nómina', confianza: 'alta', validar: null
    },
    {
      id: 'ces_hipoteca', categoria: 'afiliaciones', titulo: 'Cesantías: hipoteca',
      descripcion: 'Retiro para pagar crédito hipotecario', oculto: true,
      claves: ['cesantias hipoteca', 'cesantias credito hipotecario'],
      respuesta: '*Retiro de cesantías por pago de crédito hipotecario*\n• Carta dirigida a Gestión Humana con el motivo y qué cesantías deseas retirar, firmada y con número de contacto.\n• Certificado de la deuda con la entidad, a nombre del empleado. Si está a nombre del cónyuge, fotocopia del registro civil de matrimonio; si estás en unión libre, declaración extrajuicio actualizada.\n\nEnvía la documentación escaneada a *lucia.mejias@prebel.com.co* y en físico a nómina.\nDudas: WhatsApp 3104589490.',
      fuente: 'NOM · 2. Cesantías · Pago de crédito hipotecario', responsable: 'Nómina', confianza: 'alta', validar: null
    },
    {
      id: 'ces_notariales', categoria: 'afiliaciones', titulo: 'Cesantías: notariales',
      descripcion: 'Retiro para gastos notariales de escrituras', oculto: true,
      claves: ['cesantias gastos notariales', 'cesantias escrituras', 'cesantias notaria', 'escrituras', 'escritura'],
      respuesta: '*Retiro de cesantías por gastos notariales (solo escrituras)*\n• Carta dirigida a Gestión Humana con el motivo y qué cesantías deseas retirar, firmada y con número de contacto.\n• Liquidación notarial de los gastos.\n\nEnvía la documentación escaneada a *lucia.mejias@prebel.com.co* y en físico a nómina.\nDudas: WhatsApp 3104589490.',
      fuente: 'NOM · 2. Cesantías · Gastos notariales', responsable: 'Nómina', confianza: 'alta', validar: null
    },
    {
      id: 'ces_estudio', categoria: 'afiliaciones', titulo: 'Cesantías: estudio',
      descripcion: 'Se tramita directo con el fondo', oculto: true,
      claves: ['cesantias estudio', 'cesantias para estudiar', 'cesantias universidad', 'cesantias matricula'],
      respuesta: '*Cesantías para estudio*\nEn este caso Prebel no es intermediario. Debes ir personalmente al fondo; el fondo gira directamente a la entidad educativa y descuenta el anticipo de tu saldo.\n\nLleva:\n• Fotocopia legible del documento de identificación.\n• Recibo de matrícula o certificación de la institución educativa.\n• Si es para tu cónyuge: registro civil de matrimonio, o declaración extrajuicio actualizada si están en unión libre.\n• Si es para tus hijos: registro civil de nacimiento.',
      fuente: 'NOM · 2. Cesantías · Estudio', responsable: 'Fondo de cesantías', confianza: 'alta', validar: null
    },
    {
      id: 'eps_beneficiarios', categoria: 'afiliaciones', titulo: 'Beneficiarios en EPS',
      descripcion: 'A quién puedes incluir y cómo hacerlo',
      claves: ['incluir en la eps', 'beneficiario eps', 'afiliar a la eps', 'inclusion eps', 'meter en la eps', 'afiliar a mi hijo', 'afiliar a mi esposa', 'afiliar a mi esposo', 'eps sura', 'eps'],
      respuesta: {
        comun_antes: 'Puedes tener como beneficiarios en la EPS:\n• Tu cónyuge o compañero(a) permanente.\n• Tus hijos o los de tu cónyuge o compañero, menores de 18 años, o entre 18 y 25 si son estudiantes y dependen económicamente de ti.\n• Hijos con incapacidad permanente.\n• Si no tienes cónyuge ni hijos a cargo, a tus padres, si dependen económicamente de ti.\n\n*Si estás en EPS Sura:*\n1. Ingresa a https://www.epssura.com/\n2. Clic en *iniciar sesión* › *Servicios en Línea Afiliados*.\n3. Crea tu cuenta o inicia sesión.\n4. Menú *Afiliaciones y Retiros* › *Formulario para ingreso de beneficiario*.\n5. Responde *Sí* en todas las preguntas de la encuesta.\n6. Ingresa el correo del cotizante, clic en *Agregar beneficiarios* y diligencia el formulario.\n7. Guarda y continúa con la firma virtual.\n8. Responde el correo que te llega con los documentos que te piden.\n9. Recibirás la confirmación de la inclusión.\n\n*Si estás en otra EPS*, comunícate con:',
        administrativa: 'Michell Román · michell.roman@prebel.com.co · 3147710112',
        operativa: 'Angela Quintero · Angela.quintero@prebel.com.co · 3234830720',
        impulso: 'Michell Román · michell.roman@prebel.com.co · 3147710112'
      },
      fuente: 'NOM · 3. Inclusiones EPS', responsable: 'Nómina', confianza: 'alta', validar: null
    },
    {
      id: 'caja_beneficiarios', categoria: 'afiliaciones', titulo: 'Beneficiarios en caja',
      descripcion: 'Inclusión en la caja de compensación',
      claves: ['caja de compensacion', 'comfama', 'incluir en la caja', 'afiliar a la caja', 'beneficiario caja', 'caja'],
      respuesta: {
        comun_antes: 'Puedes tener como beneficiarios en la caja de compensación familiar:\n• Hijos menores de 18 años, e hijos estudiantes entre 18 y 23 años.\n• Hijos mayores de 18 en situación de discapacidad, e hijastros.\n• Esposo(a) o compañero(a) permanente.\n• Padres que dependan de ti y no tengan ingresos fijos (pensión o renta).\n• Hermanos huérfanos de padres que dependan de ti.\n• Padres, hijos, hijastros y hermanos con discapacidad que dependan de ti.\n\nEn *Antioquia (Comfama)* la solicitud es digital y debes adjuntar documentos según el familiar. Por ejemplo, para cónyuge: documento de identidad y declaración juramentada (unión libre) o registro civil de matrimonio. Para hijos: registro civil de nacimiento, tarjeta de identidad desde los 7 años y certificado de escolaridad entre 12 y 18 años.\n\nFormato de declaración juramentada:\nhttps://serviciosenlinea.comfama.com/Contenidos/Servicios/MarketingCloud/2024/MercadeoEmpresas/PDF/Declaracion-juramentada-Comfama.pdf\n\nPara hacer la inclusión, comunícate con:',
        administrativa: 'Michell Román · michell.roman@prebel.com.co · 3147710112',
        operativa: 'Angela Quintero · Angela.quintero@prebel.com.co · 3234830720',
        impulso: 'Michell Román · michell.roman@prebel.com.co · 3147710112',
        comun_despues: 'Si estás en otro departamento, comunícate con Michell Román · michell.roman@prebel.com.co · 3147710112.'
      },
      fuente: 'NOM · 4. Inclusión caja de compensación familiar', responsable: 'Nómina', confianza: 'alta', validar: null
    },
    {
      id: 'traslado_eps', categoria: 'afiliaciones', titulo: 'Traslado de EPS',
      descripcion: 'Requisitos para cambiarte de EPS',
      claves: ['traslado de eps', 'cambiar de eps', 'cambiarme de eps', 'trasladarme de eps', 'pasarme de eps', 'otra eps'],
      respuesta: {
        comun_antes: 'Ten en cuenta:\n• Los traslados se hacen en los *5 primeros días hábiles* de cada mes.\n• Debes haber cotizado mínimo *1 año* en tu EPS actual.\n• Si tú o tus beneficiarios están en un tratamiento médico, al ser aceptados en la nueva entidad deben comenzar desde cero.\n\nLa persona encargada te pedirá tus datos (nombre, EPS actual y a la que te trasladas, documento, fechas de expedición y nacimiento, contacto, dirección, RH) y los de tus beneficiarios.\n\n_Por seguridad, no compartas esos datos en este chat:_ envíalos directamente a:',
        administrativa: 'Michell Román · michell.roman@prebel.com.co · 3147710112',
        operativa: 'Angela Quintero · Angela.quintero@prebel.com.co · 3234830720',
        impulso: 'Michell Román · michell.roman@prebel.com.co · 3147710112'
      },
      fuente: 'NOM · 5. Traslados EPS', responsable: 'Nómina', confianza: 'alta', validar: null
    },
    {
      id: 'traslado_colpensiones', categoria: 'afiliaciones', titulo: 'Traslado a Colpensiones',
      descripcion: 'Pasar de fondo privado a Colpensiones',
      claves: ['colpensiones', 'fondo de pensiones', 'traslado de pension', 'trasladarme a colpensiones', 'pension publica', 'cambiar fondo de pension'],
      respuesta: {
        comun_antes: '1. Los traslados se hacen los *5 primeros días hábiles* del mes.\n2. Debes llevar mínimo *5 años* de afiliación en tu fondo actual.\n3. Recibe la *doble asesoría* (régimen privado y Colpensiones). Es requisito para tramitar el traslado.\n   • Fondo privado: sucursal física o línea telefónica del fondo.\n   • Colpensiones: sucursal, app, línea gratuita 018000410909, Bogotá (601) 4890909, Medellín (604) 2836090.\n4. Si decides trasladarte, entra a https://www.colpensiones.gov.co/, regístrate y usa la opción de traslado. La respuesta llega entre 5 y 10 minutos después.\n5. Envía el soporte a nómina para archivarlo en tu hoja de vida:',
        administrativa: 'Michell.roman@prebel.com.co y Shirley.silgado@prebel.com.co',
        operativa: 'Yasmin.yepes@prebel.com.co y Angela.quintero@prebel.com.co',
        impulso: 'Lucia.mejias@prebel.com.co'
      },
      fuente: 'NOM · 6. Traslado de fondo privado a Colpensiones', responsable: 'Nómina', confianza: 'alta', validar: null
    },

    /* ===================== CRÉDITOS ===================== */
    {
      id: 'credito_educacion', categoria: 'creditos', titulo: 'Crédito de educación',
      descripcion: 'Estudios o computador para estudiar, sin intereses',
      claves: ['credito de educacion', 'credito educativo', 'prestamo para estudiar', 'credito para estudiar', 'credito computador', 'prestamo computador', 'computador para estudiar', 'prestamo universidad'],
      respuesta: '*Crédito para educación y/o compra de computador para estudio*\nApoya estudios técnicos, tecnológicos o profesionales relacionados con las competencias de la compañía, o la compra de un computador para esos estudios.\n\n*Quién puede:* empleados con ingresos mensuales que no superen 6 SMLMV. No aplica para familiares.\n\n*Condiciones:* hasta 2 SMLMV, interés 0 %, plazo hasta 12 meses. Si haces abonos extraordinarios, la cuota no disminuye.\n\n*Requisitos:*\n• Formulario de crédito diligenciado y firmado, con visto bueno del jefe (te lo entrega Stefanny Pulgarín).\n• Liquidación de la matrícula (estudio) o cotización o factura (computador).\n• Endeudamiento inferior al 42 % del ingreso nominal, incluida la cuota.\n• Se tienen en cuenta tu evaluación de desempeño y el concepto del jefe.\n\n*Aprobación:* hasta 2 semanas hábiles. Debes legalizar los soportes dentro de los 30 días siguientes al desembolso.',
      fuente: 'CRE · Crédito para educación y/o compra de computadores', responsable: 'Bienestar y RSE', confianza: 'alta', validar: null,
      seguimiento: ['credito_reglas', 'credito_contacto']
    },
    {
      id: 'credito_salud', categoria: 'creditos', titulo: 'Crédito de salud',
      descripcion: 'Casos médicos complejos, tuyos o de tu familia',
      claves: ['credito de salud', 'credito salud', 'prestamo medico', 'credito para cirugia', 'credito para medicamentos', 'prestamo para gafas', 'casos especiales de salud'],
      respuesta: '*Crédito para casos especiales de salud*\nCubre gastos de situaciones médicas complejas: exámenes de diagnóstico, medicamentos, equipos médicos, citas con especialistas, cirugías, anteojos y lentes de contacto, entre otros. No se otorga con fines estéticos.\n\n*Para quién:* tú, tu cónyuge o compañero(a) permanente, tus hijos (o los de tu cónyuge) que dependan de ti y estén afiliados por ti a la seguridad social, y tus padres.\n\n*Condiciones:* hasta 2 SMLMV, interés 0 %, plazo hasta 12 meses.\n\n*Requisitos:*\n• Formulario firmado con visto bueno del jefe.\n• Fórmula, orden médica o autorización, y cotización o relación de gastos.\n• Documentos de parentesco según el familiar.\n• Deducciones de hasta el 42 % del ingreso nominal, incluida la cuota.\n\n*Aprobación:* hasta 2 semanas hábiles.',
      fuente: 'CRE · Crédito para casos especiales de salud', responsable: 'Bienestar y RSE', confianza: 'alta', validar: null,
      seguimiento: ['credito_reglas', 'credito_contacto']
    },
    {
      id: 'credito_mascotas', categoria: 'creditos', titulo: 'Crédito de mascotas',
      descripcion: 'Calamidad grave de tu perro o gato',
      claves: ['mascota', 'perro', 'gato', 'veterinario', 'credito mascota', 'calamidad mascota', 'mi perro', 'mi gato'],
      respuesta: '*Crédito de grave calamidad doméstica de mascotas*\nPara perros o gatos: cirugías, hospitalización, exámenes, medicamentos o gastos fúnebres. Solo para colaboradores vinculados directamente; no se extiende a familiares.\n\n*Condiciones:* hasta 2 SMLMV, interés 0 %, plazo hasta 12 meses.\n\n*Requisitos:*\n• Formulario firmado con visto bueno del jefe.\n• Cotización o relación de gastos.\n• Atención en entidades veterinarias certificadas (RUT o Cámara de Comercio).\n• Declaración extrajuicio sobre la propiedad de la mascota y la calamidad.\n• Deducciones inferiores al 50 % del ingreso nominal, incluida la cuota.\n• La mascota debe estar registrada en la base de datos de la compañía.\n\n*Aprobación:* hasta 1 semana hábil.',
      fuente: 'CRE · Crédito de grave calamidad doméstica de mascotas', responsable: 'Bienestar y RSE', confianza: 'media',
      validar: 'Para saber cómo registrar tu mascota en la base de datos de la compañía, consulta a Stefanny Pulgarín.',
      seguimiento: ['credito_contacto']
    },
    {
      id: 'credito_vivienda', categoria: 'creditos', titulo: 'Crédito de vivienda',
      descripcion: 'Compra, reforma, calamidad, legalización, predial',
      claves: ['credito de vivienda', 'credito vivienda', 'prestamo vivienda', 'prestamo para casa', 'credito para casa', 'vivienda'],
      respuesta: '*Crédito de vivienda*\nApoya la compra de vivienda o lote, reformas, calamidades habitacionales, legalización del inmueble, liberación de hipoteca y pago de impuesto predial.\n\n*Quién puede:*\n• Personal vinculado directamente con ingresos que no superen 6 SMLMV (sin límite en calamidad habitacional).\n• Antigüedad superior a 6 meses (no se exige en calamidad habitacional).\n• En compra, el empleado debe habitar la vivienda.\n\nTodas las solicitudes las estudia el *Comité de Crédito del Fondo de vivienda*. El tiempo de aprobación varía según el caso.\n\nElige una destinación para ver montos y requisitos.',
      fuente: 'CRE · Crédito de vivienda', responsable: 'Comité de Crédito · Bienestar y RSE', confianza: 'alta', validar: null,
      seguimiento: ['viv_compra', 'viv_reforma', 'viv_calamidad', 'viv_legal_predial', 'credito_contacto']
    },
    {
      id: 'viv_compra', categoria: 'creditos', titulo: 'Vivienda: compra',
      descripcion: 'Montos y requisitos para comprar', oculto: true,
      claves: ['credito para comprar casa', 'comprar vivienda', 'compra de vivienda', 'comprar lote', 'credito compra'],
      respuesta: '*Crédito para adquisición de vivienda o lote*\nPara colaboradores sin casa propia (ni su cónyuge), ni otro inmueble salvo un derecho de hasta el 50 % en uno solo.\n\n• Cuantía máxima: 50 SMLMV.\n• Plazo: 15 años. Interés: 6 % efectivo anual.\n• Garantía: hipoteca en primer grado a favor de Prebel. El crédito del banco y el de Prebel juntos no pueden superar el 70 % del avalúo.\n• Pagaré y pignoración de primas y cesantías.\n• Recursos propios de al menos 5 SMLMV (ahorro programado, cesantías, fondo de empleados o subsidio de caja).\n• Endeudamiento inferior al 42 %, incluida la cuota.\n• Seguro de vida y de vivienda a favor de Prebel.\n• Cumplir las especificaciones técnicas y legales (peritaje) y asumir el valor del avalúo, que hace el perito que designe la Compañía.\n• Certificado de tradición de menos de 15 días, escritura anterior y promesa de compraventa autenticada.',
      fuente: 'CRE · Requisitos adquisición de vivienda o lote', responsable: 'Comité de Crédito', confianza: 'alta', validar: null,
      seguimiento: ['ces_compra', 'credito_contacto']
    },
    {
      id: 'viv_reforma', categoria: 'creditos', titulo: 'Vivienda: reforma',
      descripcion: 'Montos y requisitos para reformar', oculto: true,
      claves: ['credito reforma', 'reformar casa', 'reforma de vivienda', 'remodelar casa'],
      respuesta: '*Crédito para reforma de vivienda*\n• Cuantía máxima: 5 SMLMV. Plazo: 3 años. Interés: 6 % efectivo anual.\n• Garantía: pagaré y pignoración de primas.\n• Endeudamiento inferior al 42 %, incluida la cuota.\n• El inmueble debe ser tuyo y/o de tu cónyuge o compañero(a).\n• Escritura, certificado de tradición de menos de 15 días y presupuestos detallados de materiales y obra (contratista con RUT y mínimo 1 año de existencia).\n• Materiales de una entidad legalmente constituida con mínimo 5 años en el mercado.\n• No aplica para obras ya realizadas ni materiales ya comprados.',
      fuente: 'CRE · Requisitos reforma de vivienda', responsable: 'Comité de Crédito', confianza: 'alta', validar: null,
      seguimiento: ['ces_reforma', 'credito_contacto']
    },
    {
      id: 'viv_calamidad', categoria: 'creditos', titulo: 'Vivienda: calamidad',
      descripcion: 'Daños urgentes por inundación, sismo y otros', oculto: true,
      claves: ['calamidad habitacional', 'se me daño la casa', 'inundacion', 'se inundo', 'se me inundo', 'inundada', 'se cayo el techo', 'sismo', 'terremoto', 'deslizamiento', 'humedades', 'daño en la casa'],
      respuesta: '*Crédito por calamidad habitacional*\nPara reparaciones urgentes por casos fortuitos o de fuerza mayor (inundaciones, terremotos, avalanchas, deslizamientos, daños en la estructura, entre otros).\n\n• No exige antigüedad ni tiene límite salarial.\n• Cuantía máxima: 5 SMLMV. Plazo: 3 años. El Comité puede ampliar cuantía y plazo según el caso.\n• Interés: 0 %.\n• Garantía: pagaré y pignoración de primas.\n• Endeudamiento inferior al 50 %, incluida la cuota.\n• El inmueble debe ser tuyo o de tu núcleo familiar, y debes habitarlo.\n• Certificado de tradición de menos de 15 días, presupuesto de obras, factura y licencia de construcción si aplica.',
      apertura: 'Lamento mucho esta situación. Prebel tiene un apoyo para estos casos:',
      fuente: 'CRE · Requisitos calamidades habitacionales', responsable: 'Comité de Crédito', confianza: 'alta', validar: null,
      escalar: true, seguimiento: ['credito_contacto']
    },
    {
      id: 'viv_legal_predial', categoria: 'creditos', titulo: 'Vivienda: legal/predial',
      descripcion: 'Escriturar, liberar hipoteca o pagar predial', oculto: true,
      claves: ['legalizacion de vivienda', 'escriturar', 'escritura', 'escrituras', 'predial', 'credito predial', 'pagar predial', 'liberar hipoteca', 'cancelar hipoteca'],
      respuesta: '*Legalización del inmueble*\n• Hasta 7 SMLMV, 3 años, 6 % efectivo anual. Pagaré y pignoración de primas. Endeudamiento inferior al 42 %.\n• Escritura, certificado de tradición de menos de 15 días y documentos que pida el área Legal.\n\n*Pago de impuesto predial*\n• Hasta 5 SMLMV, 3 años, 6 % efectivo anual. Pagaré y pignoración de primas.\n• Factura con vigencia no mayor a 3 años de vencida y certificado de tradición de menos de 15 días.\n• Entregas a Bienestar los soportes del pago dentro de los 30 días siguientes al desembolso.\n\n*Liberación de hipoteca:* debes probar la deuda con una entidad vigilada por la Superintendencia Financiera, pagar la diferencia si el crédito no alcanza, ceder la hipoteca en primer grado a Prebel y tomar seguros a su favor.',
      fuente: 'CRE · Legalización, liberación de gravámenes y predial', responsable: 'Comité de Crédito · Legal', confianza: 'alta', validar: null,
      seguimiento: ['ces_predial', 'ces_notariales', 'credito_contacto']
    },
    {
      id: 'credito_reglas', categoria: 'creditos', titulo: 'Reglas de los créditos',
      descripcion: 'Antigüedad, soportes, abonos y retiro',
      claves: ['antiguedad credito', 'cuanto tiempo debo llevar', 'antiguedad para credito', 'abonos', 'abono extraordinario', 'si me retiro con credito', 'legalizar soportes', 'desembolso', 'soy nuevo puedo pedir prestamo'],
      respuesta: '• *Antigüedad:* mínimo 6 meses. En vivienda se exige más de 6 meses, salvo calamidad habitacional, que no la exige.\n• *Desembolso:* a la cuenta bancaria que tienes registrada en la compañía, una vez aprobado.\n• *Soportes:* debes legalizarlos dentro de los 30 días siguientes al desembolso. Si no lo haces, es falta grave sometida a proceso disciplinario.\n• *Abonos extraordinarios:* en educación, salud y mascotas no disminuyen la cuota; en vivienda se abonan a capital y reducen el plazo.\n• *Si te retiras:* autorizas que tu liquidación final se destine al pago del saldo pendiente.\n• *Nuevo crédito de educación, salud o mascotas:* debes cumplir los requisitos y la suma de los créditos de esa línea no puede superar 2 SMLMV.',
      fuente: 'CRE · Condiciones generales y antigüedad', responsable: 'Bienestar y RSE', confianza: 'media',
      validar: 'La antigüedad para los créditos de educación, salud y mascotas está en validación con Bienestar.',
      seguimiento: ['credito_contacto']
    },
    {
      id: 'credito_contacto', categoria: 'creditos', titulo: 'Solicitar un crédito',
      descripcion: 'Con quién hablar para pedir tu crédito',
      claves: ['a quien le pido un credito', 'solicitar credito', 'pedir un prestamo', 'quien me ayuda con un credito', 'formulario de credito'],
      respuesta: 'Para solicitar cualquier crédito, comunícate con *Stefanny Pulgarín Correa*, Analista de Bienestar y RSE.\nTeléfono: 3104057760\nCorreo: stefanny.pulgarin@prebel.com.co\n\nElla te entrega el formulario de crédito, que debe ir firmado y con visto bueno de tu jefe inmediato.',
      fuente: 'CRE · Contacto', responsable: 'Bienestar y RSE', confianza: 'alta', validar: null
    },

    /* ===================== AUXILIOS ===================== */
    {
      id: 'aux_educativo', categoria: 'auxilios', titulo: 'Auxilio educativo',
      descripcion: 'Bono de desarrollo para ti y tus hijos',
      claves: ['auxilio educativo', 'bono de desarrollo', 'auxilio escolar', 'auxilio de estudio', 'auxilio para mis hijos', 'auxilio colegio', 'auxilio universidad'],
      respuesta: '*Auxilio educativo o bono de desarrollo*\nAplica para ti y tus hijos. Se paga 50 % en febrero y 50 % en julio; debes estar vinculado directamente en la fecha del pago.\n\n• Primaria y preescolar: $497.000 al año.\n• Secundaria: $568.000 al año.\n• Técnicos: $215.000 por semestre.\n• Tecnología: $282.000 por semestre.\n• Universidad: $298.000 por semestre.\n• Hijos con educación especial (discapacidad): $553.000 al año.\n\n*Documentos:*\n• Primaria a secundaria: certificado de estudios, calificaciones del año anterior y registro de nacimiento, una vez al año.\n• Técnico, tecnología o universidad: certificación de estudio actual o liquidación de matrícula cancelada, cada semestre. En técnicos, la institución debe estar avalada por el Ministerio de Educación.\n• Hijastros e hijos entre 18 y 25 años: declaración extrajuicio de dependencia económica no superior a 30 días.',
      fuente: 'AUX · Auxilios educativos o bonos de desarrollo', responsable: 'Bienestar y RSE · Nómina', confianza: 'media',
      validar: 'Los valores están en validación: el documento no indica el año de vigencia.',
      seguimiento: ['credito_educacion', 'ces_estudio', 'aux_contacto']
    },
    {
      id: 'aux_visual', categoria: 'auxilios', titulo: 'Auxilio visual u odonto',
      descripcion: 'Gafas, lentes, cirugía visual u odontología',
      claves: ['auxilio visual', 'auxilio odontologico', 'gafas', 'anteojos', 'lentes', 'odontologia', 'dentista', 'optica', 'cirugia visual', 'muelas'],
      respuesta: '*Auxilio visual u odontológico: $332.000*\nPara ti y tu grupo familiar (cónyuge o compañero permanente, padres e hijos). Se puede usar una sola vez por año calendario.\n\n*Visual:* copia de la fórmula médica y factura de venta cancelada de la EPS u óptica particular. Si es por ópticas de convenio del Fondo de Empleados, fórmula y factura de esas ópticas. Si es cirugía visual, historia clínica y factura cancelada.\n\n*Odontológico:* factura cancelada, descripción del procedimiento y RUT de la entidad o especialista (o entidades con convenio del Fondo de Empleados).\n\nSi es para tu familia, adjunta el documento que pruebe el parentesco: registro civil de nacimiento o de matrimonio, o declaración juramentada de convivencia no mayor a 30 días.',
      fuente: 'AUX · Auxilio visual u odontológico', responsable: 'Bienestar y RSE', confianza: 'alta', validar: null,
      seguimiento: ['credito_salud', 'aux_contacto']
    },
    {
      id: 'aux_nacimiento', categoria: 'auxilios', titulo: 'Auxilio de nacimiento',
      descripcion: 'Nacimiento, adopción o aborto',
      claves: ['auxilio de nacimiento', 'nacimiento', 'tuve un bebe', 'naci', 'adopcion', 'adopte', 'aborto', 'perdida del embarazo'],
      respuesta: '*Auxilio de nacimiento, adopción y/o aborto*\nAplica hasta 3 hijos durante tu tiempo en la compañía.\n\n• Nacimiento o adopción: $418.000.\n• Aborto: $206.000.\n\n*Entrega a Nómina:*\n• Nacimiento: registro civil.\n• Adopción: sentencia del juez de familia que decreta la adopción.\n• Aborto: acta de defunción fetal o constancia de la EPS.',
      fuente: 'AUX · Auxilio de nacimiento, adopción y/o aborto', responsable: 'Nómina', confianza: 'alta', validar: null,
      seguimiento: ['eps_beneficiarios', 'caja_beneficiarios', 'aux_contacto']
    },
    {
      id: 'aux_matrimonio', categoria: 'auxilios', titulo: 'Auxilio de matrimonio',
      descripcion: '7 días de permiso remunerado',
      claves: ['auxilio de matrimonio', 'permiso por matrimonio', 'dias por matrimonio', 'licencia de matrimonio', 'boda'],
      respuesta: '*Auxilio de matrimonio*\nSi contraes matrimonio civil o religioso en Colombia, recibes *7 días calendario de permiso remunerado* a partir del día del evento.\n\n• Comunica la fecha a tu jefe inmediato con no menos de 8 días de anticipación; él reporta la licencia a nómina.\n• Se reconoce una sola vez durante el vínculo laboral.\n• Presenta el registro civil o eclesiástico de matrimonio.',
      fuente: 'AUX · Auxilio de matrimonio', responsable: 'Jefe inmediato · Nómina', confianza: 'alta', validar: null,
      seguimiento: ['eps_beneficiarios', 'caja_beneficiarios']
    },
    {
      id: 'salud_mental', categoria: 'auxilios', titulo: 'Apoyo psicológico',
      descripcion: 'Desahogadero, Red de amor y auxilio',
      claves: ['salud mental', 'psicologo', 'psicologa', 'apoyo psicologico', 'desahogadero', 'red de amor', 'terapia', 'ansiedad', 'estres'],
      respuesta: '*Desahogadero:* espacio gratuito de 45 minutos en el que un especialista te escucha de manera presencial, una vez al mes. Escribe a Bienestar (+57 3104057760) con tu nombre, cédula, área, sede y teléfono.\n\n*Red de amor:* asesoría psicológica en la línea 604 3607080, opción 3. Se extiende a tu grupo familiar (padres, cónyuge o compañero, hijos). Hasta 5 sesiones.\n\n*Auxilio de salud mental: $332.000*, una vez por año calendario, para tus familiares (padres, cónyuge o compañero e hijos). Requisitos: factura del servicio, tarjeta profesional o RUT del especialista y documento de parentesco.',
      fuente: 'AUX · Programas de salud mental y auxilio de salud mental', responsable: 'Bienestar y RSE', confianza: 'media',
      validar: 'Está en validación si el auxilio de salud mental también cubre al colaborador.',
      seguimiento: ['aux_contacto']
    },
    {
      id: 'aux_contacto', categoria: 'auxilios', titulo: 'Preguntar por auxilios',
      descripcion: 'Con quién resolver dudas de auxilios',
      claves: ['a quien pregunto por auxilios', 'informacion de auxilios', 'beneficios', 'auxilios', 'que auxilios hay'],
      respuesta: {
        comun_antes: 'Puedes pedir información a *Stefanny Pulgarín*, Analista de Bienestar y RSE, al 3104057760.\n\nO, según tu grupo de personal, al equipo de nómina:',
        administrativa: 'Shirley Silgado · Shirley.silgado@prebel.com.co',
        operativa: 'Yasmín Yepes · Yasmin.yepes@prebel.com.co',
        impulso: 'Lucía Mejía · lucia.mejias@prebel.com.co',
        practicante: 'Lucía Mejía · lucia.mejias@prebel.com.co'
      },
      fuente: 'AUX · ¿A quién puedo solicitar información sobre los auxilios?', responsable: 'Bienestar y RSE · Nómina', confianza: 'alta', validar: null
    },

    /* ===================== LIDERAZGO ===================== */
    {
      id: 'permisos', categoria: 'liderazgo', titulo: 'Pedir un permiso',
      descripcion: 'Quién autoriza un permiso',
      claves: ['permiso', 'necesito un permiso', 'dia libre', 'licencia remunerada', 'licencia no remunerada', 'permiso remunerado', 'permiso no remunerado', 'faltar al trabajo'],
      respuesta: 'Tu *jefe directo* puede otorgarte hasta *1 día* de permiso remunerado o no remunerado.\n\nSi necesitas más días, se requiere la autorización de la *Business Partner*.',
      fuente: 'GLO · Ausentismo · Licencia remunerada y no remunerada', responsable: 'Jefe directo · Business Partner', confianza: 'alta', validar: null,
      seguimiento: ['mi_bp']
    },
    {
      id: 'mi_bp', categoria: 'liderazgo', titulo: 'Mi Business Partner',
      descripcion: 'Quién te acompaña según tu sede',
      claves: ['business partner', 'mi bp', 'quien es mi bp', 'bp', 'gestion humana de mi sede'],
      respuesta: 'La Business Partner es la aliada de Gestión Humana que acompaña a los líderes y equipos de cada sede:\n\n• *Nathalia León:* Sede Productora y Sede Rionegro.\n• *Laura Jaramillo:* Sede Comercial y personal que trabaja fuera de sede.',
      fuente: 'GLO · Business Partner de Gestión Humana', responsable: 'Gestión Humana', confianza: 'alta',
      validar: null
    },
    {
      id: 'accidente', categoria: 'liderazgo', titulo: 'Accidente de trabajo',
      descripcion: 'Qué hacer y a quién reportarlo',
      claves: ['accidente', 'accidente de trabajo', 'me accidente', 'me lesione', 'me cai', 'me golpee', 'incidente', 'me corte', 'emergencia'],
      respuesta: 'Si es una *emergencia en las sedes Productora, Comercial o Rionegro*, contacta a un *brigadista*: te apoyará con la atención de emergencias (EMI).\n\nReporta oportunamente el presunto accidente de trabajo a la *Business Partner* o al *personal de SST* y participa en la investigación.\n\nLos *incidentes* (eventos sin lesión que pudieron causarla) también se reportan a la Business Partner o a SST.',
      apertura: 'Lamento lo que pasó. Esto es lo que debes hacer:',
      fuente: 'GLO · Accidente e incidente de trabajo · AUX · EMI', responsable: 'Business Partner · SST', confianza: 'media',
      validar: 'El canal y el plazo de reporte están en validación con SST.',
      escalar: true, seguimiento: ['mi_bp']
    },

    /* ===================== MOMENTOS DE VIDA ===================== */
    {
      id: 'momento_hijo', categoria: 'momentos', titulo: 'Tuve un hijo',
      descripcion: 'Auxilio, EPS y caja de compensación',
      claves: ['tuve un hijo', 'tuve una hija', 'nacio mi hijo', 'nacio mi hija', 'voy a ser papa', 'voy a ser mama', 'naci mi bebe', 'mi bebe nacio'],
      respuesta: '¡Felicitaciones! Esto es lo que puedes gestionar:\n\n1. *Auxilio de nacimiento:* $418.000. Entrega a Nómina el registro civil.\n2. *Incluir a tu bebé en la EPS* como beneficiario.\n3. *Incluir a tu bebé en la caja de compensación.*\n\nElige uno para ver el paso a paso.',
      fuente: 'AUX · Auxilio de nacimiento · NOM · 3 y 4', responsable: 'Nómina', confianza: 'alta', validar: null,
      seguimiento: ['aux_nacimiento', 'eps_beneficiarios', 'caja_beneficiarios']
    },
    {
      id: 'momento_matrimonio', categoria: 'momentos', titulo: 'Me voy a casar',
      descripcion: 'Permiso, EPS y caja para tu cónyuge',
      claves: ['me voy a casar', 'me caso', 'voy a casarme', 'mi matrimonio', 'matrimonio', 'casarme'],
      respuesta: '¡Felicitaciones! Esto es lo que puedes gestionar:\n\n1. *Permiso de matrimonio:* 7 días calendario remunerados. Avisa a tu jefe con 8 días de anticipación.\n2. *Incluir a tu cónyuge en la EPS.*\n3. *Incluir a tu cónyuge en la caja de compensación.*\n\nElige uno para ver el detalle.',
      fuente: 'AUX · Auxilio de matrimonio · NOM · 3 y 4', responsable: 'Jefe inmediato · Nómina', confianza: 'alta', validar: null,
      seguimiento: ['aux_matrimonio', 'eps_beneficiarios', 'caja_beneficiarios']
    },
    {
      id: 'momento_casa', categoria: 'momentos', titulo: 'Voy a comprar casa',
      descripcion: 'Crédito de vivienda y cesantías',
      claves: ['voy a comprar casa', 'comprar casa', 'comprar apartamento', 'quiero comprar vivienda', 'mi primera vivienda'],
      respuesta: 'Para comprar vivienda tienes dos apoyos que se pueden revisar juntos:\n\n1. *Crédito de vivienda de Prebel:* hasta 50 SMLMV, a 15 años, 6 % efectivo anual, con hipoteca a favor de Prebel.\n2. *Retiro de cesantías por compra de vivienda*, con promesa de compraventa y certificado del inmueble.\n\nElige uno para ver los requisitos. Para estudiar tu caso, habla con Stefanny Pulgarín (3104057760).',
      fuente: 'CRE · Adquisición de vivienda · NOM · 2. Cesantías', responsable: 'Bienestar y RSE · Nómina', confianza: 'alta', validar: null,
      seguimiento: ['viv_compra', 'ces_compra', 'credito_contacto']
    },

    /* ===================== FASE 2 =====================
     * Temas documentados que aún no se habilitan en el MVP (ver matriz de
     * priorización). El motor los reconoce, lo dice con honestidad y deriva. */
    { id: 'f2_alimentacion', categoria: 'auxilios', titulo: 'Alimentación', descripcion: 'Auxilio de alimentación', oculto: true, fase: 2,
      claves: ['alimentacion', 'auxilio de alimentacion', 'almuerzo', 'casino', 'restaurante', 'comida'], fuente: 'AUX · Auxilio de alimentación', responsable: 'Bienestar y RSE', confianza: 'media' },
    { id: 'f2_seguro', categoria: 'auxilios', titulo: 'Seguro de vida', descripcion: 'Seguro de vida o invalidez', oculto: true, fase: 2,
      claves: ['seguro de vida', 'seguro', 'invalidez', 'poliza de vida'], fuente: 'AUX · Seguro de vida o invalidez', responsable: 'Bienestar y RSE', confianza: 'alta' },
    { id: 'f2_pension', categoria: 'auxilios', titulo: 'Auxilio por pensión', descripcion: 'Auxilio al pensionarse', oculto: true, fase: 2,
      claves: ['me voy a pensionar', 'pensionarme', 'auxilio por pension', 'jubilacion', 'pensionado'], fuente: 'AUX · Auxilio por pensión de vejez o invalidez', responsable: 'Nómina', confianza: 'alta' },
    { id: 'f2_luto', categoria: 'liderazgo', titulo: 'Fallecimiento', descripcion: 'Licencia de luto y auxilio', oculto: true, fase: 2, apertura: 'Lamento mucho tu pérdida.',
      claves: ['fallecio', 'murio', 'fallecimiento', 'licencia de luto', 'luto', 'muerte de un familiar'], fuente: 'GLO · Licencia de luto · AUX · Auxilio por muerte de familiares', responsable: 'Business Partner · Nómina', confianza: 'media' },
    { id: 'f2_licencias', categoria: 'liderazgo', titulo: 'Maternidad y paternidad', descripcion: 'Licencias de maternidad y paternidad', oculto: true, fase: 2,
      claves: ['licencia de maternidad', 'licencia de paternidad', 'maternidad', 'paternidad', 'embarazada', 'embarazo'], fuente: 'GLO · Licencias de maternidad y paternidad', responsable: 'Business Partner', confianza: 'media' },
    { id: 'f2_aux_incapacidad', categoria: 'auxilios', titulo: 'Auxilio de incapacidad', descripcion: 'Auxilio durante la incapacidad', oculto: true, fase: 2,
      claves: ['auxilio de incapacidad', 'me pagan la incapacidad', 'pago de incapacidad', 'cuanto me pagan incapacitado'], fuente: 'AUX · Auxilio de incapacidad', responsable: 'Nómina', confianza: 'baja' },
    { id: 'f2_brigadistas', categoria: 'auxilios', titulo: 'Auxilio brigadistas', descripcion: 'Brigadistas y emisores de seguridad', oculto: true, fase: 2,
      claves: ['brigadista', 'brigadistas', 'emisor de seguridad', 'emisores de seguridad', 'brigada'], fuente: 'AUX · Auxilio para brigadistas o emisores de seguridad', responsable: 'Bienestar y RSE', confianza: 'alta' }
  ];

  var mensajes = {
    bienvenida: '¡Hola! 👋 Soy *SonIA*, tu asistente de Gestión Humana en Prebel.\n\nEstoy aquí para ayudarte con tus trámites, créditos, auxilios y permisos, de forma rápida y sencilla. Puedes escribirme como le escribirías a un compañero, o elegir un tema del menú.\n\nPara darte la información que te corresponde, cuéntame: *¿a qué grupo de personal perteneces?*',
    aviso: '_Un detalle importante: soy un asistente con inteligencia artificial y puedo equivocarme. Si tienes alguna duda, confirma la información con Stefanny Pulgarín, Analista de Bienestar y RSE, o con Michell Román, Asistente de Gestión Humana._',
    sinInformacion: 'Lo siento, esa información no está disponible en este momento, ya que mi conocimiento se limita únicamente a los documentos cargados.',
    sinInformacionAyuda: 'Para que no te quedes con la duda, puedes escribirle a Michell Román, Asistente de Gestión Humana (michell.roman@prebel.com.co · 3147710112), o a Stefanny Pulgarín, Analista de Bienestar y RSE (3104057760). Con gusto te orientan.',
    practicanteSinDato: 'Por ahora no tengo este trámite documentado para practicantes. Para que no te quedes con la duda, consúltalo con Michell Román, Asistente de Gestión Humana (michell.roman@prebel.com.co · 3147710112).',
    menu: '¿En qué te puedo ayudar hoy? Elige un tema o escríbeme tu pregunta con tus propias palabras.',
    ambigua: 'Quiero darte la respuesta correcta. ¿Te refieres a alguno de estos temas?',
    categoria: 'Estos son los temas que te puedo explicar. ¿Cuál necesitas?',
    relacionados: 'Esto también te puede interesar:',
    pedirGrupo: '¿A qué grupo de personal perteneces?',
    pedirGrupoAntes: 'Con gusto te ayudo. Antes, cuéntame a qué grupo de personal perteneces, así te doy la información que te corresponde:',
    pedirGrupoPrimero: 'Para darte la información que te corresponde, primero cuéntame a qué grupo de personal perteneces:',
    cambiarGrupo: 'Claro, ¿a qué grupo de personal perteneces?',
    aperturas: ['¡Claro! Esto es lo que necesitas saber:', 'Entiendo tu duda, aquí tienes la información:', 'Con gusto te cuento:', '¡Claro que sí! Te explico:'],
    feedbackPregunta: '¿Esta información te fue útil?',
    feedbackSi: '¡Qué bueno! Me alegra haberte ayudado. ¿Hay algo más en lo que te pueda ayudar?',
    feedbackNo: 'Lamento que no te haya servido. Una persona del equipo te puede ayudar mejor con este tema:',
    algoMas: '¿Te puedo ayudar con algo más?',
    gracias: '¡Con mucho gusto! Para eso estoy. ¿Te puedo ayudar con algo más?',
    pedirCalificacion: 'Antes de despedirnos, ¿me ayudas con algo? 🙏 Califica de *1 a 5* qué tan satisfecho o satisfecha quedaste con mi ayuda, donde 1 es muy insatisfecho y 5 es muy satisfecho.',
    calificacionGracias: '¡Muchas gracias por tu calificación! Tu opinión nos ayuda a mejorar. Que tengas un excelente día 😊\n\nSi necesitas algo más, escríbeme cuando quieras.',
    calificacionBaja: 'Gracias por contarnos. Lamento no haberte ayudado como esperabas; tu calificación llegará al equipo de Gestión Humana para mejorar.\n\nSi lo prefieres, también puedes hablar directamente con una persona:',
    escalar: 'Este caso es importante y merece la atención de una persona. Aquí tienes el contacto para que lo resuelvas pronto:',
    fase2: 'Este tema todavía no lo tengo disponible en esta primera versión, pero no te quedes con la duda. Te puede ayudar directamente:',
    accesibleOn: 'Listo, activé el *modo accesible*. A partir de ahora te muestro las opciones numeradas: solo tienes que responder con el número. Las infografías también te llegarán descritas en texto.{voz}\n\nSi quieres volver al modo normal, escribe "modo normal".',
    accesibleVoz: ' Y si te queda más fácil, envíame notas de voz: te responderé también con audio.',
    accesibleOff: 'Listo, volví al modo normal. Si lo necesitas de nuevo, escribe "modo accesible".',
    infografiasMenu: 'Te tengo estas infografías con la información más consultada, resumida en una imagen. ¿Cuál quieres ver?',
    perfilGuardado: '¡Gracias! Ya sé que perteneces al grupo de personal *{nomina}*. Si en algún momento necesitas cambiarlo, escribe "cambiar grupo".'
  };


  var directorio = {
    titulo: 'Estas personas del equipo de Gestión Humana te pueden ayudar',
    comun: '*Para créditos y auxilios:* Stefanny Pulgarín Correa, Analista de Bienestar y RSE · 3104057760 · stefanny.pulgarin@prebel.com.co',
    administrativa: '*Si eres del personal administrativo:* Michell Román · michell.roman@prebel.com.co · 3147710112, y Shirley Silgado · Shirley.silgado@prebel.com.co',
    operativa: '*Si eres del personal operativo:* Angela Quintero · Angela.quintero@prebel.com.co · 3234830720, y Yasmín Yepes · Yasmin.yepes@prebel.com.co',
    impulso: '*Si eres de impulso y mercadeo:* Lucía Mejía · lucia.mejias@prebel.com.co · WhatsApp 3104589490. Vacaciones: Linda Salamanca · 3102150234',
    practicante: '*Si eres practicante (auxilios):* Lucía Mejía · lucia.mejias@prebel.com.co',
    bp: '*Tu Business Partner:* Nathalia León (Sede Productora y Rionegro) · Laura Jaramillo (Sede Comercial y fuera de sede)'
  };

  var KB = {
    version: 'MVP-0.1',
    fecha: '2026-11-21',
    fuentes: {
      CRE: 'Creditos_Prebel_20260310.md',
      NOM: 'Vinculación_y_nomina_20260310.md',
      AUX: 'Auxilios_y_beneficios_Prebel_20260310.md',
      GLO: 'Glosario_Business_Partner_20260922.md',
      INS: 'Instrucciones_Tono_Ejemplos_Restricciones.md'
    },
    contactos: contactos,
    nominas: nominas,
    categorias: categorias,
    temas: temas,
    mensajes: mensajes,
    directorio: directorio,
    infografias: (typeof module !== 'undefined' && module.exports) ? require('./infografias.js') : (root.SONIA_INFOGRAFIAS || [])
  };

  if (typeof module !== 'undefined' && module.exports) { module.exports = KB; }
  else { root.SONIA_KB = KB; }
})(typeof self !== 'undefined' ? self : this);
