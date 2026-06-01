@echo off
start "Mother Theresa Backend" cmd /k "%~dp0start-backend.bat"
start "Mother Theresa Frontend" cmd /k "%~dp0start-frontend.bat"
timeout /t 6 >nul
call "%~dp0open-in-chrome.cmd"
