# Sistema Visual (`DESIGN.md`): {{nombre_proyecto}}

- **Fecha:** {{YYYY-MM-DD}}
- **Estado:** {{borrador | aprobado}}
- **Modo de superficie principal:** {{Persuade | Operate | Read | Experience}}
- **Dirección estética elegida:** {{nombre o descripción breve}}
- **Objetivo de conversión:** {{leads | WhatsApp | reservas | ventas | portafolio}}
- **Fuente de negocio y copy:** [`base-de-verdad/empresa.md`](../base-de-verdad/empresa.md) y [`contenido/copy-por-pagina.md`](../contenido/copy-por-pagina.md)

> **Contrato de evidencia:** todo valor tomado de material existente del cliente o sitio actual va marcado `observed` o `inferred`; toda definición nueva va marcada `proposed`. Ningún dato de negocio se inventa aquí.

---

## 1. Dirección de arte y tesis espacial
- **Personalidad visual:** {{3 adjetivos concretos alineados a la marca, sin clichés}}
- **Tesis espacial:** {{cómo se organiza el ritmo visual, qué domina above-the-fold y dónde respira el layout}}
- **Diales de calibración (`master-ux-ui`):**
  - `variance`: {{baja | media | alta}}
  - `motion`: {{mínimo | moderado | destacado}}
  - `density`: {{amplia | equilibrada | densa}}
- **Referencias permitidas (sin copia de código ni identidad):**
  - {{referencia o "Ninguna — dirección original desde brief"}}
- **Clichés vetados por defecto (Anti-AI):**
  - Sin grillas repetitivas de tarjetas idénticas, sin métricas hero decorativas inventadas, sin gradientes púrpura gratuitos, sin `01/02/03` sin secuencia real, sin `eyebrows` salvo petición expresa en el brief, sin tarjetas anidadas ni barras laterales en cajas redondeadas.

---

## 2. Tokens de color OKLCH (3 capas)

### 2.1 Primitivos (`Primitive`)
```css
:root {
  /* Marca y acento */
  --palette-brand-500: oklch({{L C H}});
  --palette-brand-600: oklch({{L C H}});
  --palette-accent-500: oklch({{L C H}});

  /* Neutros tonales (teñidos al matiz de marca) */
  --palette-neutral-50: oklch({{L C H}});
  --palette-neutral-100: oklch({{L C H}});
  --palette-neutral-700: oklch({{L C H}});
  --palette-neutral-900: oklch({{L C H}});

  /* Semánticos de estado */
  --palette-success-500: oklch(0.62 0.16 145);
  --palette-warning-500: oklch(0.74 0.15 75);
  --palette-danger-500: oklch(0.56 0.20 25);
}
```

### 2.2 Semánticos (`Semantic`) y pares `superficie / -foreground`
| Token semántico | Valor (`var(--*)`) | Uso obligatorio | Estado |
|---|---|---|---|
| `--color-surface` | `var(--palette-neutral-50)` | Fondo base de página | {{observed / proposed}} |
| `--color-surface-foreground` | `var(--palette-neutral-900)` | Texto principal sobre base | {{observed / proposed}} |
| `--color-surface-muted` | `var(--palette-neutral-100)` | Secciones alternas / contenedores | {{observed / proposed}} |
| `--color-surface-muted-foreground` | `var(--palette-neutral-700)` | Texto secundario teñido al matiz | {{observed / proposed}} |
| `--color-primary` | `var(--palette-brand-500)` | CTA principal y énfasis | {{observed / proposed}} |
| `--color-primary-foreground` | `var(--palette-neutral-50)` | Texto/icono sobre CTA principal | {{observed / proposed}} |
| `--color-focus` | `var(--palette-brand-600)` | `:focus-visible` compatible `forced-colors` | {{observed / proposed}} |

### 2.3 Contraste WCAG 2.2 AA y tema claro/oscuro
- **Texto normal:** mínimo `4.5:1` verificado sin redondear (meta `7:1` en modo `Read`).
- **Texto grande (`≥24px` o `≥18.67px` bold) y controles UI:** mínimo `3:1`.
- **Tema:** {{claro | oscuro tonal desaturado | dual con pares -foreground, nunca inversión}} (coherente con el contexto ambiental del usuario).

---

## 3. Tipografía y escala
- **Familias (máximo 1–2):**
  - Display / Titulares: `{{familia_display}}` (`text-wrap: balance`, tracking piso `-0.04em`)
  - Cuerpo / UI: `{{familia_cuerpo}}` (medida `60–75ch`, `< 80ch`, `overflow-wrap: anywhere`)
- **Escala discreta (`rem`, base `4px` en UI/cuerpo; `clamp()` solo display y espaciado entre secciones):**
  - `H1`: `{{clamp(...)}}`
  - `H2`: `{{clamp(...)}}`
  - `H3`: `{{valor rem}}`
  - Cuerpo base: `1rem` (`16px`, mínimo UI `≥12px`)
- **Números y precios:** `font-variant-numeric: tabular-nums`.
- **Ritmo vertical:** más espacio antes de cada encabezado que debajo de él.

---

## 4. Superficies, radios, elevación y navegador
- **Mecanismo único de elevación por superficie:** {{borde 1px sutil | sombra suave}} *(prohibido combinar borde + sombra en la misma tarjeta)*.
- **Radios:**
  - Tarjetas / contenedores: `{{12–16px en Persuade | 8px en Operate}}`
  - Botones / inputs: `{{valor}}`
- **Propiedades lógicas LTR/RTL:** usar `margin-inline`, `padding-inline`, `inset-inline`.
- **Superficies del navegador:**
  - `::selection`: fondo acento suave + contraste verificado.
  - `caret-color`: `--color-primary`.
  - `text-underline-offset`: `0.18em` en enlaces de texto.
- **Iconografía:** SVG uniforme (`viewBox="0 0 24 24"`, `currentColor`, sin emojis como iconos, sin `feTurbulence` ni doodles decorativos).

---

## 5. Componentes clave, estados y conversión
- **CTA principal:** {{etiqueta / acción / canal (ej. WhatsApp o formulario corto)}} visible above-the-fold sin demora.
- **Targets táctiles:** mínimo `24×24px` AA (`44×44px` en móvil con `≥8px` de separación).
- **Precedencia de estados interactivos:** `disabled > loading > active > focus > hover > default`.
- **5 estados UI obligatorios en módulos con datos:** `loading` (skeletons `role="status" aria-busy="true"`), `empty`, `error` (causa y recuperación), `success`, `permissions`.
- **Formularios (si aplican):** `<label>` asociado, validación `blur`, `aria-invalid` + `aria-describedby`, `allow-paste`, botón submit no pre-deshabilitado.

---

## 6. Presupuesto de movimiento y rendimiento
- **Enfoque:** Web Platform First (CSS transitions, `@starting-style`, View Transitions y Scroll-driven CSS antes que JS; GSAP solo si se justifica en brief).
- **Animaciones firma por página:** máximo `1–2` (resto en microinteracciones `100–300ms` con `cubic-bezier(0.16, 1, 0.3, 1)`).
- **Guardas obligatorias:** contenido visible sin JS, solo `transform` y `opacity`, `prefers-reduced-motion: reduce` activo, degradación en `navigator.hardwareConcurrency < 4`.
- **Metas CWV del kit:** `LCP ≤ 2.5s`, `INP ≤ 200ms`, `CLS ≤ 0.1`, `TBT ≤ 200ms`, `JS < 200KB`, `CSS < 50KB`, `fonts < 100KB`, `Lighthouse ≥ 90`.
