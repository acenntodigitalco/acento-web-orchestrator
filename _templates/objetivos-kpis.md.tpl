# Objetivos y KPIs: {{nombre_comercial}}

- **ultima_actualizacion:** `{{fecha}}`
- **estado:** `borrador` *(valores permitidos: `borrador` | `aprobado`)*
- **fuente_base_de_verdad:** `base-de-verdad/empresa.md`

> **Leyenda de etiquetas obligatorias:**
> - `[confirmado]` — objetivo, KPI o meta validada en `base-de-verdad/empresa.md` o `brief-proyecto.md`.
> - `[inferido]` — definición operativa o evento de medición propuesto por `estratega-ia`; requiere aprobación del usuario.
> - `[pendiente]` — meta numérica, canal o dato faltante por definir.
> - `[por confirmar con el cliente]` — compromiso comercial o umbral de desempeño sin respaldo verificable.

---

## 1. Objetivos de negocio del sitio

- **Objetivo principal del sitio:** {{leads | ventas | citas | posicionamiento | otro}} *(fuente: `brief-proyecto.md`)*
- **Resumen estratégico:** {{como_el_sitio_aporta_al_negocio_segun_empresa_md}}

---

## 2. Tabla de KPIs y medición

| Objetivo de negocio | KPI | Definición operativa | Cómo se mide (evento/fuente) | Meta numérica | Estado | Fuente |
|---|---|---|---|---|---|---|
| {{objetivo_1}} | {{kpi_1}} | {{definicion_operativa_1}} | {{evento_snake_case_o_fuente_1}} | {{meta_o_pendiente}} | [confirmado / inferido / pendiente] | {{fuente}} |
| {{objetivo_2}} | {{kpi_2}} | {{definicion_operativa_2}} | {{evento_snake_case_o_fuente_2}} | {{meta_o_pendiente}} | [confirmado / inferido / pendiente] | {{fuente}} |

---

## 3. Criterios de atribución y conteo

- **Éxito confirmado:** toda conversión se registra únicamente tras respuesta HTTP 2xx, callback oficial del formulario/calendario o pedido completado; nunca en un clic simple de `submit` DOM (`master-tracking`).
- **Regla de conteo (`Once` vs. `Every`):** `Once` (una por sesión/clic) para leads, formularios y citas; `Every` (todas) para compras y transacciones.
- **Privacidad:** Consent Mode v2 en `denied` por defecto y cero PII en GA4 o parámetros UTM.

---

## 4. Riesgos y datos faltantes

- {{objetivos_sin_forma_de_medirse_o_metas_pendientes}}
