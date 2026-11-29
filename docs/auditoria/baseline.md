# Baseline de Diagnóstico — Auditoría v0.2

> Registro histórico de la auditoría inicial. Las carpetas `examples/tayrona-travel` y `examples/albor-odontologia-wp` fueron eliminadas en v0.2.0.

- **Fecha de ejecución:** 2026-11-28
- **Repositorio:** `acento-web-orchestrator` (`origin: https://github.com/acenntodigitalco/acento-web-orchestrator.git`)
- **Rama de trabajo:** `fix/auditoria-v0.2` (creada desde `main` en commit `41e84cb`)
- **Entorno:** Windows (PowerShell), Node.js `v24.14.1`

---

## 1. Reproducción: el instalador sobrescribe archivos existentes sin aviso

Se crearon dos carpetas temporales fuera del repositorio:
- Caso 1 (`--mode=full`): `AGENTS.md` personalizado previo a la instalación.
- Caso 2 (`--mode=profile --profile=landing`): `.agents/skills/master-ux-ui/SKILL.md` personalizado previo a la instalación.

### Comandos ejecutados

```powershell
node install.mjs --mode=full --target="<tmp>/caso1-full"
node install.mjs --mode=profile --profile=landing --target="<tmp>/caso2-profile"
```

### Evidencia real (antes y después)

```text
=== ANTES CASO 1 (AGENTS.md) ===
# MI AGENTS.MD PROPIO
Este archivo fue personalizado por el equipo antes de ejecutar el instalador.

=== ANTES CASO 2 (.agents/skills/master-ux-ui/SKILL.md) ===
# MI SKILL EDITADA
Reglas propias del proyecto en master-ux-ui.

=== EJECUCION CASO 1 ===
✓ Kit completo instalado en: <tmp>\caso1-full
  Incluye: AGENTS.md, 5 agentes, 2 workflows, plantillas y 10 master skills.

=== EJECUCION CASO 2 ===
✓ Perfil "landing" instalado en: <tmp>\caso2-profile\.agents\skills
  Skills copiadas (6): master-ux-ui, master-seo-tecnico, master-copywriting, master-cro, master-tracking, master-animaciones

=== DESPUES CASO 1 (primeras 8 lineas de AGENTS.md) ===
# Orquestador Web — Acento Digital

Este archivo se carga como contexto base al abrir el orquestador en Antigravity (o agentes compatibles con `.agents/skills/` y `AGENTS.md`).

## Idioma y tono
- Responde siempre en español, directo, cálido y orientado a resultados.
- Preguntas cortas, agrupadas en rondas de 4 a 5 máximo. Nunca un cuestionario de 30 preguntas de golpe.

=== DESPUES CASO 2 (primeras 8 lineas de .agents/skills/master-ux-ui/SKILL.md) ===
---
name: master-ux-ui
description: >
  Estándar transversal de diseño UX/UI, arquitectura de componentes, accesibilidad WCAG 2.2 AA, tokens OKLCH y patrones de backoffice bajo la regla rectora Web Platform First (Baseline).
  Activar al diseñar interfaces, maquetar pantallas o layouts, definir design systems, revisar contraste/accesibilidad, construir formularios, tablas o dashboards, o auditar calidad visual en HTML, CSS, Tailwind v4, Astro, React o WordPress.
---

# Master UX/UI
```

### Causa raíz localizada
- `install.mjs:130` usa `fs.cpSync(src, dest, { recursive: true, force: true })` sin verificar colisiones previas ni ofrecer respaldo / `--force` / modo seguro por defecto.
- Los fallbacks `install.ps1:62,73` (`Copy-Item ... -Force`) y `install.sh:30,38` (`cp -R ...`) replican el mismo comportamiento destructivo.

---

## 2. Rastreo de rutas locales y referencias hardcodeadas

### Comando ejecutado
```bash
git grep -n -E '<nombre-carpeta-local>|<unidad-D>|<ruta-usuario-C>|<carpeta-personal>|<carpeta-de-proyectos-del-autor>'   # patrones reales omitidos aquí; ver tests/no-local-paths.test.mjs
```

