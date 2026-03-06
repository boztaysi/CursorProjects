"""FastAPI dependencies: DB session, pagination, auth, tenant."""

from typing import Annotated

from fastapi import Depends, HTTPException, Query, status
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.config import settings
from app.database import get_db
from app.schemas import PaginationParams

security = HTTPBearer(auto_error=False)


async def get_optional_user(
    credentials: Annotated[HTTPAuthorizationCredentials | None, Depends(security)],
) -> str | None:
    """Return username if valid JWT present, else None."""
    if not credentials:
        return None
    from app.core.security import decode_access_token

    username = decode_access_token(credentials.credentials)
    return username


async def get_current_admin(
    credentials: Annotated[HTTPAuthorizationCredentials | None, Depends(security)],
) -> str:
    """Require valid JWT; return username or 401."""
    if not credentials:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Not authenticated",
            headers={"WWW-Authenticate": "Bearer"},
        )
    from app.core.security import decode_access_token

    username = decode_access_token(credentials.credentials)
    if username is None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid or expired token",
            headers={"WWW-Authenticate": "Bearer"},
        )
    return username


def get_default_tenant_id() -> int:
    """Return default tenant id (ITU=1). No tenant switching for now."""
    return settings.default_tenant_id


def pagination_params(
    skip: int = Query(0, ge=0, description="Number of records to skip"),
    limit: int = Query(20, ge=1, le=100, description="Page size"),
) -> PaginationParams:
    """Parse pagination from query params."""
    return PaginationParams(skip=skip, limit=limit)


# Type aliases for cleaner router signatures
DbSession = Annotated[AsyncSession, Depends(get_db)]
CurrentAdmin = Annotated[str, Depends(get_current_admin)]
OptionalUser = Annotated[str | None, Depends(get_optional_user)]
TenantId = Annotated[int, Depends(get_default_tenant_id)]
Pagination = Annotated[PaginationParams, Depends(pagination_params)]
