#!/bin/bash
# Run the FastAPI backend (requires PostgreSQL and venv with deps installed)
cd "$(dirname "$0")/../backend"
if [ ! -d "venv" ]; then
  echo "Creating virtual environment..."
  python3 -m venv venv
fi
source venv/bin/activate
if ! python -c "import fastapi" 2>/dev/null; then
  echo "Installing backend dependencies..."
  pip install -r requirements.txt
fi
[ -f .env ] || cp .env.example .env
echo "Running migrations..."
alembic upgrade head 2>/dev/null || echo "Note: Run 'alembic upgrade head' after PostgreSQL is ready."
echo "Starting backend at http://localhost:8000"
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
