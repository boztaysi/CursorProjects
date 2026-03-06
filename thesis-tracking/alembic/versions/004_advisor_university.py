"""Drop advisor_program M2M; add Advisor.university_id.

Advisor belongs to exactly one University. Advisor can supervise theses
in any Program of their University (enforced in UI by filtering advisors
by selected program's university).
"""

from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


revision: str = "004_advisor_university"
down_revision: Union[str, None] = "003_authoritative_schema"
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    conn = op.get_bind()

    # Drop advisor_program M2M table if it exists
    r_ap = conn.execute(sa.text("SHOW TABLES LIKE 'advisor_program'"))
    if r_ap.fetchone():
        op.drop_table("advisor_program")

    # Add university_id to advisors (Advisor belongs to exactly one University)
    r_uid = conn.execute(sa.text("SHOW COLUMNS FROM advisors LIKE 'university_id'"))
    if not r_uid.fetchone():
        op.add_column(
            "advisors",
            sa.Column(
                "university_id",
                sa.Integer(),
                sa.ForeignKey("universities.id", ondelete="CASCADE"),
                nullable=False,
                server_default=sa.text("1"),
            ),
        )
        op.create_index(
            op.f("ix_advisors_university_id"),
            "advisors",
            ["university_id"],
            unique=False,
        )


def downgrade() -> None:
    op.drop_index(op.f("ix_advisors_university_id"), table_name="advisors")
    op.drop_column("advisors", "university_id")
    op.create_table(
        "advisor_program",
        sa.Column("advisor_id", sa.Integer(), sa.ForeignKey("advisors.id", ondelete="CASCADE"), primary_key=True),
        sa.Column("program_id", sa.Integer(), sa.ForeignKey("programs.id", ondelete="CASCADE"), primary_key=True),
    )
