# SonIA · Chatbot de Gestión Humana de Prebel

SonIA es el asistente de Gestión Humana de Prebel S.A. BIC para WhatsApp. Responde con un tono cercano las preguntas frecuentes de los colaboradores sobre trámites, afiliaciones, créditos, auxilios y permisos, **solo con los documentos oficiales**, y dice a quién acudir cuando algo no está documentado.

Estado: prototipo **MVP-0.1**, con 58 pruebas automáticas aprobadas y la conexión a WhatsApp programada en modo simulado.

## Qué hace

- Pregunta el **grupo de personal** (administrativo, operativo, impulso y mercadeo, practicante) y adapta canal y responsable.
- Entiende preguntas escritas con las propias palabras y navega por menú. Si una palabra lleva a dos temas, pregunta en lugar de adivinar.
- Cita la fuente de cada respuesta y avisa cuando un dato está en validación.
- Escala a una persona los casos delicados y deriva con honestidad los temas de fase 2.
- Genera **6 infografías** con los colores de Prebel, cada una con su descripción en texto.
- **Accesible:** modo con opciones numeradas, respuesta por número o por voz y notas de voz procesadas en el servidor local.
- Cierra pidiendo una **calificación de 1 a 5** y mide la satisfacción.

## Empezar

Requisito: Node.js 18 o superior.

```bash
npm test                   # 58 pruebas
npm run demo               # genera demo/index.html (se abre en Chrome o Edge)
npm run simulado           # servidor local sin conexión a Meta, en http://localhost:3000
npm run verificar-fuentes  # revisa que estén los documentos fuente
npm run verificar-cifras   # comprueba que las cifras de kb/ estén en las fuentes
```

Opcional: `npm install` para enviar las infografías como imagen PNG por WhatsApp.

## Trabajar con Claude Code

1. Abre la carpeta del repositorio en Claude Code. Claude lee `CLAUDE.md` con las reglas del proyecto: no inventar, citar la fuente, respetar los límites de WhatsApp y correr las pruebas.
2. Usa los comandos del proyecto:

| Comando | Para qué |
| --- | --- |
| `/probar` | Corre las pruebas y explica los fallos en lenguaje sencillo |
| `/actualizar-tema <tema> <cambio>` | Actualiza un dato contra la fuente, en todos los lugares donde aparece |
| `/nuevo-tema <pregunta>` | Crea un tema nuevo solo si hay respaldo documental |
| `/cerrar-brecha <B-xx> <validación>` | Aplica la respuesta de Gestión Humana y cierra la brecha |
| `/nueva-infografia <tema>` | Crea una infografía con la identidad de Prebel |
| `/revisar-respuesta <grupo> <pregunta>` | Simula una consulta y la audita contra las fuentes |

## Subir a GitHub

Crea un repositorio **privado** (los documentos tienen nombres y teléfonos de personas). Desde la carpeta:

```bash
git init -b main
git add .
git commit -m "SonIA MVP-0.1: motor, base de conocimiento, WhatsApp, infografías, accesibilidad y documentación"
git remote add origin https://github.com/<organizacion>/sonia-chatbot-prebel.git
git push -u origin main
```

Con GitHub CLI: `gh repo create <organizacion>/sonia-chatbot-prebel --private --source . --push`.

Cada `push` y cada pull request corre las pruebas en GitHub Actions (`.github/workflows/pruebas.yml`). La plantilla de pull request pide la fuente de cada cambio de contenido.

## Estructura

```
CLAUDE.md                 Reglas y contexto para Claude Code
kb/                       Contenido: temas, mensajes, contactos e infografías
core/                     Motor conversacional e infografías (sin dependencias)
canales/whatsapp/         Adaptador Cloud API, servidor webhook y voz local
pruebas/                  Pruebas automáticas
herramientas/             Compilación de la demo y verificación de fuentes
demo/                     Demo para comité
docs/                     Diagnóstico, banco de preguntas, arquitectura, brechas, tono, identidad, accesibilidad, WhatsApp, decisiones
fuentes/                  Documentos oficiales (única fuente de verdad)
muestras/                 Infografías en PNG
.claude/commands/         Comandos de Claude Code
.github/                  Pruebas automáticas y plantilla de pull request
```

## Documentación

| Documento | Contenido |
| --- | --- |
| `docs/00-encargo-original.md` | El encargo con el que empezó el diagnóstico |
| `docs/01-diagnostico.md` | Informe ejecutivo, inventario, mapa de conocimiento y necesidades del colaborador |
| `docs/02-banco-de-preguntas.md` | 54 preguntas con respuesta, fuente y confianza |
| `docs/03-arquitectura-conversacional.md` | Navegación, flujos y reglas de derivación |
| `docs/04-priorizacion-mvp.md` | Qué entra en el MVP y qué después |
| `docs/05-brechas.md` | 20 brechas por resolver con Gestión Humana |
| `docs/06-guia-de-tono.md` | Tono, vocabulario y mensajes clave |
| `docs/07-identidad-visual.md` | Colores y tipografía de Prebel |
| `docs/08-accesibilidad-y-voz.md` | Modo accesible, notas de voz y pendientes |
| `docs/09-conexion-whatsapp.md` | Pasos para conectar con Meta |
| `docs/10-historial-y-enlaces.md` | Cronología y enlaces a las piezas en Claude |
| `docs/decisiones/README.md` | Decisiones del proyecto (D-001 a D-008) |
| `docs/presentacion/presentacion-comite.md` | Texto de la presentación para el comité |

## Antes de producción

Cerrar las brechas críticas (`docs/05-brechas.md`), aprobar la app y el número en Meta, instalar los motores de voz y el convertidor de imágenes, definir la política de datos del canal y probar con colaboradores, incluidas personas con discapacidad visual.
