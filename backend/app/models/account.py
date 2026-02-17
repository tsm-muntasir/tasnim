from sqlalchemy import Column, Date, Float, Integer, String, Text

from app.models.base import Base


class AccountEntry(Base):
    __tablename__ = "account_entries"

    id = Column(Integer, primary_key=True, index=True)
    voucher_no = Column(String(50), unique=True, nullable=False)
    entry_date = Column(Date, nullable=False)
    account_head = Column(String(100), nullable=False)
    entry_type = Column(String(20), nullable=False)
    amount = Column(Float, nullable=False)
    description = Column(Text, nullable=True)
