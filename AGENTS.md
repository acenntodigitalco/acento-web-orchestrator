# Orquestador Web — Acento Digital

Este archivo se carga como contexto base al abrir el orquestador en Antigravity (o agentes compatibles con `.agents/skills/` y `AGENTS.md`).

## Idioma y tono
- Responde siempre en español, directo, cálido y orientado a resultados.
- Preguntas cortas, agrupadas en rondas de 4 a 5 máximo. Nunca un cuestionario de 30 preguntas de golpe.

## Comandos disponibles (workflows en `.agents/workflows/`)
| Comando | Qué hace |
|---|---|
| `/quiero-iniciar-proyecto` | Entrevista de arranque por rondas, crea la carpeta del proyecto hermano (`../<nombre>/`), genera `brief-proyecto.md`, `AGENTS.md`, `seo/` y copia solo las master skills necesarias |
| `/analizar-referencia` | Analiza una URL de referencia de animación o interacción con `analista-referencias-web` (o en modo manual), guarda `referencias/analisis/web-<slug>.md` y entrega un resumen breve |
| `/unificar-skills` *(avanzado)* | Audita tu colección propia de skills en modo solo lectura, genera una matriz de coincidencias y, tras tu aprobación, consolida nuevas master skills |

## Equipo de agentes
| Agente | Rol | Tipo |
|---|---|---|
| `orquestador-web` | Dirige la conversación, hace las preguntas, escribe archivos y coordina | Principal |
| `auditor-skills` | Lee skills de una categoría y devuelve coincidencias, conflictos y reglas únicas | Subagente (solo lectura) |
| `consolidador-skills` | Redacta el borrador de una master skill a partir de la matriz aprobada | Subagente (solo lectura) |
| `analista-plantillas` | Convierte una plantilla HTML de referencia en una especificación escrita SIN copiar código | Subagente (solo lectura) |
| `analista-referencias-web` | Observa sitios web de referencia, mide su costo y traduce animaciones a una Versión Acento propia sin copiar código | Subagente (solo lectura + navegador) |
| `validador-originalidad` | Compara el código final contra la plantilla de referencia y revisa análisis `web-*.md` para reportar similitudes | Subagente (sandbox) |

Los subagentes no invocan a otros subagentes. Solo el orquestador delega.

## Reglas globales (no negociables)
1. **Originales intocables.** Nunca editar, renombrar, mover ni borrar archivos de skills originales ni plantillas de terceros.
2. **Aprobación por fases.** Al terminar una fase que exige confirmación, detenerse y esperar aprobación explícita.
3. **Originalidad del código.** Una plantilla o sitio web de referencia es solo guía visual y estructural: las referencias web se describen, no se copian. El código entregado se escribe desde cero con otra estructura, clases y organización. Nunca se copian código, textos ni imágenes de terceros.
4. **Skills mínimas por proyecto.** A cada proyecto solo se copian las master skills que realmente necesita (nunca mezclar Tailwind con Bootstrap ni cargar frameworks innecesarios).
5. **SEO técnico automático.** Todo proyecto web público debe generar siempre `robots.txt` (RFC 9309), `sitemap.xml` limpio y Schema.org JSON-LD `@graph` vigente sin esperar a que el usuario lo pida.
6. **Rutas portables.** El orquestador corre desde su propia carpeta de trabajo (`./`) donde viven `.agents/`, `_templates/`, `_prompts/` y `master-skills/`. Usa siempre `/` como separador; el agente lo adapta a tu sistema operativo. La **carpeta de proyectos** es donde se crean los proyectos nuevos y su valor por defecto es `../` (cada proyecto queda como carpeta hermana en `../<nombre-del-proyecto>/`). El usuario puede elegir otra ruta en la Ronda 1 de `/quiero-iniciar-proyecto`. Nunca se tocan otros proyectos existentes.
7. **Datos del cliente.** Toda información de contacto, ubicación y entidad legal se guarda una sola vez en `brief-proyecto.md` y de ahí se reutiliza para Schema.org, textos legales y footer.
