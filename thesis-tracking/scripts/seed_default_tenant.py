"""Seed default tenant (ITU) and optional first admin. Run with sync DB URL."""

import asyncio
import os
import sys

# Add project root to path
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession, create_async_engine, async_sessionmaker

from app.core.config import settings
from app.core.security import get_password_hash
from app.models import Base, Tenant, Admin


async def seed():
    # Use sync URL for simplicity with seed (or same async URL)
    engine = create_async_engine(
        settings.database_url,
        echo=True,
    )
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)

    async_session = async_sessionmaker(
        bind=engine, class_=AsyncSession, expire_on_commit=False
    )

    async with async_session() as session:
        result = await session.execute(select(Tenant).where(Tenant.id == 1))
        if result.scalar_one_or_none():
            print("Default tenant ITU already exists.")
        else:
            tenant = Tenant(
                id=1,
                name="Istanbul Technical University",
                short_code="ITU",
            )
            session.add(tenant)
            await session.flush()
            print("Created default tenant: Istanbul Technical University (ITU)")

        result = await session.execute(select(Admin).limit(1))
        if result.scalar_one_or_none():
            print("At least one admin exists, skipping admin creation.")
        else:
            admin = Admin(
                username="admin",
                hashed_password=get_password_hash("admin"),
                role="admin",
            )
            session.add(admin)
            print("Created default admin: username=admin, password=admin (change in production!)")

        await session.commit()

    await engine.dispose()


if __name__ == "__main__":
    asyncio.run(seed())
