#!/usr/bin/env node
/**
 * Acento Web Orchestrator — Instalador multiplataforma (Windows / macOS / Linux)
 * Creado por Acento Digital by Elkin De Ávila
 * Sin dependencias externas (Node.js >= 18).
 */

import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import readline from "node:readline";
import { stdin as input, stdout as output } from "node:process";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const MANIFEST_FILE = ".acento-manifest.json";
const BACKUP_DIR = ".acento-backup";
const AGENTS_FILE = "AGENTS.md";
const AGENTS_START = "<!-- acento-web-orchestrator:start -->";
const AGENTS_END = "<!-- acento-web-orchestrator:end -->";
const FULL_ITEMS = [".agents", "_templates", "_prompts", "master-skills"];

const PROFILES = {
  landing: {
    label: "Landing / Sitio HTML5 + CSS3 + GSAP (Conversión & Meta Ads)",
    skills: [
      "master-ux-ui",
      "master-seo-tecnico",
      "master-copywriting",
      "master-cro",
      "master-tracking",
      "master-animaciones"
    ]
  },
  astro: {
    label: "Proyecto Astro 5/6 + TypeScript + Tailwind v4 / CSS nativo",
    skills: [
      "master-ux-ui",
      "master-seo-tecnico",
      "master-astro-dev",
      "master-copywriting",
      "master-cro",
      "master-tracking",
      "master-animaciones"
    ]
  },
  wordpress: {
    label: "WordPress Custom (Block Theme, Plugins, ACF, Headless WP)",
    skills: [
      "master-ux-ui",
      "master-seo-tecnico",
      "master-wp-custom",
      "master-copywriting",
      "master-cro",
      "master-tracking"
    ]
  },
  woocommerce: {
    label: "WordPress + WooCommerce (HPOS, Blocks, SEO E-commerce, Tracking)",
    skills: [
      "master-ux-ui",
      "master-seo-tecnico",
      "master-wp-custom",
      "master-woocommerce",
      "master-cro",
      "master-tracking"
    ]
  },
  bootstrap: {
    label: "Proyecto con Bootstrap 5.3 (sin Tailwind)",
    skills: [
      "master-ux-ui",
      "master-seo-tecnico",
      "master-bootstrap-5",
      "master-copywriting",
      "master-cro",
      "master-tracking"
    ]
  }
};

function printBanner(version) {
  console.log("");
  console.log("==============================================================");
  console.log(`   ACENTO WEB ORCHESTRATOR v${version} — Kit de Agentes y Skills`);
  console.log("   Acento Digital by Elkin De Ávila                           ");
  console.log("==============================================================");
  console.log("");
}

function printHelp(version) {
  printBanner(version);
  console.log("Uso interactivo:");
  console.log("  node install.mjs");
  console.log("");
  console.log("Uso directo por flags (sin preguntas):");
  console.log("  node install.mjs --mode=full --target=./mi-orquestador");
  console.log("  node install.mjs --mode=profile --profile=astro --target=./mi-proyecto");
  console.log("");
  console.log("Opciones adicionales:");
  console.log("  --dry-run   Muestra el plan de instalación sin escribir ningún archivo");
  console.log("  --force     Respalda conflictos en .acento-backup/AAAAMMDD-HHMMSS/ y sobrescribe");
  console.log("  --help, -h  Muestra esta ayuda");
  console.log("");
  console.log("Política de seguridad:");
  console.log("  - Nunca sobrescribe archivos modificados por el usuario sin --force.");
  console.log("  - AGENTS.md del destino se conserva: solo inserta o actualiza el bloque delimitado.");
  console.log("  - Registra los hashes instalados en .acento-manifest.json.");
  console.log("");
  console.log("Perfiles disponibles (--profile):");
  for (const [key, cfg] of Object.entries(PROFILES)) {
    console.log(`  - ${key.padEnd(12)} ${cfg.label}`);
  }
  console.log("");
}

