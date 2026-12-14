# Acento Web Orchestrator

**Sistema de agentes y 11 Master Skills modulares para diseñar y desarrollar sitios web enfocados en conversión, rendimiento real y SEO/GEO/AEO 2026.**

Creado y compartido con la comunidad por **Acento Digital by Elkin De Ávila** — *Agencia de Marketing Digital especializada en convertir visitantes en clientes con sistemas que atraen, convierten, capturan y fidelizan.*

---

## ¿Qué problema resuelve?

Muchos proyectos con agentes de IA terminan con diseños genéricos, código heredado (dependencias pesadas innecesarias), choques entre frameworks (por ejemplo mezclar Tailwind con Bootstrap o cargar reglas de WordPress en proyectos Astro) y sitios bonitos que **no posicionan ni convierten**.

**Acento Web Orchestrator** organiza el trabajo en un **equipo de 10 agentes** (1 orquestador principal y 9 subagentes) y **11 Master Skills separadas por capas**, de modo que cada proyecto recibe **solo las skills que realmente necesita**, sin contradicciones ni relleno.

---

## Qué cubre y qué no

**Cubre:** sitios de marketing, landings, blogs, sitios corporativos, WordPress, WooCommerce y Astro orientados a conversión, rendimiento y SEO/GEO.

**No cubre:** aplicaciones con backend propio ni SaaS (paneles de administración, lógica de negocio con base de datos propia, autenticación de usuarios a medida). Si tu proyecto es de ese tipo, estas skills no están pensadas para él.

---

## Para quién es

Este kit está pensado para personas que desarrollan sitios web o están aprendiendo a hacerlo con apoyo de agentes de IA:

- Puedes leer, revisar y ajustar el código que genera el agente antes de publicarlo.
- Instalas directamente en tu proyecto las dependencias o librerías que decidas usar (como Astro, plugins de WordPress o GSAP) y aceptas las licencias de cada una.
- Buscas reglas claras de arquitectura, conversión, SEO técnico y rendimiento sin depender de plantillas cerradas ni código copiado.

---

## Instalación rápida

Clona este repositorio y ejecuta el instalador en tu sistema operativo. Ofrece **dos modos**:
1. **Kit completo (recomendado):** instala el orquestador, 9 subagentes, 12 workflows (`/quiero-iniciar-proyecto`, `/descubrimiento-cliente`, `/actualizar-base-de-verdad`, `/definir-estrategia`, `/definir-copys`, `/definir-diseno`, `/editar-visual`, `/auditar-web`, `/retomar-proyecto`, `/estado-proyecto`, `/analizar-referencia`, `/unificar-skills`), plantillas y las 11 master skills.
2. **Por perfil de stack:** copia únicamente las master skills necesarias dentro de `.agents/skills/` de un proyecto existente (`landing`, `astro`, `wordpress`, `woocommerce` o `bootstrap`).

### Multiplataforma (Node.js ≥ 18, sin dependencias externas)
```bash
git clone https://github.com/acenntodigitalco/acento-web-orchestrator.git
cd acento-web-orchestrator
node install.mjs
```

### Windows (PowerShell)
```powershell
.\install.ps1
```

### macOS / Linux (Bash)
```bash
chmod +x install.sh
./install.sh
```

### Instalación directa sin preguntas (CI o scripts)
```bash
# Simular el plan sin escribir ningún archivo
node install.mjs --mode=full --target=./mi-orquestador --dry-run

# Kit completo en una carpeta nueva (nunca sobrescribe cambios locales sin --force)
node install.mjs --mode=full --target=./mi-orquestador

# Solo las skills necesarias para un proyecto Astro o WooCommerce
node install.mjs --mode=profile --profile=astro --target=./mi-sitio-astro
node install.mjs --mode=profile --profile=woocommerce --target=./mi-tienda

# Respaldar conflictos en .acento-backup/AAAAMMDD-HHMMSS/ y sobrescribir
node install.mjs --mode=full --target=./mi-orquestador --force
```

