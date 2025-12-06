Write-Host "================================================" -ForegroundColor Cyan
Write-Host "  AI-Powered RFP Management System - Setup" -ForegroundColor Cyan
Write-Host "================================================" -ForegroundColor Cyan
Write-Host ""

# Check Node.js
Write-Host "Checking prerequisites..." -ForegroundColor Yellow
try {
    $nodeVersion = node -v
    Write-Host "✓ Node.js installed: $nodeVersion" -ForegroundColor Green
} catch {
    Write-Host "✗ Node.js not found. Please install Node.js v16+ from https://nodejs.org" -ForegroundColor Red
    exit 1
}

# Check MySQL
try {
    $mysqlVersion = mysql -V
    Write-Host "✓ MySQL installed" -ForegroundColor Green
} catch {
    Write-Host "✗ MySQL not found. Please install MySQL from https://dev.mysql.com/downloads/" -ForegroundColor Red
    exit 1
}

Write-Host ""
Write-Host "================================================" -ForegroundColor Cyan
Write-Host "  Backend Setup" -ForegroundColor Cyan
Write-Host "================================================" -ForegroundColor Cyan

# Backend setup
Set-Location backend

# Copy .env if it doesn't exist
if (!(Test-Path .env)) {
    Write-Host "Creating .env file..." -ForegroundColor Yellow
    Copy-Item .env.example .env
    Write-Host "✓ Created backend/.env - PLEASE EDIT THIS FILE WITH YOUR CREDENTIALS!" -ForegroundColor Green
    Write-Host ""
    Write-Host "Required credentials:" -ForegroundColor Yellow
    Write-Host "  - DB_PASSWORD (MySQL password)" -ForegroundColor White
    Write-Host "  - OPENAI_API_KEY (from https://platform.openai.com/api-keys)" -ForegroundColor White
    Write-Host "  - EMAIL_USER and EMAIL_PASSWORD (Gmail app password)" -ForegroundColor White
    Write-Host ""
    
    # Ask if user wants to continue
    $continue = Read-Host "Have you edited backend/.env with your credentials? (y/n)"
    if ($continue -ne "y") {
        Write-Host "Please edit backend/.env and run this script again." -ForegroundColor Yellow
        exit 0
    }
}

Write-Host "Installing backend dependencies..." -ForegroundColor Yellow
npm install
if ($LASTEXITCODE -ne 0) {
    Write-Host "✗ Backend npm install failed" -ForegroundColor Red
    exit 1
}
Write-Host "✓ Backend dependencies installed" -ForegroundColor Green

Write-Host ""
Write-Host "================================================" -ForegroundColor Cyan
Write-Host "  Frontend Setup" -ForegroundColor Cyan
Write-Host "================================================" -ForegroundColor Cyan

# Frontend setup
Set-Location ../frontend

# Copy .env if it doesn't exist
if (!(Test-Path .env)) {
    Write-Host "Creating .env file..." -ForegroundColor Yellow
    Copy-Item .env.example .env
    Write-Host "✓ Created frontend/.env" -ForegroundColor Green
}

Write-Host "Installing frontend dependencies..." -ForegroundColor Yellow
npm install
if ($LASTEXITCODE -ne 0) {
    Write-Host "✗ Frontend npm install failed" -ForegroundColor Red
    exit 1
}
Write-Host "✓ Frontend dependencies installed" -ForegroundColor Green

Set-Location ..

Write-Host ""
Write-Host "================================================" -ForegroundColor Cyan
Write-Host "  Setup Complete!" -ForegroundColor Green
Write-Host "================================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Next steps:" -ForegroundColor Yellow
Write-Host "1. Create MySQL database:" -ForegroundColor White
Write-Host "   mysql -u root -p" -ForegroundColor Gray
Write-Host "   CREATE DATABASE rfp_management;" -ForegroundColor Gray
Write-Host ""
Write-Host "2. Start the backend server:" -ForegroundColor White
Write-Host "   cd backend" -ForegroundColor Gray
Write-Host "   npm start" -ForegroundColor Gray
Write-Host ""
Write-Host "3. In a new terminal, start the frontend:" -ForegroundColor White
Write-Host "   cd frontend" -ForegroundColor Gray
Write-Host "   npm start" -ForegroundColor Gray
Write-Host ""
Write-Host "4. Open http://localhost:3000 in your browser" -ForegroundColor White
Write-Host ""
Write-Host "For detailed instructions, see SETUP.md" -ForegroundColor Cyan
Write-Host ""
