---
description: Define mapa de palabras clave, análisis estructural de competencia y copy por página delegando en redactor-seo-copy (en lotes si supera 5 páginas), con pausa obligatoria hasta la aprobación 3.
---

# /definir-copys

Ejecuta este workflow para redactar la arquitectura SEO, el análisis estructural de competencia y el copy real de cada página antes de diseñar o programar en `desarrollo/`.

## Paso 1. Verificar puerta previa y modo
1. Lee `brief-proyecto.md` y `base-de-verdad/empresa.md` en el proyecto activo.
2. Verifica que `base-de-verdad/empresa.md` esté en `estado: aprobada` y que existan `estrategia/objetivos-kpis.md`, `estrategia/sitemap.md` y `estrategia/flujo-conversion.md`.
3. Comprueba la tabla `## 10. Fases y aprobaciones` según el modo:
   - En modo **`Completo`**: la fila `Estrategia` debe estar **`aprobada`** (aprobación 2). Si aún no está aprobada, **detente** y remite al usuario a `/definir-estrategia`.
   - En modo **`Express`**: las fases 2 y 3 pueden consolidarse con una sola aprobación al final de este workflow, siempre que `base-de-verdad/empresa.md` esté `aprobada` y los archivos de `estrategia/` ya existan (si faltan, ejecuta primero `/definir-estrategia`).

## Paso 2. Recoger palabras clave y material de competencia faltantes
Revisa `brief-proyecto.md` (`## 7. SEO y GEO/AEO`, `## 8. Materiales y referencias`), `seo/` y `base-de-verdad/empresa.md` (`## 5. Competidores`).
1. Si faltan **palabras clave** (principales o secundarias), pídelas al usuario en un bloque corto; acepta texto pegado o ruta a archivo.
2. Si faltan **URLs de competidores**, pídelas (opcional si el cliente no tiene, pero recomendado para el análisis).
3. **Lectura web sin suposiciones:** verifica primero qué herramienta de lectura web está disponible en tu sesión actual (sin inventar nombres de herramientas).
   - Si existe herramienta disponible y el usuario entregó URLs públicas de competidores, indícale al subagente que observe solo páginas públicas sin iniciar sesión ni enviar formularios.
   - Si no hay herramienta de lectura web disponible o algún sitio bloquea el acceso, pide al usuario el texto resumido, notas o capturas de esas páginas públicas para analizar su estructura sobre ese material.
4. Si no hay datos exportados de una herramienta real de palabras clave, registra literalmente `"volumen no verificado"`. Nunca inventes volúmenes.

## Paso 3. Delegar en `redactor-seo-copy` (por lotes si supera 5 páginas)
Cuenta las páginas activas en `estrategia/sitemap.md`:
- **Hasta 5 páginas:** haz una sola delegación autocontenida a `redactor-seo-copy` con:
  - `base-de-verdad/empresa.md` (incluyendo sección `7. Marca` e idiomas)
  - `estrategia/objetivos-kpis.md`, `estrategia/sitemap.md`, `estrategia/flujo-conversion.md`
  - Palabras clave y URLs/material de competencia
  - Guías de lectura: `master-copywriting/SKILL.md` (y `references/`), `master-seo-tecnico/SKILL.md` y `master-cro/SKILL.md`.
- **Más de 5 páginas:** divide el trabajo en **lotes de máximo 5 páginas**:
  1. **Lote 1:** entrega todas las rutas anteriores + las primeras 5 páginas del sitemap para generar `seo/mapa-palabras-clave.md` completo (para evitar canibalización global), `seo/analisis-competencia.md` y el copy de esas primeras 5 páginas.
  2. **Lotes siguientes (de hasta 5 páginas cada uno):** entrega el `seo/mapa-palabras-clave.md` ya definido + `empresa.md` + `estrategia/*` y pide únicamente los bloques de `contenido/copy-por-pagina.md` de ese lote manteniendo enlaces internos consistentes.

Recuerda al subagente las reglas estrictas:
- Todo dato sale de `base-de-verdad/empresa.md`.
- Toda cifra, testimonio, precio, premio, certificación o garantía sin respaldo lleva `[por confirmar con el cliente]`.
- En `seo/analisis-competencia.md` está prohibido copiar textos o citar literalmente más de 8 palabras seguidas de la competencia.

## Paso 4. Escribir los tres archivos finales
Con los borradores devueltos, escribe usando `/` en todas las rutas:
1. `seo/mapa-palabras-clave.md` usando `_templates/mapa-palabras-clave.md.tpl` (verificando que ninguna palabra principal se repita entre dos páginas y conservando `"volumen no verificado"` si no hubo herramienta).
2. `seo/analisis-competencia.md` usando `_templates/analisis-competencia.md.tpl` (conservando su leyenda de etiquetas y verificando cero citas mayores a 8 palabras seguidas y cero textos pegados de terceros).
3. `contenido/copy-por-pagina.md` usando `_templates/copy-por-pagina.md.tpl`, con guía de voz/palabras sí-no, idioma original/versiones, secciones completas por página, microcopy de formularios, enlaces internos, preguntas frecuentes reales (`FAQPage` opcional solo si visible tal cual) y tabla consolidada de `[por confirmar con el cliente]`.

Actualiza `Contenido` a `en curso` en `brief-proyecto.md` (`## 10. Fases y aprobaciones`).

## Paso 5. Resumen, pendientes por confirmar y pausa obligatoria (aprobación 3)
Muestra al usuario un resumen de **máximo 15 líneas** con:
- Rutas creadas (`seo/mapa-palabras-clave.md`, `seo/analisis-competencia.md`, `contenido/copy-por-pagina.md`).
- Páginas cubiertas (y si estás en modo `Express`, el resumen conjunto de sitemap + copy).
- **Lista completa de elementos marcados `[por confirmar con el cliente]`** que deben validarse antes del lanzamiento.

**DETENTE** y pregunta:
- En modo `Completo`: *"¿Apruebas estos copys y el mapa de palabras clave (aprobación 3), o qué ajustamos antes de pasar a diseño y desarrollo?"*
- En modo `Express`: *"¿Apruebas este resumen conjunto de sitemap y copys para habilitar el paso a desarrollo?"*

### Al recibir la aprobación del usuario
1. Aplica los ajustes pedidos en `seo/*` y `contenido/copy-por-pagina.md`.
2. Si el usuario confirma o entrega algún dato pendiente, actualiza primero `base-de-verdad/empresa.md` vía `/actualizar-base-de-verdad` y luego refléjalo en el copy.
3. En `brief-proyecto.md` (`## 10. Fases y aprobaciones`), marca `Contenido` como **`aprobada`** (y también `Estrategia` si fue aprobación conjunta `Express`) con fecha y quién aprobó.
4. Recuerda al usuario que todo `[por confirmar con el cliente]` restante deberá resolverse antes del lanzamiento y que el desarrollo en `desarrollo/` tomará el copy directamente de `contenido/copy-por-pagina.md`.
