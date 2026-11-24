/*
 * SonIA · Datos de las infografías
 * ------------------------------------------------------------
 * Cada cifra y texto sale de los documentos fuente; no se agregan datos.
 * tipo: 'tarjetas' (cifras destacadas), 'tabla' (comparación) o 'pasos' (procedimiento).
 * tema: tema de la base de conocimiento desde el que se ofrece la infografía.
 */
(function (root) {
  'use strict';
  var INFOGRAFIAS = [
    {
      id: 'inf_auxilios_educativos', tema: 'aux_educativo',
      titulo: 'Auxilio educativo', subtitulo: 'Bono de desarrollo para ti y tus hijos', tipo: 'tarjetas',
      items: [
        { valor: '$497.000', etiqueta: 'Primaria y preescolar', detalle: 'al año' },
        { valor: '$568.000', etiqueta: 'Secundaria', detalle: 'al año' },
        { valor: '$215.000', etiqueta: 'Técnicos', detalle: 'por semestre' },
        { valor: '$282.000', etiqueta: 'Tecnología', detalle: 'por semestre' },
        { valor: '$298.000', etiqueta: 'Universidad', detalle: 'por semestre' },
        { valor: '$553.000', etiqueta: 'Educación especial', detalle: 'al año, hijos con discapacidad' }
      ],
      destacado: 'Se paga 50 % en febrero y 50 % en julio. Debes tener vinculación directa en la fecha del pago.',
      fuente: 'Auxilios_y_beneficios_Prebel_20260310.md',
      nota: 'Valores en validación: el documento no indica el año de vigencia.'
    },
    {
      id: 'inf_salud_familia', tema: 'aux_visual',
      titulo: 'Beneficios de salud y familia', subtitulo: 'Para ti y tu grupo familiar', tipo: 'tarjetas',
      items: [
        { valor: '$332.000', etiqueta: 'Visual u odontológico', detalle: '1 vez al año, tú y tu familia' },
        { valor: '$332.000', etiqueta: 'Auxilio de salud mental', detalle: '1 vez al año, para tus familiares' },
        { valor: '45 min', etiqueta: 'Desahogadero', detalle: 'gratis, presencial, 1 vez al mes' },
        { valor: 'Hasta 5', etiqueta: 'Sesiones Red de amor', detalle: 'línea 604 3607080, opción 3' },
        { valor: '$418.000', etiqueta: 'Nacimiento o adopción', detalle: 'hasta 3 hijos' },
        { valor: '7 días', etiqueta: 'Permiso por matrimonio', detalle: 'calendario y remunerados' }
      ],
      destacado: 'Bienestar y RSE: Stefanny Pulgarín, 3104057760.',
      fuente: 'Auxilios_y_beneficios_Prebel_20260310.md',
      nota: 'Está en validación si el auxilio de salud mental también cubre al colaborador.'
    },
    {
      id: 'inf_creditos', tema: 'credito_contacto',
      titulo: 'Créditos para colaboradores', subtitulo: 'Educación, salud, mascotas y vivienda', tipo: 'tabla',
      columnas: ['Línea', 'Monto máximo', 'Interés', 'Plazo', 'Aprobación'],
      anchos: [300, 180, 130, 150, 240],
      filas: [
        ['Educación o computador', '2 SMLMV', '0 %', '12 meses', 'Hasta 2 semanas hábiles'],
        ['Casos especiales de salud', '2 SMLMV', '0 %', '12 meses', 'Hasta 2 semanas hábiles'],
        ['Calamidad de mascotas', '2 SMLMV', '0 %', '12 meses', 'Hasta 1 semana hábil'],
        ['Compra de vivienda', '50 SMLMV', '6 % EA', '15 años', 'Según el caso']
      ],
      destacado: 'Solicítalos con Stefanny Pulgarín, Analista de Bienestar y RSE, 3104057760.',
      fuente: 'Creditos_Prebel_20260310.md',
      nota: 'Montos en SMLMV. La antigüedad exigida por cada línea está en validación.'
    },
    {
      id: 'inf_vivienda', tema: 'credito_vivienda',
      titulo: 'Crédito de vivienda', subtitulo: 'Cinco destinaciones', tipo: 'tabla',
      columnas: ['Destinación', 'Monto máximo', 'Interés', 'Plazo'],
      anchos: [400, 220, 200, 180],
      filas: [
        ['Compra de vivienda o lote', '50 SMLMV', '6 % EA', '15 años'],
        ['Reforma de vivienda', '5 SMLMV', '6 % EA', '3 años'],
        ['Calamidad habitacional', '5 SMLMV', '0 %', '3 años'],
        ['Legalización del inmueble', '7 SMLMV', '6 % EA', '3 años'],
        ['Impuesto predial', '5 SMLMV', '6 % EA', '3 años']
      ],
      destacado: 'Ingresos hasta 6 SMLMV y más de 6 meses de antigüedad, salvo calamidad habitacional. Lo estudia el Comité de Crédito.',
      fuente: 'Creditos_Prebel_20260310.md', nota: null
    },
    {
      id: 'inf_cesantias', tema: 'cesantias',
      titulo: 'Retiro de cesantías', subtitulo: 'Dos caminos según el motivo', tipo: 'pasos',
      pasos: [
        { titulo: 'Motivos que tramita Prebel', texto: 'Compra de vivienda, reforma, impuesto predial, crédito hipotecario y gastos notariales (solo escrituras).' },
        { titulo: 'Prepara los documentos', texto: 'Carta a Gestión Humana con el motivo y qué cesantías retiras, firmada y con teléfono, más los soportes del motivo.' },
        { titulo: 'Envíalos', texto: 'Escaneados a lucia.mejias@prebel.com.co y en físico a nómina. Dudas: WhatsApp 3104589490.' },
        { titulo: 'Para estudio, ve a tu fondo', texto: 'El fondo gira directamente a la institución educativa. En este caso Prebel no es intermediario.' }
      ],
      fuente: 'Vinculación_y_nomina_20260310.md', nota: null
    },
    {
      id: 'inf_contactos', tema: null,
      titulo: '¿A quién acudo?', subtitulo: 'Contactos de Gestión Humana', tipo: 'tabla',
      columnas: ['Tema', 'Contacto'],
      anchos: [440, 560],
      filas: [
        ['Créditos y auxilios', 'Stefanny Pulgarín, 3104057760'],
        ['Nómina administrativa', 'Michell Román, 3147710112, y Shirley Silgado'],
        ['Nómina operativa', 'Angela Quintero, 3234830720, y Yasmín Yepes'],
        ['Nómina impulso y mercadeo', 'Lucía Mejía, WhatsApp 3104589490'],
        ['Vacaciones impulso y mercadeo', 'Linda Salamanca, 3102150234'],
        ['Business Partner Sede Productora y Rionegro', 'Nathalia León'],
        ['Business Partner Sede Comercial y fuera de sede', 'Laura Jaramillo']
      ],
      fuente: 'Vinculación_y_nomina · Auxilios_y_beneficios · Glosario_Business_Partner', nota: null
    }
  ];
  if (typeof module !== 'undefined' && module.exports) { module.exports = INFOGRAFIAS; }
  else { root.SONIA_INFOGRAFIAS = INFOGRAFIAS; }
})(typeof self !== 'undefined' ? self : this);
