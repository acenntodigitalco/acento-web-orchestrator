---
description: Muestra un diagnóstico breve (máximo 12 líneas) de la fase actual del proyecto, aprobaciones pendientes, datos marcados [pendiente]/[inferido]/[por confirmar con el cliente] y el siguiente paso recomendado.
---

# /estado-proyecto

Ejecuta este workflow para consultar el estado real de avance y puertas de aprobación de un proyecto activo.

## Paso 1. Inspeccionar archivos del proyecto
Lee en el proyecto activo (sin inventar datos ni modificar archivos):
1. `brief-proyecto.md`: modo del proyecto (`Express` o `Completo`) y tabla `## 10. Fases y aprobaciones` (`Descubrimiento`, `Estrategia`, `Contenido`, `Sistema Visual`, `QA Integral`).
2. `base-de-verdad/empresa.md`: cabecera (`estado: borrador` o `aprobada`) y filas/campos marcados `[pendiente]`, `[inferido]` o `[por confirmar con el cliente]`.
3. Existencia y completitud de artefactos por fase:
   - Estrategia: `estrategia/objetivos-kpis.md`, `estrategia/sitemap.md`, `estrategia/flujo-conversion.md`.
   - Contenido y SEO: `seo/mapa-palabras-clave.md`, `seo/analisis-competencia.md`, `contenido/copy-por-pagina.md`.
   - Sistema Visual: `diseno/DESIGN.md`.
   - Referencias, desarrollo y QA: `referencias/analisis/*.md`, `seo/datos-schema.md`, archivos en `desarrollo/`, `docs/auditoria-calidad.md`.
4. Busca en `base-de-verdad/empresa.md`, `brief-proyecto.md`, `estrategia/*`, `seo/*` y `contenido/*` todas las apariciones de `[pendiente]`, `[inferido]` y `[por confirmar con el cliente]`.

## Paso 2. Determinar fase actual y siguiente paso según la puerta
- Si `base-de-verdad/empresa.md` no existe o está en `borrador`: fase **1. Descubrimiento**; siguiente paso: completar y aprobar `/descubrimiento-cliente` (aprobación 1).
- Si aprobación 1 está lista y falta estrategia o aprobación 2:
  - En modo `Completo`: fase **2. Estrategia**; siguiente paso: `/definir-estrategia` y aprobar sitemap/flujo (aprobación 2).
  - En modo `Express`: fase **2–3. Estrategia y Contenido (Express)**; siguiente paso: `/definir-estrategia` seguido de `/definir-copys` para una sola aprobación conjunta.
- Si aprobación 2 está lista y falta `contenido/copy-por-pagina.md` o aprobación 3: fase **3. Contenido**; siguiente paso: `/definir-copys` y aprobar copys (aprobación 3).
- Si aprobaciones 1–3 están listas y falta `diseno/DESIGN.md` (o aprobación 4 en `Completo`): fase **4. Sistema Visual**; siguiente paso: `/definir-diseno`.
- Si `diseno/DESIGN.md` está listo y `desarrollo/` está en construcción o sin `docs/auditoria-calidad.md` aprobado: fase **5–6. Desarrollo y QA**; construir/ajustar con `/editar-visual` y validar con `/auditar-web` (recordando cerrar todo `[por confirmar con el cliente]` antes del lanzamiento).

## Paso 3. Salida al usuario (máximo 12 líneas)
Responde en **máximo 12 líneas** exactas y directas cubriendo:
1. Proyecto, modo (`Express` o `Completo`) y fase actual.
2. Estado de aprobaciones (`Descubrimiento`, `Estrategia`, `Contenido`) y archivos detectados.
3. Qué falta exactamente para desbloquear la siguiente aprobación o puerta a `desarrollo/`.
4. Conteo y resumen de elementos `[pendiente]`, `[inferido]` y `[por confirmar con el cliente]`, con recordatorio explícito de que todo `[por confirmar con el cliente]` debe resolverse antes del lanzamiento.
5. Siguiente paso recomendado (comando exacto a ejecutar).
