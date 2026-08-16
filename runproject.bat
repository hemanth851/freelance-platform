@echo off
echo ========================================
echo   Starting SB Project (Server + Client) 
echo ========================================

:: Start backend (server)
start "SB Server" cmd /k "cd /d C:\Users\girin\sb_project\server && npm start"

:: Start frontend (client)
start "SB Client" cmd /k "cd /d C:\Users\girin\sb_project\client && npm start"

echo Both Server and Client are starting...
echo You can close this window now.
pause
