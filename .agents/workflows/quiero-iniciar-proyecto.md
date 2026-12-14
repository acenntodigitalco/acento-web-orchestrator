---
description: Entrevista de arranque de un proyecto web (Astro o WordPress), ejecuta el descubrimiento del negocio, crea la carpeta, la base de verdad, el brief, el AGENTS.md del proyecto y copia las master skills necesarias.
---

# /quiero-iniciar-proyecto

Ejecuta estos pasos en orden. Pregunta en rondas de 4 a 5 preguntas, espera la respuesta y sigue. No repitas lo que el usuario ya dijo. Lo que no sepa se marca `[pendiente]`.

## Ronda 0. Saludo
Responde: "Listo, vamos a montar el proyecto. Te hago unas preguntas por bloques." Y pasa a la ronda 1.

## Ronda 1. Identidad del proyecto
1. Nombre del proyecto.
2. **Modo del proyecto:** **Express** *(para landings y sitios simples)* o **Completo** *(para tiendas y sitios con integraciones)*.
3. Tecnología: **Astro**, **WordPress** (tema propio, Block Theme, Divi 5 o plugin), **WordPress + WooCommerce** o **Headless WordPress (Astro + WP)**.
4. Sistema de estilos: **CSS nativo (Web Platform First)**, **Tailwind v4** o **Bootstrap 5** *(nunca se mezclan Tailwind y Bootstrap en un mismo proyecto)*.
5. Ubicación (pregunta una sola vez): "¿Creo el proyecto en `../<nombre>/` (por defecto) o en otra ruta?".

Con el nombre confirmado, crea la carpeta con un nombre en minúsculas, sin tildes y con guiones, dentro de la carpeta de proyectos elegida (por defecto `../`): `../<nombre-del-proyecto>/`.

Ojo con las rutas: el orquestador corre desde `./`, pero cada proyecto nuevo se crea fuera de la carpeta del orquestador, por defecto como carpeta hermana en `../<nombre-del-proyecto>/`. Usa `/` como separador (el agente lo adapta al sistema operativo) y resuelve la ruta absoluta antes de escribir. Si ya existe una carpeta con ese nombre, pregunta si continuar sobre ella o usar otro nombre, y no sobrescribas nada. Nunca modifiques carpetas de otros proyectos. Si Antigravity niega escribir fuera del workspace, dile al usuario que agregue la carpeta de proyectos como carpeta accesible y reintenta.

## Ronda 2. Descubrimiento del cliente (base de verdad)
Ejecuta el workflow `descubrimiento-cliente` completo (adaptado al modo `Express` o `Completo` elegido en Ronda 1) y vuelve aquí al terminar.

*(Esto recoge negocio, servicios/productos, objetivos y KPIs, público objetivo, contacto y ubicación con correo de destino de formularios, estructura de páginas, integraciones/PWA, marca y competencia, delega en `analista-negocio`, genera `base-de-verdad/empresa.md` y obtiene tu aprobación).*

## Ronda 3. SEO técnico y requerimientos adicionales
Haz únicamente las preguntas que no cubrió `descubrimiento-cliente`:
1. **Palabras clave principales y secundarias** (acepta pegado o archivo `.xls`, `.xlsx`, `.md`, `.txt`).
2. **Ciudad o región objetivo para SEO local.**
3. **¿La web es nueva o es un rediseño?** Si es rediseño, pide la **URL actual**.
4. **Acceso de bots de entrenamiento IA** (`GPTBot`, `ClaudeBot`, `Google-Extended`): ¿tienen alguna preferencia o dejamos la configuración recomendada (búsqueda IA permitida)?
5. **Requerimientos técnicos adicionales** (marca solo los que apliquen y no hayan salido en el descubrimiento):
   - Enfoque fuerte en conversión / CRO (landing de campaña, página de pricing, lead magnets o A/B testing)
   - Dashboard o panel de métricas (¿de qué datos y para quién?)
   - Área privada o login de clientes
   - Animaciones destacadas (CSS/WAAPI nativo vs. GSAP / ScrollTrigger)
   - Analítica, tracking y píxeles (GA4, GTM, Google Ads, Meta Pixel/CAPI, Consent Mode v2)

