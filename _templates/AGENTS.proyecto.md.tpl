# {{nombre_proyecto}}: instrucciones para agentes

Lee primero `base-de-verdad/empresa.md` y `brief-proyecto.md`. Son las fuentes de verdad del negocio y del proyecto.

## Stack
- Tecnología: {{astro | wordpress | wordpress + woocommerce | headless wordpress (astro + wp) | plugin wordpress}}
- Constructor o base: {{block theme | tema propio | divi 5 | astro sin framework UI | otro}}
- Sistema de estilos: {{CSS nativo (Web Platform First) | Tailwind v4 | Bootstrap 5}}
- Idioma del sitio: {{es-CO}}

## Skills activas (en `.agents/skills/`)
{{lista de master skills copiadas}}

## Reglas del proyecto
1. Responde en español.
2. **Web Platform First:** prioriza HTML y CSS nativos modernos antes de añadir JavaScript o librerías, y respeta el sistema de estilos elegido (nunca mezcles Tailwind con Bootstrap).
3. Todo el código vive en `desarrollo/`. Nada se escribe en `referencias/`.
4. `referencias/plantillas-terceros/` es solo lectura. Úsala únicamente a través de `referencias/analisis/`. El código del proyecto nunca copia clases, estructura, bloques CSS/JS, textos ni imágenes de una plantilla.
5. **Las referencias web se describen, no se copian:** todo análisis en `referencias/analisis/web-*.md` se redacta en palabras propias sin código, clases, IDs, variables, textos ni activos del sitio observado. Las capturas y grabaciones temporales van únicamente a `referencias/analisis/_capturas/` (ignorado en Git).
6. `base-de-verdad/empresa.md` es la fuente de verdad. Léela antes de redactar copy, Schema, footer o textos legales. Nunca inventes datos. Lo `[inferido]` o `[pendiente]` no se publica sin confirmación. Los cambios se hacen con `/actualizar-base-de-verdad`.
7. Datos para Schema.org salen de `base-de-verdad/empresa.md` hacia `seo/datos-schema.md`. Si falta uno, déjalo como `[pendiente]` y avisa.
8. **SEO técnico automático:** todo sitio web público debe generar siempre `robots.txt` (RFC 9309), `sitemap.xml` (directo en HTML estático, `@astrojs/sitemap` en Astro o validado sin duplicados en WordPress) y Schema.org JSON-LD `@graph` vigente sin necesidad de que el usuario lo pida.
9. **Copy desde la fase de contenido:** todo texto publicado en `desarrollo/` sale de `contenido/copy-por-pagina.md`; prohibido inventar textos de relleno. Todo elemento marcado `[por confirmar con el cliente]` debe resolverse antes del lanzamiento (revísalo con `/estado-proyecto`).
10. Cumple el checklist de validación de cada master skill y respeta el sistema visual en `diseno/DESIGN.md` antes de dar una tarea por terminada.
11. Para pulir secciones en local usa `/editar-visual`. Antes de la entrega final, ejecuta `/auditar-web` (`auditor-calidad-web` + `validador-originalidad` cuando aplique) y verifica `docs/auditoria-calidad.md` sin hallazgos P0.

## Fases y puertas de aprobación
- **Fases activas:**
  1. **Descubrimiento** (aprobación 1: `base-de-verdad/empresa.md` y `brief-proyecto.md`).
  2. **Estrategia** (aprobación 2: `estrategia/objetivos-kpis.md`, `estrategia/sitemap.md` y `estrategia/flujo-conversion.md`).
  3. **Contenido** (aprobación 3: `seo/mapa-palabras-clave.md`, `seo/analisis-competencia.md` y `contenido/copy-por-pagina.md`).
  4. **Sistema Visual** (`diseno/DESIGN.md`, aprobación 4 en `Completo`).
  5. **Desarrollo + Edición Visual Local** (`desarrollo/` + `/editar-visual`).
  6. **QA Integral** (`/auditar-web` + `validador-originalidad` -> `docs/auditoria-calidad.md`).
- **Regla de la puerta:** en modo **`Completo`**, no se inicia el trabajo en `desarrollo/` sin las **aprobaciones 1, 2, 3 y 4**. En modo **`Express`**, las fases 2 y 3 se hacen juntas con **una sola aprobación** (sitemap y copy en un mismo resumen) seguida de un `diseno/DESIGN.md` ágil.
- Consulta `brief-proyecto.md` (`## 10. Fases y aprobaciones`) o ejecuta `/estado-proyecto` antes de avanzar de fase.

## Páginas del sitio
{{tabla de páginas}}

## Requerimientos especiales
{{lista}}

## Comandos útiles
{{dev, build, preview, despliegue}}
