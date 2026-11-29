import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { basename, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(fileURLToPath(import.meta.url), "..", "..");
const agentsDir = join(root, ".agents", "agents");
const workflowsDir = join(root, ".agents", "workflows");

function parseFrontmatter(text) {
  const match = text.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);
  if (!match) return { ok: false, error: "falta el bloque de frontmatter YAML al inicio del archivo" };

  const fm = {};
  let currentKey = null;
  let expectingListOrBlock = false;

  const lines = match[1].split(/\r?\n/);
  for (let i = 0; i < lines.length; i++) {
    const raw = lines[i];
    if (/^\s*$/.test(raw) || /^\s*#/.test(raw)) continue;

    // Elemento de lista YAML bajo la clave actual (por ejemplo `  - view_file`)
    const listMatch = raw.match(/^\s+-\s+(.+)$/);
    if (listMatch) {
      if (!currentKey) {
        return { ok: false, error: `elemento de lista sin clave padre en línea ${i + 2}` };
      }
      if (!Array.isArray(fm[currentKey])) fm[currentKey] = [];
      fm[currentKey].push(stripQuotes(listMatch[1].trim()));
      continue;
    }

    // Continuación indentada de un escalar multilínea
    if (/^\s+/.test(raw) && currentKey && !Array.isArray(fm[currentKey])) {
      fm[currentKey] = (fm[currentKey] + " " + raw.trim()).trim();
      expectingListOrBlock = false;
      continue;
    }

    // Par clave: valor en el nivel raíz del frontmatter
    const kv = raw.match(/^([A-Za-z][A-Za-z0-9_-]*):\s*(.*)$/);
    if (!kv) {
      return { ok: false, error: `línea de frontmatter inválida en línea ${i + 2}: "${raw}"` };
    }

    currentKey = kv[1];
    const value = kv[2].trim();
    if (value === "" || /^(>-?|\|-?)$/.test(value)) {
      fm[currentKey] = "";
      expectingListOrBlock = true;
    } else {
      if (
        (value.startsWith('"') && !value.endsWith('"')) ||
        (value.startsWith("'") && !value.endsWith("'"))
      ) {
        return { ok: false, error: `comilla sin cerrar en "${currentKey}" (línea ${i + 2})` };
      }
      fm[currentKey] = stripQuotes(value);
      expectingListOrBlock = false;
    }
  }

  if (Object.keys(fm).length === 0 || (expectingListOrBlock && Object.keys(fm).length === 0)) {
    return { ok: false, error: "el frontmatter YAML está vacío" };
  }

  return { ok: true, data: fm };
}

function stripQuotes(value) {
  if (
    (value.startsWith('"') && value.endsWith('"') && value.length >= 2) ||
    (value.startsWith("'") && value.endsWith("'") && value.length >= 2)
  ) {
    return value.slice(1, -1).trim();
  }
  return value.trim();
}

function listMarkdown(dir) {
  return readdirSync(dir, { withFileTypes: true })
    .filter((d) => d.isFile() && d.name.endsWith(".md"))
    .map((d) => d.name)
    .sort();
}

const agentFiles = listMarkdown(agentsDir);
const workflowFiles = listMarkdown(workflowsDir);

test("hay agentes y workflows en .agents/ que validar", () => {
  assert.ok(agentFiles.length > 0, "no se encontraron agentes en .agents/agents/");
  assert.ok(workflowFiles.length > 0, "no se encontraron workflows en .agents/workflows/");
});

for (const fileName of agentFiles) {
  test(`agente ${fileName}: frontmatter válido, name igual al archivo y description no vacía`, () => {
    const filePath = join(agentsDir, fileName);
    const text = readFileSync(filePath, "utf8");
    const parsed = parseFrontmatter(text);
    assert.ok(parsed.ok, `${fileName}: ${parsed.error}`);

    const expectedName = basename(fileName, ".md");
    assert.equal(
      parsed.data.name,
      expectedName,
      `${fileName}: el campo \`name\` ("${parsed.data.name}") debe coincidir con "${expectedName}"`
    );
    assert.ok(
      typeof parsed.data.description === "string" && parsed.data.description.trim().length > 0,
      `${fileName}: el campo \`description\` debe existir y no estar vacío`
    );
  });
}

for (const fileName of workflowFiles) {
  test(`workflow ${fileName}: frontmatter válido y description no vacía`, () => {
    const filePath = join(workflowsDir, fileName);
    const text = readFileSync(filePath, "utf8");
    const parsed = parseFrontmatter(text);
    assert.ok(parsed.ok, `${fileName}: ${parsed.error}`);

    assert.ok(
      typeof parsed.data.description === "string" && parsed.data.description.trim().length > 0,
      `${fileName}: el campo \`description\` debe existir y no estar vacío`
    );
  });
}
