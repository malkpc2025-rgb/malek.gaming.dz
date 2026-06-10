@echo off
REM ═════════════════════════════════════════════════════════
REM GamerHub Pro - Quick Start Server
REM ═════════════════════════════════════════════════════════

title GamerHub Pro - Local Server
color 0B

echo.
echo ╔═════════════════════════════════════════════════════════╗
echo ║                                                         ║
echo ║           🎮 GamerHub Pro - Local Server 🎮            ║
echo ║                                                         ║
echo ║          مدونة الألعاب المحترفة - خادم محلي          ║
echo ║                                                         ║
echo ╚═════════════════════════════════════════════════════════╝
echo.

REM Check if Python is installed
where python >nul 2>nul
if %ERRORLEVEL% EQU 0 (
    echo ✅ Python found! Starting server...
    echo.
    echo 🚀 Server running on: http://localhost:8000
    echo.
    echo 📝 Instructions:
    echo    1. Open your browser
    echo    2. Go to http://localhost:8000
    echo    3. Enjoy GamerHub Pro!
    echo.
    echo ⏹️  Press CTRL+C to stop the server
    echo.
    python -m http.server 8000
    goto :end
)

REM Check if Node.js is installed
where node >nul 2>nul
if %ERRORLEVEL% EQU 0 (
    echo ✅ Node.js found!
    echo.
    echo Checking for http-server package...
    where http-server >nul 2>nul
    if %ERRORLEVEL% EQU 0 (
        echo ✅ http-server found! Starting server...
        echo.
        echo 🚀 Server running on: http://localhost:8080
        echo.
        echo 📝 Instructions:
        echo    1. Open your browser
        echo    2. Go to http://localhost:8080
        echo    3. Enjoy GamerHub Pro!
        echo.
        echo ⏹️  Press CTRL+C to stop the server
        echo.
        http-server
        goto :end
    ) else (
        echo 📦 Installing http-server...
        npm install -g http-server
        echo.
        echo ✅ Installation complete!
        echo.
        echo 🚀 Starting server...
        echo.
        echo 🚀 Server running on: http://localhost:8080
        echo.
        echo 📝 Instructions:
        echo    1. Open your browser
        echo    2. Go to http://localhost:8080
        echo    3. Enjoy GamerHub Pro!
        echo.
        echo ⏹️  Press CTRL+C to stop the server
        echo.
        http-server
        goto :end
    )
)

REM If neither Python nor Node.js is found
echo.
echo ❌ Error: Neither Python nor Node.js found!
echo.
echo Please install one of the following:
echo.
echo Option 1: Python
echo   Download from: https://www.python.org/downloads/
echo   Make sure to check "Add Python to PATH"
echo.
echo Option 2: Node.js
echo   Download from: https://nodejs.org/
echo   Make sure to check "Add to PATH"
echo.
echo Alternative: Use VS Code with Live Server extension
echo   1. Install Live Server extension in VS Code
echo   2. Right-click on index.html
echo   3. Select "Open with Live Server"
echo.

:end
pause
