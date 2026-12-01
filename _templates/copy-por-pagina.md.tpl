# Copy por página: {{nombre_comercial}}

- **ultima_actualizacion:** `{{fecha}}`
- **estado:** `borrador` *(valores permitidos: `borrador` | `aprobado`)*
- **idioma_original:** `{{es-CO}}`
- **versiones_idioma:** `{{ninguna | lista con responsable de traducción desde base-de-verdad/empresa.md}}`
- **fuente_base_de_verdad:** `base-de-verdad/empresa.md`

> **Leyenda de etiquetas obligatorias:**
> - `[confirmado]` — texto basado 100% en hechos verificados de `base-de-verdad/empresa.md`.
> - `[inferido]` — formulación editorial propuesta dentro del alcance real del negocio; requiere aprobación.
> - `[pendiente]` — bloque dependiente de un dato aún no entregado por el cliente.
> - `[por confirmar con el cliente]` — toda cifra, testimonio, precio, premio, certificación o garantía sin respaldo verificable; **debe resolverse antes del lanzamiento**.

---

## 1. Guía editorial y voz de marca (desde `base-de-verdad/empresa.md`)

| Atributo | Definición | Estado | Fuente |
|---|---|---|---|
| Tono de voz | {{tono_voz}} | [confirmado / inferido / pendiente] | `base-de-verdad/empresa.md` |
| Palabras que sí se usan | {{palabras_si}} | [confirmado / inferido / pendiente] | `base-de-verdad/empresa.md` |
| Palabras que no se usan | {{palabras_no}} | [confirmado / inferido / pendiente] | `base-de-verdad/empresa.md` |

---

## 2. Copy por página

> Repite el bloque `### Página X` por cada URL activa de `estrategia/sitemap.md`. El desarrollo toma los textos directamente de aquí; nunca inventar texto de relleno.

### Página 1: {{nombre_pagina}} (`{{url}}`)
- **Objetivo de la página:** {{objetivo_cro_negocio}}
- **Palabra clave principal:** `{{kw_principal}}`
- **Idioma de redacción:** `{{es-CO}}` *(original)* | **Versión(es):** `{{no aplica | /en/ pendiente de traducción por ...}}`

#### Sección 1.1 — {{nombre_seccion_ej_hero}}
- **Mensaje clave:** {{idea_central_de_la_seccion}}
- **Copy propuesto:**
  > {{titular_subtitular_y_parrafos_sin_cliches_ni_datos_inventados}}
- **CTA:** `{{texto_del_boton_o_enlace}}` → `{{destino_url_o_canal}}`

#### Microcopy de formularios *(si aplica en esta página)*
- **Etiquetas y ayuda:** {{labels_y_ayuda_de_campos}}
- **Mensaje de privacidad y respuesta:** {{texto_confianza_habeas_data_y_tiempo_de_respuesta}}
- **Estado de confirmación / error:** {{mensaje_exito_y_mensaje_error_claro}}

#### Enlaces internos
- `{{anchor_text_1}}` → `{{url_interna_1}}` *(propósito)*

#### Preguntas frecuentes reales *(opcional; usar `FAQPage` JSON-LD solo si coinciden palabra por palabra con el HTML visible, sin prometer rich results ni citas IA)*
1. **{{pregunta_real_1}}**
   {{respuesta_real_1}}

---

## 3. Lista de elementos `[por confirmar con el cliente]`

> Todo ítem de esta tabla debe confirmarse (actualizando primero `base-de-verdad/empresa.md` vía `/actualizar-base-de-verdad`) antes del lanzamiento del sitio.

| # | Página | Sección | Afirmación o dato faltante | Marca actual |
|---|---|---|---|---|
| 1 | {{pagina}} | {{seccion}} | {{dato_o_afirmacion}} | `[por confirmar con el cliente]` |
