@echo off
setlocal

set "COMMAND=%~1"

if "%COMMAND%"=="" goto help
if /I "%COMMAND%"=="website" goto website
if /I "%COMMAND%"=="frontend" goto frontend
if /I "%COMMAND%"=="backend" goto backend
if /I "%COMMAND%"=="chrome" goto chrome
if /I "%COMMAND%"=="help" goto help
if /I "%COMMAND%"=="--help" goto help
if /I "%COMMAND%"=="-h" goto help

echo Unknown command: %COMMAND%
echo.
goto help

:website
echo Starting Mother Theresa Home website...
call "%~dp0start-all.bat"
goto end

:frontend
echo Starting frontend only...
call "%~dp0start-frontend.bat"
goto end

:backend
echo Starting backend only...
call "%~dp0start-backend.bat"
goto end

:chrome
echo Opening website in Google Chrome...
call "%~dp0open-in-chrome.cmd"
goto end

:help
echo Mother Theresa Home Charity Website Runner
echo.
echo Usage:
echo   .\run.cmd website    Start backend, frontend, and open Chrome
echo   .\run.cmd frontend   Start frontend only
echo   .\run.cmd backend    Start backend only
echo   .\run.cmd chrome     Open http://localhost:5173 in Chrome
echo.
echo Most common:
echo   .\run.cmd website
echo.

:end
endlocal
