@echo off
REM Cross-platform start script for Windows
REM Starts both backend and frontend servers and opens the browser

setlocal enabledelayedexpansion

REM Get the directory where this script is located
set "SCRIPT_DIR=%~dp0"
cd /d "%SCRIPT_DIR%"

echo 🚀 Starting Restaurant Dashboard Application...

REM Check if Node.js is installed
where node >nul 2>&1
if %ERRORLEVEL% NEQ 0 (
    echo ❌ Node.js is not installed. Please install Node.js 18+ first.
    exit /b 1
)

REM Check if npm is installed
where npm >nul 2>&1
if %ERRORLEVEL% NEQ 0 (
    echo ❌ npm is not installed. Please install npm first.
    exit /b 1
)

REM Check if ports are already in use
netstat -ano | findstr ":3001" >nul 2>&1
if %ERRORLEVEL% EQU 0 (
    echo ⚠️  Port 3001 is already in use. Backend may already be running.
)

netstat -ano | findstr ":3000" >nul 2>&1
if %ERRORLEVEL% EQU 0 (
    echo ⚠️  Port 3000 is already in use. Frontend may already be running.
)

REM Start backend server
echo 📦 Starting backend server...
cd "%SCRIPT_DIR%backend"
start "Backend Server" cmd /c "npm run dev > ..\backend.log 2>&1"
timeout /t 3 /nobreak >nul

REM Start frontend server
echo 📦 Starting frontend server...
cd "%SCRIPT_DIR%frontend"
start "Frontend Server" cmd /c "npm run dev > ..\frontend.log 2>&1"
timeout /t 5 /nobreak >nul

REM Open browser
echo 🌐 Opening browser...
start http://localhost:3000

echo ✅ Application started successfully!
echo 📍 Frontend: http://localhost:3000
echo 📍 Backend:  http://localhost:3001
echo 💡 To stop the servers, run: stop.bat
echo 💡 Or close the "Backend Server" and "Frontend Server" windows

pause

