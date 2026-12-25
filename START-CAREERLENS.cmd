@echo off
cd /d "%~dp0"
where node >nul 2>&1 || (echo Install Node.js 22.12 or newer first. & pause & exit /b 1)
if not exist node_modules\vite\bin\vite.js call npm.cmd ci
call npm.cmd run dev
pause
