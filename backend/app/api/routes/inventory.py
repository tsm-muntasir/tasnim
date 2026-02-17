from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.api.deps import require_roles
from app.db.session import get_db
from app.models.inventory import InventoryItem
from app.schemas.inventory import InventoryCreate, InventoryOut
from app.services.cache import cache_client

router = APIRouter(prefix="/inventory", tags=["Inventory"])


@router.post("", response_model=InventoryOut)
def create_inventory(
    payload: InventoryCreate,
    db: Session = Depends(get_db),
    _=Depends(require_roles("admin", "store", "inventory_manager")),
):
    obj = InventoryItem(**payload.model_dump())
    db.add(obj)
    db.commit()
    db.refresh(obj)
    cache_client.delete("inventory:below_reorder")
    return obj


@router.get("", response_model=list[InventoryOut])
def list_inventory(
    db: Session = Depends(get_db),
    _=Depends(require_roles("admin", "store", "planner", "inventory_manager", "production_manager")),
):
    return db.query(InventoryItem).order_by(InventoryItem.id.desc()).all()


@router.get("/below-reorder", response_model=list[InventoryOut])
def below_reorder(
    db: Session = Depends(get_db),
    _=Depends(require_roles("admin", "store", "planner", "inventory_manager", "production_manager")),
):
    return (
        db.query(InventoryItem)
        .filter(InventoryItem.quantity_on_hand <= InventoryItem.reorder_level)
        .all()
    )
