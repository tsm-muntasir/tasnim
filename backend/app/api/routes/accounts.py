from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.api.deps import require_roles
from app.db.session import get_db
from app.models.account import AccountEntry
from app.schemas.account import AccountCreate, AccountOut

router = APIRouter(prefix="/accounts", tags=["Accounts"])


@router.post("", response_model=AccountOut)
def create_entry(
    payload: AccountCreate,
    db: Session = Depends(get_db),
    _=Depends(require_roles("admin", "accounts", "accountant")),
):
    obj = AccountEntry(**payload.model_dump())
    db.add(obj)
    db.commit()
    db.refresh(obj)
    return obj


@router.get("", response_model=list[AccountOut])
def list_entries(
    db: Session = Depends(get_db),
    _=Depends(require_roles("admin", "accounts", "accountant")),
):
    return db.query(AccountEntry).order_by(AccountEntry.id.desc()).all()