function checkNodeVersion() {
  const major = Number(process.versions.node.split(".")[0]);
  if (!Number.isFinite(major) || major < 18) {
    throw new Error(
      `Se requiere Node.js >= 18 (actual: ${process.version}). Descárgalo en https://nodejs.org`
    );
  }
}

function readKitVersion() {
  const versionPath = path.join(__dirname, "VERSION");
  if (!fs.existsSync(versionPath)) {
    throw new Error(`No se encontró el archivo VERSION en ${__dirname}`);
  }
  const version = fs.readFileSync(versionPath, "utf8").trim();
  if (!version) {
    throw new Error("El archivo VERSION está vacío.");
  }
  return version;
}

function discoverSkills() {
  const skillsRoot = path.join(__dirname, "master-skills");
  if (!fs.existsSync(skillsRoot)) {
    throw new Error(`No se encontró la carpeta de master skills: ${skillsRoot}`);
  }
  const skills = fs
    .readdirSync(skillsRoot, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && fs.existsSync(path.join(skillsRoot, entry.name, "SKILL.md")))
    .map((entry) => entry.name)
    .sort();
  if (skills.length === 0) {
    throw new Error(`No se encontraron skills válidas (con SKILL.md) en ${skillsRoot}`);
  }
  return skills;
}

function validateProfiles(availableSkills) {
  const availableSet = new Set(availableSkills);
  const errors = [];
  for (const [profileKey, cfg] of Object.entries(PROFILES)) {
    const missing = cfg.skills.filter((skill) => !availableSet.has(skill));
    if (missing.length > 0) {
      errors.push(`perfil "${profileKey}" referencia skill(s) inexistente(s): ${missing.join(", ")}`);
    }
  }
  if (errors.length > 0) {
    throw new Error(`Configuración de perfiles inválida: ${errors.join("; ")}`);
  }
}

function parseArgs(argv) {
  const args = {
    help: false,
    force: false,
    dryRun: false
  };

  for (let i = 0; i < argv.length; i++) {
    const item = argv[i];
    if (item === "--help" || item === "-h") {
      args.help = true;
    } else if (item === "--force") {
      args.force = true;
    } else if (item === "--dry-run") {
      args.dryRun = true;
    } else if (item.startsWith("--mode=")) {
      args.mode = item.slice(7).trim();
    } else if (item === "--mode") {
      const next = argv[++i];
      if (!next || next.startsWith("-")) throw new Error("Falta el valor para --mode.");
      args.mode = next.trim();
    } else if (item.startsWith("--profile=")) {
      args.profile = item.slice(10).trim();
    } else if (item === "--profile") {
      const next = argv[++i];
      if (!next || next.startsWith("-")) throw new Error("Falta el valor para --profile.");
      args.profile = next.trim();
    } else if (item.startsWith("--target=")) {
      args.target = item.slice(9).trim();
    } else if (item === "--target") {
      const next = argv[++i];
      if (!next || next.startsWith("-")) throw new Error("Falta el valor para --target.");
      args.target = next.trim();
    } else {
      throw new Error(`Argumento no reconocido: "${item}". Usa --help para ver las opciones válidas.`);
    }
  }

  if (args.mode !== undefined && args.mode !== "full" && args.mode !== "profile") {
    throw new Error(`Modo inválido: "${args.mode}". Usa "full" o "profile".`);
  }

  if (args.profile !== undefined && !PROFILES[args.profile]) {
    throw new Error(
      `Perfil desconocido: "${args.profile}". Perfiles válidos: ${Object.keys(PROFILES).join(", ")}`
    );
  }

  return args;
}

function toPosix(relPath) {
  return relPath.split(path.sep).join("/");
}

function normalizeLF(text) {
  return text.replace(/\r\n/g, "\n");
}

function sha256Buffer(buffer) {
  return crypto.createHash("sha256").update(buffer).digest("hex");
}

function sha256File(filePath) {
  return sha256Buffer(fs.readFileSync(filePath));
}

