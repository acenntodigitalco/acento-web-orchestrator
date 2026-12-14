---
description: Define el sistema visual del proyecto en diseno/DESIGN.md usando tokens OKLCH, modo de superficie, dirección estética y presupuestos CWV antes de programar en desarrollo/.
---

# /definir-diseno

Ejecuta este workflow como **Fase 4 (Sistema Visual)** antes de escribir código en `desarrollo/`, tomando como base la estrategia, los copys aprobados y las referencias del proyecto.

## Paso 1. Verificar precondiciones
Lee en el proyecto activo:
1. `base-de-verdad/empresa.md` (identidad visual existente, paleta, tipografía y tono de marca).
2. `brief-proyecto.md` (stack, sistema de estilos, objetivo de conversión, presupuesto de animación y referencias).
3. Si existen: `estrategia/sitemap.md`, `estrategia/flujo-conversion.md`, `contenido/copy-por-pagina.md` y `referencias/analisis/*.md`.

Si el proyecto está en modo **`Completo`** y faltan las aprobaciones de `Descubrimiento`, `Estrategia` o `Contenido`, avisa primero qué aprobación falta antes de cerrar el sistema visual. En modo **`Express`**, puedes ejecutarlo justo tras aprobar sitemap y copy.

## Paso 2. Recoger decisiones visuales faltantes (máximo 1 ronda de 4 preguntas)
No repitas lo ya definido en `base-de-verdad/empresa.md` o `brief-proyecto.md`. Pregunta solo lo que falte:
1. **Modo de superficie principal:** `Persuade` (landing/marketing), `Operate` (app/panel), `Read` (editorial/blog) o `Experience` (narrativa inmersiva bajo justificación).
2. **Dirección visual / material:** si el cliente **no** entregó plantilla ni referencias, ofrece elegir entre direcciones curadas adaptadas a su marca (prohibido copiar identidades ajenas):
   - **Comercial Directo Alto Contraste** *(leads/WhatsApp rápidos, jerarquía nítida y prueba social clara)*
   - **Editorial Confianza** *(servicios profesionales, tipografía protagonista y ritmo de lectura pausado)*
   - **Minimalista Técnico** *(B2B/software/ingeniería, precisión reticular y superficies limpias)*
   - **Hospitalidad / Artesanal Cálida** *(turismo, gastronomía o marcas locales con fotografía protagónica)*
   - **Catálogo Moderno E-commerce** *(fichas escaneables, variantes claras y fricción mínima al carrito)*
   - **Showcase Insignia (Awwwards)** *(solo si se busca candidatura: dirección de arte marcada, tipografía expresiva y 1–2 animaciones firma a 60fps sin perder conversión ni CWV)*
3. **Tema y luz:** ¿tema claro, oscuro tonal desaturado o dual?
4. **Restricciones de marca obligatorias:** colores hex/pantone existentes del cliente (para convertirlos a OKLCH verificando contraste AA), fuentes corporativas o elementos que deban conservarse sí o sí.

Espera la respuesta del usuario si hubo preguntas pendientes.

## Paso 3. Generar `<proyecto>/diseno/DESIGN.md`
1. Crea `<proyecto>/diseno/DESIGN.md` rellenando `_templates/DESIGN.md.tpl` según `master-ux-ui`:
   - Convierte colores de marca del cliente a **OKLCH en 3 capas** (`Primitive → Semantic → Component`) y verifica contraste **WCAG 2.2 AA** (`≥4.5:1` texto normal, `≥3:1` texto grande y UI). Si un color de marca falla contraste como texto o botón, ajusta la variante semántica manteniendo el color original solo en acentos no críticos y documéntalo.
   - Define pares obligatorios `superficie / -foreground`, 1–2 familias tipográficas, escala discreta `rem` base `4px`, mecanismo único de elevación (borde O sombra), radios acordes al modo de superficie y presupuesto de movimiento (`master-animaciones`).
   - Etiqueta todo valor observado del cliente como `observed` o `inferred`, y toda decisión nueva como `proposed`.
2. **Nota para `/editar-visual`:** si el proyecto usará Impeccable Live Mode en local, deja constancia en `diseno/DESIGN.md` (o crea un enlace/copia mínima sincronizada en la raíz del proyecto solo si la herramienta local requiere `DESIGN.md` en raíz).
3. Actualiza `brief-proyecto.md` (`## 10. Fases y aprobaciones` → fila `Sistema Visual (DESIGN.md)` como `en borrador` o `aprobada` según corresponda).

## Paso 4. Puerta de aprobación
- **Modo `Completo`:** presenta un resumen claro (paleta OKLCH y contrastes, tipografía, modo de superficie, dirección estética y reglas clave de componentes) y **DETENTE** pidiendo **aprobación explícita (Aprobación 4 — Diseño)** antes de empezar a programar en `desarrollo/`.
- **Modo `Express`:** muestra el resumen compacto y pide confirmación rápida antes de arrancar `desarrollo/`.

## Paso 5. Salida al usuario (máximo 10 líneas)
Resume: ruta exacta de `diseno/DESIGN.md`, modo de superficie, dirección visual, paleta OKLCH + tipografía elegida, estado de aprobación y siguiente paso recomendado (pasar a `desarrollo/`, y luego pulir con `/editar-visual` y validar con `/auditar-web`).
