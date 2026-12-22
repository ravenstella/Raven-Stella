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
echo [2] Instalacion completa compatible
echo [3] Instalar o reparar multimedia y OCR
echo [4] Instalar Chromium opcional
echo [5] Configurar OWNER y diagnosticar
echo [6] Iniciar Raven
echo [7] Como actualizar
echo [8] Configurar IA
echo [9] Herramientas avanzadas (varios GB)
echo [0] Salir
echo.
choice /c 1234567890 /n /m "Elige una opcion: "
if errorlevel 10 goto :exit
if errorlevel 9 goto :advanced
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
echo winget install --id UB-Mannheim.TesseractOCR -e
echo.
echo Git es opcional si descargaste el ZIP. Python, FFmpeg y Tesseract son para multimedia.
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
where tesseract >nul 2>&1
if errorlevel 1 call :winget_package UB-Mannheim.TesseractOCR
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
call npm.cmd run instalar
if errorlevel 1 goto :failed
goto :back

:media
call :node_version
if errorlevel 1 goto :missing_node
call npm.cmd run instalar:multimedia
if errorlevel 1 goto :failed
goto :back

:browser
call :node_version
if errorlevel 1 goto :missing_node
call npm.cmd run instalar:navegador
if errorlevel 1 goto :failed
goto :back

:advanced
call :node_version
if errorlevel 1 goto :missing_node
echo [1] Whisper - subtitulos y transcripcion
echo [2] Rembg - quitar fondo
echo [3] Demucs - separar voz e instrumental
echo [4] Todas
echo [0] Cancelar
choice /c 12340 /n /m "Seleccion: "
if errorlevel 5 goto :back
if errorlevel 4 goto :adv_all
if errorlevel 3 goto :adv_demucs
if errorlevel 2 goto :adv_rembg
call npm.cmd run instalar:avanzadas -- whisper
goto :adv_done

:adv_rembg
call npm.cmd run instalar:avanzadas -- rembg
goto :adv_done
:adv_demucs
call npm.cmd run instalar:avanzadas -- demucs
goto :adv_done
:adv_all
call npm.cmd run instalar:avanzadas -- todas
:adv_done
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
echo npm run instalar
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