> **Seguridad por defecto:** `install.ps1` e `install.sh` delegan directamente a `install.mjs` (requieren **Node.js ≥ 18**). El instalador registra los hashes en `.acento-manifest.json`, omite archivos editados por ti salvo que pases `--force` (con respaldo previo) y en `AGENTS.md` solo inserta o actualiza un bloque delimitado sin borrar tus instrucciones propias.

---

## Arquitectura por 3 capas (cero choques entre stacks)

### Capa 1 — Base web transversal
| Master Skill | Qué garantiza en tu proyecto |
|---|---|
| `master-ux-ui` | **Regla #1 Web Platform First** (HTML/CSS nativo Baseline antes que JS extra), paleta OKLCH, WCAG 2.2 AA, dirección visual anti-genérica, 5 estados UI y patrones de dashboard. |
| `master-seo-tecnico` | SEO técnico en código, **GEO/AEO 2026** (bots de búsqueda IA vs. entrenamiento), Schema.org JSON-LD `@graph` alineado a Search Central (`FAQPage` opcional si coincide con el HTML visible), `robots.txt`, `sitemap.xml`, `hreflang`, e-commerce técnico y Core Web Vitals. |

### Capa 2 — Plataforma y sistema de estilos (solo lo que usa el proyecto)
| Master Skill | Cuándo se activa |
|---|---|
| `master-astro-dev` | Proyectos en **Astro 5/6** + TypeScript estricto + arquitectura de islas mínimas + Tailwind v4 o CSS scoped. |
| `master-wp-custom` | **WordPress a medida**: Block Themes (`theme.json` v3), Classic/Hybrid, plugins privados, Gutenberg `apiVersion: 3`, Interactivity API, ACF (`acf-json`), REST API, Headless WP/WPGraphQL, seguridad 3 pilares, PHPStan y WP-CLI. |
| `master-woocommerce` | Tiendas **WooCommerce**: HPOS/CRUD, seguridad PCI, Checkout Blocks, Action Scheduler, dequeue `wc-cart-fragments` y puentes SEO. |
| `master-bootstrap-5` | Condicional: solo si el proyecto declara **Bootstrap 5.3** (prohibido mezclarlo con Tailwind). |

### Capa 3 — Especialidad (conversión, texto, medición y movimiento)
| Master Skill | Qué aporta |
|---|---|
| `master-copywriting` | Voz de marca, Voz del Cliente (VoC), edición *Seven Sweeps*, humanización estructural anti-IA (con `references/`) y comparativas BOFU. |
| `master-cro` | Propuesta de valor en `<5s`, matriz de objeciones O/CO, ofertas honestas sin FOMO falso, formularios de 1 columna, pricing legible por humanos e IA y experimentación A/B rigurosa (ASA). |
| `master-tracking` | `dataLayer` en `snake_case`, Consent Mode v2 (`denied` por defecto), atribución UTM/`fbclid`/`gclid` para Meta Ads y Google Ads, `data-price` numérico + moneda separada y deduplicación CAPI. |
| `master-animaciones` | CSS/WAAPI primero y **GSAP + ScrollTrigger** profesional (Astro, React y WordPress) con `gsap.matchMedia()`, `prefers-reduced-motion` semántico y cero animaciones de layout (incluye anexo condicional para React Bits en proyectos React/islas Astro). |
| `master-motion-interactivo` *(opcional)* | Secuencias multimedia o video optimizado controlado por scroll/drag en lanzamientos de producto o proyectos showcase, con póster LCP inmediato, carga diferida y degradación ante `prefers-reduced-motion` / `hardwareConcurrency < 4`. |

---

## Costo de contexto (estimación)

Cada skill que se carga ocupa contexto del agente. Por eso cada proyecto recibe solo las de su perfil. Las cifras se calculan con `node scripts/skill-sizes.mjs` y son una **estimación**: tokens aproximados = caracteres / 4, no un tokenizador real. Cada skill incluye su carpeta completa (por ejemplo, `references/` en `master-copywriting`).

