# Documentos fuente

Toda respuesta de SonIA debe poder rastrearse a uno de estos archivos. Son la **única** fuente de verdad del contenido.

| Sigla | Archivo | Estado en esta carpeta |
| --- | --- | --- |
| CRE | `Creditos_Prebel_20260310.md` | Incluido |
| NOM | `Vinculación_y_nomina_20260310.md` | Incluido |
| AUX | `Auxilios_y_beneficios_Prebel_20260310.md` | Incluido |
| GLO | `Glosario_Business_Partner_20260922.md` | Incluido |
| INS | `Instrucciones_Tono_Ejemplos_Restricciones.md` | Incluido |
| RET | `5.pdf` (ficha del reto empresarial) | Incluido |

Los seis documentos están incluidos (copiados sin cambios el 24-nov-2026). `npm run verificar-fuentes` avisa si falta alguno y `npm run verificar-cifras` comprueba que cada valor en pesos, teléfono y monto en SMLMV de `kb/` aparezca en estos documentos.

## Reglas

- No editar estos archivos para "corregir" el chatbot. Si un documento cambia, Gestión Humana entrega la versión nueva (con fecha en el nombre) y se actualiza `kb/`.
- Contienen nombres, teléfonos y correos de personas de Gestión Humana: el repositorio debe ser **privado**.
- Si dos documentos se contradicen, no elegir uno: registrar la brecha en `docs/05-brechas.md` y marcar el tema con `validar`.
