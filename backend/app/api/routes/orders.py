from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.api.deps import require_roles
from app.db.session import get_db
from app.models.order import Order
from app.schemas.order import OrderCreate, OrderOut

router = APIRouter(prefix="/orders", tags=["Orders"])


@router.post("", response_model=OrderOut)
def create_order(
    payload: OrderCreate,
    db: Session = Depends(get_db),
    _=Depends(require_roles("admin", "merchandiser", "sales_manager", "sales_executive")),
):
    obj = Order(**payload.model_dump())
    db.add(obj)
    db.commit()
    db.refresh(obj)
    return obj


@router.get("", response_model=list[OrderOut])
def list_orders(
    db: Session = Depends(get_db),
    _=Depends(require_roles("admin", "merchandiser", "planner", "sales_manager", "sales_executive")),
):
    return db.query(Order).order_by(Order.id.desc()).all()
