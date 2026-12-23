
<div align="center">

# 🐦‍⬛ RAVEN STELLA MD

### Tu propio bot de WhatsApp

![Version](https://img.shields.io/badge/VERSIÓN-1.0.0--beta.8-8B5CF6?style=for-the-badge)
![Node.js](https://img.shields.io/badge/Node.js-24+-339933?style=for-the-badge&logo=node.js&logoColor=white)
![WhatsApp](https://img.shields.io/badge/WhatsApp-Bot-25D366?style=for-the-badge&logo=whatsapp&logoColor=white)
![License](https://img.shields.io/badge/LICENCIA-MIT-blue?style=for-the-badge)

[![Portal](https://img.shields.io/badge/PORTAL_OFICIAL-8B5CF6?style=for-the-badge&logo=cloudflare&logoColor=white)](https://ravenstella.pages.dev)
[![Comandos](https://img.shields.io/badge/COMANDOS-24292e?style=for-the-badge&logo=github)](docs/COMANDOS.md)
[![Soporte](https://img.shields.io/badge/SOPORTE-5865F2?style=for-the-badge)](https://github.com/ravenstella/Raven-Stella/issues)

---

</div>

## 🌙 Bienvenidos a Raven

Hola, soy Tomy. He creado Raven Stella para quienes quieran tener su propio bot de WhatsApp, compartirlo con sus amigos y disfrutar de nuevas funciones en sus grupos.

Los invito a instalarlo y probarlo. Espero que les guste el proyecto. Poco a poco seguiré mejorándolo y agregando nuevas funciones. 💜

> 🚧 Raven se encuentra en desarrollo. Actualmente está disponible la versión 1.0.0-beta.8 en la rama main.

---

## ✨ Funciones

| Categoría | Funciones |
| :--- | :--- |
| 🧠 Inteligencia artificial | Conversaciones, memoria y asistencia multimedia con proveedores propios |
| 📥 Descargas | Búsqueda y descarga de videos, música y archivos |
| 🎬 Raven Editor | Edición y conversión de imágenes, audio y video |
| 🎨 Stickers | Stickers comunes, sonoros y herramientas de conversión |
| 🛡️ Comunidades | Administración, moderación y protección de grupos |
| 🎮 Entretenimiento | Juegos, universo virtual y economía simulada |
| 👑 OWNER | Administración mediante el número autorizado |

### 🔐 Tu propia instalación

Cada instalación utiliza su propia cuenta de WhatsApp, archivos locales y administrador.

No necesitas credenciales del creador ni conexión a su computadora.

---

## 📦 Instalación

<div align="center">

[![Termux](https://img.shields.io/badge/DESCARGAR-TERMUX-000000?style=for-the-badge&logo=termux&logoColor=white)](https://github.com/termux/termux-app/releases/latest)

[![Node.js](https://img.shields.io/badge/DESCARGAR-NODE.JS-339933?style=for-the-badge&logo=node.js&logoColor=white)](https://nodejs.org/en/download)

[![Raven](https://img.shields.io/badge/DESCARGAR-RAVEN_ZIP-8B5CF6?style=for-the-badge&logo=github&logoColor=white)](https://github.com/ravenstella/Raven-Stella/archive/refs/heads/main.zip)

</div>

**Requisito:** Node.js 24+ con npm.

| Plataforma | Instalación |
| :--- | :--- |
| 🖥️ Windows | [Descargar Raven ZIP](https://github.com/ravenstella/Raven-Stella/archive/refs/heads/main.zip) |
| 📱 Android | [Descargar Termux](https://github.com/termux/termux-app/releases/latest) |
| 🐧 Linux / VPS | [Consultar guía](docs/PLATAFORMAS.md#linux--vps-experimental) |

---

### 🖥️ Windows

Descarga Raven, extrae el ZIP y abre CMD o PowerShell dentro de la carpeta del proyecto.

```cmd
npm run panel
```

Selecciona:

- **2** — Instalar dependencias.
- **3** — Configurar OWNER.
- **4** — Iniciar Raven.

El panel no necesita las dependencias instaladas.

Si prefieres utilizar Git:

```cmd
git clone https://github.com/ravenstella/Raven-Stella.git
cd Raven-Stella
npm run panel
```

También puedes utilizar `INSTALAR.cmd`.

Si Windows bloquea el instalador, conserva las protecciones activas y utiliza el panel desde la terminal.

Si PowerShell bloquea npm.ps1, utiliza CMD o:

```cmd
npm.cmd run panel
```

---

### 📱 Android / Termux

Descarga Termux desde su página oficial e instala el APK correspondiente a tu dispositivo.

[![Termux](https://img.shields.io/badge/OBTENER_TERMUX-000000?style=for-the-badge&logo=termux)](https://github.com/termux/termux-app/releases/latest)

Abre Termux y ejecuta:

```bash
pkg update && pkg upgrade -y
pkg install git -y
```

Descarga Raven:

```bash
cd ~
git clone https://github.com/ravenstella/Raven-Stella.git
cd Raven-Stella
bash install.sh
```

Selecciona:

- **2** — Instalar dependencias.
- **5** — Configurar OWNER.
- **6** — Iniciar Raven.

El instalador prepara Node.js, Python, FFmpeg, Sharp WASM y yt-dlp.

Vincula tu cuenta de WhatsApp mediante QR o código y envía `.menu`.

Para detener Raven utiliza `Ctrl+C`.

Para volver a iniciarlo:

```bash
cd ~/Raven-Stella
npm start
```

> ⚠️ Utiliza HOME, no /sdcard. La conexión, OWNER, descarga, sticker, desenfoque y bass fueron probados con dependencias instaladas manualmente. El instalador automatizado requiere una prueba limpia. Playwright sigue pendiente de validación.

---

### 🐧 Linux / VPS

Instala Node.js 24+, npm y Git.

Para las funciones multimedia instala Python y FFmpeg según tu distribución.

```bash
git clone https://github.com/ravenstella/Raven-Stella.git
cd Raven-Stella
npm run panel
```

También puedes utilizar:

```bash
bash install.sh
```

> No ejecutes Raven como root. La compatibilidad con Linux/VPS todavía es experimental.

---

## 🔗 Vincular WhatsApp

En una instalación nueva, Raven solicitará tu número OWNER y guardará una configuración privada propia, incluso si otro proyecto tiene un OWNER en las variables del sistema.

Selecciona un método de vinculación:

- **1 — Código QR**
- **2 — Código de vinculación (experimental)**

En WhatsApp, entra en:

**Dispositivos vinculados → Vincular dispositivo**

Escanea el QR o selecciona la vinculación mediante número de teléfono e introduce el código mostrado en la terminal.

El número utilizado para vincular WhatsApp puede ser diferente del número OWNER.

No compartas tus códigos ni QR.

Las sesiones registradas no vuelven a solicitar vinculación.

Ambos métodos fueron probados por el creador en Windows con la Beta 3. El panel y la identificación de OWNER requieren validación en Windows con WhatsApp real. Termux cuenta con validación parcial en un dispositivo Android.

📖 [Guía completa de vinculación](docs/INICIO.md#vincular-whatsapp)

---

## ⚡ Comandos principales

Envía `.menu` por WhatsApp para comenzar.

| Comando | Función |
| :--- | :--- |
| `.menu` | Menú principal |
| `.menueditor` | Editor multimedia |
| `.ia tu pregunta` | Conversar con IA, con proveedor configurado |
| `.ping` | Comprobar respuesta |
| `.menuproyecto` | Información del proyecto |
| `.instalar` | Instrucciones de instalación |
| `.version` | Versión instalada |
| `.owner` | Administración OWNER |
| `.ownertodo` | Controles administrativos |
| `.owner off` | Cerrar acceso administrativo |

<div align="center">

[![Comandos](https://img.shields.io/badge/VER_TODOS_LOS_COMANDOS-8B5CF6?style=for-the-badge&logo=github)](docs/COMANDOS.md)

</div>

---

## 👑 Sistema OWNER

El OWNER es el número autorizado para administrar Raven.

Si el OWNER es diferente de la cuenta del bot, envía `.owner` desde ese número al bot por privado o en un grupo compartido.

Si ambos utilizan la misma cuenta, puedes escribir en el chat contigo mismo, en un grupo o en otro chat desde la cuenta vinculada.

Raven verifica quién envió el mensaje, no el destinatario. Solo recibe mensajes de chats a los que la cuenta vinculada tiene acceso.

El panel se activa para todo el número OWNER.

Los menús y respuestas habituales aparecen en el mismo chat. Los datos sensibles, archivos y resultados técnicos se envían únicamente al destinatario privado verificado.

La moderación de grupos conserva sus permisos habituales.

### Cambiar OWNER

Detén Raven con `Ctrl+C` y ejecuta:

```bash
npm run owner
```

Introduce el nuevo número e inicia nuevamente:

```bash
npm start
```

No necesitas borrar `session/`. La vinculación y el OWNER se guardan por separado.

OWNER no requiere contraseña ni aprobación desde la computadora.

Las operaciones de restauración, eliminación y reparación de datos requieren confirmación explícita mediante el comando correspondiente.

La instalación de dependencias y restauración de la base de economía se realizan localmente.

Después de un reinicio o desconexión, vuelve a utilizar `.owner`.

---

## 🛠️ Comandos locales

| Comando | Acción |
| :--- | :--- |
| `npm run panel` | Centro de administración |
| `npm ci` | Instalar o reparar dependencias |
| `npm run owner` | Configurar OWNER |
| `npm start` | Iniciar Raven |
| `npm run doctor` | Diagnóstico |
| `npm run update` | Actualizar desde Git |

### 🔄 Actualizar Raven

Detén el bot antes de actualizar.

```bash
npm run update
```

El actualizador requiere una rama main sin cambios locales y el origen oficial.

Si instalaste Raven mediante ZIP, descarga la nueva versión en otra carpeta.

Conserva una copia privada de:

- `.env`
- `session/`
- `data/`

📖 [Guía de actualización](docs/INICIO.md#actualizar)

---

## 📊 Estado de compatibilidad

| Plataforma | Estado |
| :--- | :--- |
| Windows | 🟢 Validación parcial |
| Android / Termux | 🟡 Validación parcial |
| Linux / VPS | 🟠 Experimental |

### Windows

Arranque, menú, ping, OWNER y reinicio confirmados por el creador en la Beta. Las modificaciones de dependencias y funciones adicionales requieren pruebas.

### Android / Termux

- 37/37 pruebas automatizadas aprobadas tras instalar Sharp WASM.
- Conexión real confirmada.
- Menú y OWNER confirmados.
- Descargas, stickers, desenfoque y bass probados.
- Instalador actualizado pendiente de prueba limpia.
- Navegador y demás funciones pendientes.

### Linux / VPS

Adaptación inicial del lanzador Python, sin prueba completa de conexión y multimedia.

No todas las funciones estarán disponibles sin instalar sus herramientas específicas.

[Consultar pruebas y limitaciones](docs/VALIDACION_BETA.md)

---

## 🛡️ Privacidad y uso responsable

- No compartas archivos `.env`, QR, sesiones ni respaldos.
- Respeta la privacidad de otras personas.
- Utiliza contenido que tengas derecho a descargar o procesar.
- No utilices Raven para spam, acoso, recolección no autorizada de datos ni para eludir restricciones de servicios.

Raven mantiene datos locales de las funciones activas.

Si utilizas proveedores externos de IA u otros servicios, algunas solicitudes y datos necesarios pueden enviarse a dichos proveedores. Consulta sus condiciones y configura el acceso responsablemente.

---

## 📚 Documentación

| Documento | Enlace |
| :--- | :--- |
| 🚀 Guía para principiantes | [INICIO](docs/INICIO.md) |
| ⚙️ Configuración e IA | [CONFIGURACIÓN](docs/CONFIGURACION.md) |
| 💻 Plataformas | [PLATAFORMAS](docs/PLATAFORMAS.md) |
| ⚡ Comandos | [COMANDOS](docs/COMANDOS.md) |
| ❓ Preguntas frecuentes | [FAQ](docs/PREGUNTAS-FRECUENTES.md) |
| 🛡️ Seguridad | [SECURITY](SECURITY.md) |
| 📋 Cambios | [CHANGELOG](CHANGELOG.md) |
| 🤝 Contribuciones | [CONTRIBUTING](CONTRIBUTING.md) |
| 🌙 Plan de desarrollo | [ROADMAP](ROADMAP.md) |
| 🧪 Validación Beta | [VALIDACIÓN](docs/VALIDACION_BETA.md) |

---

## 📜 Licencia

El código propio de Raven Stella está bajo la licencia [MIT](LICENSE).

Los componentes de terceros conservan sus respectivas licencias y avisos.

[Consultar avisos de terceros](THIRD_PARTY_NOTICES.md)

---

<div align="center">

## 💜 Gracias por apoyar Raven

Si te gusta el proyecto, puedes apoyarme dejando una estrella ⭐ en el repositorio.

También puedes compartir Raven con tus amigos, probar sus funciones y reportar cualquier error que encuentres.

[![GitHub Stars](https://img.shields.io/github/stars/ravenstella/Raven-Stella?style=for-the-badge&logo=github&color=8B5CF6)](https://github.com/ravenstella/Raven-Stella/stargazers)

[![GitHub Forks](https://img.shields.io/github/forks/ravenstella/Raven-Stella?style=for-the-badge&logo=github&color=5865F2)](https://github.com/ravenstella/Raven-Stella/forks)

[![Reportar error](https://img.shields.io/badge/REPORTAR_ERROR-GITHUB-24292e?style=for-the-badge&logo=github)](https://github.com/ravenstella/Raven-Stella/issues)

---

**🐦‍⬛ RAVEN STELLA MD**

*Desarrollado por Tomy.*

🌙

</div>
