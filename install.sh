#!/usr/bin/env bash
# Instalador guiado. No usa sudo ni instala paquetes del sistema sin tu decision.
set -u
cd -- "$(dirname -- "${BASH_SOURCE[0]}")" || exit 1
# Node local instalado por el asistente automático de Linux.
if [[ -x .raven-tools/node/bin/node && ! -L .raven-tools && ! -L .raven-tools/node && -z "${TERMUX_VERSION:-}" && "${PREFIX:-}" != *com.termux* ]]; then export PATH="$PWD/.raven-tools/node/bin:$PATH"; fi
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
  sudo apt install git curl less python3 python3-venv ffmpeg tesseract-ocr tesseract-ocr-spa tesseract-ocr-eng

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
  if [[ "$platform" == termux ]] && ! node_ok; then
    echo "Termux: se instalaran Node.js 24+ y npm antes del asistente completo."
    [[ -t 0 ]] || return 1
    read -r -p "Instalar requisitos de Termux? [s/N] " reply
    [[ "$reply" == s || "$reply" == S ]] || return 1
    pkg update && pkg install -y git nodejs-lts python python-pip ffmpeg tesseract || return 1
  fi
  require_node || return 1
  npm run instalar
}
install_media() { require_node || return 1; npm run instalar:multimedia; }
install_browser() { require_node || return 1; npm run instalar:navegador; }
install_advanced() { require_node || return 1; npm run instalar:avanzadas -- "${1:-todas}"; }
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
bash install.sh --automatico   Instalacion automatica guiada
bash install.sh --requisitos   Mostrar comandos de paquetes del sistema
bash install.sh --instalar     Instalacion completa compatible
bash install.sh --multimedia   Instalar o reparar multimedia y OCR
bash install.sh --navegador    Instalar Chromium en Linux compatible
bash install.sh --avanzadas [whisper|rembg|demucs|todas] Herramientas pesadas
bash install.sh --configurar   Configurar OWNER
bash install.sh --ia           Configurar IA
bash install.sh --diagnostico  Revisar requisitos y configuracion
bash iniciar.sh               Iniciar Raven
TXT
}
case "${1:-}" in
  --automatico) exec bash instalar-automatico.sh ;;
  --requisitos) requirements; exit $? ;;
  --instalar) install_raven; exit $? ;;
  --multimedia) install_media; exit $? ;;
  --navegador) install_browser; exit $? ;;
  --avanzadas) install_advanced "${2:-todas}"; exit $? ;;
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
[2] Instalacion completa compatible
[3] Instalar o reparar multimedia y OCR
[4] Instalar Chromium opcional (Linux)
[5] Configurar OWNER y diagnosticar
[6] Iniciar Raven
[7] Como actualizar
[8] Configurar IA
[9] Herramientas avanzadas (varios GB)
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
    9) read -r -p "whisper, rembg, demucs o todas (0 cancela): " perfil; [[ "$perfil" == 0 ]] || install_advanced "$perfil" ;;
    0) exit 0 ;;
    *) echo "Opcion no valida." ;;
  esac
done
