---
description: Define la estrategia del sitio (objetivos y KPIs, sitemap y flujo de conversión) delegando en estratega-ia a partir de base-de-verdad/empresa.md aprobada, con pausa obligatoria hasta la aprobación 2.
---

# /definir-estrategia

Ejecuta este workflow para convertir la base de verdad aprobada en la arquitectura estratégica del sitio antes de redactar copy o diseñar páginas.

## Paso 1. Verificar puerta de entrada (aprobación 1)
1. Lee `base-de-verdad/empresa.md` y `brief-proyecto.md` en el proyecto activo.
2. Comprueba que `base-de-verdad/empresa.md` exista y tenga **`estado: aprobada`**.
   - Si no existe o sigue en `estado: borrador`, **detente** y remite al usuario a `/descubrimiento-cliente` para completar y aprobar la base de verdad antes de definir estrategia.
3. Revisa en `brief-proyecto.md` el modo del proyecto (`Express` o `Completo`), la estructura inicial de páginas, las integraciones, los idiomas y la tabla `## 10. Fases y aprobaciones`.

## Paso 2. Delegar en `estratega-ia`
Entrega a `estratega-ia` un encargo autocontenido con las rutas exactas:
- `base-de-verdad/empresa.md`
- `brief-proyecto.md`
- `.agents/skills/master-tracking/SKILL.md` (o `./master-skills/master-tracking/SKILL.md` si aún no se copió al proyecto)
- Modo del proyecto (`Express` o `Completo`) e idiomas confirmados.

Recuerda al subagente que trabaja en solo lectura, que no inventa datos y que debe devolver los 4 bloques: `estrategia/objetivos-kpis.md`, `estrategia/sitemap.md`, `estrategia/flujo-conversion.md` y la lista de riesgos/datos faltantes.

## Paso 3. Escribir los tres archivos en `estrategia/`
Con lo devuelto por `estratega-ia`, escribe en el proyecto activo usando `/` en todas las rutas:
1. `estrategia/objetivos-kpis.md`: usando exactamente la estructura de `_templates/objetivos-kpis.md.tpl` y conservando su leyenda de etiquetas, con objetivos de negocio, KPIs con definición operativa, método exacto de medición y metas reales (o `[pendiente]`).
2. `estrategia/sitemap.md`: usando exactamente la estructura de `_templates/sitemap.md.tpl` y conservando su leyenda de etiquetas.
3. `estrategia/flujo-conversion.md`: usando exactamente la estructura de `_templates/flujo-conversion.md.tpl`, con recorridos por segmento, CTAs, formularios, CRM y eventos `snake_case` coherentes con `master-tracking`.

Actualiza la fila `Estrategia` en `brief-proyecto.md` (`## 10. Fases y aprobaciones`) a estado `en curso`.

## Paso 4. Resumen y pausa obligatoria (aprobación 2)
Muestra al usuario un resumen de **máximo 15 líneas** con:
- Rutas creadas (`estrategia/objetivos-kpis.md`, `estrategia/sitemap.md`, `estrategia/flujo-conversion.md`).
- Cantidad de páginas propuestas y jerarquía principal del sitemap.
- Objetivo de conversión, CTA principal y eventos clave de medición.
- Riesgos detectados y datos `[pendiente]` o `[por confirmar con el cliente]`.
- Nota según el modo: en modo `Completo` se requiere tu **aprobación 2** antes de pasar a `/definir-copys`; en modo `Express` puedes aprobar aquí o continuar de inmediato con `/definir-copys` para aprobar sitemap y copy juntos en un solo resumen.

**DETENTE** y pregunta: *"¿Apruebas esta estrategia (sitemap, objetivos y flujo de conversión) o qué ajustamos antes de seguir con los copys?"*

### Al recibir la aprobación 2 del usuario
1. Aplica los ajustes solicitados en los archivos de `estrategia/` si hubo cambios.
2. En `brief-proyecto.md` (`## 10. Fases y aprobaciones`), marca la fila `Estrategia` como **`aprobada`** con la fecha (`YYYY-MM-DD`) y quién aprobó.
3. Indica el siguiente paso recomendado: ejecutar `/definir-copys`.
