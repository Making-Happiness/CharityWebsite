@echo off
echo Opening the website in Google Chrome...
start chrome http://localhost:5173
if errorlevel 1 (
  echo Chrome was not found by the command line. Opening with your default browser instead.
  start http://localhost:5173
)
