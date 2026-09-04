from pydantic import BaseModel
from datetime import datetime
from typing import Optional


class SchemeCreate(BaseModel):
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
    created_by: Optional[str] = None
    admin_name: Optional[str] = None


class SchemeUpdate(BaseModel):
    name: Optional[str] = None
    name_mr: Optional[str] = None
    description: Optional[str] = None
    description_mr: Optional[str] = None
    department: Optional[str] = None
    department_mr: Optional[str] = None
    category: Optional[str] = None
    category_mr: Optional[str] = None
    eligibility: Optional[str] = None
    eligibility_mr: Optional[str] = None
    benefits: Optional[str] = None
    benefits_mr: Optional[str] = None
    documents_required: Optional[str] = None
    documents_required_mr: Optional[str] = None
    application_process: Optional[str] = None
    application_process_mr: Optional[str] = None
    state: Optional[str] = None
    target_audience: Optional[str] = None
    target_audience_mr: Optional[str] = None
    official_website: Optional[str] = None
    application_link: Optional[str] = None
    start_date: Optional[str] = None
    deadline: Optional[str] = None
    image_url: Optional[str] = None
    status: Optional[str] = None
    created_by: Optional[str] = None
    admin_name: Optional[str] = None


class SchemeResponse(BaseModel):
    id: str
    name: Optional[str] = None
    name_mr: Optional[str] = None
    description: Optional[str] = None
    description_mr: Optional[str] = None
    department: Optional[str] = None
    department_mr: Optional[str] = None
    category: Optional[str] = None
    category_mr: Optional[str] = None
    eligibility: Optional[str] = None
    eligibility_mr: Optional[str] = None
    benefits: Optional[str] = None
    benefits_mr: Optional[str] = None
    documents_required: Optional[str] = None
    documents_required_mr: Optional[str] = None
    application_process: Optional[str] = None
    application_process_mr: Optional[str] = None
    state: Optional[str] = None
    target_audience: Optional[str] = None
    target_audience_mr: Optional[str] = None
    official_website: Optional[str] = None
    application_link: Optional[str] = None
    start_date: Optional[str] = None
    deadline: Optional[str] = None
    image_url: Optional[str] = None
    status: Optional[str] = None
    created_by: Optional[str] = None
    admin_name: Optional[str] = None
    created_at: Optional[datetime] = None
    updated_at: Optional[datetime] = None
