"""Universities CRUD. All create operations assign default tenant_id."""

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import func, select
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.dependencies import CurrentAdmin, DbSession, Pagination, TenantId
from app.models import University
from app.schemas import (
    PaginatedResponse,
    UniversityCreate,
    UniversityResponse,
    UniversityUpdate,
)

router = APIRouter()


@router.get("", response_model=PaginatedResponse)
async def list_universities(
    db: DbSession,
    _: CurrentAdmin,
    tenant_id: TenantId,
    pagination: Pagination,
) -> PaginatedResponse:
    result = await db.execute(
        select(func.count()).select_from(University).where(University.tenant_id == tenant_id)
    )
    total = result.scalar() or 0
    q = (
        select(University)
        .where(University.tenant_id == tenant_id)
        .order_by(University.id)
        .offset(pagination.skip)
        .limit(pagination.limit)
    )
    result = await db.execute(q)
    items = list(result.scalars().all())
    return PaginatedResponse(
        items=[UniversityResponse.model_validate(u) for u in items],
        total=total,
        skip=pagination.skip,
        limit=pagination.limit,
    )


@router.get("/{university_id}", response_model=UniversityResponse)
async def get_university(
    university_id: int,
    db: DbSession,
    _: CurrentAdmin,
    tenant_id: TenantId,
) -> UniversityResponse:
    result = await db.execute(
        select(University).where(
            University.id == university_id,
            University.tenant_id == tenant_id,
        )
    )
    university = result.scalar_one_or_none()
    if not university:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="University not found")
    return UniversityResponse.model_validate(university)


@router.post("", response_model=UniversityResponse, status_code=status.HTTP_201_CREATED)
async def create_university(
    payload: UniversityCreate,
    db: DbSession,
    _: CurrentAdmin,
    tenant_id: TenantId,
) -> UniversityResponse:
    university = University(tenant_id=tenant_id, **payload.model_dump())
    db.add(university)
    await db.flush()
    await db.refresh(university)
    return UniversityResponse.model_validate(university)


@router.patch("/{university_id}", response_model=UniversityResponse)
async def update_university(
    university_id: int,
    payload: UniversityUpdate,
    db: DbSession,
    _: CurrentAdmin,
    tenant_id: TenantId,
) -> UniversityResponse:
    result = await db.execute(
        select(University).where(
            University.id == university_id,
            University.tenant_id == tenant_id,
        )
    )
    university = result.scalar_one_or_none()
    if not university:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="University not found")
    data = payload.model_dump(exclude_unset=True)
    for k, v in data.items():
        setattr(university, k, v)
    await db.flush()
    await db.refresh(university)
    return UniversityResponse.model_validate(university)


@router.delete("/{university_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_university(
    university_id: int,
    db: DbSession,
    _: CurrentAdmin,
    tenant_id: TenantId,
) -> None:
    result = await db.execute(
        select(University).where(
            University.id == university_id,
            University.tenant_id == tenant_id,
        )
    )
    university = result.scalar_one_or_none()
    if not university:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="University not found")
    await db.delete(university)