function sha256Text(text) {
  return sha256Buffer(Buffer.from(text, "utf8"));
}

function walkFiles(dir, baseDir = dir) {
  const results = [];
  const entries = fs.readdirSync(dir, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name));
  for (const entry of entries) {
    const abs = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkFiles(abs, baseDir));
    } else if (entry.isFile()) {
      results.push({
        abs,
        rel: toPosix(path.relative(baseDir, abs))
      });
    }
  }
  return results;
}

function readManifest(targetDir) {
  const manifestPath = path.join(targetDir, MANIFEST_FILE);
  if (!fs.existsSync(manifestPath)) return null;
  try {
    const parsed = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
    if (parsed && typeof parsed === "object" && parsed.files && typeof parsed.files === "object") {
      return parsed;
    }
    return null;
  } catch {
    console.warn(`Aviso: ${MANIFEST_FILE} en destino no es JSON válido; se tratará como inexistente.`);
    return null;
  }
}

function formatTimestamp(date = new Date()) {
  const pad = (n) => String(n).padStart(2, "0");
  return (
    `${date.getFullYear()}${pad(date.getMonth() + 1)}${pad(date.getDate())}-` +
    `${pad(date.getHours())}${pad(date.getMinutes())}${pad(date.getSeconds())}`
  );
}

function createBackupSession(targetDir) {
  let backupRoot = null;
  const backedUp = [];
  return {
    get dir() {
      return backupRoot;
    },
    get files() {
      return backedUp;
    },
    backupFile(relPath, absFilePath) {
      if (!backupRoot) {
        const base = path.join(targetDir, BACKUP_DIR, formatTimestamp());
        let candidate = base;
        let suffix = 1;
        while (fs.existsSync(candidate)) {
          candidate = `${base}-${suffix++}`;
        }
        backupRoot = candidate;
      }
      const destBackup = path.join(backupRoot, ...relPath.split("/"));
      fs.mkdirSync(path.dirname(destBackup), { recursive: true });
      fs.copyFileSync(absFilePath, destBackup);
      backedUp.push(relPath);
      return destBackup;
    }
  };
}

function buildManagedAgentsBlock() {
  const srcAgentsPath = path.join(__dirname, AGENTS_FILE);
  if (!fs.existsSync(srcAgentsPath)) {
    throw new Error(`No se encontró ${AGENTS_FILE} en el origen: ${srcAgentsPath}`);
  }
  const raw = normalizeLF(fs.readFileSync(srcAgentsPath, "utf8")).trimEnd();
  const block = `${AGENTS_START}\n${raw}\n${AGENTS_END}`;
  return {
    block,
    hash: sha256Text(block)
  };
}

function planAgentsMd(targetDir, prevManifest) {
  const destPath = path.join(targetDir, AGENTS_FILE);
  const { block, hash } = buildManagedAgentsBlock();

  if (!fs.existsSync(destPath)) {
    return {
      rel: AGENTS_FILE,
      destPath,
      action: "agents-create",
      block,
      srcHash: hash,
      needsBackup: false
    };
  }

  const existingContent = fs.readFileSync(destPath, "utf8");
  const startIdx = existingContent.indexOf(AGENTS_START);
  const endIdx = existingContent.indexOf(AGENTS_END);

  if (startIdx === -1 && endIdx === -1) {
    return {
      rel: AGENTS_FILE,
      destPath,
      action: "agents-append",
      block,
      srcHash: hash,
      existingContent,
      needsBackup: true
    };
  }

  if (startIdx === -1 || endIdx === -1 || endIdx < startIdx) {
    return {
      rel: AGENTS_FILE,
      destPath,
      action: "agents-malformed",
      block,
      srcHash: hash,
      existingContent,
      needsBackup: true
    };
  }

  const existingBlock = existingContent.slice(startIdx, endIdx + AGENTS_END.length);
  const existingBlockHash = sha256Text(normalizeLF(existingBlock));

  if (existingBlockHash === hash) {
    return {
      rel: AGENTS_FILE,
      destPath,
      action: "skip-identical",
      block,
      srcHash: hash,
      needsBackup: false
    };
  }

  const prevHash = prevManifest?.files?.[AGENTS_FILE];
  return {
    rel: AGENTS_FILE,
    destPath,
    action: "agents-update",
    block,
    srcHash: hash,
    existingContent,
    startIdx,
    endIdx,
    needsBackup: !prevHash || existingBlockHash !== prevHash
  };
}

