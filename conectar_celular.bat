@echo off
setlocal
title Dragon Ball Dex - Conexion USB
set "ADB=%LOCALAPPDATA%\Android\Sdk\platform-tools\adb.exe"
if not exist "%ADB%" goto error_adb

echo ==========================================
echo   DRAGON BALL DEX - CONEXION MOVIL
echo ==========================================
echo.
"%ADB%" devices
"%ADB%" get-state 2>nul | findstr /x "device" >nul
if errorlevel 1 goto error_device

echo Configurando puerto 5000...
"%ADB%" reverse tcp:5000 tcp:5000
if errorlevel 1 goto error_device
"%ADB%" reverse --list
if errorlevel 1 goto error_device

echo.
echo Conexion USB configurada correctamente.
echo Mantener ejecutar.bat abierto en la PC.
echo Abrir http://localhost:5000 en el telefono.
echo.
pause
exit /b 0

:error_device
echo.
echo Verifica el cable USB y la depuracion USB.
echo Desbloquea el telefono y acepta la autorizacion si aparece.
echo Conecta solamente un dispositivo Android y vuelve a intentar.
pause
exit /b 1

:error_adb
echo No se encontro ADB en: "%ADB%"
pause
exit /b 1
