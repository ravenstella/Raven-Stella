
🐦‍⬛ RAVEN STELLA MD
Tu propio bot de WhatsApp. Tu comunidad. Tus reglas.
� � �
🌐 Portal oficial · 📦 Instalación · 📖 Comandos · 💬 Soporte

🌙 Bienvenidos a Raven
Hola, soy Tomy. He creado Raven Stella para quienes quieran tener su propio bot de WhatsApp, compartirlo con sus amigos y disfrutar de nuevas funciones en sus grupos.
Los invito a instalarlo, probar sus comandos y explorar todo lo que tiene. El proyecto todavía está en desarrollo y poco a poco seguiré agregando mejoras. Si encuentran algún error o tienen alguna idea, pueden compartirla en GitHub. 💜
Estado: 1.0.0-beta.8 · Beta en desarrollo · Rama main.
✨ ¿Qué puedes hacer con Raven?
Área
Funciones
🧠 Inteligencia artificial
Conversaciones, memoria y asistencia multimedia con proveedores propios
🎬 Multimedia
Descargas, búsqueda, conversión y edición de imágenes, audio y video
🧩 Stickers
Stickers comunes, sonoros y herramientas de conversión
🛡️ Comunidades
Configuración, moderación y protección de grupos
🎮 Entretenimiento
Juegos, universo virtual y economía simulada
👑 OWNER
Administración mediante el número configurado en los chats que Raven recibe
Cada instalación utiliza su propia cuenta de WhatsApp, archivos locales y administrador. No necesitas credenciales ni conexión al equipo del creador.