function collectSourceFiles(mode, profileKey) {
  const filePairs = [];

  if (mode === "full") {
    for (const item of FULL_ITEMS) {
      const srcRoot = path.join(__dirname, item);
      if (!fs.existsSync(srcRoot)) {
        throw new Error(`No se encontró la ruta de origen: ${srcRoot}`);
      }
      const stat = fs.statSync(srcRoot);
      if (stat.isDirectory()) {
        for (const f of walkFiles(srcRoot)) {
          filePairs.push({
            src: f.abs,
            rel: toPosix(path.join(item, f.rel))
          });
        }
      } else {
        filePairs.push({ src: srcRoot, rel: item });
      }
    }
  } else {
    const profile = PROFILES[profileKey];
    if (!profile) {
      throw new Error(
        `Perfil desconocido: "${profileKey}". Perfiles válidos: ${Object.keys(PROFILES).join(", ")}`
      );
    }
    for (const skill of profile.skills) {
      const srcSkillDir = path.join(__dirname, "master-skills", skill);
      if (!fs.existsSync(srcSkillDir)) {
        throw new Error(`No se encontró la skill de origen: ${srcSkillDir}`);
      }
      for (const f of walkFiles(srcSkillDir)) {
        filePairs.push({
          src: f.abs,
          rel: toPosix(path.join(".agents", "skills", skill, f.rel))
        });
      }
    }
  }

  return filePairs;
}

function buildInstallPlan(targetDir, mode, profileKey) {
  const prevManifest = readManifest(targetDir);
  const filePairs = collectSourceFiles(mode, profileKey);

  const plan = {
    targetDir,
    mode,
    profile: mode === "profile" ? profileKey : null,
    prevManifest,
    agents: mode === "full" ? planAgentsMd(targetDir, prevManifest) : null,
    copy: [],
    update: [],
    skipIdentical: [],
    conflicts: []
  };

  if (plan.agents && plan.agents.action === "agents-malformed") {
    plan.conflicts.push({
      rel: AGENTS_FILE,
      dest: plan.agents.destPath,
      reason: "marcadores de bloque incompletos o invertidos en AGENTS.md",
      isAgentsMalformed: true
    });
  }

  for (const { src, rel } of filePairs) {
    const dest = path.join(targetDir, ...rel.split("/"));
    const srcHash = sha256File(src);

    if (!fs.existsSync(dest)) {
      plan.copy.push({ src, dest, rel, srcHash });
      continue;
    }

    const destHash = sha256File(dest);
    if (destHash === srcHash) {
      plan.skipIdentical.push({ src, dest, rel, srcHash });
      continue;
    }

    const prevHash = prevManifest?.files?.[rel];
    if (prevHash && destHash === prevHash) {
      plan.update.push({ src, dest, rel, srcHash });
    } else {
      plan.conflicts.push({
        src,
        dest,
        rel,
        srcHash,
        destHash,
        reason: prevHash
          ? "modificado por el usuario después de la instalación anterior"
          : "existe en el destino con contenido distinto al del kit"
      });
    }
  }

  return plan;
}

function describeAgentsAction(agentsPlan) {
  if (!agentsPlan) return null;
  switch (agentsPlan.action) {
    case "agents-create":
      return "crear con bloque delimitado";
    case "agents-append":
      return "conservar contenido existente y agregar bloque al final (con respaldo)";
    case "agents-update":
      return agentsPlan.needsBackup
        ? "actualizar bloque delimitado (con respaldo; contenido propio intacto)"
        : "actualizar bloque delimitado (contenido propio intacto)";
    case "agents-malformed":
      return "conflicto (marcadores incompletos o invertidos)";
    case "skip-identical":
      return "omitir (bloque ya actualizado)";
    default:
      return agentsPlan.action;
  }
}

