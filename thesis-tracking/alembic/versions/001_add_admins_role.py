"""Add role column to admins table.

Revision ID: 001_admins_role
Revises:
Create Date: 2025-02-22

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = "001_admins_role"
down_revision: Union[str, None] = None
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    op.add_column(
        "admins",
        sa.Column(
            "role",
            sa.String(32),
            nullable=False,
            server_default=sa.text("'admin'"),
        ),
    )


def downgrade() -> None:
    op.drop_column("admins", "role")
