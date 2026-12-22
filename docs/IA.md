# Configurar inteligencia artificial

Cada usuario configura su propia IA. No hay API key ni servidor del creador incluidos.

## 1. Abre el asistente

Detén Raven con **Ctrl+C** y, dentro de su carpeta, ejecuta:

```bash
npm run ia
```

En el paso 3 del instalador automático también puedes elegir **5** para conservar tu IA actual (básica en una instalación nueva). Confirma con **1** para guardar o **2** para conservar lo anterior; **0** sale del asistente.

También puedes usar la opción 8 de `INSTALAR.cmd` o `bash install.sh`, o la opción 7 de `npm run panel`.

## 2. Elige tu IA

### [1] Básica — sin IA generativa

- No necesita cuenta, clave ni modelo.
- Responde a saludos y algunas solicitudes concretas de menú, estado y sticker.
- Los comandos directos y las herramientas instaladas siguen disponibles.
- No responde preguntas generales ni crea planes de edición por lenguaje libre.

### [2] Gemini — IA por internet

1. Abre [Google AI Studio](https://aistudio.google.com/app/apikey).
2. Crea una API key en tu cuenta.
3. Pégala en el asistente de Raven (la entrada no se muestra).
4. Elige un modelo de la lista de tu cuenta.
5. Espera la prueba y confirma con `s` en el instalador manual o con `1` en el automático.

Funciona a través de internet, también desde Termux si el proveedor está disponible. La cuota depende de tu cuenta y modelo; no se promete uso gratuito o ilimitado. La prueba también consume cuota.

### [3] LM Studio — modelo en tu equipo

1. Instala [LM Studio](https://lmstudio.ai/) en un equipo compatible.
2. Descarga un modelo de chat que tu equipo pueda ejecutar.
3. Carga el modelo e inicia el servidor local.
4. En Raven elige 3 y acepta `http://127.0.0.1:1234` si ambos están en el mismo equipo.
5. Selecciona el ID del modelo, espera la prueba y guarda.

### [4] Ollama — modelo en tu equipo

1. Instala [Ollama](https://ollama.com/download).
2. Descarga un modelo de chat de tamaño adecuado desde su [biblioteca](https://ollama.com/library).
3. Mantén Ollama iniciado.
4. En Raven elige 4 y acepta `http://127.0.0.1:11434` si ambos están en el mismo equipo.
5. Selecciona el modelo, espera la prueba y guarda.

LM Studio/Ollama requieren memoria y almacenamiento suficientes. No se instalan automáticamente; no se garantiza que puedan ejecutarse nativamente en Termux. Desde otro equipo, usa solo un servidor propio accesible mediante una red privada de confianza; evita exponer servidores sin autenticación a internet. El servidor recibe las solicitudes de IA. En Termux recomendamos Básica o Gemini como punto de partida.

## 3. Prueba WhatsApp

```bash
npm start
```

| Mensaje | Resultado |
| --- | --- |
| `.ia hola` | Saludo o respuesta del modelo |
| `.ia muestra el menú` | Menú mediante herramientas autorizadas |
| `.iainfo` | Estado del proveedor (OWNER) |
| `.menu` | Comandos directos |

`npm run ia -- --estado` muestra ajustes sin revelar claves. Si falla la prueba, el asistente no guarda la configuración. Si el modelo deja de responder durante el uso, Raven puede responder en modo básico y avisar del fallo; no cambia automáticamente a otro proveedor.

## Privacidad y permisos

- Cada instancia guarda su configuración local en `.env`. Nunca lo publiques.
- La IA no concede OWNER, ni elimina confirmaciones, ni cambia permisos.
- Si habilitas Gemini, las solicitudes necesarias se envían a Google; revisa sus condiciones y cuotas.
- La configuración anterior sin RAVEN_AI_PROVIDER conserva su modo automático; ejecuta el asistente para elegir explícitamente.
- Para cambiar de proveedor, detén Raven, ejecuta el asistente y reinicia. No necesitas eliminar la sesión ni los datos.

Referencias técnicas: [Gemini API](https://ai.google.dev/gemini-api/docs), [LM Studio API](https://lmstudio.ai/docs/developer/openai-compat), [Ollama API](https://docs.ollama.com/api/openai-compatibility).
