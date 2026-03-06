"""Alembic migration environment.

Uses sync database URL from app.core.config. All models are imported so
target_metadata is complete for autogenerate.
"""

import sys
from pathlib import Path

# Ensure project root is on path so "app" can be imported
_project_root = Path(__file__).resolve().parent.parent
if str(_project_root) not in sys.path:
    sys.path.insert(0, str(_project_root))

from logging.config import fileConfig

from alembic import context
from sqlalchemy import engine_from_config
from sqlalchemy import pool
from sqlalchemy.engine import Connection

from app.core.config import settings
from app.models import Base

# Import all models so they are registered with Base.metadata (required for autogenerate)
from app.models import (  # noqa: F401, E402
    Admin,
    Advisor,
    Keyword,
    Person,
    PersonEducation,
    Program,
    Tenant,
    Thesis,
    ThesisKeyword,
    University,
)

config = context.config
if config.config_file_name is not None:
    fileConfig(config.config_file_name)

# Use sync URL from app config so migrations run with pymysql
config.set_main_option("sqlalchemy.url", settings.database_url_sync)

target_metadata = Base.metadata


def run_migrations_offline() -> None:
    """Run migrations in 'offline' mode."""
    url = config.get_main_option("sqlalchemy.url")
    context.configure(
        url=url,
        target_metadata=target_metadata,
        literal_binds=True,
        dialect_opts={"paramstyle": "named"},
    )

    with context.begin_transaction():
        context.run_migrations()


def run_migrations_online() -> None:
    """Run migrations in 'online' mode."""
    connectable = engine_from_config(
        config.get_section(config.config_ini_section, {}),
        prefix="sqlalchemy.",
        poolclass=pool.NullPool,
    )

    with connectable.connect() as connection:
        context.configure(
            connection=connection,
            target_metadata=target_metadata,
        )

        with context.begin_transaction():
            context.run_migrations()


if context.is_offline_mode():
    run_migrations_offline()
else:
    run_migrations_online()
