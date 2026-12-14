---
description: Audita la calidad integral de una web en desarrollo/ usando auditor-calidad-web (impeccable detect, axe-core, navegador en desktop/móvil y rúbrica comercial o Awwwards), guarda docs/auditoria-calidad.md y coordina validador-originalidad.
---

# /auditar-web

Ejecuta este workflow como **Fase 6 (QA Integral)** antes de entregar cualquier proyecto al cliente o postular un sitio insignia a Awwwards.

## Paso 1. Recoger datos mínimos (solo lo que falte)
No repitas lo ya indicado en el comando. Pregunta únicamente lo que falte (máximo 3 preguntas):
1. **Carpeta del proyecto** (si no estás ya dentro de ella).
2. **URL local activa** (`http://localhost:...`) o confirmación para levantar vista previa local de `desarrollo/`.
3. **Perfil de evaluación:** **`comercial`** *(por defecto — foco en ventas, leads, CRO y velocidad)* o **`awwwards`** *(proyectos insignia con criterio de jurado Awwwards + conversión/CWV)*.

Espera confirmación si faltaba alguno de los puntos 1 o 2.

## Paso 2. Delegar auditorías en paralelo
1. Asegúrate de que el servidor local del proyecto esté accesible (si no hay uno corriendo y es HTML/Astro estático, levanta una vista previa local temporal de solo lectura antes de delegar).
2. Lanza en paralelo (cuando aplique):
   - **`auditor-calidad-web`:** entrégale la ruta de `desarrollo/`, URL local, perfil (`comercial` o `awwwards`), ruta a `_templates/auditoria-calidad.md.tpl` y rutas a `diseno/DESIGN.md`, `brief-proyecto.md`, `base-de-verdad/empresa.md`, `estrategia/flujo-conversion.md`, `contenido/copy-por-pagina.md` y `seo/datos-schema.md` (los que existan).
   - **`validador-originalidad`** *(si existen plantillas en `referencias/plantillas-terceros/`, análisis `referencias/analisis/web-*.md`, `contenido/copy-por-pagina.md` o `seo/analisis-competencia.md`)* para validar originalidad y ausencia de afirmaciones sin respaldo.
3. Guarda el informe devuelto por `auditor-calidad-web` en `<proyecto>/docs/auditoria-calidad.md`.

## Paso 3. Cierre y plan de corrección
1. Si existen hallazgos **P0**, el veredicto es bloqueante: **no des el proyecto por listo para entrega** hasta resolverlos.
2. Si el usuario quiere corregir P0/P1 visuales o de sección, ofrécele pasar directo a **`/editar-visual`** (en Modo Live o Quirúrgico) o corregir los puntos técnicos listados y luego re-auditar.

## Paso 4. Salida al usuario (máximo 10 líneas)
Resume: ruta de `docs/auditoria-calidad.md`, perfil usado, nota global `/10`, veredicto, conteo de hallazgos (`P0 / P1 / P2`), veredicto de `validador-originalidad` (si aplicó), las 2–3 correcciones de mayor impacto y la pregunta de si pasamos a corregirlas ahora.