| Skill | Caracteres | Tokens aprox. |
|---|---:|---:|
| `master-animaciones` | 18,338 | 4,585 |
| `master-astro-dev` | 11,759 | 2,940 |
| `master-bootstrap-5` | 9,564 | 2,391 |
| `master-copywriting` | 27,793 | 6,949 |
| `master-cro` | 16,849 | 4,213 |
| `master-motion-interactivo` | 6,030 | 1,508 |
| `master-seo-tecnico` | 24,847 | 6,212 |
| `master-tracking` | 15,175 | 3,794 |
| `master-ux-ui` | 15,630 | 3,908 |
| `master-woocommerce` | 17,060 | 4,265 |
| `master-wp-custom` | 17,770 | 4,443 |
| **Total (11 skills)** | **180,815** | **45,204** |

| Perfil | Skills | Caracteres | Tokens aprox. |
|---|---:|---:|---:|
| `landing` | 6 | 118,632 | 29,658 |
| `astro` | 7 | 130,391 | 32,598 |
| `wordpress` | 6 | 118,064 | 29,516 |
| `woocommerce` | 6 | 107,331 | 26,833 |
| `bootstrap` | 6 | 109,858 | 27,465 |

---

## Cómo fluye un proyecto

El kit sigue un flujo de agencia web por puertas de aprobación para que los agentes adelanten la producción con datos reales del negocio y el equipo humano apruebe antes de diseñar o programar:

| Fase | Estado en el kit | Qué ocurre y qué artefacto genera |
|---|---|---|
| 1. Descubrimiento *(aprobación 1)* | **Disponible** | `/quiero-iniciar-proyecto` ejecuta `/descubrimiento-cliente` (en modo `Express` o `Completo`). `orquestador-web` entrevista en rondas cortas, delega el análisis en `analista-negocio` y construye `base-de-verdad/empresa.md` + `brief-proyecto.md` con aprobación obligatoria. |
| 2. Estrategia *(aprobación 2)* | **Disponible** (`/definir-estrategia`) | Delega en `estratega-ia` desde la base de verdad aprobada y genera `estrategia/objetivos-kpis.md`, `estrategia/sitemap.md` y `estrategia/flujo-conversion.md` (con eventos coherentes con `master-tracking`), con pausa hasta la aprobación 2. |
| 3. Contenido *(aprobación 3)* | **Disponible** (`/definir-copys`) | Recoge palabras clave y competidores, delega en `redactor-seo-copy` (en lotes si supera 5 páginas) y genera `seo/mapa-palabras-clave.md`, `seo/analisis-competencia.md` y `contenido/copy-por-pagina.md`, con pausa hasta la aprobación 3. |
| 4. Sistema Visual *(aprobación 4 en `Completo`)* | **Disponible** (`/definir-diseno`) | Toma estrategia, copy y referencias para definir `diseno/DESIGN.md` (OKLCH en 3 capas, pares superficie/`-foreground`, tipografía, modo de superficie y direcciones estéticas anti-AI) antes de programar. |
| 5. Desarrollo + Edición Visual Local | **Disponible** (`/editar-visual`) | Construye en `desarrollo/` con las master skills activas usando el copy aprobado y `diseno/DESIGN.md`, y permite pulir secciones puntuales en navegador local (Impeccable Live Mode con antes/después) o mediante comandos quirúrgicos. |
| 6. QA Integral | **Disponible** (`/auditar-web`) | Delega en `auditor-calidad-web` (`impeccable detect`, `@axe-core/cli`, navegador desktop/móvil y rúbrica `comercial` o `awwwards`) generando `docs/auditoria-calidad.md` con lista P0/P1/P2 y coordinando `validador-originalidad`. |
| Continuación / Rediseño | **Disponible** (`/retomar-proyecto`) | Analiza una web existente o a medias, detecta su stack, extrae `diseno/DESIGN.md` observado y propone continuarla o optimizarla para conversión sin romper URLs SEO ni tracking. |

