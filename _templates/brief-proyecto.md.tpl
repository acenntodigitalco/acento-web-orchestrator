# Brief del proyecto: {{nombre_proyecto}}

Fecha de creación: {{fecha}}
Estado: en arranque

## 1. Resumen
- **Tipo de sitio:** {{tienda online | corporativo o de servicios | landing de campaña | portafolio | otro}}
- **Modo del proyecto:** {{Express | Completo}}
- **Tecnología:** {{astro | wordpress | wordpress + woocommerce | headless wordpress (astro + wp) | plugin wordpress}} ({{base: block theme | tema propio | divi 5 | otro}})
- **Sistema de estilos:** {{CSS nativo (Web Platform First) | Tailwind v4 | Bootstrap 5}}
- **Descripción corta del proyecto:** {{descripcion_corta}}

## 2. Base de verdad de la empresa
- **Fuente única de datos de negocio, identidad, contacto y marca:** [`base-de-verdad/empresa.md`](base-de-verdad/empresa.md)
- **Estado de la base de verdad:** {{borrador | aprobada}}
- **Regla:** ningún dato factual del cliente se duplica aquí. Toda actualización posterior pasa primero por `/actualizar-base-de-verdad`.

## 3. Objetivos del sitio y KPIs
- **Objetivo principal:** {{leads | ventas | citas | posicionamiento | otro}}

| KPI | Aplica | Meta numérica | Cómo se mide |
|---|---|---|---|
| Formularios enviados | {{sí/no}} | {{meta o pendiente}} | {{GA4 / GTM / webhook}} |
| Clics a WhatsApp | {{sí/no}} | {{meta o pendiente}} | {{evento dataLayer / píxel}} |
| Citas agendadas | {{sí/no}} | {{meta o pendiente}} | {{calendario / confirmación}} |
| Ventas | {{sí/no}} | {{meta o pendiente}} | {{WooCommerce / pasarela / GA4}} |
| Ingresos | {{sí/no}} | {{meta o pendiente}} | {{ecommerce / facturación}} |
| Posiciones SEO | {{sí/no}} | {{meta o pendiente}} | {{Search Console / tracking}} |

## 4. Estructura de páginas
> Las fichas individuales de servicios en `base-de-verdad/empresa.md` alimentan las páginas individuales de servicio.

| # | Página | Aplica | Propósito | Contenido listo | Notas |
|---|---|---|---|---|---|
| 1 | Home | {{sí/no}} | {{}} | {{sí/no}} | {{}} |
| 2 | Quiénes somos | {{sí/no}} | {{}} | {{sí/no}} | {{}} |
| 3 | Servicios (listado) | {{sí/no}} | {{}} | {{sí/no}} | {{}} |
| 4 | Página individual por cada servicio | {{sí/no}} | {{}} | {{sí/no}} | {{listar servicios o referencia a empresa.md}} |
| 5 | Blog y categorías | {{sí/no}} | {{}} | {{sí/no}} | {{}} |
| 6 | Proyectos o casos | {{sí/no}} | {{}} | {{sí/no}} | {{}} |
| 7 | Contacto | {{sí/no}} | {{}} | {{sí/no}} | {{}} |
| 8 | Agendamiento | {{sí/no}} | {{}} | {{sí/no}} | {{}} |

## 5. Integraciones y funciones del proyecto

| Flujo | CRM o sistema | Destino de los datos | Notas |
|---|---|---|---|
| Formulario de contacto | {{sistema / correo directo / CRM}} | {{correo(s) o endpoint de destino}} | {{}} |
| Newsletter | {{sistema / no aplica}} | {{lista o etiqueta}} | {{}} |
| Calendario | {{sistema / no aplica}} | {{calendario / notificación}} | {{}} |
| Ventas | {{WooCommerce / pasarela / WhatsApp / CRM}} | {{sistema de pedidos o registro}} | {{}} |

