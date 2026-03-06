"""FastAPI application entry point.

REST structure: /auth, /programs, /people, /theses, /analytics.
Web UI: /web (Jinja2, session-based).
"""

from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import RedirectResponse, Response
from fastapi.staticfiles import StaticFiles
from starlette.middleware.sessions import SessionMiddleware

from app.core.config import settings
from app.core.paths import STATIC_DIR
from app.core.web_auth import get_session_secret
from app.database import init_db
from app.routers import auth, people, programs, theses, analytics, universities, advisors, web


@asynccontextmanager
async def lifespan(app: FastAPI):
    """Create tables on startup. Use Alembic in production."""
    await init_db()
    yield
    # Shutdown: close pools etc. if needed


app = FastAPI(
    title=settings.app_name,
    description="Analytic-Ready Academic Graduate & Thesis Tracking System",
    version="1.0.0",
    lifespan=lifespan,
    docs_url="/docs",
    redoc_url="/redoc",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
app.add_middleware(
    SessionMiddleware,
    secret_key=get_session_secret(),
    session_cookie="web_session",
    max_age=3600 * 24 * 7,
    same_site="lax",
)

# Static files for web UI (path from app/core/paths.py)
if STATIC_DIR.is_dir():
    app.mount("/static", StaticFiles(directory=str(STATIC_DIR)), name="static")

# Routers (admin-only protected routers use CurrentAdmin dependency internally)
app.include_router(auth.router, prefix="/auth", tags=["auth"])
app.include_router(universities.router, prefix="/universities", tags=["universities"])
app.include_router(advisors.router, prefix="/advisors", tags=["advisors"])
app.include_router(programs.router, prefix="/programs", tags=["programs"])
app.include_router(people.router, prefix="/people", tags=["people"])
app.include_router(theses.router, prefix="/theses", tags=["theses"])
app.include_router(analytics.router, prefix="/analytics", tags=["analytics"])
app.include_router(web.router, prefix="/web", tags=["web"])


@app.get("/", include_in_schema=False)
async def root():
    """Redirect root to web login."""
    return RedirectResponse(url="/web/login", status_code=302)


@app.get("/favicon.ico", include_in_schema=False)
async def favicon():
    """Avoid 404 for favicon requests."""
    return Response(status_code=204)


@app.get("/health")
async def health():
    return {"status": "ok"}
