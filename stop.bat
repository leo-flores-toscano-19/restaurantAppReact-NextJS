@echo off
REM Cross-platform stop script for Windows
REM Stops both backend and frontend servers

setlocal enabledelayedexpansion

REM Get the directory where this script is located
set "SCRIPT_DIR=%~dp0"
cd /d "%SCRIPT_DIR%"

echo 🛑 Stopping Restaurant Dashboard Application...

REM Function to kill process on a port
:kill_port
set "port=%~1"
for /f "tokens=5" %%a in ('netstat -ano ^| findstr ":%port%" ^| findstr "LISTENING"') do (
    echo Stopping process on port %port% (PID: %%a)...
    taskkill /F /PID %%a >nul 2>&1
)
exit /b 0

REM Stop backend (port 3001)
call :kill_port 3001

REM Stop frontend (port 3000)
call :kill_port 3000

REM Try to close the server windows by title
taskkill /FI "WINDOWTITLE eq Backend Server*" /F >nul 2>&1
taskkill /FI "WINDOWTITLE eq Frontend Server*" /F >nul 2>&1

REM Clean up log files
if exist "%SCRIPT_DIR%backend.log" del /q "%SCRIPT_DIR%backend.log"
if exist "%SCRIPT_DIR%frontend.log" del /q "%SCRIPT_DIR%frontend.log"

echo ✅ Servers stopped successfully!
pause

