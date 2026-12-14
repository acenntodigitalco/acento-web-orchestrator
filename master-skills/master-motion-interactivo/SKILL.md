---
name: master-motion-interactivo
description: Estándar opcional para animaciones multimedia interactivas (video corto o secuencias de imágenes ligadas al scroll, arrastre o puntero, patrón Oil Motion) sin 3D pesado ni WebGL. Activar únicamente cuando brief-proyecto.md justifique una demostración visual de producto físico, lanzamiento comercial o proyecto insignia Awwwards, preservando siempre LCP, primer CTA y conversión.
---

# Master Motion Interactivo (Opcional)

## 1. Rol y alcance

- Diseña e implementa interacciones multimedia controladas por scroll, arrastre (`pointer`/`touch`) o movimiento de puntero sobre video optimizado o secuencias de imágenes (`<canvas>` / frames `WebP` o `AVIF`).
- **Activación estrictamente opcional:** copiar y usar **solo** cuando el cliente entregue video o secuencia de producto y esté justificado en `brief-proyecto.md` (ej. lanzamiento de producto físico, recorrido visual de producto o pieza insignia para Awwwards).
- Complementa a `master-animaciones` (CSS/WAAPI/GSAP) y se subordina a `master-seo-tecnico` (CWV), `master-cro` (conversión) y `master-ux-ui` (accesibilidad y `prefers-reduced-motion`).
- **Fuera de alcance:** WebGL, modelos 3D, Blender o librerías pesadas de escena.

## 2. Reglas obligatorias

### 2.1 Regla anti-peso comercial (conversión y LCP primero)
- Prohibido bloquear la vista inicial (*above-the-fold*), el `LCP` o el primer CTA esperando a que descarguen frames o video.
- Muestra siempre un **póster estático ligero inmediato** (`AVIF`/`WebP`, `<100KB`) con `width`/`height` explícitos para `CLS = 0`.
- Carga los frames o el video de scrubbing **de forma diferida** fuera de la ruta crítica (`IntersectionObserver` con margen previo o tras `load` / interacción) y únicamente para la sección que lo usa.
- Limita cada proyecto a **1 secuencia interactiva firma** como máximo (regla de presupuesto de `master-animaciones`).

### 2.2 Presupuesto técnico y optimización de activos
- **Opción A — Secuencia de frames en `<canvas>` (preferida para scrubbing exacto bidireccional):**
  - Escala los frames al tamaño real del contenedor (máximo `1280px` en escritorio, `720px` en móvil), en `WebP` o `AVIF` comprimidos, acotando a **`≤ 60–90` frames totales**.
  - Carga progresiva inteligente: frame inicial inmediato + carga escalonada del resto sin saturar el hilo principal ni la red móvil.
- **Opción B — Video optimizado (`H.264` / `VP9` sin pista de audio):**
  - Codificado con intervalos cortos de keyframes (`GOP` corto / todos los frames clave si es muy breve) para evitar saltos al hacer scrub, sin audio y con `playsinline` + `muted`.
- Dibuja en `<canvas>` únicamente cuando cambie el índice de frame o el progreso (`dirty flag` dentro de `requestAnimationFrame`), evitando re-renderizados continuos en reposo.
- Pausa cualquier bucle o decodificación cuando el bloque salga del viewport o `document.hidden` sea `true`.

### 2.3 Accesibilidad, scroll nativo y dispositivos débiles
- **Prohibido secuestrar el scroll nativo:** la página mantiene scroll nativo fluido; el efecto lee la posición (`ScrollTrigger` con `scrub` o `IntersectionObserver` + listener pasivo) sin alterar la física del scroll.
- **Degradación obligatoria:** desactiva el scrubbing pesado y muestra la imagen estática clave (o una transición CSS simple de 2–3 estados) cuando ocurra cualquiera de estas condiciones:
  - `window.matchMedia('(prefers-reduced-motion: reduce)').matches`
  - `navigator.connection?.saveData === true`
  - `navigator.hardwareConcurrency < 4`
- Si hay interacción por arrastre (`drag` para rotar producto 360° o revelar capas), provee botones accesibles equivalentes (`Anterior` / `Siguiente` o pestañas de ángulo/etapa) operables por teclado y lector de pantalla.

## 3. Mejores prácticas y arquitectura

### 3.1 Narrativa orientada a conversión
- Cada paso del scrubbing o arrastre debe reforzar **un beneficio comercial concreto** hacia el CTA (por ejemplo: mostrar el interior del producto, sus componentes clave o el antes/después del servicio), nunca ser adorno sin contexto.
- Mantén el titular, la prueba de valor y el botón CTA legibles en todo momento; nunca superpongas texto con contraste inferior a `4.5:1` sobre frames cambiantes (usa superficie o gradiente de respaldo con contraste verificado).

### 3.2 Limpieza de ciclo de vida
- Envuelve listeners de `scroll`, `pointerdown`/`pointermove` y `ResizeObserver` en un módulo encapsulado con método `destroy()` (y usa `gsap.context()` / `gsap.matchMedia()` si se apoya en GSAP ScrollTrigger).
- Libera referencias a `Image` / `ImageBitmap` y cancela `requestAnimationFrame` pendientes al desmontar la vista (especialmente en View Transitions de Astro o navegación SPA).

## 4. Antipatrones
- Descargar decenas de megabytes de video 4K o cientos de PNGs sin comprimir bloqueando la carga inicial.
- Usar esta técnica en webs corporativas estándar o landings rápidas donde CSS/GSAP ligero comunica mejor y pesa `0–35 KB`.
- Secuestrar el scroll o imponer un preloader con barra de porcentaje antes de mostrar la oferta y el CTA principal.
- Ocultar el producto si falla JS o si falla la descarga de un frame.
- Depender solo de arrastrar con ratón/dedo sin controles de teclado accesibles ni fallback para `prefers-reduced-motion`.

## 5. Checklist de validación
- [ ] Activación justificada por escrito en `brief-proyecto.md` y acotada a máximo 1 secuencia interactiva firma.
- [ ] Póster estático ligero (`<100KB`) visible de inmediato; `LCP ≤2.5s`, `CLS ≤0.1`, `INP ≤200ms` y primer CTA sin retraso.
- [ ] Activos optimizados (`≤60–90` frames `WebP`/`AVIF` o video corto sin audio con carga diferida fuera de ruta crítica).
- [ ] Scroll nativo preservado, dibujado en `<canvas>` solo ante cambio real de frame y pausado fuera de viewport.
- [ ] Degradación verificada ante `prefers-reduced-motion: reduce`, `saveData` y `navigator.hardwareConcurrency < 4`.
- [ ] Controles por teclado equivalentes en interacciones `drag` y contraste `≥4.5:1` sobre toda superposición de texto.
