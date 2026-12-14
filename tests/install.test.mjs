import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import crypto from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.join(fileURLToPath(import.meta.url), "..", "..");
const installerPath = path.join(root, "install.mjs");
const kitVersion = fs.readFileSync(path.join(root, "VERSION"), "utf8").trim();

const EXPECTED_PROFILES = {
  landing: [
    "master-ux-ui",
    "master-seo-tecnico",
    "master-copywriting",
    "master-cro",
    "master-tracking",
    "master-animaciones"
  ],
  astro: [
    "master-ux-ui",
    "master-seo-tecnico",
    "master-astro-dev",
    "master-copywriting",
    "master-cro",
    "master-tracking",
    "master-animaciones"
  ],
  wordpress: [
    "master-ux-ui",
    "master-seo-tecnico",
    "master-wp-custom",
    "master-copywriting",
    "master-cro",
    "master-tracking"
  ],
  woocommerce: [
    "master-ux-ui",
    "master-seo-tecnico",
    "master-wp-custom",
    "master-woocommerce",
    "master-cro",
    "master-tracking"
  ],
  bootstrap: [
    "master-ux-ui",
    "master-seo-tecnico",
    "master-bootstrap-5",
    "master-copywriting",
    "master-cro",
    "master-tracking"
  ]
};

function runInstaller(args, options = {}) {
  return spawnSync(process.execPath, [installerPath, ...args], {
    cwd: root,
    encoding: "utf8",
    input: options.input,
    timeout: 30000
  });
}

function makeTempDir(prefix = "acento-install-test-") {
  return fs.mkdtempSync(path.join(os.tmpdir(), prefix));
}

function snapshotTree(dir) {
  const result = {};
  if (!fs.existsSync(dir)) return null;

  function walk(current) {
    const entries = fs
      .readdirSync(current, { withFileTypes: true })
      .sort((a, b) => a.name.localeCompare(b.name));
    for (const entry of entries) {
      const abs = path.join(current, entry.name);
      const rel = path.relative(dir, abs).split(path.sep).join("/");
      if (entry.isDirectory()) {
        result[rel + "/"] = "dir";
        walk(abs);
      } else {
        const hash = crypto.createHash("sha256").update(fs.readFileSync(abs)).digest("hex");
        result[rel] = hash;
      }
    }
  }

  walk(dir);
  return result;
}

function findBackupSubdirs(targetDir) {
  const backupRoot = path.join(targetDir, ".acento-backup");
  if (!fs.existsSync(backupRoot)) return [];
  return fs
    .readdirSync(backupRoot, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name)
    .sort();
}

test("todas las skills de todos los perfiles existen en master-skills/", () => {
  const skillsOnDisk = new Set(
    fs
      .readdirSync(path.join(root, "master-skills"), { withFileTypes: true })
      .filter((d) => d.isDirectory() && fs.existsSync(path.join(root, "master-skills", d.name, "SKILL.md")))
      .map((d) => d.name)
  );
  assert.ok(skillsOnDisk.size > 0, "debe haber master skills en disco");

  for (const [profile, skills] of Object.entries(EXPECTED_PROFILES)) {
    for (const skill of skills) {
      assert.ok(
        skillsOnDisk.has(skill),
        `la skill "${skill}" del perfil "${profile}" no existe en master-skills/`
      );
    }
  }

  // Verifica además que install.mjs ya no contiene la lista hardcodeada ALL_SKILLS
  const installerSource = fs.readFileSync(installerPath, "utf8");
  assert.ok(!installerSource.includes("ALL_SKILLS"), "install.mjs no debe contener ALL_SKILLS");
});

