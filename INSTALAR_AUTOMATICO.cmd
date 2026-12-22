@echo off
setlocal EnableExtensions DisableDelayedExpansion
pushd "%~dp0" || exit /b 1
if not exist package.json goto :wrong_folder
echo =========================================
echo RAVEN STELLA MD - INSTALACION AUTOMATICA
echo =========================================
echo Deten cualquier Raven de esta carpeta.
call :node_ok
if not errorlevel 1 goto :run
echo Falta Node.js 24+ con npm.
where winget >nul 2>&1 || goto :manual_node
echo [1] Instalar Node.js con WinGet
echo [0] Salir
choice /c 10 /n /m "Elige una opcion: "
if errorlevel 2 goto :cancel
winget install --id OpenJS.NodeJS.LTS --exact --source winget
if errorlevel 1 goto :manual_node
rem Node's default MSI location; registry PATH may still need a new terminal.
if exist "%ProgramFiles%\nodejs\node.exe" set "PATH=%ProgramFiles%\nodejs;%PATH%"
call :node_ok
if errorlevel 1 goto :manual_node
:run
call npm.cmd run instalar:auto
set "resultado=%errorlevel%"
echo.
echo Instalador automatico terminado. Codigo: %resultado%
pause
popd
exit /b %resultado%

:node_ok
where node >nul 2>&1 || exit /b 1
where npm.cmd >nul 2>&1 || exit /b 1
node -e "process.exit(Number(process.versions.node.split('.')[0]) >= 24 ? 0 : 1)"
exit /b %errorlevel%

:manual_node
echo Instala Node.js 24 LTS desde https://nodejs.org/en/download
echo Cierra y abre de nuevo la terminal y vuelve a abrir INSTALAR_AUTOMATICO.cmd.
goto :failed

:wrong_folder
echo Extrae el ZIP completo o clona el repositorio antes de abrir este archivo.
goto :failed

:failed
pause
popd
exit /b 1

:cancel
echo Cancelado. No se borro ninguna configuracion.
popd
exit /b 2
