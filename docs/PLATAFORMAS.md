# Plataformas y funciones opcionales

## Windows

Instala Node.js 24+, Python (con lanzador `py`), FFmpeg/FFprobe en PATH y Git. En PowerShell, desde el repositorio:

```powershell
npm ci
py -m pip install yt-dlp gallery-dl
npm run setup
npm run doctor
npm start
```

Para las funciones basadas en navegador, puede ser necesario instalar Chromium mediante `npx playwright install chromium`. Esto descarga componentes adicionales. El motor actual ya utiliza Sharp para stickers.

## Linux o VPS (experimental)

Instala Node.js 24+, Git, Python 3, FFmpeg y FFprobe desde las fuentes que correspondan a tu distribución. Usa un entorno virtual para gestionar componentes Python:

```bash
python3 -m venv .venv
source .venv/bin/activate
python3 -m pip install yt-dlp gallery-dl
npm ci
npm run setup
npm run doctor
npm start
```

No se ha validado la conexión completa en Linux. El reinicio automático de LM Studio y algunas consultas de paquetes o hardware dependen de Windows. Un VPS necesita conectividad y recursos suficientes. Mantén los archivos de sesión y configuración privados; no ejecutes el bot como root.

## Termux

El soporte completo está pendiente. Las dependencias nativas, la arquitectura Android, Node SQLite y Playwright requieren pruebas específicas. No se recomienda instalar esta Beta en Termux como si ya estuviera soportada.

## Capacidades avanzadas

La IA requiere un servidor local/modelo disponible o claves propias. Herramientas como transcripción, eliminación de fondo y separación de voces pueden exigir faster-whisper, rembg, onnxruntime, demucs u otros componentes, modelos y espacio adicional. No se instalan automáticamente. Consulta `.editoradmin diagnostico` y `.menueditor` tras vincular la instancia.

`npm run doctor` comprueba presencia básica de herramientas sin conectar WhatsApp ni instalar nada. No verifica la compatibilidad completa de cada herramienta.