### Modos `Express` vs. `Completo`, puertas de aprobación y limitaciones
- **Puerta de entrada a `desarrollo/`:** en modo **`Completo`**, no se inicia el trabajo en `desarrollo/` sin las **aprobaciones 1, 2, 3 y 4** (o confirmación rápida del sistema visual). En modo **`Express`**, las fases 2 y 3 se ejecutan juntas con **una sola aprobación** (sitemap y copy en un mismo resumen) seguida de un `diseno/DESIGN.md` ágil. Con `/estado-proyecto` puedes consultar en máximo 12 líneas en qué fase está el proyecto y qué falta.
- **Resolución previa al lanzamiento:** todo dato o afirmación marcada `[por confirmar con el cliente]` debe resolverse antes de publicar el sitio.
- **Limitaciones del flujo de contenido:**
  - **Sin volúmenes inventados:** si no entregas datos reales exportados de una herramienta SEO, el mapa registra literalmente `volumen no verificado`.
  - **Competencia (estructura, no texto):** `/definir-copys` analiza encabezados, ángulos, preguntas, extensión y formato en palabras propias (observando páginas públicas si hay herramienta de lectura web disponible en sesión, o sobre notas/capturas aportadas por el usuario). Nunca copia textos de competidores ni cita más de 8 palabras seguidas.

### La base de verdad y la regla de no inventar datos
- **Fuente única (`base-de-verdad/empresa.md`):** reúne identidad, servicios/productos, propuesta de valor, segmentos de público, competencia, contacto (incluido el correo destino de formularios), marca, prueba social, reglas comerciales, idiomas e integraciones. De ahí se alimentan `seo/datos-schema.md`, footer, textos legales y copy.
- **Trazabilidad estricta:** cada dato lleva una etiqueta y su fuente:
  - `[confirmado]` — entregado o validado por el cliente o el autor.
  - `[inferido]` — deducido por `analista-negocio` cuando el cliente responde "no sé" en temas derivables; requiere confirmación antes de publicarse.
  - `[pendiente]` — dato faltante. **Nunca se inventan cifras, testimonios, premios, certificaciones ni direcciones.**
- **Privacidad y cambios:** `base-de-verdad/` queda excluida en el `.gitignore` del proyecto por defecto (solo se incluye si el repositorio es privado y el autor lo decide en el arranque). Todo cambio posterior entra por `/actualizar-base-de-verdad`, que actualiza `empresa.md`, registra el historial y lista los archivos que conviene revisar sin reescribirlos por su cuenta.

---

## Equipo de agentes y workflows incluidos

### Agentes (10 en total: 1 principal + 9 subagentes)
| Agente | Rol | Tipo |
|---|---|---|
| `orquestador-web` | Dirige la entrevista de arranque y descubrimiento en rondas cortas, crea la estructura del proyecto, escribe los archivos y coordina a los subagentes respetando las puertas de aprobación. | Principal |
| `analista-negocio` | Analiza respuestas de descubrimiento y material del cliente para proponer borradores marcados (propuesta de valor, 2–4 segmentos, matriz de competidores, preguntas pendientes y afirmaciones por confirmar) sin inventar datos. | Subagente (solo lectura) |
| `estratega-ia` | Define objetivos/KPIs, sitemap y flujo de conversión (coherente con `master-tracking`) a partir de `base-de-verdad/empresa.md` y el brief, señalando riesgos y datos faltantes. | Subagente (solo lectura) |
| `redactor-seo-copy` | Agrupa palabras clave sin canibalización, analiza la estructura (no el texto) de competencia y redacta el copy original por página aplicando `master-copywriting`, `master-seo-tecnico` y `master-cro`. | Subagente (solo lectura) |
| `auditor-skills` | Audita colecciones de skills para detectar duplicados y conflictos. | Subagente (solo lectura) |
| `consolidador-skills` | Redacta master skills limpias desde una matriz aprobada. | Subagente (solo lectura) |
| `analista-plantillas` | Convierte referencias visuales o plantillas compradas en especificaciones escritas **sin copiar código**. | Subagente (solo lectura) |
| `analista-referencias-web` | Observa sitios de referencia de animación o interacción (hasta 3 páginas por sitio, o en modo manual), ejecuta sondas de comportamiento por estados, mide su costo de rendimiento y traduce la idea a una **Versión Acento** ligera, accesible y propia. | Subagente (solo lectura + navegador) |
| `auditor-calidad-web` | Audita sitios locales en `desarrollo/` (detector anti-slop `impeccable detect`, `@axe-core/cli`, navegador desktop/móvil y rúbrica `comercial` o `awwwards`) generando `docs/auditoria-calidad.md` con hallazgos P0/P1/P2. | Subagente (solo lectura + navegador + sandbox) |
| `validador-originalidad` | Verifica antes de entregar que el código final es original, que `referencias/analisis/web-*.md` no contiene código ajeno y que `contenido/copy-por-pagina.md` / `seo/analisis-competencia.md` no copian competencia ni omiten `[por confirmar con el cliente]`. | Subagente (sandbox) |

