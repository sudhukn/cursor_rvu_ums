# Quick Start Guide

## Prerequisites Check

- ✅ Python 3.11+ installed
- ✅ Node.js 18+ installed
- ✅ PostgreSQL running (or Docker)

## Quick Start (Local Development)

### 1. Backend Setup (Terminal 1)

```bash
cd backend

# Create virtual environment
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Copy environment file
cp .env.example .env
# Edit .env if needed (defaults should work if PostgreSQL is on localhost)

# Make sure PostgreSQL is running and create database
createdb university_db  # or use psql: CREATE DATABASE university_db;

# Run migrations
alembic upgrade head

# Start server
uvicorn app.main:app --reload
```

Backend will be at: http://localhost:8000
API Docs: http://localhost:8000/docs

### 2. Frontend Setup (Terminal 2)

```bash
cd frontend

# Install dependencies
npm install

# Copy environment file
cp .env.local.example .env.local
# Edit if backend is not on localhost:8000

# Start development server
npm run dev
```

Frontend will be at: http://localhost:3000

## Quick Start (Docker)

```bash
# Start all services
docker-compose up -d

# Run migrations
docker-compose exec backend alembic upgrade head

# View logs
docker-compose logs -f
```

Access:
- Frontend: http://localhost:3000
- Backend: http://localhost:8000
- API Docs: http://localhost:8000/docs

## First Steps

1. **Register a user:**
   - Go to http://localhost:3000/register
   - Fill in: Email, Password, Full Name, Role
   - Click "Create account"

2. **Login:**
   - Go to http://localhost:3000/login
   - Enter your credentials
   - You'll be redirected to your dashboard based on role

3. **Test API:**
   - Visit http://localhost:8000/docs
   - Try the `/api/v1/auth/login` endpoint
   - Use the "Authorize" button to test protected endpoints

## Troubleshooting

### Backend won't start
- Check PostgreSQL is running: `pg_isready`
- Verify DATABASE_URL in `.env` is correct
- Check port 8000 is not in use

### Frontend won't start
- Check Node.js version: `node --version` (should be 18+)
- Delete `node_modules` and `package-lock.json`, then `npm install` again
- Verify `NEXT_PUBLIC_API_URL` in `.env.local` matches backend URL

### Database connection errors
- Ensure PostgreSQL is running
- Check database `university_db` exists
- Verify credentials in `DATABASE_URL`

### CORS errors
- Ensure backend CORS_ORIGINS includes frontend URL (default: http://localhost:3000)
- Check backend is running on port 8000

## Next Steps

- Add more features (courses, students, grades)
- Customize dashboards per role
- Add more API endpoints
- Implement file uploads
- Add email notifications
