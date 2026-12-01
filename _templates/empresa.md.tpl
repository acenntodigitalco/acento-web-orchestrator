# Base de verdad de la empresa: {{nombre_comercial}}

- **version:** `1.0`
- **ultima_actualizacion:** `{{fecha}}`
- **estado:** `borrador` *(valores permitidos: `borrador` | `aprobada`)*

> **Leyenda de estados (etiquetas obligatorias):**
> - `[confirmado]` — dato dicho o entregado directamente por el cliente o el autor.
> - `[inferido]` — dato deducido por el agente a partir de lo contado; requiere confirmación explícita antes de publicarse.
> - `[pendiente]` — dato faltante; nunca se inventa ni se publica.
>
> **Regla de trazabilidad:** cada dato debe indicar su `Fuente`. Nunca se inventan cifras, premios, testimonios, certificaciones ni direcciones. Todo cambio posterior se realiza con `/actualizar-base-de-verdad`.

---

## 1. Identidad

| Dato | Valor | Estado | Fuente |
|---|---|---|---|
| Nombre comercial | {{nombre_comercial}} | [confirmado / inferido / pendiente] | {{fuente}} |
| Razón social | {{razon_social}} | [confirmado / inferido / pendiente] | {{fuente}} |
| NIT (o identificación fiscal equivalente) | {{nit}} | [confirmado / inferido / pendiente] | {{fuente}} |
| Tipo de organización | {{empresa local / tienda / persona / servicio profesional / sin ánimo de lucro}} | [confirmado / inferido / pendiente] | {{fuente}} |
| Año de fundación | {{anio_fundacion}} | [confirmado / inferido / pendiente] | {{fuente}} |
| Fundadores o representantes | {{fundadores_representantes}} | [confirmado / inferido / pendiente] | {{fuente}} |

---

## 2. Qué hace

| Dato | Valor | Estado | Fuente |
|---|---|---|---|
| Descripción general del negocio | {{descripcion_general}} | [confirmado / inferido / pendiente] | {{fuente}} |
| Categoría o sector | {{sector}} | [confirmado / inferido / pendiente] | {{fuente}} |

### Fichas de servicios o productos
> Estas fichas alimentan directamente las páginas individuales de servicios o categorías de producto y su copy comercial. Duplica el bloque por cada servicio o línea principal.

#### Servicio / producto 1: {{nombre_servicio}}

| Dato | Valor | Estado | Fuente |
|---|---|---|---|
| Nombre | {{nombre_servicio}} | [confirmado / inferido / pendiente] | {{fuente}} |
| Para quién es | {{para_quien}} | [confirmado / inferido / pendiente] | {{fuente}} |
| Qué incluye | {{que_incluye}} | [confirmado / inferido / pendiente] | {{fuente}} |
| Proceso (paso a paso) | {{proceso}} | [confirmado / inferido / pendiente] | {{fuente}} |
| Diferencial frente a otras opciones | {{diferencial}} | [confirmado / inferido / pendiente] | {{fuente}} |

---

## 3. Problemas que resuelve y propuesta de valor

| Dato | Valor | Estado | Fuente |
|---|---|---|---|
| Problema principal del cliente | {{problema_principal}} | [confirmado / inferido / pendiente] | {{fuente}} |
| Problemas secundarios que resuelve | {{problemas_secundarios}} | [confirmado / inferido / pendiente] | {{fuente}} |
| Propuesta de valor principal | {{propuesta_valor}} | [confirmado / inferido / pendiente] | {{fuente}} |
| Diferenciales clave del negocio | {{diferenciales}} | [confirmado / inferido / pendiente] | {{fuente}} |
| Afirmaciones que requieren prueba (`[por confirmar con el cliente]`) | {{afirmaciones_por_confirmar}} | [pendiente] | {{fuente}} |

---

## 4. Público objetivo

> Define entre 2 y 4 segmentos principales. Todo dato deducido por el agente queda como `[inferido]` hasta que el cliente lo confirme.

### Segmento 1: {{nombre_segmento_1}}

