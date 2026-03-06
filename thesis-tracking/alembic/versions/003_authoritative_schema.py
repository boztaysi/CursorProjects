"""Program level, advisor_program M2M, advisor title, drop thesis status.

Revision ID: 003_authoritative_schema
Revises: 002_people_full_name
Create Date: 2025-02-22

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


revision: str = "003_authoritative_schema"
down_revision: Union[str, None] = "002_people_full_name"
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    conn = op.get_bind()

    # Program.level (academic level: Yüksek Lisans / Doktora)
    r_level = conn.execute(sa.text("SHOW COLUMNS FROM programs LIKE 'level'"))
    if not r_level.fetchone():
        program_level_enum = sa.Enum("Yüksek Lisans", "Doktora", name="program_level_enum")
        program_level_enum.create(conn, checkfirst=True)
        op.add_column(
            "programs",
            sa.Column(
                "level",
                program_level_enum,
                nullable=False,
                server_default="Doktora",
            ),
        )
    op.alter_column(
        "programs",
        "degree_type",
        existing_type=sa.Enum("Bachelor", "Master", "PhD", name="degree_type_enum"),
        nullable=True,
    )

    # Advisor <-> Program M2M
    r_ap = conn.execute(sa.text("SHOW TABLES LIKE 'advisor_program'"))
    if not r_ap.fetchone():
        op.create_table(
            "advisor_program",
            sa.Column("advisor_id", sa.Integer(), sa.ForeignKey("advisors.id", ondelete="CASCADE"), primary_key=True),
            sa.Column("program_id", sa.Integer(), sa.ForeignKey("programs.id", ondelete="CASCADE"), primary_key=True),
        )

    # Advisor.title (replacing academic_title)
    conn = op.get_bind()
    r = conn.execute(sa.text("SHOW COLUMNS FROM advisors LIKE 'title'"))
    if not r.fetchone():
        op.add_column(
            "advisors",
            sa.Column("title", sa.String(128), nullable=True),
        )
    r2 = conn.execute(sa.text("SHOW COLUMNS FROM advisors LIKE 'academic_title'"))
    if r2.fetchone():
        conn.execute(sa.text("UPDATE advisors SET title = academic_title WHERE academic_title IS NOT NULL"))
        op.drop_column("advisors", "academic_title")

    # Thesis: drop status (if exists)
    r_status = conn.execute(sa.text("SHOW COLUMNS FROM theses LIKE 'status'"))
    if r_status.fetchone():
        op.drop_column("theses", "status")


def downgrade() -> None:
    op.add_column(
        "theses",
        sa.Column(
            "status",
            sa.Enum("Completed", "Ongoing", name="thesis_status_enum"),
            nullable=False,
            server_default="Completed",
        ),
    )
    op.add_column(
        "advisors",
        sa.Column("academic_title", sa.String(128), nullable=True),
    )
    conn = op.get_bind()
    try:
        conn.execute(sa.text("UPDATE advisors SET academic_title = title WHERE title IS NOT NULL"))
    except Exception:
        pass
    op.drop_column("advisors", "title")
    op.drop_table("advisor_program")
    op.drop_column("programs", "level")
    op.alter_column(
        "programs",
        "degree_type",
        existing_type=sa.Enum("Bachelor", "Master", "PhD", name="degree_type_enum"),
        nullable=False,
    )
    sa.Enum("Yüksek Lisans", "Doktora", name="program_level_enum").drop(op.get_bind(), checkfirst=True)
