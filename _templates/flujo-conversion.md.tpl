# Flujo de conversión y medición: {{nombre_comercial}}

- **ultima_actualizacion:** `{{fecha}}`
- **estado:** `borrador` *(valores permitidos: `borrador` | `aprobado`)*
- **fuente_base_de_verdad:** `base-de-verdad/empresa.md`

> **Leyenda de etiquetas obligatorias:**
> - `[confirmado]` — dato o canal validado en `base-de-verdad/empresa.md` o `brief-proyecto.md`.
> - `[inferido]` — recorrido, CTA o evento propuesto por `estratega-ia`; requiere aprobación del usuario.
> - `[pendiente]` — destino de datos, integración o meta faltante por definir.
> - `[por confirmar con el cliente]` — promesa, garantía, tiempo de respuesta o cifra sin respaldo verificable.

---

## 1. Recorrido del visitante por segmento

| Segmento | Cómo llega | Qué decide en el sitio | Objeciones principales | Cómo se resuelven con hechos | Acción esperada | Estado |
|---|---|---|---|---|---|---|
| {{segmento_1}} | {{canales}} | {{criterios_decision}} | {{objeciones}} | {{respuesta_verificable}} | {{accion_esperada}} | [confirmado / inferido / pendiente] |
| {{segmento_2}} | {{canales}} | {{criterios_decision}} | {{objeciones}} | {{respuesta_verificable}} | {{accion_esperada}} | [confirmado / inferido / pendiente] |

---

## 2. CTAs por página

| Página / URL | CTA principal | Destino CTA principal | CTA secundario | Destino CTA secundario | Estado |
|---|---|---|---|---|---|
| `/` (Home) | {{cta_principal}} | {{url_o_canal}} | {{cta_secundario}} | {{url_o_canal}} | [confirmado / inferido / pendiente] |
| `/servicios/{{slug}}/` | {{cta_principal}} | {{url_o_canal}} | {{cta_secundario}} | {{url_o_canal}} | [confirmado / inferido / pendiente] |
| `/contacto/` | {{cta_principal}} | {{url_o_canal}} | {{cta_secundario}} | {{url_o_canal}} | [confirmado / inferido / pendiente] |

---

## 3. Formularios y captura de datos

| Formulario | Página(s) | Campos mínimos solicitados | Correo o endpoint destino | Microcopy de privacidad y expectativa de respuesta | Estado |
|---|---|---|---|---|---|
| {{nombre_formulario}} | {{pagina_url}} | {{campos_minimos}} | {{destino_desde_empresa_md}} | {{microcopy_y_enlace_habeas_data}} | [confirmado / inferido / pendiente] |

---

## 4. Integraciones y CRM

| Flujo | CRM o herramienta | Destino de los datos | Regla operativa / fallback | Estado | Fuente |
|---|---|---|---|---|---|
| Formulario de contacto | {{crm_o_correo}} | {{destino}} | {{fallback_si_falla_api}} | [confirmado / inferido / pendiente] | {{fuente}} |
| Agendamiento | {{calendario_o_na}} | {{destino}} | {{regla}} | [confirmado / inferido / pendiente] | {{fuente}} |
| Newsletter / Ventas | {{herramienta_o_na}} | {{destino}} | {{regla}} | [confirmado / inferido / pendiente] | {{fuente}} |

---

## 5. Plan de eventos de medición (`master-tracking`)

> **Reglas técnicas obligatorias:** nombres en `snake_case`, valores UTM en `kebab-case`, disparo exclusivo tras **éxito confirmado** (respuesta HTTP 2xx, callback oficial o pedido completado; nunca en clic simple de `submit`), Consent Mode v2 en `denied` por defecto, cero PII en GA4/UTMs y precios con `data-price` numérico + `currency` separada.

| Evento `snake_case` | Mapeo GA4 / Meta | Disparador de éxito confirmado | Parámetros sin PII | Conteo (`Once` / `Every`) | Estado |
|---|---|---|---|---|---|
| {{objeto_accion}} | {{generate_lead / Lead / purchase}} | {{http_2xx / callback / webhook}} | {{parametros_permitidos}} | {{Once / Every}} | [confirmado / inferido / pendiente] |

---

## 6. Riesgos y datos faltantes

- {{objetivos_sin_medicion_formularios_sin_destino_o_datos_pendientes}}