📦 Instalación
Requisito: Node.js 24+ con npm. Consulta los requisitos por plataforma.
� � �
🖥️ Windows
📱 Android / Termux
🐧 Linux / VPS
Descargar ZIP
Descargar Termux
Guía de Linux
🖥️ Windows
Extrae el ZIP, abre CMD o PowerShell dentro de la carpeta del proyecto y ejecuta:
npm run panel
Selecciona 2 para instalar, 3 para configurar tu OWNER y 4 para iniciar. El panel no necesita las dependencias instaladas. Si prefieres Git:
git clone https://github.com/ravenstella/Raven-Stella.git
cd Raven-Stella
npm run panel
También está disponible INSTALAR.cmd. Si Windows lo bloquea, conserva las protecciones activas y usa el panel desde la terminal. Si PowerShell impide ejecutar npm.ps1, usa CMD o npm.cmd run panel.
📱 Android / Termux
Descarga Termux desde su página oficial e instala el APK adecuado.
Abre Termux y prepara Git:
pkg update && pkg upgrade -y
pkg install git -y
Descarga Raven:
cd ~
git clone https://github.com/ravenstella/Raven-Stella.git
cd Raven-Stella
bash install.sh
Selecciona 2 y confirma la instalación. Se preparan Node.js, Python, FFmpeg, Sharp WASM y yt-dlp.
Selecciona 5 para configurar OWNER y 6 para iniciar.
Vincula tu cuenta de WhatsApp por código o QR y envía .menu.
Para detener Raven usa Ctrl+C. Para volver a iniciar, entra en ~/Raven-Stella y ejecuta npm start.
Usa HOME, no /sdcard. La conexión, OWNER, descarga, sticker, desenfoque y bass se probaron en Android con dependencias instaladas manualmente. El instalador automatizado aún requiere una prueba limpia. Playwright sigue sin validar.
🐧 Linux / VPS
Instala Node.js 24+, npm y Git. Para multimedia, instala Python y FFmpeg según tu distribución.
git clone https://github.com/ravenstella/Raven-Stella.git
cd Raven-Stella
npm run panel
No ejecutes Raven como root. También puedes usar bash install.sh.
🔗 Vincular WhatsApp
En una instalación local nueva, Raven te pedirá el número OWNER y guardará una configuración privada propia, incluso si otro proyecto tiene un OWNER en las variables del sistema.
Elige 1 — QR o 2 — código de vinculación (experimental). El código se solicita para el número de tu propia cuenta de WhatsApp, que puede ser diferente del OWNER.
Abre WhatsApp → Dispositivos vinculados → Vincular dispositivo. Escanea el QR o elige vincular con número de teléfono e introduce el código de la terminal. No compartas códigos ni QR. Las sesiones registradas no vuelven a preguntar.
Ambos métodos fueron probados por el creador en Windows con la Beta 3; el panel y la identificación de OWNER requieren validación en Windows con WhatsApp real. Termux tiene validación parcial en un dispositivo Android.
Guía paso a paso · Configurar IA
🎮 Primeros comandos
Una vez conectado, envía .menu por WhatsApp.
Comando
Acción
.menu
Menú principal
.menueditor
Editor multimedia
.ia tu pregunta
Conversar con IA (proveedor configurado)
.ping
Comprobar respuesta
.menuproyecto
GitHub, instalación y soporte
.instalar
Instrucciones por plataforma
.version
Versión instalada
.owner
Abrir administración desde el número OWNER
.ownertodo
Consultar todos los controles administrativos
.owner off
Cerrar el acceso administrativo
📖 Catálogo completo de comandos
👑 Administración OWNER
Si el OWNER es distinto del bot, envía .owner desde ese número al bot por privado o en un grupo compartido. Si ambos son la misma cuenta, puedes escribir en el chat contigo mismo, en un grupo o en un chat con otro contacto desde la cuenta vinculada.
Raven verifica quién envió el mensaje, no el destinatario. Solo puede recibir mensajes de chats a los que la cuenta vinculada tiene acceso. El panel se activa para todo el número OWNER. Los menús y respuestas de controles habituales se muestran en el mismo chat; los datos sensibles, archivos y resultados técnicos se envían únicamente al destinatario privado verificado. La moderación de grupos conserva sus permisos habituales.
Para cambiar OWNER, detén Raven (Ctrl+C), ejecuta npm run owner e introduce el nuevo número. Después inicia con npm start. No necesitas borrar session/: la vinculación y el OWNER se guardan por separado.
En OWNER no hay contraseña ni aprobación en la computadora. Las operaciones de restaurar, borrar y reparar datos requieren confirmación explícita mediante el comando correspondiente. La instalación de dependencias y la restauración de la base de economía se realizan localmente. Tras un reinicio o una desconexión, vuelve a usar .owner.
🛠️ Administración local y actualizaciones
Comando
Acción
npm run panel
Centro de administración
npm ci
Instalar o reparar dependencias
npm run owner
Configurar o cambiar OWNER
npm start
Iniciar y vincular WhatsApp
npm run doctor
Diagnóstico
npm run update
Actualizar una copia de Git sin forzar cambios
El actualizador requiere detener Raven, una rama main sin cambios locales y el origen oficial. Si usas ZIP, descarga la nueva versión en otra carpeta. Mantén una copia privada de .env, session/ y data/.
Guía de actualización
🧪 Estado de compatibilidad
Plataforma
Estado actual
Windows
Arranque, menú, ping, OWNER y reinicio confirmados por el creador en la Beta. Modificaciones de dependencias y funciones adicionales pendientes de pruebas.
Android / Termux
37/37 pruebas automatizadas aprobadas tras instalar Sharp WASM. Conexión real, menú, OWNER, descarga, sticker, desenfoque y bass confirmados. Instalador actualizado pendiente de prueba limpia; navegador y demás funciones pendientes.
Linux / VPS
Adaptación inicial del lanzador Python, sin prueba completa de conexión y multimedia.
No se garantiza que todas las funciones estén disponibles sin instalar sus herramientas específicas.
Consultar pruebas y limitaciones
🔒 Privacidad y uso responsable
No compartas .env, QR, sesiones, conversaciones, respaldos ni datos de otras personas. Utiliza solo contenido que tengas derecho a descargar o procesar; no uses el bot para spam, acoso, recolección no autorizada de datos ni para eludir las restricciones de servicios.
El bot mantiene datos locales de las funciones activas. Si utilizas proveedores externos, algunas solicitudes y datos necesarios para las funciones pueden ser enviados a esos proveedores. Consulta sus condiciones y configura el acceso responsablemente.
📚 Documentación
Documento
Enlace
Guía para principiantes
Inicio
Requisitos y herramientas
Plataformas
Inteligencia artificial
Configuración
Comandos
Catálogo
Preguntas frecuentes
FAQ
Seguridad
SECURITY
Cambios
CHANGELOG
Contribuciones
CONTRIBUTING
Plan de desarrollo
ROADMAP
📄 Licencia
El código propio de Raven Stella está bajo la licencia MIT. Los componentes de terceros conservan sus respectivas licencias y avisos; consulta avisos de terceros.

💜 Gracias por visitar el proyecto
Si te gusta Raven, puedes apoyarme dejando una ⭐ en el repositorio o compartiéndolo con tus amigos. Cualquier sugerencia es bienvenida.
Desarrollado por Tomy · RAVEN STELLA MD
Portal oficial · Reportar un error