function printDryRunPlan(plan, force) {
  console.log(`[DRY-RUN] Plan de instalación en: ${plan.targetDir}`);
  console.log(
    `  Modo: ${plan.mode}${plan.profile ? ` (perfil: ${plan.profile})` : ""} | No se escribirá ningún archivo.\n`
  );

  if (plan.agents) {
    console.log(`  AGENTS.md: ${describeAgentsAction(plan.agents)}`);
  }

  console.log(`  Copiar (nuevos): ${plan.copy.length}`);
  for (const item of plan.copy) {
    console.log(`    + ${item.rel}`);
  }

  if (plan.update.length > 0) {
    console.log(`  Actualizar (sin modificaciones locales): ${plan.update.length}`);
    for (const item of plan.update) {
      console.log(`    ~ ${item.rel}`);
    }
  }

  console.log(`  Omitir (idénticos): ${plan.skipIdentical.length}`);

  console.log(`  Conflictos: ${plan.conflicts.length}`);
  for (const item of plan.conflicts) {
    const resolution = force ? "se respaldaría y sobrescribiría (--force)" : "se omitiría";
    console.log(`    ! ${item.rel} (${item.reason}) -> ${resolution}`);
  }

  console.log("\n[DRY-RUN] Simulación completada. Ningún archivo fue creado ni modificado.");
}

function manifestsEqual(prev, next) {
  if (!prev) return false;
  if (prev.version !== next.version) return false;
  if (prev.mode !== next.mode) return false;
  if ((prev.profile ?? null) !== (next.profile ?? null)) return false;

  const prevKeys = Object.keys(prev.files || {}).sort();
  const nextKeys = Object.keys(next.files || {}).sort();
  if (prevKeys.length !== nextKeys.length) return false;
  for (let i = 0; i < prevKeys.length; i++) {
    if (prevKeys[i] !== nextKeys[i]) return false;
    if (prev.files[prevKeys[i]] !== next.files[nextKeys[i]]) return false;
  }
  return true;
}

function applyAgentsPlan(agentsPlan, backupSession, conflictStrategy) {
  if (!agentsPlan || agentsPlan.action === "skip-identical") {
    return { changed: false, recordHash: agentsPlan ? agentsPlan.srcHash : null };
  }

  if (agentsPlan.action === "agents-malformed") {
    if (conflictStrategy !== "overwrite") {
      return { changed: false, recordHash: null, skippedConflict: true };
    }
    backupSession.backupFile(AGENTS_FILE, agentsPlan.destPath);
    const trimmed = agentsPlan.existingContent.trimEnd();
    const nextContent = trimmed ? `${trimmed}\n\n${agentsPlan.block}\n` : `${agentsPlan.block}\n`;
    fs.writeFileSync(agentsPlan.destPath, nextContent, "utf8");
    return { changed: true, recordHash: agentsPlan.srcHash };
  }

  if (agentsPlan.action === "agents-create") {
    fs.mkdirSync(path.dirname(agentsPlan.destPath), { recursive: true });
    fs.writeFileSync(agentsPlan.destPath, `${agentsPlan.block}\n`, "utf8");
    return { changed: true, recordHash: agentsPlan.srcHash };
  }

  if (agentsPlan.action === "agents-append") {
    backupSession.backupFile(AGENTS_FILE, agentsPlan.destPath);
    const trimmed = agentsPlan.existingContent.trimEnd();
    const nextContent = trimmed ? `${trimmed}\n\n${agentsPlan.block}\n` : `${agentsPlan.block}\n`;
    fs.writeFileSync(agentsPlan.destPath, nextContent, "utf8");
    return { changed: true, recordHash: agentsPlan.srcHash };
  }

  if (agentsPlan.action === "agents-update") {
    if (agentsPlan.needsBackup) {
      backupSession.backupFile(AGENTS_FILE, agentsPlan.destPath);
    }
    const before = agentsPlan.existingContent.slice(0, agentsPlan.startIdx);
    const after = agentsPlan.existingContent.slice(agentsPlan.endIdx + AGENTS_END.length);
    fs.writeFileSync(agentsPlan.destPath, `${before}${agentsPlan.block}${after}`, "utf8");
    return { changed: true, recordHash: agentsPlan.srcHash };
  }

  return { changed: false, recordHash: null };
}

