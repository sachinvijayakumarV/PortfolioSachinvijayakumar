@echo off
REM Safe Vercel deploy — token is NEVER stored in this file.
REM 1. Create a token in Vercel Dashboard -> Account -> Tokens (revoke the exposed one first)
REM 2. In this cmd window only:  set VERCEL_TOKEN=your-new-token-here
REM 3. Run:  scripts\vercel-deploy.cmd  (preview)  or  scripts\vercel-deploy.cmd --prod
REM See .env.example for CMS env vars (set those in Vercel Dashboard, not here).

if "%VERCEL_TOKEN%"=="" (
  echo ERROR: VERCEL_TOKEN is not set for this session.
  echo Run:  set VERCEL_TOKEN=your-new-token-here
  echo Then run this script again. Get token from Vercel Dashboard -^> Tokens.
  exit /b 1
)

where vercel >nul 2>nul
if errorlevel 1 (
  echo Installing Vercel CLI...
  call npm.cmd install -g vercel
)

if "%1"=="--prod" (
  call vercel --prod --token=%VERCEL_TOKEN%
) else (
  call vercel --token=%VERCEL_TOKEN% %*
)
