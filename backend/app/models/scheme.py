from pydantic import BaseModel
from datetime import datetime
from typing import Optional


class Scheme(BaseModel):
    name: str
    name_mr: Optional[str] = None
    description: str
    description_mr: Optional[str] = None
    department: str
    department_mr: Optional[str] = None
    category: str
    category_mr: Optional[str] = None
    eligibility: str
    eligibility_mr: Optional[str] = None
    benefits: str
    benefits_mr: Optional[str] = None
    documents_required: str
    documents_required_mr: Optional[str] = None
    application_process: str
    application_process_mr: Optional[str] = None
    state: Optional[str] = None
    target_audience: Optional[str] = None
    target_audience_mr: Optional[str] = None
    official_website: Optional[str] = None
    application_link: Optional[str] = None
    start_date: Optional[str] = None
    deadline: Optional[str] = None
    image_url: Optional[str] = None
    status: str = "active"
    created_by: Optional[str] = None  # Admin ID who created the scheme
    admin_name: Optional[str] = None  # Admin name for reference
    created_at: Optional[datetime] = None
    updated_at: Optional[datetime] = None
