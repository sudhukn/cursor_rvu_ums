from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select

from app.core.database import get_db
from app.api.v1.deps import require_role
from app.models.academics import School, Program, Course, Student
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


router = APIRouter(dependencies=[Depends(require_role(["admin"]))])


# Schools
@router.get("/schools", response_model=list[SchoolOut])
async def list_schools(db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(School).order_by(School.name))
    return result.scalars().all()


@router.post("/schools", response_model=SchoolOut, status_code=status.HTTP_201_CREATED)
async def create_school(payload: SchoolCreate, db: AsyncSession = Depends(get_db)):
    existing = await db.execute(select(School).where((School.code == payload.code) | (School.name == payload.name)))
    if existing.scalar_one_or_none():
        raise HTTPException(status_code=400, detail="School code or name already exists")

    obj = School(code=payload.code, name=payload.name)
    db.add(obj)
    await db.commit()
    await db.refresh(obj)
    return obj


@router.put("/schools/{school_id}", response_model=SchoolOut)
async def update_school(school_id: int, payload: SchoolUpdate, db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(School).where(School.id == school_id))
    obj = result.scalar_one_or_none()
    if not obj:
        raise HTTPException(status_code=404, detail="School not found")

    data = payload.model_dump(exclude_unset=True)
    for k, v in data.items():
        setattr(obj, k, v)

    await db.commit()
    await db.refresh(obj)
    return obj


