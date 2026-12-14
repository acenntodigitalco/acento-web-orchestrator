---
description: Permite editar y pulir visualmente secciones puntuales de una web local en el navegador (Impeccable Live Mode con clic y comparativa antes/después) o mediante comandos quirúrgicos sin reescribir páginas completas.
---

# /editar-visual

Usa este workflow cuando el proyecto ya tenga vistas en `desarrollo/` y quieras ajustar o elevar una sección específica (hero, tarjeta, CTA, precios, footer, espaciado o tipografía) de forma rápida, visual y verificada antes de confirmar el cambio.

## Reglas duras de seguridad y coherencia
1. **Solo entorno local:** opera únicamente sobre archivos locales o un servidor de desarrollo (`localhost` / `127.0.0.1` / `file://` en `desarrollo/`). **Prohibido** inyectar el overlay en sitios desplegados o debilitar un CSP de producción.
2. **Control en este chat y cero telemetría:** ejecuta el helper siempre con `IMPECCABLE_LIVE_COPY_AGENT=chat` y `DO_NOT_TRACK=1` (y si existe `.impeccable/config.json`, asegúrate de tener `"telemetry": false`). Nunca lances CLIs externas con permisos abiertos ni envíes código fuera de la sesión.
3. **Originales intocables:** si invocas el binario local de `skills/impeccable-main/.agent/skills/impeccable/scripts/impeccable.cmd`, **nunca modifiques, renombres ni borres** archivos dentro de `skills/impeccable-main/`.
4. **Fuente de verdad respetada:** toda variante generada debe respetar `<proyecto>/diseno/DESIGN.md`, `<proyecto>/contenido/copy-por-pagina.md` (sin inventar datos ni alterar copy aprobado sin permiso) y `master-ux-ui` (contraste WCAG 2.2 AA, Web Platform First, cero *AI slop*).
5. **`.gitignore` protegido:** antes de iniciar Live Mode, verifica que `<proyecto>/.gitignore` ignore los archivos efímeros de `.impeccable/`:
   ```gitignore
   **/.impeccable/config.local.json
   **/.impeccable/hook.cache.json
   **/.impeccable/hook.pending.json
   **/.impeccable/*.png
   **/.impeccable/review/
   **/.impeccable/questions/
   **/.impeccable/live/
   ```

## Paso 1. Elegir modo de trabajo
Detecta el stack del proyecto activo (`desarrollo/`):
- **Modo A — Live Visual en Navegador (recomendado para HTML estático, Astro, Vite, Next.js):** abre el sitio en navegador con selector visual de elementos, variantes en caliente y comparativa antes/después antes de guardar.
- **Modo B — Pulido Quirúrgico por Comando (para WordPress/PHP sin dev server compatible o si el usuario prefiere iterar desde el chat):** aplica un ajuste acotado sobre el archivo/sección indicado usando el vocabulario de dirección visual.

Si el usuario ya indicó un archivo/sección y comando concreto (ej. `/editar-visual hero más atrevido`), ve directo al modo adecuado; si no, pregunta en máx. 2 líneas qué proyecto/página quiere editar y si quiere abrir **Modo A (Live en navegador)** o **Modo B (Pulido por comando)**.

---

## Modo A. Edición Visual Live en Navegador (Impeccable Live Mode)

### A1. Preparar entorno y entorno de ejecución
1. Verifica que `<proyecto>/.gitignore` contenga las exclusiones de `.impeccable/` y, si `diseno/DESIGN.md` existe, tenlo leído en contexto como guía visual obligatoria.
2. Verifica si ya hay un servidor local corriendo en el proyecto (ej. `astro dev`, `vite`, `python -m http.server`, `npx serve desarrollo`). Si no hay ninguno, inicia el servidor local de `desarrollo/` en segundo plano y espera su URL.
3. Resuelve el ejecutable portable (en este orden, sin editar nunca archivos originales en `skills/`):
   - Preferido y portable: `npx --yes impeccable`
   - Si tu workspace incluye copia local del kit de Impeccable: `./skills/impeccable-main/.agent/skills/impeccable/scripts/impeccable.cmd` (Windows) o `./skills/impeccable-main/.agent/skills/impeccable/scripts/impeccable` (macOS/Linux).