## Ronda 4. Referencias y materiales
1. ¿Qué archivos entrega el cliente? (`.figma`, `png`, `jpg`, `html`, `html5`, logos, fotos)
2. ¿Hay plantillas compradas en Envato, ThemeForest u otro sitio que le gustaron al cliente? Pide ruta o enlace de cada una y qué le gustó (estilo, estructura, animaciones, sección específica).
3. Confirma en voz alta la regla: "La plantilla es solo referencia. El código final se escribe desde cero y no será igual al de la plantilla."
4. Referencias visuales adicionales o sitios que complementen los competidores ya listados en `base-de-verdad/empresa.md`.

## Ronda 5. Referencias de diseño y animación
Antes de preguntar, comparte estas dos líneas con el usuario:
> Un sitio de concurso busca impresionar en una visita corta y suele pagar ese efecto con mucho JavaScript, WebGL o scroll secuestrado. Un sitio de conversión existe para conseguir clientes (leads, WhatsApp o reservas): prioriza velocidad en móvil, primer CTA inmediato y movimiento discreto con propósito.

Pregunta en bloque corto (sin repetir lo ya contestado en rondas anteriores):
1. **URLs de referencia (hasta 5):** ¿hay sitios web con animaciones o interacciones que te gusten? Para cada URL indica qué efecto concreto te gusta, en qué sección o momento ocurre y para qué página del proyecto lo quieres. *(Si no hay URLs, pasa directo a la siguiente ronda).*
2. **Objetivo de conversión del sitio:** leads, WhatsApp, reservas o portafolio personal.
3. **Presupuesto de animación:** **mínimo** (solo microinteracciones CSS limpias), **moderado** (CSS/WAAPI + 1 animación firma ligera) o **destacado** (hasta 2 animaciones firma por página, con GSAP solo si hace falta y dentro de los presupuestos CWV del kit).
4. Confirma en voz alta la regla: "Las referencias web se describen, no se copian: tomamos la idea del movimiento con código propio y construimos una identidad visual distinta."

## Ronda 6. Entrega y repositorio
1. ¿Se sube a GitHub? Si sí: nombre del repositorio, cuenta u organización, **público o privado**.
2. **Si el repositorio es privado:** *"Por defecto `base-de-verdad/` queda excluida en `.gitignore` para proteger datos sensibles del negocio. Como el repositorio será privado, ¿quieres dejarla excluida o incluirla en el repositorio?"*
3. Dominio y hosting (o `PENDIENTE`).
4. Fecha objetivo de entrega y si hay algo más a tener en cuenta.

## Cierre de preguntas
Resume en máximo 12 líneas lo recogido para el proyecto (stack, modo, SEO, animaciones, entrega y estado de `base-de-verdad/empresa.md`) y pregunta: "¿Falta algo o corrijo algo antes de generar o terminar de consolidar los archivos?". Espera confirmación.

## Generación de archivos
Con la confirmación, verifica o crea dentro de la carpeta del proyecto:

```
<proyecto>/
├── AGENTS.md                  (plantilla _templates/AGENTS.proyecto.md.tpl rellenada)
├── brief-proyecto.md          (plantilla _templates/brief-proyecto.md.tpl rellenada)
├── base-de-verdad/
│   └── empresa.md             (plantilla _templates/empresa.md.tpl rellenada en descubrimiento)
├── estrategia/                (artefactos de fase de estrategia)
├── contenido/                 (textos, fotos, logos y entregables de fase de contenido)
├── diseno/                    (DESIGN.md generado en Fase 4 /definir-diseno)
├── .agents/
│   └── skills/                (solo las master skills necesarias, copiadas)
├── referencias/
│   ├── cliente/               (figma, png, jpg, html, html5 entregados)
│   ├── plantillas-terceros/   (plantillas compradas, SOLO LECTURA)
│   └── analisis/              (especificaciones de analista-plantillas y web-<slug>.md de analista-referencias-web)
├── seo/
│   ├── palabras-clave.md
│   └── datos-schema.md        (generado DESDE base-de-verdad/empresa.md)
├── docs/
└── desarrollo/                (src de Astro, tema de WordPress o HTML estático)
```

