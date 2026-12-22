<div align="center">

# RAVEN STELLA MD

Bot independiente para WhatsApp · IA · Multimedia · Comunidades

**1.0.0-beta.9 · Candidata en pruebas**

[Portal oficial](https://ravenstella.pages.dev) · [Comandos](docs/COMANDOS.md) · [Soporte](https://github.com/ravenstella/Raven-Stella/issues)

</div>

## Instalación

Cada copia usa su propio WhatsApp, OWNER y configuración. No depende del equipo ni de las claves del creador.

> Esta es la rama de prueba Beta 9. Los enlaces de descarga siguientes instalan esta candidata; la rama main conserva Beta 8 hasta validar.

### Windows

1. Instala [Node.js 24+](https://nodejs.org/en/download) y [Git](https://git-scm.com/download/win), o instala ambos desde CMD:

```cmd
winget install --id OpenJS.NodeJS.LTS -e
winget install --id Git.Git -e
```

2. Cierra y abre CMD. Descarga [el ZIP de Beta 9](https://github.com/ravenstella/Raven-Stella/archive/refs/heads/beta9-ia-instalacion.zip) y extráelo, o clona:

```cmd
git clone -b beta9-ia-instalacion https://github.com/ravenstella/Raven-Stella.git
cd Raven-Stella
```

3. Abre `INSTALAR.cmd`:

| Opción | Acción |
| --- | --- |
| 1 | Requisitos si falta Node |
| 2 | Instalación completa compatible |
| 5 | Configurar OWNER y diagnóstico |
| 8 | Configurar IA (opcional) |
| 9 | Herramientas pesadas (opcional) |
| 6 | Iniciar Raven |

Alternativa: `npm.cmd run panel` (opciones **2 → 3 → 7 → 4**). No desactives las protecciones de Windows.

### Android / Termux

1. Instala [Termux oficial](https://github.com/termux/termux-app/releases/latest).
2. Abre Termux:

```bash
pkg update
pkg install git -y
cd ~
git clone -b beta9-ia-instalacion https://github.com/ravenstella/Raven-Stella.git
cd Raven-Stella
bash install.sh
```

3. Elige **2 → 5 → 8 → 6**. La opción 2 instala los requisitos, dependencias npm, Sharp WASM, descargadores, FFmpeg y OCR compatibles. No fuerza Chromium ni modelos pesados de escritorio.

Usa HOME de Termux, no /sdcard. Compatibilidad experimental; [ver límites](docs/VALIDACION_BETA.md).

### Linux / VPS

1. Instala [Node.js 24+ y Git](docs/PLATAFORMAS.md#linux--vps).
2. Clona y ejecuta como usuario normal:

```bash
git clone -b beta9-ia-instalacion https://github.com/ravenstella/Raven-Stella.git
cd Raven-Stella
bash install.sh
```

3. Elige **2 → 5 → 8 → 6**; opción 9 para herramientas pesadas. En Debian/Ubuntu se automatizan los paquetes del sistema con tu autorización. No ejecutes Raven como root.

## ¿Qué instala Raven?

| Herramienta | Windows | Termux | Linux |
| --- | --- | --- | --- |
| Baileys, Sharp, SQLite y demás módulos | Sí | Sharp WASM | Sí |
| FFmpeg/FFprobe, Python, yt-dlp/EJS, gallery-dl | Sí | Sí | Sí |
| Tesseract, español/inglés | Sí | Sí | Sí |
| Chromium y bibliotecas | Sí | No validado | Debian/Ubuntu compatible |
| Whisper, Rembg, Demucs | Opción avanzada | No validado | Opción avanzada |
| IA Gemini, Ollama, LM Studio | Configuración propia | Configuración propia | Configuración propia |

La tabla describe **lo que intenta instalar el asistente**, no una garantía de compatibilidad. Si una herramienta falla, el diagnóstico lo indica. La opción avanzada instala librerías pesadas por separado; puedes preparar sus modelos ahora o descargarlos al primer uso.

[Guía completa de requisitos, instalación y reparación](docs/PLATAFORMAS.md)

## Vincular WhatsApp

1. Introduce tu número OWNER con código de país.
2. Inicia Raven y elige QR o código de vinculación (experimental).
3. En WhatsApp: Dispositivos vinculados → Vincular dispositivo.
4. Envía `.ping` y `.menu` al bot. Desde tu número OWNER, envía `.owner`.

La sesión se conserva para próximos inicios. [Guía completa](docs/INICIO.md#vincular-whatsapp).

## Inteligencia artificial

Raven no requiere que uses la IA del creador. El modo básico funciona sin modelo; las conversaciones libres requieren un proveedor propio.

```bash
npm run ia
```

| Opción | IA | Necesitas |
| --- | --- | --- |
| 1 | Básica | Nada adicional |
| 2 | Gemini | Tu [API key](https://aistudio.google.com/app/apikey), internet y cuota |
| 3 | LM Studio | Tu [servidor](https://lmstudio.ai/) con modelo cargado |
| 4 | Ollama | Tu [servidor](https://ollama.com/download) con modelo instalado |

Elige el proveedor, selecciona un modelo y espera la prueba. Guarda, reinicia y envía `.ia hola`.

[Cómo configurar cada IA](docs/IA.md) · [Configuración privada y OWNER](docs/CONFIGURACION.md)

## Comandos esenciales

| WhatsApp | Acción |
| --- | --- |
| `.menu` | Menú principal |
| `.ia hola` | Asistente |
| `.menueditor` | Editor multimedia |
| `.ping` | Comprobar conexión |
| `.menuproyecto` | Guías y soporte |
| `.owner` | Administración (OWNER verificado) |
| `.ownertodo` | Controles OWNER |
| `.owner off` | Cerrar administración |

[Todos los comandos](docs/COMANDOS.md)

## Administrar tu instalación

| Terminal | Acción |
| --- | --- |
| `npm start` | Iniciar Raven |
| Ctrl+C | Detener Raven |
| `npm run owner` | Cambiar OWNER sin borrar la sesión |
| `npm run ia` | Configurar IA |
| `npm run ia -- --estado` | Ver configuración de IA sin revelar claves |
| `npm run instalar` | Instalar / reparar todo lo compatible |
| `npm run instalar:multimedia` | Reparar multimedia y OCR |
| `npm run instalar:navegador` | Instalar Chromium compatible |
| `npm run instalar:avanzadas -- todas` | Instalar todas las pesadas compatibles |
| `npm run doctor` | Diagnóstico |
| `npm run update` | Actualizar desde main oficial (Git) |

Termux: usa `bash install.sh` opción 2 para instalación o reparación. [Cómo actualizar sin perder datos](docs/INICIO.md#actualizar).

## Compatibilidad

| Sistema | Estado |
| --- | --- |
| Windows | Conexión, menú, OWNER y reinicio probados en betas anteriores |
| Termux | Conexión, OWNER, descargas, sticker, desenfoque y bass probados en una instalación anterior; instalador limpio pendiente |
| Linux / VPS | Experimental; conexión y multimedia pendientes |

Beta 9: instalador completo, aún pendiente de una instalación limpia real por plataforma; también faltan pruebas reales de WhatsApp, multimedia y cada proveedor de IA. [Registro de validación](docs/VALIDACION_BETA.md).

**Privacidad:** no publiques .env, QR, sesiones, respaldos o claves. Los proveedores externos reciben los datos necesarios para responder; usarlos puede tener costos. Utiliza contenido que tengas derecho a procesar. La integración de WhatsApp no es oficial y puede tener restricciones.

[Preguntas frecuentes](docs/PREGUNTAS-FRECUENTES.md) · [Seguridad](SECURITY.md) · [Cambios](CHANGELOG.md) · [Contribuir](CONTRIBUTING.md) · [Plan](ROADMAP.md)

Código propio bajo [MIT](LICENSE) · [Licencias de terceros](THIRD_PARTY_NOTICES.md).
