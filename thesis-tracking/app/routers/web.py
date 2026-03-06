"""Server-rendered web UI: login, dashboard, graduate list/add. Session-based auth."""

from typing import Annotated

from fastapi import APIRouter, Form, Request
from fastapi.responses import HTMLResponse, RedirectResponse
from fastapi.templating import Jinja2Templates
from sqlalchemy import or_, select, func
from sqlalchemy.orm import selectinload

from app.core.dependencies import DbSession, TenantId
from app.core.paths import TEMPLATES_DIR
from app.core.security import create_access_token, verify_password
from app.core.web_auth import (
    ROLES_CAN_EDIT_GRADUATES,
    get_web_user,
    require_web_user,
    require_web_role,
)
from app.models import (
    Admin,
    Advisor,
    Person,
    PersonEducation,
    Program,
    ProgramLevel,
    Thesis,
    ThesisType,
)

router = APIRouter()

# Templates: single source of truth from app/core/paths.py
templates = Jinja2Templates(directory=str(TEMPLATES_DIR))


# ---------- Entry ----------


@router.get("", include_in_schema=False)
async def web_index(request: Request):
    """Redirect /web to dashboard or login."""
    if get_web_user(request):
        return RedirectResponse(url="/web/dashboard", status_code=302)
    return RedirectResponse(url="/web/login", status_code=302)


# ---------- Login ----------


@router.get("/login", response_class=HTMLResponse)
async def login_page(request: Request):
    if get_web_user(request):
        return RedirectResponse(url="/web/dashboard", status_code=302)
    return templates.TemplateResponse("login.html", {"request": request})


@router.post("/login")
async def login_submit(
    request: Request,
    username: Annotated[str, Form()],
    password: Annotated[str, Form()],
    db: DbSession,
):
    result = await db.execute(select(Admin).where(Admin.username == username))
    admin = result.scalar_one_or_none()
    if not admin or not verify_password(password, admin.hashed_password):
        return templates.TemplateResponse(
            "login.html",
            {"request": request, "error": "Invalid username or password"},
            status_code=401,
        )
    token = create_access_token(admin.username)
    request.session["user"] = {
        "username": admin.username,
        "role": getattr(admin, "role", "admin"),
        "token": token,
    }
    return RedirectResponse(url="/web/dashboard", status_code=302)


@router.post("/logout")
async def logout(request: Request):
    request.session.clear()
    return RedirectResponse(url="/web/login", status_code=302)


# ---------- Dashboard ----------


@router.get("/dashboard", response_class=HTMLResponse)
async def dashboard(request: Request):
    user = require_web_user(request)
    if isinstance(user, RedirectResponse):
        return user
    return templates.TemplateResponse(
        "dashboard.html",
        {
            "request": request,
            "username": user["username"],
            "role": user.get("role", "admin"),
            "can_edit": user.get("role") in ROLES_CAN_EDIT_GRADUATES,
        },
    )


# ---------- Graduate list ----------


@router.get("/graduates", response_class=HTMLResponse)
async def graduates_list(
    request: Request,
    db: DbSession,
    tenant_id: TenantId,
    skip: int = 0,
    limit: int = 20,
    q: str = "",
    program: str = "",
    year: str = "",
):
    user = require_web_user(request)
    if isinstance(user, RedirectResponse):
        return user

    base_filters = [Person.tenant_id == tenant_id]
    if q and q.strip():
        base_filters.append(Person.full_name.ilike(f"%{q.strip()}%"))
    if program and program.strip():
        sub = select(PersonEducation.person_id).join(Program).where(Program.name.ilike(f"%{program.strip()}%"))
        base_filters.append(Person.id.in_(sub))
    if year and year.strip():
        try:
            y = int(year.strip())
            sub_ed = select(PersonEducation.person_id).where(PersonEducation.graduation_year == y)
            sub_th = select(Thesis.person_id).where(Thesis.year == y)
            base_filters.append(or_(Person.id.in_(sub_ed), Person.id.in_(sub_th)))
        except ValueError:
            pass

    base = (
        select(Person)
        .where(*base_filters)
        .options(selectinload(Person.educations).selectinload(PersonEducation.program))
    )
    count_q = select(func.count()).select_from(select(Person.id).where(*base_filters).subquery())
    total_result = await db.execute(count_q)
    total = total_result.scalar() or 0

    base = base.order_by(Person.id.desc()).offset(skip).limit(limit)
    result = await db.execute(base)
    graduates = list(result.scalars().all())

    def first_program_year(p):
        if p.educations:
            e = p.educations[0]
            return (e.program.name if e.program else None, e.graduation_year)
        return (None, None)

    rows = []
    for p in graduates:
        prog_name, grad_year = first_program_year(p)
        rows.append({
            "id": p.id,
            "full_name": p.full_name or f"Person #{p.id}",
            "birth_year": p.birth_year,
            "orcid": p.orcid,
            "program": prog_name,
            "year": grad_year,
        })

    return templates.TemplateResponse(
        "graduates_list.html",
        {
            "request": request,
            "username": user["username"],
            "role": user.get("role", "admin"),
            "graduates": rows,
            "total": total,
            "skip": skip,
            "limit": limit,
            "q": q,
            "program": program,
            "year": year,
            "can_edit": user.get("role") in ROLES_CAN_EDIT_GRADUATES,
        },
    )


