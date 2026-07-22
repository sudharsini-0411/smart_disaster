@echo off
echo ========================================
echo Starting Backend Server
echo ========================================
cd backend
echo Installing dependencies...
call npm install
echo.
echo Starting server...
node src/server.js
pause
