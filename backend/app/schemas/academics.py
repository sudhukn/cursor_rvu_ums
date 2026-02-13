from pydantic import BaseModel, EmailStr
from typing import Optional, List


class SchoolBase(BaseModel):
    code: str
    name: str


class SchoolCreate(SchoolBase):
    pass


class SchoolUpdate(BaseModel):
    code: Optional[str] = None
    name: Optional[str] = None


class SchoolOut(SchoolBase):
    id: int

    class Config:
        from_attributes = True


class ProgramBase(BaseModel):
    code: str
    name: str
    level: str = "undergraduate"
    school_id: int


class ProgramCreate(ProgramBase):
    pass


class ProgramUpdate(BaseModel):
    code: Optional[str] = None
    name: Optional[str] = None
    level: Optional[str] = None
    school_id: Optional[int] = None


class ProgramOut(ProgramBase):
    id: int
    school_name: Optional[str] = None  # populated when listing for display
    display_name: Optional[str] = None  # e.g. "B.Tech CSE (School of Engineering)" for dropdowns

    class Config:
        from_attributes = True


class CourseBase(BaseModel):
    code: str
    title: str
    credits: int = 3
    program_id: int


class CourseCreate(CourseBase):
    pass


class CourseUpdate(BaseModel):
    code: Optional[str] = None
    title: Optional[str] = None
    credits: Optional[int] = None
    program_id: Optional[int] = None


class CourseOut(CourseBase):
    id: int
    school_id: Optional[int] = None  # populated when listing (via program -> school)
    school_name: Optional[str] = None  # populated when listing (via program -> school)

    class Config:
        from_attributes = True


class StudentBase(BaseModel):
    student_id: str
    full_name: str
    email: EmailStr
    status: str = "active"
    program_id: int


class StudentCreate(StudentBase):
    pass


class StudentUpdate(BaseModel):
    student_id: Optional[str] = None
    full_name: Optional[str] = None
    email: Optional[EmailStr] = None
    status: Optional[str] = None
    program_id: Optional[int] = None


class StudentOut(StudentBase):
    id: int

    class Config:
        from_attributes = True

