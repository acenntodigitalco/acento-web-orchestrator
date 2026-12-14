---
description: Retoma una web existente o a medias: detecta el stack real, extrae el sistema visual observado a diseno/DESIGN.md y define un plan seguro para continuar con el mismo estilo o rediseñar orientado a conversión sin romper rutas ni funcionalidades.
---

# /retomar-proyecto

Usa este workflow cuando recibas un proyecto inconcluso, retomes una web después de semanas o un cliente entregue una web ya publicada para ampliarla, optimizar su conversión o rediseñarla sin perder SEO ni integraciones activas.

## Reglas duras
1. **Inspección antes de editar:** lee el código real del proyecto antes de proponer o tocar archivos. Nunca asumas frameworks, estilos ni plugins que no estén instalados.
2. **Protección SEO y funcional:** no cambies URLs activas, formularios, webhooks ni scripts de tracking sin aprobación explícita (y si cambia alguna URL, documenta redirección `301`).
3. **Contrato de evidencia:** todo token o regla visual extraída del proyecto existente va etiquetada como `observed` o `inferred`; cualquier ajuste nuevo va marcado `proposed`. Prohibido inventar datos de negocio.

## Paso 1. Entrevista corta de contexto (máximo 4 preguntas)
No repitas lo que el usuario ya dijo. Pregunta solo lo que falte:
1. **Ruta del proyecto** (carpeta existente en disco o URL actual si es una web heredada para reconstruir/optimizar).
2. **Objetivo de la intervención:**
   - **Continuar con el mismo estilo** *(completar secciones/páginas faltantes manteniendo el lenguaje visual actual)*.
   - **Optimizar conversión / rediseño controlado** *(elevar claridad comercial, CRO, velocidad CWV y WCAG 2.2 AA manteniendo marca y URLs)*.
3. **Qué NO se puede romper:** rutas críticas, pasarela/formularios, tracking (`GA4`/`GTM`/`Meta Pixel`) o integraciones vigentes.
4. **Documentación previa:** ¿existe ya `base-de-verdad/empresa.md`, `brief-proyecto.md` o `contenido/copy-por-pagina.md` en el proyecto?

Espera la respuesta antes de inspeccionar en detalle si faltan datos de ruta o alcance.

## Paso 2. Lectura técnica y extracción visual (sin modificar código)
1. **Detección de stack:** revisa archivos raíz (`package.json`, `astro.config.*`, `wp-content/`, `index.html`, estilos CSS/Tailwind/Bootstrap) y registra tecnología, sistema de estilos, fuentes cargadas, dependencias y scripts activos.
2. **Extracción visual a `diseno/DESIGN.md`:**
   - Analiza colores reales (conviértelos a OKLCH anotando su correspondencia `observed`), tipografía, escala de espaciado, radios, mecanismo de elevación, modo de superficie (`Persuade | Operate | Read | Experience`) y estructura de componentes.
   - Guarda el resultado en `<proyecto>/diseno/DESIGN.md` usando `_templates/DESIGN.md.tpl` (sin inventar tokens que no existan en el código).
3. **Diagnóstico rápido de deuda crítica (opcional `impeccable detect` en solo lectura):**
   - Señala si hay fallos urgentes de contraste WCAG AA, mobile/responsive, primer CTA oculto o lento, `JS` excesivo, o falta de `robots.txt`/`sitemap.xml`/JSON-LD.
4. **Si falta `base-de-verdad/empresa.md`:** crea o actualiza el esqueleto mínimo únicamente con datos `observed` en la web/código actual y marca todo lo no verificable como `[pendiente]` (sugiriendo `/descubrimiento-cliente` si es una intervención comercial grande).

## Paso 3. Mapa de intervención y puerta de aprobación
Presenta un resumen estructurado con:
- **Stack detectado** y dónde vive cada bloque/página.
- **Lo que se conserva intacto** (rutas, integraciones, tracking, estilos base).
- **Plan de trabajo propuesto** (secciones a completar o mejoras P0/P1 de conversión/UI, respetando `diseno/DESIGN.md`).
- **Master skills mínimas a activar** en `<proyecto>/.agents/skills/` (copiadas desde `./master-skills/` según el stack detectado, sin mezclar Tailwind con Bootstrap).

**DETENTE** y pide confirmación explícita antes de modificar archivos en `desarrollo/`.

## Paso 4. Ejecución y cierre recomendado
Con la aprobación:
1. Implementa los cambios siguiendo `diseno/DESIGN.md` y las master skills copiadas.
2. Para pulir detalles puntuales en navegador local, usa **`/editar-visual`**.
3. Antes de entregar al cliente, ejecuta **`/auditar-web`** (y `validador-originalidad` si aplica).

## Salida al usuario (máximo 10 líneas)
Resume: ruta del proyecto, stack detectado, ruta de `diseno/DESIGN.md` generado, hallazgos urgentes detectados, alcance propuesto y confirmación pendiente para empezar a editar.
