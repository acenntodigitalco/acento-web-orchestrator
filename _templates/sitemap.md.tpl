# Sitemap del sitio: {{nombre_comercial}}

- **ultima_actualizacion:** `{{fecha}}`
- **estado:** `borrador` *(valores permitidos: `borrador` | `aprobado`)*
- **fuente_base_de_verdad:** `base-de-verdad/empresa.md`

> **Leyenda de etiquetas obligatorias:**
> - `[confirmado]` — página, servicio o regla confirmada en `base-de-verdad/empresa.md` o `brief-proyecto.md`.
> - `[inferido]` — propuesta arquitectónica sugerida por `estratega-ia`; requiere aprobación del usuario.
> - `[pendiente]` — definición o recurso faltante por confirmar.
> - `[por confirmar con el cliente]` — dato comercial, cobertura o alcance sin respaldo verificable.

---

## 1. Convención de URLs e idiomas

| Regla | Definición | Estado | Fuente |
|---|---|---|---|
| Idioma principal | {{es-CO}} | [confirmado / inferido / pendiente] | {{fuente}} |
| Idiomas adicionales | {{ninguno / lista}} | [confirmado / inferido / pendiente] | {{fuente}} |
| Estructura de URLs | Minúsculas, guiones medios, sin tildes, separador `/` (prefijo `/<lang>/` si hay idiomas adicionales) | [confirmado / inferido] | `estratega-ia` |
| Estrategia `hreflang` | {{no aplica / pares equivalentes por idioma}} | [confirmado / inferido / pendiente] | {{fuente}} |

---

## 2. Mapa jerárquico del sitio

```text
/ (Home)
├── /quienes-somos/
├── /servicios/
│   ├── /servicios/{{servicio-1}}/
│   └── /servicios/{{servicio-2}}/
├── /proyectos/
├── /blog/
│   └── /blog/categoria/{{categoria-1}}/
├── /agendar/
├── /contacto/
└── /politica-tratamiento-datos/
```

---

## 3. Detalle de páginas

| # | Página | Nivel | URL propuesta | Idioma(s) | Propósito de negocio | Segmento(s) del público | Estado |
|---|---|---|---|---|---|---|---|
| 1 | Home | Nivel 1 | `/` | {{es-CO}} | {{proposito_home}} | {{segmentos}} | [confirmado / inferido / pendiente] |
| 2 | Quiénes somos | Nivel 1 | `/quienes-somos/` | {{es-CO}} | {{proposito_quienes_somos}} | {{segmentos}} | [confirmado / inferido / pendiente] |
| 3 | Servicios (listado) | Nivel 1 | `/servicios/` | {{es-CO}} | {{proposito_servicios}} | {{segmentos}} | [confirmado / inferido / pendiente] |
| 4 | Servicio individual: {{nombre_servicio_1}} | Nivel 2 | `/servicios/{{slug_servicio_1}}/` | {{es-CO}} | {{proposito_servicio_1}} | {{segmento_objetivo}} | [confirmado / inferido / pendiente] |
| 5 | Blog y categorías | Nivel 1 / 2 | `/blog/` y `/blog/categoria/{{slug}}/` | {{es-CO}} | {{proposito_blog}} | {{segmentos}} | [confirmado / inferido / pendiente] |
| 6 | Proyectos o casos | Nivel 1 | `/proyectos/` | {{es-CO}} | {{proposito_proyectos}} | {{segmentos}} | [confirmado / inferido / pendiente] |
| 7 | Contacto | Nivel 1 | `/contacto/` | {{es-CO}} | {{proposito_contacto}} | {{todos}} | [confirmado / inferido / pendiente] |
| 8 | Agendamiento | Nivel 1 | `/agendar/` | {{es-CO}} | {{proposito_agendamiento}} | {{segmentos}} | [confirmado / inferido / pendiente] |
| 9 | Páginas legales (Tratamiento de datos / Privacidad) | Nivel 1 | `/politica-tratamiento-datos/` | {{es-CO}} | {{proposito_legal}} | {{todos}} | [confirmado / inferido / pendiente] |

### Páginas descartadas (`No aplica`)
| Página evaluada | Motivo de exclusión | Estado |
|---|---|---|
| {{pagina_descartada}} | {{motivo}} | [confirmado / inferido] |

---

## 4. Riesgos y páginas por confirmar

- {{riesgos_de_paginas_sin_proposito_o_datos_pendientes}}
