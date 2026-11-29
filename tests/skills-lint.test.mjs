import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(fileURLToPath(import.meta.url), "..", "..");
const skillsDir = join(root, "master-skills");
const SECTIONS = [
  "Rol y alcance",
  "Reglas obligatorias",
  "Mejores prácticas y arquitectura",
  "Antipatrones",
  "Checklist de validación",
];

function parseFrontmatter(text) {
  const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!m) return null;
  const fm = {};
  let key = null;
  for (const line of m[1].split(/\r?\n/)) {
    const kv = line.match(/^([A-Za-z_-]+):\s*(.*)$/);
    if (kv) {
      key = kv[1];
      fm[key] = kv[2].replace(/^(>-?|\|-?)$/, "").trim();
    } else if (key) {
      fm[key] = (fm[key] + " " + line.trim()).trim(); // valor multilínea
    }
  }
  for (const k of Object.keys(fm)) fm[k] = fm[k].replace(/^["']|["']$/g, "");
  return fm;
}

const skills = readdirSync(skillsDir, { withFileTypes: true })
  .filter((d) => d.isDirectory())
  .map((d) => d.name)
  .sort();

test("hay master skills que validar", () => {
  assert.ok(skills.length > 0);
});

for (const name of skills) {
  test(`skill ${name}: estructura y frontmatter`, () => {
    const file = join(skillsDir, name, "SKILL.md");
    assert.ok(existsSync(file), `${name} no tiene SKILL.md`);
    const text = readFileSync(file, "utf8");
    const fm = parseFrontmatter(text);
    assert.ok(fm, "falta el bloque de frontmatter YAML");
    assert.equal(fm.name, name, "el `name` del frontmatter debe coincidir con la carpeta");
    assert.ok(fm.description && fm.description.length > 0, "la `description` está vacía");
    assert.ok(fm.description.length <= 1024, `la description mide ${fm.description.length} (máx. 1024)`);

    // Se ignoran las líneas dentro de bloques de código.
    let inFence = false;
    const headings = [];
    for (const line of text.split(/\r?\n/)) {
      if (/^\s*```/.test(line)) inFence = !inFence;
      else if (!inFence) headings.push(line);
    }
    SECTIONS.forEach((title, i) => {
      const re = new RegExp(`^##\\s+${i + 1}\\.\\s+${title}\\s*$`, "i");
      assert.ok(headings.some((l) => re.test(l)), `falta la sección "## ${i + 1}. ${title}"`);
    });
  });
}