function executePlan(plan, { version, conflictStrategy, availableSkillsCount }) {
  const backupSession = createBackupSession(plan.targetDir);
  const nextFiles = { ...(plan.prevManifest?.files || {}) };
  let anyFileChanged = false;

  const willWriteAnything =
    plan.copy.length > 0 ||
    plan.update.length > 0 ||
    (conflictStrategy === "overwrite" && plan.conflicts.length > 0) ||
    (plan.agents &&
      plan.agents.action !== "skip-identical" &&
      (plan.agents.action !== "agents-malformed" || conflictStrategy === "overwrite"));

  if (willWriteAnything || !fs.existsSync(plan.targetDir)) {
    fs.mkdirSync(plan.targetDir, { recursive: true });
  }

  // 1. AGENTS.md (en modo full)
  const agentsResult = applyAgentsPlan(plan.agents, backupSession, conflictStrategy);
  if (agentsResult.changed) anyFileChanged = true;
  if (agentsResult.recordHash) {
    nextFiles[AGENTS_FILE] = agentsResult.recordHash;
  }

  // 2. Archivos nuevos
  for (const item of plan.copy) {
    fs.mkdirSync(path.dirname(item.dest), { recursive: true });
    fs.copyFileSync(item.src, item.dest);
    nextFiles[item.rel] = item.srcHash;
    anyFileChanged = true;
  }

  // 3. Actualizaciones seguras (sin modificaciones locales)
  for (const item of plan.update) {
    fs.mkdirSync(path.dirname(item.dest), { recursive: true });
    fs.copyFileSync(item.src, item.dest);
    nextFiles[item.rel] = item.srcHash;
    anyFileChanged = true;
  }

  // 4. Archivos idénticos (omitir en silencio, asegurar registro en manifiesto)
  for (const item of plan.skipIdentical) {
    nextFiles[item.rel] = item.srcHash;
  }

  // 5. Conflictos
  const skippedConflicts = [];
  const overwrittenConflicts = [];
  for (const item of plan.conflicts) {
    if (item.isAgentsMalformed) {
      if (conflictStrategy === "overwrite") overwrittenConflicts.push(item.rel);
      else skippedConflicts.push(item.rel);
      continue;
    }
    if (conflictStrategy === "overwrite") {
      backupSession.backupFile(item.rel, item.dest);
      fs.mkdirSync(path.dirname(item.dest), { recursive: true });
      fs.copyFileSync(item.src, item.dest);
      nextFiles[item.rel] = item.srcHash;
      overwrittenConflicts.push(item.rel);
      anyFileChanged = true;
    } else {
      skippedConflicts.push(item.rel);
    }
  }

  // 6. Manifiesto (.acento-manifest.json) — solo se escribe si hubo cambios o faltaba/cambió metadatos
  const sortedFiles = {};
  for (const key of Object.keys(nextFiles).sort()) {
    sortedFiles[key] = nextFiles[key];
  }
  const nextManifest = {
    version,
    installedAt: new Date().toISOString(),
    mode: plan.mode,
    profile: plan.profile,
    files: sortedFiles
  };

  if (anyFileChanged || !manifestsEqual(plan.prevManifest, nextManifest)) {
    const manifestPath = path.join(plan.targetDir, MANIFEST_FILE);
    fs.writeFileSync(manifestPath, JSON.stringify(nextManifest, null, 2) + "\n", "utf8");
  }

  // 7. Resumen claro
  if (plan.mode === "full") {
    console.log(`\n✓ Kit completo procesado en: ${plan.targetDir}`);
    console.log(
      `  Incluye: AGENTS.md (bloque gestionado), agentes, workflows, plantillas y ${availableSkillsCount} master skills.`
    );
  } else {
    const profile = PROFILES[plan.profile];
    const skillsDest = path.join(plan.targetDir, ".agents", "skills");
    console.log(`\n✓ Perfil "${plan.profile}" procesado en: ${skillsDest}`);
    console.log(`  Skills del perfil (${profile.skills.length}): ${profile.skills.join(", ")}`);
  }

  if (plan.agents) {
    console.log(`  AGENTS.md: ${describeAgentsAction(plan.agents)}`);
  }

  console.log(
    `  Resumen: ${plan.copy.length} copiado(s), ${plan.update.length} actualizado(s), ${plan.skipIdentical.length} omitido(s) sin cambios, ${overwrittenConflicts.length} sobrescrito(s) con respaldo, ${skippedConflicts.length} conflicto(s) omitido(s).`
  );

  if (backupSession.dir) {
    console.log(`  Respaldo creado en: ${backupSession.dir}`);
  }

  if (skippedConflicts.length > 0) {
    console.log("\n⚠ Conflictos omitidos (se conservó tu versión):");
    for (const rel of skippedConflicts) {
      console.log(`  - ${rel}`);
    }
    const forceCmd =
      plan.mode === "full"
        ? `node install.mjs --mode=full --target="${plan.targetDir}" --force`
        : `node install.mjs --mode=profile --profile=${plan.profile} --target="${plan.targetDir}" --force`;
    console.log("\nPara respaldar en .acento-backup/ y sobrescribir estos archivos, ejecuta:");
    console.log(`  ${forceCmd}`);
  }

  if (plan.mode === "full") {
    console.log("\nSiguientes pasos:");
    console.log(`  1. Abre "${plan.targetDir}" como workspace en Antigravity (u otro agente compatible).`);
    console.log("  2. Ejecuta /quiero-iniciar-proyecto para arrancar tu primer proyecto web.");
  } else {
    console.log("\nSiguiente paso:");
    console.log(`  Abre "${plan.targetDir}" en tu agente; las master skills quedarán activas automáticamente.`);
  }
}

