# Primeros pasos, desde cero

## ¿Qué necesito?

Recomendado: abre `INSTALAR_AUTOMATICO.cmd` en Windows o ejecuta `bash instalar-automatico.sh` en Termux/Linux. El asistente te guía con una pregunta a la vez: herramientas → OWNER → IA → herramientas avanzadas opcionales → inicio. [Consulta las opciones numeradas](PLATAFORMAS.md#inicio-rápido-automático). Si ya tienes Node, puedes usar `npm run instalar:auto`.

Raven se ejecuta en tu equipo, no en el del creador. Necesitas internet, una cuenta de prueba WhatsApp que puedas vincular y **Node.js 24+ con npm**. No necesitas una cuenta de GitHub para descargar un repositorio público.

- **Windows:** extrae el [ZIP Beta 9](https://github.com/ravenstella/Raven-Stella/archive/refs/heads/beta9-ia-instalacion.zip) y ejecuta `npm run panel` en una terminal dentro de la carpeta. Elige 2 (instala las herramientas compatibles), 3, 7 (IA opcional) y 4. Opción 9 para herramientas pesadas. Para multimedia y navegador, consulta PLATAFORMAS.md.
- **Linux/VPS:** [instala los requisitos](PLATAFORMAS.md#linux--vps-experimental), clona la rama Beta 9 y ejecuta `bash install.sh`; opciones 2, 5, 8 y 6.
- **Termux:** [lee las limitaciones](PLATAFORMAS.md#termux). En el instalador usa 2, 5, 8 (IA opcional) y 6. Es experimental.

## Vincular WhatsApp

1. Configura el número propio que administrará tu copia. En una carpeta nueva sin .env, Raven solicita este paso incluso si otro bot dejó un OWNER en las variables del sistema. Introduce código internacional y número completo (no es una contraseña). Puedes usar un número de administrador distinto al del bot. Se mostrará su terminación de cuatro dígitos como comprobación local.
2. Inicia Raven desde el menú. Si no hay sesión registrada, puedes elegir:
   - **1 — QR:** en el teléfono abre WhatsApp → Dispositivos vinculados → Vincular dispositivo y escanea el QR de tu terminal privada.
   - **2 — Código (experimental):** introduce el número de tu propia cuenta de WhatsApp con código de país y confirma que deseas vincularla. Espera el código de 8 caracteres en la terminal. En WhatsApp → Dispositivos vinculados → Vincular dispositivo, elige vincular con número de teléfono e introduce el código. No uses el número de otra persona. No envíes el código a nadie. Si falla o caduca, detén Raven con Ctrl+C y vuelve a iniciarlo cuando sea apropiado, o elige QR.
   - **0 — Salir:** cancela sin solicitar la vinculación.
   En una terminal no interactiva, Raven conserva el modo QR. Si ya hay una sesión registrada, no pide elegir de nuevo.
3. Cuando la terminal indique que está conectado, envía `.ping` y `.menu` al bot desde un chat. Desde el número configurado como administrador, en un chat que Raven recibe, envía `.owner`.

Mantén Raven ejecutándose para que responda. Si cierras la terminal o apagas el equipo, se detiene. Para volver a iniciarlo, abre `INICIAR.cmd` o ejecuta `bash iniciar.sh`. No necesitas repetir la vinculación mientras la sesión siga siendo válida.

La vinculación usa una integración no oficial de WhatsApp: no se garantiza la continuidad del servicio ni que tu cuenta no tenga restricciones. No compartas QR, códigos ni sesiones. Ambos métodos se probaron en Windows con la Beta 3 según el creador. El OWNER se configura localmente; la compatibilidad de Android sigue siendo experimental.

## ¿No funciona?

- Revisa [los requisitos y comandos de instalación](PLATAFORMAS.md).
- Ejecuta el diagnóstico del menú; las herramientas opcionales pueden faltar.
- [Configura IA](IA.md) con tu propio proveedor para usar funciones inteligentes.
- [Consulta los comandos](COMANDOS.md) o [reporta un error sin datos privados](https://github.com/ravenstella/Raven-Stella/issues).

[Portal oficial](https://ravenstella.pages.dev/) · [Preguntas frecuentes](PREGUNTAS-FRECUENTES.md)

## Cambiar el número OWNER

Detén Raven con Ctrl+C y ejecuta:

```bash
npm run owner
npm start
```

El primer comando pregunta el nuevo número OWNER. No elimina la sesión ni exige vincular nuevamente si ya estaba registrada. Si OWNER y cuenta del bot coinciden, utiliza el chat de WhatsApp contigo mismo; si son distintos, escribe al bot desde la cuenta OWNER.

## Actualizar

Detén Raven con Ctrl+C. Si clonaste el repositorio oficial, ejecuta `npm run update`. El actualizador solo admite main sin modificaciones locales y avance directo de Git; no fuerza ni reinicia el bot automáticamente. Si falla npm ci, corrige el error antes de arrancar. Si usaste ZIP, descarga una nueva copia en otra carpeta y conserva tus datos privados.

Desde WhatsApp usa `.menuproyecto`, `.instalar` o `.soporte` para localizar las guías.
