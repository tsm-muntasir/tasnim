from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.api.deps import require_roles
from app.db.session import get_db
from app.models.production import ProductionBatch
from app.schemas.production import ProductionCreate, ProductionOut

router = APIRouter(prefix="/production", tags=["Production"])


@router.post("", response_model=ProductionOut)
def create_batch(
    payload: ProductionCreate,
    db: Session = Depends(get_db),
    _=Depends(require_roles("admin", "planner", "production", "production_manager", "worker")),
):
    obj = ProductionBatch(**payload.model_dump())
    db.add(obj)
    db.commit()
    db.refresh(obj)
    return obj


@router.get("", response_model=list[ProductionOut])
def list_batches(
    db: Session = Depends(get_db),
    _=Depends(require_roles("admin", "planner", "production", "production_manager", "worker")),
):
    return db.query(ProductionBatch).order_by(ProductionBatch.id.desc()).all()