function createPrompter() {
  const rl = readline.createInterface({ input, output });
  const queue = [];
  const waiters = [];
  let closed = false;

  rl.on("line", (line) => {
    if (waiters.length > 0) {
      waiters.shift()(line);
    } else {
      queue.push(line);
    }
  });

  rl.on("close", () => {
    closed = true;
    while (waiters.length > 0) {
      waiters.shift()("");
    }
  });

  return {
    question(promptText) {
      output.write(promptText);
      if (queue.length > 0) {
        return Promise.resolve(queue.shift());
      }
      if (closed) {
        return Promise.resolve("");
      }
      return new Promise((resolve) => {
        waiters.push(resolve);
      });
    },
    close() {
      rl.close();
    }
  };
}

async function resolveConflictsInteractive(rl, conflicts) {
  console.log(`\n⚠ Se detectaron ${conflicts.length} conflicto(s) en el destino:`);
  for (const item of conflicts) {
    console.log(`  - ${item.rel} (${item.reason})`);
  }
  console.log("\n¿Cómo deseas resolver los conflictos?");
  console.log("  1) Omitirlos (recomendado)");
  console.log("  2) Respaldar en .acento-backup/ y sobrescribir");
  console.log("  3) Cancelar instalación");

  const ans = (await rl.question("Opción [1/2/3] (por defecto 1): ")).trim() || "1";
  if (ans === "1") return "skip";
  if (ans === "2") return "overwrite";
  if (ans === "3") return "cancel";
  throw new Error(`Opción de resolución no válida: "${ans}". Usa 1, 2 o 3.`);
}

