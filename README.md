<div align="center">

# RAVEN STELLA MD

Bot independiente de WhatsApp con inteligencia artificial, herramientas multimedia, administración de comunidades y un sistema de entretenimiento.

**Versión:** 1.0.0-beta.5 · Beta en desarrollo (rama main)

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
| OWNER | Administración directa desde el chat privado del número configurado |

Cada instalación utiliza **su propia cuenta de WhatsApp**, archivos locales y administrador. No requiere credenciales ni conexión al equipo del creador.

## Instalación

### Windows — fácil

1. [Descarga el ZIP de la rama main](https://github.com/ravenstella/Raven-Stella/archive/refs/heads/main.zip) y extrae **todos** los archivos.
2. Abre `INSTALAR.cmd`. Elige **1** para ver o instalar los requisitos, **2** para instalar Raven y **3** para preparar las herramientas multimedia. Para funciones de navegador, usa **4**.
3. Elige **5** para configurar tu número OWNER y revisar el diagnóstico. Elige **6** o abre `INICIAR.cmd` para vincular WhatsApp.

Puedes instalar los requisitos a mano con WinGet. Consulta los [comandos de Windows](docs/PLATAFORMAS.md#windows). Si Windows bloquea los archivos CMD descargados, **mantén su protección activa** y usa los comandos de instalación manual de abajo desde una terminal en la carpeta extraída. No necesitas ejecutar esos archivos CMD.

### Linux / VPS — experimental

Instala [Node.js 24 LTS](https://nodejs.org/en/download), Git, Python y FFmpeg. Para Ubuntu/Debian:

```bash
sudo apt update
sudo apt install git curl less python3 python3-venv ffmpeg
git clone https://github.com/ravenstella/Raven-Stella.git
cd Raven-Stella
bash install.sh
```

El menú permite instalar Raven, configurar OWNER, instalar herramientas y diagnosticar. Para iniciar posteriormente: `bash iniciar.sh`. Ejecuta el bot con un usuario normal, no root.

### Android / Termux — experimental, no validado

Consulta la [guía de Termux](docs/PLATAFORMAS.md#termux) antes de intentar instalar. Sharp, SQLite y las herramientas de navegador pueden limitar el funcionamiento.

### Instalación manual

Con Node.js 24+ y Git instalados:

```bash
git clone https://github.com/ravenstella/Raven-Stella.git
cd Raven-Stella
npm ci
npm run setup
npm run doctor
npm start
```

Si configuraste las herramientas Python en `.venv`, utiliza `INICIAR.cmd` o `bash iniciar.sh` para que Python encuentre sus paquetes. Para descargar la versión anterior publicada como Release, consulta [v1.0.0-beta.1](https://github.com/ravenstella/Raven-Stella/releases/tag/v1.0.0-beta.1). Los instaladores nuevos están en la rama main de desarrollo.

En una instalación local nueva, Raven te pedirá el número OWNER y guardará una configuración privada propia, incluso si otro proyecto tiene un OWNER en las variables del sistema. Después elige **1 — QR** o **2 — código de vinculación** (experimental). El código se solicita para el número de tu propia cuenta de WhatsApp, que puede ser diferente del OWNER. Abre **WhatsApp → Dispositivos vinculados → Vincular dispositivo**; escanea el QR o elige vincular con número de teléfono e introduce el código de la terminal. No compartas códigos ni QR. Las sesiones registradas no vuelven a preguntar. Ambos métodos de vinculación fueron probados por el creador en Windows con la Beta 3; los últimos cambios de OWNER de la Beta 5 requieren repetir la prueba en Windows. Termux sigue siendo experimental. [Guía paso a paso](docs/INICIO.md#vincular-whatsapp).

[Guía para principiantes y requisitos](docs/INICIO.md) · [Herramientas por plataforma](docs/PLATAFORMAS.md) · [Configurar IA](docs/CONFIGURACION.md)

### Usar Raven

Envía `.menu` al bot por WhatsApp.

| Comando | Acción |
|---|---|
| `.menu` | Menú principal |
| `.menueditor` | Editor multimedia |
| `.ia tu pregunta` | Conversar con IA (proveedor configurado) |
| `.ping` | Comprobar respuesta |
| `.owner` | Abrir administración desde el número OWNER en privado |
| `.ownertodo` | Consultar todos los controles administrativos |
| `.owner off` | Cerrar el acceso administrativo |

Si el OWNER es distinto del bot, envía `.owner` desde el número configurado al bot. Si ambos son la misma cuenta, envía `.owner` en el chat de WhatsApp **contigo mismo**; no en el chat de otro contacto ni en un grupo. Para cambiar OWNER, detén Raven (Ctrl+C), ejecuta `npm run owner` e introduce el nuevo número. Después inicia con `npm start`. No necesitas borrar `session/`: la vinculación y el OWNER se guardan por separado.

En OWNER no hay contraseña ni aprobación en la computadora. Las operaciones de restaurar, borrar y reparar datos requieren confirmación explícita en el chat. La instalación de dependencias y la restauración de la base de economía se realizan localmente. Tras un reinicio o una desconexión, vuelve a usar `.owner`.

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
