# Preguntas frecuentes

**¿Puedo instalar Raven?**  
Sí. Sigue la [guía de instalación](../README.md#instalación). Esta es una Beta.

**¿Cómo vuelvo a iniciar Raven?**  
Abre `INICIAR.cmd` en Windows o ejecuta `bash iniciar.sh` en Linux desde la carpeta de Raven. Conserva la sesión local y no repitas la vinculación si sigue siendo válida.

**¿Necesito el número del creador?**  
No. Cada propietario usa su propia cuenta de WhatsApp, su número de administrador y sus propios archivos locales.

**¿Cómo accedo a OWNER?**  
Envía `.owner` desde el número configurado, en privado o en un grupo que comparte con Raven. Si es la cuenta vinculada, también puede escribir a otro contacto. Raven muestra el menú y los controles habituales en el mismo chat y envía los resultados sensibles en privado. No necesitas contraseña ni aprobación en la terminal. Las acciones destructivas requieren confirmación en el chat.

**¿Dónde están los comandos?**  
Usa `.menu`, `.menueditor` o el [catálogo](COMANDOS.md).

**¿Por qué no funciona una herramienta?**  
Usa la opción 5 de `INSTALAR.cmd` o ejecuta `bash install.sh --diagnostico` en Linux. También puedes ejecutar `npm run doctor` con el entorno Python activado. Algunas funciones necesitan [dependencias opcionales](PLATAFORMAS.md), configuración o proveedores de IA propios.

**¿Funciona en Android o Termux?**  
Todavía no se ha validado. Linux/VPS es experimental. Windows cuenta con pruebas de arranque y OWNER.

**¿Cómo reporto un problema?**  
Usa [Issues](https://github.com/ravenstella/Raven-Stella/issues). No adjuntes credenciales, QR, sesiones, números ni conversaciones privadas.