### A2. Arrancar Live Mode de forma segura
Ejecuta desde la raíz del proyecto (o apuntando con `--target` a `desarrollo/`) con variables de entorno seguras en PowerShell:
```powershell
$env:IMPECCABLE_LIVE_COPY_AGENT = "chat"
$env:DO_NOT_TRACK = "1"
& "<ruta_impeccable_cmd>" live --allow-missing-context --dev-url --auto-config
```
- Si el helper reporta `config_missing` (por ejemplo en carpetas con varios HTML estáticos o frameworks específicos), sigue las reglas de `live-setup.md` sin tocar CSP de producción. Si detecta CSP en desarrollo, pide confirmación explícita al usuario antes de añadir cualquier permiso `NODE_ENV === "development"`.
- Comparte en **1 línea** la URL local donde abrir la página y dile al usuario: *"Haz clic en el elemento que quieras mejorar, escribe qué cambiar o qué dirección probar, compara el antes/después y acepta la variante que te guste."*

### A3. Ciclo de variantes y guardado
1. Ejecuta `impeccable live-poll` para escuchar la selección del usuario (`generate`, `steer`, `accept`, `discard`, `exit`).
2. Al recibir `generate` o `steer`:
   - Lee el contexto del elemento seleccionado, `diseno/DESIGN.md` y `contenido/copy-por-pagina.md`.
   - Propón variantes limpias manteniendo HTML semántico, tokens OKLCH, contraste WCAG 2.2 AA, `transform`/`opacity` para movimiento y **cero copy inventado**.
   - Responde con `--reply done` (o `steer_done`) para que el usuario compare antes/después en vivo.
3. Al recibir `accept`: confirma que el cambio quedó escrito limpiamente en el código fuente dentro de `desarrollo/` y ejecuta la limpieza correspondiente del evento.
4. Al salir (`exit` o cuando el usuario termine): cierra el helper limpiamente y verifica con `git status` (si hay repo) que no quedaron archivos temporales de `.impeccable/live/` sin ignorar.

---

## Modo B. Pulido Quirúrgico por Comando (sin overlay en navegador)
Cuando se edite una sección concreta desde chat o en temas WordPress/PHP:
1. Pide únicamente **qué archivo o sección** ajustar y elige uno de estos movimientos precisos (vocabulario curado):
   - **`pulir` (`polish`):** limpieza final de alineación, espaciados, bordes y estados interactivos.
   - **`más atrevido` (`bolder`):** aumenta contraste jerárquico, presencia del titular o peso del CTA principal (sin romper marca).
   - **`más sobrio` (`quieter`):** reduce ruido visual, sombras excesivas o elementos que compiten con el CTA.
   - **`simplificar` (`distill`):** elimina bloques redundantes o adornos innecesarios para dejar la oferta más clara.
   - **`tipografía` (`typeset`):** corrige escala, interlineado, `60–75ch`, `text-wrap: balance` y `tabular-nums`.
   - **`layout`:** mejora ritmo vertical, uso de Grid/Subgrid/`@container` y adaptación móvil (`320–1440px`).
   - **`endurecer` (`harden`):** refuerza estados de error/carga/vacío, desbordes de texto largo, contraste AA y `:focus-visible`.
2. Aplica el cambio **solo** en la sección indicada (sin tocar copy aprobado ni otras páginas) y muestra un **resumen comparativo Antes vs. Después** (qué cambió, por qué mejora conversión/usabilidad y archivos modificados).

## Paso 3. Salida al usuario (máximo 10 líneas)
Resume: modo usado (`Live` o `Quirúrgico`), sección/archivo editado, qué cambió (Antes vs. Después), verificación de coherencia con `diseno/DESIGN.md` / contraste AA, y siguiente paso recomendado (seguir puliendo otra sección o ejecutar `/auditar-web`).
