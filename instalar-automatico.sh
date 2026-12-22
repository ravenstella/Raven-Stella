#!/usr/bin/env bash
# Guided bootstrap. No curl|bash, no global Node install on Linux.
set -u
cd -- "$(dirname -- "${BASH_SOURCE[0]}")" || exit 1
[[ -f package.json ]] || { echo "Extrae el ZIP o clona Raven primero."; exit 1; }
if [[ "${1:-}" == --ayuda || "${1:-}" == --help ]]; then
  echo "bash instalar-automatico.sh — instala herramientas, configura OWNER e IA y ofrece iniciar WhatsApp."
  echo "Usa una terminal interactiva; requiere confirmaciones y conserva datos locales."
  exit 0
fi
[[ -t 0 ]] || { echo "Abre una terminal interactiva."; exit 1; }
node_ok() {
  command -v node >/dev/null && command -v npm >/dev/null &&
    node -e 'process.exit(Number(process.versions.node.split(".")[0]) >= 24 ? 0 : 1)'
}
confirmar() {
  local respuesta
  printf '%s\n' "$1" "[1] Continuar" "[0] Salir"
  while read -r -p "Elige una opción: " respuesta; do
    case "$respuesta" in
      1) return 0 ;;
      0) return 1 ;;
      *) echo "Opción inválida. Elige 1 o 0." ;;
    esac
  done
  return 1
}
platform=linux
if [[ "${PREFIX:-}" == *com.termux* || -n "${TERMUX_VERSION:-}" ]]; then platform=termux
elif [[ "$(uname -s)" != Linux ]]; then echo "Usa el instalador de tu plataforma."; exit 1
fi
if [[ "$platform" == linux && "$EUID" -eq 0 ]]; then echo "No ejecutes Raven como root."; exit 1; fi
# A previously verified local Node is automatically found on Linux.
if [[ "$platform" == linux && -x .raven-tools/node/bin/node && ! -L .raven-tools && ! -L .raven-tools/node ]]; then
  export PATH="$PWD/.raven-tools/node/bin:$PATH"
fi
if ! node_ok; then
  if [[ "$platform" == termux ]]; then
    confirmar "Instalar Node.js LTS propio de Termux y sus requisitos" || exit 2
    pkg update && pkg install -y git nodejs-lts python python-pip ffmpeg tesseract || exit 1
  else
    case "$(uname -m)" in
      x86_64) arch=x64 ;;
      aarch64|arm64) arch=arm64 ;;
      *) echo "Arquitectura sin bootstrap validado. Instala Node.js 24+ desde nodejs.org/en/download."; exit 1 ;;
    esac
    echo "Se descargará un Node.js 24 oficial dentro de .raven-tools/node, sin reemplazar tu Node global."
    confirmar "Continuar" || exit 2
    if ! command -v curl >/dev/null || ! command -v xz >/dev/null || ! command -v sha256sum >/dev/null || ! command -v tar >/dev/null; then
      command -v apt-get >/dev/null && command -v sudo >/dev/null || { echo "Instala curl, xz, tar, coreutils y certificados CA."; exit 1; }
      confirmar "Instalar requisitos de descarga con apt-get (puede pedir contraseña del sistema)" || exit 2
      sudo apt-get update && sudo apt-get install -y curl xz-utils coreutils tar ca-certificates || exit 1
    fi
    [[ ! -L .raven-tools && ! -e .raven-tools/node && ! -L .raven-tools/node ]] || { echo "El entorno Node local ya existe o es un enlace. Renómbralo como respaldo antes de reparar."; exit 1; }
    mkdir -p .raven-tools || exit 1
    tmp=$(mktemp -d "$PWD/.raven-tools/node-descarga.XXXXXXXX") || exit 1
    trap 'rm -rf -- "$tmp"' EXIT
    descargar() { curl --fail --location --proto '=https' --proto-redir '=https' --tlsv1.2 --silent --show-error --connect-timeout 20 --max-time 600 --output "$2" "$1"; }
    descargar "https://nodejs.org/dist/latest-v24.x/SHASUMS256.txt" "$tmp/SHASUMS256.txt" || exit 1
    # Allow a single correctly formatted published archive for this architecture.
    mapfile -t coincidencias < <(awk -v arch="$arch" '$2 ~ ("^node-v24\\.[0-9]+\\.[0-9]+-linux-" arch "\\.tar\\.xz$") {print $1, $2}' "$tmp/SHASUMS256.txt") || exit 1
    [[ "${#coincidencias[@]}" -eq 1 ]] || { echo "Manifest SHA256 inesperado."; exit 1; }
    read -r sha archivo extra <<< "${coincidencias[0]}"
    [[ "$sha" =~ ^[a-fA-F0-9]{64}$ && "$archivo" =~ ^node-v24\.[0-9]+\.[0-9]+-linux-(x64|arm64)\.tar\.xz$ && -z "${extra:-}" ]] || { echo "Manifest SHA256 inesperado."; exit 1; }
    [[ "$archivo" == *"-linux-$arch.tar.xz" ]] || exit 1
    version="${archivo#node-}"; version="${version%-linux-$arch.tar.xz}"
    descargar "https://nodejs.org/dist/$version/$archivo" "$tmp/$archivo" || exit 1
    (cd "$tmp" && printf '%s  %s\n' "$sha" "$archivo" | sha256sum -c -) || exit 1
    mkdir "$tmp/node" || exit 1
    tar -xJf "$tmp/$archivo" -C "$tmp/node" --strip-components=1 || exit 1
    [[ -x "$tmp/node/bin/node" && -x "$tmp/node/bin/npm" ]] || exit 1
    "$tmp/node/bin/node" -e 'process.exit(Number(process.versions.node.split(".")[0])===24?0:1)' || { echo "Node no es compatible con esta distribución."; exit 1; }
    [[ ! -e .raven-tools/node && ! -L .raven-tools/node ]] || exit 1
    mv -T "$tmp/node" .raven-tools/node || exit 1
    export PATH="$PWD/.raven-tools/node/bin:$PATH"
    rm -rf -- "$tmp"
    trap - EXIT
  fi
fi
node_ok || { echo "Se necesita Node.js 24+ con npm."; exit 1; }
exec npm run instalar:auto
