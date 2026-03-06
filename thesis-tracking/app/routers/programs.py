"""Programs CRUD. All create operations assign default tenant_id."""

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import func, select
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.dependencies import CurrentAdmin, DbSession, Pagination, TenantId
from app.models import DegreeType, Program, ProgramLevel, University
from app.schemas import (
    PaginatedResponse,
    ProgramCreate,
    ProgramResponse,
    ProgramUpdate,
)
from app.schemas import DegreeTypeEnum, ProgramLevelEnum

router = APIRouter()


def _level_to_model(value: ProgramLevelEnum):
    return ProgramLevel(value.value)


def _degree_type_to_model(value: DegreeTypeEnum | None):
    return DegreeType(value.value) if value else None


@router.get("", response_model=PaginatedResponse)
async def list_programs(
    db: DbSession,
    _: CurrentAdmin,
    tenant_id: TenantId,
    pagination: Pagination,
) -> PaginatedResponse:
    result = await db.execute(
        select(func.count()).select_from(Program).where(Program.tenant_id == tenant_id)
    )
    total = result.scalar() or 0
    q = (
        select(Program)
        .where(Program.tenant_id == tenant_id)
        .order_by(Program.id)
        .offset(pagination.skip)
        .limit(pagination.limit)
    )
    result = await db.execute(q)
    items = list(result.scalars().all())
    return PaginatedResponse(
        items=[ProgramResponse.model_validate(p) for p in items],
        total=total,
        skip=pagination.skip,
        limit=pagination.limit,
    )


@router.get("/{program_id}", response_model=ProgramResponse)
async def get_program(
    program_id: int,
    db: DbSession,
    _: CurrentAdmin,
    tenant_id: TenantId,
) -> ProgramResponse:
    result = await db.execute(
        select(Program).where(
            Program.id == program_id,
            Program.tenant_id == tenant_id,
        )
    )
    program = result.scalar_one_or_none()
    if not program:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Program not found")
    return ProgramResponse.model_validate(program)


@router.post("", response_model=ProgramResponse, status_code=status.HTTP_201_CREATED)
async def create_program(
    payload: ProgramCreate,
    db: DbSession,
    _: CurrentAdmin,
    tenant_id: TenantId,
) -> ProgramResponse:
    # Validate university exists and belongs to tenant
    uv = await db.execute(
        select(University).where(
            University.id == payload.university_id,
            University.tenant_id == tenant_id,
        )
    )
    if not uv.scalar_one_or_none():
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="University not found")
    data = payload.model_dump()
    data["level"] = _level_to_model(payload.level)
    data["degree_type"] = _degree_type_to_model(payload.degree_type)
    program = Program(tenant_id=tenant_id, **data)
    db.add(program)
    await db.flush()
    await db.refresh(program)
    return ProgramResponse.model_validate(program)


@router.patch("/{program_id}", response_model=ProgramResponse)
async def update_program(
    program_id: int,
    payload: ProgramUpdate,
    db: DbSession,
    _: CurrentAdmin,
    tenant_id: TenantId,
) -> ProgramResponse:
    result = await db.execute(
        select(Program).where(
            Program.id == program_id,
            Program.tenant_id == tenant_id,
        )
    )
    program = result.scalar_one_or_none()
    if not program:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Program not found")
    data = payload.model_dump(exclude_unset=True)
    if "level" in data and data["level"] is not None:
        data["level"] = _level_to_model(data["level"])
    if "degree_type" in data and data["degree_type"] is not None:
        data["degree_type"] = _degree_type_to_model(data["degree_type"])
    for k, v in data.items():
        setattr(program, k, v)
    await db.flush()
    await db.refresh(program)
    return ProgramResponse.model_validate(program)


@router.delete("/{program_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_program(
    program_id: int,
    db: DbSession,
    _: CurrentAdmin,
    tenant_id: TenantId,
) -> None:
    result = await db.execute(
        select(Program).where(
            Program.id == program_id,
            Program.tenant_id == tenant_id,
        )
    )
    program = result.scalar_one_or_none()
    if not program:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Program not found")
    await db.delete(program)