### Resultados completos

| Archivo y línea | Coincidencia | Clasificación |
|---|---|---|
| `.agents/workflows/quiero-iniciar-proyecto.md:20` | `...carpeta **hermana** de <carpeta local del autor>, dentro de ../ (con separador de Windows).` | **Defecto real** (nombre de carpeta local y barra invertida Windows). Corregido en 0.2.0 |
| `.agents/workflows/quiero-iniciar-proyecto.md:125` | `...hacia <proyecto>\.agents\skills\. No copies nunca las skills originales de <carpeta local>\skills\.` | **Defecto real** (ruta local y separadores Windows). Corregido en 0.2.0 |
| `.agents/workflows/unificar-skills.md:26` | `Nunca leas, edites ni borres nada fuera de <carpeta local>, salvo que un workflow lo pida expresamente.` | **Defecto real** (carpeta local hardcodeada; además líneas 21–24 y 35/38 usan `\` de Windows). Corregido en 0.2.0 |
| `examples/albor-odontologia-wp/desarrollo/albor-odontologia/inc/rest-valoracion.php:32` | `Controlador REST para recibir valoraciones desde el frontend.` | Falso positivo (término técnico *frontend*) |
| `examples/albor-odontologia-wp/desarrollo/albor-odontologia/inc/rest-valoracion.php:67` | `Verifica nonce REST anti-CSRF enviado por el frontend.` | Falso positivo (término técnico *frontend*) |
| `master-skills/master-astro-dev/SKILL.md:5,13` | `frontends Headless WP` / `frontends Astro` | Falso positivo (término técnico *frontend*) |
| `master-skills/master-wp-custom/SKILL.md:35,130,142` | `JavaScript exclusivo de frontend` / `frontend público` | Falso positivo (término técnico *frontend*) |

No se encontraron rutas absolutas de unidad, de usuario ni de carpetas personales del autor en el repositorio actual, pero sí 3 referencias hardcodeadas a la carpeta local del autor en los dos workflows y varios separadores `\` específicos de Windows. `tests/no-local-paths.test.mjs` vigila que no reaparezcan.

---

## 3. Rastreo de `FAQPage`, `SearchAction` y `WebSite`

### Comando ejecutado
```bash
git grep -n -i -E 'FAQPage|SearchAction|WebSite'
```

### Resultados completos

```text
README.md:115:3. **SEO técnico y GEO/AEO automáticos:** `robots.txt` (RFC 9309), `sitemap.xml` limpio y Schema.org JSON-LD `@graph` vigente sin tipos retirados (`FAQPage`, `HowTo`, `SearchAction`) ni *self-serving reviews*.
examples/albor-odontologia-wp/AGENTS.md:24:5. **SEO técnico automático:** todo sitio WordPress público debe mantener `robots.txt` compatible con RFC 9309, sitemap nativo WP (`wp-sitemap.xml`) o SEO único sin duplicados y Schema.org JSON-LD `@graph` vigente (`Dentist`, `Person`, `Article`, `BreadcrumbList` — sin `FAQPage`, `HowTo` ni *self-serving reviews*).
examples/albor-odontologia-wp/brief-proyecto.md:49:- **Política bots IA:** Búsqueda y citabilidad IA permitidas por defecto en `robots.txt`; incompatible con tipos Schema retirados (`FAQPage`/`HowTo`).
examples/albor-odontologia-wp/seo/datos-schema.md:18:- Cero `FAQPage`, cero `HowTo`, cero `SearchAction` y cero `AggregateRating` / `Review` sobre `Dentist`.
examples/tayrona-travel/desarrollo/index.html:14:  <meta property="og:type" content="website">
examples/tayrona-travel/seo/datos-schema.md:3:Fuente única de verdad: `brief-proyecto.md`. Cumple `master-seo-tecnico` (JSON-LD 2026 con `@graph`, sin tipos retirados como `FAQPage` o `HowTo`, y sin *self-serving review markup* en `LocalBusiness`).
examples/tayrona-travel/seo/datos-schema.md:43:- `FAQPage`: retirado por Google en mayo 2026 (las preguntas frecuentes existen en HTML nativo `<details>` para UX y GEO, sin marcado `FAQPage`).
examples/tayrona-travel/seo/datos-schema.md:44:- `SearchAction` / `HowTo`: retirados.
master-skills/master-seo-tecnico/SKILL.md:64:- No implementes tipos retirados: `FAQPage` (retirado para todos los sitios en mayo 2026; usa `QAPage` solo en páginas reales de preguntas y respuestas con aportes de usuarios), `HowTo`, `WebSite`/`SearchAction`, `VehicleListing`, `Attorney`, `SpecialAnnouncement`, `CourseInfo`, `EstimatedSalary` y `ClaimReview`; conserva vigentes `Book Actions` y `Dataset` cuando apliquen.
master-skills/master-seo-tecnico/SKILL.md:122:- Implementar tipos Schema retirados (`FAQPage`, `HowTo`, `WebSite`/`SearchAction`, `VehicleListing`, `Attorney`, `SpecialAnnouncement`, `ClaimReview`) o *self-serving review markup* en `LocalBusiness`.
```

### Problemas detectados en estas afirmaciones (pendientes de verificación oficial en Frente correspondiente)
1. `master-skills/master-seo-tecnico/SKILL.md:64` y `examples/tayrona-travel/seo/datos-schema.md:43` afirman que `FAQPage` fue "retirado para todos los sitios en mayo 2026" — afirmación que debe contrastarse con Google Search Central (Google restringió rich results de `FAQPage` en agosto de 2023 a sitios gubernamentales y de salud autoritativos, no necesariamente un retiro global en mayo 2026).
2. `master-skills/master-seo-tecnico/SKILL.md:64,122` agrupa `WebSite`/`SearchAction` como retirados juntos, cuando Google retiró la Sitelinks Search Box (`SearchAction`), mientras que el tipo `WebSite` sigue siendo documentación oficial para **Site Names** en Google Search.
3. Otros tipos citados en la línea 64 (`VehicleListing`, `Attorney`, `SpecialAnnouncement`, `CourseInfo`, `EstimatedSalary`, `ClaimReview`, `Book Actions`, `Dataset`) y afirmaciones sobre `/.well-known/ucp` y `WebMCP` (línea 108) requieren verificación en fuentes oficiales con fecha `(verificado AAAA-MM-DD)` o marcarse `"por confirmar"`.

---

## 4. Rastreo de GSAP y CDN (`cdn.jsdelivr`)

### Comando ejecutado
```bash
git grep -n -E 'cdn\.jsdelivr|gsap' -- examples/ master-skills/master-animaciones
```

### Resultados completos

```text
examples/tayrona-travel/AGENTS.md:17:6. `master-animaciones` — CSS/WAAPI primero + GSAP ScrollTrigger/parallax con `gsap.context()` y `prefers-reduced-motion`.
examples/tayrona-travel/brief-proyecto.md:80:- **2026-11-23:** Se incluye GSAP + ScrollTrigger (con `gsap.matchMedia()` y `prefers-reduced-motion`) para scroll reveals, parallax y microinteracciones llamativas en botones.
examples/tayrona-travel/desarrollo/assets/js/main.js:6: * - gsap.registerPlugin() una sola vez + gsap.matchMedia() para prefers-reduced-motion
examples/tayrona-travel/desarrollo/assets/js/main.js:7: * - gsap.quickTo() para microinteracción magnética sutil en botones desktop (pointer: fine)
examples/tayrona-travel/desarrollo/assets/js/main.js:156:    if (progressBar && typeof window.gsap === "undefined") {
examples/tayrona-travel/desarrollo/assets/js/main.js:169:    if (typeof window.gsap === "undefined") return;
examples/tayrona-travel/desarrollo/assets/js/main.js:171:    const gsap = window.gsap;
examples/tayrona-travel/desarrollo/assets/js/main.js:174:      gsap.registerPlugin(ScrollTrigger);
examples/tayrona-travel/desarrollo/assets/js/main.js:177:    const mm = gsap.matchMedia();
examples/tayrona-travel/desarrollo/assets/js/main.js:183:        gsap.to(progressBar, {
examples/tayrona-travel/desarrollo/assets/js/main.js:195:      // Entrada focal única del hero (contenido visible si JS falla; gsap.from usa immediateRender seguro)
examples/tayrona-travel/desarrollo/assets/js/main.js:198:        gsap.from(heroItems, {
examples/tayrona-travel/desarrollo/assets/js/main.js:211:        gsap.to(heroMedia, {
examples/tayrona-travel/desarrollo/assets/js/main.js:226:        gsap.to(img, {
examples/tayrona-travel/desarrollo/assets/js/main.js:244:            gsap.from(batch, {
examples/tayrona-travel/desarrollo/assets/js/main.js:261:          const xTo = gsap.quickTo(surface, "x", { duration: 0.3, ease: "power3.out" });
examples/tayrona-travel/desarrollo/assets/js/main.js:262:          const yTo = gsap.quickTo(surface, "y", { duration: 0.3, ease: "power3.out" });
examples/tayrona-travel/desarrollo/assets/js/main.js:268:            xTo(gsap.utils.clamp(-8, 8, dx));
examples/tayrona-travel/desarrollo/assets/js/main.js:269:            yTo(gsap.utils.clamp(-5, 5, dy));
examples/tayrona-travel/desarrollo/assets/js/main.js:286:        gsap.to(progressBar, {
examples/tayrona-travel/desarrollo/index.html:981:  <script defer src="https://cdn.jsdelivr.net/npm/gsap@3.12.7/dist/gsap.min.js"></script>
examples/tayrona-travel/desarrollo/index.html:982:  <script defer src="https://cdn.jsdelivr.net/npm/gsap@3.12.7/dist/ScrollTrigger.min.js"></script>
master-skills/master-animaciones/SKILL.md:48:- Instala GSAP y todos sus plugins desde `npm install gsap` (incluye `SplitText`, `MorphSVGPlugin`, `DrawSVGPlugin`, `Flip` y `ScrollSmoother` de forma gratuita, sin registro privado ni `.npmrc`).
master-skills/master-animaciones/SKILL.md:49:- Registra cada plugin una sola vez a nivel de aplicación con `gsap.registerPlugin()` antes de su primer uso.
master-skills/master-animaciones/SKILL.md:50:- Acota todos los selectores GSAP al contenedor raíz del componente pasando `scope` en `gsap.context(fn, scope)` o `useGSAP(fn, { scope })`.
master-skills/master-animaciones/SKILL.md:52:- Gestiona `prefers-reduced-motion` y breakpoints en GSAP con `gsap.matchMedia()` y nunca anides `gsap.context()` dentro de `gsap.matchMedia()`.
master-skills/master-animaciones/SKILL.md:53:- Nunca ejecutes `gsap.*` ni `ScrollTrigger.*` durante el renderizado en servidor (SSR).
master-skills/master-animaciones/SKILL.md:76:- Envuelve la inicialización en `gsap.context(fn, rootEl)` y ejecuta `ctx.revert()` al desmontar (`astro:before-swap`, `onUnmounted` o función de retorno de `onMount`).
master-skills/master-animaciones/SKILL.md:77:- Haz lazy-load dinámico (`import("gsap/SplitText")`, `import("gsap/MorphSVGPlugin")`) de plugins pesados usados solo en rutas o secciones puntuales.
master-skills/master-animaciones/SKILL.md:81:- Instala `@gsap/react`, registra `gsap.registerPlugin(useGSAP)` una sola vez a nivel de aplicación y usa `useGSAP()` en lugar de `useEffect()`.
master-skills/master-animaciones/SKILL.md:87:  const mm = gsap.matchMedia();
master-skills/master-animaciones/SKILL.md:92:      gsap.from(".item", { autoAlpha: 0, y: reduce ? 0 : 24, stagger: reduce ? 0 : 0.04, duration: reduce ? 0.2 : 0.55 });
master-skills/master-animaciones/SKILL.md:96:  const onClick = contextSafe!(() => gsap.to(".panel", { x: 0, duration: 0.25 }));
master-skills/master-animaciones/SKILL.md:104:- Inicializa cada bloque o sección tras DOM ready pasando el nodo raíz del bloque como `scope` en `gsap.context()` para soportar múltiples instancias en la misma página.
master-skills/master-animaciones/SKILL.md:114:- Usa `gsap.quickTo()` para propiedades actualizadas a alta frecuencia como seguidores de cursor.
master-skills/master-animaciones/SKILL.md:119:- Secuencia pasos múltiples con `gsap.timeline({ defaults: { duration, ease } })` en lugar de encadenar `delay`.
master-skills/master-animaciones/SKILL.md:137:- Usa `gsap.utils` (`clamp`, `mapRange`, `normalize`, `interpolate`, `snap`, `wrap`, `pipe`, `toArray`) omitiendo el último argumento para obtener funciones curried reutilizables en callbacks.
master-skills/master-animaciones/SKILL.md:138:- Pasa `true` como último argumento en `gsap.utils.random(min, max, snap, true)` cuando necesites una función generadora reutilizable.
master-skills/master-animaciones/SKILL.md:152:- Prohibido anidar `gsap.context()` dentro de `gsap.matchMedia()`.
master-skills/master-animaciones/SKILL.md:153:- Prohibido omitir `scope` en `gsap.context()` o `useGSAP()` dejando selectores globales.
master-skills/master-animaciones/SKILL.md:157:- Prohibido ejecutar `gsap.*` en SSR, registrar plugins dentro de renders repetitivos o desplegar `GSDevTools`, `MotionPathHelper` o `markers: true` a producción.
master-skills/master-animaciones/SKILL.md:168:- [ ] En GSAP: `npm install gsap`, `registerPlugin()` único a nivel app, `scope` en selectores, cleanup acotado (`ctx.revert()`/`useGSAP()`/`mm.revert()`) y cero ejecución SSR.
```

### Problemas detectados en GSAP / `examples/tayrona-travel`
1. `master-skills/master-animaciones/SKILL.md:48` afirma que `npm install gsap` incluye todos los plugins gratuitamente sin precisar versión mínima (`gsap >= 3.13`, cuando Webflow liberó los plugins Club GSAP) ni sus condiciones de licencia estándar (no es licencia MIT).
2. `examples/tayrona-travel/desarrollo/index.html:981-982` carga `gsap@3.12.7` desde `cdn.jsdelivr.net` sin SRI (`integrity` + `crossorigin="anonymous"`) y con versión anterior a `3.13`.
3. `examples/tayrona-travel/desarrollo/assets/js/main.js:277-279` agrega listeners `pointermove`/`pointerleave` dentro de `mm.add(...)` sin devolver función de cleanup para removerlos al revertir el `matchMedia`.

---

## 5. Otros hallazgos detectados durante el diagnóstico

- **Origen de imágenes y marca demo en `examples/tayrona-travel/`:**
  - `examples/tayrona-travel/brief-proyecto.md:6` indica que los servicios, precios, horarios y WhatsApp `+57 300 000 0000` son *"datos reales provistos en el arranque"*, lo cual contradice la confirmación del autor (Regla 8: *"Tayrona Travel" es una marca ficticia de demostración y las 4 imágenes en `examples/tayrona-travel/desarrollo/assets/img/` fueron generadas con IA (Gemini) durante una prueba del kit*).
  - Las 4 imágenes existen en pares `.jpg` + `.webp` (`cabanas-camping-tayrona`, `cartagena-isla-baru`, `hero-tayrona`, `sendero-tayrona-blog`) sin documentación explícita de su origen IA (Gemini) y su carácter ficticio.
- **Sin suite de pruebas automatizadas** para `install.mjs` (con `node:test` nativo de Node ≥ 18).
