# Changelog

Todos los cambios relevantes de este proyecto se documentan aquí.
El formato sigue [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/) y el versionado es [SemVer](https://semver.org/lang/es/).

## [0.5.0] - 2026-12-14

### Added
- `.agents/workflows/definir-diseno.md` y `_templates/DESIGN.md.tpl`: Fase 4 (**Sistema Visual**) para generar `diseno/DESIGN.md` en tokens OKLCH de 3 capas, pares `superficie / -foreground`, modo de superficie (`Persuade`, `Operate`, `Read`, `Experience`) y catálogo curado de direcciones estéticas anti-AI antes de programar en `desarrollo/`.
- `.agents/workflows/editar-visual.md`: soporte de edición visual local en navegador (**Impeccable Live Mode** con comparativa antes/después, `IMPECCABLE_LIVE_COPY_AGENT=chat` y `DO_NOT_TRACK=1`) y modo de pulido quirúrgico por comando sobre secciones puntuales.
- `.agents/agents/auditor-calidad-web.md`, `.agents/workflows/auditar-web.md` y `_templates/auditoria-calidad.md.tpl`: Fase 6 (**QA Integral**) en 3 capas (`impeccable detect` sin LLM, `@axe-core/cli` efímero y navegador desktop/móvil) con rúbrica `comercial` (por defecto) o `awwwards` y lista priorizada **P0 / P1 / P2** en `docs/auditoria-calidad.md`.
- `.agents/workflows/retomar-proyecto.md`: workflow para analizar webs existentes o a medias, detectar su stack real, extraer `diseno/DESIGN.md` (`observed` / `inferred`) y continuar o rediseñar orientado a conversión sin romper URLs SEO ni tracking.
- `master-skills/master-motion-interactivo/SKILL.md`: skill opcional bajo demanda (sin 3D/Blender) para secuencias de imágenes o video corto ligado al scroll/drag en lanzamientos o piezas showcase, con póster LCP inmediato, carga diferida y degradación accesible.

### Changed
- `.agents/agents/analista-referencias-web.md` y `_templates/analisis-referencia.md.tpl`: añaden tabla de **sondas de comportamiento por estados** (disparador, secuencia/ritmo, interrumpibilidad y móvil) manteniendo prohibida la copia de código, clases o identidad visual.
- `master-skills/master-animaciones/SKILL.md`: añade referencia a `master-motion-interactivo` y anexo condicional para usar **React Bits** exclusivamente en proyectos que ya utilicen React/Next.js o islas Astro.
- `AGENTS.md`, `.agents/agents/orquestador-web.md`, `.agents/workflows/quiero-iniciar-proyecto.md`, `.agents/workflows/estado-proyecto.md`, `_templates/brief-proyecto.md.tpl` y `_templates/AGENTS.proyecto.md.tpl`: integran las Fases 4, 5 y 6, exclusiones `.impeccable/` en `.gitignore` y el flujo completo hasta QA integral.
- `.gitignore`, `README.md`, `CREDITS.md`, `tests/kit-consistency.test.mjs`, `tests/install.test.mjs`, `VERSION` y `package.json`: actualizados a `0.5.0` (10 agentes, 12 workflows, 11 master skills y métricas de `scripts/skill-sizes.mjs`).

## [0.4.1] - 2026-12-07

### Changed
- `master-skills/master-seo-tecnico/SKILL.md`: incorpora diagnóstico previo de fallos de citación IA en 4 capas (integridad técnica, señal/ruido y *window truncation*, estructura/serialización en tablas y listas HTML semánticas SSR/SSG, y exclusión sistémica), refuerza la reparación estructural acotada para proteger tráfico *long-tail*, añade el antipatrón contra recetas GEO cosméticas y actualiza el checklist de validación.
- `master-skills/master-copywriting/SKILL.md`: incorpora diagnóstico editorial previo y ediciones quirúrgicas mínimas en *Content Refresh* para citabilidad IA protegiendo *long-tail* y voz original, refuerza expectativas realistas frente a exclusión sistémica y estadísticas/citas cosméticas "para GEO", y actualiza antipatrones y checklist.
- `CREDITS.md` y `THIRD_PARTY_NOTICES.md`: agregan la atribución y trazabilidad de la referencia conceptual de **AgentGEO** (`arXiv:2603.09296`, `zhihuat.github.io/agentgeo/`, `zhihuat/AgentGEO_Code`, Zhihua Tian et al., y cobertura de Search Engine Journal).
- `README.md`, `VERSION` y `package.json`: actualizan la tabla de costos de contexto (`node scripts/skill-sizes.mjs`) y suben la versión a `0.4.1`.

## [0.4.0] - 2026-12-01

### Added
- `.agents/agents/estratega-ia.md`: subagente de solo lectura que recibe `base-de-verdad/empresa.md` y `brief-proyecto.md` para devolver borradores de `estrategia/objetivos-kpis.md`, `estrategia/sitemap.md` y `estrategia/flujo-conversion.md` coherentes con `master-tracking`, señalando riesgos y datos faltantes sin inventar información.
- `.agents/agents/redactor-seo-copy.md`: subagente de solo lectura que recibe `base-de-verdad/empresa.md`, `estrategia/*`, palabras clave y material de competencia para devolver borradores de `seo/mapa-palabras-clave.md`, `seo/analisis-competencia.md` y `contenido/copy-por-pagina.md` guiados por `master-copywriting`, `master-seo-tecnico` y `master-cro`, sin canibalización, con `"volumen no verificado"` si no hay herramienta real y sin copiar textos ni citar más de 8 palabras seguidas de competidores.
- `.agents/workflows/definir-estrategia.md`: comando `/definir-estrategia` que valida `base-de-verdad/empresa.md` aprobada, delega en `estratega-ia`, escribe `estrategia/*` y exige aprobación 2 antes de avanzar.
- `.agents/workflows/definir-copys.md`: comando `/definir-copys` que verifica aprobación 2 (o flujo `Express`), recoge palabras clave y URLs de competidores, delega en `redactor-seo-copy` (por lotes si supera 5 páginas), escribe `seo/*` y `contenido/copy-por-pagina.md`, lista los `[por confirmar con el cliente]` y exige aprobación 3.
- `.agents/workflows/estado-proyecto.md`: comando `/estado-proyecto` que resume en máximo 12 líneas fase actual, aprobaciones, pendientes (`[pendiente]`, `[inferido]`, `[por confirmar con el cliente]`) y siguiente paso recomendado.
- `_templates/objetivos-kpis.md.tpl`, `_templates/sitemap.md.tpl`, `_templates/flujo-conversion.md.tpl`, `_templates/mapa-palabras-clave.md.tpl`, `_templates/analisis-competencia.md.tpl` y `_templates/copy-por-pagina.md.tpl`: plantillas estandarizadas con leyenda de etiquetas para estrategia, SEO, análisis de competencia y copy por página.
- `_templates/empresa.md.tpl`: plantilla de la **base de verdad del negocio** (`version`, `ultima_actualizacion`, `estado` `borrador`/`aprobada`, leyenda de etiquetas `[confirmado]`, `[inferido]`, `[pendiente]` con fuente obligatoria y 12 secciones desde identidad, fichas de servicio y público objetivo hasta integraciones e historial).
- `.agents/agents/analista-negocio.md`: nuevo subagente de solo lectura que analiza las respuestas de descubrimiento y materiales del cliente para proponer borradores marcados de propuesta de valor, 2 a 4 segmentos de público objetivo, matriz de competidores, preguntas pendientes y afirmaciones `[por confirmar con el cliente]` sin inventar datos ni copiar textos de terceros.
- `.agents/workflows/descubrimiento-cliente.md`: workflow `/descubrimiento-cliente` con entrevista en dos niveles (esencial y ampliado), soporte para pegado en bloque, archivos y respuestas "no sé", delegación en `analista-negocio`, generación de `base-de-verdad/empresa.md` y pausa obligatoria hasta la aprobación del usuario.
- `.agents/workflows/actualizar-base-de-verdad.md`: workflow `/actualizar-base-de-verdad` para actualizar datos de `base-de-verdad/empresa.md` con estado y fuente, registrar el historial y listar archivos potencialmente desactualizados (`seo/datos-schema.md`, footer, textos legales, copy) sin reescribirlos automáticamente.
- `tests/kit-consistency.test.mjs`: suite de consistencia que verifica correspondencia entre tablas de `AGENTS.md` y archivos en `.agents/`, estructura completa de `_templates/empresa.md.tpl`, plantillas de estrategia/SEO/copy, puertas de aprobación, validación de contenido en `validador-originalidad.md`, actualización de `_templates/brief-proyecto.md.tpl` e integración en `quiero-iniciar-proyecto.md`.

### Changed
- `.agents/agents/orquestador-web.md`, `AGENTS.md` y `_templates/AGENTS.proyecto.md.tpl`: documentan las 3 fases y puertas de aprobación (modos `Completo` vs. `Express`), la obligación de resolver `[por confirmar con el cliente]` antes del lanzamiento, el uso obligatorio de `contenido/copy-por-pagina.md` en `desarrollo/` y la nota de fases futuras (UX, UI, desarrollo, QA, seguridad, backend y documentación).
- `.agents/workflows/quiero-iniciar-proyecto.md`: agrega elección de modo (`Express` o `Completo`) en Ronda 1, ejecuta `descubrimiento-cliente`, incorpora `base-de-verdad/`, `estrategia/` y `contenido/`, genera `seo/datos-schema.md` desde `empresa.md`, excluye `base-de-verdad/` en `.gitignore` por defecto e indica al final el siguiente paso recomendado según el modo (`/definir-estrategia`, `/definir-copys` y `/estado-proyecto`).
- `.agents/agents/validador-originalidad.md`: agrega la comprobación #8 para auditar `contenido/copy-por-pagina.md` y `seo/analisis-competencia.md` (prohibición de citas de competidores de más de 8 palabras y de cifras/testimonios/premios sin `[por confirmar con el cliente]` ni respaldo en `empresa.md`).
- `_templates/brief-proyecto.md.tpl`: elimina la tabla duplicada de datos del cliente y referencia `base-de-verdad/empresa.md`; agrega tipo de sitio, modo (`Express` o `Completo`), objetivos y KPIs, estructura de páginas, integraciones con decisión/justificación de PWA, idiomas y tabla de **Fases y aprobaciones** (`Descubrimiento`, `Estrategia`, `Contenido`).
- `tests/install.test.mjs`: agrega aserciones en modo `full` para verificar la instalación de `analista-negocio.md`, `estratega-ia.md`, `redactor-seo-copy.md`, `descubrimiento-cliente.md`, `actualizar-base-de-verdad.md`, `definir-estrategia.md`, `definir-copys.md`, `estado-proyecto.md` y todas las plantillas nuevas.
- `README.md`: actualiza conteos (9 agentes, 8 workflows), tablas de agentes/workflows, sección **"Cómo fluye un proyecto"** con fases, puertas `Express`/`Completo`, limitaciones de volúmenes/competencia y hoja de ruta.
- `VERSION` y `package.json`: actualizados a `0.4.0`.

## [0.3.0] - 2026-11-29

### Added
- `.agents/agents/analista-referencias-web.md`: subagente de solo lectura sobre el repositorio (con acceso opcional a navegador) que observa hasta 3 páginas por sitio de referencia sin copiar código ni activos, identifica técnicas, mide costo en móvil emulado, evalúa riesgos de conversión/accesibilidad y traduce la idea a una **Versión Acento** propia.
- `.agents/workflows/analizar-referencia.md`: nuevo comando `/analizar-referencia <url>` utilizable en cualquier momento del proyecto, con soporte de **modo manual** (capturas, grabación de pantalla y exportaciones opcionales de Network/Performance de Chrome DevTools) cuando no hay navegador o el sitio bloquea el acceso.
- `_templates/analisis-referencia.md.tpl`: plantilla estandarizada de 8 secciones para `referencias/analisis/web-<slug>.md`.
- `tests/agents-lint.test.mjs`: prueba automatizada con `node:test` que valida frontmatter YAML, `name` igual al nombre de archivo (en agentes) y `description` no vacía en todos los archivos de `.agents/agents/` y `.agents/workflows/`.
- `.gitignore`: exclusión de `**/referencias/analisis/_capturas/` para que capturas y grabaciones temporales nunca se suban al repositorio.
- `README.md`: sección **"Referencias de animación (opcional)"** con requisitos y configuración del navegador en Antigravity (Node.js, Chrome 144+, `chrome://inspect/#remote-debugging`, `/browser`, recomendación de perfil limpio, limitaciones oficiales y fuente consultada el `2026-11-29`) y guía del **modo manual**.

### Changed
- `.agents/workflows/quiero-iniciar-proyecto.md`: añadida la **Ronda 6 ("Referencias de diseño y animación")** justo después de la ronda de materiales (hasta 5 URLs, objetivo de conversión, presupuesto mínimo/moderado/destacado, distinción entre sitio de concurso y sitio de conversión, delegación en paralelo de máximo 3 URLs a la vez y consolidación en el brief).
- `_templates/brief-proyecto.md.tpl`: agregada la sección **"Referencias de animación"** con objetivo de conversión, presupuesto, justificación de WebGL/3D y tabla de animaciones aprobadas.
- `_templates/AGENTS.proyecto.md.tpl`, `AGENTS.md` y `.agents/agents/orquestador-web.md`: añadida la regla "las referencias web se describen, no se copian" e integrado `/analizar-referencia` y `analista-referencias-web`.
- `master-skills/master-animaciones/SKILL.md`: agregada la sección **2.5 "Presupuesto de animación y referencias"** (máximo 1–2 animaciones firma por página, cero retraso en LCP/CTA, sin secuestro de scroll por defecto, WebGL/3D solo justificado en brief con carga diferida/alternativa estática/desactivación en móviles débiles, reutilización de umbrales de `master-ux-ui` y `master-seo-tecnico`, y regla de no copiar referencias) junto con su checklist actualizado.
- `.agents/agents/validador-originalidad.md`: añadida la comprobación #7 para auditar `referencias/analisis/web-*.md` (reportando como fallo cualquier clase, ID o fragmento de código ajeno) y detectar cadenas literales de 60+ caracteres ajenas en el código del proyecto.
- `README.md`: actualizados conteos de agentes/workflows y tabla de costos de contexto tras la actualización de `master-animaciones`.
- `VERSION` y `package.json`: actualizados a `0.3.0`.

## [0.2.0] - 2026-11-29

### Added
- `tests/install.test.mjs`: suite automatizada con `node:test` para `install.mjs` (instalación limpia por perfil y `full`, idempotencia, bloque gestionado en `AGENTS.md`, omisión de conflictos, respaldos con `--force`, actualizaciones guiadas por manifiesto, `--dry-run`, resolución interactiva y códigos de error).
- `.github/workflows/ci.yml`: workflow de CI que ejecuta `node --test` en `ubuntu-latest`, `windows-latest` y `macos-latest` con Node 18, 20 y 22, permisos mínimos (`contents: read`) y acciones fijadas por SHA de commit.
- `tests/no-local-paths.test.mjs`: falla si el repo contiene rutas locales del autor.
- `tests/skills-lint.test.mjs`: valida el frontmatter (`name` igual a la carpeta, `description` no vacía y de máximo 1024 caracteres) y las cinco secciones obligatorias de cada master skill.
- `scripts/skill-sizes.mjs`: estima caracteres y tokens (caracteres / 4) por skill y por perfil.
- `package.json` mínimo (sin dependencias) con los scripts `test` y `skill-sizes`.
- `VERSION` y este `CHANGELOG.md`.
- `README.md`: secciones "Qué cubre y qué no", "Para quién es", "Costo de contexto (estimación)", "Prompts de ejemplo" (`examples/prompts/`) y "Proyectos hechos con el kit".
- `THIRD_PARTY_NOTICES.md`: inventario verificado de 21 fuentes de terceros (más GSAP referenciado y no incluido) con URL, autor, licencia SPDX, fecha de consulta, grado de uso (con comparación textual frente a originales), avisos de copyright/licencias requeridos (MIT, Apache-2.0 con `NOTICE`, CC-BY-4.0) y clasificación de fuentes que requieren decisión del autor (`WordPress/agent-skills` bajo `GPL-2.0-or-later`) o verificación de permiso (repos sin `LICENSE` en raíz).

### Changed
- `install.mjs`: política de instalación no destructiva con detección de conflictos por SHA-256 (`node:crypto`), manifiesto `.acento-manifest.json` (versión desde `VERSION`, fecha, modo, perfil y hashes), resolución interactiva de conflictos (omitir / respaldar y sobrescribir / cancelar), modo seguro por flags, `--force` con respaldo en `.acento-backup/AAAAMMDD-HHMMSS/`, `--dry-run` sin escritura, bloque delimitado `<!-- acento-web-orchestrator:start/end -->` en `AGENTS.md` sin sobrescribir contenido del usuario, descubrimiento dinámico de skills en `master-skills/` (sin lista duplicada `ALL_SKILLS`) y códigos de salida distintos de 0 ante errores.
- `install.sh` e `install.ps1`: convertidos en envoltorios finos sobre `node install.mjs` (eliminando la lógica duplicada de respaldo); `install.ps1` conserva y traduce `-Mode`, `-Profile`, `-Target` (más `-Force` y `-DryRun`), y ambos exigen Node.js >= 18 con mensaje claro y código de salida 1 si falta.
- `CREDITS.md`: reescrito con atribución específica por repositorio y autor con enlaces y lenguaje veraz ("adaptado de", "inspirado en"), eliminando las afirmaciones no sostenidas ("reescribir desde cero", "sin solapamientos") y registrando GSAP solo como software referenciado no incluido.
- `README.md`: sección "Licencia y atribuciones" con enlaces a `LICENSE`, `CREDITS.md` y `THIRD_PARTY_NOTICES.md`.
- Los workflows usan `/` como separador y ya no mencionan la carpeta local del autor.
- La "carpeta de proyectos" tiene valor por defecto `../`; `/quiero-iniciar-proyecto` pregunta una vez, en la Ronda 1, si se usa otra ruta.
- `/quiero-iniciar-proyecto`: las skills se copian solo desde `./master-skills/`.
- `/unificar-skills` se marca como "[Avanzado / ejemplo]", pregunta la ruta de la colección en el paso 0 sin asumir ninguna y limita su alcance a la carpeta de trabajo del orquestador. Se marca "(avanzado)" en `README.md` y `AGENTS.md`.
- `install.ps1`: los ejemplos usan `C:\ruta\a\tu-proyecto`.
- `docs/auditoria/baseline.md`: se reemplazaron las rutas literales por descripciones para que el test de rutas pase, se marcaron los defectos como corregidos y se añadió nota histórica sobre la eliminación posterior de las carpetas demo.
- `master-skills/master-seo-tecnico/SKILL.md`: reestructurada la sección 2.3 (y actualizados Antipatrones y Checklist) en tres grupos verificados contra Google Search Central y Schema.org al `2026-11-29` (vigentes con rich result o función activa, válidos en Schema.org sin rich result, y no usar por riesgo/deprecación); `FAQPage` queda permitido de forma opcional si coincide exactamente con el contenido visible (sin prometer rich results ni mejoras en IA); `WebSite` (vigente para Site Names) se separa de `SearchAction` (Sitelinks Search Box retirado el `2024-11-21`); `Attorney` se identifica como deprecado en Schema.org a favor de `LegalService`; `/.well-known/ucp` y WebMCP (`document.modelContext`) quedan marcados como experimentales y no verificados contra especificación oficial. Se añadió nota de vigencia y se alinearon `.agents/workflows/quiero-iniciar-proyecto.md` y `README.md`.
- `master-skills/master-animaciones/SKILL.md`: definida política para GSAP sin redistribución en repositorios públicos (`npm install gsap` en proyectos con empaquetador; CDN con versión fija exacta y SRI calculado sobre el archivo real en sitios estáticos; prohibición de copiar archivos de GSAP en repositorios públicos y aviso de responsabilidad sobre la aceptación de su licencia).
- `examples/prompts/`: ambos archivos convertidos en prompts genéricos de ejemplo sin referencias a proyectos demo eliminados.

### Removed
- Eliminadas las carpetas de demostración `tayrona-travel` y `albor-odontologia-wp` (incluidos binarios de GSAP, tipografías e imágenes generadas con IA) para mantener el repositorio libre de redistribución de software propietario y activos de demostración; se conservan los prompts genéricos en `examples/prompts/`.