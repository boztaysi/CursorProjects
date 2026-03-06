# Analytic-Ready Academic Graduate & Thesis Tracking System

FastAPI + SQLAlchemy + MySQL application with JWT (admin-only) authentication and soft multi-tenant design (single database, `tenant_id`; default tenant ITU, id=1).

## Tech Stack

- **FastAPI** – API
- **SQLAlchemy 2** (async) – ORM
- **MySQL** – database (via asyncmy / PyMySQL)
- **JWT** – admin authentication
- **Pydantic** – validation and settings

## Project Structure

```
app/
  main.py           # FastAPI app, lifespan, routers
  database.py       # Async engine and session
  models.py         # SQLAlchemy models (tenants, universities, programs, people, advisors, theses, keywords)
  schemas.py        # Pydantic request/response schemas
  core/
    config.py      # Settings (env)
    security.py    # JWT and password hashing
    dependencies.py # get_db, pagination, get_current_admin, tenant_id
  routers/
    auth.py        # POST /auth/login, /auth/register
    universities.py
    advisors.py
    programs.py
    people.py      # people + person_education
    theses.py
    analytics.py   # /analytics/overview, advisor-performance, program-performance
  analytics/
    queries.py     # Analytics SQL aggregations
scripts/
  seed_default_tenant.py  # Creates tenant ITU (id=1) and default admin
```

## Setup

1. **Environment**

   Create `.env` in project root (or rely on defaults):

   ```env
   DATABASE_URL=mysql+asyncmy://user:password@localhost:3306/thesis_tracking
   SECRET_KEY=your-secret-key
   DEFAULT_TENANT_ID=1
   ```

2. **Database**

   Create MySQL database (e.g. `thesis_tracking`) and run:

   ```bash
   pip install -r requirements.txt
   python scripts/seed_default_tenant.py
   ```

   Schema changes are managed with **Alembic**. To apply migrations (e.g. after pulling):

   ```bash
   alembic upgrade head
   ```

   To generate a new migration after changing `app/models.py`:

   ```bash
   alembic revision --autogenerate -m "description"
   ```

   This creates tables and seeds:
   - Tenant: Istanbul Technical University (ITU), id=1  
   - Admin: username `admin`, password `admin` (change in production)

3. **Run API**

   ```bash
   uvicorn app.main:app --reload
   ```

   - Docs: http://localhost:8000/docs  
   - Health: http://localhost:8000/health  

## API Overview

- **Auth:** `POST /auth/login` (username/password → JWT). All other endpoints require `Authorization: Bearer <token>` (admin).
- **REST:** `/universities`, `/advisors`, `/programs`, `/people`, `/theses` – list (paginated with `?skip=&limit=`), get by id, create, update, delete.
- **People education:** `GET/POST/PATCH/DELETE /people/{id}/education` and `.../education/{education_id}`.
- **Analytics (admin):**
  - `GET /analytics/overview` – total_graduates, total_theses, theses_by_type, theses_by_year (last 10 years).
  - `GET /analytics/advisor-performance` – advisor_name, total_theses, master_count, phd_count.
  - `GET /analytics/program-performance` – program_name, total_theses, avg_gpa, graduation_count.

All create operations set `tenant_id` to the default (1). List/get operations are tenant-scoped.

## Indexes

Indexes are in place on `theses.year`, `theses.thesis_type`, `theses.advisor_id`, `theses.program_id`, and tenant FKs where used in filters.

## Production Notes

- Use **Alembic** for migrations instead of `metadata.create_all`.
- Set a strong `SECRET_KEY` and restrict CORS.
- Change default admin password; consider removing or securing `/auth/register`.