# ---------- Add graduate (Assistant & Admin only) ----------


@router.get("/graduates/add", response_class=HTMLResponse)
async def add_graduate_form(request: Request, db: DbSession, tenant_id: TenantId):
    user = require_web_role(request, ROLES_CAN_EDIT_GRADUATES)
    if isinstance(user, RedirectResponse):
        return user

    result = await db.execute(select(Program).where(Program.tenant_id == tenant_id).order_by(Program.name))
    programs = list(result.scalars().all())

    return templates.TemplateResponse(
        "graduates_add.html",
        {
            "request": request,
            "username": user["username"],
            "role": user.get("role", "admin"),
            "can_edit": True,
            "programs": programs,
        },
    )


@router.post("/graduates/add")
async def add_graduate_submit(
    request: Request,
    db: DbSession,
    tenant_id: TenantId,
    full_name: Annotated[str, Form()] = "",
    birth_year: Annotated[str, Form()] = "",
    orcid: Annotated[str, Form()] = "",
    linkedin_url: Annotated[str, Form()] = "",
    program_id: Annotated[str, Form()] = "",
    graduation_year: Annotated[str, Form()] = "",
):
    user = require_web_role(request, ROLES_CAN_EDIT_GRADUATES)
    if isinstance(user, RedirectResponse):
        return user

    errors = []
    if not full_name or not full_name.strip():
        errors.append("Full name is required.")
    by = None
    if birth_year:
        try:
            by = int(birth_year)
            if by < 1900 or by > 2100:
                errors.append("Birth year must be between 1900 and 2100.")
        except ValueError:
            errors.append("Birth year must be a number.")

    if errors:
        result = await db.execute(select(Program).where(Program.tenant_id == tenant_id).order_by(Program.name))
        programs = list(result.scalars().all())
        return templates.TemplateResponse(
            "graduates_add.html",
            {
                "request": request,
                "username": user["username"],
                "role": user.get("role", "admin"),
                "can_edit": True,
                "programs": programs,
                "errors": errors,
                "full_name": full_name,
                "birth_year": birth_year,
                "orcid": orcid or "",
                "linkedin_url": linkedin_url or "",
                "program_id": program_id,
                "graduation_year": graduation_year,
            },
            status_code=422,
        )

    person = Person(
        tenant_id=tenant_id,
        full_name=full_name.strip(),
        birth_year=by,
        orcid=orcid.strip() or None,
        linkedin_url=linkedin_url.strip() or None,
    )
    db.add(person)
    await db.flush()

    if program_id and program_id.strip():
        try:
            pid = int(program_id)
            gy = int(graduation_year) if graduation_year else None
            pe = PersonEducation(person_id=person.id, program_id=pid, graduation_year=gy)
            db.add(pe)
            await db.flush()
        except (ValueError, TypeError):
            pass

    return RedirectResponse(url="/web/graduates", status_code=302)


# ---------- Thesis create (only from graduate detail) ----------


