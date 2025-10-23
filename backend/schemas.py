from pydantic import BaseModel
from typing import Optional

class LeadBase(BaseModel):
    company_name: str
    industry: str
    location: str
    funding: float
    fit_score: Optional[float] = 0.0
    growth_rate: Optional[float] = 0.0
    github_repos: Optional[int] = 0
    insight: Optional[str] = None
    email: Optional[str] = None
    phone: Optional[str] = None
    website: Optional[str] = None
    linkedin: Optional[str] = None

class LeadCreate(LeadBase):
    pass

class LeadUpdate(LeadBase):
    pass

class Lead(LeadBase):
    id: int

    class Config:
        from_attributes = True

class ChatQuery(BaseModel):
    query: str