| Dato | Valor | Estado | Fuente |
|---|---|---|---|
| Quién es | {{quien_es}} | [confirmado / inferido / pendiente] | {{fuente}} |
| Necesidades principales | {{necesidades}} | [confirmado / inferido / pendiente] | {{fuente}} |
| Intereses | {{intereses}} | [confirmado / inferido / pendiente] | {{fuente}} |
| Objeciones frecuentes al comprar | {{objeciones}} | [confirmado / inferido / pendiente] | {{fuente}} |
| Lenguaje y expresiones que usa | {{lenguaje}} | [confirmado / inferido / pendiente] | {{fuente}} |
| Cómo llega al negocio | {{como_llega}} | [confirmado / inferido / pendiente] | {{fuente}} |

### Segmento 2: {{nombre_segmento_2}}

| Dato | Valor | Estado | Fuente |
|---|---|---|---|
| Quién es | {{quien_es}} | [confirmado / inferido / pendiente] | {{fuente}} |
| Necesidades principales | {{necesidades}} | [confirmado / inferido / pendiente] | {{fuente}} |
| Intereses | {{intereses}} | [confirmado / inferido / pendiente] | {{fuente}} |
| Objeciones frecuentes al comprar | {{objeciones}} | [confirmado / inferido / pendiente] | {{fuente}} |
| Lenguaje y expresiones que usa | {{lenguaje}} | [confirmado / inferido / pendiente] | {{fuente}} |
| Cómo llega al negocio | {{como_llega}} | [confirmado / inferido / pendiente] | {{fuente}} |

---

## 5. Competidores

| Nombre | URL | Qué hacen bien | Qué hacen mal | Cómo nos diferenciamos | Estado | Fuente |
|---|---|---|---|---|---|---|
| {{competidor_1}} | {{url_1}} | {{que_hacen_bien}} | {{que_hacen_mal}} | {{diferenciacion}} | [confirmado / inferido / pendiente] | {{fuente}} |

> *(Si se analiza en detalle o faltan competidores por identificar, registra los faltantes aquí o en una tabla `Dato | Valor | Estado | Fuente`.)*

---

## 6. Contacto y ubicación

> Campos compatibles con Colombia y otros países. Los campos que no apliquen o no se tengan se marcan `[pendiente]` o "No aplica (confirmado)".

| Dato | Valor | Estado | Fuente |
|---|---|---|---|
| País | {{pais}} | [confirmado / inferido / pendiente] | {{fuente}} |
| Departamento, estado o región | {{departamento_estado_region}} | [confirmado / inferido / pendiente] | {{fuente}} |
| Ciudad | {{ciudad}} | [confirmado / inferido / pendiente] | {{fuente}} |
| Barrio o localidad | {{barrio_localidad}} | [confirmado / inferido / pendiente] | {{fuente}} |
| Dirección | {{direccion}} | [confirmado / inferido / pendiente] | {{fuente}} |
| Código postal | {{codigo_postal}} | [confirmado / inferido / pendiente] | {{fuente}} |
| Coordenadas (lat, lng) | {{coordenadas}} | [confirmado / inferido / pendiente] | {{fuente}} |
| Sedes adicionales | {{sedes}} | [confirmado / inferido / pendiente] | {{fuente}} |
| Teléfonos | {{telefonos}} | [confirmado / inferido / pendiente] | {{fuente}} |
| WhatsApp | {{whatsapp}} | [confirmado / inferido / pendiente] | {{fuente}} |
| **Correo(s) de destino de los formularios** | {{correos_formularios}} | [confirmado / inferido / pendiente] | {{fuente}} |
| Horarios de atención | {{horarios}} | [confirmado / inferido / pendiente] | {{fuente}} |
| Redes sociales (URLs) | {{redes_sociales}} | [confirmado / inferido / pendiente] | {{fuente}} |

---

## 7. Marca

