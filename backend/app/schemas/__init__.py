from app.schemas.auth import Token, TokenData, UserLogin, UserRegister, UserResponse
from app.schemas.user import User as UserSchema
from app.schemas.academics import (
    SchoolCreate,
    SchoolUpdate,
    SchoolOut,
    ProgramCreate,
    ProgramUpdate,
    ProgramOut,
    CourseCreate,
    CourseUpdate,
    CourseOut,
    StudentCreate,
    StudentUpdate,
    StudentOut,
)

__all__ = [
    "Token",
    "TokenData",
    "UserLogin",
    "UserRegister",
    "UserResponse",
    "UserSchema",
    "SchoolCreate",
    "SchoolUpdate",
    "SchoolOut",
    "ProgramCreate",
    "ProgramUpdate",
    "ProgramOut",
    "CourseCreate",
    "CourseUpdate",
    "CourseOut",
    "StudentCreate",
    "StudentUpdate",
    "StudentOut",
]
