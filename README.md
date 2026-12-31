# Osmaritech — sitio web

Sitio multipágina de Osmaritech (Angular 19 + GSAP/ScrollTrigger). Es una SPA desplegada en Vercel;
`api/log-question.js` es la única función serverless (guarda en Supabase las preguntas que el chatbot no supo responder).

## Comandos

```bash
npm install --legacy-peer-deps
npm start            # http://localhost:4200
npm run build        # dist/osmaritech/browser
```

## Páginas

| Ruta | Contenido | Animaciones destacadas |
|---|---|---|
| `/` | Inicio: mensaje general, tres soluciones, un proyecto y cómo empezar | Demostración que entra en 3D, marquesina que reacciona a la velocidad, tarjetas que se tachan, navegador 3D que se endereza con el scroll, contadores, línea de pasos |
| `/recepcion` | Recepción al Día, servicio para ordenar el WhatsApp de un negocio (contenido en `data/recepcion.data.ts`) | Demostración interactiva del chat y la bandeja |
| `/servicios` | 10 servicios | Índice lateral sticky que resalta el servicio visible |
| `/paquetes` | 5 paquetes + FAQ | Tarjetas con tilt, acordeón |
| `/proyectos` | Chubot | Galería de capturas reales con parallax |
| `/proyectos/chubot` | Caso de estudio | Chat de Telegram fijado, diagrama que se dibuja, pipeline horizontal, capas de seguridad apiladas |
| `/proceso` | 7 pasos | Scroll horizontal fijado con barra de progreso (vertical en móvil) |
| `/nosotros` | Marca, valores, enfoque | Párrafo que se ilumina con el scroll, anillos del logo |
| `/contacto` | Formulario EmailJS + WhatsApp | |

## Estructura

```
src/app/
├── data/        # contenido: servicios, paquetes, proceso, FAQ, beneficios, proyectos (Chubot)
├── core/        # chatbot, botón de WhatsApp, MotionService (GSAP), SeoService (meta por ruta)
├── layout/      # header (se oculta al bajar, menú móvil con clip-path), footer, barra de progreso, nav.ts
├── shared/
│   ├── motion/  # useGsap() + directivas: appReveal, appSplitWords, appParallax, appDrawSvg, appCounter, appTilt, appMagnetic
│   ├── ui/      # icon (Lucide), section-heading, chip, next-page
│   └── components/contact-form/   # EmailJS
└── pages/       # una carpeta por ruta, cada una carga lazy
```

El patrón de animación es el mismo que `cv-portfolio/` (ver `.claude/skills/gsap-angular/SKILL.md` en la raíz del workspace).

## Imágenes

`public/images/chubot/*.webp` son capturas reales del panel de Chubot (`oficinavirtual/`) corriendo en modo demo
(base de datos en memoria, sin claves). Para regenerarlas, arranca el backend de `oficinavirtual` sin `.env`
y vuelve a capturar el tablero y la oficina.

## Medición, mapas de calor y pruebas A/B

Mismo sistema que en pulsofit: [Umami](https://umami.is) autohospedado (v3.2 o posterior). Está **apagado** hasta configurar el servidor: sin `websiteId` no se carga ni se guarda nada, y todos ven la versión actual.

### Encenderlo

1. Umami necesita un servidor público con https (el de pulsofit solo vive en `localhost:3100`). Cambia la contraseña inicial al entrar.
2. En Umami: **Sitios web → Agregar**, con dominio `www.osmaritech.com`.
3. En la configuración del sitio activa grabaciones y mapas de calor, muestreo `1` (100 %), máscara `moderate` y selector bloqueado `[data-privado]`.
4. Pon el id del sitio en `websiteId` (`src/app/core/analytics/analytics.config.ts`).
5. En `vercel.json`, **antes** de la regla general: `{ "source": "/umami/:path*", "destination": "https://TU-UMAMI/:path*" }`.
6. En tu celular y tu computadora abre una vez `https://www.osmaritech.com/?medir=no` para no contar tus visitas (`?medir=si` lo revierte).

### Usarlo

- **Eventos**: en plantillas `track="nombre"` y `[trackData]="{ ... }"`; en código, `inject(Analytics).track(...)`. Cada evento lleva la variante de cada prueba (`ab_<prueba>`).
- **Eventos clave**: `contacto-whatsapp` (con `origen`), `contacto-formulario`, `inicio-contacto`, `inicio-solucion`.
- **Pruebas activas** (`core/analytics/experiments.ts`):
  - `inicio-boton`: "Hablemos de tu negocio" contra "Cotiza sin costo". Se mide con `inicio-contacto`.
  - `recepcion-boton`: "Pedir una demostración" contra "Verlo con mi negocio". Se mide con `contacto-whatsapp`, origen `recepcion-inicio`.
- **Ver una versión**: `?ab=inicio-boton:cotiza`; `?ab=reset` regresa a la normal. Esas visitas llevan `ab_forzado`.
- **Comparar**: Umami → Eventos → Propiedades. Divide los clics (evento de la prueba, propiedad `ab_<prueba>`) entre las veces que se vio cada versión (evento `ab-exposicion`, propiedad `variante`). Espera unas 400 exposiciones por versión antes de decidir.
- **Privacidad**: marca con `data-privado` todo lo que muestre o reciba datos de personas. Nunca mandes nombres, teléfonos ni mensajes en los eventos.

## Despliegue

Vercel con `vercel.json` (rewrite de todo a `index.html`). En Vercel configura `SUPABASE_URL` y
`SUPABASE_SERVICE_ROLE_KEY` para `api/log-question.js` (ver `.env.example`).
