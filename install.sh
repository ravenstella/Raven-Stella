#!/usr/bin/env bash
# Instalador guiado. No usa sudo ni instala paquetes del sistema sin tu decision.
set -u
cd -- "$(dirname -- "${BASH_SOURCE[0]}")" || exit 1
[[ -f package.json ]] || { echo "Extrae el ZIP o clona Raven antes de ejecutar este archivo."; exit 1; }
platform=linux
if [[ "${PREFIX:-}" == *com.termux* ]] || [[ -n "${TERMUX_VERSION:-}" ]]; then
  platform=termux
elif [[ "$(uname -s)" != Linux ]]; then
  platform=other
fi

node_ok() {
  command -v node >/dev/null && command -v npm >/dev/null &&
    node -e 'process.exit(Number(process.versions.node.split(".")[0]) >= 24 ? 0 : 1)'
}
require_node() {
  node_ok || { echo "Falta Node.js 24+ con npm. Usa bash install.sh --requisitos."; return 1; }
}
activate_venv() {
  if [[ -f .venv/bin/activate ]]; then
    # shellcheck disable=SC1091
    source .venv/bin/activate
  fi
}
requirements() {
  echo
  if [[ "$platform" == termux ]]; then
    cat <<'TXT'
Termux (Android). Descarga oficial:
https://github.com/termux/termux-app/releases/latest

Trabaja en HOME, no en /sdcard.
La opcion 2 instala los requisitos y dependencias.
Playwright no esta validado en Android.
TXT
  elif [[ "$platform" == linux ]]; then
    cat <<'TXT'
Linux/VPS (ejemplo Ubuntu 24.04+ / Debian 12+):
  sudo apt update
  sudo apt install git curl less python3 python3-venv ffmpeg

Instala Node.js 24 LTS siguiendo la guia oficial:
  https://nodejs.org/en/download
Si ya tienes nvm:
  nvm install 24
  nvm use 24

Comprueba:
  node -v
  npm -v

No ejecutes Raven ni npm como root.
TXT
  else
    echo "Sistema no validado. Consulta docs/PLATAFORMAS.md."
  fi
}
install_raven() {
  if [[ "$platform" == termux ]]; then
    echo "Se actualizaran los paquetes de Termux y se instalaran los requisitos."
    if [[ ! -t 0 ]]; then echo "Usa una terminal interactiva para confirmar."; return 1; fi
    read -r -p "Continuar con la prueba? [s/N] " reply
    [[ "$reply" == s || "$reply" == S ]] || return 1
    pkg update && pkg upgrade -y && pkg install -y git nodejs-lts python ffmpeg || return 1
    ffmpeg -version >/dev/null || return 1
  fi
  require_node || return 1
  if [[ "$platform" == other ]]; then echo "Esta plataforma aun no fue validada."; return 1; fi
  if [[ "$EUID" -eq 0 && "$platform" == linux ]]; then
    echo "Ejecuta la instalacion con un usuario normal, no root."
    return 1
  fi
  echo "Deten cualquier instancia de esta carpeta antes de instalar."
  npm ci || { echo "Fallo npm ci. Revisa el error y los requisitos."; return 1; }
  if [[ "$platform" == termux ]]; then
    npm install --no-save --package-lock=false @img/sharp-wasm32 || return 1
    python3 -m pip install -U yt-dlp || return 1
    python3 -m yt_dlp --version || return 1
    node --test tests/dependencias.test.mjs || return 1
  fi
  echo "Dependencias listas. Ejecuta bash install.sh --configurar."
}
install_media() {
  command -v python3 >/dev/null || { echo "Falta Python 3; consulta --requisitos."; return 1; }
  if [[ "$EUID" -eq 0 && "$platform" == linux ]]; then echo "Usa un usuario normal, no root."; return 1; fi
  if [[ "$platform" == other ]]; then echo "Plataforma no validada."; return 1; fi
  if [[ ! -x .venv/bin/python ]]; then
    python3 -m venv .venv || { echo "No se pudo crear .venv. En Debian/Ubuntu revisa python3-venv."; return 1; }
  fi
  .venv/bin/python -c 'import sys;sys.exit(0 if sys.version_info >= (3,11) else 1)' || { echo "Se necesita Python 3.11+ en .venv. Consulta PLATAFORMAS.md."; return 1; }
  .venv/bin/python -m pip install -r requirements-media.txt || return 1
  echo "Herramientas Python instaladas en .venv. Usa bash iniciar.sh."
  command -v ffmpeg >/dev/null || echo "Falta FFmpeg: consulta --requisitos."
  command -v ffprobe >/dev/null || echo "Falta FFprobe: consulta --requisitos."
}
install_browser() {
  require_node || return 1
  [[ "$platform" == linux ]] || { echo "Chromium de Playwright no esta validado para este sistema."; return 1; }
  [[ -f node_modules/playwright/package.json ]] || { echo "Instala Raven primero."; return 1; }
  npm exec -- playwright install chromium
}
configure() { require_node || return 1; npm run setup; }
diagnose() { require_node || return 1; activate_venv; npm run doctor; }
start_raven() { bash iniciar.sh; }
update_help() {
  cat <<'TXT'
Deten Raven con Ctrl+C.
Si clonaste con Git, revisa cambios y ejecuta:
  git status
  git pull --ff-only
  bash install.sh --instalar
Si usaste ZIP, descarga la nueva version en otra carpeta.
Respalda .env, session y data en privado. No los publiques.
TXT
}
help_text() {
  cat <<'TXT'
bash install.sh                Menu interactivo
bash install.sh --requisitos   Mostrar comandos de paquetes del sistema
bash install.sh --instalar     Instalar dependencias npm
bash install.sh --multimedia   Instalar herramientas Python en .venv
bash install.sh --navegador    Instalar Chromium opcional (Linux)
bash install.sh --configurar   Configurar OWNER
bash install.sh --ia           Configurar IA
bash install.sh --diagnostico  Revisar requisitos y configuracion
bash iniciar.sh               Iniciar Raven
TXT
}
case "${1:-}" in
  --requisitos) requirements; exit $? ;;
  --instalar) install_raven; exit $? ;;
  --multimedia) install_media; exit $? ;;
  --navegador) install_browser; exit $? ;;
  --configurar) configure; exit $? ;;
  --ia) require_node && npm run ia; exit $? ;;
  --diagnostico) diagnose; exit $? ;;
  --iniciar) start_raven; exit $? ;;
  --ayuda|-h|--help) help_text; exit 0 ;;
  '') ;;
  *) help_text; exit 2 ;;
esac
[[ -t 0 ]] || { help_text; exit 2; }
while true; do
  printf '\n=========================================\n RAVEN STELLA MD - %s\n=========================================\n' "$platform"
  cat <<'TXT'
[1] Requisitos del sistema
[2] Instalar dependencias de Raven
[3] Instalar herramientas multimedia
[4] Instalar Chromium opcional (Linux)
[5] Configurar OWNER y diagnosticar
[6] Iniciar Raven
[7] Como actualizar
[8] Configurar IA
[0] Salir
TXT
  read -r -p "Elige una opcion: " option || exit 0
  case "$option" in
    1) requirements ;;
    2) install_raven || echo "Instalacion no completada." ;;
    3) install_media || echo "Multimedia no instalada." ;;
    4) install_browser || echo "Navegador no instalado." ;;
    5) configure && diagnose || echo "Revisa los requisitos pendientes." ;;
    6) start_raven || echo "No se pudo iniciar o Raven se detuvo." ;;
    7) update_help ;;
    8) require_node && npm run ia ;;
    0) exit 0 ;;
    *) echo "Opcion no valida." ;;
  esac
done
