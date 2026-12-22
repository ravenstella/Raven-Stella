# Instalación y herramientas por plataforma

Antes de empezar: conexión a internet, espacio libre, cuenta de WhatsApp propia y **Node.js 24+ con npm**. La IA no requiere claves del creador. No ejecutes Raven como administrador/root.

## Inicio rápido (automático)

Dentro de la carpeta clonada o extraída:

| Plataforma | Archivo |
| --- | --- |
| Windows | `INSTALAR_AUTOMATICO.cmd` |
| Termux y Linux | `bash instalar-automatico.sh` |
| Node instalado | `npm run instalar:auto` |

### Sigue los cinco pasos de la terminal

1. **Herramientas:** pulsa 1 y espera a que termine el diagnóstico. Pueden aparecer solicitudes de permisos del sistema.
2. **OWNER:** introduce tu número internacional y confirma con 1, o usa 2 para corregirlo. Si ya existe un OWNER válido, se conserva.
3. **IA:** 1 Básica (sin clave), 2 Gemini (clave propia), 3 LM Studio, 4 Ollama, 5 conservar. Si eliges un modelo externo, sigue las preguntas y espera la prueba. Guarda con 1, conserva la configuración anterior con 2. [Guía de IA](IA.md).
4. **Avanzadas:** 1 Todas, 2 Whisper, 3 Rembg, 4 Demucs, 5 Omitir. Si instalas librerías, elige 1 para preparar los modelos ahora o 2 para descargarlos al primer uso. Se omite en plataformas sin soporte validado.
5. **Inicio:** revisa el resumen y elige 1 para arrancar, o 0 para terminar sin abrir WhatsApp.

El asistente acepta **0 para salir** en sus menús; no elimina lo que ya instaló ni modifica una sesión existente. Si falla un paso obligatorio, se detiene. Si falla IA o avanzadas, te pregunta si deseas reintentar o conservar lo disponible. Una opción inválida vuelve a pedir la misma selección.

- **Windows:** si falta Node, WinGet ofrece instalarlo; puede ser necesario reabrir la terminal por los cambios de PATH. No se desactivan protecciones.
- **Termux:** instala los paquetes nativos si falta Node. No intenta usar los binarios Linux o Windows ni Chromium de escritorio.
- **Linux x64/arm64:** si falta Node 24+, descarga el binario oficial Node 24 y verifica su SHA-256 contra el manifiesto HTTPS oficial antes de extraerlo en `.raven-tools/node`. No instala Node global ni verifica firma GPG adicional. Para las herramientas de sistema usa apt-get en Debian/Ubuntu con confirmación. Para iniciar de nuevo usa `bash iniciar.sh` y para administrar usa `bash install.sh`. Si el Node es local y quieres ejecutar comandos npm manualmente, primero ejecuta `export PATH="$PWD/.raven-tools/node/bin:$PATH"` dentro de la carpeta Raven.

En todos los sistemas mantén la carpeta y sesión privadas. Sin conexión, sin compatibilidad o con permisos faltantes, el asistente se detiene e indica la etapa; puedes reparar con las opciones manuales que aparecen abajo.

## Windows

### 1. Preparar la computadora

Abre CMD. Instala Node.js y Git (si no los tienes):

```cmd
winget install --id OpenJS.NodeJS.LTS -e
winget install --id Git.Git -e
```

Cierra y abre CMD. Revisa `node -v` (24 o mayor) y `npm -v`.

