@echo off
setlocal
cd /d "%~dp0"
title Build Abhijith Engineering Portfolio

echo.
echo Installing/checking dependencies...
call npm install
if errorlevel 1 goto failed

echo.
echo Running the complete release verification gate...
call npm run verify
if errorlevel 1 goto failed

echo.
echo ============================================================
echo   BUILD COMPLETE
echo   Static website output: %CD%\out
echo ============================================================
echo.
start "" explorer "%CD%\out"
pause
exit /b 0

:failed
echo.
echo BUILD FAILED. Read the error shown above, then share it for troubleshooting.
pause
exit /b 1
