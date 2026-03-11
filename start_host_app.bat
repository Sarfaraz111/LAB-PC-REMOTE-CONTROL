@echo off

:: Navigate to the Host Application root directory
cd /d d:\Mysdh-smartremote-web

:: Start the Host Application server (adjust command if your server uses a different script)
start cmd /k "npm run dev"

:: Wait 5 seconds for the server to start
timeout /t 5 /nobreak >nul

:: Launch the Host Application in the default browser (adjust URL if your server uses a different port)
start http://localhost:3000

:: Confirmation message
echo Host Application server started and browser launched.
echo Press any key to exit...
pause >nul