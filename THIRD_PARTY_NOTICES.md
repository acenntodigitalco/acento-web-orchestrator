# Avisos de Terceros y Licencias (Third-Party Notices)

> **Aviso importante:** Este documento registra las fuentes de terceros identificadas durante la auditoría del kit, sus licencias consultadas y los avisos requeridos por cada licencia. **No constituye asesoría legal.**

**Fecha de consulta y verificación:** `2026-11-29`  
**Evidencia revisada:** archivos de trazabilidad de la auditoría, archivos `LICENSE` / `NOTICE` / `package.json` / `SKILL.md` de la colección original del autor y consulta en línea de los repositorios en GitHub.  
**Comparación textual (`diff` / coincidencia de líneas ≥ 45 caracteres):** se compararon las 10 master skills (y `master-copywriting/references/*`) contra los archivos originales. Todas las master skills están redactadas y sintetizadas en español: 8 de 10 presentan **0 líneas literales coincidentes**; `master-astro-dev` coincide en 3 líneas estándar de la API pública `astro:content` y `master-woocommerce` en 1 línea estándar de declaración HPOS (`FeaturesUtil::class`). Por tanto, el grado de uso corresponde a **ideas, reglas técnicas y estructura adaptadas en español**, salvo esas 4 líneas estándar de API.

---

## 1. Tabla de fuentes identificadas y clasificación