async function main() {
  checkNodeVersion();
  const version = readKitVersion();
  const availableSkills = discoverSkills();
  validateProfiles(availableSkills);

  const args = parseArgs(process.argv.slice(2));
  if (args.help) {
    printHelp(version);
    return;
  }

  printBanner(version);

  const isNonInteractive = Boolean(args.mode && args.target);
  if (isNonInteractive) {
    const absTarget = path.resolve(args.target);
    const profileKey = args.mode === "profile" ? args.profile || "landing" : null;
    const plan = buildInstallPlan(absTarget, args.mode, profileKey);

    if (args.dryRun) {
      printDryRunPlan(plan, args.force);
      return;
    }

    const conflictStrategy = args.force ? "overwrite" : "skip";
    executePlan(plan, {
      version,
      conflictStrategy,
      availableSkillsCount: availableSkills.length
    });
    return;
  }

  const rl = createPrompter();
  try {
    let mode = args.mode;
    let profileKey = args.profile || null;
    let absTarget = args.target ? path.resolve(args.target) : null;

    if (!mode) {
      console.log("Elige el modo de instalación:");
      console.log(
        `  1) Kit completo (Recomendado) — Orquestador + 4 subagentes + workflows + plantillas + ${availableSkills.length} master skills`
      );
      console.log(
        "  2) Por perfil de stack        — Copia solo las master skills necesarias a un proyecto existente"
      );
      console.log("");

      const modeAnswer = (await rl.question("Opción [1/2] (por defecto 1): ")).trim() || "1";
      if (modeAnswer === "1") {
        mode = "full";
      } else if (modeAnswer === "2") {
        mode = "profile";
      } else {
        throw new Error(`Opción no válida: "${modeAnswer}". Ejecuta nuevamente \`node install.mjs\`.`);
      }
    }

    if (mode === "profile" && !profileKey) {
      console.log("\nPerfiles disponibles:");
      const keys = Object.keys(PROFILES);
      keys.forEach((k, idx) => {
        console.log(`  ${idx + 1}) ${k.padEnd(12)} — ${PROFILES[k].label}`);
      });
      const profAnswer =
        (await rl.question(`\nElige perfil [1-${keys.length}] (por defecto 1): `)).trim() || "1";
      const idx = Number(profAnswer) - 1;
      if (Number.isInteger(idx) && keys[idx]) {
        profileKey = keys[idx];
      } else if (PROFILES[profAnswer]) {
        profileKey = profAnswer;
      } else {
        throw new Error(
          `Perfil desconocido: "${profAnswer}". Perfiles válidos: ${keys.join(", ")}`
        );
      }
    }

    if (!absTarget) {
      if (mode === "full") {
        const defaultDest = path.resolve(process.cwd(), "acento-web-orchestrator");
        const targetAnswer = (await rl.question(`Carpeta destino [${defaultDest}]: `)).trim();
        absTarget = path.resolve(targetAnswer || defaultDest);
      } else {
        const targetAnswer = (await rl.question(`Carpeta de tu proyecto [${process.cwd()}]: `)).trim();
        absTarget = path.resolve(targetAnswer || process.cwd());
      }
    }

    const plan = buildInstallPlan(absTarget, mode, profileKey);

    if (args.dryRun) {
      printDryRunPlan(plan, args.force);
      return;
    }

    let conflictStrategy = args.force ? "overwrite" : "skip";
    if (!args.force && plan.conflicts.length > 0) {
      conflictStrategy = await resolveConflictsInteractive(rl, plan.conflicts);
      if (conflictStrategy === "cancel") {
        console.log("\nInstalación cancelada por el usuario. No se realizaron cambios.");
        return;
      }
    }

    executePlan(plan, {
      version,
      conflictStrategy,
      availableSkillsCount: availableSkills.length
    });
  } finally {
    rl.close();
  }
}

main().catch((err) => {
  console.error("\nError durante la instalación:", err.message);
  process.exit(1);
});