### Workflows disponibles (12 comandos)
| Comando | Qué hace |
|---|---|
| `/quiero-iniciar-proyecto` | Entrevista de arranque por rondas (modo `Express` o `Completo`, stack, ejecución de `/descubrimiento-cliente`, SEO, referencias de diseño/animación y entrega), crea la carpeta del proyecto (`../<nombre>/`), genera `base-de-verdad/empresa.md`, `brief-proyecto.md`, `AGENTS.md`, `seo/` (con `datos-schema.md` desde `empresa.md`), `.gitignore`, copia solo las master skills necesarias e indica el siguiente paso según el modo. |
| `/descubrimiento-cliente` | Entrevista de descubrimiento en dos niveles (esencial y ampliado), acepta respuestas en bloque, archivos y "no sé", delega análisis en `analista-negocio` y construye `base-de-verdad/empresa.md` con pausa de aprobación obligatoria. |
| `/actualizar-base-de-verdad` | Actualiza un dato en `base-de-verdad/empresa.md` con su estado y fuente, agrega la entrada al historial y lista los archivos del proyecto que podrían quedar desactualizados sin tocarlos por su cuenta. |
| `/definir-estrategia` | Comprueba que `base-de-verdad/empresa.md` esté aprobada, delega en `estratega-ia`, genera `estrategia/objetivos-kpis.md`, `estrategia/sitemap.md` y `estrategia/flujo-conversion.md`, y espera la aprobación 2. |
| `/definir-copys` | Verifica la estrategia aprobada (o el flujo `Express`), recoge palabras clave y URLs de competencia, delega en `redactor-seo-copy` (en lotes si hay más de 5 páginas), genera `seo/mapa-palabras-clave.md`, `seo/analisis-competencia.md` y `contenido/copy-por-pagina.md`, y espera la aprobación 3. |
| `/definir-diseno` | Toma la base de verdad, estrategia, copy y referencias para generar `diseno/DESIGN.md` (OKLCH en 3 capas, tipografía y modo de superficie) antes de programar en `desarrollo/`. |
| `/editar-visual` | Edita y pule secciones puntuales en navegador local (Impeccable Live Mode con clic y comparativa antes/después) o mediante comandos quirúrgicos respetando `diseno/DESIGN.md`. |
| `/auditar-web` | Lanza QA integral en `localhost` (`auditor-calidad-web` + `validador-originalidad` si aplica) con rúbrica `comercial` o `awwwards` y guarda `docs/auditoria-calidad.md`. |
| `/retomar-proyecto` | Analiza una web existente o a medias, detecta su stack real, extrae `diseno/DESIGN.md` observado y propone continuarla o rediseñarla sin romper URLs SEO ni tracking. |
| `/estado-proyecto` | Resume en máximo 12 líneas la fase actual, aprobaciones, pendientes (`[pendiente]`, `[inferido]`, `[por confirmar con el cliente]`) y el siguiente paso recomendado. |
| `/analizar-referencia` | Analiza una URL de referencia en cualquier momento del proyecto (con navegador o en modo manual), guarda `referencias/analisis/web-<slug>.md` y entrega un resumen de máximo 10 líneas. |
| `/unificar-skills` *(avanzado / ejemplo)* | Muestra cómo se construyó el kit y permite auditar y consolidar nuevas skills que agregues en el futuro sin tocar los originales. |

