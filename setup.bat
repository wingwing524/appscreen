@echo off
echo ========================================
echo   AppScreen - Project Setup
echo ========================================
echo.

:: Check for Node.js
where node >nul 2>nul
if %errorlevel% neq 0 (
    echo [ERROR] Node.js is not installed. Please install it from https://nodejs.org
    pause
    exit /b 1
)

:: Check for pnpm
where pnpm >nul 2>nul
if %errorlevel% neq 0 (
    echo [INFO] pnpm not found. Installing via npm...
    npm install -g pnpm
    if %errorlevel% neq 0 (
        echo [ERROR] Failed to install pnpm.
        pause
        exit /b 1
    )
)

echo [1/3] Installing dependencies...
call pnpm install
if %errorlevel% neq 0 (
    echo [ERROR] Failed to install dependencies.
    pause
    exit /b 1
)

:: Create .env from .env.example if it doesn't exist
if not exist .env (
    echo [2/3] Creating .env from .env.example...
    copy .env.example .env
    echo.
    echo *** IMPORTANT: Edit .env and fill in your secrets before starting. ***
    echo.
) else (
    echo [2/3] .env already exists, skipping.
)

:: Create local blob storage directory
if not exist data (
    echo [3/3] Creating local blob storage directory...
    mkdir data
) else (
    echo [3/3] Local blob storage directory already exists.
)

echo.
echo ========================================
echo   Setup complete!
echo.
echo   Next steps:
echo     1. Fill in your .env file with secrets
echo     2. Run: start.bat
echo ========================================
pause
