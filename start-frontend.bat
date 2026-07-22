@echo off
echo ========================================
echo Starting Frontend Server
echo ========================================
cd frontend
echo Installing dependencies...
call npm install
echo.
echo Starting server...
call npm start
pause
