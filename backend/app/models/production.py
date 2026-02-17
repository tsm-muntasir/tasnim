from sqlalchemy import Column, Date, ForeignKey, Integer, String

from app.models.base import Base


class ProductionBatch(Base):
    __tablename__ = "production_batches"

    id = Column(Integer, primary_key=True, index=True)
    batch_no = Column(String(50), unique=True, nullable=False)
    order_id = Column(Integer, ForeignKey("orders.id"), nullable=False)
    line_name = Column(String(100), nullable=False)
    planned_qty = Column(Integer, nullable=False)
    produced_qty = Column(Integer, default=0, nullable=False)
    start_date = Column(Date, nullable=False)
    end_date = Column(Date, nullable=True)
    status = Column(String(50), default="in_progress", nullable=False)
