# Instalación por plataforma

Raven necesita **Node.js 24 o superior y npm** para conectarse. Git permite clonar y actualizar. Python 3.11+ (se recomienda 3.12), FFmpeg, FFprobe, Chromium y proveedores de IA amplían las funciones, pero no todos son necesarios para arrancar.

## Windows

### Instalar requisitos con WinGet

Abre **CMD** (busca "Símbolo del sistema" en Inicio). Instala lo que falte:

```cmd
winget install --id OpenJS.NodeJS.LTS -e
winget install --id Git.Git -e
winget install --id Python.Python.3.12 -e
winget install --id Gyan.FFmpeg -e
```

WinGet puede pedir confirmación, licencia o elevación del instalador. No necesitas abrir Raven como administrador. Cierra y abre CMD después de instalar. Comprueba:

```cmd
node -v
npm -v
git --version
py --version
ffmpeg -version
ffprobe -version
```

Asegúrate de que Node es 24 o superior (recomendamos 24 LTS). Si WinGet no está disponible, usa las páginas oficiales: [Node.js](https://nodejs.org/en/download), [Git](https://git-scm.com/download/win), [Python](https://www.python.org/downloads/windows/) (incluye el lanzador py) y [FFmpeg](https://ffmpeg.org/download.html) (agrega su carpeta bin a PATH). Git es opcional si usas ZIP.

### Descargar y ejecutar

Puedes extraer el [ZIP de la rama main](https://github.com/ravenstella/Raven-Stella/archive/refs/heads/main.zip) y abrir `INSTALAR.cmd`. El menú ofrece requisitos, instalación, configuración y diagnóstico. Después utiliza `INICIAR.cmd`.

Si Windows bloquea un archivo CMD descargado o prefieres la terminal, **no desactives Control inteligente de aplicaciones ni otras protecciones**. Abre una terminal en la carpeta extraída y ejecuta `npm run panel`; elige instalar, configurar e iniciar. También puedes ejecutar `npm ci`, `npm run setup`, `npm run doctor` y `npm start` por separado. Si aún no has descargado el proyecto, puedes obtenerlo con Git:

```cmd
git clone https://github.com/ravenstella/Raven-Stella.git
cd Raven-Stella
npm ci
npm run setup
npm run doctor
npm start
```

Si PowerShell bloquea npm.ps1, utiliza CMD o llama `npm.cmd`; no desactives la política de seguridad.

### Herramientas multimedia

El menú de instalación, opción 3, crea un entorno Python exclusivo de Raven. Equivale a:

```cmd
py -m venv .venv
.venv\Scripts\python.exe -m pip install -r requirements-media.txt
```

Arranca con `INICIAR.cmd` (activa .venv antes de ejecutar npm start). Comprueba que FFmpeg y FFprobe estén en PATH. Si necesitas funciones de navegador, opción 4:

```cmd
npm exec -- playwright install chromium
```

## Linux / VPS (experimental)

Ejemplo Ubuntu 24.04+ / Debian 12+; utiliza una cuenta de usuario normal para Raven.

```bash
sudo apt update
sudo apt install git curl less python3 python3-venv ffmpeg
```

Instala Node.js 24 desde la [guía oficial](https://nodejs.org/en/download). En Linux puedes utilizar [nvm](https://github.com/nvm-sh/nvm). Si aún no lo tienes, descarga y revisa el instalador oficial antes de ejecutarlo:

```bash
curl -fsSLo nvm-install.sh https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.7/install.sh
less nvm-install.sh
# Sal de less con q. Si estás de acuerdo, continúa:
bash nvm-install.sh
source "$HOME/.nvm/nvm.sh"
```

Una vez que tengas nvm:

```bash
nvm install 24
nvm use 24
node -v
npm -v
```

Evita instalar un Node antiguo de los repositorios del sistema. Después:

```bash
git clone https://github.com/ravenstella/Raven-Stella.git
cd Raven-Stella
bash install.sh
```

El instalador guía los pasos. También puedes ejecutar cada uno por separado:

```bash
bash install.sh --instalar
bash install.sh --configurar
bash install.sh --ia # opcional
bash install.sh --multimedia
bash install.sh --diagnostico
bash iniciar.sh
```

El instalador Python necesita Python 3.11+; crea `.venv` y usa requirements-media.txt. El extra `yt-dlp[default]` incluye componentes como EJS requeridos por algunas funciones de YouTube. El inicio y diagnóstico del asistente activan ese entorno. Para funciones de navegador opcionales, `bash install.sh --navegador`; en una distribución compatible puede ser necesario instalar las bibliotecas del sistema siguiendo [Playwright](https://playwright.dev/docs/browsers). No ejecutes Raven como root.

## Termux

**Experimental: arranque y varias funciones comprobados por el creador en una instalación Android anterior; instalador limpio pendiente.** No instales pensando que todas las funciones están garantizadas. Usa la [distribución oficial de Termux](https://github.com/termux/termux-app#installation).

```bash
pkg update
pkg install git nodejs-lts python ffmpeg
node -v
npm -v
cd ~
git clone https://github.com/ravenstella/Raven-Stella.git
cd Raven-Stella
bash install.sh
```

Node debe ser 24 o superior. Si falta una herramienta, comprueba los paquetes disponibles de Termux. Instala dentro de la carpeta privada de Termux, no en almacenamiento compartido. La opción 2 instala los requisitos, Sharp WASM e yt-dlp. Después elige 5 (OWNER), 8 (IA opcional) y 6 (inicio). Si falla, no fuerces binarios de otra plataforma ni omitas los errores: el soporte está pendiente.

Sharp WASM y SQLite se probaron en una instalación anterior; Playwright sigue pendiente en Android; la opción Chromium no se ofrece en Termux. Puedes elegir la vinculación por código (experimental) en una terminal interactiva; no necesita mostrar un QR en otra pantalla. La opción aún requiere prueba real en Android y WhatsApp. Android también puede detener procesos en segundo plano.

## Capacidades avanzadas (opcionales)

El editor cuenta con herramientas adicionales que pueden exigir descarga de modelos, RAM y almacenamiento considerables. No se instalan automáticamente. Instálalas **una a la vez si necesitas la función** y valida la compatibilidad de Python y del sistema.

| Función | Paquete(s) Python |
|---|---|
| Texto en imágenes (OCR) | Tesseract y datos de idioma spa/eng, instalados en el sistema |
| Transcripción | faster-whisper |
| Eliminación de fondo | rembg[cpu] |
| Separación de audio | demucs, soundfile |

Para OCR, en Ubuntu/Debian: `sudo apt install tesseract-ocr tesseract-ocr-spa tesseract-ocr-eng`. En Windows: `winget install --id UB-Mannheim.TesseractOCR -e`; agrega Tesseract a PATH e instala los idiomas español e inglés siguiendo [su documentación](https://tesseract-ocr.github.io/). Comprueba `tesseract --list-langs` (debe mostrar spa y eng para ambos idiomas).

En Windows, usa `.venv\Scripts\python.exe -m pip install faster-whisper`, `.venv\Scripts\python.exe -m pip install "rembg[cpu]"` o `.venv\Scripts\python.exe -m pip install demucs soundfile`. En Linux usa `.venv/bin/python -m pip install` con el paquete correspondiente. Estas instalaciones avanzadas no se han validado en todos los sistemas; consulta `.editoradmin diagnostico` y `.menueditor`.

IA: modo básico sin modelo, Gemini, LM Studio u Ollama con configuración propia. [Guía de IA](IA.md). No hay claves preconfiguradas.

## Diagnóstico y actualización

`npm run doctor` comprueba dependencias sin conectar WhatsApp. El diagnóstico del asistente activa .venv. Los requisitos **FALTA** deben resolverse; los **OPCIONAL** dependen de lo que quieras usar. Que aparezca Chromium detectado no garantiza que su proceso funcione.

Detén Raven con Ctrl+C antes de actualizar. Si clonaste, comprueba `git status`, usa `git pull --ff-only` y vuelve a instalar dependencias. Si usaste ZIP, descarga la actualización en una carpeta nueva. Respalda .env, session y data en privado. No envíes QR, sesiones ni claves a nadie.
