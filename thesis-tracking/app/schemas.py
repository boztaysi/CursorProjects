"""Pydantic schemas for request/response validation.

All create operations receive tenant_id from context (default_tenant_id=1);
schemas do not expose tenant_id on create input where not needed.
"""

from datetime import datetime
from decimal import Decimal
from enum import Enum
from typing import Any

from pydantic import BaseModel, ConfigDict, Field


# ---------------------------------------------------------------------------
# Common
# ---------------------------------------------------------------------------

class DegreeTypeEnum(str, Enum):
    BACHELOR = "Bachelor"
    MASTER = "Master"
    PHD = "PhD"


class ProgramLevelEnum(str, Enum):
    YUKSEK_LISANS = "Yüksek Lisans"
    DOKTORA = "Doktora"


class ThesisTypeEnum(str, Enum):
    MASTER = "Master"
    PHD = "PhD"


def _model_config() -> dict[str, Any]:
    return ConfigDict(from_attributes=True, populate_by_name=True)


# ---------------------------------------------------------------------------
# Pagination
# ---------------------------------------------------------------------------


class PaginationParams(BaseModel):
    """Query params for list endpoints."""

    skip: int = Field(0, ge=0, description="Number of records to skip")
    limit: int = Field(20, ge=1, le=100, description="Page size")


class PaginatedResponse(BaseModel):
    """Generic paginated list wrapper."""

    items: list[Any] = Field(..., description="List of items")
    total: int = Field(..., description="Total count")
    skip: int = Field(..., description="Skip used")
    limit: int = Field(..., description="Limit used")

    model_config = ConfigDict(arbitrary_types_allowed=True)


# ---------------------------------------------------------------------------
# Tenant
# ---------------------------------------------------------------------------


class TenantBase(BaseModel):
    name: str
    short_code: str


class TenantCreate(TenantBase):
    pass


class TenantResponse(TenantBase):
    id: int
    created_at: datetime

    model_config = ConfigDict(**_model_config())


# ---------------------------------------------------------------------------
# University
# ---------------------------------------------------------------------------


class UniversityBase(BaseModel):
    name: str
    country: str | None = None
    city: str | None = None
    type: str | None = None


class UniversityCreate(UniversityBase):
    pass


class UniversityUpdate(BaseModel):
    name: str | None = None
    country: str | None = None
    city: str | None = None
    type: str | None = None


class UniversityResponse(UniversityBase):
    id: int
    tenant_id: int
    created_at: datetime

    model_config = ConfigDict(**_model_config())


# ---------------------------------------------------------------------------
# Program
# ---------------------------------------------------------------------------


class ProgramBase(BaseModel):
    university_id: int
    name: str
    level: ProgramLevelEnum
    degree_type: DegreeTypeEnum | None = None
    department: str | None = None
    language: str | None = None


class ProgramCreate(ProgramBase):
    pass


class ProgramUpdate(BaseModel):
    university_id: int | None = None
    name: str | None = None
    level: ProgramLevelEnum | None = None
    degree_type: DegreeTypeEnum | None = None
    department: str | None = None
    language: str | None = None


class ProgramResponse(ProgramBase):
    id: int
    tenant_id: int
    created_at: datetime

    model_config = ConfigDict(**_model_config())


class ProgramResponseWithUniversity(ProgramResponse):
    university_name: str | None = None


# ---------------------------------------------------------------------------
# Person
# ---------------------------------------------------------------------------


class PersonBase(BaseModel):
    full_name: str | None = None
    birth_year: int | None = None
    linkedin_url: str | None = None
    orcid: str | None = None


class PersonCreate(PersonBase):
    pass


class PersonUpdate(BaseModel):
    full_name: str | None = None
    birth_year: int | None = None
    linkedin_url: str | None = None
    orcid: str | None = None


class PersonResponse(PersonBase):
    id: int
    tenant_id: int
    created_at: datetime
    updated_at: datetime

    model_config = ConfigDict(**_model_config())


# ---------------------------------------------------------------------------
# Person Education
# ---------------------------------------------------------------------------


