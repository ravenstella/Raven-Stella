# Configuración privada

**IA:** ejecuta `npm run ia` y sigue la [guía por proveedor](IA.md). No necesitas modificar archivos manualmente.

Utiliza la opción 5 de `INSTALAR.cmd`, `bash install.sh --configurar` o `npm run setup` para crear `.env` con tu propio número. Si ya existe, Raven no lo sobrescribe. Puedes editarlo con un editor de texto; en Windows, `notepad .env`.

| Variable | Para qué sirve |
|---|---|
| OWNER_NUMBER | Número del administrador, con código de país, solo dígitos |
| RAVEN_GROUP_URL | Invitación al grupo de esta instancia, opcional |
| RAVEN_GRUPO_JID | Identificador del grupo oficial, opcional |
| RAVEN_AI_PROVIDER | basic, gemini, lmstudio, ollama; auto para configuraciones anteriores |
| RAVEN_AI_MODEL | ID del modelo seleccionado |
| RAVEN_AI_URL | URL del servidor propio de IA local |
| LM_STUDIO_URL | URL de tu servidor IA compatible, por defecto http://127.0.0.1:1234 |
| GEMINI_API_KEY | Clave propia opcional de Gemini |
| GOOGLE_API_KEY | Alternativa opcional para la configuración de Google |
| TAVILY_API_KEY | Clave propia opcional para búsqueda cuando esté disponible |

No se necesita OWNER_KEY. Si existe `.env`, su OWNER_NUMBER es la autoridad exclusiva para esa instalación; no se hereda otro OWNER de Windows ni del entorno. Si el archivo contiene un OWNER inválido o no lo contiene, corrígelo localmente; Raven no lo sobrescribe. Si no existe `.env`, el primer inicio interactivo siempre pregunta el número OWNER y guarda uno independiente. Para despliegues **sin terminal interactiva y sin .env**, se admite OWNER_NUMBER mediante variables de entorno. Las opciones antiguas conservan prioridad del entorno, excepto cuando .env define RAVEN_AI_PROVIDER: en ese caso, la selección y credenciales de IA pertenecen a esa copia. No publiques `.env`. La plantilla `.env.example` no contiene credenciales.

`npm run setup` y `npm start` muestran los últimos cuatro dígitos del OWNER efectivo y su origen. No se requieren datos de otros usuarios. Para cambiar OWNER, detén primero Raven con Ctrl+C, ejecuta `npm run owner`, escribe el nuevo número y ejecuta `npm start`. Se modifica únicamente OWNER_NUMBER en .env; no borres la sesión. Si el OWNER es la misma cuenta vinculada, escribe `.owner` contigo mismo, en un grupo o en el chat de otro contacto. Si es otra cuenta, escribe al bot directamente o en un grupo compartido. El acceso depende del remitente verificado, no del chat; el menú y las respuestas de controles habituales aparecen en el mismo chat; los resultados sensibles se envían al OWNER en privado.

Cada instancia conserva su sesión en `session/` y su estado en `data/`. No mezcles archivos de dos instalaciones.

Para detener el bot, usa Ctrl+C. Desde el chat privado del administrador, `.reiniciar` solicita un reinicio supervisado si se arrancó con `npm start`. No ejecutes varias instancias con la misma sesión. El supervisor no reinicia automáticamente cualquier fallo: solo responde a una solicitud de reinicio explícita.

Para desvincular la instancia, utiliza Dispositivos vinculados de tu WhatsApp. Revisa la seguridad de tu cuenta y restringe quién puede acceder a la máquina que ejecuta Raven.
