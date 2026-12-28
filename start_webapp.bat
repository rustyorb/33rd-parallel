@echo off
rem Parallel 33 on http://localhost:3333 (port 3000 belongs to Open WebUI)
cd /d "%~dp0"
if not exist node_modules call npm install
set PORT=3333
start "Parallel 33" /min cmd /c "npx tsx server.ts"
echo Waiting for the server...
:wait
timeout /t 1 /nobreak >nul
curl -s -o nul http://localhost:3333/api/health || goto wait
start "" http://localhost:3333
