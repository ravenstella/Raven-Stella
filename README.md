<div align="center">

# RAVEN STELLA MD

Bot independiente de WhatsApp con inteligencia artificial, herramientas multimedia, administración de comunidades y un sistema de entretenimiento.

**Versión:** 1.0.0-beta.8 · Beta en desarrollo (rama main)

[Portal oficial](https://ravenstella.pages.dev) · [Instalación](#instalación) · [Comandos](docs/COMANDOS.md) · [Soporte](https://github.com/ravenstella/Raven-Stella/issues)

</div>

---

## Funciones

| Área | Capacidades |
|---|---|
| Inteligencia artificial | Conversaciones, memoria y asistencia multimedia con proveedores propios |
| Multimedia | Descargas, búsqueda, conversión, edición de imágenes, audio y video |
| Stickers | Stickers comunes, sonoros y herramientas de conversión |
| Comunidades | Configuración de grupos, controles de moderación y protección |
| Entretenimiento | Juegos, universo virtual y economía simulada |
| OWNER | Administración por el número configurado en chats que Raven recibe |

Cada instalación utiliza **su propia cuenta de WhatsApp**, archivos locales y administrador. No requiere credenciales ni conexión al equipo del creador.

## Instalación

**Requisito:** Node.js 24+ con npm. [Instalar Node.js](https://nodejs.org/en/download) · [Requisitos por plataforma](docs/PLATAFORMAS.md)

| Windows | Android (Termux) | Linux / VPS |
|---|---|---|
| [Descargar ZIP](https://github.com/ravenstella/Raven-Stella/archive/refs/heads/main.zip) | [Guía experimental](docs/PLATAFORMAS.md#termux) | [Guía de Linux](docs/PLATAFORMAS.md#linux--vps-experimental) |

### Windows

Extrae el ZIP, abre CMD o PowerShell dentro de la carpeta del proyecto y ejecuta:

```cmd
npm run panel
```

Selecciona **2** para instalar, **3** para configurar tu OWNER y **4** para iniciar. El panel no necesita las dependencias instaladas. Si prefieres usar Git:

```cmd
git clone https://github.com/ravenstella/Raven-Stella.git
cd Raven-Stella
npm run panel
```

El instalador `INSTALAR.cmd` también está disponible. Si Windows lo bloquea, conserva las protecciones activas y usa el panel desde la terminal. Si PowerShell impide ejecutar npm.ps1, usa CMD o `npm.cmd run panel`.

### Android / Termux — experimental

```bash
pkg update
pkg install git nodejs-lts python ffmpeg
node -v
git clone https://github.com/ravenstella/Raven-Stella.git
cd Raven-Stella
npm run panel
```

Node.js debe ser 24 o superior. Usa la carpeta privada de Termux, no el almacenamiento compartido. Sharp, SQLite y otras dependencias nativas pueden fallar en Android. [Limitaciones y requisitos](docs/PLATAFORMAS.md#termux).

### Linux / VPS

Instala Node.js 24+, npm y Git. Para multimedia, instala Python y FFmpeg según tu distribución. Después:

```bash
git clone https://github.com/ravenstella/Raven-Stella.git
cd Raven-Stella
npm run panel
```

No ejecutes Raven como root. También puedes usar `bash install.sh`.

### Comandos locales

| Comando | Acción |
|---|---|
| `npm run panel` | Centro de administración |
| `npm ci` | Instalar o reparar dependencias |
| `npm run owner` | Configurar o cambiar OWNER |
| `npm start` | Iniciar y vincular WhatsApp |
| `npm run doctor` | Diagnóstico |
| `npm run update` | Actualizar una copia de Git sin forzar cambios |

El actualizador requiere detener Raven, una rama main sin cambios locales y el origen oficial. Si usas ZIP, descarga la nueva versión en otra carpeta. Mantén una copia privada de `.env`, `session/` y `data/`. [Guía de actualización](docs/INICIO.md#actualizar).

En una instalación local nueva, Raven te pedirá el número OWNER y guardará una configuración privada propia, incluso si otro proyecto tiene un OWNER en las variables del sistema. Después elige **1 — QR** o **2 — código de vinculación** (experimental). El código se solicita para el número de tu propia cuenta de WhatsApp, que puede ser diferente del OWNER. Abre **WhatsApp → Dispositivos vinculados → Vincular dispositivo**; escanea el QR o elige vincular con número de teléfono e introduce el código de la terminal. No compartas códigos ni QR. Las sesiones registradas no vuelven a preguntar. Ambos métodos de vinculación fueron probados por el creador en Windows con la Beta 3; el panel y la identificación de OWNER requieren validación en Windows con WhatsApp real. Termux sigue siendo experimental. [Guía paso a paso](docs/INICIO.md#vincular-whatsapp).

[Guía para principiantes y requisitos](docs/INICIO.md) · [Herramientas por plataforma](docs/PLATAFORMAS.md) · [Configurar IA](docs/CONFIGURACION.md)

### Usar Raven

Envía `.menu` al bot por WhatsApp.

| Comando | Acción |
|---|---|
| `.menu` | Menú principal |
| `.menueditor` | Editor multimedia |
| `.ia tu pregunta` | Conversar con IA (proveedor configurado) |
| `.ping` | Comprobar respuesta |
| `.menuproyecto` | Acceso a GitHub, instalación y soporte |
| `.instalar` | Instrucciones por plataforma |
| `.version` | Versión instalada |
| `.owner` | Abrir administración desde el número OWNER |
| `.ownertodo` | Consultar todos los controles administrativos |
| `.owner off` | Cerrar el acceso administrativo |

Si el OWNER es distinto del bot, envía `.owner` desde ese número al bot por privado o en un grupo compartido. Si ambos son la misma cuenta, puedes escribir en el chat contigo mismo, en un grupo o en un chat con otro contacto desde la cuenta vinculada. Raven verifica quién envió el mensaje, no el destinatario. Solo puede recibir mensajes de chats a los que la cuenta vinculada tiene acceso. El panel se activa para todo el número OWNER. Los menús y respuestas de controles habituales se muestran en el mismo chat; los datos sensibles, archivos y resultados técnicos se envían únicamente al destinatario privado verificado. La moderación de grupos conserva sus permisos habituales. Para cambiar OWNER, detén Raven (Ctrl+C), ejecuta `npm run owner` e introduce el nuevo número. Después inicia con `npm start`. No necesitas borrar `session/`: la vinculación y el OWNER se guardan por separado.

En OWNER no hay contraseña ni aprobación en la computadora. Las operaciones de restaurar, borrar y reparar datos requieren confirmación explícita mediante el comando correspondiente. La instalación de dependencias y la restauración de la base de economía se realizan localmente. Tras un reinicio o una desconexión, vuelve a usar `.owner`.

[Catálogo de comandos](docs/COMANDOS.md) · [Compatibilidad y herramientas opcionales](docs/PLATAFORMAS.md)

## Estado de compatibilidad

- **Windows:** arranque, menú, ping, OWNER y reinicio confirmados por el creador en la Beta. Las modificaciones de dependencias y funciones adicionales aún requieren pruebas.
- **Linux/VPS:** adaptación inicial del lanzador Python, sin prueba completa de conexión y multimedia.
- **Termux:** no validado. Las dependencias nativas y herramientas de navegador pueden requerir una adaptación adicional.

No se garantiza que todas las funciones estén disponibles sin instalar sus herramientas específicas.

## Privacidad y uso responsable

No compartas `.env`, QR, sesiones, conversaciones, respaldos ni datos de otras personas. Utiliza solo contenido que tengas derecho a descargar o procesar; no uses el bot para spam, acoso, recolección no autorizada de datos ni para eludir las restricciones de servicios.

El bot mantiene datos locales de las funciones activas. Si utilizas proveedores externos, algunas solicitudes y datos necesarios para las funciones pueden ser enviados a esos proveedores. Consulta sus condiciones y configura el acceso responsablemente.

[Preguntas frecuentes](docs/PREGUNTAS-FRECUENTES.md) · [Seguridad](SECURITY.md) · [Cambios](CHANGELOG.md) · [Contribuir](CONTRIBUTING.md) · [Plan de desarrollo](ROADMAP.md)

## Licencia

El código propio de Raven Stella está bajo la [licencia MIT](LICENSE). Los componentes de terceros conservan sus respectivas licencias y avisos; consulta [avisos de terceros](THIRD_PARTY_NOTICES.md). Consulta las [pruebas realizadas y limitaciones](docs/VALIDACION_BETA.md).
