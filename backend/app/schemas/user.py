from typing import List

from pydantic import BaseModel, EmailStr


class RoleOut(BaseModel):
    id: int
    name: str

    class Config:
        from_attributes = True


class UserCreate(BaseModel):
    full_name: str
    email: EmailStr
    password: str
    role_names: List[str]


class UserOut(BaseModel):
    id: int
    full_name: str
    email: EmailStr
    is_active: bool
    roles: List[RoleOut]

    class Config:
        from_attributes = True


class TokenOut(BaseModel):
    access_token: str
    token_type: str = "bearer"