for (const [profile, expectedSkills] of Object.entries(EXPECTED_PROFILES)) {
  test(`instalación limpia del perfil "${profile}"`, () => {
    const tmp = makeTempDir(`acento-prof-${profile}-`);
    try {
      const res = runInstaller([`--mode=profile`, `--profile=${profile}`, `--target=${tmp}`]);
      assert.equal(res.status, 0, `código de salida inesperado:\n${res.stdout}\n${res.stderr}`);

      const skillsDest = path.join(tmp, ".agents", "skills");
      const installed = fs
        .readdirSync(skillsDest, { withFileTypes: true })
        .filter((d) => d.isDirectory())
        .map((d) => d.name)
        .sort();
      assert.deepEqual(installed, [...expectedSkills].sort());

      for (const skill of expectedSkills) {
        assert.ok(fs.existsSync(path.join(skillsDest, skill, "SKILL.md")));
      }

      const manifestPath = path.join(tmp, ".acento-manifest.json");
      assert.ok(fs.existsSync(manifestPath), "debe crear .acento-manifest.json");
      const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
      assert.equal(manifest.version, kitVersion);
      assert.equal(manifest.mode, "profile");
      assert.equal(manifest.profile, profile);
      assert.ok(Object.keys(manifest.files).length >= expectedSkills.length);
      assert.deepEqual(findBackupSubdirs(tmp), []);
    } finally {
      fs.rmSync(tmp, { recursive: true, force: true });
    }
  });
}

