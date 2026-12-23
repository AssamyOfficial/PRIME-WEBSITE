@echo off
cd /d "%~dp0"
set NEXT_TELEMETRY_DISABLED=1
node -e "process.exit(Number(process.versions.node.split('.')[0]) >= 22 ? 0 : 1)"
if errorlevel 1 (
  echo Install Node.js 24 LTS from https://nodejs.org/ and restart this file.
  pause
  exit /b 1
)
if not exist node_modules\.bin\next.cmd (
  call npm ci --no-audit --no-fund
  if errorlevel 1 goto failure
)
echo Open http://127.0.0.1:3000 when Ready appears
call npm run dev
if errorlevel 1 goto failure
exit /b 0
:failure
echo See the error above. Check your internet connection and port 3000.
pause
exit /b 1
