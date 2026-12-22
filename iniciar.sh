#!/usr/bin/env bash
set -u
cd -- "$(dirname -- "${BASH_SOURCE[0]}")" || exit 1
# Node local instalado por el asistente automático de Linux.
if [[ -x .raven-tools/node/bin/node && ! -L .raven-tools && ! -L .raven-tools/node && -z "${TERMUX_VERSION:-}" && "${PREFIX:-}" != *com.termux* ]]; then export PATH="$PWD/.raven-tools/node/bin:$PATH"; fi
if ! command -v node >/dev/null || ! command -v npm >/dev/null ||
   ! node -e 'process.exit(Number(process.versions.node.split(".")[0]) >= 24 ? 0 : 1)' ||
   [[ ! -f node_modules/@whiskeysockets/baileys/package.json ]]; then
  echo "Primero ejecuta bash install.sh --requisitos y bash install.sh --instalar."
  exit 1
fi
if [[ -f .venv/bin/activate ]]; then
  # shellcheck disable=SC1091
  source .venv/bin/activate
fi
exec npm start
