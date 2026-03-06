"""Analytics queries: overview, advisor performance, program performance.

All queries are tenant-scoped (tenant_id = default 1).
"""

from datetime import datetime

from sqlalchemy import case, func, select
from sqlalchemy.ext.asyncio import AsyncSession

from app.models import PersonEducation, Thesis, ThesisType


async def get_overview(db: AsyncSession, tenant_id: int) -> dict:
    """Aggregate totals, theses by type, and theses by last 10 years."""
    # Total graduates: distinct persons with at least one thesis
    grad_subq = (
        select(Thesis.person_id)
        .where(Thesis.tenant_id == tenant_id)
        .distinct()
    )
    total_graduates_result = await db.execute(
        select(func.count()).select_from(grad_subq.subquery())
    )
    total_graduates = total_graduates_result.scalar() or 0

    # Total theses (all statuses)
    total_theses_result = await db.execute(
        select(func.count()).select_from(Thesis).where(Thesis.tenant_id == tenant_id)
    )
    total_theses = total_theses_result.scalar() or 0

    # Theses by type
    type_result = await db.execute(
        select(Thesis.thesis_type, func.count(Thesis.id))
        .where(Thesis.tenant_id == tenant_id)
        .group_by(Thesis.thesis_type)
    )
    theses_by_type = {row[0].value: row[1] for row in type_result.all()}
    # Ensure both keys exist
    theses_by_type.setdefault(ThesisType.MASTER.value, 0)
    theses_by_type.setdefault(ThesisType.PHD.value, 0)

    # Theses by year (last 10 years)
    current_year = datetime.utcnow().year
    start_year = current_year - 9
    year_result = await db.execute(
        select(Thesis.year, func.count(Thesis.id))
        .where(
            Thesis.tenant_id == tenant_id,
            Thesis.year >= start_year,
            Thesis.year <= current_year,
        )
        .group_by(Thesis.year)
        .order_by(Thesis.year)
    )
    year_counts = {row[0]: row[1] for row in year_result.all()}
    theses_by_year = [
        {"year": y, "count": year_counts.get(y, 0)}
        for y in range(start_year, current_year + 1)
    ]

    return {
        "total_graduates": total_graduates,
        "total_theses": total_theses,
        "theses_by_type": theses_by_type,
        "theses_by_year": theses_by_year,
    }


async def get_advisor_performance(db: AsyncSession, tenant_id: int) -> list[dict]:
    """Per-advisor: total theses, master count, PhD count."""
    from app.models import Advisor

    master_count = func.sum(case((Thesis.thesis_type == ThesisType.MASTER, 1), else_=0))
    phd_count = func.sum(case((Thesis.thesis_type == ThesisType.PHD, 1), else_=0))
    stmt = (
        select(
            Advisor.full_name,
            func.count(Thesis.id).label("total_theses"),
            master_count.label("master_count"),
            phd_count.label("phd_count"),
        )
        .join(Thesis, Thesis.advisor_id == Advisor.id)
        .where(Advisor.tenant_id == tenant_id, Thesis.tenant_id == tenant_id)
        .group_by(Advisor.id, Advisor.full_name)
        .order_by(func.count(Thesis.id).desc())
    )
    result = await db.execute(stmt)
    rows = result.all()
    return [
        {
            "advisor_name": r.full_name,
            "total_theses": r.total_theses or 0,
            "master_count": int(r.master_count or 0),
            "phd_count": int(r.phd_count or 0),
        }
        for r in rows
    ]


async def get_program_performance(db: AsyncSession, tenant_id: int) -> list[dict]:
    """Per-program: total theses, avg GPA, graduation count."""
    from app.models import Program

    thesis_counts = (
        select(Thesis.program_id, func.count(Thesis.id).label("total_theses"))
        .where(Thesis.tenant_id == tenant_id)
        .group_by(Thesis.program_id)
    ).subquery()

    gpa_agg = (
        select(
            PersonEducation.program_id,
            func.avg(PersonEducation.gpa).label("avg_gpa"),
            func.count(PersonEducation.id).label("graduation_count"),
        )
        .group_by(PersonEducation.program_id)
    ).subquery()

    stmt = (
        select(
            Program.name,
            func.coalesce(thesis_counts.c.total_theses, 0).label("total_theses"),
            gpa_agg.c.avg_gpa,
            func.coalesce(gpa_agg.c.graduation_count, 0).label("graduation_count"),
        )
        .select_from(Program)
        .outerjoin(thesis_counts, thesis_counts.c.program_id == Program.id)
        .outerjoin(gpa_agg, gpa_agg.c.program_id == Program.id)
        .where(Program.tenant_id == tenant_id)
        .order_by(Program.name)
    )
    result = await db.execute(stmt)
    rows = result.all()
    return [
        {
            "program_name": r.name,
            "total_theses": r.total_theses or 0,
            "avg_gpa": float(r.avg_gpa) if r.avg_gpa is not None else None,
            "graduation_count": r.graduation_count or 0,
        }
        for r in rows
    ]
