from sqlalchemy import Column, Float, Integer, String

from app.models.base import Base


class InventoryItem(Base):
    __tablename__ = "inventory_items"

    id = Column(Integer, primary_key=True, index=True)
    sku = Column(String(100), unique=True, nullable=False, index=True)
    name = Column(String(200), nullable=False)
    category = Column(String(100), nullable=False)
    unit = Column(String(20), nullable=False)
    quantity_on_hand = Column(Float, default=0, nullable=False)
    reorder_level = Column(Float, default=0, nullable=False)
