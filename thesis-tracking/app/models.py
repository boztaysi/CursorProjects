"""SQLAlchemy models for Thesis Tracking System.

Soft multi-tenant: single database, tenant_id on tenant-scoped tables.
Default tenant ITU (id=1). Indexes on year, thesis_type, advisor_id, program_id.
"""

from datetime import datetime
from enum import Enum as PyEnum

from sqlalchemy import (
    Boolean,
    DateTime,
    Enum,
    ForeignKey,
    Integer,
    Numeric,
    String,
    UniqueConstraint,
)
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column, relationship


class Base(DeclarativeBase):
    """Declarative base for all models."""

    pass


# ---------------------------------------------------------------------------
# Enums
# ---------------------------------------------------------------------------


class DegreeType(str, PyEnum):
    BACHELOR = "Bachelor"
    MASTER = "Master"
    PHD = "PhD"


class ProgramLevel(str, PyEnum):
    """Academic level. Sole source of level; Thesis has no level."""
    YUKSEK_LISANS = "Yüksek Lisans"
    DOKTORA = "Doktora"


class ThesisType(str, PyEnum):
    MASTER = "Master"
    PHD = "PhD"


# ---------------------------------------------------------------------------
# Tenants
# ---------------------------------------------------------------------------


class Tenant(Base):
    __tablename__ = "tenants"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    name: Mapped[str] = mapped_column(String(255), nullable=False)
    short_code: Mapped[str] = mapped_column(String(32), nullable=False, unique=True)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=datetime.utcnow)

    # Relationships (for ORM navigation only; queries filter by tenant_id)
    universities = relationship("University", back_populates="tenant", lazy="selectin")
    programs = relationship("Program", back_populates="tenant", lazy="selectin")
    people = relationship("Person", back_populates="tenant", lazy="selectin")
    advisors = relationship("Advisor", back_populates="tenant", lazy="selectin")
    theses = relationship("Thesis", back_populates="tenant", lazy="selectin")
    keywords = relationship("Keyword", back_populates="tenant", lazy="selectin")


# ---------------------------------------------------------------------------
# Universities
# ---------------------------------------------------------------------------


class University(Base):
    __tablename__ = "universities"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    tenant_id: Mapped[int] = mapped_column(
        Integer, ForeignKey("tenants.id", ondelete="CASCADE"), nullable=False, index=True
    )
    name: Mapped[str] = mapped_column(String(255), nullable=False)
    country: Mapped[str] = mapped_column(String(100), nullable=True)
    city: Mapped[str] = mapped_column(String(100), nullable=True)
    type: Mapped[str] = mapped_column(String(100), nullable=True)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=datetime.utcnow)

    tenant = relationship("Tenant", back_populates="universities")
    programs = relationship("Program", back_populates="university", lazy="selectin")
    advisors = relationship("Advisor", back_populates="university", lazy="selectin")


# ---------------------------------------------------------------------------
# Programs
# ---------------------------------------------------------------------------


class Program(Base):
    __tablename__ = "programs"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    tenant_id: Mapped[int] = mapped_column(
        Integer, ForeignKey("tenants.id", ondelete="CASCADE"), nullable=False, index=True
    )
    university_id: Mapped[int] = mapped_column(
        Integer, ForeignKey("universities.id", ondelete="CASCADE"), nullable=False, index=True
    )
    name: Mapped[str] = mapped_column(String(255), nullable=False)
    level: Mapped[ProgramLevel] = mapped_column(
        Enum(ProgramLevel, name="program_level_enum", create_constraint=True), nullable=False
    )
    degree_type: Mapped[DegreeType] = mapped_column(
        Enum(DegreeType, name="degree_type_enum", create_constraint=True), nullable=True
    )
    department: Mapped[str] = mapped_column(String(255), nullable=True)
    language: Mapped[str] = mapped_column(String(50), nullable=True)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=datetime.utcnow)

    tenant = relationship("Tenant", back_populates="programs")
    university = relationship("University", back_populates="programs")
    person_educations = relationship("PersonEducation", back_populates="program", lazy="selectin")
    theses = relationship("Thesis", back_populates="program", lazy="selectin")


# ---------------------------------------------------------------------------
# People
# ---------------------------------------------------------------------------


class Person(Base):
    __tablename__ = "people"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    tenant_id: Mapped[int] = mapped_column(
        Integer, ForeignKey("tenants.id", ondelete="CASCADE"), nullable=False, index=True
    )
    full_name: Mapped[str | None] = mapped_column(String(255), nullable=True)
    birth_year: Mapped[int] = mapped_column(Integer, nullable=True)
    linkedin_url: Mapped[str] = mapped_column(String(512), nullable=True)
    orcid: Mapped[str] = mapped_column(String(64), nullable=True)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=datetime.utcnow)
    updated_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), default=datetime.utcnow, onupdate=datetime.utcnow
    )

    tenant = relationship("Tenant", back_populates="people")
    educations = relationship("PersonEducation", back_populates="person", lazy="selectin")
    theses = relationship("Thesis", back_populates="person", lazy="selectin")


# ---------------------------------------------------------------------------
# Person Education (join person <-> program)
# ---------------------------------------------------------------------------


