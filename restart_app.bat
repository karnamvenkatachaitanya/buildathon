@echo off
echo Stopping existing Node.js servers...
taskkill /F /IM node.exe /T >nul 2>&1
taskkill /F /IM ollama.exe /T >nul 2>&1

echo.
echo Restarting Application...
call start_app.bat
