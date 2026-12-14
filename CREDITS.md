# Créditos y Atribuciones

**Acento Web Orchestrator** es una arquitectura modular de **11 master skills** en español, **adaptada e inspirada** en skills abiertas, guías de ingeniería y buenas prácticas compartidas por la comunidad en GitHub y en documentación oficial web.

El kit fue auditado, contrastado y sintetizado al español por **Acento Digital by Elkin De Ávila**. Para el detalle completo de licencias (SPDX), avisos de copyright, textos de licencia y fuentes pendientes de verificación o decisión del autor, consulta [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

## Repositorios y autores de referencia

### UX/UI, Plataforma Web y Estilos
- **[GoogleChrome/modern-web-guidance](https://github.com/GoogleChrome/modern-web-guidance)** (Google Chrome, Microsoft Edge, Mozilla Firefox y MDN teams, `Apache-2.0`) — *adaptado* para la regla *Web Platform First* y criterios Baseline en `master-ux-ui`.
- **[pbakaus/impeccable](https://github.com/pbakaus/impeccable)** (Paul Bakaus / Renaissance Geek, Inc., `Apache-2.0`) — *adaptado* para modos de superficie, dirección visual y criterios de motion en `master-ux-ui` y `master-animaciones`, y referenciado en `/editar-visual` (Live Mode local) y `/auditar-web` (`impeccable detect` sin LLM).
- **[anthropics/skills](https://github.com/anthropics/skills)** (Anthropic, `Apache-2.0`) — *inspirado y adaptado* en `frontend-design` para la estética anti-genérica en `master-ux-ui`.
- **[nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill)** (Next Level Builder, `MIT`) — *adaptado* para tokens, accesibilidad, formularios y voz de marca en `master-ux-ui` y `master-copywriting`.
- **[addyosmani/agent-skills](https://github.com/addyosmani/agent-skills)** (Addy Osmani, `MIT`) — *adaptado* en accesibilidad WCAG 2.2 AA, ingeniería de UI y rendimiento (`accessibility-engineering`, `frontend-ui-engineering`, `performance-optimization`) en `master-ux-ui` y `master-seo-tecnico`.
- **[freshtechbro/claudedesignskills](https://github.com/freshtechbro/claudedesignskills)** (`freshtechbro`, `MIT`) — *inspirado* en `modern-web-design` para criterios de diseño web moderno en `master-ux-ui`.
- **[INSANE0777/Awwwards-mcp](https://github.com/INSANE0777/Awwwards-mcp)** (`INSANE0777`, `MIT`) — *inspirado* en `awwwards-design-md` para el contrato de evidencia `observed/inferred/proposed` en `master-ux-ui`.
- **[lindoelio/my-agent-skills](https://github.com/lindoelio/my-agent-skills)** (`lindoelio` y colaboradores; *licencia MIT declarada por el autor en el frontmatter; el repositorio no incluye archivo LICENSE (verificado el 2026-11-29)*) — *adaptado* en `bootstrap-5` y `admin-ui-svelte` para `master-bootstrap-5` y patrones de dashboard en `master-ux-ui`.

### Astro, WordPress y WooCommerce
- **[incluud/astro-agent-skills](https://github.com/incluud/astro-agent-skills)** (Incluud, `MIT`) — *adaptado* para patrones, Content Layer API e integraciones en `master-astro-dev`.
- **[astrolicious/agent-skills](https://github.com/astrolicious/agent-skills)** (`astrolicious`; *licencia MIT declarada por el autor en el frontmatter; el repositorio no incluye archivo LICENSE (verificado el 2026-11-29)*) — *inspirado* en la guía `astro` para `master-astro-dev`.
- **[jorgerosal/wordpress-skills](https://github.com/jorgerosal/wordpress-skills)** (Jorge Rosal, `MIT`) — *adaptado* para arquitectura WordPress, seguridad, ACF, WPGraphQL, WooCommerce HPOS y rendimiento en `master-wp-custom` y `master-woocommerce`.
- **[WordPress/agent-skills](https://github.com/WordPress/agent-skills)** (WordPress Contributors, `GPL-2.0-or-later`) — *inspirado en* su cobertura temática de bloques, `theme.json`, Interactivity API, WP-CLI, PHPStan y Playground en `master-wp-custom` (sin coincidencias de redacción ni copia de código; ver detalle en [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)).

### SEO Técnico, CRO, Copywriting y Medición
- **[AgriciDaniel/claude-seo](https://github.com/AgriciDaniel/claude-seo)** (AgriciDaniel, `MIT`) — *adaptado* para auditoría técnica, Schema.org, sitemaps, `hreflang`, GEO/AEO, SEO local y e-commerce en `master-seo-tecnico`, `master-copywriting` y `master-woocommerce`.
- **[coreyhaines31/marketingskills](https://github.com/coreyhaines31/marketingskills)** (Corey Haines, `MIT`) — *adaptado* para CRO, A/B testing (ASA), ofertas, popups, pricing, lead magnets, copywriting, edición *Seven Sweeps*, analítica, tracking y SEO en `master-cro`, `master-copywriting`, `master-tracking` y `master-seo-tecnico` (incluye técnicas acreditadas a **[retieedra-profound/skills-marketing-library](https://github.com/retieedra-profound/skills-marketing-library)**, Profound, `MIT`).
- **[wondelai/skills](https://github.com/wondelai/skills)** (`wondelai`, `MIT`) — *adaptado* en `cro-methodology` para investigación de objeciones, matriz O/CO y *Proof Sandwich* en `master-cro`.
- **[blader/humanizer](https://github.com/blader/humanizer)** (Siqi Chen / `blader`, `MIT`) — *adaptado* para la guía de humanización anti-IA en `master-copywriting` y `references/patrones-anti-ia.md`.
- **[ConversionKit/conversion-tracking](https://github.com/ConversionKit/conversion-tracking)** (`ConversionKit`) — referencia conceptual en `master-tracking` (a través de `coreyhaines31/marketingskills`), sin texto copiado y sin licencia explícita en la fuente.
- **[AgentGEO — arXiv:2603.09296](https://arxiv.org/abs/2603.09296) / [zhihuat.github.io/agentgeo](https://zhihuat.github.io/agentgeo/) / [zhihuat/AgentGEO_Code](https://github.com/zhihuat/AgentGEO_Code)** (Zhihua Tian et al.; código de referencia bajo `MIT` en upstream) — *inspiración conceptual* (sin código ni texto copiado) para diagnóstico por capas de fallos de citación IA, señal/ruido, prevención de *window truncation* y ediciones quirúrgicas mínimas en `master-seo-tecnico` y `master-copywriting` (consultado junto a la cobertura de [Search Engine Journal](https://www.searchenginejournal.com/adding-stats-quotes-barely-moved-ai-citations-study-finds/600401/) el `2026-12-07`).

### Animaciones Web
- **[greensock/gsap-skills](https://github.com/greensock/gsap-skills)** (GreenSock, `MIT`) — *adaptado* para GSAP Core, Timelines, ScrollTrigger, plugins, React/frameworks y rendimiento en `master-animaciones`.
- **[emilkowalski/skills](https://github.com/emilkowalski/skills)** (Emil Kowalski, `MIT`) — *adaptado* en `improve-animations` para curvas, escala de duraciones y microinteracciones en `master-animaciones`.
- **[sickn33/agentic-awesome-skills](https://github.com/sickn33/agentic-awesome-skills)** (`sickn33` y colaboradores de la comunidad; texto bajo `CC-BY-4.0`, código bajo `MIT`) — *inspirado* en `antigravity-design-expert` para 3 criterios de rendimiento GPU en `master-animaciones`.
- **[oil-oil/oil-motion](https://github.com/oil-oil/oil-motion)** (`oil-oil`) — *inspiración conceptual* (sin código copiado) para la skill opcional `master-motion-interactivo` (secuencias multimedia ligadas al scroll/drag con póster LCP y degradación accesible).

### Sistema Visual, Edición Local y QA Integral (v0.5.0)
- **[VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md)** — *inspiración conceptual* para la estandarización de `diseno/DESIGN.md` en `_templates/DESIGN.md.tpl` y `/definir-diseno`.
- **[Nutlope/hallmark](https://github.com/Nutlope/hallmark)** (Hassan El Mghari) — *inspiración conceptual* para ofrecer direcciones estéticas curadas en `/definir-diseno`.
- **[Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill)** — *inspiración conceptual* para continuar o rediseñar proyectos existentes en `/retomar-proyecto`.
- **[juliobsz/skills](https://github.com/juliobsz/skills)** (Julio Barbosa) — *inspiración conceptual* (sin código copiado) para la rúbrica ponderada en navegador de `auditor-calidad-web` (`/auditar-web`).

## Software de terceros referenciado (no incluido)
- **GSAP** ([https://gsap.com](https://gsap.com)) — **no incluido** en este repositorio; referenciado en `master-animaciones` para instalación por `npm` o carga por CDN (con versión fija exacta y SRI) bajo su licencia oficial *Standard "No Charge" License* ([https://gsap.com/standard-license](https://gsap.com/standard-license)). Quien use GSAP en un proyecto es responsable de aceptar su licencia.
- **React Bits** ([https://github.com/DavidHDev/react-bits](https://github.com/DavidHDev/react-bits)) — **no incluido** en este repositorio; referenciado de forma condicional en `master-animaciones` únicamente como catálogo opcional para proyectos que ya usen React/Next.js o islas Astro.

## Estándares y documentación oficial consultada
Además de los repositorios anteriores, las reglas toman como referencia la documentación pública de W3C/MDN Baseline, WCAG 2.2, Astro, WordPress Core, WooCommerce, RFC 9309, Google Search Central, Schema.org y principios estadísticos de la ASA.

Si deseas proponer mejoras, corregir una atribución o reportar un error técnico, abre un *Issue* o *Pull Request* en este repositorio.
