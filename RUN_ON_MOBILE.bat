@echo off
title NAYAN PATOLA ART - Mobile Link Generator
cd /d "%~dp0"

echo =================================================================
echo   NAYAN PATOLA ART - Mobile Phone Connection Launcher
echo =================================================================
echo.

:: Get local IPv4 Address
for /f "tokens=2 delims=:" %%a in ('ipconfig ^| findstr /c:"IPv4 Address"') do (
    set IP=%%a
    goto :found_ip
)

:found_ip
set IP=%IP: =%

echo [STATUS] Your Local IP Address: %IP%
echo.
echo =================================================================
echo   📱 MOBILE PHONE LINKS (Same Wi-Fi Network):
echo =================================================================
echo   1. Main Website:  http://%IP%:3000
echo   2. Admin Panel:   http://%IP%:3000/admin.html
echo =================================================================
echo.
echo   Note: Make sure your PC and Mobile are on the SAME Wi-Fi network.
echo.
echo   Starting server if not already running...
node -e "const http=require('http'); http.get('http://localhost:3000/api/health', r=>process.exit(0)).on('error', ()=>process.exit(1));" >nul 2>&1
if %errorlevel% neq 0 (
    echo [Server] Starting Node Server...
    start cmd /k "cd /d "%~dp0" && node server.js"
) else (
    echo [Server] Node Server is already ACTIVE on port 3000.
)

echo.
echo Press any key to exit this window...
pause >nul