| # | Repositorio / Fuente | URL | Autor | Licencia (SPDX) | Consulta | Master skills que usan material suyo | Grado de uso | Clasificación |
|---|---|---|---|---|---|---|---|---|
| 1 | `addyosmani/agent-skills` | https://github.com/addyosmani/agent-skills | Addy Osmani | `MIT` | 2026-11-29 | `master-ux-ui`, `master-seo-tecnico` | Idea y estructura adaptadas en español (0 líneas literales) | Compatible con MIT |
| 2 | `incluud/astro-agent-skills` | https://github.com/incluud/astro-agent-skills | Incluud | `MIT` | 2026-11-29 | `master-astro-dev` | Idea y estructura adaptadas en español (+3 líneas de API estándar `astro:content`) | Compatible con MIT |
| 3 | `AgriciDaniel/claude-seo` *(incluye copia exacta `seo-technical`)* | https://github.com/AgriciDaniel/claude-seo | AgriciDaniel | `MIT` | 2026-11-29 | `master-seo-tecnico`, `master-copywriting`, `master-woocommerce` | Idea y estructura adaptadas en español (0 líneas literales) | Compatible con MIT |
| 4 | `greensock/gsap-skills` | https://github.com/greensock/gsap-skills | GreenSock | `MIT` | 2026-11-29 | `master-animaciones` | Idea y estructura adaptadas en español (0 líneas literales) | Compatible con MIT |
| 5 | `pbakaus/impeccable` | https://github.com/pbakaus/impeccable | Paul Bakaus (Renaissance Geek, Inc.) | `Apache-2.0` *(con `NOTICE.md`)* | 2026-11-29 | `master-ux-ui`, `master-animaciones` | Idea y estructura adaptadas en español (0 líneas literales) | Compatible con MIT (con `NOTICE`) |
| 6 | `GoogleChrome/modern-web-guidance` *(src: `modern-web-guidance-src`)* | https://github.com/GoogleChrome/modern-web-guidance | Google Chrome, Microsoft Edge, Mozilla Firefox y MDN teams | `Apache-2.0` | 2026-11-29 | `master-ux-ui` | Idea y estructura adaptadas en español (0 líneas literales) | Compatible con MIT |
| 7 | `nextlevelbuilder/ui-ux-pro-max-skill` | https://github.com/nextlevelbuilder/ui-ux-pro-max-skill | Next Level Builder | `MIT` | 2026-11-29 | `master-ux-ui`, `master-copywriting` | Idea y estructura adaptadas en español (0 líneas literales) | Compatible con MIT |
| 8 | `jorgerosal/wordpress-skills` | https://github.com/jorgerosal/wordpress-skills | Jorge Rosal | `MIT` | 2026-11-29 | `master-wp-custom`, `master-woocommerce` | Idea y estructura adaptadas en español (+1 línea de API estándar HPOS) | Compatible con MIT |
| 9 | `blader/humanizer` | https://github.com/blader/humanizer | Siqi Chen (`blader`) | `MIT` | 2026-11-29 | `master-copywriting` | Idea y taxonomía adaptadas en español (0 líneas literales) | Compatible con MIT |
| 10 | `coreyhaines31/marketingskills` *(17 sub-skills)* | https://github.com/coreyhaines31/marketingskills | Corey Haines | `MIT` | 2026-11-29 | `master-cro`, `master-copywriting`, `master-tracking`, `master-seo-tecnico` | Idea y estructura adaptadas en español (0 líneas literales) | Compatible con MIT |
| 11 | `retieedra-profound/skills-marketing-library` *(atribuido dentro de `marketingskills`)* | https://github.com/retieedra-profound/skills-marketing-library | Profound / `retieedra-profound` | `MIT` | 2026-11-29 | `master-copywriting` | Idea adaptada en español vía `copywriting`/`copy-editing` (0 líneas literales) | Compatible con MIT |
| 12 | `wondelai/skills` (`cro-methodology`) | https://github.com/wondelai/skills | `wondelai` | `MIT` | 2026-11-29 | `master-cro` | Idea y estructura adaptadas en español (0 líneas literales) | Compatible con MIT |
| 13 | `emilkowalski/skills` (`improve-animations`) | https://github.com/emilkowalski/skills | Emil Kowalski | `MIT` | 2026-11-29 | `master-animaciones` | Idea y principios adaptados en español (0 líneas literales) | Compatible con MIT |
| 14 | `anthropics/skills` (`frontend-design`) | https://github.com/anthropics/skills | Anthropic | `Apache-2.0` | 2026-11-29 | `master-ux-ui` | Idea y dirección estética adaptadas en español (0 líneas literales) | Compatible con MIT |
| 15 | `freshtechbro/claudedesignskills` (`modern-web-design`) | https://github.com/freshtechbro/claudedesignskills | `freshtechbro` | `MIT` | 2026-11-29 | `master-ux-ui` | Idea y criterios adaptados en español (0 líneas literales) | Compatible con MIT |
| 16 | `INSANE0777/Awwwards-mcp` (`awwwards-design-md`) | https://github.com/INSANE0777/Awwwards-mcp | `INSANE0777` | `MIT` | 2026-11-29 | `master-ux-ui` | Idea de contrato de evidencia adaptada en español (0 líneas literales) | Compatible con MIT |
| 17 | `sickn33/agentic-awesome-skills` (`antigravity-design-expert`) | https://github.com/sickn33/agentic-awesome-skills | `sickn33` y colaboradores (`source: community`) | `CC-BY-4.0` (texto) / `MIT` (código) | 2026-11-29 | `master-animaciones` | 3 criterios generales de rendimiento GPU adaptados en español (0 líneas literales) | Conservada con atribución y mención de `CC-BY-4.0` para el texto |
| 18 | `WordPress/agent-skills` | https://github.com/WordPress/agent-skills | WordPress Contributors | `GPL-2.0-or-later` | 2026-11-29 | `master-wp-custom` | Inspirado en su alcance temático (comparado vs. 174 archivos: 0 líneas ≥ 20 chars, 0 encabezados, 0 bloques de código, 0 frases de 8 palabras) | Inspiración sin copia literal *(decisión final del autor sobre GPLv2+)* |
| 19 | `lindoelio/my-agent-skills` (`bootstrap-5`, `admin-ui-svelte`) | https://github.com/lindoelio/my-agent-skills | `lindoelio` / comunidad | Licencia MIT declarada por el autor en el frontmatter; el repositorio no incluye archivo `LICENSE` (verificado el 2026-11-29) | 2026-11-29 | `master-bootstrap-5`, `master-ux-ui` | Idea y estructura adaptadas en español (0 líneas literales) | Conservada *(licencia no confirmada por archivo `LICENSE`; ver borrador de issue)* |
| 20 | `astrolicious/agent-skills` (`astro`) | https://github.com/astrolicious/agent-skills | `astrolicious` / frontmatter `Astro Team` | Licencia MIT declarada por el autor en el frontmatter; el repositorio no incluye archivo `LICENSE` (verificado el 2026-11-29) | 2026-11-29 | `master-astro-dev` | Idea y guía adaptadas en español (0 líneas literales) | Conservada *(licencia no confirmada por archivo `LICENSE`; ver borrador de issue)* |
| 21 | `ConversionKit/conversion-tracking` *(referencia indirecta en `marketingskills`)* | https://github.com/ConversionKit/conversion-tracking | `ConversionKit` | Sin licencia explícita en la fuente | 2026-11-29 | `master-tracking` *(indirecta)* | Referencia conceptual, sin texto copiado (vs. 72 archivos: 0 shingles de 8 palabras, 0 títulos, solo 1 línea estándar `window.dataLayer.push({`) | Conservada como referencia conceptual, sin texto copiado y sin licencia explícita en la fuente |
| 22 | `gsap@3.15.1` *(software incluido en ejemplo estático)* | https://www.npmjs.com/package/gsap | GreenSock / Webflow (Jack Doyle) | `Standard 'no charge' license` (https://gsap.com/standard-license — propietario, no MIT) | 2026-11-29 | `examples/tayrona-travel/desarrollo/assets/vendor/gsap/` (`gsap.min.js`, `ScrollTrigger.min.js`) | Distribución sin modificar desde paquete npm oficial `gsap@3.15.1` | Software de terceros excluido de MIT — **redistribución en repo público por confirmar por el autor** (ver Sección 3.5 y `assets/vendor/gsap/LICENSE.txt`) |
| 23 | `Fraunces` (`@fontsource-variable/fraunces@5.3.0`) | https://github.com/undercasetype/Fraunces | The Fraunces Project Authors | `OFL-1.1` | 2026-11-29 | `examples/tayrona-travel/desarrollo/assets/fonts/` (`fraunces-latin-wght-*.woff2`) | Tipografía variable autoalojada sin modificar desde paquete npm oficial | Tipografía de terceros bajo `OFL-1.1` excluida de MIT (licencia completa en `assets/fonts/OFL-Fraunces.txt`) |
| 24 | `Plus Jakarta Sans` (`@fontsource-variable/plus-jakarta-sans@5.3.0`) | https://github.com/tokotype/PlusJakartaSans | The Plus Jakarta Sans Project Authors | `OFL-1.1` | 2026-11-29 | `examples/tayrona-travel/desarrollo/assets/fonts/` (`plus-jakarta-sans-latin-wght-normal.woff2`) | Tipografía variable autoalojada sin modificar desde paquete npm oficial | Tipografía de terceros bajo `OFL-1.1` excluida de MIT (licencia completa en `assets/fonts/OFL-Plus-Jakarta-Sans.txt`) |

