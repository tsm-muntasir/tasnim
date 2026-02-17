from datetime import date
from typing import Optional

from pydantic import BaseModel


class OrderBase(BaseModel):
    order_no: str
    buyer_name: str
    style_code: str
    quantity: int
    unit_price: float
    due_date: date
    status: str = "planned"
    notes: Optional[str] = None


class OrderCreate(OrderBase):
    pass


class OrderOut(OrderBase):
    id: int

    class Config:
        from_attributes = True
