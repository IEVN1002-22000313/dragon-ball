@echo off
cd /d "%~dp0frontend"
call npm install || goto error
call npm run build || goto error
cd /d "%~dp0backend"
if not exist .venv\Scripts\python.exe py -3.11 -m venv .venv
if errorlevel 1 goto error
.venv\Scripts\python.exe -m pip install -r requirements.txt || goto error
.venv\Scripts\python.exe app.py
:error
pause
