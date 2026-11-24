# Conexión con WhatsApp

Estado: el servidor está programado y probado en **modo simulado**. Falta la app de Meta, el número y una URL pública con HTTPS.

## Piezas

| Archivo | Qué hace |
| --- | --- |
| `canales/whatsapp/servidor.js` | Webhook HTTP (Node 18+): verificación de Meta, firma `X-Hub-Signature-256`, sesiones en memoria por 24 h con el número cifrado, métricas en `/salud`. |
| `canales/whatsapp/adaptador.js` | Traduce entre mensajes de WhatsApp (texto, lista, botones, imagen, audio) y el motor. |
| `canales/whatsapp/voz.js` | Transcripción, síntesis de voz y conversión de infografías a PNG. |

## Pasos para producción

1. Crear la app en Meta for Developers con el producto WhatsApp y asociar el número de WhatsApp Business de Prebel.
2. Copiar `.env.ejemplo` como `.env` y completar `WA_TOKEN`, `WA_PHONE_ID`, `WA_VERIFY_TOKEN`, `WA_APP_SECRET`. Poner `MODO_SIMULADO=0`.
3. `npm install` (instala `@resvg/resvg-js` para enviar infografías como imagen).
4. Exponer el servidor con HTTPS y una URL pública (proxy inverso o salida segura desde el servidor local).
5. En Meta, registrar `https://<dominio>/webhook` con el mismo `WA_VERIFY_TOKEN` y suscribirse a `messages`.
6. Iniciar: `node --env-file=.env canales/whatsapp/servidor.js`.

Protecciones del servidor fuera del modo simulado:

- No arranca si falta `WA_TOKEN`, `WA_PHONE_ID`, `WA_VERIFY_TOKEN` o `WA_APP_SECRET`: dice cuál falta en lugar de pasar a simulado en silencio.
- Rechaza (401) todo POST a `/webhook` sin firma `X-Hub-Signature-256` válida.
- La ruta `/simular` solo existe en modo simulado; en producción responde 404.

Antes del piloto, confirmar en la documentación de Meta la versión vigente de la Graph API y ajustar `GRAPH_VERSION` (la plantilla trae `v21.0`).

Los requisitos de Meta (verificación del negocio, plantillas, ventana de 24 horas, versión de la Graph API) cambian: confirmarlos con la documentación vigente antes del piloto.

## Probar sin Meta

```bash
npm run simulado
curl -X POST http://localhost:3000/simular -H "Content-Type: application/json" -d '{"de":"prueba","texto":"hola"}'
curl -X POST http://localhost:3000/simular -H "Content-Type: application/json" -d '{"de":"prueba","opcion":"nom:operativa"}'
curl http://localhost:3000/salud
```

Vista previa de una infografía: `http://localhost:3000/infografia/inf_creditos.svg`.

## Pendiente para producción

- Sesiones y métricas en Redis o base de datos (hoy en memoria).
- Registro de conversaciones anonimizado para medir frecuencia real de consultas.
- Política de tratamiento de datos del canal (brecha B-11).