@router.get("/graduates/{person_id}/theses/new", response_class=HTMLResponse)
async def thesis_new_form_from_graduate(
    request: Request,
    person_id: int,
    db: DbSession,
    tenant_id: TenantId,
):
    user = require_web_role(request, ROLES_CAN_EDIT_GRADUATES)
    if isinstance(user, RedirectResponse):
        return user

    result = await db.execute(
        select(Person).where(Person.id == person_id, Person.tenant_id == tenant_id)
    )
    person = result.scalar_one_or_none()
    if not person:
        return RedirectResponse(url="/web/graduates", status_code=302)

    programs_result = await db.execute(
        select(Program).where(Program.tenant_id == tenant_id).order_by(Program.name)
    )
    programs = list(programs_result.scalars().all())
    advisors_result = await db.execute(
        select(Advisor).where(Advisor.tenant_id == tenant_id).order_by(Advisor.full_name)
    )
    advisors = list(advisors_result.scalars().all())

    return templates.TemplateResponse(
        "thesis_form.html",
        {
            "request": request,
            "username": user["username"],
            "role": user.get("role", "admin"),
            "can_edit": True,
            "thesis": None,
            "people": [],
            "programs": programs,
            "advisors": advisors,
            "thesis_type_choices": [t.value for t in ThesisType],
            "person_id_fixed": person_id,
            "cancel_url": f"/web/graduates/{person_id}",
            "form_action": f"/web/graduates/{person_id}/theses/new",
        },
    )


@router.post("/graduates/{person_id}/theses/new")
async def thesis_new_submit_from_graduate(
    request: Request,
    person_id: int,
    db: DbSession,
    tenant_id: TenantId,
    program_id: Annotated[str, Form()],
    advisor_id: Annotated[str, Form()],
    year: Annotated[str, Form()],
    title_tr: Annotated[str, Form()] = "",
    title_en: Annotated[str, Form()] = "",
    language: Annotated[str, Form()] = "",
    thesis_type: Annotated[str, Form()] = "",
    co_advisor_id: Annotated[str, Form()] = "",
):
    user = require_web_role(request, ROLES_CAN_EDIT_GRADUATES)
    if isinstance(user, RedirectResponse):
        return user

    result = await db.execute(
        select(Person).where(Person.id == person_id, Person.tenant_id == tenant_id)
    )
    if not result.scalar_one_or_none():
        return RedirectResponse(url="/web/graduates", status_code=302)

    errors = []
    if not program_id or not program_id.strip():
        errors.append("Program is required.")
    if not advisor_id or not advisor_id.strip():
        errors.append("Advisor is required.")
    co_adv_id = co_advisor_id.strip() if co_advisor_id else ""
    if co_adv_id and co_adv_id == advisor_id.strip():
        errors.append("Advisor and Co-advisor cannot be the same.")
    if not year or not year.strip():
        errors.append("Year is required.")
    else:
        try:
            y = int(year.strip())
            if y < 1900 or y > 2100:
                errors.append("Year must be between 1900 and 2100.")
        except ValueError:
            errors.append("Year must be a number.")
    if not thesis_type or thesis_type.strip() not in (ThesisType.MASTER.value, ThesisType.PHD.value):
        errors.append("Thesis type must be Master or PhD.")

    if errors:
        programs_result = await db.execute(
            select(Program).where(Program.tenant_id == tenant_id).order_by(Program.name)
        )
        programs = list(programs_result.scalars().all())
        advisors_result = await db.execute(
            select(Advisor).where(Advisor.tenant_id == tenant_id).order_by(Advisor.full_name)
        )
        advisors = list(advisors_result.scalars().all())
        return templates.TemplateResponse(
            "thesis_form.html",
            {
                "request": request,
                "username": user["username"],
                "role": user.get("role", "admin"),
                "can_edit": True,
                "thesis": None,
                "people": [],
                "programs": programs,
                "advisors": advisors,
                "thesis_type_choices": [t.value for t in ThesisType],
                "person_id_fixed": person_id,
                "cancel_url": f"/web/graduates/{person_id}",
                "form_action": f"/web/graduates/{person_id}/theses/new",
                "errors": errors,
                "program_id": program_id,
                "advisor_id": advisor_id,
                "co_advisor_id": co_advisor_id,
                "year": year,
                "title_tr": title_tr,
                "title_en": title_en,
                "language": language,
                "thesis_type": thesis_type,
            },
            status_code=422,
        )

    prog_id = int(program_id.strip())
    adv_id = int(advisor_id.strip())
    yr = int(year.strip())
    co_adv_val = int(co_adv_id) if co_adv_id else None
    if co_adv_val == adv_id:
        co_adv_val = None

    thesis = Thesis(
        tenant_id=tenant_id,
        person_id=person_id,
        program_id=prog_id,
        advisor_id=adv_id,
        co_advisor_id=co_adv_val,
        year=yr,
        title_tr=title_tr.strip() or None,
        title_en=title_en.strip() or None,
        language=language.strip() or None,
        thesis_type=ThesisType(thesis_type.strip()),
    )
    db.add(thesis)
    await db.flush()
    return RedirectResponse(url=f"/web/graduates/{person_id}", status_code=302)


