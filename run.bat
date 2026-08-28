@echo off
title Sonder Launcher
echo ===================================================
echo             SONDER DEVELOPMENT LAUNCHER            
echo ===================================================
echo.
echo [1/2] Launching Backend Express Server...
start "Sonder Backend Server" cmd /k "cd server && npm start"

echo [2/2] Launching Frontend React Client...
start "Sonder Frontend Client" cmd /k "cd client && npm start"

echo.
echo ===================================================
echo  Sonder is starting up!
echo  - Backend will run on http://localhost:4000
echo  - Frontend will open on http://localhost:3000
echo ===================================================
echo.
echo Press any key to close this launcher console...
pause > nul
