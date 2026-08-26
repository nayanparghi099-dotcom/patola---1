@echo off
title NAYAN PATOLA ART - Web Application Launcher
cd /d "%~dp0"

echo =================================================================
echo   NAYAN PATOLA ART - Localhost Web Application Launcher
echo =================================================================
echo.

:: Check if Node server is already running on port 3000
netstat -ano | findstr :3000 | findstr LISTENING >nul
if %errorlevel% equ 0 (
    echo [Server Info] Server is already active and listening on port 3000.
) else (
    echo [Server Info] Starting Node.js backend server with phpMyAdmin database...
    start "NAYAN PATOLA ART SERVER (Keep Open)" cmd /k "cd /d ""%~dp0"" && title NAYAN PATOLA ART SERVER - DO NOT CLOSE && node server.js"
    echo Waiting for backend initialization...
    timeout /t 3 /nobreak >nul
)

echo Opening http://localhost:3000 in your browser...
start http://localhost:3000
echo.
echo Opening Admin & Database Portal...
start http://localhost:3000/admin.html
echo.
echo =================================================================
echo   Website & Admin Portal launched successfully!
echo   KEEP THE SERVER WINDOW OPEN WHILE USING THE WEBSITE.
echo =================================================================
pause