# ---------- Graduate detail ----------


@router.get("/graduates/{person_id}", response_class=HTMLResponse)
async def graduate_detail(
    request: Request,
    person_id: int,
    db: DbSession,
    tenant_id: TenantId,
):
    user = require_web_user(request)
    if isinstance(user, RedirectResponse):
        return user

    result = await db.execute(
        select(Person)
        .where(Person.id == person_id, Person.tenant_id == tenant_id)
        .options(
            selectinload(Person.educations).selectinload(PersonEducation.program),
            selectinload(Person.theses).selectinload(Thesis.program),
            selectinload(Person.theses).selectinload(Thesis.advisor),
            selectinload(Person.theses).selectinload(Thesis.co_advisor),
        )
    )
    person = result.scalar_one_or_none()
    if not person:
        return RedirectResponse(url="/web/graduates", status_code=302)

    # Theses sorted by year descending (newest first)
    sorted_theses = sorted(person.theses, key=lambda t: (-t.year, -t.id))
    theses_rows = []
    for t in sorted_theses:
        theses_rows.append({
            "id": t.id,
            "year": t.year,
            "title_tr": t.title_tr or t.title_en or "—",
            "title_en": t.title_en,
            "thesis_type": t.thesis_type.value if t.thesis_type else "—",
            "program_name": t.program.name if t.program else "—",
            "program_level": t.program.level.value if t.program and getattr(t.program, "level", None) else "—",
            "advisor_name": t.advisor.full_name if t.advisor else "—",
            "co_advisor_name": t.co_advisor.full_name if t.co_advisor else "—",
        })

    return templates.TemplateResponse(
        "graduate_detail.html",
        {
            "request": request,
            "username": user["username"],
            "role": user.get("role", "admin"),
            "person": person,
            "theses": theses_rows,
            "can_edit": user.get("role") in ROLES_CAN_EDIT_GRADUATES,
        },
    )


# ---------- Thesis list ----------


@router.get("/theses", response_class=HTMLResponse)
async def theses_list(
    request: Request,
    db: DbSession,
    tenant_id: TenantId,
    skip: int = 0,
    limit: int = 20,
    year: str = "",
    program_id: str = "",
    advisor_id: str = "",
    language: str = "",
    thesis_type: str = "",
    q: str = "",
):
    user = require_web_user(request)
    if isinstance(user, RedirectResponse):
        return user

    base_filters = [Thesis.tenant_id == tenant_id]
    if year and year.strip():
        try:
            base_filters.append(Thesis.year == int(year.strip()))
        except ValueError:
            pass
    if program_id and program_id.strip():
        try:
            base_filters.append(Thesis.program_id == int(program_id.strip()))
        except ValueError:
            pass
    if advisor_id and advisor_id.strip():
        try:
            aid = int(advisor_id.strip())
            base_filters.append(
                (Thesis.advisor_id == aid) | (Thesis.co_advisor_id == aid)
            )
        except ValueError:
            pass
    if language and language.strip():
        base_filters.append(Thesis.language.ilike(f"%{language.strip()}%"))
    if thesis_type and thesis_type.strip():
        try:
            base_filters.append(Thesis.thesis_type == ThesisType(thesis_type.strip()))
        except ValueError:
            pass
    if q and q.strip():
        term = f"%{q.strip()}%"
        base_filters.append(
            (Thesis.title_tr.ilike(term)) | (Thesis.title_en.ilike(term))
        )

    count_q = select(func.count()).select_from(
        select(Thesis.id).where(*base_filters).subquery()
    )
    total_result = await db.execute(count_q)
    total = total_result.scalar() or 0

    base = (
        select(Thesis)
        .where(*base_filters)
        .options(
            selectinload(Thesis.person),
            selectinload(Thesis.program),
            selectinload(Thesis.advisor),
            selectinload(Thesis.co_advisor),
        )
        .order_by(Thesis.year.desc(), Thesis.id.desc())
        .offset(skip)
        .limit(limit)
    )
    result = await db.execute(base)
    theses = list(result.scalars().all())

    programs_result = await db.execute(
        select(Program).where(Program.tenant_id == tenant_id).order_by(Program.name)
    )
    programs = list(programs_result.scalars().all())
    advisors_result = await db.execute(
        select(Advisor).where(Advisor.tenant_id == tenant_id).order_by(Advisor.full_name)
    )
    advisors = list(advisors_result.scalars().all())

    rows = []
    for t in theses:
        rows.append({
            "id": t.id,
            "year": t.year,
            "title_tr": t.title_tr or t.title_en or "—",
            "title_en": t.title_en,
            "thesis_type": t.thesis_type.value if t.thesis_type else "—",
            "language": t.language or "—",
            "person_name": t.person.full_name or f"Person #{t.person_id}" if t.person else "—",
            "person_id": t.person_id,
            "program_name": t.program.name if t.program else "—",
            "advisor_name": t.advisor.full_name if t.advisor else "—",
        })

    return templates.TemplateResponse(
        "theses.html",
        {
            "request": request,
            "username": user["username"],
            "role": user.get("role", "admin"),
            "theses": rows,
            "total": total,
            "skip": skip,
            "limit": limit,
            "year": year,
            "program_id": program_id,
            "advisor_id": advisor_id,
            "language": language,
            "thesis_type": thesis_type,
            "q": q,
            "programs": programs,
            "advisors": advisors,
            "thesis_type_choices": [t.value for t in ThesisType],
            "can_edit": user.get("role") in ROLES_CAN_EDIT_GRADUATES,
        },
    )


