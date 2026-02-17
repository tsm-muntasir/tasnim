from datetime import date
from typing import Optional

from pydantic import BaseModel


class AccountBase(BaseModel):
    voucher_no: str
    entry_date: date
    account_head: str
    entry_type: str
    amount: float
    description: Optional[str] = None


class AccountCreate(AccountBase):
    pass


class AccountOut(AccountBase):
    id: int

    class Config:
        from_attributes = True