| Dato | Valor | Estado | Fuente |
|---|---|---|---|
| Ruta de la carpeta del manual de marca | {{ruta_manual_marca}} *(usar `/`)* | [confirmado / inferido / pendiente] | {{fuente}} |
| Logo (ruta o disponibilidad) | {{logo}} | [confirmado / inferido / pendiente] | {{fuente}} |
| Colores de marca | {{colores}} | [confirmado / inferido / pendiente] | {{fuente}} |
| Tipografías | {{tipografias}} | [confirmado / inferido / pendiente] | {{fuente}} |
| Tono de voz | {{tono_voz}} | [confirmado / inferido / pendiente] | {{fuente}} |
| Palabras que sí se usan | {{palabras_si}} | [confirmado / inferido / pendiente] | {{fuente}} |
| Palabras que no se usan | {{palabras_no}} | [confirmado / inferido / pendiente] | {{fuente}} |
| Ruta de las imágenes por sección | {{ruta_imagenes_por_seccion}} *(usar `/`)* | [confirmado / inferido / pendiente] | {{fuente}} |

---

## 8. Prueba social y credenciales

> Cada elemento debe indicar si está verificado. Nunca inventar reseñas, cifras, premios ni certificaciones.

| Dato | Valor | Estado | Fuente |
|---|---|---|---|
| Reseñas verificables | {{resenas}} | [confirmado / inferido / pendiente] | {{fuente}} |
| Casos de éxito o portafolio | {{casos}} | [confirmado / inferido / pendiente] | {{fuente}} |
| Certificaciones o habilitaciones | {{certificaciones}} | [confirmado / inferido / pendiente] | {{fuente}} |
| Cifras comprobables (clientes, años, entregas) | {{cifras}} | [confirmado / inferido / pendiente] | {{fuente}} |
| Premios o menciones reales | {{premios}} | [confirmado / inferido / pendiente] | {{fuente}} |

---

## 9. Reglas del negocio

| Dato | Valor | Estado | Fuente |
|---|---|---|---|
| Precios o rangos públicos | {{precios}} | [confirmado / inferido / pendiente] | {{fuente}} |
| Medios de pago aceptados | {{medios_pago}} | [confirmado / inferido / pendiente] | {{fuente}} |
| Envíos y cobertura | {{envios}} | [confirmado / inferido / pendiente] | {{fuente}} |
| Políticas comerciales (cambios, devoluciones, cancelaciones) | {{politicas}} | [confirmado / inferido / pendiente] | {{fuente}} |
| Garantías reales ofrecidas | {{garantias}} | [confirmado / inferido / pendiente] | {{fuente}} |
| Aspectos legales y de datos personales (tratamiento de datos / Habeas Data / privacidad) | {{aspectos_legales_datos}} | [confirmado / inferido / pendiente] | {{fuente}} |

---

## 10. Idiomas del sitio

| Dato | Valor | Estado | Fuente |
|---|---|---|---|
| Idioma principal | {{es-CO}} | [confirmado / inferido / pendiente] | {{fuente}} |
| Idiomas adicionales | {{idiomas_adicionales}} | [confirmado / inferido / pendiente] | {{fuente}} |
| Quién traduce o revisa | {{quien_traduce}} | [confirmado / inferido / pendiente] | {{fuente}} |

---

## 11. Integraciones existentes

| Dato | Valor | Estado | Fuente |
|---|---|---|---|
| CRM actual | {{crm}} | [confirmado / inferido / pendiente] | {{fuente}} |
| Calendario o sistema de citas actual | {{calendario}} | [confirmado / inferido / pendiente] | {{fuente}} |
| Newsletter / email marketing actual | {{newsletter}} | [confirmado / inferido / pendiente] | {{fuente}} |
| Pasarela de pago actual | {{pasarela_pago}} | [confirmado / inferido / pendiente] | {{fuente}} |
| Otras herramientas o automatizaciones | {{otras_integraciones}} | [confirmado / inferido / pendiente] | {{fuente}} |

---

## 12. Historial de cambios

| Fecha | Cambio | Fuente | Quién |
|---|---|---|---|
| {{fecha}} | Creación inicial de `base-de-verdad/empresa.md` desde descubrimiento | Entrevista inicial | orquestador-web |
