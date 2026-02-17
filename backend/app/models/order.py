from sqlalchemy import Column, Date, Float, Integer, String, Text

from app.models.base import Base


class Order(Base):
    __tablename__ = "orders"

    id = Column(Integer, primary_key=True, index=True)
    order_no = Column(String(50), unique=True, nullable=False, index=True)
    buyer_name = Column(String(200), nullable=False)
    style_code = Column(String(100), nullable=False)
    quantity = Column(Integer, nullable=False)
    unit_price = Column(Float, nullable=False)
    due_date = Column(Date, nullable=False)
    status = Column(String(50), default="planned", nullable=False)
    notes = Column(Text, nullable=True)