class PersonEducationBase(BaseModel):
    person_id: int
    program_id: int
    graduation_year: int | None = None
    gpa: Decimal | float | None = None


class PersonEducationCreate(PersonEducationBase):
    pass


class PersonEducationUpdate(BaseModel):
    program_id: int | None = None
    graduation_year: int | None = None
    gpa: Decimal | float | None = None


class PersonEducationResponse(PersonEducationBase):
    id: int

    model_config = ConfigDict(**_model_config())


# ---------------------------------------------------------------------------
# Advisor
# ---------------------------------------------------------------------------


class AdvisorBase(BaseModel):
    university_id: int
    full_name: str
    title: str | None = None
    department: str | None = None
    email: str | None = None
    orcid: str | None = None
    active: bool = True


class AdvisorCreate(AdvisorBase):
    pass


class AdvisorUpdate(BaseModel):
    university_id: int | None = None
    full_name: str | None = None
    title: str | None = None
    department: str | None = None
    email: str | None = None
    orcid: str | None = None
    active: bool | None = None


class AdvisorResponse(AdvisorBase):
    id: int
    tenant_id: int
    created_at: datetime

    model_config = ConfigDict(**_model_config())


# ---------------------------------------------------------------------------
# Keyword
# ---------------------------------------------------------------------------


class KeywordBase(BaseModel):
    keyword: str


class KeywordCreate(KeywordBase):
    pass


class KeywordResponse(KeywordBase):
    id: int
    tenant_id: int

    model_config = ConfigDict(**_model_config())


# ---------------------------------------------------------------------------
# Thesis
# ---------------------------------------------------------------------------


class ThesisBase(BaseModel):
    person_id: int
    program_id: int
    advisor_id: int
    co_advisor_id: int | None = None
    year: int
    title_tr: str | None = None
    title_en: str | None = None
    language: str | None = None
    thesis_type: ThesisTypeEnum


class ThesisCreate(ThesisBase):
    pass


class ThesisUpdate(BaseModel):
    person_id: int | None = None
    program_id: int | None = None
    advisor_id: int | None = None
    co_advisor_id: int | None = None
    year: int | None = None
    title_tr: str | None = None
    title_en: str | None = None
    language: str | None = None
    thesis_type: ThesisTypeEnum | None = None


class ThesisKeywordRef(BaseModel):
    keyword_id: int


class ThesisResponse(ThesisBase):
    id: int
    tenant_id: int
    created_at: datetime

    model_config = ConfigDict(**_model_config())


class ThesisResponseWithRelations(ThesisResponse):
    """Optional nested relations for detail views."""

    person: PersonResponse | None = None
    program: ProgramResponse | None = None
    advisor: AdvisorResponse | None = None
    co_advisor: AdvisorResponse | None = None
    keywords: list[KeywordResponse] = []


# ---------------------------------------------------------------------------
# Auth
# ---------------------------------------------------------------------------


class Token(BaseModel):
    access_token: str
    token_type: str = "bearer"


class TokenData(BaseModel):
    username: str | None = None


class AdminLogin(BaseModel):
    username: str
    password: str


class AdminCreate(BaseModel):
    username: str
    password: str


class AdminResponse(BaseModel):
    id: int
    username: str
    created_at: datetime

    model_config = ConfigDict(**_model_config())


# ---------------------------------------------------------------------------
# Analytics
# ---------------------------------------------------------------------------


class AnalyticsOverview(BaseModel):
    total_graduates: int
    total_theses: int
    theses_by_type: dict[str, int]
    theses_by_year: list[dict[str, int | str]]


class AdvisorPerformanceItem(BaseModel):
    advisor_name: str
    total_theses: int
    master_count: int
    phd_count: int


class AdvisorPerformanceResponse(BaseModel):
    items: list[AdvisorPerformanceItem]


class ProgramPerformanceItem(BaseModel):
    program_name: str
    total_theses: int
    avg_gpa: float | None
    graduation_count: int


class ProgramPerformanceResponse(BaseModel):
    items: list[ProgramPerformanceItem]
