"""Single source of truth for app directory and template/static paths.

Resolved from this file so paths work regardless of CWD when running uvicorn.
"""

from pathlib import Path

# app/core/paths.py -> app/core -> app
_APP_DIR = Path(__file__).resolve().parent.parent

APP_DIR: Path = _APP_DIR
TEMPLATES_DIR: Path = _APP_DIR / "templates"
STATIC_DIR: Path = _APP_DIR / "static"
