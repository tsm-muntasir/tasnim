import time

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy import text
from sqlalchemy.exc import OperationalError
from sqlalchemy.orm import Session

from app.api.router import api_router
from app.core.config import settings
from app.core.security import get_password_hash
from app.db.session import SessionLocal, engine
from app.models.base import Base
from app.models.user import Role, User

app = FastAPI(title=settings.app_name)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.on_event("startup")
def startup() -> None:
    ensure_database_ready()
    Base.metadata.create_all(bind=engine)
    seed_defaults()


@app.get("/health")
def health() -> dict[str, str]:
    return {"status": "ok"}


app.include_router(api_router)


def seed_defaults() -> None:
    default_roles = [
        "admin",
        "production_manager",
        "sales_manager",
        "inventory_manager",
        "accountant",
        "sales_executive",
        "worker",
        "merchandiser",
        "planner",
        "store",
        "production",
        "qa",
        "accounts",
    ]
    db: Session = SessionLocal()
    try:
        existing = {x.name for x in db.query(Role).all()}
        for role_name in default_roles:
            if role_name not in existing:
                db.add(Role(name=role_name))
        db.commit()

        admin = db.query(User).filter(User.email == "admin@erp.local").first()
        if not admin:
            admin_role = db.query(Role).filter(Role.name == "admin").first()
            user = User(
                full_name="System Admin",
                email="admin@erp.local",
                password_hash=get_password_hash("admin123"),
                roles=[admin_role] if admin_role else [],
            )
            db.add(user)
            db.commit()
    finally:
        db.close()


def ensure_database_ready(max_attempts: int = 10, delay_seconds: int = 2) -> None:
    for attempt in range(1, max_attempts + 1):
        try:
            with engine.connect() as conn:
                conn.execute(text("SELECT 1"))
            return
        except OperationalError:
            if attempt == max_attempts:
                raise
            time.sleep(delay_seconds)
