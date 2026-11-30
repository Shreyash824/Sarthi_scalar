@echo off
cd /d "%~dp0"
where python >nul 2>&1
if errorlevel 1 (
  echo Install Python 3.11 or newer from https://www.python.org and tick "Add python to PATH".
  pause
  exit /b 1
)
if not exist ".venv\Scripts\python.exe" python -m venv .venv
".venv\Scripts\python.exe" -m pip install -r backend\requirements.txt
if errorlevel 1 (
  echo Could not install Python packages.
  pause
  exit /b 1
)
".venv\Scripts\python.exe" backend\make_cert.py
echo.
echo Laptop:  https://localhost:8443
echo Phone:   same Wi-Fi, open the https link shown at the top of the page.
echo          Tap Advanced, then Continue, then allow Location and Microphone.
echo Mic:     say "where is my location" or "walk".
echo.
".venv\Scripts\python.exe" -m uvicorn backend.main:app --host 0.0.0.0 --port 8443 --ssl-keyfile certs\key.pem --ssl-certfile certs\cert.pem
pause
