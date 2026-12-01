# Mapa de palabras clave: {{nombre_comercial}}

- **ultima_actualizacion:** `{{fecha}}`
- **estado:** `borrador` *(valores permitidos: `borrador` | `aprobado`)*
- **fuente_base_de_verdad:** `base-de-verdad/empresa.md`
- **fuente_estrategia:** `estrategia/sitemap.md`

> **Leyenda de etiquetas obligatorias:**
> - `[confirmado]` — palabra clave o dato entregado por el cliente o respaldado por herramienta real.
> - `[inferido]` — agrupación, intención o variante semántica propuesta por `redactor-seo-copy`.
> - `[pendiente]` — dato que requiere validación o aporte del cliente.
> - `[por confirmar con el cliente]` — término ligado a un servicio, cobertura o promesa aún no respaldada.
> - **`volumen no verificado`** — etiqueta obligatoria cuando no exista exportación real de una herramienta de palabras clave; nunca inventar cifras de búsqueda.

---

## 1. Agrupación por intención y tema

| Cluster / Tema | Intención de búsqueda | Palabra clave | Volumen | Estado | Fuente |
|---|---|---|---|---|---|
| {{tema_1}} | {{comercial / transaccional / informacional / local}} | {{keyword_1}} | {{volumen_real o "volumen no verificado"}} | [confirmado / inferido / pendiente] | {{fuente}} |

---

## 2. Asignación por página (sin canibalización)

> **Regla anti-canibalización:** ninguna palabra clave principal puede repetirse en dos páginas distintas del sitemap.

| # | Página | URL (`sitemap.md`) | Palabra clave principal (única) | Palabras clave secundarias | Estado |
|---|---|---|---|---|---|
| 1 | Home | `/` | {{kw_principal_home}} | {{kws_secundarias}} | [confirmado / inferido / pendiente] |
| 2 | {{pagina_2}} | `{{url_2}}` | {{kw_principal_2}} | {{kws_secundarias}} | [confirmado / inferido / pendiente] |

---

## 3. Metadatos propuestos (`Title`, `Meta Description` y `H1`)

| Página | URL | Title propuesto (~50–60 car.) | Meta description propuesta (~140–155 car.) | H1 propuesto | Estado |
|---|---|---|---|---|---|
| Home | `/` | {{title_home}} | {{meta_home}} | {{h1_home}} | [confirmado / inferido / pendiente] |
| {{pagina_2}} | `{{url_2}}` | {{title_2}} | {{meta_2}} | {{h1_2}} | [confirmado / inferido / pendiente] |

---

## 4. Pendientes y observaciones SEO

- {{canibalizaciones_detectadas_palabras_faltantes_o_aclaraciones}}
