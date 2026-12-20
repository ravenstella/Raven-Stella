# Validación y límites de la Beta

## Comprobaciones realizadas en el entorno aislado Linux con Node.js 24

- Instalación limpia mediante npm ci completada usando el lockfile de la Beta.
- 60/60 archivos JavaScript/MJS superaron node --check.
- 15/15 pruebas automatizadas superadas: configuración inicial (incluida no sobrescritura), identidad y permisos OWNER, reinicio solicitado, importaciones del motor y códec, Sharp y SQLite en memoria.
- Primera consulta de npm audit: cuatro avisos (dos moderados y dos altos).
- Resolución sin actualización mayor forzada: Sharp 0.35.6, semver 7.8.6, ws 8.23.4 y music-metadata 11.16.1. Baileys se mantuvo en 7.0.0.
- Consulta posterior de npm audit --omit=dev: cero vulnerabilidades notificadas en las dependencias de producción instaladas. Esto no garantiza ausencia de vulnerabilidades futuras, en código propio ni en componentes externos o Python.
- Escaneo preliminar de patrones de credenciales, enlaces privados, nombres de usuario conocidos y rutas; no se encontraron coincidencias personales fuera de ejemplos sintéticos.
- Exclusiones .gitignore verificadas para configuración, sesiones, datos, registros, copias, entornos virtuales y dependencias.

## Pruebas reportadas por el creador en Windows

- Instaló la Beta y obtuvo el QR de vinculación.
- Confirmó que responde a .ping y .menu.
- Confirmó que .owner funciona en privado y es rechazado en grupos.
- Confirmó las pruebas de estadísticas y reinicio remoto.

Estas comprobaciones fueron reportadas durante las pruebas por el creador, no realizadas desde este entorno. Quedan por confirmar en la Beta las descargas, IA, editor y el rechazo de permisos de otro número.

## Pruebas y revisiones pendientes

1. Probar el ZIP exacto en una carpeta nueva de Windows. Confirmar QR/reconexión y el funcionamiento de cada función relevante con una cuenta de prueba. No usar una sesión del bot original.
2. Confirmar permisos negativos desde otro número y desde grupos, así como cierre de OWNER y reinicio supervisado. Probar después de la actualización de dependencias.
3. Revisar manualmente los límites de recursos, enlaces externos, accesos a la red local, caminos de archivos, flujos de IA, datos personales, moderación, respaldos y dependencias opcionales. Evitar spam y accesos no autorizados.
4. Revisar las licencias de componentes y herramientas opcionales antes de redistribuirlos.
5. Validar Linux/VPS de extremo a extremo y adaptar Termux por separado antes de declarar soporte.

Esta es una Beta pública, no una certificación de seguridad ni una versión estable.