### Generación de `seo/datos-schema.md`
Genera `seo/datos-schema.md` leyendo **únicamente** desde `base-de-verdad/empresa.md`. Incluye únicamente datos `[confirmado]`; todo campo `[inferido]` o `[pendiente]` requerido por Schema.org queda señalado allí como pendiente de confirmación antes de publicarse.

### Entregables SEO técnicos automáticos (en todo proyecto web público)
Siempre que se construya el código en `desarrollo/` de un sitio web público (sin esperar a que el usuario lo pida):
- **`robots.txt`** (RFC 9309, buscadores y crawlers de búsqueda IA permitidos por defecto, apuntando al sitemap).
- **`sitemap.xml`** limpio (sin `<priority>` ni `<changefreq>`, con `<lastmod>` real): archivo directo en HTML estático, `@astrojs/sitemap` en Astro, o validación del sitemap nativo/SEO sin duplicados en WordPress.
- **Schema.org JSON-LD `@graph`** alineado a Google Search Central desde `seo/datos-schema.md` (coincidente con el contenido visible, sin tipos deprecados ni *self-serving reviews*; `FAQPage` permitido de forma opcional solo si coincide exactamente con el HTML visible).

### Qué skills se copian (arquitectura por capas — mínimas necesarias)

#### 1. Capa base web (siempre en proyectos con interfaz web; omitir si es plugin backend puro)
| Condición | Master skill |
|---|---|
| Todo proyecto web con UI (incluye Web Platform First, WCAG 2.2 AA y patrones de dashboard) | `master-ux-ui` |
| Todo proyecto web público indexable (SEO técnico en código + GEO/AEO 2026 + Schema + CWV) | `master-seo-tecnico` |

#### 2. Capa de plataforma y estilos (copiar solo lo elegido en Ronda 1)
| Stack elegido | Master skill(s) a copiar |
|---|---|
| Astro | `master-astro-dev` |
| WordPress (tema propio, Block Theme, Hybrid, Child o plugin) | `master-wp-custom` |
| WordPress + WooCommerce | `master-wp-custom`, `master-woocommerce` |
| Headless WordPress (Astro + WP) | `master-astro-dev`, `master-wp-custom` (+ `master-woocommerce` si hay tienda) |
| Sistema de estilos = **Bootstrap 5** *(prohibido junto con Tailwind)* | `master-bootstrap-5` |

#### 3. Capa de especialidad (copiar solo si aplica según Rondas 1, 2 y 3)
| Requerimiento activo | Master skill a copiar |
|---|---|
| Foco en conversión (leads, ventas, landing, formularios, pricing, lead magnets o A/B testing) | `master-cro` |
| Textos por redactar, reescribir, humanizar o páginas comparativas BOFU | `master-copywriting` *(copiar carpeta completa con `references/`)* |
| Analítica, eventos, GA4, GTM, Google Ads, Meta Pixel/CAPI o Consent Mode v2 | `master-tracking` |
| Animaciones destacadas, coreografía de scroll, GSAP o presupuesto de animación `moderado`/`destacado` | `master-animaciones` |
| Video/secuencia de producto ligada al scroll/drag (solo si el brief lo justifica en lanzamiento o proyecto showcase Awwwards) | `master-motion-interactivo` |

Copia cada carpeta completa (incluyendo `references/` si existe) desde `./master-skills/` hacia `<proyecto>/.agents/skills/`. Copia solo desde `./master-skills/`; nunca desde tu colección original de skills. Si una master skill no existe, avisa y sugiere ejecutar `/unificar-skills` primero; no inventes su contenido.