@router.get("/theses/new", response_class=HTMLResponse)
async def thesis_new_redirect(request: Request):
    """Thesis can only be created from graduate detail."""
    return RedirectResponse(url="/web/graduates", status_code=302)


@router.post("/theses/new")
async def thesis_new_post_redirect(request: Request):
    """Thesis can only be created from graduate detail."""
    return RedirectResponse(url="/web/graduates", status_code=302)


@router.get("/theses/{thesis_id}", response_class=HTMLResponse)
async def thesis_detail(
    request: Request,
    thesis_id: int,
    db: DbSession,
    tenant_id: TenantId,
):
    user = require_web_user(request)
    if isinstance(user, RedirectResponse):
        return user

    result = await db.execute(
        select(Thesis)
        .where(Thesis.id == thesis_id, Thesis.tenant_id == tenant_id)
        .options(
            selectinload(Thesis.person),
            selectinload(Thesis.program),
            selectinload(Thesis.advisor),
            selectinload(Thesis.co_advisor),
        )
    )
    thesis = result.scalar_one_or_none()
    if not thesis:
        return RedirectResponse(url="/web/theses", status_code=302)

    return templates.TemplateResponse(
        "thesis_detail.html",
        {
            "request": request,
            "username": user["username"],
            "role": user.get("role", "admin"),
            "thesis": thesis,
            "can_edit": user.get("role") in ROLES_CAN_EDIT_GRADUATES,
        },
    )


@router.get("/theses/{thesis_id}/edit", response_class=HTMLResponse)
async def thesis_edit_form(
    request: Request,
    thesis_id: int,
    db: DbSession,
    tenant_id: TenantId,
):
    user = require_web_role(request, ROLES_CAN_EDIT_GRADUATES)
    if isinstance(user, RedirectResponse):
        return user

    result = await db.execute(
        select(Thesis).where(Thesis.id == thesis_id, Thesis.tenant_id == tenant_id)
    )
    thesis = result.scalar_one_or_none()
    if not thesis:
        return RedirectResponse(url="/web/theses", status_code=302)

    people_result = await db.execute(
        select(Person).where(Person.tenant_id == tenant_id).order_by(Person.full_name)
    )
    people = list(people_result.scalars().all())
    programs_result = await db.execute(
        select(Program).where(Program.tenant_id == tenant_id).order_by(Program.name)
    )
    programs = list(programs_result.scalars().all())
    advisors_result = await db.execute(
        select(Advisor).where(Advisor.tenant_id == tenant_id).order_by(Advisor.full_name)
    )
    advisors = list(advisors_result.scalars().all())

    return templates.TemplateResponse(
        "thesis_form.html",
        {
            "request": request,
            "username": user["username"],
            "role": user.get("role", "admin"),
            "can_edit": True,
            "thesis": thesis,
            "people": people,
            "programs": programs,
            "advisors": advisors,
            "thesis_type_choices": [t.value for t in ThesisType],
            "preset_person_id": "",
        },
    )


