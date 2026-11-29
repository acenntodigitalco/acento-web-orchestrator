# Changelog

Todos los cambios relevantes de este proyecto se documentan aquí.
El formato sigue [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/) y el versionado es [SemVer](https://semver.org/lang/es/).

## [0.2.0] - 2026-11-29

### Added
- `tests/install.test.mjs`: suite automatizada con `node:test` para `install.mjs` (instalación limpia por perfil y `full`, idempotencia, bloque gestionado en `AGENTS.md`, omisión de conflictos, respaldos con `--force`, actualizaciones guiadas por manifiesto, `--dry-run`, resolución interactiva y códigos de error).
- `.github/workflows/ci.yml`: workflow de CI que ejecuta `node --test` en `ubuntu-latest`, `windows-latest` y `macos-latest` con Node 18, 20 y 22, permisos mínimos (`contents: read`) y acciones fijadas por SHA de commit.
- `tests/no-local-paths.test.mjs`: falla si el repo contiene rutas locales del autor.
- `tests/skills-lint.test.mjs`: valida el frontmatter (`name` igual a la carpeta, `description` no vacía y de máximo 1024 caracteres) y las cinco secciones obligatorias de cada master skill.
- `scripts/skill-sizes.mjs`: estima caracteres y tokens (caracteres / 4) por skill y por perfil.
- `package.json` mínimo (sin dependencias) con los scripts `test` y `skill-sizes`.
- `VERSION` y este `CHANGELOG.md`.
- `README.md`: secciones "Qué cubre y qué no" y "Costo de contexto (estimación)".
- `examples/tayrona-travel/README.md` y sección "Imágenes del ejemplo" en `CREDITS.md`: las imágenes se generaron con IA (Gemini) y la marca es ficticia.
- `THIRD_PARTY_NOTICES.md`: inventario verificado de 21 fuentes de terceros con URL, autor, licencia SPDX, fecha de consulta, grado de uso (con comparación textual frente a originales), avisos de copyright/licencias requeridos (MIT, Apache-2.0 con `NOTICE`, CC-BY-4.0) y clasificación de fuentes que requieren decisión del autor (`WordPress/agent-skills` bajo `GPL-2.0-or-later`) o verificación de permiso (repos sin `LICENSE` en raíz).

### Changed
- `install.mjs`: política de instalación no destructiva con detección de conflictos por SHA-256 (`node:crypto`), manifiesto `.acento-manifest.json` (versión desde `VERSION`, fecha, modo, perfil y hashes), resolución interactiva de conflictos (omitir / respaldar y sobrescribir / cancelar), modo seguro por flags, `--force` con respaldo en `.acento-backup/AAAAMMDD-HHMMSS/`, `--dry-run` sin escritura, bloque delimitado `<!-- acento-web-orchestrator:start/end -->` en `AGENTS.md` sin sobrescribir contenido del usuario, descubrimiento dinámico de skills en `master-skills/` (sin lista duplicada `ALL_SKILLS`) y códigos de salida distintos de 0 ante errores.
- `install.sh` e `install.ps1`: convertidos en envoltorios finos sobre `node install.mjs` (eliminando la lógica duplicada de respaldo); `install.ps1` conserva y traduce `-Mode`, `-Profile`, `-Target` (más `-Force` y `-DryRun`), y ambos exigen Node.js >= 18 con mensaje claro y código de salida 1 si falta.
- `CREDITS.md`: reescrito con atribución específica por repositorio y autor con enlaces y lenguaje veraz ("adaptado de", "inspirado en"), eliminando las afirmaciones no sostenidas ("reescribir desde cero", "sin solapamientos").
- `README.md`: sección "Licencia y atribuciones" con enlaces a `LICENSE`, `CREDITS.md` y `THIRD_PARTY_NOTICES.md`.
- Los workflows usan `/` como separador y ya no mencionan la carpeta local del autor.
- La "carpeta de proyectos" tiene valor por defecto `../`; `/quiero-iniciar-proyecto` pregunta una vez, en la Ronda 1, si se usa otra ruta.
- `/quiero-iniciar-proyecto`: las skills se copian solo desde `./master-skills/`.
- `/unificar-skills` se marca como "[Avanzado / ejemplo]", pregunta la ruta de la colección en el paso 0 sin asumir ninguna y limita su alcance a la carpeta de trabajo del orquestador. Se marca "(avanzado)" en `README.md` y `AGENTS.md`.
- `install.ps1`: los ejemplos usan `C:\ruta\a\tu-proyecto`.
- Ejemplo Tayrona Travel: los textos `alt` describen las imágenes como ilustraciones generadas con IA, y `brief-proyecto.md` ya no habla de datos reales ni de fotografías.
- `docs/auditoria/baseline.md`: se reemplazaron las rutas literales por descripciones para que el test de rutas pase, y se marcaron los defectos como corregidos.
- `master-skills/master-seo-tecnico/SKILL.md`: reestructurada la sección 2.3 (y actualizados Antipatrones y Checklist) en tres grupos verificados contra Google Search Central y Schema.org al `2026-11-29` (vigentes con rich result o función activa, válidos en Schema.org sin rich result, y no usar por riesgo/deprecación); `FAQPage` queda permitido de forma opcional si coincide exactamente con el contenido visible (sin prometer rich results ni mejoras en IA); `WebSite` (vigente para Site Names) se separa de `SearchAction` (Sitelinks Search Box retirado el `2024-11-21`); `Attorney` se identifica como deprecado en Schema.org a favor de `LegalService`. Se añadió nota de vigencia y se alinearon `.agents/workflows/quiero-iniciar-proyecto.md`, `README.md` y los ejemplos.
- `examples/tayrona-travel/desarrollo/index.html` y `examples/tayrona-travel/seo/datos-schema.md`: añadido nodo `FAQPage` al `@graph` con las 4 preguntas y respuestas idénticas al pie de la letra a los 4 bloques `<details>` visibles.
- `examples/tayrona-travel/desarrollo/assets/vendor/gsap/`: autoalojados `gsap.min.js` y `ScrollTrigger.min.js` desde el paquete npm oficial `gsap@3.15.1` (con `README.md` y `LICENSE.txt` propios, excluidos explícitamente de la licencia MIT del repositorio); `index.html` reemplazó el CDN `cdn.jsdelivr.net` por rutas locales conservando `defer` y orden de carga.
- `master-skills/master-animaciones/SKILL.md`: añadida regla para sitios estáticos sin bundler (vendor local desde npm en `assets/vendor/`, o CDN solo con versión fija exacta, `integrity` SRI y `crossorigin`, prohibiendo versiones flotantes) y actualizado aviso de licencia de GSAP (`verificado 2026-11-29`).
- `CREDITS.md` y `THIRD_PARTY_NOTICES.md`: añadida sección "Software de terceros incluido" y fila #22 para `gsap@3.15.1` (`Standard 'no charge' license`).
- `examples/tayrona-travel/desarrollo/assets/fonts/`: autoalojadas las tipografías variables `Fraunces` y `Plus Jakarta Sans` (`woff2`, `font-display: swap`, precarga del `woff2` principal y licencias `OFL-1.1` completas), eliminando los enlaces y `preconnect` a Google Fonts en `index.html` y `blog/guia-parque-tayrona-santa-marta.html` (registradas en `CREDITS.md` y `THIRD_PARTY_NOTICES.md`).
- `master-skills/master-seo-tecnico/SKILL.md`: marcados `/.well-known/ucp` y WebMCP (`document.modelContext`) como experimentales y no verificados contra especificación oficial (no recomendar como práctica establecida).