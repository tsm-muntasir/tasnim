from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.api.deps import require_roles
from app.db.session import get_db
from app.models.quality import QualityCheck
from app.schemas.quality import QualityCreate, QualityOut

router = APIRouter(prefix="/quality", tags=["Quality"])


@router.post("", response_model=QualityOut)
def create_quality_check(
    payload: QualityCreate,
    db: Session = Depends(get_db),
    _=Depends(require_roles("admin", "qa", "production_manager")),
):
    obj = QualityCheck(**payload.model_dump())
    db.add(obj)
    db.commit()
    db.refresh(obj)
    return obj


@router.get("", response_model=list[QualityOut])
def list_quality_checks(
    db: Session = Depends(get_db),
    _=Depends(require_roles("admin", "qa", "planner", "production_manager")),
):
    return db.query(QualityCheck).order_by(QualityCheck.id.desc()).all()
