from datetime import date
from typing import Optional

from pydantic import BaseModel


class ProductionBase(BaseModel):
    batch_no: str
    order_id: int
    line_name: str
    planned_qty: int
    produced_qty: int = 0
    start_date: date
    end_date: Optional[date] = None
    status: str = "in_progress"


class ProductionCreate(ProductionBase):
    pass


class ProductionOut(ProductionBase):
    id: int

    class Config:
        from_attributes = True
