"""Theses CRUD. All create operations assign default tenant_id."""

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import func, select
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import selectinload

from app.core.dependencies import CurrentAdmin, DbSession, Pagination, TenantId
from app.models import Advisor, Person, Program, Thesis, ThesisKeyword, ThesisType
from app.schemas import (
    PaginatedResponse,
    ThesisCreate,
    ThesisResponse,
    ThesisResponseWithRelations,
    ThesisUpdate,
)
from app.schemas import ThesisTypeEnum

router = APIRouter()


def _thesis_type_to_model(value: ThesisTypeEnum) -> ThesisType:
    return ThesisType(value.value)


async def _validate_thesis_fks(
    db: AsyncSession,
    tenant_id: int,
    *,
    person_id: int | None = None,
    program_id: int | None = None,
    advisor_id: int | None = None,
    co_advisor_id: int | None = None,
) -> None:
    """Raise 404 if any of the given IDs are missing or not in tenant."""
    if person_id is not None:
        r = await db.execute(
            select(Person).where(
                Person.id == person_id,
                Person.tenant_id == tenant_id,
            )
        )
        if not r.scalar_one_or_none():
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Person not found")
    if program_id is not None:
        r = await db.execute(
            select(Program).where(
                Program.id == program_id,
                Program.tenant_id == tenant_id,
            )
        )
        if not r.scalar_one_or_none():
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Program not found")
    if advisor_id is not None:
        r = await db.execute(
            select(Advisor).where(
                Advisor.id == advisor_id,
                Advisor.tenant_id == tenant_id,
            )
        )
        if not r.scalar_one_or_none():
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Advisor not found")
    if co_advisor_id is not None:
        r = await db.execute(
            select(Advisor).where(
                Advisor.id == co_advisor_id,
                Advisor.tenant_id == tenant_id,
            )
        )
        if not r.scalar_one_or_none():
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND, detail="Co-advisor not found"
            )


@router.get("", response_model=PaginatedResponse)
async def list_theses(
    db: DbSession,
    _: CurrentAdmin,
    tenant_id: TenantId,
    pagination: Pagination,
) -> PaginatedResponse:
    result = await db.execute(
        select(func.count()).select_from(Thesis).where(Thesis.tenant_id == tenant_id)
    )
    total = result.scalar() or 0
    q = (
        select(Thesis)
        .where(Thesis.tenant_id == tenant_id)
        .order_by(Thesis.year.desc(), Thesis.id)
        .offset(pagination.skip)
        .limit(pagination.limit)
    )
    result = await db.execute(q)
    items = list(result.scalars().all())
    return PaginatedResponse(
        items=[ThesisResponse.model_validate(t) for t in items],
        total=total,
        skip=pagination.skip,
        limit=pagination.limit,
    )


@router.get("/{thesis_id}", response_model=ThesisResponseWithRelations)
async def get_thesis(
    thesis_id: int,
    db: DbSession,
    _: CurrentAdmin,
    tenant_id: TenantId,
) -> ThesisResponseWithRelations:
    result = await db.execute(
        select(Thesis)
        .where(
            Thesis.id == thesis_id,
            Thesis.tenant_id == tenant_id,
        )
        .options(
            selectinload(Thesis.person),
            selectinload(Thesis.program),
            selectinload(Thesis.advisor),
            selectinload(Thesis.co_advisor),
            selectinload(Thesis.thesis_keywords).selectinload(ThesisKeyword.keyword),
        )
    )
    thesis = result.scalar_one_or_none()
    if not thesis:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Thesis not found")
    from app.schemas import AdvisorResponse, KeywordResponse, PersonResponse, ProgramResponse

    kw_list = [
        KeywordResponse.model_validate(tk.keyword)
        for tk in thesis.thesis_keywords
    ]
    return ThesisResponseWithRelations(
        **ThesisResponse.model_validate(thesis).model_dump(),
        person=PersonResponse.model_validate(thesis.person) if thesis.person else None,
        program=ProgramResponse.model_validate(thesis.program) if thesis.program else None,
        advisor=AdvisorResponse.model_validate(thesis.advisor) if thesis.advisor else None,
        co_advisor=(
            AdvisorResponse.model_validate(thesis.co_advisor) if thesis.co_advisor else None
        ),
        keywords=kw_list,
    )


@router.post("", response_model=ThesisResponse, status_code=status.HTTP_201_CREATED)
async def create_thesis(
    payload: ThesisCreate,
    db: DbSession,
    _: CurrentAdmin,
    tenant_id: TenantId,
) -> ThesisResponse:
    await _validate_thesis_fks(
        db,
        tenant_id,
        person_id=payload.person_id,
        program_id=payload.program_id,
        advisor_id=payload.advisor_id,
        co_advisor_id=payload.co_advisor_id,
    )
    data = payload.model_dump()
    data["thesis_type"] = _thesis_type_to_model(payload.thesis_type)
    thesis = Thesis(tenant_id=tenant_id, **data)
    db.add(thesis)
    await db.flush()
    await db.refresh(thesis)
    return ThesisResponse.model_validate(thesis)


@router.patch("/{thesis_id}", response_model=ThesisResponse)
async def update_thesis(
    thesis_id: int,
    payload: ThesisUpdate,
    db: DbSession,
    _: CurrentAdmin,
    tenant_id: TenantId,
) -> ThesisResponse:
    result = await db.execute(
        select(Thesis).where(
            Thesis.id == thesis_id,
            Thesis.tenant_id == tenant_id,
        )
    )
    thesis = result.scalar_one_or_none()
    if not thesis:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Thesis not found")
    data = payload.model_dump(exclude_unset=True)
    if "thesis_type" in data and data["thesis_type"] is not None:
        data["thesis_type"] = _thesis_type_to_model(data["thesis_type"])
    if any(k in data for k in ("person_id", "program_id", "advisor_id", "co_advisor_id")):
        await _validate_thesis_fks(
            db,
            tenant_id,
            person_id=data.get("person_id", thesis.person_id),
            program_id=data.get("program_id", thesis.program_id),
            advisor_id=data.get("advisor_id", thesis.advisor_id),
            co_advisor_id=data.get("co_advisor_id") or thesis.co_advisor_id,
        )
    for k, v in data.items():
        setattr(thesis, k, v)
    await db.flush()
    await db.refresh(thesis)
    return ThesisResponse.model_validate(thesis)


@router.delete("/{thesis_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_thesis(
    thesis_id: int,
    db: DbSession,
    _: CurrentAdmin,
    tenant_id: TenantId,
) -> None:
    result = await db.execute(
        select(Thesis).where(
            Thesis.id == thesis_id,
            Thesis.tenant_id == tenant_id,
        )
    )
    thesis = result.scalar_one_or_none()
    if not thesis:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Thesis not found")
    await db.delete(thesis)
