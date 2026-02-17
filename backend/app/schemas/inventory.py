from pydantic import BaseModel


class InventoryBase(BaseModel):
    sku: str
    name: str
    category: str
    unit: str
    quantity_on_hand: float
    reorder_level: float


class InventoryCreate(InventoryBase):
    pass


class InventoryOut(InventoryBase):
    id: int

    class Config:
        from_attributes = True
