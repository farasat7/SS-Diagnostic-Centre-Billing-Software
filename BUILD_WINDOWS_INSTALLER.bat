@echo off
setlocal
title Build S S Diagnostic Centre Windows Installer
cd /d "%~dp0"
echo.
echo ==============================================
echo   S S DIAGNOSTIC CENTRE - WINDOWS BUILD
echo ==============================================
echo.
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js is not installed on this computer.
  echo Install Node.js LTS from https://nodejs.org, restart Windows, then run this file again.
  pause
  exit /b 1
)
echo This computer needs an internet connection for the first build.
echo Installing the app build tools...
call npm install --no-audit --no-fund
if errorlevel 1 (
  echo.
  echo Dependency installation did not finish. Check your internet connection and try again.
  pause
  exit /b 1
)
echo.
echo Creating the Windows setup EXE...
call npm run dist
if errorlevel 1 (
  echo.
  echo The Windows build failed. Review the error above.
  pause
  exit /b 1
)
echo.
echo BUILD COMPLETE.
echo The setup EXE is in the dist folder.
echo Run the setup EXE once, keep "Create a desktop shortcut" selected,
echo and finish installation. Then open the SS icon on your desktop.
if exist "%~dp0dist" start "" explorer "%~dp0dist"
pause