---

## Desarrollo desde cero a partir de tus referencias (HTML, imágenes o Figma)

Puedes entregar como referencia el sitio que le gustó a tu cliente (archivos `.html`/`.html5`, capturas `.png`/`.jpg`, Figma o plantillas compradas) y el sistema construirá **un sitio nuevo y original**: un tema de WordPress a medida (Block Theme, Classic o Hybrid), un proyecto Astro o un sitio estático.

**La regla de originalidad es innegociable:** la referencia es solo una guía visual y estructural. **Nunca se reutiliza su HTML, clases, CSS, JavaScript, textos ni imágenes.**

| Paso | Qué ocurre |
|---|---|
| 1. Entrega | Colocas la referencia en `referencias/` (las plantillas de terceros van en `referencias/plantillas-terceros/`, en solo lectura y excluidas de Git). |
| 2. Análisis | `analista-plantillas` la convierte en una **especificación escrita** (secciones, jerarquía visual, patrones de layout, interacciones) sin copiar código. Se guarda en `referencias/analisis/`. |
| 3. Desarrollo | Se programa desde cero con otra estructura, otros nombres de clases y otra organización, usando solo la especificación y `brief-proyecto.md`. |
| 4. Verificación | `validador-originalidad` compara el código final contra la referencia y no se da por entregado sin veredicto `APROBADO`. |

> **Nota legal:** inspirarse en la estructura y el estilo de un diseño es práctica habitual, pero copiar código, textos, imágenes o rasgos distintivos protegidos no lo es. Si usas una plantilla comprada, respeta su licencia y úsala solo como referencia.

---

## Referencias de animación (opcional)

Con `/analizar-referencia <url>` (o en la ronda de referencias de `/quiero-iniciar-proyecto`) puedes analizar animaciones e interacciones de sitios que te gusten y traducir la idea a una **Versión Acento** ligera, medible y propia — enfocada en conversión y Core Web Vitals, sin copiar código, clases CSS, IDs, textos, activos ni identidad visual completa.

Cada análisis se guarda en `referencias/analisis/web-<slug>.md` y las capturas o grabaciones temporales van a `referencias/analisis/_capturas/` (excluida en `.gitignore`).

### Cómo habilitar el navegador en Antigravity

Si quieres que el agente visite el sitio de referencia directamente (solo navegación, scroll y hover/clic de lectura; máximo 3 páginas por sitio):

1. **Instala Node.js** y verifica que `npx` esté disponible en tu `PATH` (Antigravity lo usa para iniciar el servidor MCP de Chrome DevTools).
2. **Abre Google Chrome 144 o superior** en la misma máquina local.
   - **Recomendación:** usa un **perfil de Chrome limpio** (dedicado a pruebas, sin sesiones activas de correo, banca o paneles de clientes).
3. **Activa la depuración remota:** abre `chrome://inspect/#remote-debugging` en Chrome y habilita la opción de permitir depuración remota para esa instancia.
4. **Lanza el agente de navegador con `/browser <tarea>`** y acepta el aviso de permiso en Chrome (tienes 60 segundos).
5. **Conserva las políticas por defecto:** no desactives la revisión de ejecución de JavaScript del navegador (por defecto pide revisión) ni relajes tus reglas de sitios permitidos o denegados.

**Limitaciones documentadas oficialmente:**
- Solo funciona en **espacios de trabajo locales** (no funciona en Remote-SSH, Dev Containers ni entornos remotos en la nube).
- Solo admite **una sesión de navegador a la vez**.
- **Usa el perfil activo de Chrome** (comparte cookies, sesiones y extensiones de ese perfil, de ahí la recomendación de usar un perfil limpio).

