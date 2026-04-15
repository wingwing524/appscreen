@echo off
echo ========================================
echo   AppScreen - Starting Dev Server
echo ========================================
echo.

:: Check .env exists
if not exist .env (
    echo [ERROR] .env file not found. Run setup.bat first.
    pause
    exit /b 1
)

:: Push DB schema
echo [1/2] Pushing database schema...
call pnpm db:push
if %errorlevel% neq 0 (
    echo [WARNING] Database push failed. Check your DATABASE_URL in .env.
    echo          Continuing to start dev server anyway...
    echo.
)

:: Start dev server
echo [2/2] Starting Next.js dev server (Turbopack)...
echo.
call pnpm dev
