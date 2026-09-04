from pydantic import BaseModel, EmailStr
from datetime import datetime
from typing import Optional

class Admin(BaseModel):
    name: str
    email: EmailStr
    password: str
    role: str = "admin"
    created_at: Optional[datetime] = None
