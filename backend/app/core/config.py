"""Application configuration via pydantic-settings. Unknown env vars are ignored."""

from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(
        env_file=".env",
        extra="ignore",
    )

    app_name: str = "Mezun Yönetim Sistemi API"
    debug: bool = True
    # MySQL (Docker): port 3307, password: password
    database_url: str = "mysql+pymysql://root:password@localhost:3307/mezun_yonetim?charset=utf8mb4"
    secret_key: str = "change-me-in-production-secret-key"
    algorithm: str = "HS256"
    access_token_expire_minutes: int = 60
    # Default admin for development (short ASCII; only used for password hashing at startup)
    admin_username: str = "admin"
    admin_password: str = "admin"


settings = Settings()
