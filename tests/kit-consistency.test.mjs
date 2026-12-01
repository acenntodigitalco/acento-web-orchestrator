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
  assert.ok(commands.length >= 5, `Se esperaban al menos 5 comandos en AGENTS.md, encontrados: ${commands.length}`);

  for (const cmd of commands) {
    assert.ok(cmd.startsWith("/"), `El comando "${cmd}" debe iniciar con /`);
    const fileName = cmd.slice(1) + ".md";
    const filePath = join(root, ".agents", "workflows", fileName);
    assert.ok(existsSync(filePath), `Falta el workflow listado en AGENTS.md: .agents/workflows/${fileName}`);
  }

  const teamSection = extractSection(agentsMd, "## Equipo de agentes");
  const agents = extractFirstColumnCodeItems(teamSection);
  assert.ok(agents.length >= 7, `Se esperaban al menos 7 agentes en AGENTS.md, encontrados: ${agents.length}`);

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
    ".gitignore"
  ]) {
    assert.ok(wf.includes(token), `quiero-iniciar-proyecto.md debe mencionar "${token}"`);
  }
});
