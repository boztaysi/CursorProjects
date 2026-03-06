"""
Mezun Yönetim Sistemi - FastAPI Backend
Frontend: http://localhost:5173 (Vite) → API: http://localhost:8000/api
"""

from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy import select

from app.core.config import settings
from app.core.security import get_password_hash
from app.database import init_db, get_db, SessionLocal
from app.models import User
from app.routers import auth_router, graduates_router, theses_router, publications_router, work_history_router


@asynccontextmanager
async def lifespan(app: FastAPI):
    init_db()
    # Create default admin if missing (uses admin_username / admin_password from config only; SECRET_KEY is never hashed)
    db = SessionLocal()
    try:
        r = db.execute(select(User).where(User.username == settings.admin_username))
        if r.scalar_one_or_none() is None:
            user = User(
                username=settings.admin_username,
                hashed_password=get_password_hash(settings.admin_password),
            )
            db.add(user)
            db.commit()
    finally:
        db.close()
    yield


app = FastAPI(
    title=settings.app_name,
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

# API prefix: frontend uses BASE_URL = http://localhost:8000/api
app.include_router(auth_router.router, prefix="/api/auth", tags=["auth"])
app.include_router(graduates_router.router, prefix="/api/graduates", tags=["graduates"])
app.include_router(theses_router.router, prefix="/api/theses", tags=["theses"])
app.include_router(publications_router.router, prefix="/api/publications", tags=["publications"])
app.include_router(work_history_router.router, prefix="/api/work-history", tags=["work-history"])


@app.get("/health")
def health():
    return {"status": "ok"}


@app.get("/")
def root():
    return {"message": "Mezun Yönetim Sistemi API", "docs": "/docs"}
