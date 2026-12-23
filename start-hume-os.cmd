@echo off
cd /d "%~dp0"
echo Starting HUME Spaces on http://127.0.0.1:3100/admin/os
call npm run dev
if errorlevel 1 pause
