<div align="center">

# RAVEN STELLA MD

Bot independiente de WhatsApp con inteligencia artificial, herramientas multimedia, administración de comunidades y un sistema de entretenimiento.

**Versión:** 1.0.0-beta.1 · Beta pública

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

### Requisitos

- Node.js 24 o superior y npm.
- Git, si se instalará por clonación.
- Python, yt-dlp, gallery-dl, FFmpeg y FFprobe para descargas y multimedia.
- LM Studio con un modelo cargado o una API propia si se desea utilizar IA.
- Una cuenta de prueba de WhatsApp. La integración no es oficial; no se garantiza su continuidad ni que la cuenta no tenga restricciones.

### 1. Descargar e instalar

Abre PowerShell (Windows) o una terminal y ejecuta:

```bash
git clone https://github.com/ravenstella/Raven-Stella.git
cd Raven-Stella
npm ci
```

¿No tienes Git? Pulsa **Code → Download ZIP** en GitHub, extrae la carpeta y abre una terminal donde se encuentre `package.json`. Ejecuta `npm ci`.

### 2. Configurar e iniciar

```bash
npm start
```

En el primer inicio, Raven te pedirá el número del administrador con código internacional si no existe una configuración válida. No solicita contraseñas ni códigos externos. Escanea el QR que aparezca en tu propia terminal desde WhatsApp > Dispositivos vinculados. Mantén el QR privado.

Para comprobar las herramientas instaladas, ejecuta `npm run doctor` antes de iniciar. Si quieres configurar IA o un grupo oficial, completa tu archivo local `.env`. Los detalles están en la [guía de configuración](docs/CONFIGURACION.md).

### 3. Usar Raven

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
