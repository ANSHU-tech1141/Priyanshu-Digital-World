@echo off
cd /d "%~dp0"
title Priyanshu Digital World
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js is not installed yet.
  echo Please install the LTS version from https://nodejs.org and then double-click this file again.
  pause
  exit /b 1
)
if not exist node_modules (
  echo First-time setup: downloading required website packages...
  call npm install
  if errorlevel 1 (
    echo Package installation failed. Check your internet connection and try again.
    pause
    exit /b 1
  )
)
echo Starting Priyanshu Digital World...
start "" http://localhost:3000
call npm start
pause
