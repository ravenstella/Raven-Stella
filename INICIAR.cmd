@echo off
setlocal EnableExtensions DisableDelayedExpansion
pushd "%~dp0" || exit /b 1
if not exist package.json goto :missing
where node >nul 2>&1 || goto :missing
where npm.cmd >nul 2>&1 || goto :missing
node -e "process.exit(Number(process.versions.node.split('.')[0]) >= 24 ? 0 : 1)"
if errorlevel 1 goto :missing
if not exist "node_modules\@whiskeysockets\baileys\package.json" goto :missing
if exist ".venv\Scripts\activate.bat" call ".venv\Scripts\activate.bat"
call npm.cmd start
set "resultado=%errorlevel%"
echo.
echo Raven se detuvo. Codigo: %resultado%
pause
popd
exit /b %resultado%

:missing
echo Primero instala Node.js 24+ y las dependencias desde INSTALAR.cmd.
pause
popd
exit /b 1
