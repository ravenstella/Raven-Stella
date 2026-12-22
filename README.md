<div align="center">

# RAVEN STELLA MD

Bot independiente para WhatsApp · IA · Multimedia · Comunidades

**1.0.0-beta.9 · Candidata en pruebas**

[Portal oficial](https://ravenstella.pages.dev) · [Comandos](docs/COMANDOS.md) · [Soporte](https://github.com/ravenstella/Raven-Stella/issues)

</div>

## Instalación

Elige tu dispositivo. Cada copia usa su propio WhatsApp, OWNER y configuración. No depende del equipo ni de las claves del creador.

| Sistema | Requisitos | Instalador |
| --- | --- | --- |
| Windows | [Node.js 24+](https://nodejs.org/en/download), [Git](https://git-scm.com/download/win) (opcional) | `INSTALAR.cmd` o `npm run panel` |
| Android | [Termux oficial](https://github.com/termux/termux-app/releases/latest) | `bash install.sh` |
| Linux / VPS | Node.js 24+, Git | `bash install.sh` |

### Windows

1. Instala Node.js 24+ y [descarga Raven ZIP](https://github.com/ravenstella/Raven-Stella/archive/refs/heads/main.zip).
2. Extrae la carpeta y abre `INSTALAR.cmd`.
3. Elige las opciones en orden:

| Opción | Acción |
| --- | --- |
| 1 | Requisitos (si faltan) |
| 2 | Instalar Raven |
| 5 | Configurar tu OWNER |
| 8 | Configurar IA (opcional) |
| 6 | Iniciar WhatsApp |

Si prefieres clonar, abre CMD:

```cmd
git clone https://github.com/ravenstella/Raven-Stella.git
cd Raven-Stella
npm run panel
```

En el panel: **2 → 3 → 7 (IA opcional) → 4**. Si PowerShell bloquea npm.ps1, usa CMD o `npm.cmd run panel`. No desactives las protecciones de Windows.

### Android / Termux

1. Instala Termux desde su enlace oficial.
2. Abre Termux y ejecuta:

```bash
pkg update && pkg upgrade -y
pkg install git -y
cd ~
git clone https://github.com/ravenstella/Raven-Stella.git
cd Raven-Stella
bash install.sh
```

3. Elige las opciones en orden:

| Opción | Acción |
| --- | --- |
| 2 | Instalar Node, FFmpeg, Python y Raven |
| 5 | Configurar OWNER y diagnóstico |
| 8 | Configurar IA (opcional) |
| 6 | Iniciar WhatsApp |

Usa la carpeta HOME de Termux, no /sdcard. Compatibilidad experimental; [ver pruebas y límites](docs/VALIDACION_BETA.md).

### Linux / VPS

1. Instala [Node.js 24+ y los requisitos](docs/PLATAFORMAS.md#linux--vps-experimental).
2. Clona y abre el instalador:

```bash
git clone https://github.com/ravenstella/Raven-Stella.git
cd Raven-Stella
bash install.sh
```

3. Opciones **2 → 5 → 8 (IA opcional) → 6**. No ejecutes Raven como root.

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
| `npm run doctor` | Diagnóstico |
| `npm run update` | Actualizar desde main oficial (Git) |

Termux: para instalar o reparar utiliza `bash install.sh` opción 2. Para multimedia, [consulta requisitos opcionales](docs/PLATAFORMAS.md). [Cómo actualizar sin perder datos](docs/INICIO.md#actualizar).

## Compatibilidad

| Sistema | Estado |
| --- | --- |
| Windows | Conexión, menú, OWNER y reinicio probados en betas anteriores |
| Termux | Conexión, OWNER, descargas, sticker, desenfoque y bass probados en una instalación anterior; instalador limpio pendiente |
| Linux / VPS | Experimental; conexión y multimedia pendientes |

Beta 9: requiere pruebas reales con WhatsApp y cada proveedor de IA. [Registro de validación](docs/VALIDACION_BETA.md).

**Privacidad:** no publiques .env, QR, sesiones, respaldos o claves. Los proveedores externos reciben los datos necesarios para responder; usarlos puede tener costos. Utiliza contenido que tengas derecho a procesar. La integración de WhatsApp no es oficial y puede tener restricciones.

[Preguntas frecuentes](docs/PREGUNTAS-FRECUENTES.md) · [Seguridad](SECURITY.md) · [Cambios](CHANGELOG.md) · [Contribuir](CONTRIBUTING.md) · [Plan](ROADMAP.md)

Código propio bajo [MIT](LICENSE) · [Licencias de terceros](THIRD_PARTY_NOTICES.md).