test("instalación limpia en modo full", () => {
  const tmp = makeTempDir("acento-full-");
  try {
    const res = runInstaller(["--mode=full", `--target=${tmp}`]);
    assert.equal(res.status, 0, `código de salida inesperado:\n${res.stdout}\n${res.stderr}`);

    for (const expected of [
      "AGENTS.md",
      ".agents",
      "_templates",
      "_prompts",
      "master-skills",
      ".acento-manifest.json",
      ".agents/agents/analista-negocio.md",
      ".agents/agents/estratega-ia.md",
      ".agents/agents/redactor-seo-copy.md",
      ".agents/agents/auditor-calidad-web.md",
      ".agents/workflows/descubrimiento-cliente.md",
      ".agents/workflows/actualizar-base-de-verdad.md",
      ".agents/workflows/definir-estrategia.md",
      ".agents/workflows/definir-copys.md",
      ".agents/workflows/definir-diseno.md",
      ".agents/workflows/editar-visual.md",
      ".agents/workflows/auditar-web.md",
      ".agents/workflows/retomar-proyecto.md",
      ".agents/workflows/estado-proyecto.md",
      "_templates/empresa.md.tpl",
      "_templates/objetivos-kpis.md.tpl",
      "_templates/sitemap.md.tpl",
      "_templates/flujo-conversion.md.tpl",
      "_templates/mapa-palabras-clave.md.tpl",
      "_templates/analisis-competencia.md.tpl",
      "_templates/copy-por-pagina.md.tpl",
      "_templates/DESIGN.md.tpl",
      "_templates/auditoria-calidad.md.tpl",
      "master-skills/master-motion-interactivo/SKILL.md"
    ]) {
      assert.ok(fs.existsSync(path.join(tmp, expected)), `falta ${expected}`);
    }

    const agentsText = fs.readFileSync(path.join(tmp, "AGENTS.md"), "utf8");
    assert.ok(agentsText.includes("<!-- acento-web-orchestrator:start -->"));
    assert.ok(agentsText.includes("<!-- acento-web-orchestrator:end -->"));

    const manifest = JSON.parse(fs.readFileSync(path.join(tmp, ".acento-manifest.json"), "utf8"));
    assert.equal(manifest.version, kitVersion);
    assert.equal(manifest.mode, "full");
    assert.equal(manifest.profile, null);
    assert.ok(manifest.files["AGENTS.md"]);
    assert.deepEqual(findBackupSubdirs(tmp), []);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test("segunda ejecución idéntica no cambia nada (full y profile)", () => {
  for (const args of [
    ["--mode=full"],
    ["--mode=profile", "--profile=landing"]
  ]) {
    const tmp = makeTempDir("acento-idempotent-");
    try {
      const first = runInstaller([...args, `--target=${tmp}`]);
      assert.equal(first.status, 0, first.stderr);
      const before = snapshotTree(tmp);

      const second = runInstaller([...args, `--target=${tmp}`]);
      assert.equal(second.status, 0, second.stderr);
      const after = snapshotTree(tmp);

      assert.deepEqual(after, before, "la segunda ejecución idéntica no debe modificar ni crear archivos");
      assert.deepEqual(findBackupSubdirs(tmp), []);
    } finally {
      fs.rmSync(tmp, { recursive: true, force: true });
    }
  }
});

test("AGENTS.md propio se conserva intacto y recibe el bloque delimitado (con respaldo)", () => {
  const tmp = makeTempDir("acento-agents-");
  try {
    const userAgents = "# Reglas propias de mi equipo\n\nNo borrar estas instrucciones locales.\n";
    const agentsPath = path.join(tmp, "AGENTS.md");
    fs.writeFileSync(agentsPath, userAgents, "utf8");

    const res = runInstaller(["--mode=full", `--target=${tmp}`]);
    assert.equal(res.status, 0, res.stderr);

    const updated = fs.readFileSync(agentsPath, "utf8");
    assert.ok(updated.startsWith(userAgents.trimEnd()), "el contenido propio del usuario debe permanecer intacto");
    assert.ok(updated.includes("<!-- acento-web-orchestrator:start -->"));
    assert.ok(updated.includes("<!-- acento-web-orchestrator:end -->"));

    // Debe haber respaldado el AGENTS.md original antes de anexar el bloque
    const backups = findBackupSubdirs(tmp);
    assert.equal(backups.length, 1, "debe crear un respaldo del AGENTS.md original");
    assert.match(backups[0], /^\d{8}-\d{6}/);
    const backedUpAgents = fs.readFileSync(path.join(tmp, ".acento-backup", backups[0], "AGENTS.md"), "utf8");
    assert.equal(backedUpAgents, userAgents);

    // Una segunda ejecución no cambia AGENTS.md ni crea otro respaldo
    const beforeSecond = snapshotTree(tmp);
    const res2 = runInstaller(["--mode=full", `--target=${tmp}`]);
    assert.equal(res2.status, 0, res2.stderr);
    assert.deepEqual(snapshotTree(tmp), beforeSecond);

    // Si existe texto después del bloque y el bloque cambia, solo se actualiza el bloque
    const trailing = "\n## Notas finales del equipo\nConservar esto también.\n";
    const modifiedBlock = updated.replace(
      /<!-- acento-web-orchestrator:start -->[\s\S]*?<!-- acento-web-orchestrator:end -->/,
      "<!-- acento-web-orchestrator:start -->\nbloque antiguo\n<!-- acento-web-orchestrator:end -->"
    ) + trailing;
    fs.writeFileSync(agentsPath, modifiedBlock, "utf8");

    const res3 = runInstaller(["--mode=full", `--target=${tmp}`]);
    assert.equal(res3.status, 0, res3.stderr);
    const afterUpdate = fs.readFileSync(agentsPath, "utf8");
    assert.ok(afterUpdate.startsWith(userAgents.trimEnd()));
    assert.ok(afterUpdate.endsWith(trailing));
    assert.ok(!afterUpdate.includes("bloque antiguo"));
    assert.ok(afterUpdate.includes("# Orquestador Web"));
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test("skill modificada por el usuario no se sobrescribe sin --force", () => {
  const tmp = makeTempDir("acento-conflict-");
  try {
    const first = runInstaller(["--mode=profile", "--profile=landing", `--target=${tmp}`]);
    assert.equal(first.status, 0, first.stderr);

    const skillPath = path.join(tmp, ".agents", "skills", "master-ux-ui", "SKILL.md");
    const customSkill = "# Mi personalización local de master-ux-ui\nRegla propia del cliente.\n";
    fs.writeFileSync(skillPath, customSkill, "utf8");

    const second = runInstaller(["--mode=profile", "--profile=landing", `--target=${tmp}`]);
    assert.equal(second.status, 0, second.stderr);
    assert.equal(
      fs.readFileSync(skillPath, "utf8"),
      customSkill,
      "la skill editada por el usuario no debe sobrescribirse sin --force"
    );
    assert.ok(second.stdout.includes(".agents/skills/master-ux-ui/SKILL.md"));
    assert.ok(second.stdout.includes("--force"));
    assert.deepEqual(findBackupSubdirs(tmp), []);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test("--force crea respaldo con ruta relativa y el contenido original es recuperable", () => {
  const tmp = makeTempDir("acento-force-");
  try {
    const first = runInstaller(["--mode=profile", "--profile=landing", `--target=${tmp}`]);
    assert.equal(first.status, 0, first.stderr);

    const skillRel = ".agents/skills/master-ux-ui/SKILL.md";
    const skillPath = path.join(tmp, ...skillRel.split("/"));
    const customSkill = "# Regla custom que debe quedar respaldada\n";
    fs.writeFileSync(skillPath, customSkill, "utf8");

    const forced = runInstaller(["--mode=profile", "--profile=landing", `--target=${tmp}`, "--force"]);
    assert.equal(forced.status, 0, forced.stderr);

    const expectedKitContent = fs.readFileSync(path.join(root, "master-skills", "master-ux-ui", "SKILL.md"), "utf8");
    assert.equal(fs.readFileSync(skillPath, "utf8"), expectedKitContent);

    const backups = findBackupSubdirs(tmp);
    assert.equal(backups.length, 1);
    assert.match(backups[0], /^\d{8}-\d{6}/);

    const backupFile = path.join(tmp, ".acento-backup", backups[0], ...skillRel.split("/"));
    assert.ok(fs.existsSync(backupFile), "el respaldo debe conservar la ruta relativa");
    assert.equal(fs.readFileSync(backupFile, "utf8"), customSkill, "el contenido original debe ser recuperable");
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test("manifiesto permite actualizar sin conflicto cuando solo cambió el kit", () => {
  const tmp = makeTempDir("acento-manifest-update-");
  try {
    const first = runInstaller(["--mode=profile", "--profile=landing", `--target=${tmp}`]);
    assert.equal(first.status, 0, first.stderr);

    // Simula una versión anterior del kit instalada intacta: archivo y manifiesto comparten el mismo hash viejo
    const skillRel = ".agents/skills/master-cro/SKILL.md";
    const skillPath = path.join(tmp, ...skillRel.split("/"));
    const oldKitContent = "# Versión anterior 0.1.0 del kit\n";
    fs.writeFileSync(skillPath, oldKitContent, "utf8");

    const manifestPath = path.join(tmp, ".acento-manifest.json");
    const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
    manifest.files[skillRel] = crypto.createHash("sha256").update(oldKitContent).digest("hex");
    fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2), "utf8");

    // Al reinstalar SIN --force, debe actualizarse limpiamente porque el usuario no lo modificó
    const second = runInstaller(["--mode=profile", "--profile=landing", `--target=${tmp}`]);
    assert.equal(second.status, 0, second.stderr);

    const latestKitContent = fs.readFileSync(path.join(root, "master-skills", "master-cro", "SKILL.md"), "utf8");
    assert.equal(fs.readFileSync(skillPath, "utf8"), latestKitContent);
    assert.deepEqual(findBackupSubdirs(tmp), []);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test("--dry-run no escribe nada (ni en carpeta nueva ni en existente con conflictos)", () => {
  const parent = makeTempDir("acento-dryrun-");
  try {
    // Caso 1: carpeta destino aún no existe
    const freshTarget = path.join(parent, "no-existe-aun");
    const res1 = runInstaller(["--mode=full", `--target=${freshTarget}`, "--dry-run"]);
    assert.equal(res1.status, 0, res1.stderr);
    assert.equal(fs.existsSync(freshTarget), false, "--dry-run no debe crear la carpeta destino");
    assert.ok(res1.stdout.includes("[DRY-RUN]"));

    // Caso 2: carpeta existente con AGENTS.md propio y skill editada
    const existingTarget = path.join(parent, "existente");
    fs.mkdirSync(path.join(existingTarget, "master-skills", "master-ux-ui"), { recursive: true });
    fs.writeFileSync(path.join(existingTarget, "AGENTS.md"), "# Propio\n", "utf8");
    fs.writeFileSync(
      path.join(existingTarget, "master-skills", "master-ux-ui", "SKILL.md"),
      "# Editada\n",
      "utf8"
    );

    const before = snapshotTree(existingTarget);
    const res2 = runInstaller(["--mode=full", `--target=${existingTarget}`, "--dry-run"]);
    assert.equal(res2.status, 0, res2.stderr);
    const after = snapshotTree(existingTarget);

    assert.deepEqual(after, before, "--dry-run no debe alterar el árbol de archivos");
    assert.ok(res2.stdout.includes("master-skills/master-ux-ui/SKILL.md"));
  } finally {
    fs.rmSync(parent, { recursive: true, force: true });
  }
});

test("modo interactivo resuelve conflictos: omitir (1), respaldar y sobrescribir (2) y cancelar (3)", () => {
  const skillRel = ".agents/skills/master-ux-ui/SKILL.md";
  const customContent = "# Custom interactivo\n";
  const kitSkill = fs.readFileSync(path.join(root, "master-skills", "master-ux-ui", "SKILL.md"), "utf8");

  // Opción 3: cancelar sin escribir nada
  {
    const tmp = makeTempDir("acento-int-cancel-");
    try {
      const skillPath = path.join(tmp, ...skillRel.split("/"));
      fs.mkdirSync(path.dirname(skillPath), { recursive: true });
      fs.writeFileSync(skillPath, customContent, "utf8");
      const before = snapshotTree(tmp);

      const res = runInstaller([], { input: `2\n1\n${tmp}\n3\n` });
      assert.equal(res.status, 0, res.stderr);
      assert.ok(res.stdout.includes("cancelada"));
      assert.deepEqual(snapshotTree(tmp), before);
    } finally {
      fs.rmSync(tmp, { recursive: true, force: true });
    }
  }

  // Opción 1: omitir conflictos e instalar el resto
  {
    const tmp = makeTempDir("acento-int-skip-");
    try {
      const skillPath = path.join(tmp, ...skillRel.split("/"));
      fs.mkdirSync(path.dirname(skillPath), { recursive: true });
      fs.writeFileSync(skillPath, customContent, "utf8");

      const res = runInstaller([], { input: `2\n1\n${tmp}\n1\n` });
      assert.equal(res.status, 0, res.stderr);
      assert.equal(fs.readFileSync(skillPath, "utf8"), customContent);
      assert.ok(fs.existsSync(path.join(tmp, ".agents", "skills", "master-cro", "SKILL.md")));
      assert.deepEqual(findBackupSubdirs(tmp), []);
    } finally {
      fs.rmSync(tmp, { recursive: true, force: true });
    }
  }

  // Opción 2: respaldar y sobrescribir
  {
    const tmp = makeTempDir("acento-int-overwrite-");
    try {
      const skillPath = path.join(tmp, ...skillRel.split("/"));
      fs.mkdirSync(path.dirname(skillPath), { recursive: true });
      fs.writeFileSync(skillPath, customContent, "utf8");

      const res = runInstaller([], { input: `2\n1\n${tmp}\n2\n` });
      assert.equal(res.status, 0, res.stderr);
      assert.equal(fs.readFileSync(skillPath, "utf8"), kitSkill);
      const backups = findBackupSubdirs(tmp);
      assert.equal(backups.length, 1);
      const backedUp = path.join(tmp, ".acento-backup", backups[0], ...skillRel.split("/"));
      assert.equal(fs.readFileSync(backedUp, "utf8"), customContent);
    } finally {
      fs.rmSync(tmp, { recursive: true, force: true });
    }
  }
});

test("perfil inexistente, modo inválido o flag desconocido devuelven código distinto de 0", () => {
  const tmp = makeTempDir("acento-errors-");
  try {
    const badProfile = runInstaller(["--mode=profile", "--profile=no-existe", `--target=${tmp}`]);
    assert.notEqual(badProfile.status, 0);
    assert.ok(badProfile.stderr.includes("no-existe"));

    const badMode = runInstaller(["--mode=inventado", `--target=${tmp}`]);
    assert.notEqual(badMode.status, 0);

    const badFlag = runInstaller(["--bandera-desconocida"]);
    assert.notEqual(badFlag.status, 0);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});
