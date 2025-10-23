from sqlalchemy import Column, Integer, String, Float
from .database import Base

class Lead(Base):
    __tablename__ = "leads"

    id = Column(Integer, primary_key=True, index=True)
    company_name = Column(String, index=True)
    industry = Column(String)
    location = Column(String)
    funding = Column(Float)  # e.g., in millions
    fit_score = Column(Float, default=0.0)
    growth_rate = Column(Float, default=0.0)
    github_repos = Column(Integer, default=0)
    insight = Column(String, nullable=True)
    email = Column(String, nullable=True)
    phone = Column(String, nullable=True)
    website = Column(String, nullable=True)
    linkedin = Column(String, nullable=True)
