@echo off
setlocal
cd /d "%~dp0"
title Abhijith Engineering Portfolio

echo.
echo ============================================================
echo   ABHIJITH G MOGAVEER - ENGINEERING PORTFOLIO
echo ============================================================
echo.

where node >nul 2>nul
if errorlevel 1 (
  echo Node.js was not found.
  echo Install Node.js 22 LTS from https://nodejs.org/en/download
  echo Then double-click this file again.
  pause
  exit /b 1
)

where npm >nul 2>nul
if errorlevel 1 (
  echo npm was not found. Reinstall Node.js with npm included.
  pause
  exit /b 1
)

if not exist "node_modules\next\package.json" (
  echo First launch: installing website dependencies.
  echo This step needs an active internet connection.
  echo.
  call npm install
  if errorlevel 1 (
    echo.
    echo Dependency installation failed. Check your internet connection and try again.
    pause
    exit /b 1
  )
)

echo.
echo Starting the local website. Keep this window open while using it.
echo When Next.js is ready, open http://localhost:3000 in your browser.
echo Press Ctrl+C in this window to stop the website.
echo.
call npm run dev
pause
