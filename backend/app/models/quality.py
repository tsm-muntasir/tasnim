from sqlalchemy import Column, Date, ForeignKey, Integer, String, Text

from app.models.base import Base


class QualityCheck(Base):
    __tablename__ = "quality_checks"

    id = Column(Integer, primary_key=True, index=True)
    production_batch_id = Column(Integer, ForeignKey("production_batches.id"), nullable=False)
    check_date = Column(Date, nullable=False)
    defect_type = Column(String(100), nullable=False)
    defect_count = Column(Integer, default=0, nullable=False)
    severity = Column(String(20), nullable=False)
    corrective_action = Column(Text, nullable=True)
    status = Column(String(50), default="open", nullable=False)
