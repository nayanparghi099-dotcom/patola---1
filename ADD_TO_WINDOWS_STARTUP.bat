@echo off
title NAYAN PATOLA ART - Add Server to Windows Auto-Startup
color 0A
echo =================================================================
echo NAYAN PATOLA ART - PERMANENT WINDOWS AUTO-STARTUP INSTALLER
echo =================================================================
echo.
echo Setting up permanent background auto-start for node server.js...
set STARTUP_FOLDER=%APPDATA%\Microsoft\Windows\Start Menu\Programs\Startup
set SHORTCUT_VBS=%TEMP%\CreateNayanPatolaShortcut.vbs
echo Set oWS = WScript.CreateObject(\WScript.Shell\) > \%SHORTCUT_VBS%\
echo sLinkFile = \%STARTUP_FOLDER%\NayanPatolaServer.lnk\ >> \%SHORTCUT_VBS%\
echo Set oLink = oWS.CreateShortcut(sLinkFile) >> \%SHORTCUT_VBS%\
echo oLink.TargetPath = \wscript.exe\ >> \%SHORTCUT_VBS%\
echo oLink.Arguments = \\\D:\PROJECTS -1\college project\START_SERVER_BACKGROUND.vbs\\\ >> \%SHORTCUT_VBS%\
echo oLink.WorkingDirectory = \D:\PROJECTS -1\college project\ >> \%SHORTCUT_VBS%\
echo oLink.Description = \NAYAN PATOLA ART Permanent Background Server\ >> \%SHORTCUT_VBS%\
echo oLink.Save >> \%SHORTCUT_VBS%\
cscript //nologo \%SHORTCUT_VBS%\
del \%SHORTCUT_VBS%\
echo.
echo =================================================================
echo SUCCESS! NAYAN PATOLA ART Server added to Windows Auto-Start!
echo The server will now automatically start in background every time
echo you turn on your computer.
echo =================================================================
echo.
pause