> **Fuente:** [Antigravity Docs — Browser](https://antigravity.google/docs/ide/browser) (consultado el `2026-11-29`). Los requisitos, permisos y limitaciones dependen de la versión de Antigravity y de Chrome y pueden cambiar con futuras actualizaciones.

### Modo manual (sin navegador o sitio bloqueado)

Si el agente no tiene navegador habilitado en tu sesión, trabajas en un entorno remoto o el sitio de referencia no deja abrirse (bloqueo anti-bot, CAPTCHA o restricciones de acceso), puedes usar `/analizar-referencia` en **modo manual**:

1. Guarda en `referencias/analisis/_capturas/` (carpeta ignorada por Git) unas **capturas de pantalla** de los estados clave o una **grabación corta de pantalla** del efecto que te gusta.
2. *(Opcional)* Si quieres estimar el costo técnico, exporta un archivo desde la pestaña **Network** o **Performance** de Chrome DevTools y colócalo en la misma carpeta temporal.
3. El agente analiza esos archivos con `analista-referencias-web` usando exactamente el mismo formato de salida (`referencias/analisis/web-<slug>.md`) y traduce el efecto a una **Versión Acento** ligera.
4. **Nunca se pide ni se guarda el código fuente del sitio** (ni HTML, CSS, JS, shaders, textos o imágenes del sitio observado). Todo dato que no pueda verificarse con las capturas o trazas queda marcado como `no medido` o `no confirmado`.

---

## Qué resultados concretos puedes esperar en cada proyecto

Al construir un sitio web público con este sistema, obtienes por defecto:
1. **Diseño original y accesible** (paleta OKLCH, tipografía con carácter, cero plantillas genéricas, WCAG 2.2 AA).
2. **Rendimiento real (*Web Platform First*)** sin frameworks innecesarios ni scripts obsoletos, imágenes WebP optimizadas (`<200KB` hero, `<100KB` contenido) y `fetchpriority="high"` en LCP.
3. **SEO técnico y GEO/AEO automáticos:** `robots.txt` (RFC 9309), `sitemap.xml` limpio y Schema.org JSON-LD `@graph` alineado a Google Search Central (sin tipos deprecados ni *self-serving reviews*; `FAQPage` permitido de forma opcional cuando coincide al pie de la letra con el contenido visible).
4. **Enfoque en conversión (CRO + Copy humano):** mensajes claros sin clichés de IA, objeciones resueltas con transparencia y CTAs orientados a acción (formularios limpios o cierre directo por WhatsApp).
5. **Medición profesional:** Consent Mode v2 en `denied` por defecto, modal nativo `<dialog>` de privacidad, captura de UTMs/`fbclid` y eventos `snake_case` listos para GA4, GTM y Meta Ads.
6. **Animaciones fluidas y responsables:** microinteracciones GPU-composited (`transform`/`opacity`), scroll reveals y parallax con GSAP respetando `prefers-reduced-motion`.

---

## Prompts de ejemplo

En [`examples/prompts/`](examples/prompts/) tienes dos prompts genéricos listos para copiar y adaptar tras instalar el kit y ejecutar `/quiero-iniciar-proyecto`:

- **[`01-landing-html-whatsapp.md`](examples/prompts/01-landing-html-whatsapp.md):** One-Page Landing HTML5 + CSS3 moderno + JavaScript nativo enfocada en conversión por WhatsApp, con SEO/GEO y Consent Mode v2.
- **[`02-wordpress-block-theme.md`](examples/prompts/02-wordpress-block-theme.md):** WordPress Block Theme 100% nativo en Gutenberg (`theme.json` v3, bloque propio con Interactivity API, formulario REST API y referencia visual opcional).

---

## Proyectos hechos con el kit

En esta sección se irán añadiendo sitios reales construidos con **Acento Web Orchestrator** junto a su enlace público, únicamente cuando se cuente con permiso explícito de cada cliente.

---

## Licencia y atribuciones

Este repositorio se publica bajo licencia **MIT** ([LICENSE](LICENSE)).

Las master skills adaptan e integran prácticas de varios repositorios open-source de la comunidad. Consulta:
- [CREDITS.md](CREDITS.md) para la atribución específica por repositorio y autor.
- [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) para la tabla completa de fuentes, licencias (SPDX), avisos de copyright, textos de licencia y fuentes pendientes de verificación o decisión.

Desarrollado y compartido por **Acento Digital by Elkin De Ávila**.
