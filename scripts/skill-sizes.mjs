#!/usr/bin/env node
/**
 * Estima el costo de contexto de cada master skill y de cada perfil del instalador.
 * Tokens aproximados = caracteres / 4 (estimación, no un tokenizador real).
 * Uso: node scripts/skill-sizes.mjs
 */
import { readdirSync, readFileSync, statSync, existsSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(fileURLToPath(import.meta.url), "..", "..");
const skillsDir = join(root, "master-skills");

function folderChars(dir) {
  let total = 0;
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    total += statSync(p).isDirectory() ? folderChars(p) : [...readFileSync(p, "utf8")].length;
  }
  return total;
}

const tokens = (chars) => Math.ceil(chars / 4);
const fmt = (n) => n.toLocaleString("en-US");

const skills = readdirSync(skillsDir)
  .filter((n) => existsSync(join(skillsDir, n, "SKILL.md")))
  .sort();
const sizes = new Map(skills.map((s) => [s, folderChars(join(skillsDir, s))]));

// Los perfiles viven en install.mjs; se leen del texto para no ejecutar el instalador.
const installer = readFileSync(join(root, "install.mjs"), "utf8");
const block = installer.slice(installer.indexOf("const PROFILES"), installer.indexOf("function printBanner"));
const profiles = {};
for (const m of block.matchAll(/^ {2}(\w+): \{[\s\S]*?skills: \[([\s\S]*?)\]/gm)) {
  profiles[m[1]] = [...m[2].matchAll(/"([^"]+)"/g)].map((x) => x[1]);
}

const out = [];
out.push("| Skill | Caracteres | Tokens aprox. |", "|---|---:|---:|");
for (const s of skills) out.push(`| \`${s}\` | ${fmt(sizes.get(s))} | ${fmt(tokens(sizes.get(s)))} |`);
const all = [...sizes.values()].reduce((a, b) => a + b, 0);
out.push(`| **Total (${skills.length} skills)** | **${fmt(all)}** | **${fmt(tokens(all))}** |`, "");
out.push("| Perfil | Skills | Caracteres | Tokens aprox. |", "|---|---:|---:|---:|");
for (const [name, list] of Object.entries(profiles)) {
  const missing = list.filter((s) => !sizes.has(s));
  if (missing.length) throw new Error(`Perfil ${name} referencia skills inexistentes: ${missing}`);
  const c = list.reduce((a, s) => a + sizes.get(s), 0);
  out.push(`| \`${name}\` | ${list.length} | ${fmt(c)} | ${fmt(tokens(c))} |`);
}
console.log(out.join("\n"));