### Archivos de referencia
- Mueve o copia los materiales que el usuario indique a `referencias/`. Las plantillas compradas van en `referencias/plantillas-terceros/` y nunca dentro de `desarrollo/`.
- Si hay plantillas, delega a `analista-plantillas` una por una (en paralelo si son varias) y guarda cada especificación en `referencias/analisis/<plantilla>.md`.
- Si hay URLs de referencia en la Ronda 5 (hasta 5), delega en `analista-referencias-web` (**en paralelo, máximo 3 a la vez**; si son 4 o 5, procesa el resto en un segundo lote) entregándole por cada URL qué le gusta al autor, en qué sección ocurre, para qué página es, el objetivo de conversión y el presupuesto de animación. Guarda cada resultado en `referencias/analisis/web-<slug>.md` usando `_templates/analisis-referencia.md.tpl`.
- **Si no hay navegador disponible o algún sitio no deja abrirse:** aplica el **modo manual** (igual que en `/analizar-referencia`): pide al autor capturas o una grabación de pantalla del efecto —y, opcionalmente, un archivo exportado de la pestaña Network o Performance de Chrome DevTools— dentro de `referencias/analisis/_capturas/` y analízalos con el mismo formato de salida. Nunca se pide ni se guarda el código fuente del sitio.
- Consolida en `brief-proyecto.md` la sección **"Referencias de animación"** indicando qué animaciones entran, en qué páginas, con qué presupuesto y la ruta a cada `referencias/analisis/web-<slug>.md`.

### `.gitignore` y GitHub
Crea `.gitignore` adecuado a la tecnología dentro del proyecto e incluye:
- `# Base de verdad del negocio (por defecto excluida por contener datos privados del cliente)` seguido de `base-de-verdad/` *(omitir esta exclusión únicamente si el repositorio es privado y el usuario pidió explícitamente incluirla en la Ronda 6)*.
- `referencias/plantillas-terceros/` (las plantillas compradas nunca se publican).
- `referencias/analisis/_capturas/` (las capturas temporales nunca se publican).
- Exclusiones temporales de edición visual local (`.impeccable/`):
  - `**/.impeccable/config.local.json`
  - `**/.impeccable/hook.cache.json`
  - `**/.impeccable/hook.pending.json`
  - `**/.impeccable/*.png`
  - `**/.impeccable/review/`
  - `**/.impeccable/questions/`
  - `**/.impeccable/live/`

Si se sube a GitHub, ejecuta `git init` y crea el repositorio remoto solo si el usuario lo confirma y la herramienta `gh` está disponible; si no, deja las instrucciones en `docs/github.md`.

## Entrega final al usuario
Resumen ejecutivo: ruta de la carpeta, modo (`Express` o `Completo`), tecnología, skills copiadas, páginas definidas, estado de `base-de-verdad/empresa.md`, datos `[pendiente]` que quedan, y **siguiente paso recomendado según el modo**:
- **Si el proyecto está en modo `Completo`:** ejecuta `/definir-estrategia` (aprobación 2), `/definir-copys` (aprobación 3) y `/definir-diseno` (aprobación 4) antes de programar en `desarrollo/`.
- **Si el proyecto está en modo `Express`:** ejecuta `/definir-estrategia` seguido de `/definir-copys` para revisar y aprobar sitemap y copy juntos, y cierra rápido `/definir-diseno` antes de pasar a `desarrollo/`.
- Puedes consultar el avance y pendientes en cualquier momento con `/estado-proyecto`, pulir secciones en navegador local con `/editar-visual` y validar antes de entregar con `/auditar-web`.

## Antes de cerrar el proyecto (cuando se construya la web)
Ejecuta **`/auditar-web`** (`auditor-calidad-web` + `validador-originalidad` cuando aplique) y no des el proyecto por entregado hasta no tener hallazgos **P0** abiertos y contar con veredicto aprobado.
