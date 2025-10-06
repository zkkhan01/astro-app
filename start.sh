#!/bin/bash
set -e
cd "$(dirname "$0")"
echo "🚀 Astronaut Monitoring — One-Click Start (Mac/Linux)"
[ -d backend/.venv ] || python3 -m venv backend/.venv
source backend/.venv/bin/activate
pip install -r backend/requirements.txt
uvicorn app.main:app --app-dir backend --host 0.0.0.0 --port 8000 &
BACKEND_PID=$!
command -v npm >/dev/null || { echo "❌ npm not found"; exit 1; }
[ -d frontend/node_modules ] || (cd frontend && npm install)
(cd frontend && npm run dev -- --port 5173) &
FRONTEND_PID=$!
sleep 5
( xdg-open http://localhost:5173 || open http://localhost:5173 ) 2>/dev/null || true
wait $BACKEND_PID $FRONTEND_PID