Si no tienes WinGet, usa [Node.js](https://nodejs.org/en/download) y [Git](https://git-scm.com/download/win). Git es opcional si descargas ZIP.

### 2. Descargar e instalar

Para esta Beta 9 de prueba:

```cmd
git clone -b beta9-ia-instalacion https://github.com/ravenstella/Raven-Stella.git
cd Raven-Stella
INSTALAR.cmd
```

O extrae el [ZIP de Beta 9](https://github.com/ravenstella/Raven-Stella/archive/refs/heads/beta9-ia-instalacion.zip).

| Opción de INSTALAR.cmd | Acción |
| --- | --- |
| 2 | Instalación completa (confirma descarga y permisos cuando se soliciten) |
| 5 | Tu número OWNER y diagnóstico |
| 8 | IA propia, opcional |
| 9 | Herramientas avanzadas, opcional |
| 6 | Iniciar WhatsApp |

La instalación completa detecta Python, FFmpeg/FFprobe, Tesseract y Git; usa WinGet para herramientas de sistema faltantes. Instala después dependencias npm, descargadores, EJS, OCR español/inglés y Chromium. No instala un modelo de chat automáticamente. Si Windows indica cambios de PATH, cierra y reabre CMD y repite la opción 2.

Si Windows bloquea el archivo CMD descargado, conserva las protecciones y ejecuta `npm.cmd run panel`. En este menú las opciones son 2, 3, 7, 9 (avanzadas), 4.

### 3. Reparación manual (solo si el instalador falla)

```cmd
winget install --id Python.Python.3.12 -e
winget install --id Gyan.FFmpeg -e
winget install --id UB-Mannheim.TesseractOCR -e
```

En su defecto: [Python oficial](https://www.python.org/downloads/windows/), [FFmpeg](https://ffmpeg.org/download.html) y [Tesseract](https://tesseract-ocr.github.io/). Incluye el lanzador py y agrega a PATH los ejecutables que falten. Reabre la terminal y ejecuta:

```cmd
npm.cmd run instalar
npm.cmd run doctor
```

## Termux

**Experimental:** se probó conexión, descargas y varios comandos multimedia en una instalación anterior, pero se debe probar nuevamente el instalador limpio.

1. Instala [Termux oficial](https://github.com/termux/termux-app/releases/latest).
2. Ejecuta en HOME (no /sdcard):

```bash
pkg update
pkg install git -y
cd ~
git clone -b beta9-ia-instalacion https://github.com/ravenstella/Raven-Stella.git
cd Raven-Stella
bash install.sh
```

3. Elige 2 para la instalación completa: instala Node.js LTS, npm, Python/pip, FFmpeg, Tesseract, dependencias npm, Sharp WASM, yt-dlp/EJS, gallery-dl y datos OCR. Confirma la instalación. No actualiza forzosamente todo el sistema.
4. Elige 5 para OWNER, 8 para IA y 6 para iniciar.

Si los paquetes del sistema faltan o Node no es 24+, revisa:

```bash
pkg update
pkg install git nodejs-lts python python-pip ffmpeg tesseract -y
node -v
bash install.sh --instalar
```

Si falla un paquete nativo, no fuerces una versión para Windows/Linux. Chromium de Playwright, Faster Whisper, Rembg y Demucs no tienen soporte validado por este instalador en Android. El bot conserva los comandos; esas funciones requieren sus herramientas. Android puede detener procesos en segundo plano.

## Linux / VPS

El instalador automatiza los requisitos de **Debian/Ubuntu** con apt-get y sudo (solo para paquetes de sistema). Otras distribuciones requieren prepararlos manualmente.

```bash
sudo apt update
sudo apt install git curl less python3 python3-venv ffmpeg tesseract-ocr tesseract-ocr-spa tesseract-ocr-eng
```

Instala Node.js 24 desde [la guía oficial](https://nodejs.org/en/download). Si ya tienes [nvm](https://github.com/nvm-sh/nvm):

```bash
nvm install 24
nvm use 24
node -v
npm -v
```

Después:

```bash
git clone -b beta9-ia-instalacion https://github.com/ravenstella/Raven-Stella.git
cd Raven-Stella
bash install.sh
```

Elige 2 (completa), 5 (OWNER), 8 (IA), 9 (avanzadas opcionales) y 6 (iniciar). El instalador usa Playwright para Chromium y bibliotecas del sistema en distribuciones compatibles. No ofrece una garantía para todas las distribuciones.

## Herramientas que usa cada función

| Función | Requisito | Instalación |
| --- | --- | --- |
| WhatsApp, administración, juegos | Node 24+, npm, Baileys, SQLite | Completa |
| Stickers e imágenes | Sharp, FFmpeg | Completa (WASM en Termux) |
| Descargar video/audio | yt-dlp, EJS, Node, FFmpeg | Completa |
| Descargar imágenes | gallery-dl | Completa |
| Editor de video/audio | FFmpeg/FFprobe con codecs y filtros | Completa |
| Reconocer texto | Tesseract spa/eng | Completa |
| Funciones de navegador | Playwright + Chromium | Windows/Linux compatible |
| Transcribir, subtítulos | Faster Whisper (modelo base) | Avanzada |
| Quitar fondo | Rembg + ONNX (u2netp) | Avanzada |
| Separar voz/música | Demucs + PyTorch (htdemucs) | Avanzada |
| IA conversacional | Gemini, LM Studio u Ollama | [Configurar IA](IA.md) |

### Instalación avanzada: Windows y Linux

Requiere Python 3.11 o 3.12, arquitectura compatible, internet, varios GB de espacio y RAM suficiente. Se instala por separado para evitar romper los descargadores. El asistente ofrece descargar y cargar los modelos ahora; si lo omites, se descargan al primer uso. No se incluyen los modelos en GitHub. El éxito de las importaciones no garantiza que un modelo pueda ejecutarse en tu equipo.

```bash
npm run instalar:avanzadas -- todas
```

O elige solamente una:

| Comando | Función | Entorno |
| --- | --- | --- |
| `npm run instalar:avanzadas -- whisper` | Transcripción y subtítulos | .venv-whisper |
| `npm run instalar:avanzadas -- rembg` | Quitar fondos | .venv-rembg |
| `npm run instalar:avanzadas -- demucs` | Separar voz e instrumental | .venv-demucs |

En PowerShell usa `npm.cmd` si npm.ps1 está bloqueado. Los comandos avanzados conservan las restricciones de OWNER; consulta `.editoradmin` para ajustar las herramientas pesadas según tus recursos. No se fuerzan paquetes de IA de escritorio en Termux.

## Comandos de instalación y diagnóstico

| Comando | Acción |
| --- | --- |
| `npm run instalar:auto` | Instalar, configurar y ofrecer inicio |
| `npm run instalar` | Instalar/reparar todo lo compatible |
| `npm run instalar:multimedia` | Reparar descargadores, FFmpeg y OCR |
| `npm run instalar:navegador` | Reparar Chromium (Windows/Linux) |
| `npm run instalar:avanzadas -- todas` | Instalar las herramientas pesadas soportadas |
| `npm run doctor` | Diagnóstico sin conectar WhatsApp |
| `npm run doctor -- --instalacion` | Comprobar instalación completa compatible |
| `npm run setup` | Configurar OWNER |
| `npm run ia` | Configurar IA propia |
| `npm start` | Iniciar Raven |

El diagnóstico verifica importaciones, imagen Sharp, video sintético FFmpeg/FFprobe, codecs y filtros, OCR sobre imagen sintética y carga local de Chromium cuando está disponible. **FALTA** implica una comprobación fallida; **NO VALIDADO** identifica una función no soportada por el instalador; **OPCIONAL** puede requerir la instalación avanzada o la reparación multimedia. No conecta WhatsApp ni expone claves.

## Actualizar o volver a instalar

Detén Raven con Ctrl+C. Conserva un respaldo privado de .env, session y data. La actualización oficial de Git admite main limpio; si pruebas una candidata, no fuerces el cambio de rama. Si descargaste ZIP, usa otra carpeta. No borres .venv ni sesiones para reparar: si un entorno Python está dañado, renómbralo como respaldo y vuelve a ejecutar el instalador.

No publiques sesiones, archivos .env, entornos Python, datos OCR locales ni claves.

Referencias de herramientas: [yt-dlp EJS](https://github.com/yt-dlp/yt-dlp/wiki/EJS), [Playwright](https://playwright.dev/docs/browsers), [Tesseract](https://tesseract-ocr.github.io/).
