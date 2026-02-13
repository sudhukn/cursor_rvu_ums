from fastapi import APIRouter, Depends
from app.models.user import User
from app.api.v1.deps import get_current_user
from app.schemas.user import User as UserSchema

router = APIRouter()

@router.get("/me", response_model=UserSchema)
async def get_user(current_user: User = Depends(get_current_user)):
    """Get current user profile."""
    return current_user
