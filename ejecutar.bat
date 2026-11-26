@echo off
 title Dragon Ball Dex - Servidor Flask
cd /d "%~dp0backend" || goto error
if not exist .venv\Scripts\python.exe goto error
if not exist ..\frontend\dist\dragon-ball\browser\index.html goto error
echo Dragon Ball Dex: http://localhost:5000
echo Para detener el servidor, presiona Ctrl+C.
.venv\Scripts\python.exe app.py
pause
exit /b
:error
echo Coloca este archivo junto a iniciar.bat y ejecuta iniciar.bat primero.
pause
exit /b 1
