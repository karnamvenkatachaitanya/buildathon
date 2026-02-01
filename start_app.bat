@echo off
echo ==========================================
echo   Starting Agent Seva / RevenueResQ App
echo ==========================================

echo Starting Ollama (LLM)...
start "Ollama Service" cmd /k "ollama serve"

echo Waiting for Ollama (5s)...
timeout /t 5 /nobreak >nul

echo Starting Server...
start "Agent Seva Server" cmd /k "cd server && npm run dev"

echo Waiting for server (5s)...
timeout /t 5 /nobreak >nul

echo Starting Client...
start "Agent Seva Client" cmd /k "cd client && npm run dev"

echo ==========================================
echo   Application Started!
echo   Ollama: http://localhost:11434
echo   Server: http://localhost:5000
echo   Client: http://localhost:5173
echo ==========================================
