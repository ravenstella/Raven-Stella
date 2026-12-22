@echo off
setlocal EnableExtensions DisableDelayedExpansion
pushd "%~dp0" || exit /b 1
if not exist package.json goto :wrong_folder

:menu
cls
echo =========================================
echo          RAVEN STELLA MD - WINDOWS
echo =========================================
echo [1] Requisitos del sistema
echo [2] Instalar dependencias de Raven
echo [3] Instalar herramientas multimedia
echo [4] Instalar Chromium opcional
echo [5] Configurar OWNER y diagnosticar
echo [6] Iniciar Raven
echo [7] Como actualizar
echo [8] Configurar IA
echo [0] Salir
echo.
choice /c 123456780 /n /m "Elige una opcion: "
if errorlevel 9 goto :exit
if errorlevel 8 goto :ia
if errorlevel 7 goto :update
if errorlevel 6 goto :start
if errorlevel 5 goto :setup
if errorlevel 4 goto :browser
if errorlevel 3 goto :media
if errorlevel 2 goto :install
if errorlevel 1 goto :requirements
goto :exit

:requirements
echo.
echo Ejecuta estos comandos en CMD si te faltan las herramientas:
echo winget install --id OpenJS.NodeJS.LTS -e
echo winget install --id Git.Git -e
echo winget install --id Python.Python.3.12 -e
echo winget install --id Gyan.FFmpeg -e
echo.
echo Git es opcional si descargaste el ZIP. Python y FFmpeg son para multimedia.
echo Si no tienes WinGet, consulta docs\PLATAFORMAS.md.
echo CIERRA y vuelve a abrir esta ventana despues de instalar los requisitos.
where winget >nul 2>&1
if errorlevel 1 goto :back
echo.
choice /c SN /n /m "Intentar instalar requisitos faltantes con WinGet? [S/N] "
if errorlevel 2 goto :back
call :node_version
if errorlevel 1 call :winget_package OpenJS.NodeJS.LTS
where git >nul 2>&1
if errorlevel 1 call :winget_package Git.Git
py --version >nul 2>&1
if errorlevel 1 call :winget_package Python.Python.3.12
ffmpeg -version >nul 2>&1
if errorlevel 1 call :winget_package Gyan.FFmpeg
ffprobe -version >nul 2>&1
if errorlevel 1 echo Si FFprobe sigue faltando, revisa la instalacion de FFmpeg.
echo.
echo Reabre esta ventana y selecciona la opcion 2.
goto :back

:winget_package
winget install --id "%~1" --exact
if errorlevel 1 echo No se pudo completar %~1. Revisa el mensaje de WinGet.
exit /b 0

:install
call :node_version
if errorlevel 1 goto :missing_node
echo Deten cualquier Raven de esta carpeta antes de instalar dependencias.
choice /c SN /n /m "El bot esta detenido? [S/N] "
if errorlevel 2 goto :back
call npm.cmd ci
if errorlevel 1 goto :failed
echo Dependencias de Raven instaladas. Configura OWNER en la opcion 5.
goto :back

:media
py --version >nul 2>&1
if errorlevel 1 (
  echo Falta Python con el lanzador py. Usa la opcion 1 y reabre la ventana.
  goto :back
)
if not exist ".venv\Scripts\python.exe" py -m venv .venv
if errorlevel 1 goto :failed
if not exist ".venv\Scripts\python.exe" goto :failed
".venv\Scripts\python.exe" -c "import sys;sys.exit(0 if sys.version_info >= (3,11) else 1)"
if errorlevel 1 (
  echo Multimedia necesita Python 3.11 o superior en .venv. Consulta docs\PLATAFORMAS.md.
  goto :back
)
".venv\Scripts\python.exe" -m pip install -r requirements-media.txt
if errorlevel 1 goto :failed
echo Herramientas Python instaladas en .venv. FFmpeg y FFprobe van aparte.
goto :back

:browser
call :node_version
if errorlevel 1 goto :missing_node
if not exist "node_modules\playwright\package.json" (
  echo Primero instala las dependencias con la opcion 2.
  goto :back
)
echo Se descargara Chromium para las funciones de navegador.
choice /c SN /n /m "Continuar? [S/N] "
if errorlevel 2 goto :back
call npm.cmd exec -- playwright install chromium
if errorlevel 1 goto :failed
goto :back

:setup
call :node_version
if errorlevel 1 goto :missing_node
call npm.cmd run setup
if errorlevel 1 goto :failed
if exist ".venv\Scripts\activate.bat" call ".venv\Scripts\activate.bat"
call npm.cmd run doctor
if errorlevel 1 goto :failed
goto :back

:start
call "%~dp0INICIAR.cmd"
goto :back

:ia
call :node_version
if errorlevel 1 goto :missing_node
call npm.cmd run ia
if errorlevel 1 goto :failed
goto :back

:update
echo.
echo Deten Raven con Ctrl+C. Si clonaste el repositorio, usa:
echo git status
echo git pull --ff-only
echo npm ci
echo.
echo Si descargaste un ZIP, descarga la nueva version en otra carpeta.
echo No borres ni publiques .env, session o data. Conserva una copia privada.
echo No se realizan actualizaciones automaticamente.
goto :back

:node_version
where node >nul 2>&1 || exit /b 1
where npm.cmd >nul 2>&1 || exit /b 1
node -e "process.exit(Number(process.versions.node.split('.')[0]) >= 24 ? 0 : 1)"
exit /b %errorlevel%

:missing_node
echo Falta Node.js 24 o superior con npm. Usa la opcion 1 y reabre esta ventana.
goto :back

:failed
echo.
echo No se completo la operacion. Revisa el error anterior y docs\PLATAFORMAS.md.
goto :back

:back
echo.
pause
goto :menu

:wrong_folder
echo No se encontro package.json. Extrae por completo el ZIP y abre INSTALAR.cmd.
pause
popd
exit /b 1

:exit
popd
exit /b 0
