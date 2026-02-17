from datetime import date
from typing import Optional

from pydantic import BaseModel


class QualityBase(BaseModel):
    production_batch_id: int
    check_date: date
    defect_type: str
    defect_count: int
    severity: str
    corrective_action: Optional[str] = None
    status: str = "open"


class QualityCreate(QualityBase):
    pass


class QualityOut(QualityBase):
    id: int

    class Config:
        from_attributes = True
