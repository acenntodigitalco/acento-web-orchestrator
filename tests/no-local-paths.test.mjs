import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(fileURLToPath(import.meta.url), "..", "..");
const SKIP_DIRS = new Set([".git", "node_modules"]);
const BINARY = /\.(jpe?g|png|webp|gif|ico|woff2?|zip|pdf|mp4|avif)$/i;
// Patrones armados por partes para que este archivo no se detecte a sí mismo.
const BS = "\\";
const FORBIDDEN = [
  "frontend" + BS,
  "D:" + BS,
  "C:" + BS + "Users",
  "Mis " + "archivos",
  "Proyectos" + "-Agentes",
];

function* walk(dir) {
  for (const name of readdirSync(dir)) {
    if (SKIP_DIRS.has(name)) continue;
    const p = join(dir, name);
    if (statSync(p).isDirectory()) yield* walk(p);
    else if (!BINARY.test(name)) yield p;
  }
}

test("el repo no contiene rutas locales del autor", () => {
  const hits = [];
  for (const file of walk(root)) {
    const text = readFileSync(file, "utf8");
    if (text.includes("\u0000")) continue; // binario
    text.split(/\r?\n/).forEach((line, i) => {
      for (const pat of FORBIDDEN) {
        if (line.includes(pat)) {
          hits.push(`${relative(root, file).split(sep).join("/")}:${i + 1} -> ${pat}`);
        }
      }
    });
  }
  assert.deepEqual(hits, [], "Rutas locales encontradas:\n" + hits.join("\n"));
});
