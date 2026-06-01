@echo off
cd /d "%~dp0frontend"
if not exist node_modules (
  echo Installing frontend packages...
  npm install
)
echo Starting frontend at http://localhost:5173
npm run dev
pause
