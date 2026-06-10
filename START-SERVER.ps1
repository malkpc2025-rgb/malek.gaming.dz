# ═════════════════════════════════════════════════════════
# GamerHub Pro - Quick Start Server (PowerShell)
# ═════════════════════════════════════════════════════════

Write-Host ""
Write-Host "╔═════════════════════════════════════════════════════════╗" -ForegroundColor Cyan
Write-Host "║                                                         ║" -ForegroundColor Cyan
Write-Host "║           🎮 GamerHub Pro - Local Server 🎮            ║" -ForegroundColor Cyan
Write-Host "║                                                         ║" -ForegroundColor Cyan
Write-Host "║          مدونة الألعاب المحترفة - خادم محلي          ║" -ForegroundColor Cyan
Write-Host "║                                                         ║" -ForegroundColor Cyan
Write-Host "╚═════════════════════════════════════════════════════════╝" -ForegroundColor Cyan
Write-Host ""

# Try Python first
$pythonCheck = Get-Command python -ErrorAction SilentlyContinue
if ($pythonCheck) {
    Write-Host "✅ Python found! Starting server..." -ForegroundColor Green
    Write-Host ""
    Write-Host "🚀 Server running on: http://localhost:8000" -ForegroundColor Green
    Write-Host ""
    Write-Host "📝 Instructions:" -ForegroundColor Yellow
    Write-Host "   1. Open your browser"
    Write-Host "   2. Go to http://localhost:8000"
    Write-Host "   3. Enjoy GamerHub Pro!"
    Write-Host ""
    Write-Host "⏹️  Press CTRL+C to stop the server" -ForegroundColor Yellow
    Write-Host ""
    
    python -m http.server 8000
    exit
}

# Try Node.js next
$nodeCheck = Get-Command node -ErrorAction SilentlyContinue
if ($nodeCheck) {
    Write-Host "✅ Node.js found!" -ForegroundColor Green
    Write-Host ""
    
    # Check for http-server
    $httpServerCheck = Get-Command http-server -ErrorAction SilentlyContinue
    if ($httpServerCheck) {
        Write-Host "✅ http-server found! Starting server..." -ForegroundColor Green
        Write-Host ""
        Write-Host "🚀 Server running on: http://localhost:8080" -ForegroundColor Green
        Write-Host ""
        Write-Host "📝 Instructions:" -ForegroundColor Yellow
        Write-Host "   1. Open your browser"
        Write-Host "   2. Go to http://localhost:8080"
        Write-Host "   3. Enjoy GamerHub Pro!"
        Write-Host ""
        Write-Host "⏹️  Press CTRL+C to stop the server" -ForegroundColor Yellow
        Write-Host ""
        
        http-server
        exit
    } else {
        Write-Host "📦 Installing http-server..." -ForegroundColor Cyan
        npm install -g http-server | Out-Null
        Write-Host "✅ Installation complete!" -ForegroundColor Green
        Write-Host ""
        Write-Host "🚀 Starting server..." -ForegroundColor Green
        Write-Host ""
        Write-Host "🚀 Server running on: http://localhost:8080" -ForegroundColor Green
        Write-Host ""
        Write-Host "📝 Instructions:" -ForegroundColor Yellow
        Write-Host "   1. Open your browser"
        Write-Host "   2. Go to http://localhost:8080"
        Write-Host "   3. Enjoy GamerHub Pro!"
        Write-Host ""
        Write-Host "⏹️  Press CTRL+C to stop the server" -ForegroundColor Yellow
        Write-Host ""
        
        http-server
        exit
    }
}

# If neither found
Write-Host ""
Write-Host "❌ Error: Neither Python nor Node.js found!" -ForegroundColor Red
Write-Host ""
Write-Host "Please install one of the following:" -ForegroundColor Yellow
Write-Host ""
Write-Host "Option 1: Python" -ForegroundColor Cyan
Write-Host "   Download from: https://www.python.org/downloads/" -ForegroundColor White
Write-Host "   Make sure to check 'Add Python to PATH'" -ForegroundColor White
Write-Host ""
Write-Host "Option 2: Node.js" -ForegroundColor Cyan
Write-Host "   Download from: https://nodejs.org/" -ForegroundColor White
Write-Host "   Make sure to check 'Add to PATH'" -ForegroundColor White
Write-Host ""
Write-Host "Option 3: VS Code with Live Server" -ForegroundColor Cyan
Write-Host "   1. Install Live Server extension in VS Code" -ForegroundColor White
Write-Host "   2. Right-click on index.html" -ForegroundColor White
Write-Host "   3. Select 'Open with Live Server'" -ForegroundColor White
Write-Host ""

Write-Host "Press any key to exit..."
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