---

## 2. Fuentes que requieren decisión del autor o verificación de permiso

### 2.1 Referencia bajo copyleft — `WordPress/agent-skills` (`GPL-2.0-or-later`)
- **Fuente:** `WordPress/agent-skills` (https://github.com/WordPress/agent-skills) — `Copyright (C) 2026 WordPress Contributors`, licencia **GNU General Public License v2.0 or later (`GPL-2.0-or-later`)**.
- **Master skill relacionada:** `master-wp-custom`.
- **Resultado de comparación directa (174 archivos originales vs. `master-wp-custom/SKILL.md`):**
  - `0` líneas coincidentes (umbral ≥ 20 caracteres).
  - `0 / 2,536` secuencias coincidentes de 8 palabras.
  - `0 / 17` encabezados coincidentes y `0` bloques de código copiados.
  - Las únicas 5 coincidencias de 5–6 palabras corresponden exclusivamente a nombres técnicos de APIs/flags públicos de WordPress (`esc_url( get_theme_file_uri(...) )`, `wp_interactivity_data_wp_context`, `--blueprint-may-read-adjacent-files`, `require '/wordpress/wp-load.php'`).
  - Redacción y estructura propias en español: se atribuye como **"inspirado en"** (no como obra derivada) en `CREDITS.md`.
- **Nota para el autor (no es asesoría legal):** La licencia GPLv2+ es *copyleft*. Dado que no existen coincidencias de redacción ni traducción directa, se documenta como fuente de inspiración; si el autor desea máxima cautela legal, puede mantenerlo así, consultar asesoría legal o licenciar `master-wp-custom` por separado bajo `GPL-2.0-or-later`.

### 2.2 Fuentes sin archivo `LICENSE` en el repositorio (decisión del autor: conservar con aviso veraz)

1. **`lindoelio/my-agent-skills`** (`bootstrap-5`, `admin-ui-svelte`) — **licencia MIT declarada por el autor en el frontmatter; el repositorio no incluye archivo `LICENSE` (verificado el 2026-11-29)**. No se presenta como licencia confirmada por archivo. Usada como referencia en `master-bootstrap-5` y en el bloque de dashboard de `master-ux-ui`.
2. **`astrolicious/agent-skills`** (`astro`) — **licencia MIT declarada por el autor en el frontmatter; el repositorio no incluye archivo `LICENSE` (verificado el 2026-11-29)**. No se presenta como licencia confirmada por archivo. Usada como referencia en `master-astro-dev`.
3. **`ConversionKit/conversion-tracking`** — **referencia conceptual, sin texto copiado y sin licencia explícita en la fuente** (referenciada indirectamente en `master-tracking` a través de `coreyhaines31/marketingskills`). Comparación directa contra los 72 archivos de `conversion-tracking`:
   - `1` línea exacta ≥ 20 caracteres: la llamada estándar `window.dataLayer.push({`.
   - `0 / 2,205` shingles de 8 palabras y `0 / 14` títulos coincidentes.
   - Las coincidencias de 5–6 palabras corresponden únicamente a nombres estándar de eventos GA4 (`purchase`, `view_item`, `add_to_cart`, `begin_checkout`), parámetros de Consent Mode v2 (`ad_storage`, `ad_user_data`, `ad_personalization`) y nombres de APIs de plataformas (`Meta Advanced Matching`, `TikTok ttq.identify`).

Para solicitar amablemente la incorporación del archivo `LICENSE` en los tres repositorios anteriores, consulta los borradores en [`docs/auditoria/issues-licencia.md`](docs/auditoria/issues-licencia.md).

*(Sobre `sickn33/agentic-awesome-skills` / `antigravity-design-expert`: conservada por decisión del autor con atribución explícita a la fuente y mención de `CC-BY-4.0` para el texto en `CREDITS.md` y en la Sección 3.3 de este documento.)*

---

## 3. Avisos de copyright y textos de licencia (fuentes compatibles)

### 3.1 Fuentes bajo Licencia MIT

Los siguientes avisos de copyright corresponden a las fuentes bajo **MIT License** citadas en la Sección 1:

- `addyosmani/agent-skills`: `Copyright (c) 2025 Addy Osmani`
- `incluud/astro-agent-skills`: `Copyright (c) 2026 Incluud`
- `AgriciDaniel/claude-seo`: `Copyright (c) 2026 agricidaniel`
- `greensock/gsap-skills`: `Copyright (c) 2026 GreenSock`
- `nextlevelbuilder/ui-ux-pro-max-skill`: `Copyright (c) 2024 Next Level Builder`
- `jorgerosal/wordpress-skills`: `Copyright (c) 2026 Jorge Rosal`
- `blader/humanizer`: `Copyright (c) 2025 Siqi Chen`
- `coreyhaines31/marketingskills`: `Copyright (c) 2026 Corey Haines`
- `retieedra-profound/skills-marketing-library`: Profound / `retieedra-profound` (MIT)
- `wondelai/skills` (`cro-methodology`): `wondelai` (MIT)
- `emilkowalski/skills`: `Copyright (c) 2026 Emil Kowalski`
- `freshtechbro/claudedesignskills`: `freshtechbro` (MIT)
- `INSANE0777/Awwwards-mcp`: `INSANE0777` (MIT)
- `sickn33/agentic-awesome-skills` (código/framework): `sickn33` y colaboradores (MIT)

Texto de la Licencia MIT aplicable a las fuentes anteriores:

```text
MIT License

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

---

### 3.2 Fuentes bajo Licencia Apache 2.0

Aplicable a:
- `pbakaus/impeccable` — Paul Bakaus / Renaissance Geek, Inc. (https://github.com/pbakaus/impeccable)
- `GoogleChrome/modern-web-guidance` — Google Chrome, Microsoft Edge, Mozilla Firefox y MDN teams (https://github.com/GoogleChrome/modern-web-guidance)
- `anthropics/skills` (`frontend-design`) — Anthropic (https://github.com/anthropics/skills)

#### Aviso `NOTICE` conservado de `pbakaus/impeccable` (Sección 4(d) de Apache-2.0)

```text
# Third-Party Notices

This project includes content derived from third-party work, used under the terms of its original license.

## Platform Design Skills

The `skill/reference/ios.md` and `skill/reference/android.md` platform reference files are distilled from ehmo's `platform-design-skills` (Apple Human Interface Guidelines and Material Design 3 rules), rewritten in Impeccable's voice.

**Original work:** https://github.com/ehmo/platform-design-skills
**Original license:** MIT
**Author:** ehmo

## Fonts in the browser extension

The browser extension ships two fonts under `extension/fonts/`, each with its licence text beside it.

**Albert Sans** (`albertsans.ttf`)
**Original work:** https://github.com/usted/Albert-Sans
**Original license:** SIL Open Font License 1.1 (`albertsans-OFL.txt`)
**Copyright:** 2021 The Albert Sans Project Authors

**Alumni Sans** (`alumnisans.ttf`)
**Original work:** https://github.com/googlefonts/alumni
**Original license:** SIL Open Font License 1.1 (`alumnisans-OFL.txt`)
**Copyright:** 2015 The Alumni Sans Project Authors

## Consent rules in the browser extension

The browser extension's journeys answer cookie and consent banners with DuckDuckGo's autoconsent: its engine and rule set, unmodified, ship in `extension/walks/consent-rules.js` behind a small bridge of our own.

**Original work:** https://github.com/duckduckgo/autoconsent (its `dist/autoconsent.playwright.js` and `rules/compact-rules.json`, at the version named on the first line of `consent-rules.js`)
**Original license:** Mozilla Public License 2.0, https://mozilla.org/MPL/2.0/ (the whole of `consent-rules.js`, our bridge included; the rest of this repository is Apache-2.0)
**Copyright:** DuckDuckGo, Inc.
```

#### Texto completo de la Apache License 2.0

```text
Apache License
                           Version 2.0, January 2004
                        http://www.apache.org/licenses/

   TERMS AND CONDITIONS FOR USE, REPRODUCTION, AND DISTRIBUTION

   1. Definitions.

      "License" shall mean the terms and conditions for use, reproduction,
      and distribution as defined by Sections 1 through 9 of this document.

      "Licensor" shall mean the copyright owner or entity authorized by
      the copyright owner that is granting the License.

      "Legal Entity" shall mean the union of the acting entity and all
      other entities that control, are controlled by, or are under common
      control with that entity. For the purposes of this definition,
      "control" means (i) the power, direct or indirect, to cause the
      direction or management of such entity, whether by contract or
      otherwise, or (ii) ownership of fifty percent (50%) or more of the
      outstanding shares, or (iii) beneficial ownership of such entity.

      "You" (or "Your") shall mean an individual or Legal Entity
      exercising permissions granted by this License.

      "Source" form shall mean the preferred form for making modifications,
      including but not limited to software source code, documentation
      source, and configuration files.

      "Object" form shall mean any form resulting from mechanical
      transformation or translation of a Source form, including but
      not limited to compiled object code, generated documentation,
      and conversions to other media types.

      "Work" shall mean the work of authorship, whether in Source or
      Object form, made available under the License, as indicated by a
      copyright notice that is included in or attached to the work
      (an example is provided in the Appendix below).

      "Derivative Works" shall mean any work, whether in Source or Object
      form, that is based on (or derived from) the Work and for which the
      editorial revisions, annotations, elaborations, or other modifications
      represent, as a whole, an original work of authorship. For the purposes
      of this License, Derivative Works shall not include works that remain
      separable from, or merely link (or bind by name) to the interfaces of,
      the Work and Derivative Works thereof.

      "Contribution" shall mean any work of authorship, including
      the original version of the Work and any modifications or additions
      to that Work or Derivative Works thereof, that is intentionally
      submitted to the Licensor for inclusion in the Work by the copyright
      owner or by an individual or Legal Entity authorized to submit on
      behalf of the copyright owner. For the purposes of this definition,
      "submitted" means any form of electronic, verbal, or written
      communication sent to the Licensor or its representatives, including
      but not limited to communication on electronic mailing lists, source
      code control systems, and issue tracking systems that are managed by,
      or on behalf of, the Licensor for the purpose of discussing and
      improving the Work, but excluding communication that is conspicuously
      marked or otherwise designated in writing by the copyright owner as
      "Not a Contribution."

      "Contributor" shall mean Licensor and any individual or Legal Entity
      on behalf of whom a Contribution has been received by Licensor and
      subsequently incorporated within the Work.

   2. Grant of Copyright License. Subject to the terms and conditions of
      this License, each Contributor hereby grants to You a perpetual,
      worldwide, non-exclusive, no-charge, royalty-free, irrevocable
      copyright license to reproduce, prepare Derivative Works of,
      publicly display, publicly perform, sublicense, and distribute the
      Work and such Derivative Works in Source or Object form.

   3. Grant of Patent License. Subject to the terms and conditions of
      this License, each Contributor hereby grants to You a perpetual,
      worldwide, non-exclusive, no-charge, royalty-free, irrevocable
      (except as stated in this section) patent license to make, have made,
      use, offer to sell, sell, import, and otherwise transfer the Work,
      where such license applies only to those patent claims licensable
      by such Contributor that are necessarily infringed by their
      Contribution(s) alone or by combination of their Contribution(s)
      with the Work to which such Contribution(s) was submitted. If You
      institute patent litigation against any entity (including a
      cross-claim or counterclaim in a lawsuit) alleging that the Work
      or a Contribution incorporated within the Work constitutes direct
      or contributory patent infringement, then any patent licenses
      granted to You under this License for that Work shall terminate
      as of the date such litigation is filed.

   4. Redistribution. You may reproduce and distribute copies of the
      Work or Derivative Works thereof in any medium, with or without
      modifications, and in Source or Object form, provided that You
      meet the following conditions:

      (a) You must give any other recipients of the Work or
          Derivative Works a copy of this License; and

      (b) You must cause any modified files to carry prominent notices
          stating that You changed the files; and

      (c) You must retain, in the Source form of any Derivative Works
          that You distribute, all copyright, patent, trademark, and
          attribution notices from the Source form of the Work,
          excluding those notices that do not pertain to any part of
          the Derivative Works; and

      (d) If the Work includes a "NOTICE" text file as part of its
          distribution, then any Derivative Works that You distribute must
          include a readable copy of the attribution notices contained
          within such NOTICE file, excluding those notices that do not
          pertain to any part of the Derivative Works, in at least one
          of the following places: within a NOTICE text file distributed
          as part of the Derivative Works; within the Source form or
          documentation, if provided along with the Derivative Works; or,
          within a display generated by the Derivative Works, if and
          wherever such third-party notices normally appear. The contents
          of the NOTICE file are for informational purposes only and
          do not modify the License. You may add Your own attribution
          notices within Derivative Works that You distribute, alongside
          or as an addendum to the NOTICE text from the Work, provided
          that such additional attribution notices cannot be construed
          as modifying the License.

      You may add Your own copyright statement to Your modifications and
      may provide additional or different license terms and conditions
      for use, reproduction, or distribution of Your modifications, or
      for any such Derivative Works as a whole, provided Your use,
      reproduction, and distribution of the Work otherwise complies with
      the conditions stated in this License.

   5. Submission of Contributions. Unless You explicitly state otherwise,
      any Contribution intentionally submitted for inclusion in the Work
      by You to the Licensor shall be under the terms and conditions of
      this License, without any additional terms or conditions.
      Notwithstanding the above, nothing herein shall supersede or modify
      the terms of any separate license agreement you may have executed
      with Licensor regarding such Contributions.

   6. Trademarks. This License does not grant permission to use the trade
      names, trademarks, service marks, or product names of the Licensor,
      except as required for reasonable and customary use in describing the
      origin of the Work and reproducing the content of the NOTICE file.

   7. Disclaimer of Warranty. Unless required by applicable law or
      agreed to in writing, Licensor provides the Work (and each
      Contributor provides its Contributions) on an "AS IS" BASIS,
      WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or
      implied, including, without limitation, any warranties or conditions
      of TITLE, NON-INFRINGEMENT, MERCHANTABILITY, or FITNESS FOR A
      PARTICULAR PURPOSE. You are solely responsible for determining the
      appropriateness of using or redistributing the Work and assume any
      risks associated with Your exercise of permissions under this License.

   8. Limitation of Liability. In no event and under no legal theory,
      whether in tort (including negligence), contract, or otherwise,
      unless required by applicable law (such as deliberate and grossly
      negligent acts) or agreed to in writing, shall any Contributor be
      liable to You for damages, including any direct, indirect, special,
      incidental, or consequential damages of any character arising as a
      result of this License or out of the use or inability to use the
      Work (including but not limited to damages for loss of goodwill,
      work stoppage, computer failure or malfunction, or any and all
      other commercial damages or losses), even if such Contributor
      has been advised of the possibility of such damages.

   9. Accepting Warranty or Additional Liability. While redistributing
      the Work or Derivative Works thereof, You may choose to offer,
      and charge a fee for, acceptance of support, warranty, indemnity,
      or other liability obligations and/or rights consistent with this
      License. However, in accepting such obligations, You may act only
      on Your own behalf and on Your sole responsibility, not on behalf
      of any other Contributor, and only if You agree to indemnify,
      defend, and hold each Contributor harmless for any liability
      incurred by, or claims asserted against, such Contributor by reason
      of your accepting any such warranty or additional liability.

   END OF TERMS AND CONDITIONS

   Copyright 2025 Paul Bakaus

   Licensed under the Apache License, Version 2.0 (the "License");
   you may not use this file except in compliance with the License.
   You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.
```

---

### 3.3 Aviso de atribución Creative Commons Attribution 4.0 International (`CC-BY-4.0`)

Aplicable a la documentación y textos originales de:
- **Obra:** `agentic-awesome-skills` (`antigravity-design-expert`)
- **Autor:** `sickn33` y colaboradores de la comunidad
- **Fuente:** https://github.com/sickn33/agentic-awesome-skills
- **Licencia:** Creative Commons Attribution 4.0 International (`CC-BY-4.0`) — texto legal completo en https://creativecommons.org/licenses/by/4.0/legalcode
- **Cambios realizados:** ideas generales de rendimiento GPU adaptadas y sintetizadas en español dentro de `master-animaciones`.

---

### 3.4 Aviso de copyright de `WordPress/agent-skills` (`GPL-2.0-or-later` — pendiente de decisión del autor)

```text
Agent Skills for WordPress
Copyright (C) 2026 WordPress Contributors

This program is free software; you can redistribute it and/or modify
it under the terms of the GNU General Public License as published by
the Free Software Foundation; either version 2 of the License, or
(at your option) any later version.
```

Texto completo de GPLv2: https://www.gnu.org/licenses/old-licenses/gpl-2.0.en.html

---

### 3.5 Software de terceros incluido en ejemplos — GSAP (`gsap@3.15.1`)

Los archivos `examples/tayrona-travel/desarrollo/assets/vendor/gsap/gsap.min.js` y `ScrollTrigger.min.js` provienen del paquete npm oficial `gsap@3.15.1` (`shasum: 593af220d8bec874b30c4f4b2f459057bf6fe5a1`, verificado el `2026-11-29`) y **no están cubiertos por la licencia MIT** de este repositorio:

```text
GSAP 3.15.1
Copyright (c) 2008-2026, GreenSock. All rights reserved.
License: Standard 'no charge' license: https://gsap.com/standard-license.
```

Consulta el detalle del paquete y los avisos literales en [`examples/tayrona-travel/desarrollo/assets/vendor/gsap/README.md`](examples/tayrona-travel/desarrollo/assets/vendor/gsap/README.md) y [`LICENSE.txt`](examples/tayrona-travel/desarrollo/assets/vendor/gsap/LICENSE.txt). **Nota de verificación:** el paquete npm `gsap@3.15.1` no incluye el texto íntegro del contrato legal; la cláusula exacta de redistribución de los archivos compilados dentro de un repositorio público bajo MIT queda **por confirmar por el autor** leyendo directamente `https://gsap.com/standard-license`.

---

### 3.6 Tipografías incluidas en ejemplos — SIL Open Font License 1.1 (`OFL-1.1`)

Las tipografías variables `.woff2` autoalojadas en `examples/tayrona-travel/desarrollo/assets/fonts/` **no están cubiertas por la licencia MIT** de este repositorio y se redistribuyen bajo **SIL Open Font License, Version 1.1 (`OFL-1.1`)** acompañadas del texto íntegro de su licencia junto a los archivos `.woff2`:

- **Fraunces** (`@fontsource-variable/fraunces@5.3.0`): `fraunces-latin-wght-normal.woff2` y `fraunces-latin-wght-italic.woff2`
  - Copyright: `Copyright 2020 The Fraunces Project Authors (github.com/undercasetype/Fraunces)`
  - Texto completo de licencia junto a las fuentes: [`examples/tayrona-travel/desarrollo/assets/fonts/OFL-Fraunces.txt`](examples/tayrona-travel/desarrollo/assets/fonts/OFL-Fraunces.txt)
- **Plus Jakarta Sans** (`@fontsource-variable/plus-jakarta-sans@5.3.0`): `plus-jakarta-sans-latin-wght-normal.woff2`
  - Copyright: `Copyright 2020 The Plus Jakarta Sans Project Authors (https://github.com/tokotype/PlusJakartaSans)`
  - Texto completo de licencia junto a las fuentes: [`examples/tayrona-travel/desarrollo/assets/fonts/OFL-Plus-Jakarta-Sans.txt`](examples/tayrona-travel/desarrollo/assets/fonts/OFL-Plus-Jakarta-Sans.txt)
