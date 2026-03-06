"""Application configuration."""

from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        case_sensitive=False,
    )

    # App
    app_name: str = "Thesis Tracking API"
    debug: bool = False

    # Database (MySQL)
    database_url: str = "mysql+asyncmy://root:password@127.0.0.1:3307/thesis_tracking"
    database_url_sync: str = "mysql+pymysql://root:password@127.0.0.1:3307/thesis_tracking"

    # JWT
    secret_key: str = "change-me-in-production-use-long-random-string"
    algorithm: str = "HS256"
    access_token_expire_minutes: int = 60

    # Multi-tenant
    default_tenant_id: int = 1

    # Web UI session (use secret_key if not set)
    session_secret_key: str | None = None


settings = Settings()
