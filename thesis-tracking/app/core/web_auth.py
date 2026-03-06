"""Web UI auth: session-based, role checks, redirects."""

from typing import Union

from fastapi import Request
from starlette.responses import RedirectResponse

from app.core.config import settings

# Role names used in Admin.role
ROLE_ADMIN = "admin"
ROLE_ASSISTANT = "assistant"
ROLE_MANAGER = "manager"

# Roles that can add/edit graduates
ROLES_CAN_EDIT_GRADUATES = {ROLE_ADMIN, ROLE_ASSISTANT}


def get_session_secret() -> str:
    return settings.session_secret_key or settings.secret_key


def get_web_user(request: Request) -> dict | None:
    """Return session user dict (username, role, token) or None."""
    return request.session.get("user")


def require_web_user(request: Request) -> Union[dict, RedirectResponse]:
    """Return session user or redirect to login."""
    user = get_web_user(request)
    if not user:
        return RedirectResponse(url="/web/login", status_code=302)
    return user


def require_web_role(request: Request, allowed_roles: set[str]) -> Union[dict, RedirectResponse]:
    """Return session user if role in allowed_roles, else redirect to dashboard."""
    user = get_web_user(request)
    if not user:
        return RedirectResponse(url="/web/login", status_code=302)
    if user.get("role") not in allowed_roles:
        return RedirectResponse(url="/web/dashboard", status_code=302)
    return user
