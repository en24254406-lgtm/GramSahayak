from pydantic import BaseModel, EmailStr
from typing import Optional


class User(BaseModel):
    full_name: str
    email: EmailStr
    mobile: str
    password: str
    role: str = "user"
    status: str = "active"
    state: Optional[str] = None
    district: Optional[str] = None
