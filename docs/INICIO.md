# Primeros pasos, desde cero

## ¿Qué necesito?

Raven se ejecuta en tu equipo, no en el del creador. Necesitas internet, una cuenta de prueba WhatsApp que puedas vincular y **Node.js 24+ con npm**. No necesitas una cuenta de GitHub para descargar un repositorio público.

- **Windows:** extrae el [ZIP del proyecto](https://github.com/ravenstella/Raven-Stella/archive/refs/heads/main.zip) y abre `INSTALAR.cmd`. Usa las opciones 1, 2, 5 y 6 en ese orden. Opciones 3 y 4 habilitan herramientas multimedia/navegador.
- **Linux/VPS:** [instala los requisitos](PLATAFORMAS.md#linux--vps-experimental), clona el repositorio y ejecuta `bash install.sh`.
- **Termux:** [lee las limitaciones](PLATAFORMAS.md#termux). Es experimental.

## Vincular WhatsApp

1. Configura el número que administrará tu copia. Introduce código internacional y número completo (no es una contraseña). Puedes usar un número de administrador distinto al del bot.
2. Inicia Raven desde el menú. Aparecerá un QR. Abre WhatsApp en el teléfono de la cuenta que actuará como bot, entra en **Dispositivos vinculados → Vincular dispositivo** y escanea el QR de tu terminal privada.
3. Cuando la terminal indique que está conectado, envía `.ping` y `.menu` al bot desde un chat. Desde el número configurado como administrador, en privado, envía `.owner`.

Mantén Raven ejecutándose para que responda. Si cierras la terminal o apagas el equipo, se detiene. Para volver a iniciarlo, abre `INICIAR.cmd` o ejecuta `bash iniciar.sh`. No necesitas repetir la vinculación mientras la sesión siga siendo válida.

La vinculación usa una integración no oficial de WhatsApp: no se garantiza la continuidad del servicio ni que tu cuenta no tenga restricciones. No compartas QR ni sesiones. No hay vinculación por código numérico aún.

## ¿No funciona?

- Revisa [los requisitos y comandos de instalación](PLATAFORMAS.md).
- Ejecuta el diagnóstico del menú; las herramientas opcionales pueden faltar.
- [Configura IA](CONFIGURACION.md) con tu propio proveedor para usar funciones inteligentes.
- [Consulta los comandos](COMANDOS.md) o [reporta un error sin datos privados](https://github.com/ravenstella/Raven-Stella/issues).

[Portal oficial](https://ravenstella.pages.dev/) · [Preguntas frecuentes](PREGUNTAS-FRECUENTES.md)