class PersonEducation(Base):
    __tablename__ = "person_education"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    person_id: Mapped[int] = mapped_column(
        Integer, ForeignKey("people.id", ondelete="CASCADE"), nullable=False, index=True
    )
    program_id: Mapped[int] = mapped_column(
        Integer, ForeignKey("programs.id", ondelete="CASCADE"), nullable=False, index=True
    )
    graduation_year: Mapped[int] = mapped_column(Integer, nullable=True)
    gpa: Mapped[float] = mapped_column(Numeric(4, 2), nullable=True)

    person = relationship("Person", back_populates="educations")
    program = relationship("Program", back_populates="person_educations")


# ---------------------------------------------------------------------------
# Advisors
# ---------------------------------------------------------------------------


class Advisor(Base):
    __tablename__ = "advisors"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    tenant_id: Mapped[int] = mapped_column(
        Integer, ForeignKey("tenants.id", ondelete="CASCADE"), nullable=False, index=True
    )
    university_id: Mapped[int] = mapped_column(
        Integer, ForeignKey("universities.id", ondelete="CASCADE"), nullable=False, index=True
    )
    full_name: Mapped[str] = mapped_column(String(255), nullable=False)
    title: Mapped[str] = mapped_column(String(128), nullable=True)
    department: Mapped[str] = mapped_column(String(255), nullable=True)
    email: Mapped[str] = mapped_column(String(255), nullable=True)
    orcid: Mapped[str] = mapped_column(String(64), nullable=True)
    active: Mapped[bool] = mapped_column(Boolean, default=True, nullable=False)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=datetime.utcnow)

    tenant = relationship("Tenant", back_populates="advisors")
    university = relationship("University", back_populates="advisors")
    theses_as_advisor = relationship(
        "Thesis",
        foreign_keys="Thesis.advisor_id",
        back_populates="advisor",
        lazy="selectin",
    )
    theses_as_co_advisor = relationship(
        "Thesis",
        foreign_keys="Thesis.co_advisor_id",
        back_populates="co_advisor",
        lazy="selectin",
    )


# ---------------------------------------------------------------------------
# Theses
# ---------------------------------------------------------------------------


class Thesis(Base):
    __tablename__ = "theses"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    tenant_id: Mapped[int] = mapped_column(
        Integer, ForeignKey("tenants.id", ondelete="CASCADE"), nullable=False, index=True
    )
    person_id: Mapped[int] = mapped_column(
        Integer, ForeignKey("people.id", ondelete="CASCADE"), nullable=False, index=True
    )
    program_id: Mapped[int] = mapped_column(
        Integer, ForeignKey("programs.id", ondelete="CASCADE"), nullable=False, index=True
    )
    advisor_id: Mapped[int] = mapped_column(
        Integer, ForeignKey("advisors.id", ondelete="RESTRICT"), nullable=False, index=True
    )
    co_advisor_id: Mapped[int | None] = mapped_column(
        Integer, ForeignKey("advisors.id", ondelete="SET NULL"), nullable=True, index=True
    )
    year: Mapped[int] = mapped_column(Integer, nullable=False, index=True)
    title_tr: Mapped[str] = mapped_column(String(1024), nullable=True)
    title_en: Mapped[str] = mapped_column(String(1024), nullable=True)
    language: Mapped[str] = mapped_column(String(50), nullable=True)
    thesis_type: Mapped[ThesisType] = mapped_column(
        Enum(ThesisType, name="thesis_type_enum", create_constraint=True), nullable=False, index=True
    )
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=datetime.utcnow)

    tenant = relationship("Tenant", back_populates="theses")
    person = relationship("Person", back_populates="theses")
    program = relationship("Program", back_populates="theses")
    advisor = relationship("Advisor", foreign_keys=[advisor_id], back_populates="theses_as_advisor")
    co_advisor = relationship(
        "Advisor", foreign_keys=[co_advisor_id], back_populates="theses_as_co_advisor"
    )
    thesis_keywords = relationship(
        "ThesisKeyword", back_populates="thesis", lazy="selectin", cascade="all, delete-orphan"
    )


# ---------------------------------------------------------------------------
# Keywords & Thesis-Keyword (M2M)
# ---------------------------------------------------------------------------


class Keyword(Base):
    __tablename__ = "keywords"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    tenant_id: Mapped[int] = mapped_column(
        Integer, ForeignKey("tenants.id", ondelete="CASCADE"), nullable=False, index=True
    )
    keyword: Mapped[str] = mapped_column(String(255), nullable=False)

    tenant = relationship("Tenant", back_populates="keywords")
    thesis_keywords = relationship("ThesisKeyword", back_populates="keyword", lazy="selectin")


class ThesisKeyword(Base):
    __tablename__ = "thesis_keywords"

    thesis_id: Mapped[int] = mapped_column(
        Integer, ForeignKey("theses.id", ondelete="CASCADE"), primary_key=True
    )
    keyword_id: Mapped[int] = mapped_column(
        Integer, ForeignKey("keywords.id", ondelete="CASCADE"), primary_key=True
    )

    thesis = relationship("Thesis", back_populates="thesis_keywords")
    keyword = relationship("Keyword", back_populates="thesis_keywords")

    __table_args__ = (UniqueConstraint("thesis_id", "keyword_id", name="uq_thesis_keyword"),)


# ---------------------------------------------------------------------------
# Admin (for JWT auth)
# ---------------------------------------------------------------------------


class Admin(Base):
    __tablename__ = "admins"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    username: Mapped[str] = mapped_column(String(128), unique=True, nullable=False, index=True)
    hashed_password: Mapped[str] = mapped_column(String(255), nullable=False)
    role: Mapped[str] = mapped_column(String(32), nullable=False, default="admin")
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=datetime.utcnow)
