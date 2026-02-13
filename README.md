# University Management System

A full-stack university management system built with **Next.js** (frontend) and **FastAPI** (backend).

## Features

- 🔐 **Authentication & Authorization**
  - JWT-based authentication with access and refresh tokens
  - Role-based access control (Admin, Faculty, Student, Staff)
  - Protected routes and API endpoints

- 👥 **User Management**
  - User registration and login
  - Role-based dashboards
  - User profile management

- 🎓 **Role-Based Dashboards**
  - Admin Dashboard
  - Faculty Dashboard
  - Student Dashboard
  - Staff Dashboard

## Tech Stack

### Frontend
- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Axios** for API calls
- **React Context** for state management

### Backend
- **FastAPI**
- **PostgreSQL** (with asyncpg)
- **SQLAlchemy** (async)
- **Alembic** for database migrations
- **JWT** for authentication
- **Pydantic** for data validation

## Project Structure

```
university-management/
├── backend/                 # FastAPI backend
│   ├── app/
│   │   ├── api/v1/         # API routes
│   │   ├── core/           # Configuration, security, database
│   │   ├── models/         # SQLAlchemy models
│   │   └── schemas/        # Pydantic schemas
│   ├── alembic/            # Database migrations
│   └── requirements.txt
├── frontend/               # Next.js frontend
│   ├── app/                # Next.js app directory
│   ├── contexts/           # React contexts
│   ├── lib/                # Utilities and API client
│   └── package.json
└── docker-compose.yml      # Docker setup
```

## Getting Started

### Prerequisites

- Python 3.11+
- Node.js 18+
- PostgreSQL 15+ (or use Docker)
- Docker and Docker Compose (optional)

### Option 1: Using Docker (Recommended)

1. **Clone the repository** (if applicable)

2. **Start all services:**
   ```bash
   docker-compose up -d
   ```

3. **Run database migrations:**
   ```bash
   docker-compose exec backend alembic upgrade head
   ```

4. **Access the application:**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:8000
   - API Docs: http://localhost:8000/docs

### Option 2: Local Development

#### Backend Setup

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Create a virtual environment:**
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

3. **Install dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

4. **Set up environment variables:**
   ```bash
   cp .env.example .env
   # Edit .env with your database URL and secret key
   ```

5. **Set up PostgreSQL database:**
   - Create a database named `university_db`
   - Update `DATABASE_URL` in `.env`

6. **Run database migrations:**
   ```bash
   alembic upgrade head
   ```

7. **Start the FastAPI server:**
   ```bash
   uvicorn app.main:app --reload
   ```

   The backend will be available at http://localhost:8000

#### Frontend Setup

1. **Navigate to frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables:**
   ```bash
   cp .env.local.example .env.local
   # Ensure NEXT_PUBLIC_API_URL points to your backend (default: http://localhost:8000)
   ```

4. **Start the development server:**
   ```bash
   npm run dev
   ```

   The frontend will be available at http://localhost:3000

## API Endpoints

### Authentication

- `POST /api/v1/auth/register` - Register a new user
- `POST /api/v1/auth/login` - Login and get tokens
- `POST /api/v1/auth/refresh` - Refresh access token
- `GET /api/v1/auth/me` - Get current user info (protected)

### Users

- `GET /api/v1/users/me` - Get current user profile (protected)

## Database Migrations

To create a new migration:
```bash
cd backend
alembic revision --autogenerate -m "description"
alembic upgrade head
```

## Environment Variables

### Backend (.env)

```env
DATABASE_URL=postgresql+asyncpg://postgres:postgres@localhost:5432/university_db
SECRET_KEY=your-secret-key-change-this-in-production
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
REFRESH_TOKEN_EXPIRE_DAYS=7
```

### Frontend (.env.local)

```env
NEXT_PUBLIC_API_URL=http://localhost:8000
```

## Testing the Application

1. **Register a new user:**
   - Go to http://localhost:3000/register
   - Fill in the form and select a role
   - Submit to create an account

2. **Login:**
   - Go to http://localhost:3000/login
   - Enter your credentials
   - You'll be redirected to your role-specific dashboard

3. **Access API Documentation:**
   - Visit http://localhost:8000/docs for interactive API documentation

## Next Steps

This is a foundation with authentication. You can extend it with:

- **Student Management**: Enrollments, profiles, academic records
- **Course Management**: Courses, sections, schedules
- **Grade Management**: Assignments, exams, transcripts
- **Faculty Management**: Course assignments, office hours
- **Department Management**: Organizational structure
- **Announcements**: System-wide notifications
- **Fee Management**: Payment tracking (optional)

## License

MIT
