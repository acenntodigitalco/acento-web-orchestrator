---
description: Analiza una URL de referencia de animación o interacción con analista-referencias-web, guarda una especificación propia en referencias/analisis/web-<slug>.md y entrega un resumen de máximo 10 líneas.
---

# /analizar-referencia

Usa este workflow en cualquier momento del proyecto (no solo al arrancar) para evaluar una animación o interacción de un sitio de referencia y traducirla a una versión ligera, accesible y propia de Acento.

## Reglas estrictas
- **Solo observar y describir:** nunca copies, descargues ni guardes código fuente, clases CSS, IDs, shaders, modelos 3D, fuentes, imágenes, vídeos ni textos del sitio visitado.
- **Ideas sí, identidad no:** se analiza el principio de movimiento para reimplementarlo desde cero, cambiando composición, paleta, tipografía y copy.
- **Respeto al sitio visitado:** solo navegación, scroll y hover/clic de lectura. Sin iniciar sesión, sin enviar formularios, sin descargar archivos y sin pruebas de carga. Máximo **3 páginas** por sitio.
- **Navegador seguro:** no cambies la política de ejecución de JavaScript (por defecto pide revisión) ni las reglas de sitios permitidos o denegados.
- **Sin invenciones:** si no se confirma una librería o métrica, se escribe `probable`, `no confirmado` o `no medido` con su evidencia.
- **Fuera de alcance:** SaaS y dashboards.

## Paso 1. Recoger contexto (1 ronda corta)
No repitas lo que el autor ya dio en `/analizar-referencia <url>`. Pregunta únicamente lo que falte (máximo 4 preguntas):
1. **URL de referencia** (si no vino en el comando).
2. **Qué animación o interacción te gusta** y en qué sección o momento ocurre.
3. **Para qué página del proyecto la quieres** (y en qué carpeta está el proyecto si no estás trabajando dentro de él).
4. **Objetivo de conversión y presupuesto de animación** (`mínimo`, `moderado` o `destacado`), solo si no existe ya un `brief-proyecto.md` de donde leerlos.

Espera la respuesta antes de continuar.

## Paso 2. Delegar en `analista-referencias-web`
1. Verifica si el entorno dispone de herramientas de navegador.
2. Genera un `<slug>` limpio en minúsculas con guiones a partir del dominio y/o efecto (por ejemplo `ejemplo-hero`).
3. Delega en `analista-referencias-web` entregándole un encargo autocontenido:
   - URL exacta.
   - Animación o interacción que le gusta al autor.
   - Sección o momento donde ocurre.
   - Página destino del proyecto, objetivo de conversión y presupuesto de animación.
   - Plantilla de salida: `_templates/analisis-referencia.md.tpl`.
   - Ruta para capturas/grabaciones temporales: `referencias/analisis/_capturas/` (confirmando que figure en `.gitignore`).
4. Guarda el informe Markdown devuelto por el subagente en `<proyecto>/referencias/analisis/web-<slug>.md` (o `referencias/analisis/web-<slug>.md` si ya estás dentro del proyecto).
5. Verifica antes de entregar que el archivo guardado no contenga fragmentos de código, nombres de clases, IDs, textos ni imágenes del sitio visitado.

## Paso 3. Integración opcional con el brief
Si existe `brief-proyecto.md` en el proyecto, pregunta al final si desea agregar la animación aprobada a la sección **"Referencias de animación"** del brief (indicando página destino y presupuesto).

## Paso 4. Entrega al usuario (máximo 10 líneas)
Devuelve un resumen ejecutivo de **máximo 10 líneas** con:
- Ruta exacta del análisis guardado (`referencias/analisis/web-<slug>.md`).
- Efecto observado y técnica detectada (con su nivel de certeza).
- Costo de referencia medido en móvil emulado (o `no medido`).
- Propuesta **Versión Acento** (enfoque técnico, complejidad y peso aproximado).
- Riesgo principal de conversión o accesibilidad y qué se cambia respecto a la referencia.
