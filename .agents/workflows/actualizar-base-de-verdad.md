---
description: Actualiza un dato en base-de-verdad/empresa.md con su estado y fuente, registra el historial y lista los archivos del proyecto que podrían quedar desactualizados sin modificarlos por su cuenta.
---

# /actualizar-base-de-verdad

Usa este workflow cada vez que cambie un dato de la empresa (teléfono, correo de formularios, dirección, horarios, precios, servicios, marca, certificaciones o confirmación de un dato `[inferido]`/`[pendiente]`). Nunca edites datos del cliente directo en páginas, footer o Schema sin pasar primero por aquí.

## Paso 1. Recibir y validar el cambio
1. Identifica qué dato de `base-de-verdad/empresa.md` cambia, cuál es el nuevo valor, qué estado le corresponde (`[confirmado]`, `[inferido]` o `[pendiente]`) y cuál es su **fuente** (por ejemplo: `correo del cliente`, `reunión de seguimiento`, `confirmación del autor`).
2. Si el usuario no indicó el nuevo valor o la fuente, haz una única pregunta corta (máximo 2 puntos) antes de editar.
3. Si el dato es una cifra, premio, reseña o garantía sin respaldo, recuérdale marcarlo `[por confirmar con el cliente]` o confirmar la evidencia antes de publicarlo.

## Paso 2. Actualizar `base-de-verdad/empresa.md`
1. Lee `base-de-verdad/empresa.md` en el proyecto activo.
2. Actualiza únicamente la fila o ficha correspondiente con:
   - Nuevo **Valor**.
   - Nuevo **Estado** (`[confirmado]`, `[inferido]` o `[pendiente]`).
   - Nueva **Fuente**.
3. Actualiza `ultima_actualizacion` en la cabecera con la fecha actual (`YYYY-MM-DD`).
4. Agrega una nueva fila en `## 12. Historial de cambios` con `Fecha | Cambio | Fuente | Quién`.

## Paso 3. Detectar archivos potencialmente desactualizados (solo listar)
Revisa qué artefactos del proyecto consumen el dato cambiado y arma una lista concreta según lo que exista en el proyecto:
- `seo/datos-schema.md` (si cambió nombre comercial, razón social, NIT, dirección, coordenadas, teléfonos, redes, horarios o rango de precios).
- `brief-proyecto.md` (si cambió el correo destino de formularios, integraciones, idiomas o fichas de servicio reflejadas en páginas).
- Componentes o páginas en `desarrollo/` (footer, cabecera, página de contacto, fichas de servicio, precios, enlaces de WhatsApp).
- Textos legales (política de privacidad, aviso legal, tratamiento de datos / Habeas Data).
- Copy comercial o artículos en `contenido/` o `desarrollo/`.

**Regla estricta:** **NO reescribas ninguno de esos archivos por tu cuenta.**

## Paso 4. Respuesta al usuario
Entrega un resumen corto (máximo 10 líneas) indicando:
1. Qué dato se actualizó en `base-de-verdad/empresa.md` y qué entrada se añadió al historial.
2. La lista exacta de archivos del proyecto que podrían haber quedado desactualizados.
3. Pregunta explícita: *"¿Quieres que actualice alguno de estos archivos ahora o revisamos primero otro cambio?"*
