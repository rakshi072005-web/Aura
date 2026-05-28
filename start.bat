@echo off
title Aura Premium E-Commerce Starter
echo ========================================================
echo        AURA PREMIUM E-COMMERCE SUITE STARTER
echo ========================================================
echo.
echo [1/2] Launching Aura Express Backend Server on http://localhost:5000 ...
start "Aura Backend" cmd.exe /c "cd backend && npm run dev"

echo.
echo [2/2] Launching Aura React-Vite Frontend App on http://localhost:3000 ...
start "Aura Frontend" cmd.exe /c "cd frontend && npm run dev"

echo.
echo ========================================================
echo  All services have been started in separate terminal windows!
echo  - Backend API:  http://localhost:5000/api
echo  - Frontend App: http://localhost:3000/
echo ========================================================
echo.
echo Press any key to exit this starter.
pause > nul