@router.delete("/schools/{school_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_school(school_id: int, db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(School).where(School.id == school_id))
    obj = result.scalar_one_or_none()
    if not obj:
        raise HTTPException(status_code=404, detail="School not found")

    await db.delete(obj)
    await db.commit()
    return None


# Programs
@router.get("/programs", response_model=list[ProgramOut])
async def list_programs(db: AsyncSession = Depends(get_db)):
    result = await db.execute(
        select(Program, School.name).join(School, Program.school_id == School.id).order_by(Program.name)
    )
    rows = result.all()
    return [
        ProgramOut(
            id=p.id,
            code=p.code,
            name=p.name,
            level=p.level,
            school_id=p.school_id,
            school_name=school_name,
            display_name=f"{p.name} ({school_name})" if school_name else p.name,
        )
        for p, school_name in rows
    ]


@router.post("/programs", response_model=ProgramOut, status_code=status.HTTP_201_CREATED)
async def create_program(payload: ProgramCreate, db: AsyncSession = Depends(get_db)):
    school = await db.execute(select(School).where(School.id == payload.school_id))
    if school.scalar_one_or_none() is None:
        raise HTTPException(status_code=400, detail="School does not exist")

    existing = await db.execute(select(Program).where(Program.code == payload.code))
    if existing.scalar_one_or_none():
        raise HTTPException(status_code=400, detail="Program code already exists")

    obj = Program(
        code=payload.code,
        name=payload.name,
        level=payload.level,
        school_id=payload.school_id,
    )
    db.add(obj)
    await db.commit()
    await db.refresh(obj)
    return obj


@router.put("/programs/{program_id}", response_model=ProgramOut)
async def update_program(program_id: int, payload: ProgramUpdate, db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(Program).where(Program.id == program_id))
    obj = result.scalar_one_or_none()
    if not obj:
        raise HTTPException(status_code=404, detail="Program not found")

    data = payload.model_dump(exclude_unset=True)
    if "school_id" in data:
        school = await db.execute(select(School).where(School.id == data["school_id"]))
        if school.scalar_one_or_none() is None:
            raise HTTPException(status_code=400, detail="School does not exist")

    for k, v in data.items():
        setattr(obj, k, v)

    await db.commit()
    await db.refresh(obj)
    return obj


@router.delete("/programs/{program_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_program(program_id: int, db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(Program).where(Program.id == program_id))
    obj = result.scalar_one_or_none()
    if not obj:
        raise HTTPException(status_code=404, detail="Program not found")

    await db.delete(obj)
    await db.commit()
    return None


# Courses
@router.get("/courses", response_model=list[CourseOut])
async def list_courses(db: AsyncSession = Depends(get_db)):
    result = await db.execute(
        select(Course, School.id, School.name)
        .join(Program, Course.program_id == Program.id)
        .join(School, Program.school_id == School.id)
        .order_by(Course.code)
    )
    rows = result.all()
    return [
        CourseOut(
            id=c.id,
            code=c.code,
            title=c.title,
            credits=c.credits,
            program_id=c.program_id,
            school_id=school_id,
            school_name=school_name,
        )
        for c, school_id, school_name in rows
    ]


@router.post("/courses", response_model=CourseOut, status_code=status.HTTP_201_CREATED)
async def create_course(payload: CourseCreate, db: AsyncSession = Depends(get_db)):
    prog = await db.execute(select(Program).where(Program.id == payload.program_id))
    if prog.scalar_one_or_none() is None:
        raise HTTPException(status_code=400, detail="Program does not exist")

    existing = await db.execute(select(Course).where(Course.code == payload.code))
    if existing.scalar_one_or_none():
        raise HTTPException(status_code=400, detail="Course code already exists")

    obj = Course(
        code=payload.code,
        title=payload.title,
        credits=payload.credits,
        program_id=payload.program_id,
    )
    db.add(obj)
    await db.commit()
    await db.refresh(obj)
    return obj


@router.put("/courses/{course_id}", response_model=CourseOut)
async def update_course(course_id: int, payload: CourseUpdate, db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(Course).where(Course.id == course_id))
    obj = result.scalar_one_or_none()
    if not obj:
        raise HTTPException(status_code=404, detail="Course not found")

    data = payload.model_dump(exclude_unset=True)
    if "program_id" in data:
        prog = await db.execute(select(Program).where(Program.id == data["program_id"]))
        if prog.scalar_one_or_none() is None:
            raise HTTPException(status_code=400, detail="Program does not exist")

    for k, v in data.items():
        setattr(obj, k, v)

    await db.commit()
    await db.refresh(obj)
    return obj


@router.delete("/courses/{course_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_course(course_id: int, db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(Course).where(Course.id == course_id))
    obj = result.scalar_one_or_none()
    if not obj:
        raise HTTPException(status_code=404, detail="Course not found")

    await db.delete(obj)
    await db.commit()
    return None


# Students
@router.get("/students", response_model=list[StudentOut])
async def list_students(db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(Student).order_by(Student.full_name))
    return result.scalars().all()


@router.post("/students", response_model=StudentOut, status_code=status.HTTP_201_CREATED)
async def create_student(payload: StudentCreate, db: AsyncSession = Depends(get_db)):
    prog = await db.execute(select(Program).where(Program.id == payload.program_id))
    if prog.scalar_one_or_none() is None:
        raise HTTPException(status_code=400, detail="Program does not exist")

    existing = await db.execute(
        select(Student).where((Student.student_id == payload.student_id) | (Student.email == payload.email))
    )
    if existing.scalar_one_or_none():
        raise HTTPException(status_code=400, detail="Student ID or email already exists")

    obj = Student(
        student_id=payload.student_id,
        full_name=payload.full_name,
        email=payload.email,
        status=payload.status,
        program_id=payload.program_id,
    )
    db.add(obj)
    await db.commit()
    await db.refresh(obj)
    return obj


@router.put("/students/{student_id}", response_model=StudentOut)
async def update_student(student_id: int, payload: StudentUpdate, db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(Student).where(Student.id == student_id))
    obj = result.scalar_one_or_none()
    if not obj:
        raise HTTPException(status_code=404, detail="Student not found")

    data = payload.model_dump(exclude_unset=True)
    if "program_id" in data:
        prog = await db.execute(select(Program).where(Program.id == data["program_id"]))
        if prog.scalar_one_or_none() is None:
            raise HTTPException(status_code=400, detail="Program does not exist")

    for k, v in data.items():
        setattr(obj, k, v)

    await db.commit()
    await db.refresh(obj)
    return obj


@router.delete("/students/{student_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_student(student_id: int, db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(Student).where(Student.id == student_id))
    obj = result.scalar_one_or_none()
    if not obj:
        raise HTTPException(status_code=404, detail="Student not found")

    await db.delete(obj)
    await db.commit()
    return None

