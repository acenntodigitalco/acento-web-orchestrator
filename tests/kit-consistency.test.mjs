import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(fileURLToPath(import.meta.url), "..", "..");

function extractSection(markdown, heading) {
  const escaped = heading.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const match = markdown.match(new RegExp(`^${escaped}[\\r\\n]+([\\s\\S]*?)(?=^##\\s|\\Z)`, "m"));
  assert.ok(match, `No se encontró la sección "${heading}" en AGENTS.md`);
  return match[1];
}

function extractFirstColumnCodeItems(sectionText) {
  const items = [];
  for (const line of sectionText.split(/\r?\n/)) {
    const row = line.match(/^\|\s*`([^`]+)`[^|]*\|/);
    if (row) items.push(row[1].trim());
  }
  return items;
}

test("cada agente y workflow listado en AGENTS.md existe como archivo", () => {
  const agentsMd = readFileSync(join(root, "AGENTS.md"), "utf8");

  const commandsSection = extractSection(agentsMd, "## Comandos disponibles (workflows en `.agents/workflows/`)");
  const commands = extractFirstColumnCodeItems(commandsSection);
  assert.ok(commands.length >= 12, `Se esperaban al menos 12 comandos en AGENTS.md, encontrados: ${commands.length}`);

  for (const requiredCmd of [
    "/quiero-iniciar-proyecto",
    "/descubrimiento-cliente",
    "/actualizar-base-de-verdad",
    "/definir-estrategia",
    "/definir-copys",
    "/definir-diseno",
    "/editar-visual",
    "/auditar-web",
    "/retomar-proyecto",
    "/estado-proyecto"
  ]) {
    assert.ok(commands.includes(requiredCmd), `AGENTS.md debe listar el comando "${requiredCmd}"`);
  }

  for (const cmd of commands) {
    assert.ok(cmd.startsWith("/"), `El comando "${cmd}" debe iniciar con /`);
    const fileName = cmd.slice(1) + ".md";
    const filePath = join(root, ".agents", "workflows", fileName);
    assert.ok(existsSync(filePath), `Falta el workflow listado en AGENTS.md: .agents/workflows/${fileName}`);
  }

  const teamSection = extractSection(agentsMd, "## Equipo de agentes");
  const agents = extractFirstColumnCodeItems(teamSection);
  assert.ok(agents.length >= 10, `Se esperaban al menos 10 agentes en AGENTS.md, encontrados: ${agents.length}`);

  for (const requiredAgent of ["analista-negocio", "estratega-ia", "redactor-seo-copy", "auditor-calidad-web"]) {
    assert.ok(agents.includes(requiredAgent), `AGENTS.md debe listar al agente "${requiredAgent}"`);
  }

  for (const agent of agents) {
    const fileName = `${agent}.md`;
    const filePath = join(root, ".agents", "agents", fileName);
    assert.ok(existsSync(filePath), `Falta el agente listado en AGENTS.md: .agents/agents/${fileName}`);
  }
});

test("_templates/empresa.md.tpl contiene cabecera, leyenda de etiquetas y las 12 secciones", () => {
  const tpl = readFileSync(join(root, "_templates", "empresa.md.tpl"), "utf8");

  for (const token of [
    "version",
    "ultima_actualizacion",
    "estado",
    "borrador",
    "aprobada",
    "[confirmado]",
    "[inferido]",
    "[pendiente]",
    "| Dato | Valor | Estado | Fuente |"
  ]) {
    assert.ok(tpl.includes(token), `_templates/empresa.md.tpl debe incluir "${token}"`);
  }

  const expectedSections = [
    "## 1. Identidad",
    "## 2. Qué hace",
    "## 3. Problemas que resuelve y propuesta de valor",
    "## 4. Público objetivo",
    "## 5. Competidores",
    "## 6. Contacto y ubicación",
    "## 7. Marca",
    "## 8. Prueba social y credenciales",
    "## 9. Reglas del negocio",
    "## 10. Idiomas del sitio",
    "## 11. Integraciones existentes",
    "## 12. Historial de cambios"
  ];

  for (const heading of expectedSections) {
    assert.ok(tpl.includes(heading), `Falta la sección "${heading}" en _templates/empresa.md.tpl`);
  }
});

test("_templates/brief-proyecto.md.tpl contiene los títulos nuevos y no la tabla de datos del cliente", () => {
  const brief = readFileSync(join(root, "_templates", "brief-proyecto.md.tpl"), "utf8");

  const expectedTitles = [
    "## 1. Resumen",
    "## 2. Base de verdad de la empresa",
    "## 3. Objetivos del sitio y KPIs",
    "## 4. Estructura de páginas",
    "## 5. Integraciones y funciones del proyecto",
    "## 6. Idiomas",
    "## 7. SEO y GEO/AEO",
    "## 8. Materiales y referencias",
    "## 9. Referencias de animación",
    "## 10. Fases y aprobaciones",
    "## 11. Entrega",
    "## 12. Pendientes",
    "## 13. Decisiones tomadas"
  ];

  for (const title of expectedTitles) {
    assert.ok(brief.includes(title), `Falta el título "${title}" en _templates/brief-proyecto.md.tpl`);
  }

  for (const token of [
    "base-de-verdad/empresa.md",
    "Express",
    "Completo",
    "PWA",
    "Descubrimiento",
    "Estrategia",
    "Contenido"
  ]) {
    assert.ok(brief.includes(token), `_templates/brief-proyecto.md.tpl debe mencionar "${token}"`);
  }

  assert.equal(brief.includes("## 3. Datos del cliente"), false, "No debe conservar '## 3. Datos del cliente'");
  assert.equal(brief.includes("| Razón social |"), false, "No debe duplicar la tabla de datos del cliente");
  assert.equal(brief.includes("| NIT |"), false, "No debe duplicar NIT en brief-proyecto.md.tpl");
});

test("quiero-iniciar-proyecto.md integra descubrimiento-cliente, modos y base-de-verdad", () => {
  const wf = readFileSync(join(root, ".agents", "workflows", "quiero-iniciar-proyecto.md"), "utf8");

  for (const token of [
    "descubrimiento-cliente",
    "Express",
    "Completo",
    "base-de-verdad/empresa.md",
    "base-de-verdad/",
    ".gitignore",
    "/definir-estrategia",
    "/definir-copys",
    "/estado-proyecto"
  ]) {
    assert.ok(wf.includes(token), `quiero-iniciar-proyecto.md debe mencionar "${token}"`);
  }
});

test("plantillas de estrategia, SEO y copy existen con su leyenda y secciones obligatorias", () => {
  const templates = [
    {
      file: "objetivos-kpis.md.tpl",
      tokens: [
        "[confirmado]",
        "[inferido]",
        "[pendiente]",
        "[por confirmar con el cliente]",
        "## 1. Objetivos de negocio del sitio",
        "## 2. Tabla de KPIs y medición",
        "## 3. Criterios de atribución y conteo",
        "## 4. Riesgos y datos faltantes"
      ]
    },
    {
      file: "sitemap.md.tpl",
      tokens: [
        "[confirmado]",
        "[inferido]",
        "[pendiente]",
        "[por confirmar con el cliente]",
        "## 1. Convención de URLs e idiomas",
        "## 2. Mapa jerárquico del sitio",
        "## 3. Detalle de páginas",
        "## 4. Riesgos y páginas por confirmar"
      ]
    },
    {
      file: "flujo-conversion.md.tpl",
      tokens: [
        "[confirmado]",
        "[inferido]",
        "[pendiente]",
        "[por confirmar con el cliente]",
        "## 1. Recorrido del visitante por segmento",
        "## 2. CTAs por página",
        "## 3. Formularios y captura de datos",
        "## 4. Integraciones y CRM",
        "## 5. Plan de eventos de medición",
        "## 6. Riesgos y datos faltantes"
      ]
    },
    {
      file: "mapa-palabras-clave.md.tpl",
      tokens: [
        "[confirmado]",
        "[inferido]",
        "[pendiente]",
        "[por confirmar con el cliente]",
        "volumen no verificado",
        "## 1. Agrupación por intención y tema",
        "## 2. Asignación por página (sin canibalización)",
        "## 3. Metadatos propuestos",
        "## 4. Pendientes y observaciones SEO"
      ]
    },
    {
      file: "analisis-competencia.md.tpl",
      tokens: [
        "[confirmado]",
        "[inferido]",
        "[pendiente]",
        "[por confirmar con el cliente]",
        "8 palabras",
        "## 1. Alcance y método de observación",
        "## 2. Análisis estructural por URL competidora",
        "## 3. Síntesis de oportunidades para el cliente",
        "## 4. Limitaciones y datos faltantes"
      ]
    },
    {
      file: "copy-por-pagina.md.tpl",
      tokens: [
        "[confirmado]",
        "[inferido]",
        "[pendiente]",
        "[por confirmar con el cliente]",
        "idioma_original",
        "## 1. Guía editorial y voz de marca",
        "## 2. Copy por página",
        "## 3. Lista de elementos `[por confirmar con el cliente]`"
      ]
    }
  ];

  for (const spec of templates) {
    const tplPath = join(root, "_templates", spec.file);
    assert.ok(existsSync(tplPath), `Falta la plantilla _templates/${spec.file}`);
    const content = readFileSync(tplPath, "utf8");
    for (const token of spec.tokens) {
      assert.ok(content.includes(token), `_templates/${spec.file} debe incluir "${token}"`);
    }
  }
});

test("reglas de fases, puertas de aprobación y copy aprobado están documentadas en agentes y plantillas", () => {
  const files = [
    join(root, "AGENTS.md"),
    join(root, ".agents", "agents", "orquestador-web.md"),
    join(root, "_templates", "AGENTS.proyecto.md.tpl")
  ];

  for (const file of files) {
    const content = readFileSync(file, "utf8");
    for (const token of [
      "Descubrimiento",
      "Estrategia",
      "Contenido",
      "Express",
      "Completo",
      "[por confirmar con el cliente]",
      "contenido/copy-por-pagina.md",
      "/estado-proyecto"
    ]) {
      assert.ok(content.includes(token), `${file} debe documentar "${token}"`);
    }
  }
});

test("validador-originalidad.md audita copy-por-pagina.md y analisis-competencia.md", () => {
  const validador = readFileSync(join(root, ".agents", "agents", "validador-originalidad.md"), "utf8");
  for (const token of [
    "contenido/copy-por-pagina.md",
    "seo/analisis-competencia.md",
    "8 palabras",
    "[por confirmar con el cliente]",
    "fallo del contenido"
  ]) {
    assert.ok(validador.includes(token), `validador-originalidad.md debe incluir "${token}"`);
  }
});

test("plantillas y archivos de Fase 4-6 (DESIGN.md y QA) existen con su estructura", () => {
  const designTpl = readFileSync(join(root, "_templates", "DESIGN.md.tpl"), "utf8");
  for (const token of ["OKLCH", "Persuade", "Operate", "Read", "Experience", "observed", "proposed"]) {
    assert.ok(designTpl.includes(token), `_templates/DESIGN.md.tpl debe incluir "${token}"`);
  }
  const auditTpl = readFileSync(join(root, "_templates", "auditoria-calidad.md.tpl"), "utf8");
  for (const token of ["comercial", "awwwards", "P0", "P1", "P2", "impeccable detect", "@axe-core/cli"]) {
    assert.ok(auditTpl.includes(token), `_templates/auditoria-calidad.md.tpl debe incluir "${token}"`);
  }
});
