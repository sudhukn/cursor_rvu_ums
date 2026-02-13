from pydantic_settings import BaseSettings
from typing import List

class Settings(BaseSettings):
    # Database
    # Default to SQLite so the app runs without Postgres.
    DATABASE_URL: str = "sqlite+aiosqlite:///./university.db"
    
    # JWT
    SECRET_KEY: str = "your-secret-key-change-this-in-production-use-env-var"
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 30
    REFRESH_TOKEN_EXPIRE_DAYS: int = 7
    
    # CORS
    CORS_ORIGINS: List[str] = [
        "http://localhost:3000",
        "http://localhost:3001",
        "http://localhost:3002",
        "http://localhost:3003",
        "http://localhost:3100",
    ]
    
    class Config:
        env_file = ".env"

settings = Settings()
