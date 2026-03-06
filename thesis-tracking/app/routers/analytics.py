"""Analytics endpoints: overview, advisor performance, program performance."""

from fastapi import APIRouter, Depends

from app.analytics.queries import (
    get_advisor_performance,
    get_overview,
    get_program_performance,
)
from app.core.dependencies import CurrentAdmin, DbSession, TenantId
from app.schemas import (
    AdvisorPerformanceItem,
    AdvisorPerformanceResponse,
    AnalyticsOverview,
    ProgramPerformanceItem,
    ProgramPerformanceResponse,
)

router = APIRouter()


@router.get("/overview", response_model=AnalyticsOverview)
async def analytics_overview(
    db: DbSession,
    _: CurrentAdmin,
    tenant_id: TenantId,
) -> AnalyticsOverview:
    data = await get_overview(db, tenant_id)
    return AnalyticsOverview(
        total_graduates=data["total_graduates"],
        total_theses=data["total_theses"],
        theses_by_type=data["theses_by_type"],
        theses_by_year=data["theses_by_year"],
    )


@router.get("/advisor-performance", response_model=AdvisorPerformanceResponse)
async def advisor_performance(
    db: DbSession,
    _: CurrentAdmin,
    tenant_id: TenantId,
) -> AdvisorPerformanceResponse:
    items = await get_advisor_performance(db, tenant_id)
    return AdvisorPerformanceResponse(
        items=[AdvisorPerformanceItem(**x) for x in items]
    )


@router.get("/program-performance", response_model=ProgramPerformanceResponse)
async def program_performance(
    db: DbSession,
    _: CurrentAdmin,
    tenant_id: TenantId,
) -> ProgramPerformanceResponse:
    items = await get_program_performance(db, tenant_id)
    return ProgramPerformanceResponse(
        items=[ProgramPerformanceItem(**x) for x in items]
    )
