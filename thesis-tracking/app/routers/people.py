"""People and person_education CRUD. All create operations assign default tenant_id."""

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import func, select
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.dependencies import CurrentAdmin, DbSession, Pagination, TenantId
from app.models import Person, PersonEducation, Program
from app.schemas import (
    PaginatedResponse,
    PersonCreate,
    PersonEducationCreate,
    PersonEducationResponse,
    PersonEducationUpdate,
    PersonResponse,
    PersonUpdate,
)

router = APIRouter()


# ---------- People ----------


@router.get("", response_model=PaginatedResponse)
async def list_people(
    db: DbSession,
    _: CurrentAdmin,
    tenant_id: TenantId,
    pagination: Pagination,
) -> PaginatedResponse:
    result = await db.execute(
        select(func.count()).select_from(Person).where(Person.tenant_id == tenant_id)
    )
    total = result.scalar() or 0
    q = (
        select(Person)
        .where(Person.tenant_id == tenant_id)
        .order_by(Person.id)
        .offset(pagination.skip)
        .limit(pagination.limit)
    )
    result = await db.execute(q)
    items = list(result.scalars().all())
    return PaginatedResponse(
        items=[PersonResponse.model_validate(p) for p in items],
        total=total,
        skip=pagination.skip,
        limit=pagination.limit,
    )


@router.get("/{person_id}", response_model=PersonResponse)
async def get_person(
    person_id: int,
    db: DbSession,
    _: CurrentAdmin,
    tenant_id: TenantId,
) -> PersonResponse:
    result = await db.execute(
        select(Person).where(
            Person.id == person_id,
            Person.tenant_id == tenant_id,
        )
    )
    person = result.scalar_one_or_none()
    if not person:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Person not found")
    return PersonResponse.model_validate(person)


@router.post("", response_model=PersonResponse, status_code=status.HTTP_201_CREATED)
async def create_person(
    payload: PersonCreate,
    db: DbSession,
    _: CurrentAdmin,
    tenant_id: TenantId,
) -> PersonResponse:
    person = Person(tenant_id=tenant_id, **payload.model_dump())
    db.add(person)
    await db.flush()
    await db.refresh(person)
    return PersonResponse.model_validate(person)


@router.patch("/{person_id}", response_model=PersonResponse)
async def update_person(
    person_id: int,
    payload: PersonUpdate,
    db: DbSession,
    _: CurrentAdmin,
    tenant_id: TenantId,
) -> PersonResponse:
    result = await db.execute(
        select(Person).where(
            Person.id == person_id,
            Person.tenant_id == tenant_id,
        )
    )
    person = result.scalar_one_or_none()
    if not person:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Person not found")
    data = payload.model_dump(exclude_unset=True)
    for k, v in data.items():
        setattr(person, k, v)
    await db.flush()
    await db.refresh(person)
    return PersonResponse.model_validate(person)


@router.delete("/{person_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_person(
    person_id: int,
    db: DbSession,
    _: CurrentAdmin,
    tenant_id: TenantId,
) -> None:
    result = await db.execute(
        select(Person).where(
            Person.id == person_id,
            Person.tenant_id == tenant_id,
        )
    )
    person = result.scalar_one_or_none()
    if not person:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Person not found")
    await db.delete(person)


# ---------- Person Education ----------


@router.get("/{person_id}/education", response_model=list[PersonEducationResponse])
async def list_person_education(
    person_id: int,
    db: DbSession,
    _: CurrentAdmin,
    tenant_id: TenantId,
) -> list[PersonEducationResponse]:
    result = await db.execute(
        select(Person).where(
            Person.id == person_id,
            Person.tenant_id == tenant_id,
        )
    )
    if not result.scalar_one_or_none():
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Person not found")
    result = await db.execute(
        select(PersonEducation).where(PersonEducation.person_id == person_id)
    )
    items = list(result.scalars().all())
    return [PersonEducationResponse.model_validate(e) for e in items]


@router.post(
    "/{person_id}/education",
    response_model=PersonEducationResponse,
    status_code=status.HTTP_201_CREATED,
)
async def add_person_education(
    person_id: int,
    payload: PersonEducationCreate,
    db: DbSession,
    _: CurrentAdmin,
    tenant_id: TenantId,
) -> PersonEducationResponse:
    if payload.person_id != person_id:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="person_id in body must match path",
        )
    # Ensure person exists and belongs to tenant
    result = await db.execute(
        select(Person).where(
            Person.id == person_id,
            Person.tenant_id == tenant_id,
        )
    )
    if not result.scalar_one_or_none():
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Person not found")
    # Program must exist in tenant
    prog = await db.execute(
        select(Program).where(
            Program.id == payload.program_id,
            Program.tenant_id == tenant_id,
        )
    )
    if not prog.scalar_one_or_none():
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Program not found")
    pe = PersonEducation(**payload.model_dump())
    db.add(pe)
    await db.flush()
    await db.refresh(pe)
    return PersonEducationResponse.model_validate(pe)


@router.patch(
    "/{person_id}/education/{education_id}",
    response_model=PersonEducationResponse,
)
async def update_person_education(
    person_id: int,
    education_id: int,
    payload: PersonEducationUpdate,
    db: DbSession,
    _: CurrentAdmin,
    tenant_id: TenantId,
) -> PersonEducationResponse:
    result = await db.execute(
        select(PersonEducation).where(
            PersonEducation.id == education_id,
            PersonEducation.person_id == person_id,
        )
    )
    pe = result.scalar_one_or_none()
    if not pe:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Education record not found")
    # Ensure person belongs to tenant
    p = await db.execute(
        select(Person).where(
            Person.id == person_id,
            Person.tenant_id == tenant_id,
        )
    )
    if not p.scalar_one_or_none():
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Person not found")
    data = payload.model_dump(exclude_unset=True)
    if "program_id" in data:
        prog = await db.execute(
            select(Program).where(
                Program.id == data["program_id"],
                Program.tenant_id == tenant_id,
            )
        )
        if not prog.scalar_one_or_none():
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Program not found")
    for k, v in data.items():
        setattr(pe, k, v)
    await db.flush()
    await db.refresh(pe)
    return PersonEducationResponse.model_validate(pe)


@router.delete(
    "/{person_id}/education/{education_id}",
    status_code=status.HTTP_204_NO_CONTENT,
)
async def delete_person_education(
    person_id: int,
    education_id: int,
    db: DbSession,
    _: CurrentAdmin,
    tenant_id: TenantId,
) -> None:
    result = await db.execute(
        select(PersonEducation).where(
            PersonEducation.id == education_id,
            PersonEducation.person_id == person_id,
        )
    )
    pe = result.scalar_one_or_none()
    if not pe:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Education record not found")
    p = await db.execute(
        select(Person).where(
            Person.id == person_id,
            Person.tenant_id == tenant_id,
        )
    )
    if not p.scalar_one_or_none():
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Person not found")
    await db.delete(pe)
