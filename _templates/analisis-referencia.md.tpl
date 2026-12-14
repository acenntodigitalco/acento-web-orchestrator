# Análisis de referencia web: {{nombre_o_slug}}

- **URL observada:** {{url}}
- **Fecha de análisis:** {{YYYY-MM-DD}}
- **Modo de análisis:** {{navegador | manual}}
- **Página destino en el proyecto:** {{Home | Servicios | Landing | Otra}}
- **Objetivo de conversión del proyecto:** {{leads | WhatsApp | reservas | portafolio personal}}
- **Presupuesto de animación del proyecto:** {{mínimo | moderado | destacado}}
- **Capturas / grabaciones locales (ignoradas en Git):** `referencias/analisis/_capturas/` {{(o "no generadas")}}

> **Regla de originalidad:** este documento describe observaciones propias redactadas con palabras propias. No contiene código fuente, clases CSS, IDs, variables, textos ni imágenes del sitio analizado.

## 1. Resumen en 5 líneas
{{Máximo 5 líneas: tipo de sitio, animación/interacción observada, encaje con un sitio de conversión, costo de referencia y recomendación principal.}}

## 2. Qué se observó, momento por momento, en palabras propias
- **Carga inicial (escritorio):** {{qué aparece primero, cuándo se vuelve interactivo el primer CTA, qué animaciones disparan al entrar}}
- **Recorrido por scroll e interacciones de lectura (escritorio):** {{qué ocurre sección por sección, en hover y en clics de lectura}}
- **Versión móvil (`390 px`):** {{cómo cambia o degrada el efecto en pantalla estrecha}}
- **Con `prefers-reduced-motion: reduce`:** {{comportamiento observado o `no comprobado`}}

## 3. Técnica identificada y evidencia
| Efecto observado | Librería o API detectada | Certeza | Propiedades animadas | Evidencia observada (sin código ni clases del sitio) |
|---|---|---|---|---|
| {{efecto}} | {{CSS / WAAPI / View Transitions / GSAP + ScrollTrigger / Lenis / WebGL / Lottie / otra}} | {{confirmado / probable / no confirmado}} | {{solo transform y opacity / provoca reflujo}} | {{peticiones observadas, comportamiento en scroll, estilos computados}} |

### Sonda de comportamiento por estados (en palabras propias, sin selectores ni código)
| Interacción / elemento | Disparador exacto | Secuencia y ritmo percibido | Interrumpibilidad y móvil (`390 px`) | Certeza |
|---|---|---|---|---|
| {{menú / hero / tarjeta / slider}} | {{clic / hover / scroll % / focus}} | {{orden de pasos, duración aprox., curva percibida}} | {{cómo cancela/revierte y cómo adapta a táctil}} | {{confirmado / probable / no confirmado}} |

## 4. Costo medido
> **Nota:** los valores siguientes son números de referencia del sitio visitado en móvil emulado, **no objetivos del proyecto** (los objetivos del kit son `LCP ≤ 2.5 s`, `INP ≤ 200 ms`, `CLS ≤ 0.1`, `TBT ≤ 200 ms` y `JS < 200 KB`).

| Métrica (móvil emulado) | Valor observado | Fuente / herramienta |
|---|---:|---|
| JavaScript transferido | {{KB o `no medido`}} | {{Network / trace / Lighthouse}} |
| Número de peticiones | {{N o `no medido`}} | {{Network / trace / Lighthouse}} |
| LCP | {{s o `no medido`}} | {{Lighthouse / Performance}} |
| CLS | {{valor o `no medido`}} | {{Lighthouse / Performance}} |
| INP / TBT | {{ms o `no medido`}} | {{Lighthouse / Performance}} |

## 5. Riesgos para conversión y accesibilidad
- **¿Retrasa el primer botón o CTA?** {{sí / no / parcial + explicación breve}}
- **¿Secuestra el scroll nativo?** {{sí / no + explicación breve}}
- **¿El contenido es visible si falla JavaScript?** {{sí / no / no comprobado + explicación breve}}
- **¿Funciona con `prefers-reduced-motion: reduce`?** {{sí / no / no comprobado + explicación breve}}
- **Otros riesgos (móvil débil, batería, legibilidad, foco por teclado):** {{detalle}}

## 6. Versión Acento
- **Enfoque recomendado:** {{CSS nativo / WAAPI / GSAP ScrollTrigger solo si hace falta; sin WebGL salvo justificación escrita en brief}}
- **Cómo implementarlo desde cero (en palabras propias):** {{arquitectura del efecto, propiedades `transform`/`opacity`, visibilidad sin JS, limpieza con `gsap.context()` / `gsap.matchMedia()` si usa GSAP, y adaptación a `prefers-reduced-motion: reduce`}}
- **Complejidad estimada:** {{baja | media | alta}}
- **Peso aproximado adicional:** {{0 KB (CSS/WAAPI) | ~X KB gzip}}

## 7. Alternativas más ligeras
1. **{{Alternativa 1}}:** {{cómo funciona, qué simplifica y cuánto ahorra}}
2. **{{Alternativa 2}}:** {{cómo funciona, qué simplifica y cuánto ahorra}}

## 8. Qué tomamos como idea y qué cambiamos
- **Qué tomamos como idea (principio de movimiento):** {{técnica o ritmo reutilizable con código propio}}
- **Qué cambiamos (identidad propia):** {{composición, paleta OKLCH, tipografía, espaciado, jerarquía, copy y enfoque de conversión propios del proyecto}}
