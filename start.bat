@echo off
cd /d %~dp0
echo 🚀 Astronaut Monitoring — One-Click Start (Windows)

where python >nul 2>nul || (echo ❌ Python not found. Install https://www.python.org & pause & exit /b)
if not exist backend\.venv ( echo ▶ Creating Python venv... & python -m venv backend\.venv )
call backend\.venv\Scripts\activate
echo ▶ Installing backend deps...
pip install -r backend\requirements.txt >nul
start "Backend (FastAPI)" cmd /k "cd backend && ..\backend\.venv\Scripts\activate && uvicorn app.main:app --host 0.0.0.0 --port 8000"
deactivate

where npm >nul 2>nul || (echo ❌ npm not found. Install Node.js LTS https://nodejs.org & pause & exit /b)
if not exist frontend\node_modules ( echo ▶ Installing frontend deps... & cd frontend & npm install & cd .. )
start "Frontend (Vite)" cmd /k "cd frontend && npm run dev -- --port 5173"

timeout /t 5 >nul
start http://localhost:5173
start http://127.0.0.1:8000/docs
echo ✅ Both servers launched. Close the two terminal windows to stop.
pause
