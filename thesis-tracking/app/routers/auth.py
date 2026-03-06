"""JWT authentication for admin users."""

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.dependencies import CurrentAdmin, DbSession
from app.core.security import create_access_token, get_password_hash, verify_password
from app.models import Admin
from app.schemas import AdminCreate, AdminLogin, Token

router = APIRouter()


@router.post("/login", response_model=Token)
async def login(
    payload: AdminLogin,
    db: DbSession,
) -> Token:
    """Authenticate admin and return JWT."""
    result = await db.execute(select(Admin).where(Admin.username == payload.username))
    admin = result.scalar_one_or_none()
    if not admin or not verify_password(payload.password, admin.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect username or password",
        )
    return Token(access_token=create_access_token(admin.username))


@router.post("/register", response_model=Token)
async def register_admin(
    payload: AdminCreate,
    db: DbSession,
    _: CurrentAdmin,
) -> Token:
    """Register a new admin (requires existing admin JWT)."""
    result = await db.execute(select(Admin).where(Admin.username == payload.username))
    if result.scalar_one_or_none():
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Username already registered",
        )
    admin = Admin(
        username=payload.username,
        hashed_password=get_password_hash(payload.password),
    )
    db.add(admin)
    await db.flush()
    return Token(access_token=create_access_token(admin.username))
