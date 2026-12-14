# Auditoría de Calidad Web: {{nombre_proyecto}}

- **Fecha:** {{YYYY-MM-DD}}
- **URL auditada:** {{http://localhost:...}}
- **Perfil de evaluación:** {{comercial | awwwards}}
- **Veredicto:** {{LISTO PARA ENTREGA | APROBADO CON MEJORAS RECOMENDADAS | BLOQUEADO POR P0}}
- **Puntuación global:** {{X.X}} / 10

> **Nota de evidencia:** todas las métricas y hallazgos provienen de inspección directa, navegador y herramientas deterministas locales. Lo no medible en el entorno figura como `no ejecutado` o `no medido`.

---

## 1. Desglose de puntuación (Perfil: {{comercial | awwwards}})

| Criterio | Peso | Nota (0–10) | Ponderado | Observación clave |
|---|---:|---:|---:|---|
| {{Criterio 1}} | {{%}} | {{}} | {{}} | {{}} |
| {{Criterio 2}} | {{%}} | {{}} | {{}} | {{}} |
| {{Criterio 3}} | {{%}} | {{}} | {{}} | {{}} |
| {{Criterio 4}} | {{%}} | {{}} | {{}} | {{}} |
| {{Criterio 5 (si aplica)}} | {{%}} | {{}} | {{}} | {{}} |
| **Total** | **100%** | — | **{{X.X}}** | — |

---

## 2. Herramientas automáticas (sin coste de API)

| Herramienta | Estado | Hallazgos críticos/serios | Resumen |
|---|---|---|---|
| `impeccable detect` (código y/o URL) | {{ejecutado | no ejecutado}} | {{N}} | {{resumen o motivo}} |
| `@axe-core/cli` (WCAG 2.2 AA) | {{ejecutado | no ejecutado}} | {{N}} | {{resumen o motivo}} |
| Métricas navegador (`LCP` / `CLS` / `INP` / `JS KB`) | {{medido | parcial | no medido}} | — | {{valores observados}} |

---

## 3. Checklist rápido de verificación

| Bloque | Estado | Notas |
|---|---|---|
| Above-the-fold y primer CTA inmediato (desktop + móvil) | {{OK | Fallo | No comprobado}} | {{}} |
| Responsive sin desborde (`320 / 390 / 768 / 1024 / 1440`) y targets `≥44px` | {{OK | Fallo | No comprobado}} | {{}} |
| Coherencia con `diseno/DESIGN.md` y cero clichés AI-slop | {{OK | Fallo | No aplica}} | {{}} |
| Teclado (`:focus-visible`), `prefers-reduced-motion` y visibilidad sin JS | {{OK | Fallo | No comprobado}} | {{}} |
| Página `404`, enlaces activos e imágenes válidas | {{OK | Fallo | No comprobado}} | {{}} |
| SEO técnico (`robots.txt`, `sitemap.xml`, JSON-LD, `og:image`, `<h1>` único) | {{OK | Fallo | No comprobado}} | {{}} |
| Copy real sin placeholders ni `[por confirmar con el cliente]` | {{OK | Fallo | No comprobado}} | {{}} |
| Tracking / Consent Mode v2 (si aplica en brief) | {{OK | Fallo | No aplica}} | {{}} |

---

## 4. Hallazgos priorizados (P0 / P1 / P2)

| ID | Prioridad | Área | Archivo / Sección | Qué ocurre y cómo corregirlo |
|---|---|---|---|---|
| Q1 | {{P0 | P1 | P2}} | {{UI / WCAG / CRO / SEO / Perf / Copy}} | {{ruta o sección}} | {{descripción concreta y acción}} |

---

## 5. Top 3 mejoras de mayor impacto
1. **{{Acción 1}}:** {{por qué es prioritaria y qué mejora}}
2. **{{Acción 2}}:** {{por qué es prioritaria y qué mejora}}
3. **{{Acción 3}}:** {{por qué es prioritaria y qué mejora}}

---

## 6. Validación complementaria de originalidad
- **Estado de `validador-originalidad`:** {{pendiente | ejecutado: APROBADO / APROBADO CON OBSERVACIONES / RECHAZADO}} *(obligatorio si hubo plantilla de terceros, `referencias/analisis/web-*.md`, `contenido/copy-por-pagina.md` o `seo/analisis-competencia.md`)*.
