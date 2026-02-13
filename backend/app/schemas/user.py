from pydantic import BaseModel
from app.models.user import UserRole

class User(BaseModel):
    id: int
    email: str
    full_name: str
    role: UserRole
    is_active: bool
    
    class Config:
        from_attributes = True
