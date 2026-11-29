#!/usr/bin/env bash
set -euo pipefail

# Instalador macOS / Linux para Acento Web Orchestrator
# Acento Digital by Elkin De Ávila
# Envoltorio fino que delega toda la lógica a install.mjs (Node.js >= 18).

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

if ! command -v node >/dev/null 2>&1; then
  echo "Error: se requiere Node.js >= 18 para ejecutar este instalador." >&2
  echo "Descárgalo en: https://nodejs.org" >&2
  exit 1
fi

NODE_MAJOR="$(node -p "process.versions.node.split('.')[0]" 2>/dev/null || echo 0)"
if [ "$NODE_MAJOR" -lt 18 ]; then
  echo "Error: se detectó Node.js $(node -v), pero se requiere Node.js >= 18." >&2
  echo "Actualízalo en: https://nodejs.org" >&2
  exit 1
fi

exec node "$SCRIPT_DIR/install.mjs" "$@"
