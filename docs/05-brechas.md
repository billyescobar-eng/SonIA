# Brechas por resolver con Gestión Humana

Estado al 21-nov-2026: todas abiertas. Al cerrar una, actualiza esta tabla, el tema en `kb/conocimiento.js` (campo `validar`) y corre `npm test`.

## 8. Matriz de brechas

Se identificaron 20 brechas; 12 son críticas porque afectan respuestas del MVP o la operación del canal y deben cerrarse antes del lanzamiento.

| ID | Tipo | Hallazgo | Evidencia | Por qué importa | Pregunta para el área responsable | Prioridad |
| --- | --- | --- | --- | --- | --- | --- |
| B-01 | Contradicción | Plazo para entregar incapacidades: 5 días hábiles vs. 3 días hábiles | NOM §8; AUX auxilio de incapacidad | Un plazo erróneo puede hacer perder el pago | Nómina: ¿cuál es el plazo oficial y aplica a todo? | **Crítica** |
| B-02 | Contradicción | Quién expide la incapacidad: ARL, EPS o IPS por transcripción vs. solo EPS o ARL | NOM §8; GLO ausentismo | Rechazo de incapacidades válidas | Nómina: ¿se aceptan incapacidades de IPS transcritas? | **Crítica** |
| B-03 | Contradicción | Canal de incapacidades de impulso y mercadeo y siglas PA, PO, PI, PP sin definir | NOM §8; AUX | El chatbot no sabe qué canal dar | Nómina: ¿qué significa cada sigla y cuál es el canal por público? | **Crítica** |
| B-04 | Contradicción | Antigüedad para créditos: 6 meses general vs. secciones que no la piden y calamidad habitacional sin antigüedad | CRE | Rechazos o expectativas falsas | Bienestar: ¿la antigüedad aplica a educación, salud y mascotas? | **Crítica** |
| B-05 | Vacío | Valor vigente del SMLMV; INS prohíbe darlo | CRE; AUX; INS ejemplo 2 | Nadie puede saber su monto en pesos | GH: ¿se publica el SMLMV del año como dato oficial del chatbot? | **Crítica** |
| B-06 | Vacío | Año de vigencia de los valores de auxilios y del pacto colectivo | AUX; GLO | Montos desactualizados cada enero | Bienestar: ¿vigencia de los valores y fecha de actualización? | **Crítica** |
| B-07 | Vacío | A quién aplican los beneficios del pacto colectivo (¿todos los empleados?) | GLO pacto colectivo; AUX | Riesgo de ofrecer beneficios a quien no le aplican | GH/Jurídica: ¿quiénes son beneficiarios de auxilios y créditos? | **Crítica** |
| B-08 | Inconsistencia | Contactos de nómina distintos según el trámite (Angela/Michell vs. Shirley/Yasmín/Lucía; Linda Salamanca) | NOM; AUX | Derivaciones al responsable equivocado | GH: tabla única de responsables por trámite y nómina | **Crítica** |
| B-09 | Vacío | Datos de contacto de Shirley Silgado, Yasmín Yepes, Lucía Mejía (tel.), BP y mesa de servicios | AUX; GLO; NOM | Derivaciones sin forma de contacto | GH: correo y teléfono de cada responsable | **Crítica** |
| B-10 | Alcance | INS limita el corpus a 3 archivos; GLO queda fuera | INS; GLO | Permisos y licencias sin respuesta | Proyecto: ¿se incorpora GLO y para qué perfiles? | **Crítica** |
| B-11 | Riesgo | Trámites que piden datos personales (cédula, RH, fecha de nacimiento) frente a una ficha que califica la información como "no sensible" | NOM §5; RET §05 | Tratamiento de datos personales en WhatsApp | Jurídica/TI: política de datos y autorización en el canal | **Crítica** |
| B-12 | Canal | INS pide tablas y menciona ChatGPT; RET exige WhatsApp y servidor local | INS; RET | Respuestas ilegibles y aviso incorrecto | TI (Alexander Londoño): motor, formato y requisitos de Meta | **Crítica** |
| B-13 | Ambigüedad | Auxilio de incapacidad: "hasta por dos eventos en el año el día 180" | AUX | Respuesta incomprensible | Nómina: reescribir la regla en lenguaje claro | Alta |
| B-14 | Ambigüedad | Rangos de alimentación que se solapan (2 a 5, 5 a 7…) y auxilio por muerte "menos de 3 / más de 3 SMLV" sin el caso de 3 exactos | AUX | Cobro o pago incierto en los límites | Bienestar: ¿límites inclusivos o exclusivos? | Alta |
| B-15 | Vacío | Cómo se obtiene el formulario de crédito y cómo se registra la mascota | CRE | Paso bloqueante sin instrucción | Bienestar: enlace o procedimiento | Alta |
| B-16 | Vacío | Practicantes: solo aparecen como contacto de auxilios | AUX | No se sabe qué les aplica | GH: ¿qué trámites y beneficios aplican a practicantes? | Alta |
| B-17 | Vacío | Accidente de trabajo: sin canal ni plazo de reporte | GLO | Reporte tardío | SST: canal, plazo y responsable | Alta |
| B-18 | Ambigüedad | ¿El auxilio de salud mental cubre al colaborador o solo a familiares? | AUX | Negación indebida | Bienestar: confirmar cobertura | Media |
| B-19 | Calidad | Sección 10 ausente en NOM; tablas partidas; encabezado de "escritura" mal ubicado en CRE; enlaces con parámetros de rastreo | NOM; CRE | Errores de recuperación de información | GH: ¿había una sección 10? Depurar archivos | Media |
| B-20 | Inconsistencia | Nombres: "Lucía Mejía" vs. correo "lucia.mejias"; "impulso y mercado" vs. "mercadeo"; S.A. BIC vs. S.A.S. BIC; cifras legales de licencias | AUX; NOM; RET; GLO | Correos que rebotan; confusión | GH: confirmar nombres, correos y vigencia legal | Media |

### Próximo paso sugerido

- [ ] Sesión de validación con Nómina (B-01 a B-03, B-08, B-09, B-13)
- [ ] Sesión con Bienestar y RSE (B-04 a B-06, B-14, B-15, B-18)
- [ ] Sesión con Jurídica y TI (B-07, B-11, B-12)
- [ ] Decisión del equipo del proyecto sobre el Glosario y el perfil de líder (B-10)
