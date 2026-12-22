# Historial de cambios

## 1.0.0-beta.9 — Candidata en pruebas

- Asistente automático de cinco pasos con opciones numeradas, corrección de OWNER, una decisión a la vez, IA y avanzadas por perfil, reintentos y resumen antes de arrancar. Documentación alineada con la terminal.

- Nuevo instalador automático guiado Windows/Termux/Linux, con preparación de Node cuando falta, instalación, OWNER, IA, herramientas avanzadas e inicio con confirmación. No reemplaza el menú manual.

- Instalación completa por plataforma, incluida multimedia, OCR, descargadores y Chromium donde es compatible.
- Herramientas avanzadas instalables juntas o por separado en entornos aislados; Termux no fuerza modelos ni navegador no validados.
- Python del proyecto utilizado por el bot y el diagnóstico; prueba local de video e imagen sin conectar WhatsApp.

- Asistente local de IA: selección de proveedor y modelo, prueba JSON y guardado privado.
- Modo básico y respuesta alternativa cuando el modelo no responde; permisos centrales intactos.
- Instaladores Windows, Termux y Linux con opción dedicada a IA.
- README organizado por plataforma y guía de IA independiente.
- Pruebas de proveedores simulados; pendiente WhatsApp real y prueba completa de dependencias.

## 1.0.0-beta.8 — En desarrollo

- OWNER y controles habituales responden en el mismo chat; archivos, datos sensibles y resultados técnicos mantienen su ruta privada.
- Entrega privada al identificador verificado de la cuenta (PN o LID), sin usar el destinatario de un mensaje saliente como identidad.
- Confirmación visible en el chat de origen para controles con respuesta privada.

## 1.0.0-beta.7 — En desarrollo

- OWNER por remitente verificado: privado, grupos compartidos y mensajes de la cuenta vinculada hacia otros contactos.
- Activación y cierre globales por número; permisos por mensaje manual, sin contraseña, con respuestas administrativas privadas.
- Se conserva la moderación de grupos y se rechazan identidades contradictorias, otros remitentes y comandos internos.

## 1.0.0-beta.6 — En desarrollo

- Panel local multiplataforma: instalación, OWNER, inicio, diagnóstico y actualización.
- Comandos de proyecto e instalación desde WhatsApp.
- Actualización Git con origen oficial, copia limpia, avance directo y comprobación de rutas privadas.
- Simplificación de documentación y eliminación de comentarios redundantes sin modificar la lógica.

## 1.0.0-beta.5 — En desarrollo

- Nuevo comando local `npm run owner` para cambiar el administrador sin borrar sesión ni otras opciones.
- Se reconoce el chat consigo mismo por el PN o el LID autenticado de la cuenta vinculada cuando también es OWNER. Los mensajes salientes hacia otros contactos no heredan ese permiso.
- Pruebas de identidad y cambio local con números sintéticos; falta validar el chat consigo mismo en WhatsApp real y repetir la prueba Windows.

## 1.0.0-beta.4 — En desarrollo

- Una carpeta nueva sin .env pregunta siempre su OWNER en el primer inicio interactivo, aunque exista un OWNER_NUMBER en Windows.
- El OWNER local tiene prioridad exclusiva cuando existe .env; una configuración inválida no hereda otro OWNER.
- Confirmación en terminal con los últimos cuatro dígitos y el origen del número; no se modifica una configuración existente.
- Se conservan ambos métodos de vinculación, comprobados por el creador en Windows con la Beta 3.
- Instrucciones de instalación manual cuando Windows bloquea los scripts CMD.

## 1.0.0-beta.3 — En desarrollo

- Primer arranque: selector QR o código de vinculación para la cuenta propia.
- Las sesiones registradas se reutilizan sin preguntar. El número del bot y el OWNER pueden ser distintos.
- Una solicitud de código por inicio manual; sin reintentos automáticos ni envío del código por chat.
- La vinculación por código es experimental; todavía no se ha verificado una conexión real de WhatsApp con esta opción.

## 1.0.0-beta.2 — En desarrollo

- Menú de instalación y acceso directo para Windows; guía de requisitos con WinGet.
- Lanzador guiado para Linux/VPS, con modo de prueba experimental para Termux.
- Instalación opcional de herramientas Python en .venv y Chromium por separado.
- Diagnóstico con importación real de módulos, prueba de imagen Sharp y comprobación de SQLite y archivo de Chromium.
- Guía paso a paso para principiantes y comandos de requisitos por plataforma.
- Sin cambios en las funciones del bot ni en las sesiones existentes. El código de vinculación se añadió en la siguiente Beta.

## 1.0.0-beta.1 — Beta pública

- Motor independiente basado en la preview evaluada por el creador.
- OWNER directo por identidad privada; no necesita contraseña ni aprobación por terminal.
- Supervisión de reinicio solicitada desde WhatsApp.
- Configuración inicial con creación de .env sin sobrescribir configuraciones existentes.
- Diagnóstico local y guía de instalación.
- Uso inicial de Python según plataforma; Linux y Termux todavía sin validar de extremo a extremo.
- Documentación y preparación para revisión pública.
- Dependencias fijadas por package-lock.json, Sharp declarado directamente y dependencias actualizadas tras revisión npm audit.

### Publicación en GitHub

- Se añadió MIT para el código propio y se preservaron los avisos de terceros.
- Se actualizaron las notas con la prueba de arranque, menú y OWNER reportada en Windows.

## 2026-12-18 — Repositorio público de documentación

- Creación del repositorio oficial y guías de inicio.
- Plantillas de errores y sugerencias, recomendaciones de seguridad y plan de desarrollo.

La numeración del portal web y la del bot evolucionan por separado.
