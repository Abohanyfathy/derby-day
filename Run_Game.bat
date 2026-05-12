@echo off
echo Starting Derby Day...
echo.

:: Kill any process on port 8080
for /f "tokens=5" %%a in ('netstat -aon ^| findstr :8080') do taskkill /f /pid %%a 2>nul

:: Start the server in a new window (minimized)
start /min cmd /c "npx -y serve -l 8080 ."

:: Wait a second for the server to start
timeout /t 2 /nobreak >nul

:: Open the browser
start http://localhost:8080

echo.
echo Game is running at http://localhost:8080
echo You can close this window now.
pause