@router.post("/theses/{thesis_id}/edit")
async def thesis_edit_submit(
    request: Request,
    thesis_id: int,
    db: DbSession,
    tenant_id: TenantId,
    person_id: Annotated[str, Form()],
    program_id: Annotated[str, Form()],
    advisor_id: Annotated[str, Form()],
    year: Annotated[str, Form()],
    title_tr: Annotated[str, Form()] = "",
    title_en: Annotated[str, Form()] = "",
    language: Annotated[str, Form()] = "",
    thesis_type: Annotated[str, Form()] = "",
    co_advisor_id: Annotated[str, Form()] = "",
):
    user = require_web_role(request, ROLES_CAN_EDIT_GRADUATES)
    if isinstance(user, RedirectResponse):
        return user

    result = await db.execute(
        select(Thesis).where(Thesis.id == thesis_id, Thesis.tenant_id == tenant_id)
    )
    thesis = result.scalar_one_or_none()
    if not thesis:
        return RedirectResponse(url="/web/theses", status_code=302)

    errors = []
    if not person_id or not person_id.strip():
        errors.append("Graduate (person) is required.")
    if not program_id or not program_id.strip():
        errors.append("Program is required.")
    if not advisor_id or not advisor_id.strip():
        errors.append("Advisor is required.")
    co_adv_str = co_advisor_id.strip() if co_advisor_id else ""
    if co_adv_str and co_adv_str == advisor_id.strip():
        errors.append("Advisor and Co-advisor cannot be the same.")
    if not year or not year.strip():
        errors.append("Year is required.")
    else:
        try:
            y = int(year.strip())
            if y < 1900 or y > 2100:
                errors.append("Year must be between 1900 and 2100.")
        except ValueError:
            errors.append("Year must be a number.")
    if not thesis_type or thesis_type.strip() not in (ThesisType.MASTER.value, ThesisType.PHD.value):
        errors.append("Thesis type must be Master or PhD.")

    if errors:
        people_result = await db.execute(
            select(Person).where(Person.tenant_id == tenant_id).order_by(Person.full_name)
        )
        people = list(people_result.scalars().all())
        programs_result = await db.execute(
            select(Program).where(Program.tenant_id == tenant_id).order_by(Program.name)
        )
        programs = list(programs_result.scalars().all())
        advisors_result = await db.execute(
            select(Advisor).where(Advisor.tenant_id == tenant_id).order_by(Advisor.full_name)
        )
        advisors = list(advisors_result.scalars().all())
        return templates.TemplateResponse(
            "thesis_form.html",
            {
                "request": request,
                "username": user["username"],
                "role": user.get("role", "admin"),
                "can_edit": True,
                "thesis": thesis,
                "people": people,
                "programs": programs,
                "advisors": advisors,
                "thesis_type_choices": [t.value for t in ThesisType],
                "errors": errors,
                "person_id": person_id,
                "program_id": program_id,
                "advisor_id": advisor_id,
                "co_advisor_id": co_advisor_id,
                "year": year,
                "title_tr": title_tr,
                "title_en": title_en,
                "language": language,
                "thesis_type": thesis_type,
            },
            status_code=422,
        )

    thesis.person_id = int(person_id.strip())
    thesis.program_id = int(program_id.strip())
    thesis.advisor_id = int(advisor_id.strip())
    thesis.co_advisor_id = int(co_advisor_id.strip()) if co_advisor_id and co_advisor_id.strip() else None
    if thesis.co_advisor_id == thesis.advisor_id:
        thesis.co_advisor_id = None
    thesis.year = int(year.strip())
    thesis.title_tr = title_tr.strip() or None
    thesis.title_en = title_en.strip() or None
    thesis.language = language.strip() or None
    thesis.thesis_type = ThesisType(thesis_type.strip())
    await db.flush()
    return RedirectResponse(url=f"/web/graduates/{thesis.person_id}", status_code=302)


@router.post("/theses/{thesis_id}/delete")
async def thesis_delete(
    request: Request,
    thesis_id: int,
    db: DbSession,
    tenant_id: TenantId,
):
    user = require_web_role(request, ROLES_CAN_EDIT_GRADUATES)
    if isinstance(user, RedirectResponse):
        return user

    result = await db.execute(
        select(Thesis).where(Thesis.id == thesis_id, Thesis.tenant_id == tenant_id)
    )
    thesis = result.scalar_one_or_none()
    if not thesis:
        return RedirectResponse(url="/web/theses", status_code=302)
    person_id = thesis.person_id
    await db.delete(thesis)
    await db.flush()
    return RedirectResponse(url=f"/web/graduates/{person_id}", status_code=302)