- **Decisión sobre PWA:** {{Sí | No}}
- **Justificación de PWA:** {{por qué se necesita o por qué se descarta (recomendado No salvo caso claro de uso recurrente offline/instalable)}}
- **Funciones adicionales:** {{lista: CRO/conversión, dashboard, webhooks, multi-idioma, login de clientes, tracking (GA4, GTM, Google Ads, Meta Pixel/CAPI, Consent Mode v2), detalles de tienda online (variaciones, envíos, impuestos, cupones)}}

## 6. Idiomas
- **Idioma principal:** {{es-CO}}
- **Idiomas adicionales:** {{ninguno | lista}}
- **Quién traduce:** {{cliente | equipo | pendiente | no aplica}}
- **Implementación `hreflang`:** {{sí/no}}

## 7. SEO y GEO/AEO
- **Palabras clave principales:** {{}}
- **Palabras clave secundarias:** {{}}
- **Ciudad o región objetivo:** {{}}
- **Nuevo o rediseño (URL actual):** {{}}
- **Política bots IA (entrenamiento vs. búsqueda):** {{búsqueda IA permitida; entrenamiento según decisión del cliente}}

## 8. Materiales y referencias
- **Entregados por el cliente:** {{figma, png, jpg, html, html5}}
- **Plantillas de terceros (solo referencia):** {{nombre, origen, qué le gustó al cliente}}
- **Regla de originalidad:** el código final se escribe desde cero. Ninguna línea de la plantilla se reutiliza.
- **Competencia o inspiración:** {{}}

## 9. Referencias de animación
- **Objetivo de conversión del sitio:** {{leads | WhatsApp | reservas | portafolio personal}}
- **Presupuesto de animación:** {{mínimo | moderado | destacado}}
- **Justificación de WebGL / 3D (solo si aplica):** {{ninguna | justificación escrita + carga diferida + alternativa estática}}

| # | URL de referencia | Análisis | Animación aprobada (idea) | Página destino | Implementación prevista | Presupuesto |
|---|---|---|---|---|---|---|
| 1 | {{url}} | `referencias/analisis/web-{{slug}}.md` | {{efecto en palabras propias}} | {{Home / Servicios / otra}} | {{CSS/WAAPI / GSAP}} | {{mínimo / moderado / destacado}} |

## 10. Fases y aprobaciones
> **Nota de flujo:** las fases 1–4 preparan estrategia, copy y sistema visual (`diseno/DESIGN.md`); las fases 5–6 cubren construcción + edición visual (`/editar-visual`) y QA integral (`/auditar-web` + `validador-originalidad`).

| Fase | Estado | Fecha de aprobación | Quién aprobó |
|---|---|---|---|
| Descubrimiento | {{pendiente / en borrador / aprobada}} | {{fecha o pendiente}} | {{nombre o pendiente}} |
| Estrategia | {{pendiente / en curso / aprobada}} | {{fecha o pendiente}} | {{nombre o pendiente}} |
| Contenido | {{pendiente / en curso / aprobada}} | {{fecha o pendiente}} | {{nombre o pendiente}} |
| Sistema Visual (`diseno/DESIGN.md`) | {{pendiente / en borrador / aprobada}} | {{fecha o pendiente}} | {{nombre o pendiente}} |
| QA Integral (`docs/auditoria-calidad.md`) | {{pendiente / en curso / aprobada}} | {{fecha o pendiente}} | {{nombre o pendiente}} |

## 11. Entrega
- **GitHub:** {{sí/no, repo, cuenta, visibilidad (público/privado)}}
- **Inclusión de `base-de-verdad/` en Git:** {{excluida en .gitignore por defecto | incluida por decisión explícita en repo privado}}
- **Dominio y hosting:** {{}}
- **Fecha objetivo:** {{}}

## 12. Pendientes
{{lista de datos marcados PENDIENTE}}

## 13. Decisiones tomadas
{{registro corto: fecha, decisión}}
