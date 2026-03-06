"""Advisors CRUD. All create operations assign default tenant_id."""

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import func, select
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.dependencies import CurrentAdmin, DbSession, Pagination, TenantId
from app.models import Advisor, University
from app.schemas import (
    AdvisorCreate,
    AdvisorResponse,
    AdvisorUpdate,
    PaginatedResponse,
)

router = APIRouter()


@router.get("", response_model=PaginatedResponse)
async def list_advisors(
    db: DbSession,
    _: CurrentAdmin,
    tenant_id: TenantId,
    pagination: Pagination,
) -> PaginatedResponse:
    result = await db.execute(
        select(func.count()).select_from(Advisor).where(Advisor.tenant_id == tenant_id)
    )
    total = result.scalar() or 0
    q = (
        select(Advisor)
        .where(Advisor.tenant_id == tenant_id)
        .order_by(Advisor.id)
        .offset(pagination.skip)
        .limit(pagination.limit)
    )
    result = await db.execute(q)
    items = list(result.scalars().all())
    return PaginatedResponse(
        items=[AdvisorResponse.model_validate(a) for a in items],
        total=total,
        skip=pagination.skip,
        limit=pagination.limit,
    )


@router.get("/{advisor_id}", response_model=AdvisorResponse)
async def get_advisor(
    advisor_id: int,
    db: DbSession,
    _: CurrentAdmin,
    tenant_id: TenantId,
) -> AdvisorResponse:
    result = await db.execute(
        select(Advisor).where(
            Advisor.id == advisor_id,
            Advisor.tenant_id == tenant_id,
        )
    )
    advisor = result.scalar_one_or_none()
    if not advisor:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Advisor not found")
    return AdvisorResponse.model_validate(advisor)


@router.post("", response_model=AdvisorResponse, status_code=status.HTTP_201_CREATED)
async def create_advisor(
    payload: AdvisorCreate,
    db: DbSession,
    _: CurrentAdmin,
    tenant_id: TenantId,
) -> AdvisorResponse:
    uv = await db.execute(
        select(University).where(
            University.id == payload.university_id,
            University.tenant_id == tenant_id,
        )
    )
    if not uv.scalar_one_or_none():
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="University not found")
    advisor = Advisor(tenant_id=tenant_id, **payload.model_dump())
    db.add(advisor)
    await db.flush()
    await db.refresh(advisor)
    return AdvisorResponse.model_validate(advisor)


@router.patch("/{advisor_id}", response_model=AdvisorResponse)
async def update_advisor(
    advisor_id: int,
    payload: AdvisorUpdate,
    db: DbSession,
    _: CurrentAdmin,
    tenant_id: TenantId,
) -> AdvisorResponse:
    result = await db.execute(
        select(Advisor).where(
            Advisor.id == advisor_id,
            Advisor.tenant_id == tenant_id,
        )
    )
    advisor = result.scalar_one_or_none()
    if not advisor:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Advisor not found")
    data = payload.model_dump(exclude_unset=True)
    if "university_id" in data:
        uv = await db.execute(
            select(University).where(
                University.id == data["university_id"],
                University.tenant_id == tenant_id,
            )
        )
        if not uv.scalar_one_or_none():
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="University not found")
    for k, v in data.items():
        setattr(advisor, k, v)
    await db.flush()
    await db.refresh(advisor)
    return AdvisorResponse.model_validate(advisor)


@router.delete("/{advisor_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_advisor(
    advisor_id: int,
    db: DbSession,
    _: CurrentAdmin,
    tenant_id: TenantId,
) -> None:
    result = await db.execute(
        select(Advisor).where(
            Advisor.id == advisor_id,
            Advisor.tenant_id == tenant_id,
        )
    )
    advisor = result.scalar_one_or_none()
    if not advisor:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Advisor not found")
    await db.delete(advisor)
