from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api.v1 import auth, users
from app.api.v1 import admin_academics
from app.core.config import settings
from app.core.database import Base, engine

app = FastAPI(
    title="University Management System API",
    description="Backend API for University Management System",
    version="1.0.0"
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(auth.router, prefix="/api/v1/auth", tags=["auth"])
app.include_router(users.router, prefix="/api/v1/users", tags=["users"])
app.include_router(admin_academics.router, prefix="/api/v1/admin", tags=["admin"])

@app.on_event("startup")
async def on_startup() -> None:
    # Create tables automatically (SQLite-friendly)
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)

@app.get("/")
async def root():
    return {"message": "University Management System API"}

@app.get("/health")
async def health_check():
    return {"status": "healthy"}
